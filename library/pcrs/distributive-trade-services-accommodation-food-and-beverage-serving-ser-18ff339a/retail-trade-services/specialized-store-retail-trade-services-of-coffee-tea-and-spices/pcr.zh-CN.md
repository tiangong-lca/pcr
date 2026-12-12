---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-coffee-tea-and-spices
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 专门香辛料店原厂密封玻璃瓶桂皮粉柜台零售

## 1. 范围与适用性

本较窄方法覆盖实体专门香辛料店有人值守柜台对原厂密封玻璃瓶塑料盖装单一原料细磨Cassia桂皮粉提供的服务；每个数据集保留自身实际同质g。参考对象为最终有效零售服务，独立于实测香辛料及容器数量。下列支持规则载有全部强制适用、计量及完成义务。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-coffee-tea-and-spices |
| classification_refs | CPC 3.0 62227; narrower; 专门店咖啡、茶及香辛料零售服务 |
| covered_products | 原厂未开封玻璃瓶及塑料盖装单一原料细磨Cassia桂皮粉的专门香辛料店柜台服务；实际物种、品牌、地区和装量定义g |
| excluded_products | 原肉桂作物/树皮；其他香辛料、锡兰肉桂或混合/添加配方；非玻璃或其他封盖路线；咖啡/茶饮；烘焙/研磨/冲泡/分装；批发/网购/配送 |
| representative_product | Schwartz Ground Cinnamon（Cassia）英国39g、EAN5000225057709仅为有限商品/标签案例，不证明唯一拉丁物种、实际批次身份或强制品牌/规格 |
| production_route | 供应商收货; 标签/封口检查; 阴凉干燥避光货架; 有人值守柜台与顾客自提; 原状态退回、隔离及已定义事故响应 |
| market_state | 完整未开封原瓶中实际收货状态的细磨香辛料；实际标称灌装量仅为标签规格，不是实测净灌装量或干物质 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 专门香辛料店柜台未开封原厂玻璃瓶塑料盖装单一原料细磨Cassia桂皮粉零售 |
| 数量要求 | 一项最终有效原瓶零售服务 |
| 性能要求 | 实际SKU/批次、未开封且匹配的封口、清晰标签/日期及声明的储存/交易验收；不隐含安全或植物学认证 |
| 使用寿命或周期 | 预先固定同配置服务池至截止时间，随后替换原记录版本 |
| reference_flow_link | service_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 专门香辛料店柜台一瓶未开封原厂玻璃瓶塑料盖装单一原料细磨Cassia桂皮粉零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际SKU条码及地区; 实际批次及供应商植物身份/配方证据; 实测收货状态净灌装量; 完整原容器及二级包装物料清单; 原封口及排气状态; 实体专门店柜台渠道; 收货及最终有效验收门; 按environment_observation采集温湿度光照及储存历史; 池与截止时间及版本; 实物退回及S/F/T/O责任; 事故载体及室外释放门; 供应商源阶段分母及身份缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | service_out; failed_jar | 物品数量 | Item(s) | 原瓶数量与实际收货状态香辛料kg、整瓶kg和终端载体kg独立；不得用0.039 kg或容器皮重换算服务。 |
| normalization | all inventory rows |  |  | 所有最终量均为每参考流、reference_flow，仅最终除Q一次；原始源及实物台账不预除。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售收货门实际均质未开封原瓶肉桂粉 |
| starting_condition_role | 保管起点；失败制造及独立入场运输仍明确纳入 |
| product_classification_scope | CPC 3.0 62227 narrower; 加工香辛料2392类 |
| recursive_input_rule | 零售服务不是香辛料种植或制造；failed_jar为F完整原件的实际产品输入，不是排除的保管卫星流 |
| upstream_dataset_requirement | 经核实供应商发运门完整原件制造及实际原参考/物料清单；F入场运输独立；S只属可选另名GOODS |
| disclosure | 具名核心/支持/事故交换及固定原始数量方法；披露每项未验证身份、实际数量、供应商阶段及科学审核状态 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope | all inventory rows | 要求实体专门香辛料店有人值守柜台、顾客现场领取原厂未开封玻璃瓶及塑料盖装单一原料细磨Cassia桂皮粉。核验实际地区标签/批次、植物物种和部位、单一原料声明及研磨/保存放行；Cassia文字不证明唯一拉丁物种。品牌、国家、标称装量和EAN为可变溯源字段。记录实际瓶身/封盖/内衬/封口/标签/胶及二级包装BOM和实际排气装置有无，不假定咖啡阀或零挥发。厂家图稿仅支持自身案例配置/储存说明，不证明其他g、实测装量或LCI。排除原树皮/作物、锡兰肉桂、混合/添加配方、非玻璃/其他封盖、咖啡/茶饮、零售烘焙/研磨/冲泡/混合/分装、配送及批发。独立破坏性常规质检按qa_support发出原件，仅一次转F且以sampled_exit_kg退出库存一次；实验室实际开封样品/载体处理仅纳入执行阶段向量，不再计intact_jar_waste。 | un-cpc-62227; schwartz-cinnamon |
| class_scope | all inventory rows | 可复用类别为原厂未开封玻璃瓶及塑料盖装单一原料细磨Cassia桂皮粉的常温实体专门柜台零售。实际植物物种/部位及保存、封盖/排气和装量须逐g举证；锡兰肉桂和原树皮仍在范围外，不从商品名称推断拉丁物种。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家或包装规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均袋/罐或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62227; schwartz-cinnamon |
| route | all inventory rows | 要求符合实际标签的阴凉干燥避光常温储存观察及温湿度/光照历史，不冷藏也不现场分售。证明直接/共享/房东/租赁/临时/备用服务区域在营业/闭店/闲置/维护期间全期不存在服务本路线的供暖/制冷，包括外购或非制冷剂供热、固定燃烧和制冷剂设备。零售照明、信息技术及安防用电仍纳入。纳入数字源记录/收据及顾客自提，零售商不加袋/标签、打印记录、动力搬运或单独开箱工具；徒手开箱且人工搬运。出现排除活动使本路线不适用，不得记零消耗。要求全期原封口检查、实际无排气/开口展示及有记录的事故筛查。破瓶/开封退回只能进入incident_method，实际载体和实际执行资源分别记录。观察到实际室外粉尘/挥发释放，或其不存在/路径覆盖未解决时，完整性受阻：不得由质量短缺推断基本流排放或设零；扩展本纳入路线前须经独立审核实际化学组分/路径/方向测量方法及原子卡。本规则不宣称恒定质量、气密性或零损失。 | schwartz-cinnamon |
| responsibility | failed_jar; service_out | RETAIL为收货门至最终柜台服务的增量系统，包括失败原件制造及其独立入场运输、实际逆向移动、废物及全部支持模块。每个original_ID当前仅有一种责任：S为最终有效服务，F为终结零售失败或日常质检牺牲，T为有证据的持续责任转移，O为开放待定。W_i是供应商发运门完整原件收货状态香辛料及经核实原包装制造量；I_i是独立发运至收货运输。均质F原件通过failed_jar一次展开sum(W_i for F)，不得再加W_F。S制造和入场运输排除在RETAIL外，仅可在另名GOODS系统中加一次。T/O保留具名原始责任方及开放义务。即使无实物退回，撤销验收也替换原S状态；纯财务退款不撤销验收。责任转移不是实物交换。 | ghg-product |
| custody_fate | failed_jar; service_out | 外部保留但无最终合格验收的原件不是服务，也不是零售商废物。须记录具名接收方、实际状态、保管及持续W_i/I_i责任；供应商退回须有实际接收回执及持续责任方。真实移动与S/F/T/O变化独立保留；内部转移ID在汇总抵销。不得删除未验收外部保留或把其背景分配为虚构零售处理。 | ghg-product |
| return_state | failed_jar; service_out; incident_support | 以唯一(original_ID,event_ID)记录收货、内部转入、内部转出、顾客实物总交接、实际顾客退回、供应商退回及外部保留事件；多原件运单逐原件一对，状态修改不产生移动。匹配internal_transfer_ID在汇总抵销。退回开封/破损、隔离、合格验收、撤销验收和实际丢弃均独立观察。开封顾客退回不自动为F或Waste：验收仍有效时保留当前最终有效S；有效S的消费者回收须有独立预先声明目的/边界，不归原零售失败。确实撤销验收时，即使未实物退回也修订原Q及单一责任。供应商交接或外部保留须保留具名接收方/状态/持续责任。不纳入开封瓶再销售。真实零售事故使用资源发生时冻结的原事件目的责任图，后期商品F状态绝不改写历史。 | ghg-product |
| modules | all inventory rows | RETAIL包括核心及下列具名支持卡，必须纳入建筑壳体及固定装置、货架/柜台、照明及信息技术/安防/支付/管理资本和运行、网络/后台服务、日常质检、实际F入场运输、逆向及支持运输、修理和终端资产。以实际原子源向量及下列固定驱动量执行capital_method、support_method、transport_method及complete_method；缺席模块须有全期签署证据。每张支持卡固定一个实际可计量产品或服务及其原始活动。在该身份下按实际型号/实例/供应商分别记录，绝不能把异质型号向量当作一个物品相加。身份、数量或包证据未知须明确保留。缺失源或供应商边界不得用金额、零或泛化扩展声明替代。 实际事故响应通过incident_support独立计量；其完整原始阶段、固液载体及终端处理不得遗漏或在常规清洁/废物卡重复。 | ghg-product |
| waste_gate | intact_jar_waste; carton_waste; incident_support | intact_jar_waste仅覆盖同SKU实际整瓶未开封报废玻璃瓶及所含粉末，须有同状态接收证明。实际完整瓶kg不是0.039 kg、纯玻璃或干肉桂。D为独立实测发运净kg，R为实际处理前接收净kg；唯一U为随后证明完全处理的原始入量。实际拒收/部分处理仍保留真实阶段。破瓶/开封瓶、单独捕集粉以及含粉擦拭物/液体不属于本完整载体，只能按incident_method在已核实完整incident_support服务中分别记录；退回并不自动变废物/F。carton_waste为实际含水状态原瓦楞纸板，不含瓶/捆带/薄膜；实际非纸板二级包装组分在完整前须有匹配实际源/终端记录。不得把所含粉末/玻璃再输出为基本流排放或抵扣。 | schwartz-cinnamon |
| spice_state | failed_jar; service_out; incident_support | 所有粉末数量均为实际收货状态kg，不是干物质或植物活性成分kg。保留original_ID、原批次/来源、实际毛重、独立确定的完整空容器皮重及实际内容物参考。只有同一完整配置及测量状态才用净内容物=毛重-皮重；不得用目录皮重或39 g替代。不得假定含水率、密度或挥发组分比例；不纳入泛化烘干/卡尔费休换算。完整原件责任与当前粉末实物质量分开。对同一保留具名部分，用实际无事件端点重量求state_change=endpoint_close-endpoint_open，记录温湿度、无中间加料/移除及仪器不确定性。实际加料、移除、破坏样品退出和观察总期末量独立。powder_predicted_close=powder_open+powder_received+powder_returned+powder_internal_in-powder_handover-powder_supplier_return-powder_internal_out-powder_condemned-powder_sample-powder_confirmed_missing+powder_state_change；powder_residual=powder_observed_close-powder_predicted_close，正为未解释超额，负为短缺。不得由平衡倒推状态变化或排放。报废只将粉末一次转至待运/事故库存，不是另一次外部退出；当前湿态变化不得改写原始W_i制造参考。灌装量/状态/去向未知时保持不完整。 原始净灌装量仅允许供应商同一original_ID的真实灌装前完整容器皮重及匹配实际灌装毛重直测模式，须有实际配置、时刻、校准/不确定性和从供应商门至收货门的状态证据。该供应商原始量不自动成为当前门店内容物质量；当前变化未知时保持未知。独立牺牲瓶仅作其自身日常质检/样品去向，不允许由样本推估其他原件净灌装量、按件数扩展或使用任意sample_scaling。无同原件供应商直测证据时净装量未验证，不能用标签39g或后续自选抽样估计补足。 | schwartz-cinnamon |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 原瓶柜台服务 | required | scope及route | 服务及失败制造 | Q |
| cleaning | 合同地面清洁 | required | 实际合同完整服务包 | 支持清洁 | Q |
| waste | 残余载体交接 | conditional | 实际载体存在；不存在须签署缺席证据；未知不完整 | 整载体处理 | Q |
| support | 必需外部支持完成 | required | 固定模块完成；不得隐性排除 | 逐源原子扩展 | Q |
| incident | 原瓶事故收容及移除 | conditional | 实际零售目的瓶事故；无事故须证实；未知不完整 | 实际完整响应作业及原载体记录 | Q |

### 过程：原瓶柜台服务 (`retail`)

#### 输入

##### 产品流

###### 入场电表交流电 (`electricity_in`)

收货、密封/日期检查、干燥储存、柜台及纳入的信息技术/安防支持的实测电力，不用名义设备功率。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6*E_h/Q MJ
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：

###### 供应商发运门原厂未开封Cassia桂皮粉完整玻璃瓶塑料盖，零售失败责任 (`failed_jar`)

每个F原件一次完整原件制造背景，含经核实的完整原包装。入场运输独立。它不是服务、当前废物kg或纯肉桂原料。

- 选定流：供应商发运门原厂未开封Cassia桂皮粉完整玻璃瓶塑料盖，零售失败责任
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：schwartz-cinnamon

#### 输出

##### 产品流

###### 最终有效原瓶柜台零售服务 (`service_out`)

最终有效合格原瓶服务；不宣称香辛料制造、风味功能、干物质或实测净灌装量。

- 选定流：专门香辛料店柜台一瓶未开封原厂玻璃瓶塑料盖装单一原料细磨Cassia桂皮粉零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：un-cpc-62227

### 过程：合同地面清洁 (`cleaning`)

#### 输入

##### 产品流

###### 实际执行干燥货架零售清洁单次面积合同服务 (`cleaning_in`)

按clean_method记录一次合同清洁实际原始预留地板面积及其观察执行阶段向量，包含中止资源；完成面积独立作为结果QA。

- 选定流：实际执行干燥货架零售清洁单次面积合同服务
- 流属性/单位：面积 / m2
- 数量规则：A_h/Q m2
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clean`
- 来源：ghg-product

### 过程：残余载体交接 (`waste`)

#### 输出

##### 废物流

###### 报废未开封肉桂粉整瓶载体 (`intact_jar_waste`)

发运门实际未开封密封整瓶废物，与纸箱分离；须接收方确认完整载体处理、实际状态和数量。

- 选定流：含粉末的报废未开封原厂Cassia桂皮粉玻璃瓶塑料盖整载体
- 流属性/单位：质量 / kg
- 数量规则：sum(D_jar_target)/Q kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：schwartz-cinnamon

###### 废弃干燥瓦楞纸板原运输纸箱 (`carton_waste`)

按实测含水状态称量的瓦楞纸板；实际金属捆带、缠绕膜或其他组分须各有卡片，不属于本身份。

- 选定流：废弃干燥瓦楞纸板原运输纸箱
- 流属性/单位：质量 / kg
- 数量规则：sum(D_carton_target)/Q kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：

### 过程：必需外部支持完成 (`support`)

#### 输入

##### 产品流

###### 完整零售建筑壳体及固定装置生命周期服务 (`building_support`)

一个声明asset_ID/型号/物料清单的实际完整零售建筑壳体及固定装置生命周期服务，以m2计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整零售建筑壳体及固定装置生命周期服务
- 流属性/单位：面积 / m2
- 数量规则：D_a*f_a_h/Q m2
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整干货零售货架生命周期服务 (`shelf_support`)

一个声明asset_ID/型号/物料清单的实际完整干货零售货架生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整干货零售货架生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整有人值守销售柜台生命周期服务 (`counter_support`)

一个声明asset_ID/型号/物料清单的实际完整有人值守销售柜台生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整有人值守销售柜台生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售电照明灯具生命周期服务 (`lighting_support`)

一个声明asset_ID/型号/物料清单的实际完整零售电照明灯具生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整零售电照明灯具生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售收银终端生命周期服务 (`checkout_support`)

一个声明asset_ID/型号/物料清单的实际完整零售收银终端生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。 排除归network_support的独立本地路由器/调制解调器/CPE生命周期及归storage_support的独立录像机/NVR/存储介质生命周期；核实实际物料清单/源ID，不假定包含。

- 选定流：完整零售收银终端生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售安防相机生命周期服务 (`camera_support`)

一个声明asset_ID/型号/物料清单的实际完整零售安防相机生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。 排除归network_support的独立本地路由器/调制解调器/CPE生命周期及归storage_support的独立录像机/NVR/存储介质生命周期；核实实际物料清单/源ID，不假定包含。

- 选定流：完整零售安防相机生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售管理计算机生命周期服务 (`admin_device_support`)

一个声明asset_ID/型号/物料清单的实际完整零售管理计算机生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整零售管理计算机生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售称量仪器生命周期服务 (`qa_equipment_support`)

一个实际asset_ID/型号的完整称量仪器，含实际校准质量标准器与维护，不是香辛料kg或检验次数。按capital_method使用实测全部受益方预留设备*h及同单位完整寿命暴露，原供应商D与实际完整设备数量独立；门店运行用电在electricity_in。

- 选定流：完整零售称量仪器生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售温湿度记录仪生命周期服务 (`environment_logger_support`)

一个实际asset_ID/型号的完整温湿度传感/记录设备，包括实有电池、传感器及真实维护/校准，不推断额定功率、房间安全或供冷。按capital_method使用原始完整对象D及实测预留设备*h，全历史修订；并发通道覆盖先作空间并集并划分全部受益方互斥区域；按capital_method，一个物理资产区间只贡献一次实际设备小时。

- 选定流：完整零售温湿度记录仪生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 零售互联网端点连接服务 (`network_support`)

按固定活动单位计的实际零售互联网端点连接服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售互联网端点连接服务
- 流属性/单位：时间 / h
- 数量规则：network_h_h/Q h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 零售支付授权处理服务 (`payment_support`)

按固定活动单位计的实际零售支付授权处理服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售支付授权处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：payment_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 零售后台管理处理服务 (`admin_support`)

按固定活动单位计的实际零售后台管理处理服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售后台管理处理服务
- 流属性/单位：时间 / h
- 数量规则：admin_h_h/Q h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 零售安防图像帧处理服务 (`capture_support`)

按固定活动单位计的实际零售安防图像帧处理服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。 一个Item(s)是一帧由frame_ID识别的实际不同已处理图像，绝不是拍摄任务、片段或秒；原始capture_n与capture_provider_D均以同一Item(s)单位统计帧数。

- 选定流：零售安防图像帧处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：capture_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 零售安防图像存储服务 (`storage_support`)

按固定活动单位计的实际零售安防图像存储服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售安防图像存储服务
- 流属性/单位：数据存储时间 / GB*h
- 数量规则：storage_GBh_h/Q GB*h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 独立日常零售细磨香辛料实验室检验服务 (`qa_support`)

按固定活动单位计的实际独立日常零售细磨香辛料实验室检验服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。 一个Item(s)是一项以原整瓶提交且由qa_job_ID唯一识别的检验合同任务，包括无有效结果或执行中止的任务。重复尝试属于同一任务及其实际阶段向量，不得另套成功检验因子；support_activity固定全部资源归属。

- 选定流：独立日常零售细磨香辛料实验室检验服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：qa_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 实际载货公路货物运输服务 (`loaded_transport`)

按固定活动单位计的实际载货公路货物运输服务；transport_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：实际载货公路货物运输服务
- 流属性/单位：运输活动 / t*km
- 数量规则：loaded_tkm_h/Q t*km
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：ghg-product

###### 公路货运车辆空驶调位服务 (`empty_transport`)

按固定活动单位计的实际公路货运车辆空驶调位服务；transport_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：公路货运车辆空驶调位服务
- 流属性/单位：车辆行驶距离 / vehicle*km
- 数量规则：empty_vkm_h/Q vehicle*km
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：ghg-product

###### 公路货运车辆有动力静止闲置服务 (`idle_transport`)

按固定活动单位计的实际公路货运车辆有动力静止闲置服务；transport_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：公路货运车辆有动力静止闲置服务
- 流属性/单位：车辆时间 / vehicle*h
- 数量规则：idle_vh_h/Q vehicle*h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：ghg-product

### 过程：原瓶事故收容及移除（`incident`）

#### 输入

##### 产品流

###### 实际执行肉桂粉瓶事故收容及移除服务（`incident_support`）

一个实际独立委托事故作业及其观察执行阶段向量，包含中止或未解决尝试。它不是预设成功清洁、废物质量或另一原瓶。incident_method固定每种互斥固体/液体载体及原事件责任。

- 选定流：实际执行肉桂粉瓶事故收容及移除服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：incident_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_incident`
- 来源：ghg-product; schwartz-cinnamon

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| pool_method | all inventory rows | 预先声明pool_ID、相同SKU/路线/场址配置及截止时间。纳入营业、闭店、闲置、拒收、隔离、失败及零销售批次。Q=count(distinct original_ID with final valid qualified handover)；重复再销售不增加同一原件有效数量。Q=0保持不可归一化。迟到验收变化替换原池/版本的分子、分母和去向，不能再计入另一池。不提供共产品抵扣或价格分配。 | ghg-product |
| shared_method | electricity_in; cleaning_in | 优先实测细分：q_h=q_direct_h+q_shared*a_h。电力先拆互不重叠的实际照明/设施固定源及信息技术/柜台运行/闲置源，前者按服务面积×时间，后者按所有受益方预留设备秒分配，包含失败和未用预留。每个照明/固定源d_h=served_m2_h*served_h_h；每个信息技术/柜台源d_h=reserved_device_seconds_h；a_h=d_h/all_driver，all_driver=sum_all(d_h)>0且已知。保持源单位独立并使完整子池与总表核对。只有总表包括子表时才扣子表。每次清洁合同按同一原始实际地板预留的完整互斥全部受益方m2图分配，all_A为全部实际受益方预留地板m2合计：a_h=A_target/all_A，优先使用实测独占预留，按clean_method包括中止/未用预留。不得围绕未知受益方重新归一化已知比例。 | ghg-product |
| capital_method | all inventory rows | 对资产a的一个实际型号/物料清单，D_a为建筑壳体完整安装参考面积m2，或其他资产卡完整设备实际数量Item(s)，不是暴露量。供应商每D_provider_a的B_a_x给出V_a_x=(D_a/D_provider_a)*B_a_x，参考单位须相同；若供应商已给完整实际实例原始V_a_x，则保留V_a_x。D_provider_a与D_a独立记录。f_a_h=e_a_h/L_a，建筑壳体/货架/柜台实测预留m2*h，照明/收银/相机/管理设备实测预留设备*h，覆盖每个受益方及包括闲置的每期。正共享暴露分母须完整已知有限且同单位。清单卡活动为D_a*f_a_h/Q，供应商单位向量为V_a_x/D_a，展开仅为f_a_h*V_a_x/Q一次，绝不再乘D_a。每项生命周期服务包含实际完整对象制造/安装、真实维护/更换、资产运输及终端收集/处理；须有全部原组分型号/阶段、原单位/分母及签署完整包证据。排除门店电力、网络/支付/管理/采集/存储运行、地面清洁包及商品/废物载体。证据未完整时不得宣称生命周期供应商存在或把缺阶段设零：具名卡保持未验证，并按complete_method组装其互斥实际源向量。报废时f_final_a_h=e_actual_a_h/all_history_e，all_history_e为每个历史受益方实测暴露量合计。每次寿命/向量修订替换所有旧记录：delta_a_h=f_new_a_h*V_new_a-f_old_a_h*V_old_a。未解释余量保持不完整，绝不归报废期。 每种资产分别固定exposure_area_basis_ID：building_support采用内墙面内实际服务的室内水平地板，扣结构柱/孔洞/楼梯井多边形，但包含货架/柜台下地板；shelf_support采用逐一识别实际物理层的可用水平搁板表面积之和，扣立柱/孔洞部分，绝不用地板占地或垂直正面；counter_support采用实际水平服务工作面，扣垂直前饰面、地板及孔洞，每个符合条件的独立工作面单独识别。使用经校准测距仪以米测量每个实际表面多边形，记录surface_ID/level_ID、顶点、排除孔洞、日期及不确定性；surface_area_m2为外多边形面积减实测排除多边形面积。逐实际表面求和，不乘未经核实的名义层数。实测e_a_h=sum(reserved_area_m2_h*reserved_interval_h)，来自有证据带时间戳的表面单元预留台账，覆盖每个原受益方，包括未用/闲置预留；单元/时间分区不得重叠，未解释共享/未分配覆盖保持不完整，不能任意选正面/地板/层数分配。预期L_a以同一资产专属几何基准对有证据完整预期寿命全部受益方预留历史积分；最终all_history_e以同一基准对每个实际历史受益方/区间积分。保留几何修订并按capital_method替换全部受影响寿命记录。暴露面积与供应商参考D_a不同，不能再乘一次D_a。 原始完整资产向量中的每项实际维护水/废水/电力/运输保留源/事件/阶段ID，不可又纳入独立当期清洁/电表/运输源。实测终端完整设备净重与组分重建互斥；已直接净称不再扣已移除件。建筑寿命终结接收物是实际定义的拆除材料载体及其独立处理前入量，不是把完整建筑作为接收端废物。 qa_equipment_support和environment_logger_support均以完整物理设备Item(s)作D_a、设备*h作e_a_h以及同一物理设备时间作L_a/all_history_e。记录仪以唯一asset_ID+logger_physical_interval_ID的实际logger_device_interval_h仅计一次；温度/湿度各通道只是观察信息，不分别占有整设备小时。将同区间全部实际通道服务水平区域按实测几何先作空间并集，再划为完整互斥受益方/空闲预留分区；重叠通道及同一区域重复覆盖不得重复面积。logger_union_area_target_m2及logger_union_area_all_m2均来自该同一并集互斥图。共享区间e_interval_h=logger_device_interval_h*logger_union_area_target_m2/logger_union_area_all_m2，分母须完整已知有限正；跨所有受益方合计必须核对该物理设备实际intervalh。独占实际区间直接保留其实际设备*h，不求共享0/0。每个物理区间只计一次，e_a_h为这些物理区间归属设备小时之和；L_a和all_history_e也仅以同一物理设备全寿命区间小时为基准，不改用通道小时或重复区域小时，预期/实际历史保持同一规则并替换全部受影响历史份额。 | ghg-product |
| support_method | all inventory rows | 实际共享支付/管理事件按实测各行处理秒/全部行处理秒分配，失败保留在源内。网络唯一连接区间按全部受益方预留端点连接秒分配实际源小时。独立安防采集使用实际供应商单位活动n及每原始向量B/D，并冻结包含空预留区的互斥视场m2×时间图。后续存储按全部保留数据包实测字节×时间分配并保留原采集图，绝不因后续存储重新分配采集制造。使用字节和秒，明确十进制GB=10^9字节或GiB=2^30字节。日常质检资源按实测直接源量或同事件实测处理时间分配；科学方法开发研究须预先独立。供应商阶段不兼容或缺少实际n/D/图时为不完整，不由建模者另选驱动量。 | ghg-product |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_jar; service_out | 实测原始源记录及明确派生台账 | original_ID; event_ID; SKU; region; lot; formula; net_fill; container_BOM; original_count; responsibility; final_valid; W_F; N_F; I_F; Q; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; recipient; state; pool_ID; version; N_F_status; zero_failure_evidence_ID; original_net_fill; full_jar_gross; complete_container_tare; empty_container_ID; label_revision; supplier_botanical_identity; vent_status; closure_inspection_ID; environment_interval_ID; temperature; humidity; light_observation; powder_open; powder_received; powder_returned; powder_internal_in; powder_handover; powder_supplier_return; powder_internal_out; powder_condemned; powder_sample; powder_confirmed_missing; powder_state_change; powder_observed_close; powder_predicted_close; powder_residual; endpoint_open; endpoint_close; retained_portion_ID; calibration_ID; uncertainty; internal_transfer_ID; receiving_event_ID; customer_return_event_ID; supplier_source_ID; supplier_reference_D; supplier_reference_unit; supplier_original_count; supplier_B_x; original_W_i; carton_source_ID; carton_B_x; carton_actual_original_count; carton_original_ID_map; source_conservation_evidence_ID; supplier_packaging_mode; supplier_source_stage_ID; supplier_includes_outer_carton; carton_source_stage_ID; packaging_source_exclusion_map; module_source_ID; module_stage_ID; module_native_unit; z_m_x; D_m; core_raw_x; external_raw_m_x; W_i; I_i;| 在收货/柜台/供应商/内部交接门追踪每个原件及每个真实移动；核对标签、批次、密封、日期及实际接收方，分别保留实物总次数和验收状态。校准的原始净灌装/整载体测量及供应商物料清单/向量证据独立；39 g标签不是实测内容物或载体质量。隔离仍为库存；日常破坏性质检原件仅一次转F并实测样品去向。 在同一池/截止时间/版本，以完整原件ID/当前责任台账记录正值、已证零或未知的N_F_status；用zero_failure_evidence_ID链接实际完整零失败证明。记录缺失或责任未解决绝不能证明为零。 逐收货/封口检查及区间保留实际批次标签、植物身份/配方和完整封口/物料清单证据，包括实际排气状态。校准毛/皮重测量须同一完整原配置，39g标签绝不当实测灌装量。只采用同一original_ID的供应商实际灌装前完整容器皮重及实际灌装毛重原始记录，核对配置/时间/校准与状态；不从牺牲样本外推别瓶净装量。实际牺牲质检仍独立保留其原件F/样品去向。称具名保留部分无事件端点及独立总期末量；按spice_state区分全部实际添加/移除、实物事件和状态变化。 核实原瓶源WHOLE_BUNDLE或BOTTLE_ONLY_PLUS_CARTON的互斥包含/排除图及原事件/阶段，原包已含外箱时不另加箱向量。 若读取已归一化外部模块，保存实际原始源/阶段、原单位、z_m_x及其实际正原分母D_m；按complete_method恢复原始分子，不以当期Q替原分母。  按complete_method明确保留派生core_raw_x及external_raw_m_x为相容源/阶段原始合计，W_i为original_W_i完整原件向量、I_i为独立测量的原入场运输；这些别名不是新增资源测量。 | Item(s); kg; 摄氏度; 相对湿度百分数; 比例; 供应商原始单位 | 逐实际原件/保管/验收/封口事件；逐库存截止及迟到修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_power | retail | electricity_in | 实测原始源记录及明确派生台账 | source_ID; meter_ID; parent_ID; mode; opening_kWh; closing_kWh; mean_W; delta_seconds; q_direct_h; q_shared; a_h; E_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; Q; pool_ID; version; register_interval_ID; register_initial_time; register_final_time; register_reset_ID; register_replacement_ID; prior_meter_final_kWh; replacement_meter_initial_kWh; logger_ID; timestamp_s; power_W; integration_mode; meter_boundary_ID; calibration_ID; clock_alignment; uncertainty; E_source; module_source_ID; module_stage_ID; module_native_unit; z_m_x; D_m; d_h;| 互斥使用实际累计表模式E_source=sum(各有效区间closing_kWh-opening_kWh)，记录表序列号、初末时刻、复位及更换表前终值/后初值；或记录仪模式E_source=sum(mean_W*delta_seconds)/3600000，采用校准实际有功功率记录仪及同步区间端点。无重建证据的缺口/复位为不完整，不作零。连续P(t)积分只有基于同一实测原时间戳/功率才可替代离散和，绝不再积分mean_W*时长。不用铭牌估计。测全部营业/闭店/闲置/维护电路，划清总表/子表边界，先核对互斥运行/闲置/固定池再执行shared_method；独立不重叠电路不重复扣表。 若读取已归一化外部模块，保存实际原始源/阶段、原单位、z_m_x及其实际正原分母D_m；按complete_method恢复原始分子，不以当期Q替原分母。 | kWh; W; s; m2; h; MJ; 比例 | 逐实际累计表/记录仪区间及复位/更换；覆盖营业/闭店/闲置/维护全期及截止 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_clean | cleaning | cleaning_in | 实测原始源记录及明确派生台账 | source_ID; pass_ID; A_direct_h; A_shared; A_target; all_A; provider_ID; provider_D; provider_vector; A_h; scope; overlap_stage; Q; pool_ID; version; pass_reserved_m2; pass_completed_m2; pass_stage_V_x; executed_stage_ID; stage_status; reservation_map_ID; source_event_ID; stage_exclusion_ID; module_source_ID; module_stage_ID; module_native_unit; z_m_x; D_m | 逐实际合同清洁pass_ID，用校准几何测量原始预留地板m2及全部受益方互斥预留图，包含失败/未用/闲置；实际完成m2及中止阶段独立记录。取得每次实际执行/预留原始阶段向量及正原分母、签署完整包范围/排除源，核对水/配方/工具洗涤/运输/资本及完整废物废水处理。不由发票或名义完成次数推断原向量。 若读取已归一化外部模块，保存实际原始源/阶段、原单位、z_m_x及其实际正原分母D_m；按complete_method恢复原始分子，不以当期Q替原分母。 | m2; 比例; 供应商原始单位 | 逐实际预留清洁次数及执行/中止阶段；逐截止修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_waste | waste | intact_jar_waste; carton_waste | 实测原始源记录及明确派生台账 | intake_carrier_kg; actual_stage_residence_s; n_j; B_j; D_j; alpha_j_c; q_j_c; q_j_h; attribution_level; assigned_activity; source_extent; carrier_ID; event_ID; owner_ID; source_ID; carton_ID; carton_opening; carton_received; carton_returned; carton_internal_in; carton_customer_handover; carton_supplier_return; carton_internal_out; carton_dispatch; carton_sample; carton_confirmed_missing; carton_state_change; carton_observed_close; consignment_ID; attempt_ID; return_ID; carrier_state; gross_kg; tare_kg; D_jar_target; D_carton_target; D_g_target; D_g_consignment; m_g_target; all_m_g; m_g_source; R_g; U_g; D_provider; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; recipient; acceptance; treatment_stage; Q; pool_ID; version; treatment_mode; stage_ID; portion_ID; provider_native_unit; assigned_scope; assignment_record_ID; q_j_p; unique_completed_intake_kg; complete_status_evidence_ID; partial_exposure_kg_s; origin_owner_intake_kg; source_driver_j_c; all_source_driver_j; carrier_driver_c_p; all_carrier_driver_c; owner_driver_p_h; all_owner_driver_p; beta_c_p; gamma_p_h; module_source_ID; module_stage_ID; module_native_unit; z_m_x; D_m | 逐运单校准称发运毛/皮重，独立记录处理前接收净入量及最终完整处理证据；分别保留全部真实发运/退回和同状态唯一U。独立称期初/期末、同一保留部分无事件状态变化、真实样品退出及接收方去向。不得由平衡倒推质量调整。 FULL逐层只用唯一已证完整U来源kg；PARTIAL_HANDLING逐层同实际阶段kg*s；独立保留D发运、R实际接收入量和U完成原入量，记录真实驻留起止与时钟校准。 若读取已归一化外部模块，保存实际原始源/阶段、原单位、z_m_x及其实际正原分母D_m；按complete_method恢复原始分子，不以当期Q替原分母。 | kg; s; kg*s; Item(s); 比例; 供应商原始单位 | 逐发运/接收/退回/处理阶段事件；逐库存截止及迟到修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_capital | support | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; qa_equipment_support; environment_logger_support | 实测原始源记录及明确派生台账 | mode; asset_ID; model; BOM; stage_ID; D_a; D_a_unit; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_new_a_h; f_old_a_h; V_new_a; V_old_a; reserved_m2_h; reserved_device_h; all_beneficiary_exposure; provider_ID; owner_ID; pool_ID; version; Q; D_provider_a; f_a_h; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; logger_channel_ID; logger_physical_interval_ID; logger_device_interval_h; logger_union_polygon_ID; logger_disjoint_zone_ID; logger_union_area_target_m2; logger_union_area_all_m2; logger_interval_h_reconciliation; module_source_ID; module_stage_ID; module_native_unit; z_m_x; D_m | 记录实际完整安装实例、原面积/数量、供应商原始参考D_provider_a及完整源向量单位；测每个受益方暴露量并保留全部历史版本。读取签署完整生命周期范围/物料清单、原维护/更换/运输/终结记录及包排除项，不用目录材料代理。 使用校准几何测量，以米测实际建筑地板、各层水平搁板及柜台工作面；保留不重叠单元/时间预留及同基准预期/实际寿命历史。 以物理asset_ID+区间实测设备运行/预留时长，通道仅作观察；对同区间全部通道服务地板作实测空间并集和互斥受益方分区，面积/时间均不重复，核对全部受益方分配小时之和等于该设备实际区间小时，预期/实际全寿命同基准。 若读取已归一化外部模块，保存实际原始源/阶段、原单位、z_m_x及其实际正原分母D_m；按complete_method恢复原始分子，不以当期Q替原分母。 | m2; Item(s); m2*h; 设备*h; 比例; m | 逐资产安装/维护/更换/终结及物理预留区间；逐寿命修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_services | support | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 实测原始源记录及明确派生台账 | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit; module_source_ID; module_stage_ID; module_native_unit; z_m_x; D_m | 测真实唯一网络区间、购物篮/管理事件行秒、图像帧、冻结视场图、字节×时间及独立日常检验事件。保留直接/共享模式、所有受益方、原始n/B/D及源阶段排除项。统计原始整瓶提交的唯一qa_job_ID任务，不统计已完成有效结果检验数。保留qa_attempt_ID、每个实际执行阶段、取消/失败/无结果状态、原单一任务责任方、实际阶段活动/单位及完整任务参考向量。测量整瓶样品交接及实验室所有实际样品/载体去向。实际实验室资源、样品处置、实验室资本、运输及样品处理仍在实测任务向量内；牺牲原瓶W/I仍属failed_jar及F运输，不在实验室向量重复。记录同单位实际帧数capture_n/capture_provider_D，核对独立CPE/路由器及NVR/介质合同/物料清单归属，并保留远端供应商资本/能源覆盖。不宣称现场安全或符合标准。 若读取已归一化外部模块，保存实际原始源/阶段、原单位、z_m_x及其实际正原分母D_m；按complete_method恢复原始分子，不以当期Q替原分母。 | h; s; Item(s); 字节; GB*h; m2*s; 比例 | 逐原网络区间、授权/管理尝试、帧/存储区间和质检作业/尝试；逐修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_transport | support | loaded_transport; empty_transport; idle_transport | 实测原始源记录及明确派生台账 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; mode; attribution_level; assigned_scope; assigned_activity; assigned_unit; n_s; B_s; D_s; payload_kg; payload_m3; binding_capacity_unit; binding_capacity_evidence; loaded_km; empty_km; idle_h; frozen_reserved_capacity; capacity_reservation_ID; reservation_time; source_driver_s_c; all_source_driver_s; event_driver_c_e; all_event_driver_c; owner_driver_e_h; all_owner_driver_e; alpha_s_c; beta_c_e; gamma_e_h; q_s_c; q_s_e; q_s_h; source_total; loaded_tkm_h; empty_vkm_h; idle_vh_h; owner_ID; pool_ID; version; Q; stage_exclusion; route_clock_ID; odometer_initial; odometer_final; vehicle_ID; start_time; end_time; included_stage_ID; assignment_record_ID; module_source_ID; module_stage_ID; module_native_unit; z_m_x; D_m | 记录实际车辆/行程/路段路线时钟、里程表初末值、独立装载/空驶/有动力静止起止时刻，逐层测载荷或冻结容量预留；核实实际约束kg或m3及所有失败/未用受益方。读取原供应商活动/B_s/D_s及精确已分配量/范围/跳层记录。校准秤、测距、时钟和容量几何，核对完整路段总量；不由发票或当前货物kg推断空驶/静止活动。 若读取已归一化外部模块，保存实际原始源/阶段、原单位、z_m_x及其实际正原分母D_m；按complete_method恢复原始分子，不以当期Q替原分母。 | kg; m3; km; s; h; kg*km; m3*km; kg*h; m3*h; t*km; vehicle*km; vehicle*h; 比例; 供应商原始单位 | 逐实际载货/空驶/有动力静止路段及原归属；逐真实退回/重试/修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_incident | incident | incident_support | 实测原始源记录及明确派生台账 | incident_ID; incident_attempt_ID; original_ID; incident_purpose; incident_owner_h; incident_job_D; incident_job_V_x; incident_n_h; stage_ID; stage_source_ID; stage_actual_n; stage_provider_D; stage_provider_B_x; stage_direct_h; stage_shared_n; reserved_stage_seconds_h; all_reserved_stage_seconds; stage_attributed_n; carrier_ID; carrier_state; source_portion_ID; carrier_origin_map; carrier_gross_kg; carrier_tare_kg; carrier_dispatch_kg; carrier_receiver_kg; carrier_unique_treated_kg; carrier_returned_kg; carrier_sample_kg; carrier_open_kg; carrier_close_kg; carrier_add_kg; carrier_remove_kg; carrier_state_change_kg; carrier_confirmed_missing_kg; carrier_residual_kg; powder_open; powder_received; powder_returned; powder_internal_in; powder_handover; powder_supplier_return; powder_internal_out; powder_condemned; powder_sample; powder_confirmed_missing; powder_state_change; powder_observed_close; endpoint_open; endpoint_close; original_net_fill; full_jar_gross; complete_container_tare; temperature; humidity; release_observation; exterior_path_coverage; status; recipient; source_extent; assignment_level; assigned_n; pool_ID; version; Q; carrier_predicted_close; calibration_ID; uncertainty; job_scope_ID; job_original_owner_ID; job_exclusive_pool_evidence_ID; treatment_mode; source_ID; consignment_ID; portion_ID; event_ID; owner_ID; n_j; B_j; D_j; provider_native_unit; attribution_level; assigned_scope; assigned_activity; assignment_record_ID; q_j_c; q_j_p; q_j_h; intake_carrier_kg; actual_stage_residence_s; unique_completed_intake_kg; complete_status_evidence_ID; partial_exposure_kg_s; origin_owner_intake_kg; source_driver_j_c; all_source_driver_j; carrier_driver_c_p; all_carrier_driver_c; owner_driver_p_h; all_owner_driver_p; alpha_j_c; beta_c_p; gamma_p_h; D_g_target; R_g; U_g; stage_source_class; stage_original_scope; stage_actual_assigned_n; stage_assignment_record_ID; trip_ID; segment_ID; mode; assigned_unit; n_s; B_s; D_s; payload_kg; payload_m3; binding_capacity_unit; binding_capacity_evidence; loaded_km; empty_km; idle_h; frozen_reserved_capacity; capacity_reservation_ID; reservation_time; source_driver_s_c; all_source_driver_s; event_driver_c_e; all_event_driver_c; owner_driver_e_h; all_owner_driver_e; alpha_s_c; beta_c_e; gamma_e_h; q_s_c; q_s_e; q_s_h; source_total; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; route_clock_ID; odometer_initial; odometer_final; vehicle_ID; start_time; end_time; included_stage_ID; asset_ID; model; BOM; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; logger_channel_ID; logger_physical_interval_ID; logger_device_interval_h; logger_union_polygon_ID; logger_disjoint_zone_ID; logger_union_area_target_m2; logger_union_area_all_m2; logger_interval_h_reconciliation; module_source_ID; module_stage_ID; module_native_unit; z_m_x; D_m | 在实际事故地点/时刻委托唯一作业/尝试，移动前标记原件/区域/来源部分。统计全部实际执行及中止阶段，取得其原始单位/B/D及签署完整边界。校准秤，按每种固体/液体状态在独立源发运/接收门记录毛/皮重、实际温度及不确定性。独立称期初/末和无事件同一保留部分；观察真实添加/移除/退回/取样及最终接收方/处理状态。记录无竞争源、全部室外路径/事故筛查和冻结原目的责任；发票不能代生命周期清单，不能用名义瓶重。 FULL逐层只用唯一已证完整U来源kg；PARTIAL_HANDLING逐层同实际阶段kg*s；独立保留D发运、R实际接收入量和U完成原入量，记录真实驻留起止与时钟校准。 逐源记录stage_source_class及原范围；同阶段加工资源才用处理秒，运输/处理/资本按transport_activity/treatment_activity/capital_method读取同原始源的实际量、原分母及归属记录，已归作业向量不再乘秒份额。 以物理asset_ID+区间实测设备运行/预留时长，通道仅作观察；对同区间全部通道服务地板作实测空间并集和互斥受益方分区，面积/时间均不重复，核对全部受益方分配小时之和等于该设备实际区间小时，预期/实际全寿命同基准。 若读取已归一化外部模块，保存实际原始源/阶段、原单位、z_m_x及其实际正原分母D_m；按complete_method恢复原始分子，不以当期Q替原分母。 | Item(s); kg; s; kg*s; 摄氏度; 相对湿度百分数; 比例; 供应商原始单位 | 逐委托事故作业/尝试、执行/中止资源阶段及原载体移动；逐截止/修订 | 全部原始事故历史与所有受益方 | 实际门店及完整响应供应商 | 每参考流 | 校准；原阶段/载体ID；完整处理及零/未知/存在证据 |
| cp_environment | retail | failed_jar; service_out | 校准全期环境及日光路径记录 | logger_ID; environment_asset_ID; model; serial_ID; channel_ID; zone_ID; original_ID; lot; environment_interval_ID; timestamp_UTC; raw_clock_timestamp; clock_offset_s; clock_calibration_ID; temperature; humidity; temperature_unit; humidity_unit; sensor_calibration_ID; measurement_uncertainty; placement_validation_ID; configured_interval_s; cadence_qualification_ID; expected_timestamp; actual_timestamp; gap_start; gap_end; coverage_start; coverage_end; actual_label_condition_source_ID; actual_label_condition_text; light_observation; direct_sun_path_coverage_ID; barrier_ID; surveyed_barrier_geometry; goods_location_history_ID; daylight_interval_ID; barrier_change_event_ID; condition_assessment; excursion_ID; affected_original_IDs; pool_ID; version; Q | 服务池开始前固定实际收货/储存/柜台/隔离区域及原件位置历史。使用实际校准温度/相对湿度传感通道，识别记录仪/型号/序列号/资产，保留原UTC/原时钟时间戳及偏差；温度以摄氏度、相对湿度以百分数记录并保留校准/不确定性。依据实际场址响应及准确标签/批次条件来源，验证原生configured_interval_s和传感器布点，不虚构阴凉/干燥数值限值。逐预期时间戳与实际记录比较，覆盖全部营业/闭店/闲置/维护区间，保留缺口、超条件事件及受影响原件；覆盖缺失、频度未经验证或标签含义不明保持不完整，不插值或设零。光照采用有记录的直射日光排除图：对每个白昼区间，按完整季节太阳路径测绘实际不透光屏障及商品位置，保留有日期几何/照片、屏障/位置变更事件，并在纳入受影响区间前检查变更。几何/路径未覆盖或屏障状态未核实则避直射条件未验证；单点照度读数或名义储存用语不能证明全期缺席。保留实际光照观察及区间/源链接，不把定性标签变安全阈值。实际温湿度记录仪生命周期执行environment_logger_support及capital_method的唯一设备小时并集方法，须完整真实型号/物料清单和校准阶段。不得假定存在光传感器或另一完整设备；实际新增物理器具须准确独立原子源/生命周期记录及对齐协议后才完整。这些观察复用cp_goods原environment_interval_ID，不创造第二测量或清单分子。 | 摄氏度; 相对湿度百分数; 时间戳; s; m; 无量纲条件状态 | 每个合格原生观测及每次缺口/超条件/屏障/位置变更 | 整池及全部原件收货/储存/柜台/隔离区间 | 每个实际服务区及白昼路径 | 每参考流 | 原校准记录仪文件；完整时间戳/缺口审核；实测屏障/太阳路径/位置记录；实际标签来源 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_method | service_out | Q=count(distinct final_valid original_ID)；满足SKU/质量门禁后，output=Q/Q=1 Item(s)。不得再次减去已撤销验收。 | original_ID; final_valid; pool_ID; version; Q | 1 Item(s)；service_out |  |
| power_method | electricity_in | E_h=sum(q_direct_h+q_shared*a_h)，执行shared_method及direct_branch；3.6 kWh转MJ仅一次。 | register_interval_ID; register_initial_time; register_final_time; register_reset_ID; register_replacement_ID; prior_meter_final_kWh; replacement_meter_initial_kWh; logger_ID; timestamp_s; power_W; integration_mode; meter_boundary_ID; calibration_ID; clock_alignment; uncertainty; opening_kWh; closing_kWh; mean_W; delta_seconds; q_direct_h; q_shared; a_h; E_source; E_h; Q; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; mode | 3.6*E_h/Q MJ |  |
| goods_method | failed_jar | N_F=count(distinct original_ID whose current responsibility is F)；failed_jar=N_F/Q。仅N_F>0时，才以供应商实际原件数/物料清单/参考向量构造均质每原件制造背景W_F/N_F并仅展开一次。若完整original-ID及当前责任证据证明N_F=0，则failed_jar输入不发生，且不计算W_F/N_F；保留该池/截止时间/版本的N_F_status、zero_failure_evidence_ID及完整原件ID/责任台账。失败状态未知或不完整不能当作零，并阻止采用该缺席分支。F入场I_F独立按transport_method恢复。保留仅商品数量平衡predicted_close=opening+receipts+customer_returns+internal_in-gross_customer_handovers-supplier_returns-internal_out-condemned-confirmed_missing。gross_customer_handovers按unique(original_ID,event_ID)统计已验收或从未验收的实物交付。residual=observed_close-predicted_close：正为未解释超额，负为未解释短缺；不得把residual加回实测期末数。隔离仍属商品。报废仅一次把商品转到待运废物，后续发运不能再扣商品。 原始制造向量须保留供应商实际原始supplier_reference_D/单位、supplier_B_x及实际supplier_original_count；同质完整原件W_i=(实际原件数量/supplier_reference_D)*supplier_B_x，完整实例已给原始W_i则互斥直接保留。不得把39g乘纯肉桂或玻璃因子代整原件。仅经证实BOTTLE_ONLY_PLUS_CARTON模式下，对实际同SKU二级原纸箱，逐carton_source_ID保留实际carton_B_x、正且完整carton_actual_original_count及逐原件图；每实际原件只取该完整纸箱向量1/carton_actual_original_count一次，全部原件份额合计1，不用标称箱装数。未知混合SKU原箱或无可分供应商原向量为不完整，不按质量任意拆环境向量。独立入场I_i保留同一原件源边界；后期S/F/T/O只选择原W_i/I_i，不改历史纸箱处置责任。 对外纸箱背景只允许互斥源模式：WHOLE_BUNDLE的供应商完整原件向量已经包含对应外箱制造/原包装阶段，原W_i保留该完整向量，不再加carton_B_x/n；BOTTLE_ONLY_PLUS_CARTON要求瓶装源原始边界明确排除外箱，才可另加同原箱carton_B_x/carton_actual_original_count。逐supplier_source_ID/carton_source_ID、原事件与制造/原包装阶段核实源包含/排除图，各原向量按其原始参考分母守恒，互斥模式不得并用。完整捆绑向量不能分离时保留WHOLE_BUNDLE，不按质量估减已含纸箱，也不另加箱背景。 | original_ID; event_ID; responsibility; W_F; N_F; I_F; Q; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; pool_ID; version; N_F_status; zero_failure_evidence_ID; supplier_source_ID; supplier_reference_D; supplier_reference_unit; supplier_original_count; supplier_B_x; original_W_i; carton_source_ID; carton_B_x; carton_actual_original_count; carton_original_ID_map; source_conservation_evidence_ID; supplier_packaging_mode; supplier_source_stage_ID; supplier_includes_outer_carton; carton_source_stage_ID; packaging_source_exclusion_map | N_F/Q；独立商品数量余差 | ghg-product |
| spice_quantity | failed_jar; service_out | 按spice_state逐原件/部分保留收货状态质量及独立实物平衡，分别记录original_net_fill=full_jar_gross-complete_container_tare以及powder_predicted_close、powder_residual；此QA既不转换Q，也不按粉末质量重新分割完整原W_i。 | original_net_fill; full_jar_gross; complete_container_tare; empty_container_ID; label_revision; supplier_botanical_identity; vent_status; closure_inspection_ID; environment_interval_ID; temperature; humidity; light_observation; powder_open; powder_received; powder_returned; powder_internal_in; powder_handover; powder_supplier_return; powder_internal_out; powder_condemned; powder_sample; powder_confirmed_missing; powder_state_change; powder_observed_close; powder_predicted_close; powder_residual; endpoint_open; endpoint_close; retained_portion_ID; calibration_ID; uncertainty; internal_transfer_ID; receiving_event_ID; customer_return_event_ID | original_net_fill; 独立粉末实物QA | schwartz-cinnamon |
| clean_method | cleaning_in | 对每个实际pass_ID保留合同原始正pass_reserved_m2及实际pass_stage_V_x，后者为该次所有实际执行/失败/中止/预留阶段原子源向量，不套完整成功因子。清洁服务原单位为一次预留地面m2，供应商单位向量=pass_stage_V_x/pass_reserved_m2；原清洁完成面积pass_completed_m2独立作结果QA，不代数量分母。直接实测独占A_direct_h优先；共享源A_h=sum_pass(A_direct_h+A_shared*A_target/all_A)，A_shared为原实际共享预留m2，A_target/all_A为该次同一实际预留地板的完整全部受益方互斥面积图，含失败/闲置/未用预留；仅共享时要求完整正分母。cleaning_in=A_h/Q m2，展开只给实际源归属向量/Q。完整原合同含真实配方、水、工具/洗涤、废物/废水处理、人员/设备运输及资本；排除electricity_in已计精确门店电力、incident_support事故响应及其载体，保留pass/源/事件/阶段排除图。实际签署范围、原供应商分母及原子向量缺失为不完整，价格/发票不是生命周期清单，不重复包内水/化学品/废水。若实际执行资源没有可核实原始预留面积/源边界，则保持未完成，不能因完成面积0抹除资源。 | A_direct_h; A_shared; A_target; all_A; pass_ID; provider_ID; provider_D; provider_vector; A_h; Q; pass_reserved_m2; pass_completed_m2; pass_stage_V_x | A_h/Q m2 | ghg-product |
| waste_method | intact_jar_waste; carton_waste | 每个互斥载体状态g，D_g_target为实际实测目标独占发运净kg，或D_g_consignment*m_g_target/all_m_g，其中all_m_g=sum_all(m_g_source)>0来自独立测得完整同状态源质量；若供应商已分至目标/池/版本则保留实际已分配D_g_target，不能用整运单量。不得重复乘源比例。g=jar对应D_jar_target，g=carton对应D_carton_target。output=sum(D_g_target)/Q kg；独立保留实测接收门R_g及其当前同状态源图，绝不由D推断R。待运废物predicted_close=opening_held+condemned_kg+actual_returned_kg-dispatched_kg-sampled_exit_kg+independently_measured_state_change_kg-confirmed_missing_kg；residual=observed_close_held-predicted_close，正为超额/负为短缺。不得由余差倒推状态变化或由湿重减少推断排放。U_g为按运单/尝试/退回/源追踪、最终完全处理的唯一同状态接收净kg，不能假定等于D。完整处理一次使用供应商U_g/D_provider向量；实际拒收/部分处理使用其实际活动/向量，不宣称完整处理。无移动状态修改替换原记录。 | D_g_target; D_jar_target; D_carton_target; D_g_consignment; m_g_target; all_m_g; m_g_source; gross_kg; tare_kg; R_g; U_g; D_provider; consignment_ID; attempt_ID; return_ID; source_ID; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; Q | 发运kg/Q；独立接收门及待运库存核对 |  |
| transport_method | all inventory rows | transport_activity固定源、运单、事件及原责任方各层实际已分配量、相同模式驱动量和B_s/D_s；先恢复独立F入场、实际逆向及支持行程原始分子，最后仅除Q一次，不让后期商品责任改写历史服务事件。 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; mode; attribution_level; assigned_scope; assigned_activity; assigned_unit; n_s; B_s; D_s; payload_kg; payload_m3; binding_capacity_unit; binding_capacity_evidence; loaded_km; empty_km; idle_h; frozen_reserved_capacity; capacity_reservation_ID; reservation_time; source_driver_s_c; all_source_driver_s; event_driver_c_e; all_event_driver_c; owner_driver_e_h; all_owner_driver_e; alpha_s_c; beta_c_e; gamma_e_h; q_s_c; q_s_e; q_s_h; source_total; loaded_tkm_h; empty_vkm_h; idle_vh_h; owner_ID; pool_ID; version; Q; stage_exclusion; route_clock_ID; odometer_initial; odometer_final; vehicle_ID; start_time; end_time; included_stage_ID; assignment_record_ID | 原始分类型运输分子 | ghg-product |
| complete_method | all inventory rows | 对每个相同交换身份/属性/单位x，把外部归一化z_m_x恢复为原始分子z_m_x*D_m；实际原始分子保持原始量。每个实际源按shared_method/capital_method/support_method/transport_method仅分配一次。RETAIL_x=(core_raw_x+sum(disjoint attributed external_raw_m_x))/Q。core_raw含已展开F制造及已在核心的电力，不能遗漏或再加一次。按原始源/事件/资产/时间/生命周期阶段去重，不能仅比较供应商ID。不得把kg与MJ相加或把归一化量加至原始量。每张具名支持卡须配实际身份及原始分母；所有存在的型号/供应商记录必须完整。GOODS_x=RETAIL_x+sum(S original W_i+I_i for matching x)/Q仅为可选另名系统；完整RETAIL不要求加入S。 | core_raw_x; z_m_x; D_m; external_raw_m_x; source_ID; stage_ID; owner_ID; pool_ID; version; Q; W_i; I_i | RETAIL_x；可选GOODS_x | ghg-product |
| capital_activity | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; qa_equipment_support; environment_logger_support | D_a为原始实际安装面积/数量；V_a_x=(D_a/D_provider_a)*B_a_x与实际已完整原始V_a_x两模式互斥。f_a_h=e_a_h/L_a；最终报废时f_a_h=e_actual_a_h/all_history_e。activity_a_h=D_a*f_a_h/Q，单位为原始D_a_unit；供应商单位向量=V_a_x/D_a；展开仅f_a_h*V_a_x/Q一次。完整阶段包及所有历史替换差量执行capital_method，不再乘D_a或走报废余量捷径。 共享记录仪e_a_h=sum_unique_physical_intervals(logger_device_interval_h*logger_union_area_target_m2/logger_union_area_all_m2)，仅共享区间求完整正分母；独占区间直接取实际deviceh。logger_interval_h_reconciliation核对每个asset_ID/物理interval全部受益方合计等于该设备实际intervalh；通道不再另加时间。 | asset_ID; model; BOM; mode; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; pool_ID; version; Q; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; logger_channel_ID; logger_physical_interval_ID; logger_device_interval_h; logger_union_polygon_ID; logger_disjoint_zone_ID; logger_union_area_target_m2; logger_union_area_all_m2; logger_interval_h_reconciliation | activity_a_h; f_a_h*V_a_x/Q; 唯一物理设备区间小时核对 | ghg-product |
| direct_branch | all inventory rows | 纯直接源记录用attributed_n=direct_n_h，不计算不存在的共享分母。shared_n>0时，attributed_n=direct_n_h+shared_n*d_h/all_driver；all_driver为所有实际受益方同单位d_h之和，必须完整、已知、有限、为正，含闲置/失败/未用预留。驱动量覆盖未知为不完整，不围绕已知部分重归一化。direct_n_h/shared_n是电力q_direct_h/q_shared及清洁A_direct_h/A_shared的分单位别名，不是重复测量。运输和处理各直接图保留其实际已分配量。本分支不取消capital_method中必需的正寿命L_a或all_history_e。实际共享公用工程、清洁、网络/管理/支付/安防/质检及运输图均执行本分支。 | mode; direct_n_h; shared_n; d_h; all_driver | attributed_n | ghg-product |
| support_activity | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 逐实际源保留原单位provider_B_x/provider_D及actual_n；仅展开attributed_n/provider_D*provider_B_x一次。network_h_h=direct_n_h+shared_n*endpoint_seconds_h/all_endpoint_seconds（网络源实际小时）；payment_n_h=direct_n_h+shared_n*line_seconds_h/all_line_seconds（唯一原授权尝试）；admin_h_h对实际处理小时用相同行时间事件图。capture_n_h=direct_n_h+capture_n*FOV_m2_seconds_h/all_FOV_m2_seconds，使用包含空预留区的互斥冻结完整视场图。storage_GBh_h=(direct_byte_seconds_h+shared_byte_seconds*byte_seconds_h/all_byte_seconds)/(bytes_per_GB*3600)；GB的bytes_per_GB=10^9，不是GiB。每个存储数据包保留原采集图；存储不重分配采集。qa_n_h=sum(qa_job_owner_h over distinct submitted qa_job_ID)。一项原整瓶合同任务具有冻结且有证据的原用途单一责任方/池；qa_job_owner_h对该责任方为1，对其他已证明责任方为0，绝不由后期验收或S/F/T/O变化推断。中止/无有效结果任务仍按已提交任务统计；同一任务状态修改或重复qa_attempt_ID不增加任务数。每项任务qa_job_D=1 Item(s)，实际qa_job_V_x为所有尝试中唯一识别的已执行阶段资源向量之和，包括准备、预留/闲置、失败、取消处置、实际实验室运输及样品/载体去向。共享阶段资源用attributed_stage_n=qa_stage_direct_h+qa_stage_shared_n*qa_stage_reserved_seconds_h/all_qa_stage_reserved_seconds，执行direct_branch，使用全部任务受益方同单位实测预留处理秒完整分母，含未用/失败预留；然后仅展开attributed_stage_n/qa_stage_provider_D*qa_stage_provider_B_x一次。每个原任务绑定其自身实测阶段构成供应商向量qa_job_V_x/qa_job_D；相容原始量合计前保留独立任务/状态供应商记录。无有效结果或完成检验数为零不能删除实际阶段资源，也不得套用完整成功检验因子。独立订立的检验合同具有新qa_job_ID，但同一未开封原件实际再提交时仍保留实际qa_original_ID；仅实际新瓶使用新original_ID。所有重复尝试、真实发运/退回event_ID及样品处理保留原制造责任，不产生第二个F原件；sampled_exit_kg及actual_returned_kg对每次真实不同移动仅记录一次，状态修改不产生移动。仅共享源存在时按direct_branch计算完整正分母。网络排除另行记录的支付/管理/安防后台阶段。资本/本地电力排除仅针对已在building_support、shelf_support、counter_support、lighting_support、checkout_support、camera_support、admin_device_support或electricity_in中的精确原本店源/资产/阶段，须记录排除源ID及阶段。每个远端网络/银行/后台/采集/存储/实验室供应商自身必需的建筑、设备、能源、维护、运输及寿命终结仍由实际完整服务背景承担。不同供应商ID本身不能证明互斥。本地路由器/调制解调器/CPE生命周期仅归实际network_support端点连接合同，含真实完整对象/型号/物料清单、制造/安装、维护/更换、资产运输及终端处理；本地录像机/NVR/存储介质生命周期按相同完整对象要求仅归实际storage_support的GB*h合同。记录local_hardware_ID、hardware_owning_row、hardware_contract_ID及精确原hardware_stage；camera_support和checkout_support明确排除这些独立硬件对象，网络/存储排除已计量门店电力。完整服务向量须证明按capital_method分配硬件寿命、原始分母及全历史更正；源区间至SKU仅归属一次，已分至最终责任方的源量保留其实际已分配量。合同/物料清单/阶段覆盖缺失保持未验证，绝不设零或假定相机/收银包含它。采集单位为一帧实际已处理图像Item(s)：capture_n_unit=capture_provider_D_unit=Item(s)，capture_provider_D统计实际帧，不是任务或秒；使用实际采集provider_B_x/capture_provider_D向量，按实际不同frame_ID计数。直接frame_ID集合与原始共享源capture_n的frame_ID集合互斥，合并后与原源帧台账核对；capture_n为实测共享集合，不是直接细分后再计一次全源帧数。纯直接帧源不计算共享视场分母。qa_original_ID与cp_goods的original_ID为同一身份，不是新瓶身份。存储仍为上述十进制GB*h实际保留；不得从帧数或存储收费推断供应商向量。这些服务排除商品制造，F原件制造独立在failed_jar中。 精确本地重复源排除同样覆盖qa_equipment_support及environment_logger_support，但远程供应商必要资本/能耗仍保留。 | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit | network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h | ghg-product |
| transport_activity | loaded_transport; empty_transport; idle_transport | 逐实测原始行程/路段只选实际模式一次。源至运单、运单至事件、事件至原责任方三层都用同一模式匹配因果驱动量：LOADED为实际已分配约束容量载荷kg*loaded_km（只有实测体积约束证明才用m3*loaded_km），EMPTY为出发前冻结实际因果行程预留约束容量*empty_km，IDLE为其另行实测冻结预留容量*idle_h。各层都纳入全部失败/未用预留；空驶不得替换成当前退回载体质量零。source_driver_s_c、event_driver_c_e及owner_driver_e_h是精确下层范围实际已分配容量/活动，不是全源别名。alpha_s_c=source_driver_s_c/all_source_driver_s；beta_c_e=event_driver_c_e/all_event_driver_c；gamma_e_h=owner_driver_e_h/all_owner_driver_e，各all分母均为完整同单位全部受益方合计，共享时须有限已知正。纯直接层保留实际已分配量，不对不存在共享求0/0。SOURCE从实际n_s开始：q_s_h=sum_c_e(n_s*alpha_s_c*beta_c_e*gamma_e_h)。CONSIGNMENT从实际原已分配q_s_c开始，仅跳alpha：q_s_h=sum_e(q_s_c*beta_c_e*gamma_e_h)。EVENT从实际已分配q_s_e开始，仅跳alpha/beta；FINAL_OWNER从精确源/段/事件/责任方/池/版本实际已分配q_s_h开始，仅跳过证明已应用层。每次跳层保留实际已分配量/单位/范围和assignment_record_ID，不能从全n_s仅省因子。供应商原始单位B_s/D_s独立保留。实际t*km=payload_kg*loaded_km/1000；空驶vehicle*km和有动力静止vehicle*h无载荷仍非零。loaded_tkm_h、empty_vkm_h、idle_vh_h保持这些原单位。保留全部真实失败/逆向/支持尝试。历史支持/逆向事件责任图在执行时冻结，后期S/F/T/O只选择逐原件F入场I_i，不能改写。完整供应商多阶段覆盖须有原阶段/活动/分母证明，不重复外加阶段。资产运输先入V_a再用一次寿命份额。 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; mode; attribution_level; assigned_scope; assigned_activity; assigned_unit; n_s; B_s; D_s; payload_kg; payload_m3; binding_capacity_unit; binding_capacity_evidence; loaded_km; empty_km; idle_h; frozen_reserved_capacity; capacity_reservation_ID; reservation_time; source_driver_s_c; all_source_driver_s; event_driver_c_e; all_event_driver_c; owner_driver_e_h; all_owner_driver_e; alpha_s_c; beta_c_e; gamma_e_h; q_s_c; q_s_e; q_s_h; source_total; loaded_tkm_h; empty_vkm_h; idle_vh_h; owner_ID; pool_ID; version; Q; stage_exclusion; route_clock_ID; odometer_initial; odometer_final; vehicle_ID; start_time; end_time; included_stage_ID; assignment_record_ID | loaded_tkm_h; empty_vkm_h; idle_vh_h | ghg-product |
| treatment_activity | intact_jar_waste; carton_waste; incident_support | 实际n_j、供应商向量B_j/D_j及原始单位与分配驱动量独立。逐原资源/阶段固定一个实际treatment_mode。FULL只使用独立称量且随后证实完成匹配完整处理的唯一原处理前入量部分：source_driver_j_c=sum(运单c的unique_completed_intake_kg)；carrier_driver_c_p为部分p的unique_completed_intake_kg；owner_driver_p_h为同一已完整处理部分内按冻结原丢弃目的/源图的origin_owner_intake_kg。R含拒收/部分处理接收入量，绝不能作为FULL分母。PARTIAL_HANDLING在每一层均用实际同阶段暴露intake_carrier_kg*actual_stage_residence_s：source_driver_j_c=sum_p(partial_exposure_kg_s)；carrier_driver_c_p为该原部分同阶段partial_exposure_kg_s；owner_driver_p_h=origin_owner_intake_kg*该部分同一个独立实测actual_stage_residence_s。下层不得将暴露换成kg或套另一阶段驻留时间。实际直接实测原子责任方资源按direct_branch保留实际已分配量。all_source_driver_j、all_carrier_driver_c、all_owner_driver_p均为相应同模式/单位驱动量完整互斥全部受益方合计；共享分母须有限已知正，含失败/拒收/未用的已观察阶段暴露。alpha_j_c=source_driver_j_c/all_source_driver_j；beta_c_p=carrier_driver_c_p/all_carrier_driver_c；gamma_p_h=owner_driver_p_h/all_owner_driver_p。SOURCE从实际n_j开始：q_j_h=sum_c_p(n_j*alpha_j_c*beta_c_p*gamma_p_h)。CONSIGNMENT从实际已分配q_j_c开始仅跳alpha；CARRIER从实际已分配q_j_p开始仅跳alpha/beta；FINAL_OWNER从实际已分配q_j_h开始且只跳证明已含层。每次跳层须有原实际已分配量/单位/范围、源范围及assignment_record_ID，不能从全源仅省因子。纯直接层保留实际已分配量，不求共享0/0。完整与部分资源阶段互斥；拒收或部分处理入量只取实际执行资源，不取FULL因子。唯一U为已证明完全处理的原同状态入量质量，不是处理后灰或D；反复改状态不产生移动或另一个U。变化/分离部分在完整前须实际替换状态/来源图。对每张废物卡原始目标发运D_g_target，恢复相容归属完整/部分原始向量q_j_h/D_j*B_j，其原始合计绑定同一原始D_g_target；展开D_g_target/Q后仅得原始分子/Q一次。所有迟到处理/退回记录替换原发运/责任方/池/版本，即使本期新增发运为0。实际完整原D_g_target=0且未发生时不产生废物卡或除法；实际资源仍保留在其原始响应/服务源。incident_support通过其单过程视图读取相同实物源记录，不在完整作业外重复处理。冻结历史丢弃/响应责任；后期商品F不改变它。 | treatment_mode; source_ID; stage_ID; consignment_ID; carrier_ID; portion_ID; event_ID; owner_ID; pool_ID; version; n_j; B_j; D_j; provider_native_unit; source_extent; attribution_level; assigned_scope; assigned_activity; assignment_record_ID; q_j_c; q_j_p; q_j_h; intake_carrier_kg; actual_stage_residence_s; unique_completed_intake_kg; complete_status_evidence_ID; partial_exposure_kg_s; origin_owner_intake_kg; source_driver_j_c; all_source_driver_j; carrier_driver_c_p; all_carrier_driver_c; owner_driver_p_h; all_owner_driver_p; alpha_j_c; beta_c_p; gamma_p_h; D_g_target; R_g; U_g; Q | q_j_h; 实际同模式完整/部分原始处理向量 | ghg-product |
| incident_method | incident_support | 每个原始incident_ID的incident_job_D=1个实际委托作业。incident_job_V_x为所有incident_attempt_ID中唯一实际执行阶段的stage_attributed_n/stage_provider_D*stage_provider_B_x相同身份/属性/单位原始合计，包含中止/失败/未获清场确认阶段、收容材料、工具/个人防护/资本、实际运输及每种原始载体处理。优先保留已直接实际归属的源数量：须保留其实际已分配数量、单位、原始范围及跳过已执行层的证据。共享秒公式stage_attributed_n=stage_direct_h+stage_shared_n*reserved_stage_seconds_h/all_reserved_stage_seconds仅适用于实际同阶段加工、人员及设备的因果资源，采用完整同单位全部受益方的处理/预留秒并包含失败/未用预留，执行direct_branch，不对不存在共享求0/0。运输源首先按transport_activity的实际载货/空驶/有动力静止闲置模式及逐层实际数量归属；处理源首先按treatment_activity在每一层使用FULL/U来源kg或同阶段PARTIAL_HANDLING/kg*s；完整资本首先按capital_method建立实际完整实例V_a，再向实际作业应用一次寿命份额。上述运输/处理/资本原始向量已归属实际作业后，直接进入incident_job_V_x，不再额外乘泛化阶段时间、目标份额或第二次寿命份额。实际完整原合同的真实向量若已直接归属同一作业，须保留该向量并核实其原始方法、边界及阶段；不得机械拆包或重复加入同一源。incident_n_h=sum(不同委托incident_ID的incident_owner_h)，作业责任/目的/池在委托时冻结；直接原始目的单一责任须有证据，不从后期S/F/T/O推断。绑定实际向量，绝不用成功清洁因子。排除原商品W_i/I_i、已计量门店电力、常规清洁次数和任何已在别处纳入的精确运输/源/阶段；远程供应商必要资本/用电仍纳入。须有实际完整签署合同、原始原子源向量及阶段单位/分母，不预设供应商存在。完整前核实实际内容、器具、耗材、执行阶段及载体处理。完整服务内分别保留实际carrier_ID/状态流：破损原玻璃瓶/盖及保留肉桂粉；单独捕集肉桂粉及观察杂物；含粉固体擦拭物/过滤物；含粉完整液体清洁废水。只有实际组成/状态及签署接收证明才可作真实完整混合物，不能用纯玻璃/纯水代理。不自动现场混合或机械重复所含组分。以独立收集带标签部分及完整无竞争源区域/事件证据证明来源；混合来源未知为不完整，不作比例1。逐载体保留独立称量发运、接收入量、全部真实退回及唯一最终完全处理原始入量；对实际完整/部分/拒收阶段执行treatment_activity的源/运单/载体/冻结原责任层，不对全部发运用完整因子。皮重排除实际可重复使用运输容器；一次性收容材料制造只在实际响应源中一次，实测终端载体处理只一次。原载体实物平衡carrier_predicted_close=carrier_open_kg+carrier_add_kg+carrier_returned_kg-carrier_dispatch_kg-carrier_sample_kg-carrier_remove_kg+carrier_state_change_kg-carrier_confirmed_missing_kg；carrier_residual_kg=carrier_close_kg-carrier_predicted_close，正为未解释超额/负为短缺。同一部分无事件状态变化须独立实测，不由平衡推断。互斥状态间转移替换source_portion_ID状态，不是第二输出；无丢弃的供应商交接仍为产品保管。释放/路径未知按route阻断纳入路线；内部捕集粉和废水不是室外排放。服务内已有输出/处理不得重复另加前景废物卡；中止响应的资源保留。在最终Q之前按complete_method恢复incident_job_V_x及全部相容供应商原始阶段。 实际委托作业仅在有证据完全属于一个原始同SKU/路线/池目的时，incident_owner_h为该目的1、其他已证目的0；不从销售/F倒推。只有实际同阶段加工/人员/设备资源按实测预留处理秒归属作业；运输、处理及资本使用各自仅一次方法，不再重复目标份额。真正多SKU/多池单一作业若不能以实际原合同及直接独立阶段量保留精确原责任向量，本限定路线尚不完整，不虚构拆分作业或选择另一分母。所有incident_job_V_x均是该实际原作业的完整原始向量，卡的incident_n_h展开一次，不先归目标再乘第二目标份额。 | incident_ID; incident_attempt_ID; original_ID; incident_purpose; incident_owner_h; incident_job_D; incident_job_V_x; incident_n_h; stage_ID; stage_source_ID; stage_actual_n; stage_provider_D; stage_provider_B_x; stage_direct_h; stage_shared_n; reserved_stage_seconds_h; all_reserved_stage_seconds; stage_attributed_n; carrier_state; source_portion_ID; carrier_origin_map; carrier_gross_kg; carrier_tare_kg; carrier_dispatch_kg; carrier_receiver_kg; carrier_unique_treated_kg; carrier_returned_kg; carrier_sample_kg; carrier_open_kg; carrier_close_kg; carrier_add_kg; carrier_remove_kg; carrier_state_change_kg; carrier_confirmed_missing_kg; carrier_residual_kg; powder_open; powder_received; powder_returned; powder_internal_in; powder_handover; powder_supplier_return; powder_internal_out; powder_condemned; powder_sample; powder_confirmed_missing; powder_state_change; powder_observed_close; endpoint_open; endpoint_close; original_net_fill; full_jar_gross; complete_container_tare; temperature; humidity; release_observation; exterior_path_coverage; status; recipient; assignment_level; assigned_n; carrier_predicted_close; job_scope_ID; job_original_owner_ID; job_exclusive_pool_evidence_ID; treatment_mode; source_ID; consignment_ID; carrier_ID; portion_ID; event_ID; owner_ID; pool_ID; version; n_j; B_j; D_j; provider_native_unit; source_extent; attribution_level; assigned_scope; assigned_activity; assignment_record_ID; q_j_c; q_j_p; q_j_h; intake_carrier_kg; actual_stage_residence_s; unique_completed_intake_kg; complete_status_evidence_ID; partial_exposure_kg_s; origin_owner_intake_kg; source_driver_j_c; all_source_driver_j; carrier_driver_c_p; all_carrier_driver_c; owner_driver_p_h; all_owner_driver_p; alpha_j_c; beta_c_p; gamma_p_h; D_g_target; R_g; U_g; Q; stage_source_class; stage_original_scope; stage_actual_assigned_n; stage_assignment_record_ID; trip_ID; segment_ID; mode; assigned_unit; n_s; B_s; D_s; payload_kg; payload_m3; binding_capacity_unit; binding_capacity_evidence; loaded_km; empty_km; idle_h; frozen_reserved_capacity; capacity_reservation_ID; reservation_time; source_driver_s_c; all_source_driver_s; event_driver_c_e; all_event_driver_c; owner_driver_e_h; all_owner_driver_e; alpha_s_c; beta_c_e; gamma_e_h; q_s_c; q_s_e; q_s_h; source_total; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; route_clock_ID; odometer_initial; odometer_final; vehicle_ID; start_time; end_time; included_stage_ID; asset_ID; model; BOM; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; logger_channel_ID; logger_physical_interval_ID; logger_device_interval_h; logger_union_polygon_ID; logger_disjoint_zone_ID; logger_union_area_target_m2; logger_union_area_all_m2; logger_interval_h_reconciliation | incident_n_h; incident_job_V_x; 互斥实际载体台账 | ghg-product; schwartz-cinnamon |
| environment_observation | failed_jar; service_out | 服务池开始前固定实际收货/储存/柜台/隔离区域及原件位置历史。使用实际校准温度/相对湿度传感通道，识别记录仪/型号/序列号/资产，保留原UTC/原时钟时间戳及偏差；温度以摄氏度、相对湿度以百分数记录并保留校准/不确定性。依据实际场址响应及准确标签/批次条件来源，验证原生configured_interval_s和传感器布点，不虚构阴凉/干燥数值限值。逐预期时间戳与实际记录比较，覆盖全部营业/闭店/闲置/维护区间，保留缺口、超条件事件及受影响原件；覆盖缺失、频度未经验证或标签含义不明保持不完整，不插值或设零。光照采用有记录的直射日光排除图：对每个白昼区间，按完整季节太阳路径测绘实际不透光屏障及商品位置，保留有日期几何/照片、屏障/位置变更事件，并在纳入受影响区间前检查变更。几何/路径未覆盖或屏障状态未核实则避直射条件未验证；单点照度读数或名义储存用语不能证明全期缺席。保留实际光照观察及区间/源链接，不把定性标签变安全阈值。实际温湿度记录仪生命周期执行environment_logger_support及capital_method的唯一设备小时并集方法，须完整真实型号/物料清单和校准阶段。不得假定存在光传感器或另一完整设备；实际新增物理器具须准确独立原子源/生命周期记录及对齐协议后才完整。这些观察复用cp_goods原environment_interval_ID，不创造第二测量或清单分子。 | logger_ID; environment_asset_ID; model; serial_ID; channel_ID; zone_ID; original_ID; lot; environment_interval_ID; timestamp_UTC; raw_clock_timestamp; clock_offset_s; clock_calibration_ID; temperature; humidity; temperature_unit; humidity_unit; sensor_calibration_ID; measurement_uncertainty; placement_validation_ID; configured_interval_s; cadence_qualification_ID; expected_timestamp; actual_timestamp; gap_start; gap_end; coverage_start; coverage_end; actual_label_condition_source_ID; actual_label_condition_text; light_observation; direct_sun_path_coverage_ID; barrier_ID; surveyed_barrier_geometry; goods_location_history_ID; daylight_interval_ID; barrier_change_event_ID; condition_assessment; excursion_ID; affected_original_IDs; pool_ID; version; Q | condition_assessment; excursion_ID; affected_original_IDs | schwartz-cinnamon |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_gate | all inventory rows | 绑定前每行须有精确实际身份/类型/状态/属性/单位及官方原件直读UUID证据，不推断UUID。未绑定候选行须完成相应数量及供应商边界。 | 逐行原件及回执；实际供应商向量 |
| coverage_gate | all inventory rows | 已知缺席须有全期直接/共享/房东证据；未知为不完整。实物总移动、最终有效验收及S/F/T/O责任独立。所有协议flow_role行必须属于其过程，复用台账ID且不重复归一化。 | 签署完整台账；协议审计；修订历史 |
| carton_stock | carton_waste | 追踪原始carton_ID及收货门独立原纸箱净kg，排除捆带/薄膜/瓶并保留实际含水状态；干燥仅指常温干燥储存，不作烘干校正。carton_predicted_close=carton_opening+carton_received+carton_returned+carton_internal_in-carton_customer_handover-carton_supplier_return-carton_internal_out-carton_dispatch-carton_sample-carton_confirmed_missing+carton_state_change；carton_residual=carton_observed_close-carton_predicted_close，正为超额/负为短缺。拆平纸箱或报废仅是商品至待运状态内部变化，不是另一次退出。状态变化须用同一保留具名部分无事件配对重量独立测得，不能由平衡倒推。制造保持仅在经核实原始W_i向量中一次；纸箱当前湿kg不是新制造输入。 | 校准源收货及全部转移路径；匹配纸箱/运单ID；独立端点重量 |
| support_gate | all inventory rows | 资本、运行、信息技术/安防/支付/管理、清洁、日常质检、运输及实际废物源行满足complete_method前不得宣称完整RETAIL；独立审核前科学审核保持待定。 | 具名原子支持记录；向量阶段去重；审核记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_identity | all inventory rows | 执行scope、route、spice_state、return_state、incident_method及environment_observation。加工香辛料2392类不是原作物或饮品服务；标签Cassia不证明唯一拉丁物种、干物质、实测净装量、气密性或当前门店可售。 | un-cpc-62227; schwartz-cinnamon |
| validate_ledgers | all inventory rows | 核对独立原件数量及待运废物质量，分别调查有符号余差及已确认遗失，汇总时抵销匹配内部转移ID，保留零产出池。要求接收门R及唯一已处理U，不能用发运D替代。 |  |
| validate_complete | all inventory rows | 要求精确兼容原始源合计后除Q一次；所有阶段责任、供应商分母、资产历史替换、不重复分配及双语行/规则/协议/输入一致。缺失模块/身份/未知观测均明确保持不完整，不得默认通过。 | ghg-product |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | unit_process |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 完成固定方法及身份后，仅用于匹配较窄未开封肉桂粉瓶柜台RETAIL；可另名GOODS |
| excluded_use | 整个分类叶节点的咖啡/茶/香辛料零售；原作物；冲泡/研磨/分装；排气/开口销售或室外释放未解决路线；未验证记录下完整宣称 |
| required_metadata | 实际条码/地区/批次/植物身份/配方/容器物料清单；收货净装量/封口/环境历史；Q/池/版本；全部源阶段分母；原S/F/T/O；事故载体/责任图 |
| required_quality_disclosure | 未绑定身份；未验证具名支持记录；未解决观测余差；科学审核待定 |
| update_trigger | SKU/配方/瓶/供应商/边界/寿命变化；迟到退回或验收；源更正 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62227 | official_guidance | UNSD CPC Version3.0 62227 explanatory note, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62227; retrieved2026-11-01 | 仅用于咖啡/茶2391及加工香辛料/芳香植物2392分类；本PCR只覆盖较窄加工香辛料服务 |
| schwartz-cinnamon | standard | McCormick/Schwartz UK, Cinnamon Ground, https://www.schwartz.co.uk/products/schwartz-cinnamon-ground; 原产品页及链接背标图5000225057709_A8N1-2026-03-31.png、5000225057709_A2N1-2026-03-31.jpg；2026-11-30获取 | 销售细磨Cassia的SKU/条码、39g规格、玻璃瓶/塑料盖及阴凉干燥避光标签；不证明当前批次/物料清单、门店库存、实测净装量、含水率、生命周期清单或排放因子 |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, Chapter9 PDF page65 printed63, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅用于一般细分及物理关系原则；本PCR固定的服务范围/驱动量是前景方法，并非源文强制要求或整标准符合性 |
