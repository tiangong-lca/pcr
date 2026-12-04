---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-food-products-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 专门面食店原厂密封干制硬粒小麦粗粒直条面柜台零售

## 1. 范围与适用性

本较窄方法针对专业面食店实体柜台的一种原厂密封干意大利面规格。参考对象是最终有效原包的增量零售服务；标签标称装量不是实测整包、废物流或干物质量。下列支持规则固定破包、洒落、受潮变质、退回和所有必要支持方法。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-food-products-n-e-c |
| classification_refs | CPC 3.0 62229; narrower; 专门店其他未另分类食品零售服务 |
| covered_products | 原厂密封柔性包装内未煮干制硬粒小麦粗粒直条面专门店柜台服务；实际品牌、直径、装量及批次为g参数 |
| excluded_products | 鲜面/冷藏面/熟面；蛋/营养强化/其他谷物或混合配方及其他形状；散装称售/分装/烹饪/配送/批发；加工香辛料2392 |
| representative_product | De Cecco Spaghetti n°12 500g、SKUQSXE012仅为有限商业配置案例，不是品牌/型号/直径/装量要求或实际批次/BOM默认值 |
| production_route | 收货；检查批次/标签/封口/折损；避热避光防潮储存；有人柜台顾客自提；隔离退回及事件残余物 |
| market_state | 原厂密封未煮硬粒小麦粗粒面；不得以碎断必然等同食品损失，不宣称干物质或恒重 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 专业面食店柜台原封干制硬粒小麦粗粒直条面零售 |
| 数量要求 | 一项最终有效原包零售服务 |
| 性能要求 | SKU/批次匹配、密封完整且满足声明的标签/储存/交易验收条件；不隐含安全认证 |
| 使用寿命或周期 | 预先固定服务池至截止时间，后续修订原记录 |
| reference_flow_link | service_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 专门面食店柜台一包未开封干制硬粒小麦粗粒直条面原包零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际SKU与地区; 批次及配方; 原始净装填及完整容器物料清单; 实际储存标签及密封; 实体专门店柜台渠道; 收货及最终验收门; 服务池与截止时间; 退回及责任状态; 支持源覆盖; 供应商版本及未解决身份 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | service_out; failed_pack | 物品数量 | Item(s) | 原包数量、实测内容物kg及完整废物kg独立；服务或载体不得用标称装量换算。 |
| normalization | all inventory rows |  |  | 所有最终量均为每参考流、reference_flow，仅最终除Q一次，原始台账不预除。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售收货门实际同质配置g的原厂密封干制硬粒小麦粗粒直条面原包 |
| starting_condition_role | 保管起点；失败制造/入场量仍明确纳入 |
| product_classification_scope | CPC 3.0 62229 narrower; group237 |
| recursive_input_rule | 服务不递归为商品生产；failed_pack为实际外部产品输入，不是排除的保管卫星流 |
| upstream_dataset_requirement | 经核实的供应商发运门均质W_F/N_F制造及独立F运输；成功S保留在独立GOODS |
| disclosure | 具有固定完成方法的具名核心及支持清单；披露所有未验证身份、数量、源包及科学审核状态 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope | all inventory rows | 要求实体专业面食店有人柜台成交、顾客现场领取原厂未开封柔性包装内未煮干制硬粒小麦粗粒直条面。核验实际原料和小麦物种/来源、干燥/加工放行、形状/直径、地区批次标签、装量及完整密封膜层/印刷/胶/标签和原二级包装BOM，不假定纯聚乙烯。品牌、直径及标称装量为实际g字段，不设De Cecco案例门槛。厂家per100g营养不是配方、LCI、实测装量或干物质依据。不得开袋销售、煮制、散装称售，或扩至鲜面/冷藏/熟面/蛋/其他谷物面、其他形状、231/232/2399组或2392香辛料。独立破坏性常规质检由qa_support接收完整原件，F一次；实验室开包/样品/载体去向仅在实际任务向量内，不再重复现场废物。 | un-cpc-62229; dececco-spaghetti12 |
| class_scope | all inventory rows | 可复用类别为原厂密封柔性包装内未煮干制硬粒小麦粗粒直条面的常温实体专门柜台零售。品牌、面条直径/长度及标称装量仅可凭实际g和来源特定数量变化；不准入蛋/其他谷物配方或其他面形。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家或包装规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均袋/罐或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62229; dececco-spaghetti12 |
| route | all inventory rows | 本路线常温干燥、人工搬运，要求全期标签/封口/温湿度记录。证明直接/共享/房东/租赁/临时/备用服务区域在营业/闭店/闲置/维护期间无服务本路线的加热/制冷（包括非制冷剂供暖及外购热）、固定燃烧或制冷剂设备。照明、零售IT、安防、日常秤及同一物理温湿度记录器仍纳入。数字记录/收据且顾客自提，不另加零售袋/标签；纸箱徒手开，不用独立开箱工具或搬运车辆。任何上述排除活动的存在使路线不适用，未知使其不完整，绝不设零。破包事故以dry_response固定干式收集，禁止现场水冲洗/排入下水道或重新包装出售；正常外包地面清洁水/废水仅在cleaning_in的实际完整合同内。 | dececco-spaghetti12 |
| responsibility | failed_pack; service_out | RETAIL为收货门至最终柜台服务的增量系统，包括失败原件制造及其独立入场运输、实际逆向移动、废物及全部支持模块。每个original_ID当前仅有一种责任：S为最终有效服务，F为终结零售失败或日常质检牺牲，T为有证据的持续责任转移，O为开放待定。W_i是供应商发运门完整原件意大利面及经核实原包装制造量；I_i是独立发运至收货运输。均质F原件通过failed_pack一次展开sum(W_i for F)，不得再加W_F。S制造和入场运输排除在RETAIL外，仅可在另名GOODS系统中加一次。T/O保留具名原始责任方及开放义务。即使无实物退回，撤销验收也替换原S状态；纯财务退款不撤销验收。责任转移不是实物交换。 | ghg-product |
| custody_fate | failed_pack; service_out | 外部保留但无最终合格验收的原件不是服务，也不是零售商废物。须记录具名接收方、实际状态、保管及持续W_i/I_i责任；供应商退回须有实际接收回执及持续责任方。真实移动与S/F/T/O变化独立保留；内部转移ID在汇总抵销。不得删除未验收外部保留或把其背景分配为虚构零售处理。 | ghg-product |
| modules | all inventory rows | RETAIL包括核心及下列具名支持卡，必须纳入建筑壳体及固定装置、货架/柜台、照明及信息技术/安防/支付/管理资本和运行、网络/后台服务、日常质检、实际F入场运输、逆向及支持运输、修理和终端资产。以实际原子源向量及下列固定驱动量执行capital_method、support_method、transport_method及complete_method；缺席模块须有全期签署证据。每张支持卡固定一个实际可计量产品或服务及其原始活动。在该身份下按实际型号/实例/供应商分别记录，绝不能把异质型号向量当作一个物品相加。身份、数量或包证据未知须明确保留。缺失源或供应商边界不得用金额、零或泛化扩展声明替代。 | ghg-product |
| waste_gate | intact_pack_waste; pasta_waste; film_waste; carton_waste | 以实际载体与接收状态分开：intact_pack_waste为未开封完整意大利面及原袋；pasta_waste为破包后隔离的面条/碎屑，包含其实际受潮/变质状态但不含另行分出的袋膜；film_waste为实际原印刷柔性袋包装及不可分离附着残留，须有真实层材/BOM，不是假设纯树脂；carton_waste仅原瓦楞纸板。只有实际报废状态及接收证据才能成为废物；开包顾客退回不自动转F或废物，仍有效S的消费者回收须有事前独立目的边界。隔离仅是物理保管/状态措施，本身不撤销仍有效S验收；仅实际验收/责任有证据待定时为O；退还原客户/供应商保留实际收据、接收方与持续责任。完整原包变成后续残余物不再取得新的W_i/I_i；不得按后续载体当前湿kg再次分割制造向量。每种载体D为实际发运净kg，R为独立接收前处理净kg，U为唯一完成处理的原入量；拒收/部分处理保留真实资源。原袋不与面条/整包重复；所含物质不另作环境排放或回收抵扣。 | dececco-spaghetti12 |
| pasta_states | failed_pack; service_out; intact_pack_waste; pasta_waste; film_waste | 给每个原包和后续物理部分唯一original_ID/portion_ID，封口破损或受潮即隔离；仅依据真实验收/报废决定改变状态，不能因折断或顾客开包就宣称损失。S/F/T/O是完整原包背景责任，不是当前物理位置。原包拆开后，面条和原袋保持同一父ID；仅实际记录责任F时完整原件F向量归该责任一次；完整F后续去向不再分割W_i。成功S的消费后回收必须事前单列目的，不纳入零售F。受潮状态不外推挥发、呼吸或环境排放；本路线不作干物质/恒湿/质量守恒假设。所有现场破包残余物立即干式隔离并交接至同日具名接收方；密闭短暂暂存有实测起止重量、时间及状态证据。出现不可辨识持续生物转化/排放或无法保持实际接收状态，保留实际资源并使该池不完整，不能套用零排放。无论供应商退回、客户继续保留、样品或报废，都保留独立实物流门和责任证据。 | dececco-spaghetti12 |
| dry_response | cleaning_in; pasta_waste; film_waste; tray_support | 发生破包/洒落时，冻结incident_ID与original_ID/portion_ID、事件时点和原责任池。先隔离未坏整包，不把可接受断面自动报废；禁止销售开包原件。按clean_method给clean_job_ID/pass_ID绑定原正合同预留表面积，实际worked_surface_m2/completed_surface_m2仅独立结果QA；面条碎屑用实际收集盘干式收集，膜与食品分出，分别独立称量交接pasta_waste/film_waste；未能分离附着的残留仅随真实完整膜载体。清洁服务向量保留真实人员/工具/正常清洗水与废水/维护/运输/运行和失败重复资源，排除本PCR已列秤/盘/记录器的同源生命周期、电表电量及商品残余物处理。中止/无结果或未用预留任务按clean_method以原正预留面积分母保留全部实际资源，包含任何作业前的预约/路途/准备；不能因实际作业面积0或成功因子而删除资源。商品废物流只在cp_waste，不能同时藏在清洁完整包内。 每个阶段按clean_method分别为未归属JOB或实际精确FINAL_OWNER源；只对JOB分子分配预留份额，不把已归属目标阶段再次分配。 |  |
## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 原包柜台服务 | required | scope及route | 服务及失败制造 | Q |
| cleaning | 合同地面清洁 | required | 实际合同完整服务包 | 支持清洁 | Q |
| waste | 残余载体交接 | conditional | 实际载体存在；不存在须签署缺席证据；未知不完整 | 整载体处理 | Q |
| support | 必需外部支持完成 | required | 固定模块完成；不得隐性排除 | 逐源原子扩展 | Q |

### 过程：原包柜台服务 (`retail`)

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

###### 失败零售责任的供应商发运门干制硬粒小麦粗粒直条面完整原包 (`failed_pack`)

按F原件计完整原面条及经核实全部原包装制造背景一次，入场运输独立，后续破包残余物不再取得背景。

- 选定流：失败零售责任的供应商发运门干制硬粒小麦粗粒直条面完整原包
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：dececco-spaghetti12

#### 输出

##### 产品流

###### 专门面食店柜台一包未开封干制硬粒小麦粗粒直条面原包零售服务 (`service_out`)

最终有效合格原包服务；不宣称意大利面生产、营养功能或干质量。

- 选定流：专门面食店柜台一包未开封干制硬粒小麦粗粒直条面原包零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：un-cpc-62229

### 过程：合同地面清洁 (`cleaning`)

#### 输入

##### 产品流

###### 合同预留的干燥货架零售表面清洁服务 (`cleaning_in`)

一个真实原合同任务的预留服务面积，不是实际清洁成功面积。按clean_method，以已测且事前冻结的正合同预留m2作为原分母，真实全部执行/中止/失败/未用阶段资源进入原任务向量；实际作业及完成m2仅为独立结果QA。源展开按clean_method逐交换B_clean_job_h_x/Q：未归属JOB阶段仅一次乘q/D，实际精确FINAL_OWNER阶段不再乘份额；不能统一把全任务向量乘原服务活动。

- 选定流：合同预留的干燥货架零售表面清洁服务
- 流属性/单位：面积 / m2
- 数量规则：R_clean_h_m2/Q m2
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

###### 未开封报废干制硬粒小麦粗粒直条面整包载体 (`intact_pack_waste`)

实际封口完整报废整包，包含面条及原袋；独立称整载体，不用标签标称装量。

- 选定流：未开封报废干制硬粒小麦粗粒直条面整包载体
- 流属性/单位：质量 / kg
- 数量规则：sum(D_pack_target)/Q kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：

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

###### 隔离报废的未煮硬粒小麦意大利面碎屑载体 (`pasta_waste`)

含实际受潮/变质面条，按portion_ID及实际状态分别记录；排除另列膜和整包以及实验室内样品。

- 选定流：隔离报废的未煮硬粒小麦意大利面碎屑载体
- 流属性/单位：质量 / kg
- 数量规则：sum(D_pasta_target)/Q kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：

###### 报废的原印刷柔性袋载体 (`film_waste`)

完整实际膜层/印刷/胶黏及不可分离残留；真实接收状态和物料清单，不与已分离面条重复。

- 选定流：报废的原印刷柔性袋载体
- 流属性/单位：质量 / kg
- 数量规则：sum(D_film_target)/Q kg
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

###### 独立日常零售干意大利面实验室检验服务 (`qa_support`)

按固定活动单位计的实际独立日常零售干意大利面实验室检验服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。 一个Item(s)是一项以原整包提交且由qa_job_ID唯一识别的检验合同任务，包括无有效结果或执行中止的任务。重复尝试属于同一任务及其实际阶段向量，不得另套成功检验因子；support_activity固定全部资源归属。

- 选定流：独立日常零售干意大利面实验室检验服务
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

###### 日常台秤完整生命周期服务 (`balance_support`)

一个实际完整型号/物料清单；capital_method及device_method固定原数量、阶段、全历史暴露与一次寿命责任。运行用电另计。

- 选定流：日常台秤完整生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 日常温湿度记录器完整生命周期服务 (`logger_support`)

一个实际完整型号/物料清单；capital_method及device_method固定原数量、阶段、全历史暴露与一次寿命责任。运行用电另计。

- 选定流：日常温湿度记录器完整生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 可重复使用面条收集盘完整生命周期服务 (`tray_support`)

一个实际完整型号/物料清单；capital_method及device_method固定原数量、阶段、全历史暴露与一次寿命责任。运行用电另计。

- 选定流：可重复使用面条收集盘完整生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| pool_method | all inventory rows | 预先声明pool_ID、相同SKU/路线/场址配置及截止时间。纳入营业、闭店、闲置、拒收、隔离、失败及零销售批次。Q=count(distinct original_ID with final valid qualified handover)；重复再销售不增加同一原件有效数量。Q=0保持不可归一化。迟到验收变化替换原池/版本的分子、分母和去向，不能再计入另一池。不提供共产品抵扣或价格分配。 | ghg-product |
| shared_method | electricity_in; cleaning_in | 优先实测细分：q_h=q_direct_h+q_shared*a_h。电力先拆互不重叠的实际照明/设施固定源及信息技术/柜台运行/闲置源，前者按服务面积×时间，后者按所有受益方预留设备秒分配，包含失败和未用预留。每个照明/固定源d_h=served_m2_h*served_h_h；每个信息技术/柜台源d_h=reserved_device_seconds_h；a_h=d_h/all_driver，all_driver=sum_all(d_h)>0且已知。保持源单位独立并使完整子池与总表核对。只有总表包括子表时才扣子表。清洁仅按clean_method采用原冻结合同预留面积图及纯直接/正共享分支；实际作业/完成面积仅独立QA，不是分配驱动量或分母。不得围绕未知受益方重新归一化已知比例。 | ghg-product |
| capital_method | all inventory rows | 对资产a的一个实际型号/物料清单，D_a为建筑壳体完整安装参考面积m2，或其他资产卡完整设备实际数量Item(s)，不是暴露量。供应商每D_provider_a的B_a_x给出V_a_x=(D_a/D_provider_a)*B_a_x，参考单位须相同；若供应商已给完整实际实例原始V_a_x，则保留V_a_x。D_provider_a与D_a独立记录。f_a_h=e_a_h/L_a，建筑壳体/货架/柜台实测预留m2*h，照明/收银/相机/管理设备实测预留设备*h，覆盖每个受益方及包括闲置的每期。正共享暴露分母须完整已知有限且同单位。清单卡活动为D_a*f_a_h/Q，供应商单位向量为V_a_x/D_a，展开仅为f_a_h*V_a_x/Q一次，绝不再乘D_a。每项生命周期服务包含实际完整对象制造/安装、真实维护/更换、资产运输及终端收集/处理；须有全部原组分型号/阶段、原单位/分母及签署完整包证据。排除门店电力、网络/支付/管理/采集/存储运行、地面清洁包及商品/废物载体。证据未完整时不得宣称生命周期供应商存在或把缺阶段设零：具名卡保持未验证，并按complete_method组装其互斥实际源向量。报废时f_final_a_h=e_actual_a_h/all_history_e，all_history_e为每个历史受益方实测暴露量合计。每次寿命/向量修订替换所有旧记录：delta_a_h=f_new_a_h*V_new_a-f_old_a_h*V_old_a。未解释余量保持不完整，绝不归报废期。 每种资产分别固定exposure_area_basis_ID：building_support采用内墙面内实际服务的室内水平地板，扣结构柱/孔洞/楼梯井多边形，但包含货架/柜台下地板；shelf_support采用逐一识别实际物理层的可用水平搁板表面积之和，扣立柱/孔洞部分，绝不用地板占地或垂直正面；counter_support采用实际水平服务工作面，扣垂直前饰面、地板及孔洞，每个符合条件的独立工作面单独识别。使用经校准测距仪以米测量每个实际表面多边形，记录surface_ID/level_ID、顶点、排除孔洞、日期及不确定性；surface_area_m2为外多边形面积减实测排除多边形面积。逐实际表面求和，不乘未经核实的名义层数。实测e_a_h=sum(reserved_area_m2_h*reserved_interval_h)，来自有证据带时间戳的表面单元预留台账，覆盖每个原受益方，包括未用/闲置预留；单元/时间分区不得重叠，未解释共享/未分配覆盖保持不完整，不能任意选正面/地板/层数分配。预期L_a以同一资产专属几何基准对有证据完整预期寿命全部受益方预留历史积分；最终all_history_e以同一基准对每个实际历史受益方/区间积分。保留几何修订并按capital_method替换全部受影响寿命记录。暴露面积与供应商参考D_a不同，不能再乘一次D_a。 建筑终端阶段须使用实际接收的具名拆除材料状态/量及其接收处理原向量，不能把完整建筑当成处理门的废物；维护含的水/废水/电/运输仅在此实际生命周期源一次。 | ghg-product |
| support_method | all inventory rows | 实际共享支付/管理事件按实测各行处理秒/全部行处理秒分配，失败保留在源内。网络唯一连接区间按全部受益方预留端点连接秒分配实际源小时。独立安防采集使用实际供应商单位活动n及每原始向量B/D，并冻结包含空预留区的互斥视场m2×时间图。后续存储按全部保留数据包实测字节×时间分配并保留原采集图，绝不因后续存储重新分配采集制造。使用字节和秒，明确十进制GB=10^9字节或GiB=2^30字节。日常质检资源按实测直接源量或同事件实测处理时间分配；科学方法开发研究须预先独立。供应商阶段不兼容或缺少实际n/D/图时为不完整，不由建模者另选驱动量。 | ghg-product |
| device_method | balance_support; logger_support; tray_support | balance_support为日常零售台秤完整对象含秤体/传感器/显示器/实际电池，tray_support为实际可重复使用收集盘完整对象。两者实际物理device_interval_ID的设备h以直接预留优先，否则shared_device_h*reserved_device_h_h/all_reserved_device_h分配，分母含全部同设备受益方且已知有限正；各份额与实际物理时长核对。logger_support为一台完整温湿度记录器及实际探头/电池，不把温度/RH通道当成两台设备。e_a_h=sum(direct_device_h_h+shared_device_h*served_union_m2_seconds_h/all_served_union_m2_seconds)，served_union为全设备实际同时服务互不重叠区域/时间的并集，不按两个通道重复面积；包括闲置/失败/空预留。L_a及最终all_history_e均为同一实际物理设备h全历史，channel_ID仅QA。有完整证据shared_device_h=0时仅用实际direct_device_h_h，不求共享比值；否则设备驱动量须完整为正。这三个资产按capital_method的D_a、完整制造/维护/运输/终端向量、所有历史替换及一次f展开；采集盘不是废物载体皮重所排除就能消失的资源。外包清洁/实验室已证含同对象ID/阶段时按exact source-stage去重，不假定包含。专为增量LCA方法研究的仪器仅在事前独立目的和边界证据下另披露排除，日常零售设备不能改名排除。 | ghg-product |
## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_pack; service_out | 实测源台账 | original_ID; event_ID; SKU; region; lot; formula; net_fill; container_BOM; original_count; responsibility; final_valid; W_F; N_F; I_F; Q; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; recipient; state; pool_ID; version; N_F_status; zero_failure_evidence_ID | 在收货/柜台/供应商/内部交接门追踪每个原件及每个真实移动；核对标签、批次、密封、日期及实际接收方，分别保留实物总次数和验收状态。校准的原始净装填/整载体测量及供应商物料清单/向量证据独立；标签标称装量不是实测内容物或载体质量。net_fill严格等于cp_source同原件封包前记录的net_fill_kg，不是另一估计。隔离仍为库存；日常破坏性质检原件仅一次转F并实测样品去向。 在同一池/截止时间/版本，以完整原件ID/当前责任台账记录正值、已证零或未知的N_F_status；用zero_failure_evidence_ID链接实际完整零失败证明。记录缺失或责任未解决绝不能证明为零。 | 件; kg; 比例 | 逐事件/清洁次数/区间及截止修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_power | retail | electricity_in | 实测源台账 | source_ID; meter_ID; parent_ID; mode; opening_kWh; closing_kWh; mean_W; delta_seconds; q_direct_h; q_shared; a_h; E_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; Q; pool_ID; version; reset_ID; replacement_ID; register_interval_ID; meter_calibration_ID; clock_sync_ID; temperature_C; relative_humidity_percent; label_limit_record_ID; seal_inspection_ID; d_h | 在实际电表边界测量所有营业/闭店/闲置区间，校准时钟/电表且仅用一种积分模式；按shared_method映射不重叠运行/闲置/固定源及全部受益方。保留签署电路及全期路线缺席证据。 电表模式按每段实际同一寄存器区间期初/末读数求差后求和，记录复位/换表及边界；记录器模式保留均值功率与实际秒，不把累计值再积分。每台温湿度记录器按实际校准/时钟和覆盖盲区记录温度°C及相对湿度%，不把标签未给的范围设默认值。 | kWh; W; s; m2; h; ratio; MJ; °C; % | 逐事件/清洁次数/区间及截止修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_clean | cleaning | cleaning_in | 实测源台账 | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; R_clean_h_m2; D_clean_job_m2; B_clean_job_x; clean_stage_raw_x; provider_ID; scope; overlap_stage; Q; owner_ID; pool_ID; version; incident_ID; original_ID; portion_ID; incident_time; worked_surface_m2; completed_surface_m2; collected_pasta_kg; collected_film_kg; collection_tray_ID; cleaning_attempt_ID; executed_stage; job_status; assigned_scope; assigned_layer_proof_ID; clean_mode; clean_vector_exchange_units; q_clean_job_h; clean_source_ID; clean_stage_ID; clean_source_extent; clean_stage_assigned_x; clean_assigned_owner_ID; clean_assigned_pool_ID; clean_assigned_version; clean_assignment_proof_ID; clean_source_partition_ID; clean_source_original_x; B_clean_unassigned_job_x; B_clean_exact_h_x; B_clean_job_h_x; clean_stage_exchange_property; clean_stage_exchange_unit; clean_included_layers | 在实际预约时点测定原合同clean_job_ID/pass_ID覆盖的水平表面多边形m2，冻结真实正R_clean_job_m2、原合同及全部受益方互斥预留图，独立签核并核对完整面积。每个原任务D_clean_job_m2=R_clean_job_m2>0，不能用worked_surface_m2或completed_surface_m2替代。逐cleaning_attempt_ID/executed_stage保留真实预约/路途/准备/运行/失败/取消/未用预留资源，B_clean_job_x为该原任务完整守恒实际资源向量，不预除面积；未发生资源只凭实际证据，不造预期成功向量。现场独立测作业/完成面积、事件收集面条/膜kg作为结果QA，并取得真实完整配方/水/工具/洗涤/运输/废水/资本/终结向量及每项原单位。已分配精确目标/原池/版本的预留量保留实际分配量及证明；纯直接分支不求共享比值。商品残余物处理与已列本店电/秤/盘/记录器同源阶段排除。 按clean_method逐原源/阶段记录JOB或FINAL_OWNER、实际精确已分配原量、原责任方/池/版本、原属性/单位、跳层证明及互斥源分区；分别实存JOB未分配原分子和全部精确责任方量，与原源及全任务B核对。实际运输/处理/资本源先按各固定物理方法恢复原量，已精确归属量不再乘预留面积份额；只对未分配JOB源乘q/D。B_clean_job_h_x为该原任务目标逐交换原分子，complete_method不得重复乘活动。 | 预留/作业/完成面积m2（独立量）；几何m；交接kg；时长h/s；份额比例；每项向量原属性/单位 | 每个原预约及每次尝试/执行阶段/中止/取消和修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_waste | waste | intact_pack_waste; pasta_waste; film_waste; carton_waste | 实测源台账 | treatment_source_mode; n_j; B_j; D_j; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; source_extent; carrier_ID; event_ID; owner_ID; source_ID; carton_ID; carton_opening; carton_received; carton_returned; carton_internal_in; carton_customer_handover; carton_supplier_return; carton_internal_out; carton_dispatch; carton_sample; carton_confirmed_missing; carton_state_change; carton_observed_close; consignment_ID; attempt_ID; return_ID; carrier_state; gross_kg; tare_kg; D_pack_target; D_pasta_target; D_film_target; D_carton_target; D_g_target; D_g_consignment; m_g_target; all_m_g; m_g_source; R_g; U_g; D_provider; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; recipient; acceptance; treatment_stage; Q; pool_ID; version; stage_ID; portion_ID; interval_ID; completion_proof_ID; portion_owner_map_ID; U_p; u_j_c; U_j_all; u_c_g; U_c_all; u_g_h; U_g_all; stage_mean_portion_kg; stage_portion_residence_s; stage_portion_state; k_j_c; K_j_all; k_c_g; K_c_all; k_g_h; K_g_all; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; zero_child_evidence_ID; intake_event_ID; completion_event_ID; n_j_unit; D_j_unit; B_j_exchange_units; incident_ID; original_ID; prefill_record_ID; source_component; endpoint_start_kg; endpoint_end_kg; event_free_proof_ID | 逐运单校准称发运毛/皮重，独立记录处理前接收净入量及最终完整处理证据；分别保留全部真实发运/退回和同状态唯一U。独立称期初/期末、同一保留部分无事件状态变化、真实样品退出及接收方去向。不得由平衡倒推质量调整。 保留唯一原处理前部分入量质量及完成证明，使完整模式在源/运单/载体/责任各层使用U来源kg；在相同层级对每个部分/搬运阶段区间独立测时间加权实际部分质量及驻留秒。D/R/U、原部分责任图、实际原始n/B/D、完整同模式子分母及分配跳层证明独立保留；不得用全部接收R作完整beta或用仅质量作部分beta。 以source_balance及cp_source原台账补核食品/原袋/纸板源状态及全部路径。 | D/R/U及部分/库存质量：kg；实际阶段驻留：s；完整处理驱动量：唯一U来源kg；部分/搬运驱动量：kg*s；份额：比例；ID：标识符，无物理单位；n_j_unit=D_j_unit：源n_j与供应商分母D_j的实际原始资源/服务参考单位，按每个真实源保留；B_j_exchange_units：每项原B_j交换的实际属性/单位，与n_j/D_j及驱动量kg或kg*s分开保留 | 逐事件/清洁次数/区间及截止修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_capital | support | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; balance_support; logger_support; tray_support | 实测源台账 | mode; asset_ID; model; BOM; stage_ID; D_a; D_a_unit; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_new_a_h; f_old_a_h; V_new_a; V_old_a; reserved_m2_h; reserved_device_h; all_beneficiary_exposure; provider_ID; owner_ID; pool_ID; version; Q; D_provider_a; f_a_h; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; device_ID; channel_ID; device_interval_ID; physical_device_h; direct_device_h_h; shared_device_h; served_union_m2_seconds_h; all_served_union_m2_seconds; reserved_device_h_h; all_reserved_device_h; actual_model_BOM; scope; source_ID | 记录实际完整安装实例、原面积/数量、供应商原始参考D_provider_a及完整源向量单位；测每个受益方暴露量并保留全部历史版本。读取签署完整生命周期范围/物料清单、原维护/更换/运输/终结记录及包排除项，不用目录材料代理。 使用校准几何测量，以米测实际建筑地板、各层水平搁板及柜台工作面；保留不重叠单元/时间预留及同基准预期/实际寿命历史。 实际设备h与全部预留、记录器服务并集/通道、探头/电池及原物料清单按device_method采集。 | m2; Item(s); m2*h; 设备*h; 比例; m; m2*s; h | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_services | support | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 实测源台账 | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit | 测真实唯一网络区间、购物篮/管理事件行秒、图像帧、冻结视场图、字节×时间及独立日常检验事件。保留直接/共享模式、所有受益方、原始n/B/D及源阶段排除项。统计原始整包提交的唯一qa_job_ID任务，不统计已完成有效结果检验数。保留qa_attempt_ID、每个实际执行阶段、取消/失败/无结果状态、原单一任务责任方、实际阶段活动/单位及完整任务参考向量。测量整包样品交接及实验室所有实际样品/载体去向。实际实验室资源、样品处置、实验室资本、运输及样品处理仍在实测任务向量内；牺牲原包W/I仍属failed_pack及F运输，不在实验室向量重复。记录同单位实际帧数capture_n/capture_provider_D，核对独立CPE/路由器及NVR/介质合同/物料清单归属，并保留远端供应商资本/能源覆盖。不宣称现场安全或符合标准。 | h; s; Item(s); 字节; GB*h; m2*s; 比例 | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_transport | support | loaded_transport; empty_transport; idle_transport | 实测源台账 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | 三个层级均实测源/运单/事件/责任方载荷×载货距离、发车前冻结因果容量×空驶距离、因果容量×有动力闲置时长。分别记录模式、实际限制kg/m3证据、完整互斥子分区、原预留及原始供应商n/B/D。保留实际已分配量、精确分配范围及每个跳层证明，未知/失败/未用记录不得重归一化。 | 载荷/预留容量：kg或有体积限制证据的m3；距离：km；闲置时长：h；载货/空驶驱动量：kg*km或m3*km；有动力闲置驱动量：kg*h或m3*h；份额：比例；n_s_unit=D_s_unit：实际供应商原始活动/参考单位（对应具名服务的t*km、vehicle*km或vehicle*h）；B_s_exchange_units：每项原向量交换的属性/单位，逐项保留，不以驱动量单位替代 | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_source | waste | intact_pack_waste; pasta_waste; film_waste; carton_waste | 原始来源及状态台账 | original_ID; portion_ID; source_component; source_event_ID; m0_source_kg; source_opening_kg; source_received_kg; source_returned_kg; source_internal_in_kg; source_handover_kg; source_supplier_return_kg; source_internal_out_kg; source_dispatched_kg; source_sample_kg; source_missing_kg; source_state_change_kg; source_observed_close_kg; endpoint_start_kg; endpoint_end_kg; endpoint_start_time; endpoint_end_time; event_free_proof_ID; prefill_record_ID; net_fill_kg; packaging_component_kg; state; recipient; owner_ID; pool_ID; version; Q | 每个原包接收时独立称校准毛重；实际内容物质量仅使用同一original_ID在封包前经校准称量、可追溯至实际供应商原包的prefill_record_ID。没有该直接记录时原装填/组件源平衡保持未验证，绝不用标称装量、营养表或任意样品放大替代；原包制造背景的计数方法不受此未测质量推定。独立破坏性质检不产生有效服务，其真实样品出口进入source_sample_kg。供应商原始组件向量按完整原包模式，或完整实际组件模式二者互斥；二级纸箱如已含在完整原包向量内不得另加。所有后续部分继承源ID，逐次称实际转移及截点库存；同一保留具名部分在独立无事件期用配对重量量取状态变化，不能由平衡倒推。按实际食品、完整袋及原纸板分别保留源量，不把新污染物/外加水算成原源。 | 质量kg; 时间h; 计数Item(s); 份额比例 | 逐实际收货/移动/无事件端点及截点 | 原件收到至最终去向的完整历史 | 实际供应商、门店及每个接收门 | 每参考流 | 原始称重、同原件供应商记录、校准、时间戳及组件向量守恒 |
| cp_completion | support | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; balance_support; logger_support; tray_support; network_support; payment_support; admin_support; capture_support; storage_support; qa_support; loaded_transport; empty_transport; idle_transport | 外部源恢复及去重台账 | module_ID; source_ID; stage_ID; owner_ID; pool_ID; version; core_raw_x; z_m_x; D_m; external_raw_m_x; W_i; I_i; source_exchange_ID; exchange_identity; exchange_property; exchange_unit; original_activity_unit; original_reference_unit; source_original_n; source_original_D; source_original_B; overlap_source_event_stage_ID; Q | 读取每个真实外部源原始活动/向量/分母，保留逐交换身份/属性/单位及exact源事件阶段。core_raw_x来自现有核心卡原始分子，不另测量；z_m_x为已归一化外部量，D_m为其原始实际参考分母，external_raw_m_x=z_m_x*D_m；已是原始分子的源不再乘D_m。W_i/I_i为同原件真实供应商制造/独立入场源向量，保持每项向量单位，不用金额或标签数值推算。逐原始事件/时间/资产/阶段与核心及其他源查重并保留版本替换；供应商不同不能证明不重叠。 | 逐交换实际属性/单位；原源活动/参考单位；Q为Item(s) | 逐原始源和修订 | 完整池及所有原源版本 | 真实本地/远端供应商边界 | 每参考流 | 原始向量/分母、去重及替换审计 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_method | service_out | Q=count(distinct final_valid original_ID)；满足SKU/质量门禁后，output=Q/Q=1 Item(s)。不得再次减去已撤销验收。 | original_ID; final_valid; pool_ID; version; Q | 1 Item(s)；service_out |  |
| goods_method | failed_pack | N_F=count(distinct original_ID whose current responsibility is F)；failed_pack=N_F/Q。仅N_F>0时，才以供应商实际原件数/物料清单/参考向量构造均质每原件制造背景W_F/N_F并仅展开一次。若完整original-ID及当前责任证据证明N_F=0，则failed_pack输入不发生，且不计算W_F/N_F；保留该池/截止时间/版本的N_F_status、zero_failure_evidence_ID及完整原件ID/责任台账。失败状态未知或不完整不能当作零，并阻止采用该缺席分支。F入场I_F独立按transport_method恢复。保留仅商品数量平衡predicted_close=opening+receipts+customer_returns+internal_in-gross_customer_handovers-supplier_returns-internal_out-condemned-confirmed_missing。gross_customer_handovers按unique(original_ID,event_ID)统计已验收或从未验收的实物交付。residual=observed_close-predicted_close：正为未解释超额，负为未解释短缺；不得把residual加回实测期末数。隔离仍属商品。报废仅一次把商品转到待运废物，后续发运不能再扣商品。 | original_ID; event_ID; responsibility; W_F; N_F; I_F; Q; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; pool_ID; version; N_F_status; zero_failure_evidence_ID | N_F/Q；独立商品数量余差 | ghg-product |
| power_method | electricity_in | E_h=sum_source(q_direct_h+q_shared*a_h)；原始q以kWh计，electricity_in=3.6*E_h/Q MJ。功率记录模式q=sum(mean_W*delta_seconds)/3600000 kWh；区间kWh电表模式使用校准的终读数减初读数，二者互斥。不得对已积分区间再次积分。 | q_direct_h; q_shared; a_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; mean_W; delta_seconds; opening_kWh; closing_kWh; mode; E_h; Q | 3.6*E_h/Q MJ |  |
| clean_method | cleaning_in | 每个实际原合同任务clean_job_ID/pass_ID固定D_clean_job_m2=R_clean_job_m2>0，为预约时实测并冻结的原预留服务表面积；预留表面图及任务/池/版本须有实际证据。完整守恒B_clean_job_x包括该任务所有真实执行/失败/取消/未用预留阶段资源，含仅预约/路途/准备后中止且worked_surface_m2=completed_surface_m2=0的情况；不得删资源、套成功因子或以0作业面积作分母。每任务保留独立原B/D，再合计同身份/属性/单位原分子。精确直接分至h的实际R_clean_direct_h_m2优先；没有共享量时q_clean_job_h=R_clean_direct_h_m2，不计算不存在的共享比值。存在R_clean_shared_m2>0时，R_clean_all_m2=sum_all_h(R_clean_target_m2)须为同任务全部受益方（含失败/取消/未用预留）完整互斥、已知有限正预留面积，且R_clean_all_m2=R_clean_shared_m2；q_clean_job_h=R_clean_direct_h_m2+R_clean_shared_m2*R_clean_target_m2/R_clean_all_m2。直接及共享集合互斥，按完整原任务图核对R_clean_job_m2=sum_all_h(R_clean_direct_h_m2)+R_clean_shared_m2；已分至精确目标/原池/版本的源仅保留其实际已分配量，不用整任务量省因子替代，任何不明覆盖保持不完整。R_clean_h_m2=sum_job(q_clean_job_h)；cleaning_in=R_clean_h_m2/Q m2仅记录原始预留服务活动。对每个原源阶段及相同交换x，固定clean_source_extent为JOB（尚未分至受益方）或FINAL_OWNER（实际精确已分配量），两类互斥且完整。B_clean_unassigned_job_x=sum(JOB clean_stage_raw_x)；B_clean_exact_h_x=sum(FINAL_OWNER clean_stage_assigned_x with exact owner h/pool/version)；B_clean_job_x=B_clean_unassigned_job_x+sum_all_h(B_clean_exact_h_x)。每个原源分区以clean_source_partition_ID核对clean_source_original_x等于其完整互斥JOB及全部FINAL_OWNER部分，保留原属性/单位且不重复恢复。归属范围未知/重叠保持不完整，不能改标签为JOB。B_clean_job_h_x=(q_clean_job_h/D_clean_job_m2)*B_clean_unassigned_job_x+B_clean_exact_h_x；按相同身份/属性/单位的逐交换贡献为sum_job(B_clean_job_h_x)/Q。绝不能把守恒全B_clean_job_x再乘q_clean_job_h/D_clean_job_m2，因其包含已归属精确量。其他责任方的精确部分不进入h。FINAL_OWNER须以源/阶段/属性/单位/原责任方/池/版本及clean_assignment_proof_ID证明实际clean_stage_assigned_x，仅跳过已证应用的clean_included_layers，绝不能以全任务量省因子代替。此已恢复精确原分子不再乘面积份额、源比例、寿命比例或再次展开供应商分母。若原活动q_clean_job_h=0但存在实际精确资源，直接保留B_clean_exact_h_x/Q，不除q_clean_job_h或因原服务卡为零而删除。worked_surface_m2/completed_surface_m2仅独立结果QA，不能改分母或份额。真实完整服务含实际配方、水、工具、洗涤、清洁自生废物/废水、人员/设备运输、资本及终端；合同金额不是LCI。排除已列门店电力、同源秤/盘/记录器生命周期及商品残余物处理；不能重复外加包内水/化学品/废水。每个JOB运输/处理/资本阶段先按transport_activity/treatment_activity/capital_method及其原分母/物理驱动量形成实际原任务原始源，仅尚未归属JOB部分再用预留服务份额。按这些物理方法已为FINAL_OWNER的阶段仅以其实际精确责任方原始部分进入上述公式。complete_method仅一次采用逐交换B_clean_job_h_x分子，不再乘q/D。 | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; R_clean_h_m2; D_clean_job_m2; B_clean_job_x; clean_stage_raw_x; provider_ID; scope; overlap_stage; Q; owner_ID; pool_ID; version; incident_ID; original_ID; portion_ID; incident_time; worked_surface_m2; completed_surface_m2; collected_pasta_kg; collected_film_kg; collection_tray_ID; cleaning_attempt_ID; executed_stage; job_status; assigned_scope; assigned_layer_proof_ID; clean_mode; clean_vector_exchange_units; q_clean_job_h; clean_source_ID; clean_stage_ID; clean_source_extent; clean_stage_assigned_x; clean_assigned_owner_ID; clean_assigned_pool_ID; clean_assigned_version; clean_assignment_proof_ID; clean_source_partition_ID; clean_source_original_x; B_clean_unassigned_job_x; B_clean_exact_h_x; B_clean_job_h_x; clean_stage_exchange_property; clean_stage_exchange_unit; clean_included_layers | R_clean_h_m2/Q m2; B_clean_job_h_x; sum_job(B_clean_job_h_x)/Q | ghg-product |
| waste_method | intact_pack_waste; pasta_waste; film_waste; carton_waste | 每个互斥载体状态g，D_g_target为实际实测目标独占发运净kg，或D_g_consignment*m_g_target/all_m_g，其中all_m_g=sum_all(m_g_source)>0来自独立测得完整同状态源质量；若供应商已分至目标/池/版本则保留实际已分配D_g_target，不能用整运单量。不得重复乘源比例。g=pack对应D_pack_target，g=pasta对应D_pasta_target，g=film对应D_film_target，g=carton对应D_carton_target。output=sum(D_g_target)/Q kg；独立保留实测接收门R_g及其当前同状态源图，绝不由D推断R。待运废物predicted_close=opening_held+condemned_kg+actual_returned_kg-dispatched_kg-sampled_exit_kg+independently_measured_state_change_kg-confirmed_missing_kg；residual=observed_close_held-predicted_close，正为超额/负为短缺。不得由余差倒推状态变化或由湿重减少推断排放。U_g为按运单/尝试/退回/源追踪、最终完全处理的唯一同状态接收净kg，不能假定等于D。完整处理一次使用供应商U_g/D_provider向量；实际拒收/部分处理使用其实际活动/向量，不宣称完整处理。无移动状态修改替换原记录。 | D_g_target; D_pack_target; D_pasta_target; D_film_target; D_carton_target; D_g_consignment; m_g_target; all_m_g; m_g_source; gross_kg; tare_kg; R_g; U_g; D_provider; consignment_ID; attempt_ID; return_ID; source_ID; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; Q | 发运kg/Q；独立接收门及待运库存核对 |  |
| transport_method | all inventory rows | transport_activity是源/运单/事件/责任方方程、分模式驱动量、完整子分母及已证明分配范围跳层的唯一控制规则；其实际分层Inputs在此适用，不另设第二套分配规则，也不另选o_c_h。实际原单位供应商n_s/B_s/D_s及其单位与分配驱动量独立保留。F入场仅选择原F部分；供应商/顾客/废物退回保留所有真实尝试。核实精确载货/空驶/有动力闲置供应商覆盖；未覆盖阶段采用已有具名且互斥的loaded_transport/empty_transport/idle_transport活动。资产运输先入V_a再乘一次寿命比例，已覆盖阶段不在其他模块重复。 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | 分单位原始运输分子 | ghg-product |
| complete_method | all inventory rows | 对每个相同交换身份/属性/单位x，把外部归一化z_m_x恢复为原始分子z_m_x*D_m；实际原始分子保持原始量。每个实际源按shared_method/capital_method/support_method/transport_method仅分配一次。RETAIL_x=(core_raw_x+sum(disjoint attributed external_raw_m_x))/Q。core_raw含已展开F制造及已在核心的电力，不能遗漏或再加一次。按原始源/事件/资产/时间/生命周期阶段去重，不能仅比较供应商ID。不得把kg与MJ相加或把归一化量加至原始量。每张具名支持卡须配实际身份及原始分母；所有存在的型号/供应商记录必须完整。GOODS_x=RETAIL_x+sum(S original W_i+I_i for matching x)/Q仅为可选另名系统；完整RETAIL不要求加入S。 | core_raw_x; z_m_x; D_m; external_raw_m_x; source_ID; stage_ID; owner_ID; pool_ID; version; Q; W_i; I_i | RETAIL_x；可选GOODS_x | ghg-product |
| capital_activity | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; balance_support; logger_support; tray_support | D_a为原始实际安装面积/数量；V_a_x=(D_a/D_provider_a)*B_a_x与实际已完整原始V_a_x两模式互斥。f_a_h=e_a_h/L_a；最终报废时f_a_h=e_actual_a_h/all_history_e。activity_a_h=D_a*f_a_h/Q，单位为原始D_a_unit；供应商单位向量=V_a_x/D_a；展开仅f_a_h*V_a_x/Q一次。完整阶段包及所有历史替换差量执行capital_method，不再乘D_a或走报废余量捷径。 | asset_ID; model; BOM; mode; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; pool_ID; version; Q; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history | activity_a_h; f_a_h*V_a_x/Q | ghg-product |
| direct_branch | all inventory rows | 纯直接源记录用attributed_n=direct_n_h，不计算不存在的共享分母。shared_n>0时，attributed_n=direct_n_h+shared_n*d_h/all_driver；all_driver为所有实际受益方同单位d_h之和，必须完整、已知、有限、为正，含闲置/失败/未用预留。驱动量覆盖未知为不完整，不围绕已知部分重归一化。direct_n_h/shared_n是电力q_direct_h/q_shared及清洁R_clean_direct_h_m2/R_clean_shared_m2的分单位别名，不是重复测量。运输和处理各直接图保留其实际已分配量。本分支不取消capital_method中必需的正寿命L_a或all_history_e。实际共享公用工程、清洁、网络/管理/支付/安防/质检及运输图均执行本分支。 | mode; direct_n_h; shared_n; d_h; all_driver | attributed_n | ghg-product |
| support_activity | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 逐实际源保留原单位provider_B_x/provider_D及actual_n；仅展开attributed_n/provider_D*provider_B_x一次。network_h_h=direct_n_h+shared_n*endpoint_seconds_h/all_endpoint_seconds（网络源实际小时）；payment_n_h=direct_n_h+shared_n*line_seconds_h/all_line_seconds（唯一原授权尝试）；admin_h_h对实际处理小时用相同行时间事件图。capture_n_h=direct_n_h+capture_n*FOV_m2_seconds_h/all_FOV_m2_seconds，使用包含空预留区的互斥冻结完整视场图。storage_GBh_h=(direct_byte_seconds_h+shared_byte_seconds*byte_seconds_h/all_byte_seconds)/(bytes_per_GB*3600)；GB的bytes_per_GB=10^9，不是GiB。每个存储数据包保留原采集图；存储不重分配采集。qa_n_h=sum(qa_job_owner_h over distinct submitted qa_job_ID)。一项原整包合同任务具有冻结且有证据的原用途单一责任方/池；qa_job_owner_h对该责任方为1，对其他已证明责任方为0，绝不由后期验收或S/F/T/O变化推断。中止/无有效结果任务仍按已提交任务统计；同一任务状态修改或重复qa_attempt_ID不增加任务数。每项任务qa_job_D=1 Item(s)，实际qa_job_V_x为所有尝试中唯一识别的已执行阶段资源向量之和，包括准备、预留/闲置、失败、取消处置、实际实验室运输及样品/载体去向。共享阶段资源用attributed_stage_n=qa_stage_direct_h+qa_stage_shared_n*qa_stage_reserved_seconds_h/all_qa_stage_reserved_seconds，执行direct_branch，使用全部任务受益方同单位实测预留处理秒完整分母，含未用/失败预留；然后仅展开attributed_stage_n/qa_stage_provider_D*qa_stage_provider_B_x一次。每个原任务绑定其自身实测阶段构成供应商向量qa_job_V_x/qa_job_D；相容原始量合计前保留独立任务/状态供应商记录。无有效结果或完成检验数为零不能删除实际阶段资源，也不得套用完整成功检验因子。独立订立的检验合同具有新qa_job_ID，但同一未开封原件实际再提交时仍保留实际qa_original_ID；仅实际新包使用新original_ID。所有重复尝试、真实发运/退回event_ID及样品处理保留原制造责任，不产生第二个F原件；sampled_exit_kg及actual_returned_kg对每次真实不同移动仅记录一次，状态修改不产生移动。仅共享源存在时按direct_branch计算完整正分母。网络排除另行记录的支付/管理/安防后台阶段。资本/本地电力排除仅针对已在building_support、shelf_support、counter_support、lighting_support、checkout_support、camera_support、admin_device_support或electricity_in中的精确原本店源/资产/阶段，须记录排除源ID及阶段。每个远端网络/银行/后台/采集/存储/实验室供应商自身必需的建筑、设备、能源、维护、运输及寿命终结仍由实际完整服务背景承担。不同供应商ID本身不能证明互斥。本地路由器/调制解调器/CPE生命周期仅归实际network_support端点连接合同，含真实完整对象/型号/物料清单、制造/安装、维护/更换、资产运输及终端处理；本地录像机/NVR/存储介质生命周期按相同完整对象要求仅归实际storage_support的GB*h合同。记录local_hardware_ID、hardware_owning_row、hardware_contract_ID及精确原hardware_stage；camera_support和checkout_support明确排除这些独立硬件对象，网络/存储排除已计量门店电力。完整服务向量须证明按capital_method分配硬件寿命、原始分母及全历史更正；源区间至SKU仅归属一次，已分至最终责任方的源量保留其实际已分配量。合同/物料清单/阶段覆盖缺失保持未验证，绝不设零或假定相机/收银包含它。采集单位为一帧实际已处理图像Item(s)：capture_n_unit=capture_provider_D_unit=Item(s)，capture_provider_D统计实际帧，不是任务或秒；使用实际采集provider_B_x/capture_provider_D向量，按实际不同frame_ID计数。直接frame_ID集合与原始共享源capture_n的frame_ID集合互斥，合并后与原源帧台账核对；capture_n为实测共享集合，不是直接细分后再计一次全源帧数。纯直接帧源不计算共享视场分母。qa_original_ID与cp_goods的original_ID为同一身份，不是新袋体份。存储仍为上述十进制GB*h实际保留；不得从帧数或存储收费推断供应商向量。这些服务排除商品制造，F原件制造独立在failed_pack中。 qa_stage_reserved_seconds仅用于真实因果同阶段人员/处理/设备资源，不能覆盖运输、处理或资本的物理方法。实验室运输按transport_activity每层同模式驱动量，样品完整/部分处理按treatment_activity，完整设备向量按capital_method仅一次寿命责任；完整工作向量复用这些实际已归属源，绝不再乘目标份额。已分配至精确阶段/任务/原责任池的源保留实际已分配量，只有有证据已纳入的层才跳过。 | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit | network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h | ghg-product |
| transport_activity | loaded_transport; empty_transport; idle_transport | 按持久源/路段/模式/池/版本记录映射源s -> 运单c -> 原事件e -> 原责任方h。固定capacity_basis=kg；仅有实际体积限制capacity_binding_evidence_ID时用m3，同一父分母不得混合kg与m3。三个层级保持同一source_mode。载货模式：d_s_c=payload_s_c*loaded_km_s_c；d_c_e=payload_c_e*loaded_km_c_e；d_e_h=payload_e_h*loaded_km_e_h，均采用每个子项实际载荷及实际路段距离。空驶模式：d_s_c=causal_reserved_capacity_s_c*empty_km_s_c；d_c_e=causal_reserved_capacity_c_e*empty_km_c_e；d_e_h=causal_reserved_capacity_e_h*empty_km_e_h；每个容量均为该次发车前在reservation_freeze_ID下冻结且与空驶有因果关系的预留量，包括失败/未用预留。有动力静止闲置模式：d_s_c=reserved_capacity_s_c*idle_h_s_c；d_c_e=reserved_capacity_c_e*idle_h_c_e；d_e_h=reserved_capacity_e_h*idle_h_e_h，采用实测闲置时长及该区间实际因果预留容量，包括失败/未用预留。空驶层不能复用载货载荷份额，任何闲置层均不能用距离0或只用时间。每个精确父项的all_d_s=sum_all_c(d_s_c)、all_d_c=sum_all_e(d_c_e)、all_d_e=sum_all_h(d_e_h)；alpha_s_c=d_s_c/all_d_s、beta_c_e=d_c_e/all_d_c、gamma_e_h=d_e_h/all_d_e，且o_c_h=sum_e(beta_c_e*gamma_e_h)。每个精确物理范围内核对all_d_c=d_s_c及all_d_e=d_c_e，缺口或重叠保持不完整，不得强行闭合。子记录构成父项实际同模式范围的完整互斥分区；共享分母须已知、有限、为正、同单位，不围绕未知子项重归一化。若完整zero_child_evidence_ID证明子项驱动量及已分配量均为零，该子项不发生交换，不计算其零分母后代比值；任何实际正活动或未知子项均保留，且除有证明的直接分配外保持不完整。有证明的纯直接层按direct_branch保留实际已分配活动，不计算零/不存在的共享比值。SOURCE模式从实际全源n_s开始：q_s_h=sum_c_e(n_s*alpha_s_c*beta_c_e*gamma_e_h)。CONSIGNMENT模式从精确源/路段/模式/运单实际已分配q_s_c开始，仅跳过有证明已纳入的alpha：q_s_h=sum_c_e(q_s_c*beta_c_e*gamma_e_h)。FINAL_OWNER模式仅保留精确源/路段/模式/事件/责任方/池/版本的实际已分配q_s_h。assigned_scope、included_layers及assigned_layer_proof_ID须证明每个跳层及实际已分配量；较宽源或运单量绝不能仅省略因子就变成目标量。每个未证明下游层仍须一次使用同模式比值。支持/逆向事件责任在活动发生时冻结；后续商品S/F/T/O仅选择原商品入场I_F，不改写已发生支持/逆向活动责任。原始实际活动n_s/q与供应商B_s/D_s独立；仅展开q_s_h*B_s/D_s一次。t*km供应商的loaded_tkm_h=q_s_h（仅原始活动为kg*km时用实际kg*km/1000）；vehicle*km供应商的empty_vkm_h=q_s_h；vehicle*h供应商的idle_vh_h=q_s_h。完整供应商须有绑定源的载货/空驶/闲置活动及原分母证据，已覆盖阶段不得重复外加。 用n_s_unit=D_s_unit记录实际供应商参考活动单位，并以B_s_exchange_units记录每项原向量交换单位；分配驱动量kg*km/m3*km/kg*h/m3*h不能替代这些原单位。 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | loaded_tkm_h; empty_vkm_h; idle_vh_h; 按模式逐层的alpha_s_c/beta_c_e/gamma_e_h | ghg-product |
| treatment_activity | intact_pack_waste; pasta_waste; film_waste; carton_waste | 发运D_g_target、独立称量处理前接收R_g及唯一已证完整处理的原始入量U_g独立保留。以portion_ID及completion_proof_ID识别每个原同状态处理前入量部分p：仅该精确部分随后已证完全处理时，U_p才为其独立实测入量净kg；绝不是处理后灰、发运D、全部接收R或重复退回/尝试/状态记录。未证明完成就不能分配完整处理，实际失败/未知活动仍保留，完成状态未知为不完整。完整源j每一层都用U来源kg：u_j_c=sum_p_in_j_c(U_p)；u_c_g=sum_p_in_c_g(U_p)；u_g_h=sum_p_in_g_h(U_p)。p_in_j_c、p_in_c_g及p_in_g_h集合仅将同一源j/阶段及精确父运单/载体/责任范围内这些已完成原入量部分划成互斥分区。U_j_all=sum_all_c(u_j_c)、U_c_all=sum_all_g(u_c_g)、U_g_all=sum_all_h(u_g_h)；alpha_j_c=u_j_c/U_j_all、beta_c_g=u_c_g/U_c_all、gamma_g_h=u_g_h/U_g_all。拒收、未完成或仅接收的部分绝不进入这些完整U分母，原载体层及责任层也不例外。原事件责任来源为报废/丢弃时冻结的完整portion_owner_map_ID，不是后期销售或任意新责任方；未知部分来源不能靠已知部分重归一化填补。拒收/搬运/部分阶段资源源j固定实际stage_ID及实际物理部分区间：k_j_c=sum_p_interval_in_j_c(stage_mean_portion_kg*stage_portion_residence_s)；k_c_g合计该运单/载体相同实际阶段kg*s记录；k_g_h合计该载体/原事件责任方相同实际阶段kg*s记录。stage_mean_portion_kg是实测stage_portion_residence_s内独立观测的实际部分时间加权平均质量，不是旧收货kg或由平衡倒推的质量。保留实际阶段/状态/时间观测及变化，区间质量/来源不能解析则保持不完整。K_j_all=sum_all_c(k_j_c)、K_c_all=sum_all_g(k_c_g)、K_g_all=sum_all_h(k_g_h)；alpha_j_c=k_j_c/K_j_all、beta_c_g=k_c_g/K_c_all、gamma_g_h=k_g_h/K_g_all。同一精确父范围内，完整模式核对U_c_all=u_j_c及U_g_all=u_c_g，部分模式核对K_c_all=k_j_c及K_g_all=k_c_g；缺口/重叠保持不完整，不能强制修正。任何部分/搬运层都不能改用仅接收kg或仅责任参考kg份额。完整与部分源池须由实测物理互斥阶段/资源记录组成，与原源总量核对，同一资源不得在两模式重复；未拆开的全部接收供应商向量不能改标签冒充仅完整U源。每个共享分母覆盖该父项所有实际子项，须已知、有限、为正且模式一致（完整为kg，部分为kg*s）；保留拒收/失败/未用因果记录，不能隐藏未解释源资源。有zero_child_evidence_ID证明的零子项，其完整/部分已分配量为零，对该缺席分配不计算后代比值；拒收/搬运/部分真实资源仍保留在各自实际源记录，未知绝不当零。纯直接层按direct_branch用实际已证明分配量，不求0/0，也不另留建模者可选驱动量。实际n_j及原单位供应商B_j/D_j与这些驱动量独立。SOURCE：q_j_h=sum_c_g(n_j*alpha_j_c*beta_c_g*gamma_g_h)。CONSIGNMENT从实际已分配q_j_c开始，仅跳已证明alpha，保留beta/gamma。CARRIER从实际已分配q_j_g开始，仅跳已证明alpha/beta，保留gamma。FINAL_OWNER仅保留精确源/阶段/模式/部分/事件/责任方/池/版本的实际已分配q_j_h。assigned_scope、included_layers及assigned_layer_proof_ID须证明每个已纳入层及实际已分配量；未证明下游层仅应用一次，全源量不能替代已分配量。实际归属原分子q_j_h*B_j/D_j仅展开一次。废物输出供应商把这些互斥完整/部分向量恢复为原始合计，仅相同身份/属性/单位相加，再除原发运D_g_target一次；输出D_g_target/Q展开为处理分子/Q。迟到处理更正用原历史发运分母及原责任方/池/版本，当期发运0不是新分母。不得对D或R统一套完整处理因子、由二者推断U，或在此废物输出旁再加重复产品处理输入。 用n_j_unit=D_j_unit记录该实际源资源/服务的参考单位，以B_j_exchange_units记录每项原向量交换的属性/单位；完整kg与部分kg*s仅为分配驱动量，不能替代原源或向量单位。 | treatment_source_mode; source_ID; treatment_stage; stage_ID; consignment_ID; carrier_ID; portion_ID; interval_ID; event_ID; owner_ID; pool_ID; version; completion_proof_ID; portion_owner_map_ID; U_p; u_j_c; U_j_all; u_c_g; U_c_all; u_g_h; U_g_all; stage_mean_portion_kg; stage_portion_residence_s; stage_portion_state; k_j_c; K_j_all; k_c_g; K_c_all; k_g_h; K_g_all; n_j; B_j; D_j; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_extent; D_g_target; R_g; U_g; Q; zero_child_evidence_ID; intake_event_ID; completion_event_ID; n_j_unit; D_j_unit; B_j_exchange_units | q_j_h; q_j_h*B_j/D_j; 完整U来源kg或部分阶段kg*s逐层归属处理向量 | ghg-product |
| source_balance | intact_pack_waste; pasta_waste; film_waste; carton_waste | 对每种实际source_component分别：source_predicted_close=source_opening_kg+source_received_kg+source_returned_kg+source_internal_in_kg-source_handover_kg-source_supplier_return_kg-source_internal_out_kg-source_dispatched_kg-source_sample_kg-source_missing_kg+source_state_change_kg；source_residual=source_observed_close_kg-source_predicted_close，正为未解释超额，负为短缺。开包/隔离/报废是内部状态替换，不再作为退出；同内部事件ID在汇总抵销。source_state_change_kg=endpoint_end_kg-endpoint_start_kg仅限同一保留部分且event_free_proof_ID有效；独立总体截点称重用于QA，不能把余差加回观测侧。m0_source_kg由cp_source直接同原件记录；源量未知保留未验证，不能用原包标签。完整原件背景S/F/T/O与此源物理平衡独立；cp_source及cp_waste复用同源记录，绝不重复测量/归一化。 | original_ID; portion_ID; source_component; source_event_ID; m0_source_kg; source_opening_kg; source_received_kg; source_returned_kg; source_internal_in_kg; source_handover_kg; source_supplier_return_kg; source_internal_out_kg; source_dispatched_kg; source_sample_kg; source_missing_kg; source_state_change_kg; source_observed_close_kg; endpoint_start_kg; endpoint_end_kg; endpoint_start_time; endpoint_end_time; event_free_proof_ID; prefill_record_ID; net_fill_kg; packaging_component_kg; state; recipient; owner_ID; pool_ID; version; Q | 原源物理余差与独立责任台账 |  |
| device_activity | balance_support; logger_support; tray_support | 执行device_method的固定物理设备区间分配；f_a_h=e_a_h/L_a，报废时f_a_h=e_actual_a_h/all_history_e；按capital_activity仅展开f_a_h*V_a_x/Q一次，且所有历史按capital_method替换，不再复用一般区域面积作为设备寿命单位。 | device_ID; channel_ID; device_interval_ID; physical_device_h; direct_device_h_h; shared_device_h; served_union_m2_seconds_h; all_served_union_m2_seconds; reserved_device_h_h; all_reserved_device_h; actual_model_BOM; reserved_interval_h; e_a_h; L_a; all_history_e; scope; source_ID; stage_ID; pool_ID; version; Q; f_a_h; e_actual_a_h; V_a_x | 实际设备h责任及f_a_h*V_a_x/Q | ghg-product |
### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_gate | all inventory rows | 绑定前每行须有精确实际身份/类型/状态/属性/单位及官方原件直读UUID证据，不推断UUID。未绑定候选行须完成相应数量及供应商边界。 | 逐行原件及回执；实际供应商向量 |
| coverage_gate | all inventory rows | 已知缺席须有全期直接/共享/房东证据；未知为不完整。实物总移动、最终有效验收及S/F/T/O责任独立。所有协议flow_role行必须属于其过程，复用台账ID且不重复归一化。 | 签署完整台账；协议审计；修订历史 |
| carton_stock | carton_waste | 追踪原始carton_ID及收货门独立原纸箱净kg，排除捆带/薄膜/原包并保留实际含水状态；干燥仅指常温干燥储存，不作烘干校正。carton_predicted_close=carton_opening+carton_received+carton_returned+carton_internal_in-carton_customer_handover-carton_supplier_return-carton_internal_out-carton_dispatch-carton_sample-carton_confirmed_missing+carton_state_change；carton_residual=carton_observed_close-carton_predicted_close，正为超额/负为短缺。拆平纸箱或报废仅是商品至待运状态内部变化，不是另一次退出。状态变化须用同一保留具名部分无事件配对重量独立测得，不能由平衡倒推。制造保持仅在经核实原始W_i向量中一次；纸箱当前湿kg不是新制造输入。 | 校准源收货及全部转移路径；匹配纸箱/运单ID；独立端点重量 |
| support_gate | all inventory rows | 资本、运行、信息技术/安防/支付/管理、清洁、日常质检、运输及实际废物源行满足complete_method前不得宣称完整RETAIL；独立审核前科学审核保持待定。 | 具名原子支持记录；向量阶段去重；审核记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_identity | all inventory rows | 执行scope和route；本方法仅group237原包干意大利面，不把湿量当干物质或把食品破碎等同报废；无安全认证声明。 | un-cpc-62229; dececco-spaghetti12 |
| validate_ledgers | all inventory rows | 核对独立原件数量及待运废物质量，分别调查有符号余差及已确认遗失，汇总时抵销匹配内部转移ID，保留零产出池。要求接收门R及唯一已处理U，不能用发运D替代。 |  |
| validate_complete | all inventory rows | 要求精确兼容原始源合计后除Q一次；所有阶段责任、供应商分母、资产历史替换、不重复分配及双语行/规则/协议/输入一致。缺失模块/身份/未知观测均明确保持不完整，不得默认通过。 | ghg-product |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | unit_process |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 完成固定补全及身份后用于匹配的较窄整包柜台RETAIL；GOODS须独立命名 |
| excluded_use | 整个叶类食品零售；其他食品；冷链路线；单独商品制造；以未验证记录宣称完整 |
| required_metadata | SKU/地区/批次/物料清单；门；Q/池/版本；全部源/供应商/分母；S/F/T/O；路线证据 |
| required_quality_disclosure | 未绑定身份；未验证具名支持记录；未解决观测余差；科学审核待定 |
| update_trigger | SKU/配方/原袋/供应商/边界/寿命变化；迟到退回或验收；源更正 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62229 | official_guidance | UNSD CPC Version3.0 62229, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62229 | 组237面食分类，仅为较窄关系，不涵盖整个leaf。 |
| dececco-spaghetti12 | standard | De Cecco, Spaghetti n°12, 500g, SKU QSXE012, https://shop.dececco.com/en-ie/product/spaghetti-n-12-pasta-shop-de-cecco; retrieved2026-11-02 | 实际制造商配置、硬粒小麦粗粒面身份及避热避光防潮说明；不是实际门店、批次、物料清单、数量或LCI证明，营养不是配方。 |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, Chapter9, PDF page65 printed63, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅一般细分及物理关系分配原则；具体方法由本PCR协议固定，不宣称完全符合标准。 |
