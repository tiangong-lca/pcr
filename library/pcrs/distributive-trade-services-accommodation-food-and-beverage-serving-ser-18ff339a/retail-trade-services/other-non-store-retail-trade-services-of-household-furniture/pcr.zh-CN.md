---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-household-furniture
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 全新完整木框架庭院长凳的市场摊位零售

## 1. 范围与适用性

通过有人值守市场摊位向最终消费者销售的全新完整、非动力、独立式家用庭院长凳，主要采用木框架。完整项为一张已装配长凳，或具有全部规定组件与连接件的一套已标识完整长凳套件；套件与已装配物分别按配置分层。记录实际配置g后，各木种、品牌、尺寸、颜色、涂饰及连接设计均可准入。主要木框架将商品38112与被排除的金属框架座椅38111区分；长凳功能和完整项状态将本类与桌、散件和建筑工程区分。本规则是一类可复用产品，不是特定型号，也不声称相同座位性能。

排除主要金属框架座椅、办公家具、动力或躺椅机构、软包座椅、组合秋千、固定建筑或公共设施长凳、散件、二手或翻新家具及租赁。排除固定商店、互联网或邮购及其他销售路线。零售装配、锯切、打磨、涂装、修理及安装不属本成品零售方法；实际发生时，准入前须采用经审查的扩展方法并完整计资源，不得删去负荷。最终保留交付后的消费者出行、顾客装配、正常使用维护及最终家庭处置在边界外；零售商安排配送和可追责索赔、替换及废物仍在边界内。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-household-furniture |
| classification_refs | CPC 3.0 62441; narrower |
| covered_products | 通过有人值守市场摊位向最终消费者销售的全新完整、非动力、独立式家用庭院长凳，主要采用木框架。完整项为一张已装配长凳，或具有全部规定组件与连接件的一套已标识完整长凳套件；套件与已装配物分别按配置分层。记录实际配置g后，各木种、品牌、尺寸、颜色、涂饰及连接设计均可准入。主要木框架将商品38112与被排除的金属框架座椅38111区分；长凳功能和完整项状态将本类与桌、散件和建筑工程区分。本规则是一类可复用产品，不是特定型号，也不声称相同座位性能。 |
| excluded_products | 排除主要金属框架座椅、办公家具、动力或躺椅机构、软包座椅、组合秋千、固定建筑或公共设施长凳、散件、二手或翻新家具及租赁。排除固定商店、互联网或邮购及其他销售路线。零售装配、锯切、打磨、涂装、修理及安装不属本成品零售方法；实际发生时，准入前须采用经审查的扩展方法并完整计资源，不得删去负荷。最终保留交付后的消费者出行、顾客装配、正常使用维护及最终家庭处置在边界外；零售商安排配送和可追责索赔、替换及废物仍在边界内。 |
| representative_product | 实际g的完整木框架庭院长凳，非特定型号 |
| production_route | 原料及成品制造→供应商发运→储存运输→摊位交易及配送→权利与废物关闭 |
| market_state | 全新完整已装配长凳或完整已标识套件，按g分层 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 全新完整木框架庭院长凳的市场摊位零售 |
| How much | 一个最终履行的原始单凳交付权利 |
| How well | 实际g、木框架、完整合格并最终保留；H另计 |
| How long or cycle | 原始队列至合同索赔及责任废物完成；无默认使用寿命 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 全新完整木框架庭院长凳的市场摊位零售 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际g：家用长凳功能、主要木框架分类、木种及材料BOM和涂饰、尺寸及声明座位容量、已装配或完整套件状态和零件清单；原物/交付权利/批次ID；商户及实际摊位交易；供应商发运门；场址和期间及索赔关闭；实测质量、包装BOM和暴露历程；全部来源组件归属、原生活动和分配；配送路径；实际废物去向；身份及不确定性。 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 | Item(s) | Q计原始已履行单凳权利，不是支付、座位或部件数。 |
| m_native | all cards |  |  | 每参考流，独立原生A_i/Q仅一次；已归属资源V_i/Q不再乘B/D。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 携完整原商品向量的供应商发运 |
| starting_condition_role | 含商品的零售接口 |
| product_classification_scope | CPC 3.0 62441; narrower |
| recursive_input_rule | 原物转移保留向量，同队列顾客退回不重复零售或制造 |
| upstream_dataset_requirement | b_source; a_upstream; a_goods |
| disclosure | 实际g：家用长凳功能、主要木框架分类、木种及材料BOM和涂饰、尺寸及声明座位容量、已装配或完整套件状态和零件清单；原物/交付权利/批次ID；商户及实际摊位交易；供应商发运门；场址和期间及索赔关闭；实测质量、包装BOM和暴露历程；全部来源组件归属、原生活动和分配；配送路径；实际废物去向；身份及不确定性。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | retail | 通过有人值守市场摊位向最终消费者销售的全新完整、非动力、独立式家用庭院长凳，主要采用木框架。完整项为一张已装配长凳，或具有全部规定组件与连接件的一套已标识完整长凳套件；套件与已装配物分别按配置分层。记录实际配置g后，各木种、品牌、尺寸、颜色、涂饰及连接设计均可准入。主要木框架将商品38112与被排除的金属框架座椅38111区分；长凳功能和完整项状态将本类与桌、散件和建筑工程区分。本规则是一类可复用产品，不是特定型号，也不声称相同座位性能。 排除主要金属框架座椅、办公家具、动力或躺椅机构、软包座椅、组合秋千、固定建筑或公共设施长凳、散件、二手或翻新家具及租赁。排除固定商店、互联网或邮购及其他销售路线。零售装配、锯切、打磨、涂装、修理及安装不属本成品零售方法；实际发生时，准入前须采用经审查的扩展方法并完整计资源，不得删去负荷。最终保留交付后的消费者出行、顾客装配、正常使用维护及最终家庭处置在边界外；零售商安排配送和可追责索赔、替换及废物仍在边界内。 UNSD确定分类；Romford记录庭院长凳摊位及配送，IKEA独立展示木制户外长凳类别。两者均不证明特定供货关系、当前材料数量或通用规格。 | unsd-624; unsd-62441; romford-furniture; ikea-benches |
| b_cohort | retail_service; retained_bench | 采集前固定原始交付权利队列、首次收货、最后纳入订单、实际合同索赔截止日及解决日。Q为最终由至少一张被保留的完整合格配置g长凳或套件履行的不同原始单凳交付权利数。组合销售分解到单凳权利，不按任意订单数。替换或免费补偿长凳不新增Q；保留其独立实物ID及全部负荷。每个被保留实物ID只归属一个最终权利，不得复用来关闭两个权利。H为实际被保留的完整合格实物长凳数，故可大于Q。不合格但保留的商品须在完整报告前具有独立状态特定去向。仅退款不取消继续有效的合格权利。Q须为正；未解决索赔给出不完整结果。不代表座位时间或尺寸等效。 |  |
| b_gates | all exchanges | 纳入实际林业或材料生产、加工干燥、长凳及组件制造、涂饰、适用时工厂装配、连接件及原包装、资本维护、公用资源、排放及废物，直至供应商发运。其后纳入运输、摊位外储存、搭设陈列销售、搬运、支付、零售商安排末端配送、退回及责任范围内废物完成。按a_goods完整平衡分离原始M、转入前期保管P、本期毛C及转出T。商品因子只拥有M及净转入前期P；本期服务材料行拥有各自本期资源减仅一次转出保管，包括实际期末库存。不得把M已含材料涂饰或C已含本期仓储作业加入goods。原顾客内部G/R为保管移动，不是新增制造。转移携准确原始及累计保管台账与来源行归属。 |  |
| b_source | all bounded sources | 逐准确供应商或自营作业，在准入前绑定实际配置、起止门、组件阶段期间归属、原生输出D、完整资源向量B及原来源哈希。B包括人员及支持、空间、资产制造维护报废、能源、水、实际材料和释放、空闲搭设失败活动及废物。匹配因子B/D要求D>0；已验证归属资源向量V直接用V/Q，包括零活动失败。不得由价格换资源。额外材料、能源、清洁或作业在完整使用前须有独立原子卡、采集及来源归属。经核实完整服务合同不必机械拆分，各已含组件须从其他来源排除。 |  |
| b_ownership | freight; storage; pitch; handling; payment; electricity; corrugated; film | 货运负责实际车辆、驾驶人员及运输道路资源；仓储负责其独立空间、搬运和公用组件；摊位负责摊位遮棚展示设施及声明的清洁支持；搬运负责未被摊位仓储包括的人时和工具。支付负责互斥终端和远程网络计算组件。独立电力须以电表及合同证明被各服务B排除。原供应商包装属于商品，瓦楞纸板片与LDPE膜卡只计商户额外消耗材料。独立资产同时使用不构成重复。 |  |
| b_condition | water_uptake; water_release; all physical goods/waste | 对实际木凳及包装配置和暴露历程，按c_condition要求独立验证的方向性水资料，包括吸收、释放及任何已验证界限；净质量不变不能证明两个零。凳与包装间转移在选定载体内部。涂饰挥发物、磨耗或泄漏等其他释放须在声称完整清单前具有准确物种或载体、介质卡及既有经审查适用测量或模型合同。发生或数量未知意味着不完整，不等于零。不宣称新的实验室实验或例行检测发生。 |  |
| b_waste | waste_bench; waste_corrugated; waste_film; treat_bench; treat_corrugated; treat_film | 整张长凳或套件废物为实际组成特定复合载体，包括永久附着涂饰及五金；来源不是纯木材。经核实完整接收合同可保留整载体。若发生分离，母体实物载体只注销一次，并以守恒归属建立实测子载体及原子卡。废物输出是外部实物净转移，处理输入唯一拥有链资源和下游残余及排放。完整报告前须有实际最终去向、全部阶段资源及已解决期末废物；预期情景明确为不完整。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 全新完整木框架庭院长凳的市场摊位零售 | required | b_scope | foreground | retail_service |

### 过程：全新完整木框架庭院长凳的市场摊位零售 (`retail`)

#### 输入

##### 产品流

###### 原始全新完整木框架庭院长凳 (`goods`)

按a_goods的原购入单位当量。准确V_goods=V_M+V_P只含原组件涂饰包装及净转入历史保管；全部本期C_k唯一归属本期服务材料行。N为原转入单位减互斥实际期末及非顾客转出单位，不是顾客退回。N>0时使用准确队列V_goods/N；N=0时保留绝对V_goods/Q及台账身份。不再添加内含成分或转出抵扣。

- 选定流：原始全新完整木框架庭院长凳
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N/Q Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 长凳货批道路货运服务 (`freight`)

按c_freight的封闭车次毛载荷活动，含零售商安排顾客配送。来源因子拥有全部已分配载货空驶失败车次组件。

- 选定流：长凳货批道路货运服务
- 流属性/单位：运输功 / tkm
- 数量规则：A_f/Q tkm
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_freight`
- 来源：

###### 常温干燥长凳仓储提供服务 (`storage`)

按c_native/a_capital采用实际预留仓储体积小时，包括为队列预留但未用体积；来源拥有其他位置排除的准确仓库搬运公用组件。实际供暖制冷须依据证据纳入，不能假定不存在。

- 选定流：常温干燥长凳仓储提供服务
- 流属性/单位：体积时间 / m3*h
- 数量规则：A_storage/Q m3*h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_space`
- 来源：

###### 市场摊位及遮棚提供服务 (`pitch`)

实际预留摊位面积小时，含搭设陈列清场及责任内闲置；完整来源含已定义遮棚展示清洁支持组件，各只有一个所有者。

- 选定流：市场摊位及遮棚提供服务
- 流属性/单位：面积时间 / m2*h
- 数量规则：A_pitch/Q m2*h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_space`
- 来源：

###### 长凳零售搬运劳动服务 (`handling`)

收货、核对套件完整性、搬运陈列销售索赔及废物交接的实测人时。仅含未被其他来源拥有的作业支持和工具，资本维护按a_capital。不授权被排除的装配或涂饰。

- 选定流：长凳零售搬运劳动服务
- 流属性/单位：时间 / h
- 数量规则：A_handling/Q h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_work`
- 来源：

###### 电子支付处理服务 (`payment`)

准确队列事件资料的实际终端占用小时；c_payment将互斥终端加远程资源向量换成匹配每小时因子，零小时绝对资源另保留。按实际电子事件发生条件纳入；纯现金缺席须核对台账，不作假设。

- 选定流：电子支付处理服务
- 流属性/单位：时间 / h
- 数量规则：A_pay/Q h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_payment`
- 来源：

###### 低压电力 (`electricity`)

对各来源B均排除的负载按a_pool归属互不重叠校准电表差值，包含启动待机及声明电网损耗来源结构。缺仪表来源即不完整，不以额定功率替代。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：A_electricity/Q kWh
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：

###### 瓦楞纸板防护片 (`corrugated`)

按c_native计商户额外消耗瓦楞防护材料，声明实际等级胶粘剂涂层。原工厂包装制造留在商品。消费者保留防护材料不算零售废物。

- 选定流：瓦楞纸板防护片
- 流属性/单位：质量 / kg
- 数量规则：P_corrugated/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_pack`
- 来源：

###### 低密度聚乙烯防护包装薄膜 (`film`)

仅实际聚合物身份有证据时计额外消耗LDPE薄膜，其他聚合物须各自原子卡。按c_native避免重复原包装或复用制造。

- 选定流：低密度聚乙烯防护包装薄膜
- 流属性/单位：质量 / kg
- 数量规则：P_film/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_pack`
- 来源：

###### 废弃木框架长凳的完整链处理服务 (`treat_bench`)

完整长凳或完整套件载体的准确组成状态接收链合同。原生kg是唯一首次进入，不是每次发运，完整链失败阶段归属按c_waste。处理因子不含原制造。

- 选定流：废弃木框架长凳的完整链处理服务
- 流属性/单位：质量 / kg
- 数量规则：E_bench/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废瓦楞纸板的完整链处理服务 (`treat_corrugated`)

实际分离瓦楞纸板废物唯一首次进入kg，按c_waste匹配接收者状态处理链，排除长凳载体及内含纸重复。

- 选定流：废瓦楞纸板的完整链处理服务
- 流属性/单位：质量 / kg
- 数量规则：E_corrugated/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废LDPE包装膜的完整链处理服务 (`treat_film`)

按c_waste计实际已识别LDPE废物唯一首次进入kg，并有完整接收处理链资源来源。

- 选定流：废LDPE包装膜的完整链处理服务
- 流属性/单位：质量 / kg
- 数量规则：E_film/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

##### 废物流

##### 基本流

###### 来自空气的水蒸气 (`water_uptake`)

按c_condition从实际环境空气进入准确长凳及包装载体的累计方向性外部水，与释放及供应商已拥有时段分开。

- 选定流：来自空气的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：U/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_condition`
- 来源：

#### 输出

##### 产品流

###### 全新完整木框架庭院长凳的市场摊位零售 (`retail_service`)

按b_cohort/c_reference履行的一个原始单凳交付权利，包含商品及责任零售资源，不是等寿命服务。

- 选定流：全新完整木框架庭院长凳的市场摊位零售
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 最终保留的完整木框架庭院长凳 (`retained_bench`)

权利下实际保留的合格实物伴随长凳或完整套件，H含保留的合格免费补偿。使用含商品服务时不独立分配，也不再次计负荷。

- 选定流：最终保留的完整木框架庭院长凳
- 流属性/单位：物品数量 / Item(s)
- 数量规则：H/Q Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

##### 废物流

###### 废弃完整木框架庭院长凳 (`waste_bench`)

按c_waste计实际状态载体外发减接收方退回的外部净质量，不是产生J。包含实际涂饰五金，损坏完整长凳或套件可保留为一已核实载体；分离子项须注销母体并有自身卡。

- 选定流：废弃完整木框架庭院长凳
- 流属性/单位：质量 / kg
- 数量规则：W_bench/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废瓦楞纸板 (`waste_corrugated`)

按c_waste计分离瓦楞废物外部净质量，包含实际废弃的原包装及新增包装，不含消费者保留材料。

- 选定流：废瓦楞纸板
- 流属性/单位：质量 / kg
- 数量规则：W_corrugated/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废LDPE包装薄膜 (`waste_film`)

按c_waste计独立识别LDPE废物外部净质量，不假定所有透明膜均为LDPE。

- 选定流：废LDPE包装薄膜
- 流属性/单位：质量 / kg
- 数量规则：W_film/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

##### 基本流

###### 进入空气的水蒸气 (`water_release`)

按c_condition计向实际环境空气累计方向性外部释放，不是净损失，不与准确供应商处理来源重复。

- 选定流：进入空气的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：E/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_condition`
- 来源：

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_pool | all resource pools | 逐互斥资源池先追踪全部受益者直接切片V_direct,j。R=B-sum_all V_direct,j；V_target=V_direct,target+R*d_target/sum_all d_j。要求R>=0、完整正分母且份额和为一。全共享B可用B*d/sum_all d。已归属V不再分配。人员残余按实测任务人秒，空间公用资源按预留面积小时，独立仓储按预留体积小时，工具运行按资产使用小时。完整B保留失败、搭设及闲置，并重分给全部实际受益者。实物原生活动A与资源向量V是不同量。 逐组件仅以独立实测同组件覆盖物理需求配对移除直接资源：d_remaining=d_total-d_covered。已完全覆盖范围移出剩余需求，部分直接范围保留未匹配作业／容量；已直计作业仍用独立共享基础／资本时保留其独立驱动。剩余 d_target/sum_all d_j 始终用全部受益者这些剩余驱动，含负责失败／闲置容量。负担量或费用份额不能证明覆盖原生需求。剩余为正而剩余分母未知／零时保留绝对量并判不完整。 |  |
| a_capital | pitch; storage; handling; payment; freight | 逐物理独立完整资本向量K（制造及最终处理）按实际全受益者寿命驱动L分配：摊位遮棚用预留m2*h，仓库用预留m3*h，展示试用搬运工具用实际资产使用h，车辆用含空驶的车公里。V_K,target=K*d_target/L。完整K保留无预留空置及闲置，不乘利用率，也不以可用容量除占用目标活动。全部份额须用尽K。寿命未完成采用实测至今加有记录剩余使用预测、不确定性及事后调整。维护按自身覆盖时段全部受益者原生驱动分配，除真实寿命维护外不套寿命分母。远程组件按c_payment。 |  |
| a_goods | goods; all current input resource rows; stock transfers | 逐原物u及本期资源行k建立四个互斥台账。I为期初库存、购入和外部转入，每个原物仅一次；O为实际期末库存与非顾客转出的互斥并集。同队列顾客G/R不进入I或O。M_u为原始制造、涂饰及初始包装向量；P_u,k为进入本研究期间前已经累计的保管向量，不含M_u；C_k为按a_pool及具体规则归属于本管理台账全部原物的本期毛资源向量，包括之后进入O的原物及责任内失败损失。保留不变M_u和可追踪P_u,k；按实际原物或货批的预留、作业或其他原生驱动计量本期C_u,k，全部受益者包括O。本期剩余资源采用同一适用a_pool或具体驱动分配；无法回收损失和失败活动保留在其责任队列，不得消失。N=count(I)-count(O)。V_M=sum_I M_u-sum_O M_u；V_P=sum_I,sum_k P_u,k-sum_O,sum_k P_u,k；V_goods=V_M+V_P。仅goods行拥有V_goods：含转入历史保管减转出历史保管，排除全部C_k。每个本期行k拥有V_k=C_k-sum_O C_u,k，按实际适用包括仓储、摊位、搬运、货运、支付、电力、额外包装及处理。转出或期末记录携带T_u=M_u+sum_k(P_u,k+C_u,k)；接收方以清单和来源行哈希将其一次纳入下一期M/P台账。完整对账为V_total=V_goods+sum_k V_k=sum_I(M_u+sum_k P_u,k)+sum_k C_k-sum_O T_u。实物库存、原生服务活动及方向性水量仍独立计量；资源向量转移不是虚构实物逆流或负排放。责任内损失、拒收及废物继续承担负荷。仅N>0时N/Q使用准确V_goods/N；N=0但V_goods非零时保留带台账身份的绝对V_goods/Q，不虚构件数。同样A_k为零但V_k非零时保留绝对V_k/Q。每个资源组件只归属一个行并仅用一条归一化路径，不增加另一转移抵扣行。N为负、不一致或向量抵扣无法解释时须先对账才能完成。 |  |
| a_upstream | goods; all material sources | 来源准入首先要求按实际路线细分并直接归属。每个剩余上游联合产出阶段必须已有独立审查的阶段方法合同，固定共同交接点、全部产品共产品废物、资源池、属性单位基准、实测驱动和分母、公式及持久决策引用。不继承未具体定义的供应商分配，也不留待建模选择。干质量驱动须具备准确组件原始水分或干质量记录，采用独立审查测量协议、调湿校准及抽样不确定性，w明确为湿基且m_dry=m_wet*(1-w)；否则来源不完整。不引入默认木材含水率、密度、碳分数或未来碳储存回收信用。 本候选 PCR 将 GHG Product 第9章操作化：细分／直归后，物理依据须具独立审查的来源特定资源／产出因果、完整实际全部产出数量／状态／功能及适用来源工况的公式，并对每项产出／购买者／版本一致固定。仅干质量测量不证明该依据；化学／功能不同木材／共产品池不自动按干质量分配。剩余不可分池若固有无法建立或使用代表性物理依据，固定方法为对整个共同剩余池经济分配，X_j=Direct_j+R*q_j*p_j/sum_all(q*p)。q_j 为共同关口独立实测有用产量；p_j 为匹配生产年度十二个月数量加权净出关口价值，含币种／基准日期，仅有后续市场价时有据扣后续成本。全部有用产出及原成品库存参与；直接操作单列，但不把共同池受益者移除。废物／处置费及假想避免产品无分母价值或抵扣。可取得物理数据、数量或可靠价值缺失仍为实例缺证，不是回退许可。来源工程师／保管人与独立审查者在准入前绑定一手因果／不适用证据、唯一方法、有效日期及全部产出闭合，不是供方自选菜单，这些固定分支不要求新增 PCR。每分支均用互斥原成品／在制／其他转出集合及匹配实际关口／状态／来源版本核 V_dispatch_stage=V_open_stage+V_current_stage-V_close_stage-V_WIP_stage-V_transfer_stage；仅独立实测同实际产出的正 D_dispatch_stage 除该向量。在最终长凳发运门，D 为同批完整发运原件数，不是全部生产量或 Q。保留预先承诺活动失败／返工／准备、全部有用产出为零时的绝对责任及全部原库存／来源修正；不得用整生产向量除较小发运分母或按当前湿质量估库存。 各经济关口全部实际有用产量 q_j 非负，已核实同关口价值非负；真实零价有用产出仍明确保留在产出／价值登记中，采用其实际零份额，不遗漏身份或库存。负价处置按实际废物／处理责任分类，绝非有用产出信用或负分母；未决负值仍为分类／估值缺证。R=0 时保留直接向量而不计算经济分数。R>0 且完整匹配关口总价值非正或未知时，保留共同池绝对责任并判分配不完整；不编造价格／等份、不删产出、不换方法。 | ghg-product-allocation |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | goods; retail_service; retained_bench | 原始记录 | 原物母子权利替换ID；g；BOM及完整套件清单；日期；I内部转入子类别互斥；O内部期末及非顾客转出子类别互斥；同一原物ID可同时出现在I及O；独立实物G/R事件；验收保留；退款；索赔关闭；M_u原始向量；P_u,k前期保管向量；C_k本期毛向量及C_u,k逐原物原生驱动分配；T_u转出期末清单；来源行哈希；包括转出物的全受益者驱动；实测净毛kg | 商户逐实物事件扫描计数原物并核对完整套件清单，使用校准秤、实测皮重和签字验收收货；权利与退款另采。每次入账取得来源责任人分开的M与P，不准入可能包含本期C的不可分因子。本期服务责任人标记各实际原物货批及全部受益者驱动；商户将其毛C和逐原物C_u,k与包括期末转出物的完整管理台账对账。每次期末或非顾客转出交接签发T_u，含原物来源行ID、哈希、M/P/C分项及接收确认；转出扣除与接收库存只核对一次。独立核对a_goods完整向量等式与cp_stock实物计数；拒收持有状态不移除库存。缺前期本期分配或接收转移证据即不完整，不视为零或假定抵扣。 | Item(s); kg | 每次收货发运退回转移及关闭 | 完整队列及关联来源时段和资本寿命 | 具名实际场址、商户及供应商 | 每参考流 | 具名责任人、校准、原件哈希、全用户覆盖、核对及不确定性 |
| cp_sources | retail | all input sources | 原始记录 | 供应商；实际门配置组件阶段时段；来源hash；原生D及单位；完整B；直接切片；全部受益者驱动；资本寿命维护预测；上游已审查阶段合同；完整性缺口; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to; stage_common_gate; all_output_function_state_quantity; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; all_output_gate_values; matched_price_year_currency; allocation_reviewer_decision; allocation_valid_from_to; source_version; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; original_stock_dispatch_IDs; economic_output_quantity_nonnegative; useful_zero_price_register; negative_value_classification; economic_total_gate_value; zero_residual_no_division | 商户核查者在来源准入前取得完整原供应商或自营清单和资源资产合同，来源责任人用校准记录及全部用户核对B/D。按b_source/a_pool/a_capital/a_upstream/c_payment检查实际组件纳入及来源不确定性，缺方法或资源覆盖不能以费用或未声明默认值替代。 | 声明的原生单位 | 每次来源配置时段或寿命证据改变 | 完整队列及关联来源时段和资本寿命 | 具名实际场址、商户及供应商 | 每参考流 | 具名责任人、校准、原件哈希、全用户覆盖、核对及不确定性 |
| cp_freight | retail | freight | 原始记录 | 车次路段货批原物ID；载货空驶失败路线；签字毛kg；GPS里程km；包括库存受让方的全部客户；车辆寿命维护km；路段资本K_s、实际全用户寿命车公里L_s、车次车公里v_tour,s、寿命预测不确定性；互斥非磨耗维护时段全用户车公里；准确已审查磨耗维护合同及轴荷轴类轴数、函数参考单位、路段路层干预、有效时段与全用户当量轴公里；B/direct/all_A；C_f；转出C_u,freight; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to; vehicle_load_configuration; payload_mass_capacity_kg; effective_reserved_volume_capacity_m3; all_cargo_measured_kg_and_reserved_m3; capacity_validity_period; limiting_constraint_evidence; capacity_utilization_bounds; original_leg_constraint; paired_direct_covered_mass_volume; remaining_capacity_normalized_driver; co_limited_all_beneficiary_scenarios; constraint_sensitivity_and_uncertainty | 承运人称实际货批毛载荷并记录含末端配送、返程及空驶的每一路段，核对里程GPS、货单及全部客户。来源责任人在构建B前提供完整车辆司机向量、分开的道路资本维护来源组件及各自全用户分母。核实资本实际寿命车公里不含轴权重；仅适用时按独立审查磨耗合同核实维护车型轴荷、函数参考单位及全部用户时段覆盖。不虚构荷载指数。保留预测校准来源不确定性及所有空驶。商户随后按a_goods核对C_f及逐物转出货运保管。缺距离、完整资本驱动或维护基准即不完整，不采用未审查代理。 来源期间前及每次实际装载／配置改变时，承运／来源工程师及商户核查者确认可用容量、几何／预留、完整载货主约束比值及配对剩余组件需求；双约束时保留全部一致情景并核每项受益者向量及转出保管。 | kg; km; tkm; m3; 无量纲容量比 | 每个封闭车次及实物路段 | 完整队列及关联来源时段和资本寿命 | 具名实际场址、商户及供应商 | 每参考流 | 具名责任人、校准、原件哈希、全用户覆盖、核对及不确定性 |
| cp_space | retail | storage; pitch | 原始记录 | 场址空间责任人；预留长宽高；起止时间戳；全受益者预留；未用预留空间；组件资产表；寿命维护驱动；来源归属; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to | 以校准尺寸测实际预留摊位占地m2及仓储包络m3，逐不重叠预留时段按h积分。所有者按a_capital记录搭设闲置变化、全部用户及完整资产寿命预测，核对独立门和公用资源。不由销售收入或标称长凳尺寸推断仓储。 | m2*h; m3*h | 每次预留变化、场次及资产修订 | 完整队列及关联来源时段和资本寿命 | 具名实际场址、商户及供应商 | 每参考流 | 具名责任人、校准、原件哈希、全用户覆盖、核对及不确定性 |
| cp_work | retail | handling | 原始记录 | 人员任务组件ID；起止；搭设闲置失败索赔；全部用户；工具使用寿命维护；来源排除; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to | 商户以时间戳日志记录实际人任务分钟并核对排班，除60得人时。工具所有者记录实际使用寿命驱动、直接切片及排除。包含失败作业，区分自有工具与摊位仓储组件。 | min; h | 每项任务和班次，包含索赔 | 完整队列及关联来源时段和资本寿命 | 具名实际场址、商户及供应商 | 每参考流 | 具名责任人、校准、原件哈希、全用户覆盖、核对及不确定性 |
| cp_payment | retail | payment | 原始记录 | 终端ID；占用起止h；事件ID类型配置结果；全部匹配事件数；远程B；CPU内存网络其他硬件BOM及寿命时段驱动；仪表；闲置；来源hash; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to; target_request_IDs; target_component_counters; C_remote_target | 支付供应商导出分类型时间戳授权扣款退款失败日志及实际物理组件记录；商户核对支付和索赔台账，不以费用转换。按c_payment完整核对事件及原生小时分子，只使用互斥组件来源。纯现金缺席须全期间台账和设备检查。 | h; Item(s) | 每次事件及组件来源时段 | 完整队列及关联来源时段和资本寿命 | 具名实际场址、商户及供应商 | 每参考流 | 具名责任人、校准、原件哈希、全用户覆盖、核对及不确定性 |
| cp_energy | retail | electricity | 原始记录 | 电表组件ID；校准起止kWh；时段；全部用户直接切片；电网来源及排除; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to | 运营责任人在实际时段边界读取独立校准电表，核对账单及组件纳入图。差值为原生kWh，仅按a_pool分配剩余共享池。缺仪表或有效来源保持不完整。 | kWh | 每场次及待机时段 | 完整队列及关联来源时段和资本寿命 | 具名实际场址、商户及供应商 | 每参考流 | 具名责任人、校准、原件哈希、全用户覆盖、核对及不确定性 |
| cp_pack | retail | corrugated; film | 原始记录 | 材料等级批次聚合物证据；原及新增包装ID；期初收货期末未用转出；净质量皮重；复用及顾客保留数量 | 商户使用校准秤称各实际材料批次或独立追踪项，记录实测皮重并按c_native核对材料库存。原包装复用不新增制造。不采用默认厚度密度换算，准入前识别胶粘剂涂层和其他实际材料。 | kg | 每批领用退回转移及废弃 | 完整队列及关联来源时段和资本寿命 | 具名实际场址、商户及供应商 | 每参考流 | 具名责任人、校准、原件哈希、全用户覆盖、核对及不确定性 |
| cp_waste | retail | all waste and treatment cards | 原始记录 | 载体母子ID；实际组成状态；W0/J/转入/R/转化入/U/G/W1/母注销/E；唯一入链；阶段接收失败最终去向；接收方及来源B/D; carrier_state_compatibility; W_out; W_in; exact_inward_outward_IDs | 废物责任人使用校准秤在产生及每次交接称实际载体，区分包装皮重，并取得直至最终去向的签字接收阶段记录。按材料母子谱系及实际状态核对c_waste。相关外部转移由既有验证方向性来源提供，缺转移去向证据仍不完整。已核实完整复合合同无需拆分。 | kg | 每次产生交接转化及完成 | 完整队列及关联来源时段和资本寿命 | 具名实际场址、商户及供应商 | 每参考流 | 具名责任人、校准、原件哈希、全用户覆盖、核对及不确定性 |
| cp_condition | retail | water_uptake; water_release | 原始记录 | 载体片段ID；木材涂饰包装BOM；初末状态；实际湿度温度时间历程；方法资料版本hash；累计U_e/E_e kg；n_e；界限协方差；覆盖和供应商归属 | 商户记录实际载体暴露变化，来源保管者提供已经审查验证的独立方向原始记录及准确累计原生产出。核查者按c_condition匹配完整历程、方法范围和不确定性，不重置状态或再次乘时间。其他实际释放在完成前须有另经审查物种介质方法及原子卡，不虚构操作实验。 | kg | 责任保管期内每次暴露条件变化 | 完整队列及关联来源时段和资本寿命 | 具名实际场址、商户及供应商 | 每参考流 | 具名责任人、校准、原件哈希、全用户覆盖、核对及不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | retail_service; retained_bench | Q按b_cohort计已解决不同原始单凳权利；H计与之关联的全部被保留完整合格实物长凳。服务=Q/Q=1 Item(s)；实物伴随输出=H/Q Item(s)，不自动为一。退款、原件及替换件ID、验收和实物保留分别记录。 | entitlement_ID; original_and_replacement_ID; accepted_state; retained_state; claim_closure | Q; H; 1 Item(s); H/Q Item(s) |  |
| c_stock | goods; retained_bench | 商户实物单位台账：期初+新收货+外部转入+顾客R=顾客总交付G+期末+其他转出+实物转废+实物转检+实物损失。右侧各去向互斥，拒收但仍持有者留在期末。整套件采用原母体ID及核实完整零件清单；分离时注销母体并建立子台账，不将子项算完整长凳。按c_condition/c_waste以独立外部吸收释放及转化核对并行实际状态材料及包装质量；原计数标记和负荷向量不随湿度改变。完整队列层面内部G/R抵消。 | opening; new_receipts; transfer_in; G; R; closing; transfer_out; waste; test; loss; parent_child; actual_mass; U; E | physical_count_and_material_balance; I; O; N; original_vector_ownership |  |
| c_native | all input cards | 目标原生A_i独立采集，绝不固定为Q。按a_pool或具体规则逐组件构建本期毛资源向量C_i，其目标为包括转出期末库存的完整管理原物台账。归一化前按a_goods只执行一次V_i=C_i-sum_O C_u,i。具体规则将中间向量称为V_i时，在此转移步骤前须视为毛C_i；原商品行则使用V_M+V_P。保留实测原生A_i不变，使用所得准确净V_i/A_i因子，不再抵扣一次转移。A_i>0时准确队列来源因子F_i=V_i/A_i，卡A_i/Q乘F_i等于V_i/Q。既有B_i/D_i因子仅在有证据同质匹配服务池、完整B_i对应全部匹配原生产出D_i时准入，此时构建毛C_i=(B_i/D_i)*A_i，不再乘目标分数；随后必须先按a_goods仅执行一次净额步骤V_i=C_i-sum_O C_u,i，再归一化。已经目标归属的B_i不得再除全用户D_i并乘目标A_i。已归属向量仅在证据证明a_goods转出保管净额处理已完成后才直接使用V_i/Q；否则它仍为毛C_i，须先执行该步骤。零活动已发生V_i绝对保留。每个资源结果只归一化一次，不同时使用活动因子与绝对向量两条路径。具体c_freight/c_payment/c_waste仅覆盖其原生组件构建及转换，绝不覆盖a_goods必需且仅一次的归属及转出保管净额处理。若具体规则已完成该净额处理，须保留证据且不得重复。g除1000为kg，分钟除60为h，毛kg*km除1000为tkm；无标称质量密度或费用转换。新增包装P=期初+外部收货-期末-互斥未用转出；消费者保留包装属于消耗P，不是废物。 提供方同质因子准入还须有独立证据：在声明配置／状态／期间内，相同本征活动对每项来源受益者代表相同相关组件作业／容量。标签或事件类型相同不足；否则按实际组件归属构建目标毛 C_i，并按既有规则仅一次扣转出 C_u,i 后才用 V_i/A_i。不改变 M/P/C 归属或实测原生量。 | A_i; B_i; D_i; C_i; O; C_u_i; outgoing_netting_evidence; V_M; V_P; V_i; Q; native_unit; packaging_stock; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to; stage_common_gate; all_output_function_state_quantity; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; all_output_gate_values; matched_price_year_currency; allocation_reviewer_decision; allocation_valid_from_to; source_version; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; original_stock_dispatch_IDs | C_i=(B_i/D_i)*A_i where matching factor applies; V_i=C_i-sum_O C_u_i for current resources; V_goods=V_M+V_P; A_i/Q; V_i/Q; P |  |
| c_freight | freight | 固定封闭车次，包含供应商摊位仓库顾客配送、返程、失败、空驶及调位。A_f=sum_target(毛载荷kg*载货km)/1000，采集包含其他客户的全部货批。先构建整个实际车次资源向量B，再分配货批。车辆资本按全用户完整寿命车公里，车辆维护按自身时段车公里。逐路段s分离完整建设资本K_s与维护组件。资本归属为K_s*v_tour,s/L_s，其中v_tour,s为该路段实际车次车公里，含空驶；L_s为同路段资本寿命内全部用户车公里，各车型按实际车辆计数，不按轴加权。完整资本、闲置容量、实测至今加有记录剩余使用预测、不确定性及事后调整遵循a_capital，不用容量分母或利用率折扣。非磨耗维护按自身覆盖时段全部用户车公里。磨耗相关路面维护组件才可采用独立审查的准确适用轴当量合同：实际轴荷、轴类、轴数、当量函数及参考基准单位、路段路层干预、有效时段和全用户当量轴公里分母须匹配其完整组件向量；车次分子对载货及空驶使用同一函数单位。不假定指数，也不将磨耗模型扩展至资本。缺资本寿命驱动或已验证维护合同即不完整。资本及各维护组件互斥。完整B构建后才计算R=B-sum_all direct；C_f=direct_target+R*d_capacity_target/sum_all d_capacity_j，按下文固定容量归一化剩余需求方法。完整实测 A_f 仍为本征 tkm，不以 d_capacity 替代。按a_goods从C_f仅扣一次转出本期保管得到V_f；无转出分配时V_f=C_f。用准确V_f/A_f乘A_f/Q，或直接V_f/Q，不并用。A_f=0责任内行程保留绝对V_f/Q。处理已负责的废物链运输从此排除。 GHG Product 框9.1支持按实际限制承载因素选质量或体积；以下跨路段算法为本候选 PCR 政策，不是 GHG 已实证验证公式。来源期间前固定车辆／载货配置、有据可用载荷质量容量 M_cap（kg）、有效可预留装载体积 V_cap（m3）、装载／堆叠约束和测量不确定性；每次装载／配置改变均核适用性。逐载货段 l 保留全部受益者实际承运毛质量 m_jl 及互不重叠有效占用／预留体积 v_jl，含有理由的实体不可用装载空间、责任人及原预留记录；不能用通用密度或标称长凳包络替代。直接资源移除前以完整载货计算 r_m,l=sum_j m_jl/M_cap,l 及 r_v,l=sum_j v_jl/V_cap,l。不确定性区间可区分较大比值时，该比值固定该段主约束，未满载段同样处理，绝不按较低结果选择。质量主约束段 d_jl=(m_remaining,jl/M_cap,l)*km_l；体积主约束段 d_jl=(v_remaining,jl/V_cap,l)*km_l。覆盖质量／体积须为同组件／直接覆盖货物作业范围的独立证据；部分直接仅扣其匹配覆盖作业，完全覆盖不留剩余作业，独立共享车辆／基础容量仍用时保留自身驱动。不能由负担／费用份额推覆盖作业，也不能在移除直接切片后改变原完整载货主约束。d_capacity_j=sum_l d_jl，两分支均为容量归一化 km，绝不相加 kg*km 与 m3*km。空驶将实际资源留在固定闭合车次，不造货物驱动。两约束同时限制或不确定性内无法区分时，对每个有关路段均计算完整质量与体积约束分配：各受益者份额全部一致则采用同份额，否则固定保留全部一致路段情景的有限集合及结果界限，作为约束不确定性输出。每情景对全部受益者使用相同路段约束，并逐组件满足 sum C=B；购买者不能选端点、不任意50/50混合、不将未解析约束影响宣称唯一标量。已知未满载本身不是缺数；容量／预留／覆盖缺失或载货配置不被质量／体积记录表示，明确为实例缺证。不相容或重叠容量／载荷记录须对账，不捏造利用率。零载货责任车次保留既有绝对向量／归属规则。每完整情景均仅一次执行 a_goods 转出保管净额，再按不变 V_f/A_f 换算；传播联合界限并对全部购买者保留来源版本／期间。每个情景是一套完整全车次分配，保留跨路段、产出及受益者共同来源／测量协方差和相关性。不能把不同情景逐产品或逐路段有利端点拼成一套可行分配。两套完整约束情景须两者测量完整；普通缺测不是情景不确定性。 | tour; consignment; gross_kg; loaded_empty_km; vehicle_lifetime_km; K_s; L_s; v_tour_s; road_capital_lifetime; maintenance_interval; reviewed_wear_contract; B; direct; all_A_j; C_f; outgoing_C_u_f; Q; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to; vehicle_load_configuration; payload_mass_capacity_kg; effective_reserved_volume_capacity_m3; all_cargo_measured_kg_and_reserved_m3; capacity_validity_period; limiting_constraint_evidence; capacity_utilization_bounds; original_leg_constraint; paired_direct_covered_mass_volume; remaining_capacity_normalized_driver; co_limited_all_beneficiary_scenarios; constraint_sensitivity_and_uncertainty | A_f/Q tkm; V_f/Q | ghg-product-allocation |
| c_payment | payment | 终端与远程向量互斥。终端寿命资本按全部受益者实际占用h并重分完整闲置；运行按时段计量能源及实际占用h用a_pool。远程网络资本按全用户寿命传输字节，时段网络能源按全用户时段字节。服务器硬件按有证据BOM只划分一次：CPU资本除全用户寿命核秒，内存资本除全用户寿命预留GB秒，其他硬件资本除全用户寿命预留服务器时。不加异单位或再计整服务器。运营组件用子表；不可分剩余电力制冷按全用户实际时段服务器时。保留完整闲置、预测及事后调整。对每个实际目标授权／扣款／退款／失败请求 ID，按规定 CPU／内存／服务器／网络驱动直接追踪或物理分配其组件计数／资源，再仅汇总这些目标组件为 C_remote_target。目标远程=C_remote_target；全提供方 n_e 及 B_e 仅为对账诊断，不作提供方平均事件因子或第二次目标计数份额。同事件类型标签本身不证明 CPU／内存／网络／服务器负载相同。V_pay=目标终端+目标远程。实际目标终端小时A_pay>0时，准确来源因子=V_pay/A_pay且卡=A_pay/Q；否则独立保留归属V_pay/Q，不虚构小时。来源组件或分母缺失即不完整。 | terminal_h; terminal_energy; BOM; lifetime_drivers; all_user_interval_drivers; event_type; n_e; n_target_e; B_e; Q; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to; target_request_IDs; target_component_counters; C_remote_target | A_pay/Q h; V_pay/Q |  |
| c_waste | waste_bench; waste_corrugated; waste_film; treat_bench; treat_corrugated; treat_film | 逐准确载体材料台账：W0+J+外部转入+接收方R+转化转入+吸收=发运G+W1+转化转出及母体注销+释放。保留转化母子谱系及独立实测外部物种；湿度改变或子项形成均不新增原整载体负荷。W=发运G-接收方R为外部载体净输出，不同于产生J。E_chain为进入准确已核实整链的唯一首次kg，不是每次重发。E_chain*(B_chain/D_chain)/Q只计一次，实际失败部分向量仅在因子排除时另加；否则用互斥实际阶段向量/Q。须有已观察最终去向及核对期末库存；去向未决保持不完整。来源拥有的气液残余输出留在处理链，不在零售重复。 发运 G 减接收 R 净额仅对相同已验证载体／配置／状态／单位及边界有效。退回组成／状态不相容时按实际向外／向内分别实例化。相容负净量须为准确流入废物卡，不能负输出：W_out=max(dispatch_G-receiver_R,0)，W_in=max(receiver_R-dispatch_G,0)，分别除 Q。保留总事件、转化及全部原首次入链 E_chain／资源归属，不从净方向推断处理。 | W0; J; external_in; receiver_R; transform_in; U; dispatch_G; W1; parent_retirement; E; E_chain; B_chain; D_chain; stage_vectors; final_fate; Q; carrier_state_compatibility; W_out; W_in; exact_inward_outward_IDs | W/Q kg; E_chain/Q kg; actual_treatment_vectors/Q; waste_balance |  |
| c_condition | water_uptake; water_release | 仅准入既有独立审查且验证的来源，给出每一个准确长凳及包装载体在完整暴露片段e内各方向累计U_e及E_e，单位kg，并有初末状态、木材涂饰包装配置、温湿度时间序列、方法版本原证据、校准、方向验证、界限及协方差。净湿质量变化、质量稳定或未限定透湿系数均不足。各责任载体赋予不重叠且完整状态历程匹配片段，不按时长缩放或重置含湿历程。有证据等同载体时U=sum_e n_e*U_e，E=sum_e n_e*E_e，否则n_e=1。量已累计，不再乘时间面积厚度。传播已验证界限及共享来源协方差，界限是估计而非实测点。覆盖持有商品退货废物，排除已归供应商检测或处理来源的时段。整载体与分组件不得重叠。缺有效资料界限则不完整，不是零。任何实际委托须先有另经审查准确方法和完整运行特定资源及原子归属合同，不虚构检测或将检测方交换再次外推到同一样品。 | carrier_ID; episode_ID; configuration; initial_final_state; exposure_history; reviewed_profile_hash; n_e; U_e; E_e; bounds; covariance; ownership; Q | U/Q kg; E/Q kg; directional_uncertainty |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all concrete exchanges | 具体流UUID未绑定。声称身份前取得官方直读响应、原字节及哈希绑定凭证，核对准确对象状态配置、方向类型、参考属性单位区室、状态及官方中英名称。历史物品数量及Item(s)支持不绑定长凳服务，也不代表当前远程可用。 | 原始记录、核对及完整性台账 |
| q_measure | all protocols | 具名商户及来源责任人保留原单位、校准仪器量程分辨率、时间戳、不确定性、完整覆盖及签字核对。传播测量抽样来源寿命不确定性及共享来源协方差。来源数量方法最终去向或身份缺失须明确且阻止完整实施，不虚构容差区间默认值。 | 原始记录、核对及完整性台账 |
| q_absence | conditional exchanges | 以完整期间库存资产合同仪表检查及来源覆盖确认实际发生或未发生。环境转移采用独立验证配置条件特定界限或完整适用测量证据，仅缺发票事件记录不充分。新增实际对象在完整使用前须有准确卡和方法。 | 原始记录、核对及完整性台账 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | retail | 要求Q>0、原始权利关闭、全部必需限定信息、H及实物库存和原向量核对、完整原生来源方法及实际废物最终去向。具体流未绑定、无支持方向资料或来源分配缺失时不得声称完整数据集使用。 |  |
| v_dedupe | all exchanges | 跨商品原新增包装、空间工具、运输支付废物检查组件阶段时段归属。不得重复整资产与已含部件、母子、完整链与已覆盖阶段或原顾客退回制造。原生量、资源因子及Q分母须兼容且只归一化一次。 |  |
| v_projection | all rules and cards | 检查实际中英对象状态公式单位约束及来源行协议引用与生成投影相符。candidate、aligned、原子及本地化标记和有限检查不构成科学法规或发布批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 含商品的庭院长凳摊位零售服务 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 相同声明g和门、已完成采集及身份来源条件的服务建模 |
| excluded_use | 整个CPC叶、品牌限定、等座位寿命比较、重复商品制造或未采集默认数据 |
| required_metadata | 实际g：家用长凳功能、主要木框架分类、木种及材料BOM和涂饰、尺寸及声明座位容量、已装配或完整套件状态和零件清单；原物/交付权利/批次ID；商户及实际摊位交易；供应商发运门；场址和期间及索赔关闭；实测质量、包装BOM和暴露历程；全部来源组件归属、原生活动和分配；配送路径；实际废物去向；身份及不确定性。 |
| required_quality_disclosure | 候选方法、未绑定具体身份、未采集数量及不完整来源；不是科学或发布批准 |
| update_trigger | 配置路线合同来源归属、权利规则、分配或实测证据改变 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 市场摊位包含在本组；无数量默认值 |
| unsd-62441 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62441 | 家具叶及38111/3812排除；木框架长凳为较窄类别 |
| romford-furniture | handbook | https://www.romford-market.co.uk/bluelagoonfurniture.html | 真实庭院长凳摊位及配送实例；不证明木种或具体供货链 |
| ikea-benches | handbook | https://www.ikea.com/gb/en/cat/outdoor-benches-47386/f/solid-wood-outdoor-benches-f-materials--50788/ | 多个木制户外长凳实例；品牌尺寸价格不作准入或默认值 |
| ghg-product-allocation | standard | GHG Protocol 2011 Product Life Cycle Accounting and Reporting Standard，第9章；https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 细分／直归、已证因果物理关系优先，固有非物理时共同关口经济分配及全部产出一致。固定组件驱动、价格窗口及全资源应用为候选 PCR 政策，不是来源实证模型或法律批准。 |

