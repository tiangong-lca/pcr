---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-cleaning-materials
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 围护矿物磨料粉状清洁剂原摇粉罐人工现金专门店零售

## 1. 范围与适用性

本候选方法覆盖声明完整配方和容器材料、采用原装刚性摇粉罐的配制家用矿物磨料粉状清洁剂，仅围护人工现金专门店零售，适用受支持的b_admission及class_scope规则。品牌/地区/配方版本、实际完整组成/比例/矿物等级、装量、摇罐/封合/内衬/BOM及放行定义g，不设BonAmi/14oz/美国门槛。本类不是肥皂、纯碳酸钙或消毒剂。任何厂家的原封合均不假定气密/密封，逐实际配置适用c_containment全历史屏障/见证/来源资格，未知不完整。散出/游离粉末/空气/排水路线须先有状态特定方法/卡。保留手写/无本地IT/计量照明/无服务设备及完整外部支持，场外牺牲资格不是合格产出。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-cleaning-materials |
| classification_refs | CPC3.0:62276; narrower |
| covered_products | 声明完整配方和容器材料、采用原装刚性摇粉罐的配制家用矿物磨料粉状清洁剂，仅围护人工现金专门店零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 非矿物磨料产品、肥皂/液体/消毒剂；散出游离/空气/排水；线上邮购/批发/补充/开盖配量试混演示使用、有效验收后回收及所排本地IT/设备系统 |
| representative_product | Bon Ami Powder Cleanser14oz，实际出厂纸/铝原摇粉罐；须准确当前批次/版本/封合；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 零售商从供应方实际接收→主运输箱开启→未开原物保管→实体专门店选购→人工现金交付→最终有效验收及历史更正 |
| market_state | 全新完整未开启出厂原物；不假定封合气密，不推断组成比例、实测质量或连续条件符合 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 指定完整原清洁剂摇粉罐实体专门店选购/柜台交付 |
| 数量要求 | 一个最终有效完整原物服务，Q按c_q |
| 性能要求 | 实际核实批次/配置、原封合/围护及独立最终有效顾客验收；不声称清洁性能 |
| 使用寿命或周期 | 实际声明收货批群及资源覆盖日期，含闲置/失败/退回及全部历史更正 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一罐经有效验收、未开启矿物磨料粉状清洁剂原厂摇粉罐的实体专门店零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际厂家/场址/地区/批次/配方及标称和实测装量配置g; 完整原物与主运输箱BOM分别保留; 实际c_containment资格/见证/保管证据，不推定气密; 实体专门店人工现金渠道; 零售商接收及最终有效验收关口; 同质池/批群日期及原Q/版本; 独立S/F/T/O及实物保管/子件台账; 全过程排除设备/ICT及粉料路线证据; 实际原生合同/阶段量/分母; 固定全部责任资产/服务/运输图及历史; 实际载体/接收方/完成/退回证据; 未验证身份/数量/不确定性披露; configuration_ID; 实际矿物磨料清洁剂配方与危险性、完整刚性摇粉罐材料/封合/内衬、声明及实测装量、合格围护; configuration_source_ID; configuration_BOM_revision |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 | Item(s) | 按c_q计一个完整最终有效服务，不以标称装量或一件到货推定成功产出。 |
| m_scalar | all inventory rows |  |  | 每卡保持自身单一实物属性/单位。计数仅实际整物/请求/卫生事件；person*h、m2、t*km、km、h、MJ及实物kg不能以Item(s)替代。c_native分别保留活动与向量/原生D。 |
| m_state | failed_original; writing_sheet; shipping_carton; paper_waste; paper_returned; board_waste; board_returned; contained_original_waste; contained_original_returned |  |  | 原整物来源计数及实测原关口kg换算须对应实际完整原物/BOM；当前同状态实物载体毛/皮重kg另行独立。不含干物质、密度、湿度或组成推断换算。定量换算须同原物原关口实测及不确定性，不用标签/默认因子。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际零售商接收已识别成品原摇粉罐及另识别供给/来源库存，保留S/F/T/O历史 |
| starting_condition_role | retail_service_gate |
| product_classification_scope | 仅明确适用的3533清洁制剂零售较窄子集；分类标题不扩大范围 |
| recursive_input_rule | 同类商品保留原ID保管QA，仅明确选取F Product输入恢复原W/I。具名Waste移动附属流不自动再次表征。 |
| upstream_dataset_requirement | 每实际对象/服务/阶段须按c_native有匹配完整范围、原生量/B/D及已用层证据 |
| disclosure | 披露实际路线、现场/期间、全部缺席/未知来源、原责任、完整合同、来源身份/原生单位及未验证缺口；RETAIL和GOODS分开 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_parameters | all inventory rows | 本类别接纳分别有证据的配置：实际矿物磨料清洁剂配方与危险性、完整刚性摇粉罐材料/封合/内衬、声明及实测装量、合格围护。品牌、目录型号、品种名、具体尺寸及包装件数为溯源参数，不是排他准入门槛。保留已声明产品类别、零售渠道、养护/操作、设施及围护路线约束。采集前固定configuration_ID=g及实际完整BOM、原来源/分母与验收规格；配置变化须分别具备身份、来源和数量记录。一项参考服务仍为一个最终有效完整原件交接，内部部件、药片、纸张或枕套不增加服务Q。每个具体产品/废物流行绑定一个实际g、实物状态、流身份及属性/单位；不得把多配置混合物绑定到一个案例UUID，也不得沿用案例质量、组成、来源向量、性能或排放系数。新增实际材料、载体或资源路线须先具备自身原子行及固定方法才可完整，未知不作零。按原件及g分别核对库存、失败、退回与S/F/T/O。同质g按实际归属原始分子及独立对账Q_g计算；披露构成的同类混合汇总只在来源归属后合并相容交换身份/属性/单位的原始量，再除以全部最终有效服务数一次，保留各g及构成，不据此认定产品性能等同。Q_g=0不能生成单位结果，其实际归属失败/闲置负担须保留于原责任池及适用混合总量，不能丢弃。分类关系保持narrower；本候选范围修订不代表mapping已接受、独立科学批准或流身份已解决。 |  |
| b_admission | all inventory rows | 准入实际同质g的声明实际完整配方的家用矿物磨料粉状清洁制剂，采用实际原装完整刚性摇粉罐及封合/标签/内衬/其余组分须当前配方/批次/BOM。品牌/地区/装量可变，不设BonAmi14oz门槛。须供应原完整配方/来源及实测装量，不用案例比例，不等同纯矿物/肥皂/消毒剂。参考为零售接收、原物保管、人工现金交付至最终有效服务，不是制造或清洁性能。不由封合推气密，实际配置须c_containment全期屏障/见证资格，目视/试验未检出不等于零。被围护破损/退回原物须匹配实际状态/接收方及完整二次围护，不自动F/弃物。保留全部原本地路线排除：手写无加袋、无零售POS/刷卡/网络/计算机/打印/摄像/云、仅计量照明、无热冷/购热/制冷剂/燃烧。外部银行/清洁/卫生/资格/管理原生资源仍完整纳入，场外牺牲资格属支持非产出，散出/游离/空气/排水事故须评审方法后才完整。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc-62276; bonami-product; bonami-faq |
| class_scope | all inventory rows | 可复用类别：声明完整配方和容器材料、采用原装刚性摇粉罐的配制家用矿物磨料粉状清洁剂，仅围护人工现金专门店零售。品牌/地区/配方版本、实际完整组成/比例/矿物等级、装量、摇罐/封合/内衬/BOM及放行定义g，不设BonAmi/14oz/美国门槛。本类不是肥皂、纯碳酸钙或消毒剂。任何厂家的原封合均不假定气密/密封，逐实际配置适用c_containment全历史屏障/见证/来源资格，未知不完整。散出/游离粉末/空气/排水路线须先有状态特定方法/卡。保留手写/无本地IT/计量照明/无服务设备及完整外部支持，场外牺牲资格不是合格产出。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62276; bonami-product; bonami-faq; ghg-product-2011 |
| b_coverage | all inventory rows | 全过程证据须覆盖实际自有/房东/共享/租用/临时/备用服务区域和来源及开店/闭店/闲置/维护期间。核实排除设备/ICT/过程缺席、全部实际原封合/包装批次、粉料围护及实际商业验收条件，按c_containment固定资格/事件覆盖/未知规则执行；网页不能证明门店/渠道/现场。厂家凉爽干燥文字不提供数值限值或连续符合证据；本方法不从偶尔观测推连续温湿度符合。实际定量连续标准必须先有合适独立审查证据/扩展才能完整。例行目视/记录状态检查属于人员工作，含纸/时钟资源，不是化学分析。实际散粉释放或围护/路径完整覆盖未知均为本路线以外且不完整，不作零或从库存残差推排放。 | bonami-faq |
| b_once | all inventory rows | 增量RETAIL纳实际自有工作、支持、供给责任、F制造/入场、实际收货后/逆向/失败操作及残余阶段。成功S商品W/I仅从RETAIL排除并另保留供GOODS。具名Waste保管附属流为不再表征的实物记录，其真实管理请求恢复已执行阶段一次；不得泛排其他Product输入。完整供应范围保留实际远端资本/公用/运输，仅以准确内含本地阶段证据排除重复。个人通勤/膳食及事前独立增量LCA研究专用仪器不属零售边界；真实例行/混合零售用途自实际目的/时间起进匹配来源，不重启制造或事后改标签。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 接收、原物保管及人工现金交付 | required | 实际适用路线；纳每实际存在来源，条件缺席仅凭完整证据略去 | 前景零售服务清单 | 每参考流 |
| assets | 完整例行实物资产 | required | 实际适用路线；纳每实际存在来源，条件缺席仅凭完整证据略去 | 前景零售服务清单 | 每参考流 |
| support | 不同实际支持合同 | required | 实际适用路线；纳每实际存在来源，条件缺席仅凭完整证据略去 | 前景零售服务清单 | 每参考流 |
| freight | 互斥实际运输模式 | required | 实际适用路线；纳每实际存在来源，条件缺席仅凭完整证据略去 | 前景零售服务清单 | 每参考流 |
| residual | 实际残余实物移动及请求管理 | required | 实际适用路线；纳每实际存在来源，条件缺席仅凭完整证据略去 | 前景零售服务清单 | 每参考流 |

### 过程：接收、原物保管及人工现金交付 (`retail`)

#### 输入

##### 产品流

###### 供应方发货关口完整配制矿物磨料粉状清洁剂摇粉罐原物 (`failed_original`)

完整成品配方加实际完整摇粉罐BOM，不由成分百分比推断部件向量。c_goods及c_native仅选实际F原物，W仅为发货；供应来源若含入场，须先实际分离并守恒，再按c_goods/c_freight将I路由一次。

- 选定流： 供应方发货关口完整配制矿物磨料粉状清洁剂摇粉罐原物
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： N_F/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_retail`
- 来源： bonami-product; bonami-faq

###### 实际现场零售人员工作 (`retail_staff`)

实际接收/封合检查、理货、现金柜台及本地纸面行政采用唯一实测人员时间线。c_staff固定工作/原生参考并排除重复卫生/个人范围。

- 选定流： 实际现场零售人员工作
- 流属性/单位： 人员时间 / person*h
- 数量规则： H_staff_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_retail`
- 来源：

###### 零售照明用交流电 (`lighting_electricity`)

实际入场照明能量及来源期间内含证明；c_electricity保留闲置/闭店且不跨表复位相减。本卡不藏入通用HVAC或IT范围。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则： E_h_MJ/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_retail`
- 来源：

###### 完整无涂层书写纸张 (`writing_sheet`)

用于手写收据/库存/状态记录的同一实际完整纸张配置；按c_supplies以整件当量计首次使用及互斥使用前损失。不假定纸卷/卷芯/打印机。

- 选定流： 完整无涂层书写纸张
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： n_writing_sheet_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_retail`
- 来源：

###### 完整瓦楞主运输箱 (`shipping_carton`)

实际供应的完整箱体、封合、标签/胶BOM，不是原零售摇粉罐包装。c_supplies固定首次开启/原目的来源责任，不重复W已含阶段。

- 选定流： 完整瓦楞主运输箱
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： n_shipping_carton_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_retail`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 一罐经有效验收、未开启矿物磨料粉状清洁剂原厂摇粉罐的实体专门店零售服务 (`retail_service`)

按c_q计一个最终有效完整未开启原厂摇粉罐交付服务，不声称清洁剂量或家居清洁结果。

- 选定流： 一罐经有效验收、未开启矿物磨料粉状清洁剂原厂摇粉罐的实体专门店零售服务
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： 1 Item(s)
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_retail`
- 来源：

##### 废物流

##### 基本流

### 过程：完整例行实物资产 (`assets`)

#### 输入

##### 产品流

###### 完整零售建筑结构 (`building`)

实际完整结构及固定构造，排除另列灯/架/柜台及卫生设施区域/阶段。实际净地面m2*h，不将全建筑购置归短期。 对实际核实实例集合采用c_asset及c_drivers。数量为原完整对象当量，不是混合维护材料kg。

- 选定流： 完整零售建筑结构
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： A_building_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_assets`
- 来源：

###### 完整储存展示货架 (`rack`)

实际完整货架/BOM；c_drivers计所有实际层水平支承面，不作纯钢或立面面积。 对实际核实实例集合采用c_asset及c_drivers。数量为原完整对象当量，不是混合维护材料kg。

- 选定流： 完整储存展示货架
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： A_rack_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_assets`
- 来源：

###### 完整人工现金柜台 (`counter`)

实际完整柜台，BOM证实内含时含实际现金存放构件；计实测可用工作面m2*h，不假定POS或支付终端。 对实际核实实例集合采用c_asset及c_drivers。数量为原完整对象当量，不是混合维护材料kg。

- 选定流： 完整人工现金柜台
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： A_counter_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_assets`
- 来源：

###### 完整零售LED灯具 (`luminaire`)

实际完整光源、驱动及灯具BOM；唯一实物设备h，以服务地面并集驱动；运行电力不在该资本来源。 对实际核实实例集合采用c_asset及c_drivers。数量为原完整对象当量，不是混合维护材料kg。

- 选定流： 完整零售LED灯具
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： A_luminaire_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_assets`
- 来源：

###### 完整手写笔 (`pen`)

实际完整笔/笔体/墨BOM及实测书写时隙/闲置预约；更换/终端事件归其唯一全部历史来源。 对实际核实实例集合采用c_asset及c_drivers。数量为原完整对象当量，不是混合维护材料kg。

- 选定流： 完整手写笔
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： A_pen_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_assets`
- 来源：

###### 完整机械平台秤 (`balance`)

实际经校准机械称量仪及自身内含平台；另列可移皮重容器排除在该BOM外。仅一条实物时钟，不按同时载荷重复。 对实际核实实例集合采用c_asset及c_drivers。数量为原完整对象当量，不是混合维护材料kg。

- 选定流： 完整机械平台秤
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： A_balance_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_assets`
- 来源：

###### 完整可移称量容器 (`tare_bin`)

实际完整容器/本体/封合BOM，仅作为不随运外部皮重扣除；扣皮重不能消除其生命周期。占用及闲置实物时间模式互斥。 对实际核实实例集合采用c_asset及c_drivers。数量为原完整对象当量，不是混合维护材料kg。

- 选定流： 完整可移称量容器
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： A_tare_bin_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_assets`
- 来源：

###### 完整手动卷尺 (`tape`)

用于地面/架/柜台勘测的实际完整长度工具；c_drivers计实际预留测量任务设备h，不用名义几何。 对实际核实实例集合采用c_asset及c_drivers。数量为原完整对象当量，不是混合维护材料kg。

- 选定流： 完整手动卷尺
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： A_tape_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_assets`
- 来源：

###### 完整机械挂钟 (`clock`)

用于例行任务/事件时间戳的实际完整机械挂钟，保留可追溯修正及不确定性；按服务地面并集分一个设备h，不按每观测事件重复。 对实际核实实例集合采用c_asset及c_drivers。数量为原完整对象当量，不是混合维护材料kg。

- 选定流： 完整机械挂钟
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： A_clock_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_assets`
- 来源：

###### 完整手动安全开箱刀 (`cutter`)

仅开主运输箱的实际完整刀具及实存内含刀片范围，不开启零售摇粉罐。按c_asset保留整物原历史及实际更换阶段。 对实际核实实例集合采用c_asset及c_drivers。数量为原完整对象当量，不是混合维护材料kg。

- 选定流： 完整手动安全开箱刀
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： A_cutter_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_assets`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：不同实际支持合同 (`support`)

#### 输入

##### 产品流

###### 完整已预约地面清洁服务 (`floor_cleaning`)

按c_clean/c_jobs以原预留地面m2为参考的实际完整来源，保留实际失败/未用资源及阶段排除；不将商品粉料作为店内清洁投入。

- 选定流： 完整已预约地面清洁服务
- 流属性/单位： 面积 / m2
- 数量规则： C_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_support`
- 来源：

###### 原始零售现金存缴请求服务 (`cash_deposit`)

真实原存缴请求，按c_jobs保留实际完整收据行目的/合同/原生D及全部实际阶段；不将授权尝试、金额或未定义h当请求数。

- 选定流： 原始零售现金存缴请求服务
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： J_cash_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_support`
- 来源：

###### 完整卫生设施使用事件服务 (`sanitary_access`)

真实进入至离开事件；c_sanitary固定员工班次/顾客访问原用途窗口及完整设施边界，实际消耗及资本只计一次。

- 选定流： 完整卫生设施使用事件服务
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： J_sanitary_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_support`
- 来源：

###### 原被围护粉状清洁剂及包装管理请求 (`contained_management`)

一个真实单载体类请求，针对经核实完整围护的拒收/损坏原粉料/摇粉罐及实际二次围护。按c_jobs/c_treatment核实接收方/材料/状态/原生范围及失败/部分资源，不推断散粉释放或处理成功。

- 选定流： 原被围护粉状清洁剂及包装管理请求
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： J_contained_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_support`
- 来源：

###### 原始粉料围护资格及保证请求 (`containment_qualification`)

一个资源前真实原请求，对应完整实际配置/被覆盖原物目的。c_containment固定独立保留/见证资格及全期间事件覆盖；c_jobs保留全部失败/消耗资源和原生D。试验仪、见证资源及真实样品/残余去向必须进入有证实际阶段范围，不能从证书推断。

- 选定流： 原始粉料围护资格及保证请求
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： J_qualification_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_support`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：互斥实际运输模式 (`freight`)

#### 输入

##### 产品流

###### 实际质量约束载货道路运输 (`freight_loaded`)

c_freight按模式/来源/原目的路由后的实际t*km标量，F原入场与W分开，不重复已含资产/作业/供给品运输。

- 选定流： 实际质量约束载货道路运输
- 流属性/单位： 运输活动 / t*km
- 数量规则： T_loaded_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_freight`
- 来源：

###### 实际道路车辆空驶 (`freight_empty`)

按c_freight用自身事前因果预留质量×距离份额计非零实际空驶车辆km，不是零载货t*km或载货载荷比例。

- 选定流： 实际道路车辆空驶
- 流属性/单位： 车辆距离 / km
- 数量规则： T_empty_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_freight`
- 来源：

###### 实际有动力驻车车辆闲置 (`freight_idle`)

按c_freight独立计实际驻车车辆h及自身容量×时间图，距离为零不抹去实际来源。

- 选定流： 实际有动力驻车车辆闲置
- 流属性/单位： 时间 / h
- 数量规则： T_idle_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_freight`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：实际残余实物移动及请求管理 (`residual`)

#### 输入

##### 产品流

###### 原无涂层书写纸管理请求 (`paper_management`)

c_jobs/c_treatment下实际原单载体类请求及完整核实范围，含失败/实际消耗资源；不是将kg藏入Item(s)，不自动假定完整处理。

- 选定流： 原无涂层书写纸管理请求
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： J_paper_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_residual`
- 来源：

###### 原瓦楞运输箱管理请求 (`board_management`)

c_jobs/c_treatment下实际原单载体类请求及完整核实范围，含失败/实际消耗资源；不是将kg藏入Item(s)，不自动假定完整处理。

- 选定流： 原瓦楞运输箱管理请求
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： J_board_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_residual`
- 来源：

##### 废物流

###### 接收方认可的实际无涂层书写纸丢弃载体的实物退回 (`paper_returned`)

c_waste下独立称量实际退回同状态原份额，保留新真实退回事件及原责任谱系，不新增制造或从总外运重复扣除。

- 选定流： 接收方认可的实际无涂层书写纸丢弃载体的实物退回
- 流属性/单位： 质量 / kg
- 数量规则： R_paper_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_residual`
- 来源：

###### 接收方认可的实际瓦楞运输箱丢弃载体的实物退回 (`board_returned`)

c_waste下独立称量实际退回同状态原份额，保留新真实退回事件及原责任谱系，不新增制造或从总外运重复扣除。

- 选定流： 接收方认可的实际瓦楞运输箱丢弃载体的实物退回
- 流属性/单位： 质量 / kg
- 数量规则： R_board_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_residual`
- 来源：

###### 接收方认可的被围护粉状清洁剂及原包装丢弃载体的实物退回 (`contained_original_returned`)

c_waste下独立称量实际退回同状态原份额，保留新真实退回事件及原责任谱系，不新增制造或从总外运重复扣除。

- 选定流： 接收方认可的被围护粉状清洁剂及原包装丢弃载体的实物退回
- 流属性/单位： 质量 / kg
- 数量规则： R_contained_original_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_residual`
- 来源：

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 接收方认可的实际无涂层书写纸丢弃载体 (`paper_waste`)

c_waste下当前完整实物外运kg，保留每实存组分/状态及签字接收。仅保管附属流，实际管理阶段进入匹配原请求，不自动重复处理。

- 选定流： 接收方认可的实际无涂层书写纸丢弃载体
- 流属性/单位： 质量 / kg
- 数量规则： M_paper_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_residual`
- 来源：

###### 接收方认可的实际瓦楞运输箱丢弃载体 (`board_waste`)

c_waste下当前完整实物外运kg，保留每实存组分/状态及签字接收。仅保管附属流，实际管理阶段进入匹配原请求，不自动重复处理。

- 选定流： 接收方认可的实际瓦楞运输箱丢弃载体
- 流属性/单位： 质量 / kg
- 数量规则： M_board_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_residual`
- 来源：

###### 接收方认可的被围护粉状清洁剂及原包装丢弃载体 (`contained_original_waste`)

c_waste下当前完整实物外运kg，保留每实存组分/状态及签字接收。仅保管附属流，实际管理阶段进入匹配原请求，不自动重复处理。

- 选定流： 接收方认可的被围护粉状清洁剂及原包装丢弃载体
- 流属性/单位： 质量 / kg
- 数量规则： M_contained_original_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_residual`
- 来源：

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_fixed | all inventory rows | 优先实际直接细分，再按c_supplies/c_staff/c_drivers/c_jobs/c_clean/c_sanitary/c_freight/c_waste/c_treatment的具体固定因果驱动。活动标量、来源阶段恢复及最终/Q分别保留。不得以价格/毛利、通用销量或后续建模任选驱动替代。未知不是零，只略去实证缺席的条件过程/比例；凡计算的原生D、寿命L/E及最终Q仍须为正。 | ghg-product-2011 |
| a_source_conservation | all inventory rows | 逐来源保留实际范围/原生D、准确责任/已用层及互斥完整全部责任图，与独立原总量对账。先恢复实际阶段向量，再各一次来源/使用/寿命/作业分配。仅汇总相同交换身份/状态/属性/单位/介质且事件/阶段互斥的原始分子。已归一外部分子须先按原证实分母/责任/版本恢复再合并，兼容总量只除共同最终Q一次。不自动给副产品/回收信用；真实新增副产品或不兼容状态须有经审查具体卡及方法。 | ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_class_configuration | retail | all inventory rows | 供应方身份、原配置及收货证据 | configuration_ID; configuration_source_ID; configuration_BOM_revision; actual_label; original_ID; configuration_parameters; actual_component_count; measured_mass_state; source_native_D; source_stage_ID; original_owner; pool_ID; Q_version | 准入前逐配置记录实际标签、完整供应方BOM及来源范围，核实原件收货、部件数量和包装状态。采集scope_parameters及参考限定信息要求的每项参数，核实而非复制目录案例。 | 实际声明尺寸/件数；适用时独立实测同状态kg；保留各来源原单位 | 每次原件收货及配置/来源/BOM修订 | 完整原批群，含失败/退回/持有原件及更正 | 实际准入专门店路线及其来源供应方 | 按configuration_ID及原来源分层，每原件只对账一次，保留失败/零产出层。不以标称替代实际质量，不跨不相容来源身份平均。 | 匹配批次/标签/BOM、独立测量、来源边界、原件ID及明确未解决缺口 |
| cp_retail | retail | failed_original; retail_staff; lighting_electricity; writing_sheet; shipping_carton; retail_service | 原实测实物/来源/事件台账 | source_id; event_id; stage_id; object_id; source_extent; source_value_mode; native_unit; provider_B; provider_D; actual_assigned_quantity; attribution_level; applied_layers; final_owner; original_pool_version; source_scope; source_period_start; source_period_end; native_reference_proof; source_BOM; origin_whole_gross_kg; origin_external_tare_kg; origin_gate_time; origin_measurement_calibration; original_id; final_valid_acceptance; complete_original_configuration; face_to_face_cash; pool_h; cohort_start; cohort_end; child_id; child_state; child_custody; presence_before; presence_after; transition_cause; parent_open; parent_close_observed; event_time; responsibility; responsibility_evidence; recipient; original_W_source; original_I_source; incoming_source_scope; supplied_vector_id; dispatch_stage_ids; inbound_stage_ids; separated_dispatch_vector; separated_inbound_vector; inbound_actual_native_activity; separation_conservation_evidence; origin_piece_id; supply_class; piece_current_state; piece_custody; piece_current_location; supply_source_id; piece_opening_presence; piece_closing_presence; piece_transfer_event_id; piece_return_event_id; received_piece_count; first_use_event; pre_use_loss_event; direct_purpose_proof; writing_reserved_area_m2; carton_original_item_kg; all_owner_driver; preloss_reserved_storage_m2_h; all_owner_preloss_storage_m2_h; staff_id; task_id; start_seconds; end_seconds; staff_prior_reserved_seconds_h; all_owner_staff_reserved_seconds; clock_calibration; roster; meter_id; meter_segment_id; segment_start; segment_end; raw_open_kWh; raw_close_kWh; open_correction_kWh; close_correction_kWh; boundary_event_id; before_meter_id; after_meter_id; before_last_read_kWh; after_first_read_kWh; before_last_time; after_first_time; before_last_correction_kWh; after_first_correction_kWh; meter_calibration; meter_scope; included_submeter_stage; served_floor_m2_s_h; all_owner_floor_m2_s; qualification_config_id; powder_lot_state; primary_boundary_BOM; boundary_path_id; secondary_boundary_id; transfer_interface_id; operating_envelope; envelope_units_uncertainty; qualification_challenge_id; challenge_regime; challenge_start_time; challenge_end_time; original_initial_gross_kg; original_initial_tare_kg; original_final_gross_kg; original_final_tare_kg; collector_id; collector_initial_gross_kg; collector_initial_tare_kg; collector_final_gross_kg; collector_final_tare_kg; collector_recovery_evidence; challenge_condition_force_history; challenge_tail_coverage; controlled_breach_reclosure_id; witness_id; witness_irreversibility_evidence; witness_response_memory; heldout_repetition_id; qualification_verifier; qualification_decision; qualification_valid_start; qualification_valid_end; qualification_original_record_id; source_record_id; custody_interval_id; custody_start_time; custody_end_time; custodian_id; access_event_id; handling_event_id; witness_before; witness_after; actual_envelope_evidence; overlap_boundary_evidence; coverage_gap; eligibility_disposition; original_request_id; qualification_reserved_original_id; original_specimen_id; specimen_owner; local_source_stage_overlap; branch_address; specialized_assortment; actual_lot; actual_region; actual_formula; closure_state; original_pack_BOM; containment_path_evidence; commercial_acceptance_criterion; condition_observation_time; condition_observation; full_period_absence_survey; weighing_calibration | 实际零售商接收、每保管/状态/验收事件及独立期初/期末盘点时检查真实批次/地区/包装/封合及围护路径证据；顾客/接收决定独立于移动保留。用校准时钟记人工人员/任务/状态，实际纸/箱原ID、首次使用/使用前损失及事前责任图。读每实际同表段及复位/换表端点，测实际服务地面几何。调查全部服务区域/期间排除设备/ICT；围护/缺席证据缺失则不完整。按c_q/c_stock/c_goods/c_supplies/c_staff/c_electricity采分类型原量并替换历史；c_containment固定每资格/保管区间/见证/原事件及失败/未知判定，与cp_support按完全相同qualification_original_record_id/source_record_id读取一次。 | 原物/父物/纸张/箱Item(s)；资格请求Item(s)；原物/收集件毛皮重kg及作用力/条件量的实际记录单位；见证/区间ID；独立实际kg；人员person*h；时钟s；kWh/MJ；m2；m2*s；各来源原生单位 | 逐实际原物/事件/阶段及每用途/表/时钟边界；独立期初/期末及每修订 | 完整实际来源/期间/寿命及全部历史责任，含闲置/闭店/失败/退回阶段 | 服务本适用路线的每自有/共享/供应方/接收方实际来源 | 每参考流 | 真实原ID/原生B/D、校准测量、全部责任完整覆盖、签字范围/接收证据及独立对账 |
| cp_assets | assets | building; rack; counter; luminaire; pen; balance; tare_bin; tape; clock; cutter | 原实测实物/来源/事件台账 | source_id; event_id; stage_id; object_id; source_extent; source_value_mode; native_unit; provider_B; provider_D; actual_assigned_quantity; attribution_level; applied_layers; final_owner; original_pool_version; source_scope; source_period_start; source_period_end; native_reference_proof; source_BOM; origin_whole_gross_kg; origin_external_tare_kg; origin_gate_time; origin_measurement_calibration; asset_id; asset_class; actual_instance_set; asset_model; asset_BOM; object_stage_sources; L_a; expected_life_evidence; retirement_time; all_history_exposure; old_f; new_f; old_V; new_V; original_Q; terminal_material_state; terminal_receiver; interval_id; start_seconds_i; end_seconds_i; outer_start_seconds; outer_end_seconds; clock_calibration; geometry_vertices_m; geometry_holes; reserved_area_m2_h; served_floor_union_m2_h; reserved_writing_slot_s_h; reserved_weighing_slot_s_h; weighed_payload_kg_h; occupied_payload_kg_s_h; bin_idle_reserved_slot_s_h; reserved_measurement_slot_s_h; reserved_cutting_slot_s_h; reference_reserved_calibration_slot_s_h; reference_all_owner_reserved_calibration_slot_s; all_owner_driver; direct_purpose_proof; purpose_reservation_time; parent_asset_id; calibration_event_id; calibration_stage_id; calibration_start_time; calibration_end_time; reference_object_id; reference_BOM; reference_source_id; reference_native_extent; reference_provider_B; reference_provider_D; reference_physical_timeline; reference_expected_L; reference_actual_history; calibration_operator_id; calibration_native_extent; calibration_native_unit; calibration_provider_B; calibration_provider_D; calibration_contract_scope; traceability_evidence; calibration_uncertainty; resource_route_owner; local_source_stage_overlap | 每实际购置/配置/阶段事件识别实物实例、完整BOM、来源/原生D及实测阶段量；c_native恢复V。用具名实际卷尺按c_drivers测米坐标顶点/孔洞及每实际架层/工作面。校准时钟/秤并记录完整互斥设备/用途区间、实际事前逐类预约、寿命依据及每历史责任方。c_asset/c_drivers固定各暴露/L单位及全部历史旧/新分子替换。c_calibration按自身单位/原生B/D采每实际例行校准/核验阶段及独立参考器资源，链接父资产和准确当前来源排除，并保留原历史。内含阶段沿用原来源台账同一不可变来源/记录ID，仅测量一次。 | 整物数；实际m2*h或实物设备h；来源时钟s；逐类m2*s、任务时隙s或kg*s驱动分别记录；实际阶段原生单位、校准/参考单位及实际来源原生D分别保留 | 逐实际原物/事件/阶段及每用途/表/时钟边界；独立期初/期末及每修订 | 完整实际来源/期间/寿命及全部历史责任，含闲置/闭店/失败/退回阶段 | 服务本适用路线的每自有/共享/供应方/接收方实际来源 | 每参考流 | 真实原ID/原生B/D、校准测量、全部责任完整覆盖、签字范围/接收证据及独立对账 |
| cp_support | support | floor_cleaning; cash_deposit; sanitary_access; contained_management; containment_qualification | 原实测实物/来源/事件台账 |source_id; event_id; stage_id; object_id; source_extent; source_value_mode; native_unit; provider_B; provider_D; actual_assigned_quantity; attribution_level; applied_layers; final_owner; original_pool_version; source_scope; source_period_start; source_period_end; native_reference_proof; source_BOM; origin_whole_gross_kg; origin_external_tare_kg; origin_gate_time; origin_measurement_calibration; request_id; request_type; application_time; reservation_time; child_attempt_id; direct_original_count_h; all_owner_direct_count; unassigned_original_count; D_j; original_receipt_line_id; original_contained_item_id; qualification_reserved_original_id; reserved_same_class_kg_h; all_owner_request_driver; source_stage_id; actual_contract_scope; performed_stage_evidence; consumed_nonprocessing_evidence; clean_request_id; booking_time; D_clean_j; direct_reserved_m2_h; shared_reserved_m2; clean_reserved_area_m2_h; all_owner_clean_reserved_area_m2; worked_area_m2; completed_area_m2; occasion_id; accesser_id; accesser_role; ingress_seconds; egress_seconds; shift_start_seconds; shift_end_seconds; visit_start_seconds; visit_end_seconds; window_id; reserved_purpose_seconds_h; all_purpose_seconds; D_sanitary; treatment_request_id; receiver_intake_id; original_portion_id; D_kg; R_kg; U_kg; all_completed_U_kg; completion_stage_proof; execution_interval_id; execution_start_s; execution_end_s; direct_workstation_scope; direct_final_owner; child_parent_lineage; start_error_s; end_error_s; start_resolution_s; end_resolution_s; clock_calibration; native_resource_quantity; consumed_nonprocessing_quantity; reserved_workstation_capacity_time_h; all_owner_reserved_workstation_capacity_time; source_closure; qualification_config_id; powder_lot_state; primary_boundary_BOM; boundary_path_id; secondary_boundary_id; transfer_interface_id; operating_envelope; envelope_units_uncertainty; qualification_challenge_id; challenge_regime; challenge_start_time; challenge_end_time; original_initial_gross_kg; original_initial_tare_kg; original_final_gross_kg; original_final_tare_kg; collector_id; collector_initial_gross_kg; collector_initial_tare_kg; collector_final_gross_kg; collector_final_tare_kg; collector_recovery_evidence; challenge_condition_force_history; challenge_tail_coverage; controlled_breach_reclosure_id; witness_id; witness_irreversibility_evidence; witness_response_memory; heldout_repetition_id; qualification_verifier; qualification_decision; qualification_valid_start; qualification_valid_end; qualification_original_record_id; source_record_id; custody_interval_id; custody_start_time; custody_end_time; custodian_id; access_event_id; handling_event_id; witness_before; witness_after; actual_envelope_evidence; overlap_boundary_evidence; coverage_gap; eligibility_disposition; original_request_id; original_specimen_id; specimen_owner; local_source_stage_overlap; original_ledger_id; original_record_id; actual_counterpart; scope_exclusion_evidence; B_unassigned_job; B_exact_h; all_owner_exact_map | 在实际申请/预约时建立原请求，资源前保留独立完整原生请求/参考范围及全部责任用途。清洁勘测原预留m2；卫生记实际人员/角色/进出及固定班次/访问全部用途窗口；被围护原物核实完整实际围护及每组分/状态/接收方。逐已执行/失败/非执行阶段观测其原生B/D及实际资源/表/时钟，不能通用仅靠发票估算。c_containment固定实际独立资格挑战、持续见证/作业包络证据、整个保管区间准入及实际资源；按c_jobs/c_clean/c_sanitary/c_treatment及c_freight/c_asset处理具体阶段。cp_retail读取完全相同qualification_original_record_id/source_record_id，不再测第二次。support/residual视图按同一original_ledger_id/original_record_id读取一次并明确来源阶段排除，不重复测量或分配。 | 原请求/卫生事件Item(s)；原物/收集件毛皮重kg、资格作用力/条件量的实际记录单位及不确定性；原预留m2；时钟s/h及不确定性s；实际接收/完成kg；容量×时间；各实际来源原生单位 | 逐实际原物/事件/阶段及每用途/表/时钟边界；独立期初/期末及每修订 | 完整实际来源/期间/寿命及全部历史责任，含闲置/闭店/失败/退回阶段 | 服务本适用路线的每自有/共享/供应方/接收方实际来源 | 每参考流 | 真实原ID/原生B/D、校准测量、全部责任完整覆盖、签字范围/接收证据及独立对账 |
| cp_freight | freight | freight_loaded; freight_empty; freight_idle | 原实测实物/来源/事件台账 | source_id; event_id; stage_id; object_id; source_extent; source_value_mode; native_unit; provider_B; provider_D; actual_assigned_quantity; attribution_level; applied_layers; final_owner; original_pool_version; source_scope; source_period_start; source_period_end; native_reference_proof; source_BOM; origin_whole_gross_kg; origin_external_tare_kg; origin_gate_time; origin_measurement_calibration; consignment_id; original_id; mode; route_owner_type; distance_km; powered_stationary_seconds; payload_kg; loaded_gross_kg; external_holder_tare_kg; vehicle_tare_kg; noncargo_state_correction; payload_definition; travelling_object_set; excluded_object_set; allowable_payload_kg; net_cargo_geometry_m3; binding_capacity_proof; predeparture_reservation_id; reserved_capacity_kg_h; all_owner_payload_distance; all_owner_reserved_capacity_distance; all_owner_reserved_capacity_time; included_stage_proof; weighing_calibration; clock_calibration; route_measurement_evidence | 逐实际路段/行程测路线距离、有动力驻车始末及载货集合/毛重/外部皮重，或同配置整车皮重/修正。独立保留实际允许载荷/净货厢几何、出发前全部责任质量预约、原来源/托运批/事件/责任谱系、准确已分范围及原生B/D。c_freight固定各剩余层模式份额及唯一去处。原来源内含阶段只作QA视图，不重复展开运输。 | 实际载货t*km、空驶km、有动力闲置h；载荷kg；容量kg；s；净几何m3；各供应商原生单位独立 | 逐实际原物/事件/阶段及每用途/表/时钟边界；独立期初/期末及每修订 | 完整实际来源/期间/寿命及全部历史责任，含闲置/闭店/失败/退回阶段 | 服务本适用路线的每自有/共享/供应方/接收方实际来源 | 每参考流 | 真实原ID/原生B/D、校准测量、全部责任完整覆盖、签字范围/接收证据及独立对账 |
| cp_residual | residual | paper_management; board_management; paper_waste; paper_returned; board_waste; board_returned; contained_original_waste; contained_original_returned | 原实测实物/来源/事件台账 |source_id; event_id; stage_id; object_id; source_extent; source_value_mode; native_unit; provider_B; provider_D; actual_assigned_quantity; attribution_level; applied_layers; final_owner; original_pool_version; source_scope; source_period_start; source_period_end; native_reference_proof; source_BOM; origin_whole_gross_kg; origin_external_tare_kg; origin_gate_time; origin_measurement_calibration; request_id; request_type; application_time; reservation_time; child_attempt_id; direct_original_count_h; all_owner_direct_count; unassigned_original_count; D_j; original_receipt_line_id; original_contained_item_id; qualification_reserved_original_id; reserved_same_class_kg_h; all_owner_request_driver; source_stage_id; actual_contract_scope; performed_stage_evidence; consumed_nonprocessing_evidence; carrier_class; carrier_id; movement_direction; gross_kg; external_holder_tare_kg; carrier_constituents; carrier_state; signed_receiver_admission; receiver; direct_dispatch_kg_h; direct_return_kg_h; shared_carrier_id; owner_portion_id; owner_same_state_kg_h; all_owner_same_state_kg; common_component_kg; return_event_id; return_owner_same_state_kg_h; return_all_owner_same_state_kg; return_common_component_kg; H_open; H_observed; generated_kg; confirmed_missing_kg; sample_exit_kg; retained_portion_id; event_free_start_time; event_free_end_time; start_gross; start_tare; end_gross; end_tare; event_free_proof; weighing_calibration; treatment_request_id; receiver_intake_id; original_portion_id; D_kg; R_kg; U_kg; all_completed_U_kg; completion_stage_proof; execution_interval_id; execution_start_s; execution_end_s; direct_workstation_scope; direct_final_owner; child_parent_lineage; start_error_s; end_error_s; start_resolution_s; end_resolution_s; clock_calibration; native_resource_quantity; consumed_nonprocessing_quantity; reserved_workstation_capacity_time_h; all_owner_reserved_workstation_capacity_time; source_closure; original_ledger_id; original_record_id; actual_counterpart; movement_time; B_unassigned_job; B_exact_h; all_owner_exact_map | 每真实外运/实物退回用具名经校准秤/容器称实际完整载体及不随运外部皮重；混合前独立称同状态责任载荷及公共组分，退回子集独立重测。记完整组分/状态/接收方签字准入及独立暂存端点/无事件同留存份额。建立真实原单载体类请求，按c_jobs/c_waste/c_treatment独立观测接收R/唯一已完成U/直接部分/实际消耗非执行阶段、真实时钟/误差界限/原生来源及完整全部责任闭合。与support共享原记录用同一original_ledger_id/original_record_id，不新增测量。 | 实际实物外运/退回/暂存/份额kg；原请求Item(s)；分别D/R/U kg；时钟s/h及端点误差s；容量×时间；原生阶段单位 | 逐实际原物/事件/阶段及每用途/表/时钟边界；独立期初/期末及每修订 | 完整实际来源/期间/寿命及全部历史责任，含闲置/闭店/失败/退回阶段 | 服务本适用路线的每自有/共享/供应方/接收方实际来源 | 每参考流 | 真实原ID/原生B/D、校准测量、全部责任完整覆盖、签字范围/接收证据及独立对账 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_q | retail_service | 采集前固定每同配置责任池h及收货批群/覆盖日期，保留失败和零销售成员及全部资源，不得按结果重组池。Q=count_distinct(original_id where final_valid_acceptance AND complete_original_configuration AND face_to_face_cash)；retail_service=Q/Q=1 Item(s)。当前有效性独立于移动观测：真实验收撤销替换原状态；验收仍有效的纯财务调整不撤销。退回/再售同原物保留同一身份；重复操作保留实际资源，不产生多个最终有效原物。归一化Q须有限且为正。Q为零的池保留原始分子且不能归一化，不得抹去。后续更正须一起替换原分子、分母、责任和去向历史。资格结果不重定义独立观测商业Q，也不能据此删除失败资源/原物；c_containment另对完整池适用性设门槛。 | original_id; final_valid_acceptance; complete_original_configuration; face_to_face_cash; pool_h; cohort_start; cohort_end; original_pool_version | Q及一个参考服务 |  |
| c_stock | retail; residual | 商品父物存在指零售商保管内original_id至少仍有一个实物在场、未被丢弃商品子件，不等于完整合格配置或kg。独立盘点期初/期末及实际子件/状态；按唯一(original_id,event_id)观测事件前后存在。有限互斥0→1原因是supplier_receipt_01、customer_return_01、internal_in_01；1→0原因是customer_handover_last_10、supplier_return_last_10、internal_out_last_10、actual_discard_last_10及独立确认confirmed_missing_last_10。只有最后商品子件离开/丢弃才计1→0。parent_close_pred=parent_open+supplier_receipt_01+customer_return_01+internal_in_01-customer_handover_last_10-supplier_return_last_10-internal_out_last_10-actual_discard_last_10-confirmed_missing_last_10。真实总移动另以唯一事件记录；无移动状态/F/撤销修订不产生另一次退出。商品转留置废物为内部处置，随后废物发运不再扣商品。count_residual=parent_close_observed-parent_close_pred，正为实见更多、负为更少；正负均调查，不强制闭合或虚构移动。 | original_id; event_id; child_id; child_state; child_custody; presence_before; presence_after; transition_cause; parent_open; parent_close_observed; event_time | 分类型父物变化数及有符号残差 |  |
| c_native | all inventory rows | 实物活动标量x、供应商环境向量B及其独立原生参考D分别保留。source_value_mode仅为ACTIVITY_NATIVE或有证EXPANDED_RAW，同一实际阶段不能两者同时。在ACTIVITY_NATIVE中，x_e=source_extent、B_e=provider_B、D_e=provider_D，均按同一source_id/event_id/stage_id索引；以匹配原生单位/状态/BOM恢复V_e=x_e*B_e/D_e；D_e须有限为正，不得默认为目标数量。在有证EXPANDED_RAW中，V_e为实际已展开来源或已分环境交换向量，保留每交换属性/单位及实际完整来源范围/原生参考证据，不再乘B/D，并区分来源层与准确最终责任分配。完整实物count1来源可用计数B/D，或以同一完整原物独立实测收货/发货关口整物kg匹配明确质量原生来源；不得用标称装量、运输重量、湿残余或猜测换算。同一原物m_original_kg=origin_whole_gross_kg-origin_external_tare_kg，皮重仅扣实际外部非对象称量容器。单原物制造阶段依据实际供应商单位，在匹配Item(s)原生来源中x_e=1，在匹配kg来源中x_e=m_original_kg，不能之后自由选择基准。每原阶段保留不可变source_id/event_id/stage_id/object_id、范围、实际原生量、单位、已用层证据及责任方/池/版本。已分来源从实际已分量出发，只跳过已证实层，其余固定责任层各应用一次。原阶段向量须对账为互斥未分与准确责任部分；已准确归属向量不再乘已应用服务或寿命份额。不同供应商名称不证明不同实物阶段。完整寿命/设备/合同来源必须有实际范围/原生D/数量/BOM证据，不声称已取得供应商。 | source_id; event_id; stage_id; object_id; source_extent; source_value_mode; native_unit; provider_B; provider_D; actual_assigned_quantity; attribution_level; applied_layers; final_owner; original_pool_version; source_scope; source_period_start; source_period_end; native_reference_proof; source_BOM; origin_whole_gross_kg; origin_external_tare_kg; origin_gate_time; origin_measurement_calibration | 独立阶段原始V_e；来源守恒及已用层 |  |
| c_goods | failed_original | 逐原物i记录当前唯一责任S/F/T/O：S为最终有效成功商品；F为实际不可逆失败/丢失/丢弃或外部保留未成功原物且有商业/环境责任证据；T为明确接收方/内部转移的持续责任；O为任意地点未解责任，不仅现场。W_i为供应方发货关口完整成品粉料/摇粉罐向量，不含主运输箱及独立入场I_i；若实际供应来源含主箱阶段，须先取得守恒原完整来源的真实部件/阶段向量再分开W_i及shipping_carton来源，不能按猜测材料质量分环境向量；分离未知则不能完整；保留实际完整包装，不作纯矿物或纸流。W_i始终止于供应方发货关口，排除入场I_i。incoming_source_scope记录实际供应来源为DISPATCH_ONLY或BUNDLED_INBOUND。在BUNDLED_INBOUND中须取得独立有据的原发货/入场阶段向量及实际原生活动，并守恒完整供应向量：V_supplied_i=W_i+I_i。这里V_supplied_i仅为上述主箱独立守恒拆分之后的原摇粉罐部分；箱组分保留在另列shipping_carton来源。保留相同原物/来源版本及互斥阶段ID。本卡仅用分离W_i，分离后的实际I_i按c_freight仅路由一次。不扣猜测运输强度或质量份额；阶段分离/实际活动/覆盖缺失则不完整。DISPATCH_ONLY必须另采实际I_i。两种输入来源范围均不改变本卡关口及仅发货W_i。N_F=count_distinct(i where F)。failed_original=N_F/Q，仅N_F>0时以匹配逐原物W_F/N_F背景恢复sum_F W_i一次。实际F入场I_i独立按c_freight路由。S的W/I只进明确另列GOODS系统，不进增量RETAIL。T携带原责任至具名接收方；O表示不完整，不置零。退回/再售/子件不重新取得W/I。S/F/T/O后续更正须替换全部原历史分配。实际保管/接收方/去向另行观测；开封退回不自动是F或废物。 | original_id; responsibility; responsibility_evidence; recipient; original_W_source; original_I_source; incoming_source_scope; supplied_vector_id; dispatch_stage_ids; inbound_stage_ids; separated_dispatch_vector; separated_inbound_vector; inbound_actual_native_activity; separation_conservation_evidence; original_pool_version; Q | N_F；failed_original=N_F/Q；分别选取W_F及I_F |  |
| c_supplies | writing_sheet; shipping_carton | 每实际完整无涂层书写纸或完整瓦楞主运输箱p有一个origin_piece_id、实际完整BOM及按c_native恢复的原始count1来源V_p，含其自身入场一次。收货时独立数实际原件。首次书写使用/箱首次开启，或与之互斥、经确认的首次使用前整件损失时，才将原计数分配一次。原始直接用途优先。共享书写纸按实际事前划定全部用途书写面积，含失败/空白预留格；共享运输箱按拆箱前逐original_id独立实测实际原包装整件kg分配。对每共享原件及同一事件，alpha_p_h=actual applicable class driver_h/all_owner_driver，分别使用上述书写/箱驱动；各类计数/面积/质量驱动量分别计算，全部受益方分母须有限为正。使用前损失按该原件真实事前预留储存水平面积×时间，不按未来销量。各具名行n_r_h=sum_p(alpha_p_h)；数量=n_r_h/Q Item(s)。整件计数是明确定义实物，不是用Item(s)替代kg/h。复用/已开库存不重新取得制造/入场。独立观测每原件当前状态/保管/地点及期初/期末存在和实际未用转移/退回事件；未分现场/转移状态与每已分首次使用/使用前损失历史互斥。原责任闭合为received_piece_count=sum_allh assigned_original_piece_equivalents+current_unassigned_piece_equivalents+unassigned_transferred_piece_equivalents；保留原ID及全部旧/新来源责任版本，不缩放强制闭合。当前湿碎片/废物kg另作QA，不替代原件数或新增生产来源。 | origin_piece_id; supply_class; piece_current_state; piece_custody; piece_current_location; supply_source_id; piece_opening_presence; piece_closing_presence; piece_transfer_event_id; piece_return_event_id; received_piece_count; first_use_event; pre_use_loss_event; direct_purpose_proof; writing_reserved_area_m2; carton_original_item_kg; all_owner_driver; preloss_reserved_storage_m2_h; all_owner_preloss_storage_m2_h; current_unassigned_piece_equivalents; unassigned_transferred_piece_equivalents; Q | n_writing_sheet_h；n_shipping_carton_h及各自/Q |  |
| c_staff | retail_staff | 逐实际员工观测唯一有薪现场时钟线；实际接收、存货、原封合/状态检查、柜台现金及本地纸面行政任务先按原用途直接细分。同时任务按事前预留工作站任务秒划分同一区间一次，不能每项各得完整人时。闲置/闭店/失败期间沿用实际事前全部用途人员预约图。共享区间staff_share_h=staff_prior_reserved_seconds_h/all_owner_staff_reserved_seconds；实证单一直接用途赋1，不计算不存在共享比例。H_staff_h=sum_disjoint intervals((end_seconds-start_seconds)/3600*staff_share_h)；数量=H_staff_h/Q，单位person*h。保留排班、修正时钟、用途及全部责任闭合；预约/时间未知则不完整。人员小时背景须匹配实际工作/范围/原生D，并排除工资、个人通勤/膳食及另模卫生来源。工资不是环境因子，不得将外部会计/临床/行政服务藏入该实际本地人员来源。 | staff_id; task_id; start_seconds; end_seconds; staff_prior_reserved_seconds_h; all_owner_staff_reserved_seconds; direct_purpose_proof; clock_calibration; roster; Q | H_staff_h人时及/Q |  |
| c_electricity | lighting_electricity | 采用实际同仪器无复位表段：E_kWh=sum_segments((raw_close_kWh+close_correction_kWh)-(raw_open_kWh+open_correction_kWh))。修正为实际适用校准的有符号真值减示值累计kWh，仅计一次。每实际复位/换表保留之前最后及之后首个仪器/读数/时间/修正，分别关闭/开启相应表段；不跨仪器相减或另加复位修正。覆盖实际开店/闭店/闲置/维护；边界/缺口未知则不完整，不作零或名义灯功率。互斥直接表优先；只有上级表实际包含该准确来源区间且别处恢复该阶段，才扣分表。共享实际照明残余按全部原用途实测服务地面并集m2×时间分配，含空置/失败预约，不将任务/设备小时混入面积驱动。每独立恢复表/来源区间j中，已直接归h的E_j仅保留一次；共享E_j在同一j使用share_j_h=served_floor_m2_s_h/all_owner_floor_m2_s。E_h_kWh=sum direct E_j_h+sum shared(E_j*share_j_h)，须独立完整来源闭合，不再分配直接量。E_h_MJ=3.6*E_h_kWh；lighting_electricity=E_h_MJ/Q。服务内含电力只按准确来源/事件/阶段证据排除。 | meter_id; meter_segment_id; segment_start; segment_end; raw_open_kWh; raw_close_kWh; open_correction_kWh; close_correction_kWh; boundary_event_id; before_meter_id; after_meter_id; before_last_read_kWh; after_first_read_kWh; before_last_time; after_first_time; before_last_correction_kWh; after_first_correction_kWh; meter_calibration; meter_scope; included_submeter_stage; served_floor_m2_s_h; all_owner_floor_m2_s; Q | E_h_MJ及lighting_electricity=E_h_MJ/Q |  |
| c_asset | assets | 逐实际物理对象a识别完整同型号BOM及count1来源V_a。原制造/安装/例行校准或核验/维修/更换/入场/终端事件各自以真实原生x*B/D按c_native/c_freight/c_treatment独立恢复，不将单对象维修再次除以多对象制造D。V_a为最终寿命受益方归属之前的实际完整对象来源，排除当前例行用电、人员、纸及另计供应方资本。供应方已分给最终历史受益方的值不得再乘f：须取得并使用独立实测原完整同对象阶段及全部责任来源对账；缺少该原阶段即不能用本全历史方法，不得将已分向量除以假定份额。实际例行校准/核验必须按c_calibration纳入真实独立参考资源及阶段路由。必要本体/封合/电池/工具部件不能遗漏；已核实内含部件不再作整件输入。逐历史池h按c_drivers记录实测暴露e_a_h及独立有据、同单位预期总寿命L_a>=sum_observed_exposure。运行时f_a_h=e_a_h/L_a。真实最终报废时E_a=sum_ALL historical actual e_a_h，且E_a>0，f_final_a_h=e_a_h/E_a。每寿命/BOM/来源/测量修订均替换每一历史分子：delta_a_h=f_new_a_h*V_new_a-f_old_a_h*V_old_a，保留旧/新来源count1/原生D、责任/池/版本及原Q。不重启制造或将残余归报废期。各行实际核实实例集合A_row_h=sum_a(f_a_h)；X_row_h=sum_a(f_a_h*V_a)，逐实例恢复自身完整来源后再汇总，环境贡献为X_row_h/Q，不以A_row_h乘任意单实例背景或再乘寿命份额；每行r显示的A_r_h恰为同一个A_row_h，不是新增数量。数量=A_row_h/Q Item(s)。实际终端载体处理进入V_a，按实际材料/状态/接收方原生参考，不把完整建筑送拆除接收方。终端载体责任只乘f一次，不再乘制造因子。暴露/来源残差未解则不完整。 | asset_id; asset_class; actual_instance_set; asset_model; asset_BOM; object_stage_sources; L_a; expected_life_evidence; retirement_time; all_history_exposure; old_f; new_f; old_V; new_V; original_Q; original_pool_version; terminal_material_state; terminal_receiver; Q | f_a_h；A_row_h整物当量；完整V_a及历史差量 |  |
| c_drivers | assets | 建筑暴露为实际预留净可用地面并集面积×时间，排除卫生服务区域、孔洞及重复地面多边形。货架采用实际所有层水平可用支承面，扣孔洞/重叠，不用立面；柜台采用实际可用工作台面并集。统一米坐标测顶点，互斥多边形按有向鞋带面积扣孔洞。三类e=sum actual reserved area_m2*duration_seconds/3600，单位m2*h；L/E须相同实物几何及单位。其他每实际设备仅一条原时间线，在每用途/模式变化处分段：duration_i=end_seconds_i-start_seconds_i，device_h_i=duration_i/3600，e_a_h=sum_i(device_h_i*share_a_i_h)。每设备区间仅计一次，sum_i duration_i须以原修正时钟/不确定性对唯一外层跨度闭合。逐类共享驱动固定为：灯具和挂钟用服务受益地面并集m2×秒；笔用事前预留书写任务时隙秒；秤用事前预留称量任务时隙秒，同一时隙多责任载荷按实际同状态称量载荷kg细分一次；皮重容器占用时用实际责任载荷kg×秒，闲置时用自身事前预留时隙秒，模式互斥；卷尺及安全开箱刀用实际事前任务时隙秒。c_calibration内独立持有校准参考仪器/标准器用自身实际预留校准任务时隙秒划分一个实物对象h，含真实闲置预约，L/E均同实物h并替换全部历史。每共享i/模式的share_a_i_h=fixed_applicable_class_driver_i_h/all_owner_driver，分子恰为上述适用类实测/预留驱动，分母对应同一i和类。分母均为同单位全部实际责任方，含未用/失败预约；实证单一直接用途赋1，不计算不存在共享比例。驱动只划分实物h，本身不是额外小时；集成通道/部件不重复整物。几何、时钟缺口、用途或正驱动闭合未知则不完整，不用事后方便排程。 | asset_id; asset_class; interval_id; start_seconds_i; end_seconds_i; outer_start_seconds; outer_end_seconds; clock_calibration; geometry_vertices_m; geometry_holes; reserved_area_m2_h; served_floor_union_m2_h; reserved_writing_slot_s_h; reserved_weighing_slot_s_h; weighed_payload_kg_h; occupied_payload_kg_s_h; bin_idle_reserved_slot_s_h; reserved_measurement_slot_s_h; reserved_cutting_slot_s_h; reference_reserved_calibration_slot_s_h; reference_all_owner_reserved_calibration_slot_s; all_owner_driver; direct_purpose_proof; purpose_reservation_time | 实际e_a_h m2*h或实物设备h；逐i份额及外层闭合 |  |
| c_jobs | support; residual | 真实原现金存缴、围护资格、被围护原物管理、纸管理或纸板管理请求始于实际申请/资源预约中较早者；子尝试、取消及零成功均保留原request_id。围护资格采用资源前实际原预留摇粉罐/配置目的ID及计数，不用通过试验或验收产出数。原生D_j为全部直接责任加未分请求的独立完整原请求数，不得方便地用目标q加共享子集替代。资源发生前固定商业目的：现金用资源前独立冻结、归该存缴请求的原已发现金收据行数，不受后来存缴成功影响；被围护原物管理用独立冻结的实际原被围护原物预约ID/数，不用后来接收/完成；纸/纸板管理用实际事前预留同类载体kg，并核实实际约束来源范围。实证单一直接请求赋1；共享alpha_j_h=actual prior purpose driver_h/sum_all_owner_driver。q_j_h为直接责任数加未分数×alpha一次；J_row_h=sum_j q_j_h；计数卡=J_row_h/Q。联合多载体请求不能复制为各类请求卡；本路线要求真实单载体类请求或原父项守恒的实际直接阶段细分，否则须审查扩展。实际完整合同须含全部已执行、失败及实际消耗非执行阶段、运输、资本和真实接收/去向。按c_native/c_freight/c_asset/c_treatment组成阶段，不能泛用阶段秒覆盖物理规则。逐原来源阶段分为B_all=B_unassigned_job+sum_allh B_exact_h，保留独立完整原生范围/D；目标V_j_h=(q_j_h/D_j)*B_unassigned_job+B_exact_h。准确责任量不再乘作业份额。卡计真实原请求，不将预约h伪称执行或假定接收即完整处理。实际合同/原生单位/范围缺失或阶段覆盖未知则不完整，不虚称已取得服务。 | request_id; request_type; application_time; reservation_time; child_attempt_id; direct_original_count_h; all_owner_direct_count; unassigned_original_count; D_j; original_receipt_line_id; original_contained_item_id; qualification_reserved_original_id; reserved_same_class_kg_h; all_owner_request_driver; source_stage_id; B_unassigned_job; B_exact_h; all_owner_exact_map; actual_contract_scope; performed_stage_evidence; consumed_nonprocessing_evidence; Q | J_cash_h；J_qualification_h；J_contained_h；J_paper_h；J_board_h及实际原始V_j_h |  |
| c_clean | floor_cleaning | 每实际已预约地面清洁来源j以预约时独立实测原预留水平地面m2 D_clean_j为原生参考，不用成功/已清洁m2。保留实际完整合同范围：人员/工具/化学品/水/电/运输、全部真实耗材与卫生废液/固残、资本及实际处理阶段，不声称已有合同。实测地面多边形及事前互斥全部用途预约图给出q_clean_j_h=direct_reserved_m2_h+shared_reserved_m2*area_share_h，其中area_share_h=clean_reserved_area_m2_h/all_owner_clean_reserved_area_m2，仅对应同一未分共享来源，全部责任同单位闭合，含失败/未用预约。C_h=sum_j q_clean_j_h；数量=C_h/Q m2。已工作/完成m2另作结果QA，不替换分母；工作面积为零不得抹去实际预约/出行/准备/取消消耗。完整原生未分向量恢复和准确责任旁路按c_jobs执行，以D_clean_j m2替代计数D_j。已证实内含的清洁载体/水/电/阶段不复制为其他前景卡。完整范围、实际原生参考、原请求或正分母缺失则不完整。 | clean_request_id; booking_time; D_clean_j; direct_reserved_m2_h; shared_reserved_m2; clean_reserved_area_m2_h; all_owner_clean_reserved_area_m2; worked_area_m2; completed_area_m2; actual_contract_scope; B_unassigned_job; B_exact_h; Q | C_h原预留m2及/Q |  |
| c_sanitary | sanitary_access | 每真实唯一使用人/进入/离开卫生设施事件计一次，独立于销售或员工h。分配窗口按角色固定：员工为实际有薪现场班次签到至签退；顾客为实体门店进入至离开访问，不得之后选择角色/窗口。卫生事件须在该窗口内，保留完整事前声明互斥全部用途时间图，含闲置/失败目的。beta_h=target reserved purpose seconds/sum_all_purpose_seconds，均为同一窗口；单一直接证据赋1。q_occasion_h=1*beta_h，J_sanitary_h=sum unique occasion q；数量=J_sanitary_h/Q。同人员时间不能复制给各SKU。供应商原生D为全部使用人实际卫生事件独立计数；完整设施来源须含水、耗材、电、清洁、废液/固残处理及期间资本。自行组成时，期间资本须先按实际e/L及c_asset全部历史方法计入，不将完整建筑购置除以短期卫生次数。按准确范围证据从零售建筑/清洁/电中排除同卫生区域/阶段。进出、用途/时钟/窗口闭合或完整设施范围未知则不完整。 | occasion_id; accesser_id; accesser_role; ingress_seconds; egress_seconds; shift_start_seconds; shift_end_seconds; visit_start_seconds; visit_end_seconds; window_id; reserved_purpose_seconds_h; all_purpose_seconds; D_sanitary; actual_contract_scope; B_unassigned_job; B_exact_h; Q | J_sanitary_h实际卫生事件当量及/Q |  |
| c_freight | freight_loaded; freight_empty; freight_idle | 实际载货t*km、空驶车辆km及有动力驻车闲置车辆h独立记录。载货活动=实际匹配供应商定义payload_kg/1000*distance_km；空驶为实测实际空驶distance_km；闲置=实际有动力驻车秒/3600。独立称匹配随行对象集合，只扣实际不随运外部称量容器。整车载重减皮重须相同运行配置或独立实测非货状态修正。实际包装/随行载体是否纳入按供应商定义；对账匹配和互斥排除载货对象，后者自身来源责任仍保留。共享来源→托运批→事件→原责任方各层均用模式匹配驱动：载货为实际匹配载荷×距离；空驶为出发前冻结真实因果预留容量×距离；闲置为预留容量×有动力驻车时间。以实际技术允许净载荷/皮重及实测净货厢几何证明质量kg是约束；本路线仅允许共享质量约束运输。未知/非质量约束须审查扩展。保留全部失败/未用预约；正共享来源须完整、有限、正且同单位分母；实证单一直接来源跳过不存在共享比例。实际已分量只跳过已证实层。逐阶段路由一次：商品原入场进原I再按当前F/S/T/O；供给品运输进原件V；资产运输进V_a后历史f；服务/处理运输进其原来源阶段；仅未内含的真实收货后/逆向/失败/废物运输独立计。原入场仅使用c_goods分离后的真实I_i活动（原来源DISPATCH_ONLY或BUNDLED_INBOUND均如此）；已经包含I的整来源向量不能再进入failed_original。若I阶段为实证包含所观测下层模式的完整原生包，则保留下层QA并按下文准确阶段证据排除重复模式展开。将这些真实F选取I_i活动与独立活动仅汇总一次为T_loaded_h/T_empty_h/T_idle_h，各卡对应标量/Q。原生B/D向量另列，不把环境向量写入活动标量卡。若实际完整供应方载货模式来源已包含准确实测空驶/闲置阶段ID，不得再经空驶/闲置卡展开同阶段；其完整实物活动保留作QA，须有准确来源内含/覆盖及独立原阶段守恒。供应方覆盖未知则不完整，不自动略去。 | source_id; consignment_id; event_id; original_id; mode; route_owner_type; source_extent; actual_assigned_quantity; attribution_level; applied_layers; distance_km; powered_stationary_seconds; payload_kg; loaded_gross_kg; external_holder_tare_kg; vehicle_tare_kg; noncargo_state_correction; payload_definition; travelling_object_set; excluded_object_set; allowable_payload_kg; net_cargo_geometry_m3; binding_capacity_proof; predeparture_reservation_id; reserved_capacity_kg_h; all_owner_payload_distance; all_owner_reserved_capacity_distance; all_owner_reserved_capacity_time; included_stage_proof; provider_B; provider_D; native_unit; Q | T_loaded_h t*km；T_empty_h km；T_idle_h h及各自/Q |  |
| c_waste | paper_waste; paper_returned; board_waste; board_returned; contained_original_waste; contained_original_returned | 各实物载体类c明确索引真实外运/退回事件方向。实际外运gate的dispatch_net_kg=gross_kg-external_holder_tare_kg；独立实测退回gate的return_net_kg=gross_kg-external_holder_tare_kg。shared_dispatch_net_kg及shared_return_net_kg恰为按实际共享载体/事件ID索引的对应净量，不是扣实物退回后的净量。实际纸/纸板仅在接收方签字覆盖每个实存组分/状态时可作真实混合载体；清洁剂污染须改归被认可围护原物管理路线，不能仍作纯纸处理。拒收/损坏原粉料/罐体/封合/内衬及实际二次围护只有实际围护和接收范围覆盖全部时才为一个完整实测载体，不能作纯矿物、纯纸或推断环境排放。实测直接责任份额优先；其余同状态共享载体须混合前独立称各责任载荷d_k_h和实际公共载体组分，alpha_k_h=d_k_h/sum_allowners(d_k_h)。完整实测kg与责任份额+公共组分对账，不由闭合反推组分。M_c_h=sum direct_dispatch_kg_h+sum shared_dispatch_net_kg*alpha_k_h；R_c_h=sum direct_return_kg_h+sum shared_return_net_kg*alpha_return_k_h。退回gate须独立重称已识别同状态原责任份额及公共组分。对同一实际退回载体及原责任/池/版本，alpha_return_k_h=return_owner_same_state_kg_h/return_all_owner_same_state_kg，不沿用假定不变装载比例。每真实移动仅计一次；输出卡=M_c_h/Q，退回Waste输入=R_c_h/Q。它们仅为实物保管附属流：管理来源阶段按c_jobs/c_treatment的实际请求/接收/完成计，不自动再处理或为退回输入再作生产。先于目标加权独立对账暂存kg：H_pred=H_open+generated_kg+actual_return_kg+state_change_kg-dispatched_kg-confirmed_missing_kg-sample_exit_kg。state_change_kg=sum same-retained event-free((end_gross-end_tare)-(start_gross-start_tare))，用独立份额/时间/校准/无移动证据，不由闭合反推。H_observed独立实测；residual_kg=H_observed-H_pred，正为实见更多、负为更少。未知损失/散出粉末表示排除路线覆盖未解，不作零释放或虚构Waste输出。 | carrier_class; carrier_id; event_id; movement_direction; gross_kg; external_holder_tare_kg; carrier_constituents; carrier_state; signed_receiver_admission; receiver; direct_dispatch_kg_h; direct_return_kg_h; shared_carrier_id; owner_portion_id; owner_same_state_kg_h; all_owner_same_state_kg; common_component_kg; return_event_id; return_owner_same_state_kg_h; return_all_owner_same_state_kg; return_common_component_kg; H_open; H_observed; generated_kg; confirmed_missing_kg; sample_exit_kg; retained_portion_id; event_free_start_time; event_free_end_time; start_gross; start_tare; end_gross; end_tare; event_free_proof; weighing_calibration; Q | M_c_h；R_c_h；H_pred；有符号residual_kg；各移动/Q |  |
| c_treatment | support; residual; assets | 实际外运D_kg、独立实测接收方处理前R_kg及真正完成匹配完整处理的唯一原处理前份额U_kg不同。每一剩余来源/批次/事件/责任层完整处理分配仅纳有证已完成U原份额，分母为对应完整全部已完成U；拒收/未完接收kg不进入该分母。准确责任阶段直接量优先。部分执行仅允许直接实测细分：明确专用工作站、原最终责任/池/版本、独立始末时钟秒、原生资源实测/实际已分量及完整全部责任来源闭合。进入/离开/责任/资源/拆合改变时停止区间，保留实际父子谱系；duration_h=(execution_end_s-execution_start_s)/3600。u_s=start_error_s+end_error_s+start_resolution_s+end_resolution_s须含校准漂移；duration_h-u_s/3600须为正且观测覆盖完整。不允许采样插值质量时间或之后选驱动。实际消耗的接收前/非执行来源按自身实测原生量/B/D和事前全部责任同单位工作站预约容量×时间在各剩余层分配；仅预约不等于消耗，执行/U为零不抹去实际来源。完整/部分/非执行阶段互斥。后续完成须替换每一原来源/责任/池向量和差量，不新增副本；不默认回收信用、成功因子、密度或去向。范围/谱系/时钟/原生D/不确定性缺失则不完整。 | treatment_request_id; receiver_intake_id; original_portion_id; D_kg; R_kg; U_kg; all_completed_U_kg; completion_stage_proof; execution_interval_id; execution_start_s; execution_end_s; direct_workstation_scope; direct_final_owner; child_parent_lineage; start_error_s; end_error_s; start_resolution_s; end_resolution_s; clock_calibration; native_resource_quantity; actual_assigned_quantity; consumed_nonprocessing_quantity; reserved_workstation_capacity_time_h; all_owner_reserved_workstation_capacity_time; source_closure; Q | 实际已完成U完整及直接部分/非执行原阶段向量 |  |
| c_containment | retail; containment_qualification; contained_management | 本条是固定前瞻适用方法，不证明已取得合同或零排放。独立胜任的包装/围护核验人负责资格，现场保管人负责每实际期间/事件记录，数据生产者不得豁免。试验前冻结qualification_config_id及实际粉料批次/状态、原包装本体/封合/BOM和每接缝/开口/路径，以及实际二次围护配置和转移界面。商品保管必须采用合格完整原粉料保留配置；二次围护不能自动替代未合格原包装。被围护拒收原物仅能通过合格重叠边界转给管理供应方：旧边界开启前，另一合格闭合边界始终在位。无围护转移超出本路线。 资格前按真实接收/搬运/储存/柜台/管理计划及独立供应方/现场机械和条件证据，固定完整实际作业包络：实际粉料状态/细粉、方向、载荷、重复搬运、冲击/振动、压差、温湿度及停留时长。它们是带单位/不确定性的实测或有据限界，不是PCR数值默认。以实际代表性原批次及准确边界配置，在封闭且完整收集的试验围护中执行资格；事先声明挑战须覆盖每实际最大/最不利适用工况和边界转移。独立记原物初末毛皮重、全部外部收集件初末毛皮重、经校准秤/钟及实际条件/作用力历史、完整回收和挑战后尾段。以刻意开启/破坏/重闭及包络超限挑战，核验实际持续完整性见证：每相关路径均须独立证明曾发生破坏/超限就留下不可逆指示；表观恢复封合或可复位见证不足。以独立真实受控挑战及每工况留出重复核验响应/覆盖/回收，保留失败原试验、计量不确定性、见证敏感性/记忆及实际有效期/配置。仅目视或收集质量未检出均不足，不能证明零；不得将扣空白、秤闭合或上限结果变成零释放。失重不能确立来源特定散出粉末；实际基质、湿度或碎屑贡献未解则无法确定，不作猜测修正。核验人须独立论证实际完整粉料及每路径在全部声明包络内的物理保留/见证机制，按固定要求签署通过/失败/无法确定记录。刻意破坏/超限试验须另识别为见证敏感性阳性对照，不是适用运行状态或成功零售试验。任何拟合格完整状态试验正逃逸、路径依据不足、捕集/回收不确定、无法检测或可靠保留既往破坏、未合格工况或无法确定，均不能通过适用资格或须保持不完整。 运行中，从零售商实际接收至最终有效交付，以及管理转移的实际围护期间，建立连续custody_interval_id。逐区间记准确原物/原围护/二次围护/界面ID、资格版本、始末时钟、完整实际保管/访问/搬运事件台账、实际包络证据，以及每接收、移动、检查、访问、损坏、拒收、交付、边界改变和储存区间前后持续见证状态。区间准入要求同一未变合格配置、完整事件/时钟链接、覆盖整个区间的无破坏见证记忆，以及实际包络处于资格域内；不能从偶尔观测插值。开启转移还须完整真实重叠边界证据。记录缺口、见证破坏/未知、未观测访问、实际游离粉末或路径/包络覆盖未知，使受影响池适用性不完整；隔离仍保留实际资源及原责任，事后修复或表面清洁观测不能恢复缺失区间。不按通过产出筛选或虚构零。资格测量及现场视图按同一qualification_original_record_id/source_record_id读取一次。original_request_id恰为c_jobs同一request_id，不是新请求或分母；qualification_reserved_original_id逐个标识资源前实际被覆盖原物目的，独立于样品/结果ID。 实际原资格/保证请求按c_jobs计J_qualification_h，含失败/预约/部分资源。真实供应方试验围护、收集件、秤、钟、条件/作用力仪、见证耗材、运输、仪器生命周期及样品/残余处理进入有证完整请求阶段来源，各按自身原生单位恢复，不能只留证书。资格阶段实际本地人员/资产/电量须以准确来源/事件/阶段及原历史仅路由一次至同原作业来源；只有实际内含证据才从独立当前人员/资产/电卡排除该准确区间/阶段。作业之外例行现场观察仍按c_staff及已具名工具。取自零售原物的牺牲样品保留原ID，按c_goods仅成为F一次，保留实际转移/留置/样品去向，并从资格向量排除同W/I。供应方自有独立样品则保留在真实作业向量中，须证明不是零售原ID。责任/来源/阶段覆盖未知则不完整。方法及资格证据仍须科学适用性审查，不声称已有实际观测符合。 | qualification_config_id; powder_lot_state; primary_boundary_BOM; boundary_path_id; secondary_boundary_id; transfer_interface_id; operating_envelope; envelope_units_uncertainty; qualification_challenge_id; challenge_regime; challenge_start_time; challenge_end_time; original_initial_gross_kg; original_initial_tare_kg; original_final_gross_kg; original_final_tare_kg; collector_id; collector_initial_gross_kg; collector_initial_tare_kg; collector_final_gross_kg; collector_final_tare_kg; collector_recovery_evidence; challenge_condition_force_history; challenge_tail_coverage; controlled_breach_reclosure_id; witness_id; witness_irreversibility_evidence; witness_response_memory; heldout_repetition_id; qualification_verifier; qualification_decision; qualification_valid_start; qualification_valid_end; qualification_original_record_id; source_record_id; custody_interval_id; custody_start_time; custody_end_time; custodian_id; access_event_id; handling_event_id; witness_before; witness_after; actual_envelope_evidence; overlap_boundary_evidence; coverage_gap; eligibility_disposition; original_request_id; qualification_reserved_original_id; original_specimen_id; specimen_owner; local_source_stage_overlap | 合格边界/包络/见证域；实际整个区间准入或明确不完整/失败；c_jobs下J_qualification_h |  |
| c_calibration | assets | 秤、钟、卷尺或其他具名零售工具的每次真实例行校准/核验，均为parent_asset_id的V_a生命周期阶段，不是免费证书。parent_asset_id就是该实际asset_id；另行reference_object_id对应自身不同实物asset_id及历史，不是父对象别名。在真实calibration_event_id采实际阶段范围/始末、原参考器/仪器和操作人ID、实际原生服务或资源量、自身供应方B/D、完整合同/BOM/溯源及实际运输、电、耗材和残余处理。逐阶段按c_native独立恢复；记calibration_stage_id/resource_route_owner=ASSET_SOURCE及准确本地来源/事件/区间排除。阶段向量先进入父对象完整V_a再乘历史f_a_h；以后来源/寿命修订按c_asset替换每一原历史分子，不将整校准归发生期Q。实证完整校准供应来源只计自身参考设备/人员/电/运输/残余一次。若零售商在该来源外独立持有参考仪器/标准器，不能遗漏：识别实际完整参考对象/BOM/原生来源及实测实物时间线/预期总L/最终全部历史E；c_drivers按含闲置的预留校准任务时隙秒划分其唯一实物h。先恢复实际e/L贡献和直接实测同阶段耗材/资源至原校准阶段，再做父资产寿命分配。保留每原参考对象和父资产责任/来源/版本/历史及经该阶段传递的后续更正，不重复完整购置或寿命份额。实证内含参考器不另作外部贡献。本地人员/电/运输/资产区间只有准确实测阶段内含证明才从独立当前卡排除，原量仍作共享QA视图。实际独立资源、原生单位、参考范围/校准不确定性或整来源守恒缺失则不完整，不当缺席或零。 | parent_asset_id; calibration_event_id; calibration_stage_id; calibration_start_time; calibration_end_time; reference_object_id; reference_BOM; reference_source_id; reference_native_extent; reference_provider_B; reference_provider_D; reference_physical_timeline; reference_expected_L; reference_actual_history; reference_reserved_calibration_slot_s_h; reference_all_owner_reserved_calibration_slot_s; calibration_operator_id; calibration_native_extent; calibration_native_unit; calibration_provider_B; calibration_provider_D; calibration_contract_scope; traceability_evidence; calibration_uncertainty; resource_route_owner; local_source_stage_overlap | 实际校准阶段向量进入完整父V_a；完整参考对象与父对象历史替换 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| q_measured | all inventory rows | 保留原始测量/来源ID、实际期间/现场/型号/批次范围、校准及独立不确定性；派生Q/f/V/分区/历史量是链接原记录的计算视图，不代替原字段。实证条件缺席只略其来源；身份/数量/范围/条件/接收方未知须记不完整及明确修复责任。不虚构零、因子、范围或限值。 | 原记录、校准及缺口/修复登记 |
| q_conserve | retail; assets; support; freight; residual | 独立对账分类型父物数、合格Q、原来源责任、实物商品/载体质量、原生阶段范围/全部责任及资产全部历史来源。确认丢失与有符号实见减预测残差分开。不由库存闭合反推状态变化、组成、释放、处理成功或分配。 | 独立盘点/称量/来源总量及原历史差量 |
| q_semantics | all inventory rows | 保留实际完整对象/合同/来源边界及原生单位。阅读双语实质和实际解析业务字段；schema/投影/单元格完整保留不能代替方法或科学/翻译审查。 | 逐项双语实质审查及源绑定投影检查 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_applicability | all inventory rows | 数据包完整须有实际同质地区/批次/配方/完整包装、原封合/围护及全过程路线/设备/渠道证据、最终正Q及S/F/T/O和真实接收/去向。真实排除过程或粉料释放/路径未解须保持不完整直至另行审查扩展。产品宣传或检查标记不证明科学适用、毒性、无菌、法律或发布批准。 |  |
| v_identity | all inventory rows | 完整建模前，每未验证卡仅凭实际官方直读响应及匹配回执绑定，核对UUID/公开状态、完整双语官方名及限定、流类型/属性/单位/原生基准/介质与本卡准确对象。搜索命中/相似名不构成绑定。历史支持单位证据不是新鲜流/供应方/LCI核实。无匹配记录则候选明确保持未验证并披露缺口/责任/方法，不虚构UUID或默认数量。 |  |
| v_projection | all inventory rows | 逐双语卡/规则/协议核对对象、方向/类型、状态、约束/否定/条件、标识、单位、公式/分母及例外。比较实际解析字段和全部应有行/Inputs/Raw/来源引用；普通强制义务须先进入支持规则再正常生成structured。须有当前schema/指纹、两次一致sync及完整有限计量检查，但不能据此宣称科学批准或外部翻译审查。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | unit_process |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅实际有据增量专门店人工现金服务边界及匹配完整来源合同 |
| excluded_use | 整leaf代表、家庭清洁/效力、健康/安全/法律声称、未另加S的完整GOODS生产、未证散粉或排除渠道/设备路线 |
| required_metadata | 全部参考限定、现场/地区/期间、原池/Q/版本、来源/原生D及准确范围/已用层 |
| required_quality_disclosure | 未知身份/数量/合同/条件/覆盖、实测不确定性、排除路线、历史更正及候选科学/翻译限制 |
| update_trigger | 实际SKU/批次/包装/封合/路线/来源/接收方/条件或测量/责任/寿命更正；复用前替换全部受影响原历史 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62276 | official_guidance | United Nations CPC3.0 subclass62276 explanatory note; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62276 | 仅3531除肥皂/3533清洁制剂界定分类背景，不证明产品/现场等价或PCR分配 |
| bonami-product | handbook | Bon Ami, Powder Cleanser14oz product specification; https://www.bonami.com/products/bon-ami-powder-cleanser/ | 仅实际14oz粉料产品及具名成分；不采组成比例、LCI、实测装量、门店路线或宣传因子。 |
| bonami-faq | handbook | Bon Ami, Frequently Asked Questions; https://www.bonami.com/faq/ | 原封合/无另加盖、纸铝包装、定性凉爽干燥及非抗菌等价；不是完整BOM/回收配比/限值/气密/现场证据。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, chapter9 printed63/PDF65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 一般细分/有据一致物理分配原则。本PCR具体驱动/公式及前瞻合同适用条件为设计选择，不是来源强制或全标准/科学批准。 |
