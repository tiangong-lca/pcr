---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-fruits-and-vegetables
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物负担的完整鲜食苹果市场摊位零售

## 1. 范围与适用性

适用scope_gate及全部边界/计量/采集规则。本文是产品类方法，不是实际交易或完整现场数据。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-fruits-and-vegetables |
| classification_refs | CPC 3.0 62421; narrower |
| covered_products | 完整未切鲜食苹果（Malus domestica），在临时市场摊位面对面向最终使用者销售。品种、成熟度、批次、产地、实际上游清洗/涂层/处理/贮藏历史及交付状态分别界定配置g；品牌、品种名称、颜色、大小、果数、包装规格或供应者均不是默认准入条件。零售保管允许干式检查/分选、普通空气或冷藏保管及公路运输；零售商不清洗、切割、涂层、化学投加、注气或进行气调操作。 |
| excluded_products | 排除切割/去皮/熟制/干燥/冷冻/保藏果品、果汁、其他水果物种、批发转售、固定店铺、网络/邮购/自动售货/上门路线，以及保留交付后的客户出行、食用和通常处置。完整果实与加工形态的区别决定活组织、湿质量及保管方法；摊位路线决定实体交付和共享场址责任。实际发生排除干预时须明确修订边界/卡/协议后才能声称适用，不得静默删除已发生负担。 |
| representative_product | 跨品种/来源的完整鲜食苹果类，无品牌准入。 |
| production_route | 果园及采后准备至供应商发运→公路运输和实际保管→摊位干式分选/称量/包装及合格交付→原订单索赔和责任去向结清。 |
| market_state | 完整、未切、活组织，实际成熟度/水分/处理/保管及交付状态。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完整鲜食苹果市场摊位零售供应 |
| How much | 最终保留合格实际湿果净质量1kg。 |
| How well | 符合实际g及约定验收状态，未知不算合格。 |
| How long or cycle | c_cohort闭合原件组的完整责任周期。 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 完整鲜食苹果市场摊位零售供应 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 实际g/品种/成熟度/批次/产地及处理历史；原件/权益；净湿/干质量/自由液体/皮重；源B/D及关口；场址/责任/期间；验收/退回/终态；不确定性及未验证身份。 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | 质量 | kg | 参考量1kg，Q按c_cohort，所有本征输入及库存独立采集。 |
| m_units | all inventory rows |  |  | 各卡保留本征单位，只除Q一次；1000kg=1t、3600s=1h。体积/质量或气体换算须匹配实测密度/组成/温压和干湿基准，不设默认果质量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 货物从果园建立及实际生产至供应商发运，零售采集从该发运开始。 |
| starting_condition_role | 含货物来源接口及零售保管边界。 |
| product_classification_scope | CPC3.0 62421; narrower |
| recursive_input_rule | 同果退回/内部转移继承原向量，不递归新增最终零售服务。 |
| upstream_dataset_requirement | 按source_gate的实际g/组成/关口/完整B/D和来源哈希。 |
| disclosure | 声明完整范围、实际发生与未发生证据、数量/来源/身份缺口。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 完整未切鲜食苹果（Malus domestica），在临时市场摊位面对面向最终使用者销售。品种、成熟度、批次、产地、实际上游清洗/涂层/处理/贮藏历史及交付状态分别界定配置g；品牌、品种名称、颜色、大小、果数、包装规格或供应者均不是默认准入条件。零售保管允许干式检查/分选、普通空气或冷藏保管及公路运输；零售商不清洗、切割、涂层、化学投加、注气或进行气调操作。 排除切割/去皮/熟制/干燥/冷冻/保藏果品、果汁、其他水果物种、批发转售、固定店铺、网络/邮购/自动售货/上门路线，以及保留交付后的客户出行、食用和通常处置。完整果实与加工形态的区别决定活组织、湿质量及保管方法；摊位路线决定实体交付和共享场址责任。实际发生排除干预时须明确修订边界/卡/协议后才能声称适用，不得静默删除已发生负担。 | un-route; un-leaf |
| reference_gate | retail | 参考流为最后合格交付且最终保留的1kg实际合格净苹果果实，含可食及果实固有不可食组织，排除包装、表面自由液体及脱落杂物。不是干kg、果数、营养等价量或标准水分换算量。声明实际g、规格、原件/权益/批次ID、来源关口/B/D、场址/责任者、完整观察期间、方法、不确定性及未解决身份。记录果实来源/处理/成熟度和贮藏历史，不自动认定不同g可比。 |  |
| gates | retail | goods包含果园建立/管理、实际生产投入/排放、采收、分选、供应商清洗/涂层/处理及贮藏、原包装和至供应商发运的运输。实际前期气调或1-MCP处理声明在货物来源中，不假定未发生。零售纳入后续保管、常温/冷藏运输贮藏、摊位资源、支付、取样、损失、原订单补发/退回及废物处理。供应发运是无重叠接口，不再计上游已含操作。客户通常使用/处置在外，但零售商责任索赔仍保留。 | cde-apple; umd-ca |
| source_gate | retail | 每个实际g/服务方/阶段均须独立可查来源：准确对象、组成/状态、实际合同或自营操作规格、资源向量B、本征产出D>0、地域/期间、模型哈希及排除项。goods的D为发运净果kg，原包装只含一次。B覆盖声明关口内材料、能源/水、资本/维护/报废、排放及处理；每个来源组件唯一归属。有界服务仅在有本征可测活动及该完整来源时准入，不用费用或不透明行业平均替代。来源/身份缺失是不完整，不是零。 |  |
| care_gate | retail | 在收货、移动及交付时记录实际品种/成熟度、碰伤/腐败、自由液体及放行规格；隔离拒收物。连续记录实际温湿度及全部保管暴露。合格操作责任者在组开始前固定与实际品种/历史匹配的验收和操作条件；本PCR不提供统一温度、货架期、乙烯率或损失因子。核对上游处理及气体历史，不假定为通用未处理果实。Honeycrisp证据是反对统一低温/乙烯假定的反例，不构成品种准入。 | cde-apple; umd-ca; ucd-apple |
| bio_gate | retail | 果实仍是活组织。实际外界O2摄入、CO2/乙烯/水释放及大气水摄入，与果实湿/干质量和袋/箱内气/液库存分开。运输和保管来源排除另行测得的果实交换，但其所含制冷能源仍保留在服务来源中。零售不重复上游果园CO2吸收抵扣。实际出现未支持方向/物种或液体排放时，须补准确身份/卡及协议才能完成数据集；净失重不能代替CO2或蒸腾。 | umd-ca; ucd-apple |
| packing_gate | retail | 记录每个实际原包装和新增包装成员。进货原纸箱/托盘/薄膜已在goods中，不在此成为新增材料购买。实际HDPE果蔬周转箱复用采用可测资本/周转服务，其来源包括制造、维护、清洗及返运，不再重复这些组件。新增牛皮纸袋和LDPE袋是不同的条件材料投入，身份不互换。实际其他配方/内衬/标签须有独立准确卡才能完成。分开移出的果实、排出液体、空载体及其处理，不重复父载体与其已含内容物/子件。 |  |
| laboratory_gate | retail | 水分、元素及气体通量测量须有实际方法特定实验活动。每个lab_service实例是有唯一标识的、在明确实验室/方法/配置及样品批次下实际执行的分析运行；不同分析/配置及失败/质控/重复运行分别记录，不能将运行等同果kg或Q。其完整资源来源含样品制备、实际溶剂/试剂/水/气体、能源、人员、仪器制造/校准/维护、实验室空间、试验交接后样品专属运输、实际样品气/液交换及准确切碎/研磨/干燥残余及处理。自有实验室同样提供完整资源清单。原样品苹果生产已在goods中，实验来源排除该部分，不新增第二货物向量。实验交接前商户搬运归work，交接后实验室搬运/运输/处理归lab_service，其他服务作匹配排除。实际实验样品在试验交接时退出零售暴露账，之后真实排放/冷凝/残余只归实验来源。其测得速率仍可按c_flux代表非实验果暴露，但实际暴露分母排除交接后的这些试样。改变形态的分析残余不是完整果废物，完整实验来源已含时不再加入waste_apple/treat_apple或液体/处理卡。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 含货物负担的完整鲜食苹果市场摊位零售 | required | 实际满足scope_gate | foreground | retail_service |

### 过程：含货物负担的完整鲜食苹果市场摊位零售 (`retail`)

#### 输入

##### 产品流

###### 供应商发运关口完整鲜食苹果 (`goods`)

一个准确g/批次按原始发运实测净果质量计，包含完整上游来源及原包装，不按当前交付质量计。

- 选定流: 供应商发运关口完整鲜食苹果
- 流属性/单位: 质量 / kg
- 数量规则: A_goods/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_fruit`

###### 包装苹果非冷藏公路货运服务 (`road`)

实际常温车辆/趟次/g实例，按a_transport含因果空驶及寿命资源，不含冷藏车辆实例。

- 选定流: 包装苹果非冷藏公路货运服务
- 流属性/单位: 运输活动 / tkm
- 数量规则: A_road/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 包装苹果冷藏公路货运服务 (`cold_road`)

实际冷藏车辆/趟次/g实例，来源含制冷能源/制冷剂损失及运输资产，不另行重复这些资源。

- 选定流: 包装苹果冷藏公路货运服务
- 流属性/单位: 运输活动 / tkm
- 数量规则: A_cold_road/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 普通空气苹果保管空间服务 (`storage`)

一个实际非冷藏空间/区间及完整设施来源，仅排除stall/cold_storage已负责同组件，不因同时发生删除不同资产。

- 选定流: 普通空气苹果保管空间服务
- 流属性/单位: 体积时间 / m3*h
- 数量规则: A_storage/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 普通空气气氛冷藏苹果贮藏服务 (`cold_storage`)

一个实际普通空气冷库/区间，完整设施/制冷能源/制冷剂/维护来源，排除c_flux另测果实通量，不以气调来源替代。

- 选定流: 普通空气气氛冷藏苹果贮藏服务
- 流属性/单位: 体积时间 / m3*h
- 数量规则: A_cold_storage/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 临时市场摊位空间服务 (`stall`)

实际预留空间时间，含构筑物/公共照明/安保/场地清洁，排除独立归属商户设备、作业和冷设备。

- 选定流: 临时市场摊位空间服务
- 流属性/单位: 面积时间 / m2*h
- 数量规则: A_stall/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 可复用HDPE果蔬箱周转服务 (`crate_service`)

一个实际HDPE箱结构/服务方/零售使用区间，完整制造/维护/清洁/返运来源及实际寿命使用量。排除goods已含供应期箱暴露和另行归属载苹果货运，每个真实组件只归一次。

- 选定流: 可复用HDPE果蔬箱周转服务
- 流属性/单位: 体积时间 / m3*h
- 数量规则: A_crate_service/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 人工苹果检查包装及零售作业服务 (`work`)

实际活跃人时，含失败操作、现金和索赔；明确称量/搬运/收银设备资本及维护来源，排除另记电力、周转箱、支付方和摊位资源。

- 选定流: 人工苹果检查包装及零售作业服务
- 流属性/单位: 时间 / h
- 数量规则: A_work/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 苹果接触作业表面清洁服务 (`hygiene`)

一个明确表面及实际药剂的完成清洁操作，每清洁m2完整水/药剂/能源/废水处理来源；不是苹果清洗或crate_service已含箱清洗。

- 选定流: 苹果接触作业表面清洁服务
- 流属性/单位: 已清洁面积 / m2
- 数量规则: A_hygiene/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 交付至商户设备的电网电力 (`electricity`)

商户关口表计输入，匹配地域/期间电网来源，排除完整服务已含制冷或公共场地电力。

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

一个实际服务方阶段/类型/结果事件，有唯一日志ID和完整处理/终端/网络资源来源。Item(s)计此已定义事件，不是金额或未定义计算活动。

- 选定流: 电子零售支付处理事件服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_payment/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 无内衬牛皮纸苹果携带袋 (`kraft`)

实际完整袋配方含原胶/油墨，无塑料内衬，按新增首次消耗及因果未用报废kg，不按假定袋数。

- 选定流: 无内衬牛皮纸苹果携带袋
- 流属性/单位: 质量 / kg
- 数量规则: A_kraft/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_materials`

###### LDPE苹果携带袋 (`ldpe`)

实际LDPE配方/结构，与纸袋和原供应薄膜分开测，计首次消耗加因果报废新kg。

- 选定流: LDPE苹果携带袋
- 流属性/单位: 质量 / kg
- 数量规则: A_ldpe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_materials`

###### 废弃完整苹果果实处理服务 (`treat_apple`)

一个准确接收方/路线/阶段，按c_waste有完整收集/运输/处理来源，实测验收载体kg，不是鲜果货运。

- 选定流: 废弃完整苹果果实处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_apple/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 苹果接触排出液处理服务 (`treat_liquid`)

一个准确接收方/路线/阶段，按c_waste有完整收集/运输/处理来源，实测验收载体kg，不是鲜果货运。

- 选定流: 苹果接触排出液处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_liquid/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃空瓦楞纸板苹果箱处理服务 (`treat_board`)

一个准确接收方/路线/阶段，按c_waste有完整收集/运输/处理来源，实测验收载体kg，不是鲜果货运。

- 选定流: 废弃空瓦楞纸板苹果箱处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_board/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃模塑纸浆苹果托盘处理服务 (`treat_pulp`)

一个准确接收方/路线/阶段，按c_waste有完整收集/运输/处理来源，实测验收载体kg，不是鲜果货运。

- 选定流: 废弃模塑纸浆苹果托盘处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_pulp/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃LDPE苹果包装薄膜处理服务 (`treat_film`)

一个准确接收方/路线/阶段，按c_waste有完整收集/运输/处理来源，实测验收载体kg，不是鲜果货运。

- 选定流: 废弃LDPE苹果包装薄膜处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_film/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃无内衬牛皮纸苹果袋处理服务 (`treat_paper`)

一个准确接收方/路线/阶段，按c_waste有完整收集/运输/处理来源，实测验收载体kg，不是鲜果货运。

- 选定流: 废弃无内衬牛皮纸苹果袋处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_paper/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 苹果分析试验运行服务 (`lab_service`)

一个实际方法/配置/样品批次运行，按laboratory_gate/c_lab完整负责资源及改变形态残余处理；按唯一执行ID计数，实际失败或质控运行另列结果类型。

- 选定流: 苹果分析试验运行服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_lab_service/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_lab`

##### 废物流

##### 基本流

###### 从环境空气摄入的氧 (`oxygen`)

仅c_flux实测保管外界摄入，不用假定糖反应因子。

- 选定流: 从环境空气摄入的氧
- 流属性/单位: 质量 / kg
- 数量规则: A_oxygen/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_flux`

###### 从环境空气摄入的水蒸气 (`vapour_in`)

实际大气摄入/冷凝，与留存液体库存及购入产品水分开。

- 选定流: 从环境空气摄入的水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: A_vapour_in/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_flux`

#### 输出

##### 产品流

###### 完整鲜食苹果市场摊位零售供应 (`retail_service`)

reference_gate规定的一kg最终保留合格实际湿果；服务已含货物和包装负担不另作获抵扣共产品。

- 选定流: 完整鲜食苹果市场摊位零售供应
- 流属性/单位: 质量 / kg
- 数量规则: 1 kg
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_fruit`

##### 废物流

###### 废弃完整苹果果实 (`waste_apple`)

实际分离果实，记录湿态、固有组织及附着液体，不含袋/箱且不重复分离排液。 只记实物交接，处理仅归treat_apple。

- 选定流: 废弃完整苹果果实
- 流属性/单位: 质量 / kg
- 数量规则: W_apple/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 苹果接触排出液 (`waste_liquid`)

实际收集的自由冷凝液/果汁排液载体，表征组成和接收状态，不是假定废水体积，也不是果Q。 只记实物交接，处理仅归treat_liquid。

- 选定流: 苹果接触排出液
- 流属性/单位: 质量 / kg
- 数量规则: W_liquid/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃空瓦楞纸板苹果箱 (`waste_board`)

实际完整空瓦楞箱，已知胶/油墨及污染；内衬或附着复合成员须准确表征，不假定纯纤维素。 只记实物交接，处理仅归treat_board。

- 选定流: 废弃空瓦楞纸板苹果箱
- 流属性/单位: 质量 / kg
- 数量规则: W_board/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃模塑纸浆苹果托盘 (`waste_pulp`)

实际空模塑纸浆托，表征黏结剂/涂层及水分，与箱及果分开。 只记实物交接，处理仅归treat_pulp。

- 选定流: 废弃模塑纸浆苹果托盘
- 流属性/单位: 质量 / kg
- 数量规则: W_pulp/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃LDPE苹果包装薄膜 (`waste_film`)

实际分离原LDPE薄膜或用后LDPE携带袋载体，匹配实际配方/状态；组成不同须分别实例化。 只记实物交接，处理仅归treat_film。

- 选定流: 废弃LDPE苹果包装薄膜
- 流属性/单位: 质量 / kg
- 数量规则: W_film/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃无内衬牛皮纸苹果袋 (`waste_paper`)

实际完整空纸袋含原胶/油墨及实际污染，不含果或其他另测载体质量。 只记实物交接，处理仅归treat_paper。

- 选定流: 废弃无内衬牛皮纸苹果袋
- 流属性/单位: 质量 / kg
- 数量规则: W_paper/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

##### 基本流

###### 释放至环境空气的生物源二氧化碳 (`co2`)

实测外界CO2转移且生物源来源已核实；来源贮存非生物源气体须不同准确身份。

- 选定流: 释放至环境空气的生物源二氧化碳
- 流属性/单位: 质量 / kg
- 数量规则: A_co2/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_flux`

###### 释放至环境空气的乙烯 (`ethylene`)

实际外界乙烯kg，不用品种表值或全部果碳替代。

- 选定流: 释放至环境空气的乙烯
- 流属性/单位: 质量 / kg
- 数量规则: A_ethylene/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_flux`

###### 释放至环境空气的水蒸气 (`vapour_out`)

正向实测外界水蒸气通量；液体排出/袋内冷凝不是已向环境排放的蒸气。

- 选定流: 释放至环境空气的水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: A_vapour_out/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_flux`

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_source | retail | 每组件只用一条资源路径：总量B含全部受益者互不重叠直接量T_j，因此R=B-sum_all T_j，X_g=T_g+R*w_g/sum_all w；已经是剩余量R则直接用后式，不再次扣减；已归目标的绝对X原样使用，不另加T或乘份额。给定本征因子f只乘匹配本征A一次得到X。已为单位因子时不再除原D。交换A/Q乘f=X/Q，仅作一次最终归一。分母为零/未知而资源非零时保留不完整。 逐资源组件及来源期间，w_g 与 sum_all w 仅覆盖全部受益者直接范围与 T_j 配对移除后的未匹配作业／容量。已完全直计资源与其对应需求同时移除；部分直接受益者仅保留未匹配范围。已直计作业若仍用独立共享基础／资本，保留该独立共享驱动。完整受益者集合纳入负责失败／未用容量。保留组件／期间凭证，不得把原全部事件数用于较小剩余资源池。 |  |
| a_drivers | retail | 先直接计量。共享保管/冷设备在相容温度条件内按实测预留箱/库容积的m3小时暴露；摊位设施按预留m2*h；工作按活跃人秒；卫生按实际清洁m2。商户剩余电力用校准设备负载×时间，不按销售额。资本按全部用户完整寿命容量时间，资源池保留搭设/闲置/预留暴露；维修按实际因果资产暴露。同时间可有不同设备，仅去重同实体组件/阶段/区间归属。支付事件来源直接归属追踪的计算/网络/存储，剩余处理按活跃核心秒；终端待机资源按全部会话预留终端秒，再形成实际事件类型因子。 |  |
| a_goods | goods | 果园及包装场来源先分开直接可归属操作。纯果实采收/处理池的剩余共同资源，按同一分离关口全部可销售等级/路线实测净果kg分配；不可销售拒收果保留因果损失和处理负担。纯果净质量规则是本 PCR 对同关口、同基本功能可比完整果等级的物理政策，须记录实际资源通量可比性，不是营养等价。若有用异功能非果共产品共享不可分池，不强制干物质分割：仅在下文准入条件满足时采用独立证明的来源特定物理关系，否则固有物理不适用固定使整个剩余池走经济分配。不假定修剪物产品或避免负担抵扣。建园/移除构成独立完整果园寿命资本池，按每采收组净可销售果kg除全寿命全部实际可销售果kg分配（适用时在所声明共产品分配之前）。普通年度田间投入及土地占用直接归实际生长期间，不再进入该资本池；同期间共同果产出用上文全等级净果质量规则。建园/移除不能另选占用时间法；寿命产出证据不足明确为来源不确定性/不完整，不用默认寿命或零。保留实际g/来源历史；来源D为合格发运净kg，上游损失只含一次。 每个实际上游 g／共同门／来源期间先保留阶段本征投入／中间品／产出数量、兼容含水／状态、失败／返工资源及原始 ID 期初、期末成品和在制品库存向量。规定阶段／共产品分配后，将 B_available_g=B_open_g+B_current_g 核清为互斥的实际发运商品、期末成品、WIP 及其他转出向量：B_dispatch_g=B_available_g-B_close_g-B_WIP_g-B_other_transfer_g。各向量采用相同实际责任／组件边界及原始版本；不得由最终零售 Q 或当前湿质量估计缺失库存向量。D_dispatch_g 为同一批原始批次独立实测实际发运净苹果果实 kg。此处仅在 D_dispatch_g>0 时用 f_g=B_dispatch_g/D_dispatch_g，不能将整个生产期间向量除以较小发运量。全部因果归属失败／拒收／布置资源留在已承诺生产活动及其实际合格产出／库存；全部合格产出为零的活动保留绝对量，不转给事后挑选成功批。发运／库存／来源版本修正追溯每个原受益者。 这些是参考 GHG Product 第9章制定的固定候选 PCR 分配政策；所引标准不验证实际来源模型。每个共同分离关口先细分并直归因果操作。物理模型仅在有独立审查的来源特定资源／产出关系、完整同关口数量／状态、全部受益者、公式、有效日期及来源版本时准入，并对每项产出和购买者一致固定；仅有干质量不证明因果。不可分且功能不同的共产品池若固有无法建立或使用该物理依据，则对整个剩余共同池而非挑选产出执行经济分配：alpha_j=q_j*p5_j/sum_all(q*p5)，X_j=direct_j+R*alpha_j。q_j 为共同关口独立实测合格产量；p5_j 为有记录的共同五年平均净出关口单位价值，保留期间／币种／价格基准，仅有后续市场价时扣除后续成本。全部有用共产品须纳入，仅按相同基本功能分组；处置费、废物或假想避免产品不作正分母价值。实际数量、可取得物理记录、价格缺失或分母非正仍为实例缺数，不触发改用经济法。来源准入前记录物理不可用证据及独立审查者／决策，不允许来源事后选择有利方法。同一契约／版本适用于全部产出向量、原库存及后续修正；干质量／经济敏感性单报，绝不改变固定基准。 实际全部有用产量 q_j 非负，已核实同关口价值非负；真实零价有用产出及其库存仍明确保留在登记中，采用实际零份额。负价处置保留废物／处理分类及责任，绝非有用产出信用／负分母；未决负值须分类／估值证据。R=0 时保留直接向量不计算分数；正 R 时既有非正／缺失分母门保留共同池绝对责任及分配不完整。不编造价格／等份，不删零价身份。 | fao-leap-feed-2016; ghg-product-allocation |
| a_transport | road; cold_road | 每趟车辆以唯一ID从出库至最终回库闭合，保留全部载货/空驶/调位/停留路段和所有货载受益者。先扣全部受益者直接资源。每实际常温/冷藏车辆来源实例，完整趟次剩余向量按全部载货段w_g=sum_loaded gross_kg_g,s*km_s分配，分母为全部受益者w之和。空驶及停留只含一次，不另选任意时间法。车辆寿命待机资源按实际趟次车辆小时/全寿命趟次车辆小时进入各趟，资源池保留非趟次闲置。本征A_g=sum(gross_kg/1000*km)，f_g=X_g/A_g；A_g/Q*f_g=X_g/Q。A_g或全部权重为零而X为正则不完整，不逐路段重复整趟来源。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_fruit | retail | goods; retail_service | 原始计量与来源归属台账 | original_id; entitlement_id; g; cultivar; lot; maturity; orchard_route; treatment_history; source_B_D_hash; dispatch_net_kg; G_T_L_H; wet_dry_samples; specimen_id; acceptance; gross_handover_return; policy_clock; final_fate; stage_native_inputs_outputs; stage_moisture_state; precommitted_campaign; B_open_g; B_current_g; B_close_g; B_WIP_g; B_other_transfer_g; B_dispatch_g; D_dispatch_g; original_stock_dispatch_IDs; stock_source_version_corrections; stage_common_gate; all_output_function_and_use; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; measured_q_moisture_DE; p5_net_exgate_prices; price_period_currency_basis; all_output_denominator; allocation_reviewer_decision; allocation_valid_from_to; allocation_source_version; sensitivity_separate; economic_output_quantity_nonnegative; useful_zero_price_register; negative_value_classification; economic_total_gate_value; zero_residual_no_division | 供应商提供实际生产/处理来源及原批放行。商户按c_mass称量计算净果、检查质量，按c_cohort保留毛移动及实际合同计时。记录校准、采样代表性、皮重/自由液体方法和不确定性。实验室保留干物质/元素方法及样品消耗/去向。全来源对账涵盖期初继承果及失败前件，不用标称标签代替。 供应／来源责任者及独立审查者在首次来源使用前及每次配置／版本改变时核固定阶段分配契约及原 q／DE／价格／物理准入记录，核清全部产出份额及来源向量修正。 | kg; Item(s); h; timestamp | 每次发运/收货/状态变化/交付/退回；逐批及条件匹配样本 | 完整闭合组及全部关联责任期间 | 供应商发运及全部保管/交付/试验场址 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| cp_services | retail | road; cold_road; storage; cold_storage; stall; crate_service; work; hygiene; electricity; payment | 原始计量与来源归属台账 | provider; object_component_stage_interval; contract; tour_id; all_segments_payloads; gross_kg; km; reserved_m3_h; reserved_m2_h; cleaned_m2; person_seconds; kWh; crate_use_lifetime; payment_event_id_type_result_stage; CPU_seconds; terminal_reserved_seconds; all_beneficiaries; B_D; source_hash; exclusions; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | 操作方称载荷、记录完整趟次、测预留尺寸及半开时间戳；商户计设备电/作业时间，并记录完整清洁来源内实际药剂和材料。每来源所有者按source_gate/a_source/a_drivers/a_transport提供完整B/D、寿命容量、全受益者驱动及组件排除。支付按服务方阶段身份计数，核对全部现金/电子事件，不用费用。须有校准/时钟同步和实际未发生证据。 | tkm; m3*h; m2*h; m2; h; kWh; Item(s) | 每趟/占用/作业/清洁/支付事件及表计区间；每次来源变更 | 完整闭合组及全部关联责任期间 | 全部实际承运/保管/市场/商户/周转箱/支付作业 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| cp_materials | retail | kraft; ldpe | 原始计量与来源归属台账 | member_id; exact_BOM; grade; opening_kg; new_receipt_kg; first_use_kg; causal_discard_kg; transfers; closing_kg; source_B_D_hash | 商户及供应商识别准确袋结构/配方，逐成员称实际新材料消耗。保留来源/BOM及goods已含原包装，复用资产不逐次新增制造。核对全部移动及期末未用库存，保留代表皮重称量及秤校准。实际其他成员在补写前明确为缺卡。 | kg | 每次收货/首次使用/报废及组期末盘点 | 完整闭合组及全部关联责任期间 | 实际包装及保管场址 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| cp_flux | retail | oxygen; vapour_in; co2; ethylene; vapour_out | 原始计量与来源归属台账 | g_lot; maturity; upstream_history; net_fruit_kg; T_K; P_Pa; RH; light; custody_interval; flow_m3_s; species_kg_m3; dry_wet_basis; enclosure_stock_kg; same_sign_blank; leak_recovery; detection_limit; fruit_kg_h; condensate_kg; sample_representativeness; uncertainty | 有资质实验室按c_flux用校准气流/浓度、配对空白及回收率/泄漏控制测匹配代表果转移。记录实际全保管温湿度/暴露，含处置前拒收果；采样覆盖声明变异，不只取最佳样品。分记校准物种分析、计量转换、围护库存及自由冷凝液。保留配对果/液/废物样本干物质C/H/O实测值独立核c_balance；试验资源及改变形态的样品残余按laboratory_gate归lab_service，不归人工作业或完整果废物，不设默认呼吸商，不从失重推气体。 | kg; kg/m3; m3/s; s; K; Pa; kg*h | 逐批/条件层及条件改变，连续实际保管暴露 | 完整闭合组及全部关联责任期间 | 每个保管阶段及匹配实验室捕集围护 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| cp_waste | retail | all waste and treatment rows | 原始计量与来源归属台账 | carrier_id; parent_child; exact_BOM; attached_water; new_generated_kg; stocks; transfer_id; stage_id; accepted_rejected_kg; actual_receiver_route; source_B_D_hash; haul_owner | 商户称每个实际分离载体并记水分/污染，接收者记录阶段验收/拒收及真实去向。按c_waste保留父子关系和已完成处理/运输ID，不按垃圾箱猜去向。液体组成及载体含水与果质量分开测量。保留签字移交、校准秤及准确来源边界；接收方未知或已发生资源未分配阻止完成。 | kg | 每次生成/沥液/分离/移交/接收阶段及期末库存 | 完整闭合组及全部关联责任期间 | 全部实际保管及接收方场址 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| cp_lab | retail | lab_service | 原始计量与来源归属台账 | laboratory_id; method_id_version; run_id; specimen_batch_ids; test_handoff_time; run_start_end_result; QC_repeat_failure; dry_mass_method; chemical_speciation; consumed_reagent_water_gas; instrument_kWh; operator_seconds; instrument_occupancy; space_time; sample_transport; altered_residue_identity_mass_receiver; emissions; B_D_hash; all_runs_drivers; exclusions; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | 实验室责任者逐运行记录实际方法/批次、唯一运行ID、试验交接、输出/结果及原始资源清单。计量仪器及药剂/水/气消耗，记录人员/空间/资产占用、资本校准及全部受益者分母。称量识别改变形态残余/废液并记录实际接收阶段/运输，不假定完整果或零废物。样品ID与goods只核对一次，交接后试样从c_flux的E_actual排除。保留仪器校准、空白、交接链及不确定来源组件，发票仅作辅证。 | Item(s); kg; kWh; s; m2*h | 每次实际分析/质控/重复/失败运行及来源改变 | 完整闭合组及全部关联责任期间 | 实际实验室、样品运输及残余接收者 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_cohort | retail_service | 采集前按g/批次/商户和首次发运定义有限原件收货组。追踪全部原果、损失、补发和退回，直至无未解决原件库存/保管且实际有日期的原订单退回/索赔时钟全部结束。Q=sum最后合格交付且最终保留的净果kg；加入保留替换kg前冲销实际退回先前kg。退款不等于实体退回。内部转移/再搬运不产生Q；Q为零/未知不得出单位结果。晚到事件重开关联更正版。 | g; original_id; entitlement_id; handover_net_kg; returns; policy_clock | Q |  |
| c_mass | goods; retail_service; analytical_specimens | 本规则仅定义销售净果及分析组织基准，不从c_waste中实际接收的waste_apple载体质量扣附着液。在发运/收货/每次状态变化/交付时用校准秤称毛重，扣匹配实际皮重、另测自由液体和脱落杂物：M=G-T-L-H。果实固有皮/核/果柄组织保留在完整果M中，不扣假定可食比例。另测同批代表水分：w=(wet-dry)/wet，采用验证的果实水分方法，记录干燥终点及挥发损失偏差；dry=M*(1-w)。Q仍为实际湿果kg，不设默认水分。破坏样品有唯一标识，不回待售/Q；继承货物、试验资源、样品及废物只归责任组一次。记录采样/异质性不确定性，不用标称单果或袋质量。 | gross_kg; tare_kg; free_liquid; debris; moisture_samples; drying_endpoint | net_fruit_kg; dry_fruit_kg |  |
| c_goods | goods | U_g为闭合组引入的原件发运净果kg，含可归属拒收/损失/破坏样品及失败前件，每原件只计一次。可恢复供应转出T_g为依据原件ID及来源向量追溯的原发运等价kg，不是已变当前湿kg。A_goods,g=U_g-T_g，转出和保留来源份额不得重叠。原组部分转出按独立实测且分配给对应实体子组的原净果质量划分继承向量；原件至子组归属缺失是不完整，不用当前重量代理。同果退回保留原来源向量，不新增果园制造。对清期初继承来源、新收货和转移；可恢复来源转移带走原货物向量，零售商导致的保管费用仍归因果组。实际g的B_g/D_g（按 a_goods 的 B_g=B_dispatch_g、D_g=D_dispatch_g）乘独立采集A_goods,g，再汇总相容X_g/Q；不得令A_goods=Q或用当前湿重重造原生产量。 | original_dispatch_net_kg; g; source_B_D; original_history; stage_native_inputs_outputs; stage_moisture_state; precommitted_campaign; B_open_g; B_current_g; B_close_g; B_WIP_g; B_other_transfer_g; B_dispatch_g; D_dispatch_g; original_stock_dispatch_IDs; stock_source_version_corrections; stage_common_gate; all_output_function_and_use; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; measured_q_moisture_DE; p5_net_exgate_prices; price_period_currency_basis; all_output_denominator; allocation_reviewer_decision; allocation_valid_from_to; allocation_source_version; sensitivity_separate | A_goods; X_goods/Q |  |
| c_activity | all service and material rows | 本征A独立记录：road/cold_road为实际趟次tkm；storage/cold_storage为预留容积m3*h；stall为预留m2*h；crate_service为每次使用实际可用箱容积m3*h；work为活跃人秒/3600；hygiene为清洁表面m2；electricity为输入电表kWh；新增包装为首次消耗加因果报废kg，不含未用期末库存。支付为唯一服务方阶段/类型/结果事件数，含失败/退款/争议事件，不是销售或金额。重复导出日志去重，但保留真实不同阶段。每事件类型匹配本征来源及全事件分母；全现金交易队列中电子支付未发生须由完整现金及支付处理方对账证明。执行a_source且来源因子只乘一次，不在两个服务/材料来源重复同一实体组件。 每项目标服务含每个支付方阶段／类型／结果均独立记录 A_target，并按 a_source 及固定物理驱动完整组装 X_target；仅 f_target=X_target/A_target 乘同一目标本征 A_target/Q。全提供方事件数 B/D 平均不能代替目标向量。全部事件日志用于核实完整范围及本征计数，不能替代 a_drivers 的计算／网络／存储／核心时间和预留终端时间分配。 | native_A; source_B_D; allocation_driver; owner_matrix; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | A_i/Q; X_i/Q |  |
| c_flux | oxygen; vapour_in; co2; ethylene; vapour_out | 对每批/成熟度/贮藏历史及实际温湿度/通风/光照条件，以经验证的外部捕集围护测代表果，保持保管条件及袋/箱边界。逐物种s及同步不重叠区间，J_s=integral(F_out*C_out-F_in*C_in)dt+DeltaS_s-J_blank,s；F为m3/s，C为匹配温压及声明干/湿基准kg/m3，dt为秒，S及匹配同符号空白为kg。S为外部分析围护库存，不是交付袋内仍留存的气/液。J正为实际向外转移，负值摄入以abs(J)记，按区间分别累加。O2摄入、CO2/乙烯释放、水摄入/释放分别列卡；意外反方向/物种须准确新增卡，不能置零或跨期净抵。CO2卡须核实生物源碳来源，未知或其他来源须正确身份。逐匹配层和方向，E_sample=integral(样品净果kg)dt_h，r=实测该方向J/E_sample，A=sum(r*E_actual)，E_actual独立积分实际果kg与保管小时。只在带日期同状态质量观测间插值，每次移动/状态改变处分段并界定插值误差，不跨未观测改变外推。E_sample必须大于零。仅将这些实测速率用于匹配暴露层；条件/覆盖缺口为不完整，不用通用呼吸比。独立计量逸出冷凝液及果实/包装库存，不从毛失重推单种气体。记录分析空白、泄漏、检出限、采样和外部转移边界；未检出为有界不确定性。 | lot; matched_environment; F_in_out; C_in_out; gas_storage; blank; fruit_kg_h | A_oxygen; A_vapour_in; A_co2; A_ethylene; A_vapour_out | umd-ca; ucd-apple |
| c_balance | all inventory rows | 分别保留实体果数、净果湿质量、干物质、自由液体、包装及资源向量台账。相容保管总质量平衡为期初+新收货+毛实体退回+转入+实际大气摄入=客户毛实体交付+转出+新生废物+实际大气排放+期末。毛交付含后来退回/拒收的实体交付，不是Q；无实体转交就不记交付。果实至液体/包装内部变化为配对转移，不是新外部投入。用匹配实测果/固/液组成及气体物种核对碳氢氧，保留各自湿干基准。呼吸中水分子不守恒；单独H2O账必须明确列入由实测干物质H/O及有据反应独立确定的生化生成/消耗净水量，不能用平衡剩余拟合未知或假定为零。排出的表面冷凝液/果汁是液体载体，不是果Q，也不重复作蒸气排放。未解释不平衡保留未解决及不确定性，不捏造废物或排放闭合。 | opening; new_receipts; gross_returns; gross_handover; transfers; waste; external_flux; closing; C_H_O_analysis | reconciled ledgers |  |
| c_waste | all waste and treatment rows | W_i为实际新生成准确载体kg，另记废物期初/期末及转移。处理A_i为每个独立接收者/路线/阶段实际验收kg，完整来源含该废物收集/运输/拒收载荷移动；零售苹果货运不承运这些废物流。追踪唯一移动/阶段ID，后续处理不重复已完成运输或处理。整果及附着液体在实际沥出前是一个载体；包装只有实际移空后才单列，实测污染/BOM。废物输出卡只记交接，不附第二自动处理因子。去向专属来源不再次乘去向比例。接收者/路线缺失或验收kg为零而已发生资源则不完整。 | carrier_id; parent_child; W; stage_id; accepted_kg; rejected_kg; transport_owner; source_B_D | W_i/Q; A_treat_i/Q |  |
| c_lab | lab_service | A_lab_service按实验室/方法/配置/结果分别计实际执行运行数，含真实失败/质控/重复运行；重复导出日志不是新运行。直接药剂、能源、人员及残余资源按实测运行记录归属。共享仪器及待机/资本剩余按全部运行/使用者实测占用/预留仪器秒分配；共享房间资源按全部使用者实测占用m2*h。固定维护/校准/闲置资源保留在共享池，采用同一完整暴露分母。按a_source取得目标绝对X及匹配运行类型本征因子f=X/A_lab_service；此目标因子的 D=A_lab_service 计全部匹配实际目标运行；提供方全部运行数仅核对范围及分配驱动，不能构造目标 X／提供方 D 因子。每实验组件执行 a_source 配对直接资源／剩余需求范围。不是果kg或Q。交换A_lab_service/Q乘f仅得到X/Q一次。运行数为零而资源为正则不完整。样品原生产向量从X排除，因为已归goods。 | cp_lab; actual_run_ids; method_configuration; B; D; direct_resource; occupied_instrument_seconds; all_runs; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | A_lab_service/Q; X_lab/Q |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | retail | 全部具体流UUID未绑定。历史质量/单位组支持只识别计量。完成实际交换前取得匹配官方直读响应及receipt，核哈希/状态/UUID/官方中英名/类型/物态/属性/单位及基本流介质与实际对象一致。搜索命中或本前瞻类别不是绑定。不同实际配方/服务方/路线保留独立实例。 | 逐实例原件/签字台账/完整来源/校准/语义及投影核对 |
| q_complete | retail | 用全期间来源/组件/事件/库存记录证明各条件活动发生或未发生，未知绝非零。实际其他包装、清洗、直接燃料、制冷剂、排放或材料如不在现有准确来源/卡覆盖内，必须明确补写后才能完成数据集。全部本征来源/分母、归属、样品消耗、退回、损失及终态须对清。证据表值或估计不是默认合规限值、寿命或排放因子。 | 逐实例原件/签字台账/完整来源/校准/语义及投影核对 |
| q_uncertainty | retail | 保留校准原始记录、完整日期/地域/g分层、检出限、采样/衡器/漂移/协方差及来源不确定性。未检出是区间，不是已证零。检查完整双语源至structured规则/卡/协议，不只schema/哈希；candidate/atomic/localized标记不代表科学或发布批准。 | 逐实例原件/签字台账/完整来源/校准/语义及投影核对 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | retail | 完成数据集前核全部范围/参考/来源/质量义务、准确卡身份/单位/公式及本征库存/来源对账。缺卡、来源、身份或分母仍是不完整，不由schema通过推断批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 供匹配实际g及摊位路线的下游建模。 |
| allowed_use | 完成全部身份/来源/计量及终态要求后同边界使用。 |
| excluded_use | 不作整叶平均、品牌合规、营养等价或零负担商品。 |
| required_metadata | 完整限定信息、Q、原生活动、来源关口/哈希及责任。 |
| required_quality_disclosure | 覆盖、未知项、未发生证据、不确定性及候选身份状态。 |
| update_trigger | 品种/路线/处理/场址/材料/来源/合同/方法变化或晚到事件。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-route | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 仅支持市场摊位包含关系，不声称观察到交易。 |
| un-leaf | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62421 | 叶含新鲜及加工水果，本完整鲜苹果类更窄。 |
| cde-apple | official_guidance | https://www.cde.ca.gov/ls/nu/fd/apples.asp | 仅贮藏操作背景，学校食品温度/寿命/大小/营养数字不作默认。 |
| umd-ca | extension_guidance | https://extension.umd.edu/resource/controlled-atmosphere-storage-apples | 品种/历史特定气氛及呼吸机理；不采用化学命名、剂量、气体设定、品牌或贮藏寿命默认。 |
| ucd-apple | extension_guidance | https://postharvest.ucdavis.edu/produce-facts-sheets/apple | Honeycrisp事实表用于反驳统一低温及乙烯模型，不采用其品种限制、数字或法律指导。 |
| fao-leap-feed-2016 | handbook | FAO 2016，Environmental performance of animal feeds supply chains，第9.2及11.2.5节；https://www.fao.org/4/i6433e/i6433e.pdf | 饲料行业示例及五年经济窗口供本 PCR 政策参考；不是月季／苹果专属实证模型或强制规则。 |
| ghg-product-allocation | standard | GHG Protocol 2011 Product Life Cycle Accounting and Reporting Standard，第9章；https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 细分／直归、已证物理关系优先及固有非物理时共同关口经济分配、全部产出一致；此处具体驱动和五年窗口为 PCR 政策，不是来源已验证的实际模型。 |
