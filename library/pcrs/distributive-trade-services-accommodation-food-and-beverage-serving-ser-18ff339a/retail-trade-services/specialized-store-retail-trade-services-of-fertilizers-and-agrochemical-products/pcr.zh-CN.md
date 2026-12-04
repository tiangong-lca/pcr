---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-fertilizers-and-agrochemical-products
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 专业园艺中心原封颗粒复合肥原盒店内零售

## 1. 范围与适用性

本候选方法覆盖原厂未开封标签原盒装颗粒NPK复合园艺肥料，私人园艺消费者在实体园艺专门店选购并柜台手提交付，适用受支持的b_scope及class_scope规则。品牌/商品、国家/标签/批次、实际可选海藻身份及完整养分/原料配方、造粒/生产、标称/实测装量和纸盒/内衬/封口/印刷/BOM为g字段。不设Westland/Growmore/英国/1.5kg/图片20600163或排他店商门槛。核验实际批次组成/放行，不用2021SDS石灰石范围、马粪目录或冲突FAQ；未核实历史配方、液体、农药及散装重包在范围外。保留干燥防霜/无服务设备及全部实际照明/通风/安防/IT，不假定化学事故/反应/向外释放为零。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-fertilizers-and-agrochemical-products |
| classification_refs | CPC 3.0 62272; narrower |
| covered_products | 原厂未开封标签原盒装颗粒NPK复合园艺肥料，私人园艺消费者在实体园艺专门店选购并柜台手提交付；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 未核实配方、浓缩液/散装重包/农药/施用稀释喷洒；批发/综合店/网邮购/配送；开包演示及有效验收后的使用回收；状态特定扩展前的化学事故反应/向外释放 |
| representative_product | 厂家图示英国新海藻Growmore名义1.5kg原盒；要求实际批次/原生规格；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 实体专业园艺中心接收→货架→私人园艺消费者店内结账→店内手提交付 |
| market_state | 原厂未开封标签颗粒NPK混合物纸盒；核实实际当前配方/地区/批次及受控容纳状态 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 指定完整原盒的店内零售服务 |
| 数量要求 | 一个最终有效验收完整原盒服务 |
| 性能要求 | 正确实际准入颗粒NPK复合肥原配置g、完整密封盒、已核标签/批次/验收及实际储存条件 |
| 使用寿命或周期 | 事先固定同配置池，包含所有失败/零销售工作及之后修正 |
| reference_flow_link | retail_service |


| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一盒验收合格颗粒复合肥密封盒的店内零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际国家/地区标签及实际配方版本及原批次/GTIN; 完整原内容物/初级包装BOM及供应商实际填充kg; N与P2O5/K2O标签基准区别于ROI元素及完整组成; 实际分店专业品类及私人园艺店内渠道; 无额外手提袋或客户配送/施用; 本店接收与最终有效验收交接点; 事先池Q及全原始S/F/T/O历史; 实际干燥防霜储存证据及连续状态覆盖; 全期间无服务冷热装置证明及具名用电支持; 实际完整来源/BOM/原生D及只一次责任范围; 实际载体D/R/U及外部接收者状态; 未核流身份及科学审核完成; configuration_scope实际类别参数；配置g/BOM/来源版本 |


## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 | Item(s) | 每合格原包一个服务，执行c_goods和a_pool；Q不是销售kg或养分kg。 |
| m_formulation | failed_original | 物品数量 | Item(s) | 用原包计数及实际完整W/I来源；名义1.5kg仅作身份。历史案例GB7-7-7为N/P2O5/K2O声明，绝非准入类别养分默认值，非完整组分、干物质或N/P/K元素相等。不得用密度、养分或水分因子换服务数。实际供应商完整同原包填充/BOM与基准为必需。 |
| m_energy | electricity | 能量 | MJ | c_energy只互斥采用实测kWh*3.6或互斥mean_W*delta_s/1000000。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 供应商至本店实际接收原商品；独立保留原供应商发运W与入场I供F责任 |
| starting_condition_role | 增量商店零售服务，明确耦合失败原包上游责任 |
| product_classification_scope | CPC 3.0 62272; narrower |
| recursive_input_rule | 不把成功商品W/I再次作为服务输入；failed_original是明确原始F产品输入。保管附属记录不特征化；其责任仍按c_goods。 |
| upstream_dataset_requirement | 各具名卡按b_complete/a_sources具完整实际匹配来源/原生范围/B/D/阶段 |
| disclosure | 实际渠道/版本/地点/期间/无装置证明/库存/去向/来源缺口；科学审核待完成 |


| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_scope | 所有清单行 | 准入实际实体专业园艺中心私人园艺消费者店内选购/结账、同店手提交付原厂密封标签纸盒装颗粒NPK复合肥。品牌/商品/标称装量/地区按实际g变化，须实际完整原料/养分身份及存在时的海藻身份和制造/放行、当前原批次/GTIN/地区标签、完整盒/内衬/封口/印刷/内容物BOM、发运/收货及日期交易验收。分开咖啡馆/园林/批发/线上受益者并证明完整品类/渠道/场地图。Westland/Trowell案例马粪、旧SDS石灰石、图片1kg与1.5kg、标签海藻与FAQ冲突及不同商品ID均不是实际配方或默认值。版本/配方/渠道未知阻断适用；不加手提袋。保留干燥防霜全期无服务设备及实际全部支持，排除未核配方/液体/散装/农药/施用/批发/综合店/远程/配送/开包演示；化学事故/反应/向外释放须先明确状态特定方法/卡才能完整。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc; westland-growmore; westland-pack; trowell-growmore; trowell-store; westland-sds |
| class_scope | all inventory rows | 可复用类别：原厂未开封标签原盒装颗粒NPK复合园艺肥料，私人园艺消费者在实体园艺专门店选购并柜台手提交付。品牌/商品、国家/标签/批次、实际可选海藻身份及完整养分/原料配方、造粒/生产、标称/实测装量和纸盒/内衬/封口/印刷/BOM为g字段。不设Westland/Growmore/英国/1.5kg/图片20600163或排他店商门槛。核验实际批次组成/放行，不用2021SDS石灰石范围、马粪目录或冲突FAQ；未核实历史配方、液体、农药及散装重包在范围外。保留干燥防霜/无服务设备及全部实际照明/通风/安防/IT，不假定化学事故/反应/向外释放为零。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc; westland-growmore; westland-pack; westland-sds; trowell-growmore; trowell-store |
| configuration_scope | all inventory rows | 将实际完整颗粒NPK复合配方，含海藻是否存在及其身份/状态；保留原封颗粒园艺肥类别作为实际配置g，不作为品牌/型号/案例门槛。保留的材料/结构及零售路线边界定义可复用类别，外观或原包装数量本身不改变服务输出。准入前逐g记录实际标签/批次、完整部件及包装BOM、实际原生数量/状态、来源阶段范围及独立原来源分母。实际制造/工艺/成分差异必须保留在本配置自己的W/I与废物/来源身份中，不借用案例向量、不假定存在缺失部件、不因名称相似沿用UUID。以证据记录可选部件确实不存在；现有部件特定字段仅在该部件存在时适用，存在性未知则不完整。参考输出保持一份最终有效完整原件服务，不按部件或包装数增加。库存、失败、退回、分配和实际载体处理全过程保留各g和各来源，含失败/零Q层；仅将兼容原始交换总量相加后除以匹配总Q一次。实际新增且现有命名卡未表示的物料、排放或路线事件，须先完成具体中英文原子扩展才可完整。本候选范围扩展不构成科学批准或实际供应方/场址证据。 |  |
| b_gates | 所有清单行 | RETAIL从本店从供应商接收商品时开始，涵盖接收、库存预留、货架存放、检验、结账、失败/逆向事件及其残余物，直至核实服务方最终处理。原始W为供应商发运时完整同一原包制造/初级包装。独立I从该发运点至本店接收点，包含真实人工转移/装卸；W内含I与独立I的具体阶段互斥。供应商运输纸箱仅在W排除时独立列入carton_source。RETAIL排除最终有效成功S的W/I。另行命名的GOODS模型可为各S加入一次W/I；完成RETAIL不得以此另加为条件。 | westland-pack; un-cpc |
| b_plant | electricity; premises_life; rack_life; counter_life; pos_life; router_life; camera_life; nvr_life; logger_life; light_life; fan_life; trolley_life; balance_life; weighing_bin_life; vacuum_life | 对所有直接/共享/房东/租赁/临时/备用服务区域以及营业/闭店/空闲/维护区间，核实全部供暖/制冷（含购热和非制冷剂系统）、固定燃烧及含制冷剂设备均不存在。依据完整设备清单、租约、账单、隔离/巡检和区间覆盖记录。网页未提及不能证明不存在。未知或实际有设备时，本路线不适用，须先明确增加对应卡片与方法。保留已单列的必要本地用电资产及外部支持来源。 | westland-growmore |
| b_complete | 所有清单行 | 每项实际交换都须有真正匹配的对象/服务身份、当前状态、来源范围、服务方原生单位/D、原始B或归一化z、完整阶段/BOM证据及完成状态。这些要求不声称已经购得完整供应商合同。完整实物生命周期组合只允许按c_asset用于该确切对象及互斥阶段。具名支持服务须按c_job独立证明真实原生合同及完整已执行/实际消耗非执行资源范围。不能核实来源时，数据集仍不完整；实际不兼容新增交换必须先补原子双语卡并sync。未知永不等于零。 |  |
| b_incident | incident_job; fertilizer_carrier; failed_original | 正常服务不开包、混配、计量施用或施肥。对受损/退回原包进行检查，不预设泄漏、排放或丢弃。报废的松散或潮湿固体颗粒、原损坏纸盒/内衬及实际干式清理吸附物，只有在完整组成/状态和接收方签署准入证明下，才可作为同一个污染固体载体；当前整载体kg与原配方来源kg、包装kg独立记录。干式收集不自动产生室外粉尘、养分或水排放。记录缺失/逸出部分及实际去向；未知路径阻断完整性，外部释放/游离液体/反应路线必须明确补充匹配方法。 | westland-growmore; westland-pack; westland-sds |
| b_purpose | 所有清单行 | 纳入日常接收、货架状态检查、事故响应及零售质控及其实际资源、仪器、运输和牺牲原包去向，即使没有成功销售/结果。事先独立界定的增量LCA方法研究，仅在证据证明实际目的/区间独立时，才可排除其专用仪器；之后普通或混合用途须从实际首次使用时进入匹配生命周期历史，不重新计制造。本增量服务边界排除客户出行、膳食、个人生理和通勤；经营场地/信息设备/卫生服务仍纳入。 |  |
| b_views | retail_service; failed_original; supplier_return; external_damaged | cp_goods与cp_residual是同一原始goods_ledger_ID/carrier_ledger_ID/original_record_ID的单过程视图。保留原来源/记录/池/版本及原实测量；第二视图不再采集、分配、归一或特征化一份重复来源。 |  |


## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 接收、储存及店内收银 | required | 实际允许来源/路线；不存在交换须b_complete证据 | 前景零售及确切来源责任 | 每参考流 |
| packing | 运输纸箱及小票纸使用 | conditional | 实际允许来源/路线；不存在交换须b_complete证据 | 前景零售及确切来源责任 | 每参考流 |
| capital | 实际对象生命周期供给 | required | 实际允许来源/路线；不存在交换须b_complete证据 | 前景零售及确切来源责任 | 每参考流 |
| network | 电信可用服务 | required | 实际允许来源/路线；不存在交换须b_complete证据 | 前景零售及确切来源责任 | 每参考流 |
| support | 具名零售支持服务 | required | 实际允许来源/路线；不存在交换须b_complete证据 | 前景零售及确切来源责任 | 每参考流 |
| residual | 失败保管、废物及处理 | conditional | 实际允许来源/路线；不存在交换须b_complete证据 | 前景零售及确切来源责任 | 每参考流 |
| transport | 未内含零售运输 | conditional | 实际允许来源/路线；不存在交换须b_complete证据 | 前景零售及确切来源责任 | 每参考流 |


### 过程：接收、储存及店内收银（`retail`）

#### 输入

##### 产品流

###### 供应商发运时完整原厂密封盒装颗粒NPK复合园艺肥料（`failed_original`）

这里只纳入不同原包F；按c_goods将每个计数原包绑定其自身W+独立I，排除已归S/T/O的来源份额。之后破损载体不再购入一个原包。N_F=0须穷尽证明，计算前省略W_F/N_F。

- 选定流：供应商发运时完整原厂密封盒装颗粒NPK复合园艺肥料
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：westland-growmore; westland-pack

###### 供零售回路的交流电（`electricity`）

实测接收、货架、结账、照明、通风、本地路由/安防/NVR/记录仪及日常质控用电，精确来源/区间去重；c_energy固定入口计量、记录器积分及共享归属。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：E_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：

#### 输出

##### 产品流

###### 一盒验收合格颗粒复合肥密封盒的店内零售服务（`retail_service`）

一个服务参考量是一个完整原配置的最终有效验收；执行a_pool和c_goods。本服务不声称施肥或提供1 kg活性成分。

- 选定流：一盒验收合格颗粒复合肥密封盒的店内零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_goods`
- 来源：westland-growmore; westland-pack; un-cpc

### 过程：运输纸箱及小票纸使用（`packing`）

#### 输入

##### 产品流

###### 完整瓦楞运输纸箱（`carton_source`）

真实原始来源和完整同状态BOM执行c_packing，独立制造/入场向量及首次使用归属；未使用/再使用库存不重复购入。

- 选定流：完整瓦楞运输纸箱
- 流属性/单位：质量 / kg
- 数量规则：G_carton_source_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_packing`
- 来源：

###### 涂层热敏小票纸（`receipt_paper`）

真实原始来源和完整同状态BOM执行c_packing，独立制造/入场向量及首次使用归属；未使用/再使用库存不重复购入。

- 选定流：涂层热敏小票纸
- 流属性/单位：质量 / kg
- 数量规则：G_receipt_paper_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_packing`
- 来源：

###### 完整原始小票纸卷芯（`receipt_core`）

一个实际完整原始组件，不是假设的纯材料：c_packing要求实际材料/封口/BOM及原生计数来源、互斥供应商组件向量和独立于纸kg的首次开包计数责任。

- 选定流：完整原始小票纸卷芯
- 流属性/单位：物品数量 / Item(s)
- 数量规则：G_receipt_core_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_packing`
- 来源：

###### 完整原始小票纸卷外包（`receipt_wrap`）

一个实际完整原始组件，不是假设的纯材料：c_packing要求实际材料/封口/BOM及原生计数来源、互斥供应商组件向量和独立于纸kg的首次开包计数责任。

- 选定流：完整原始小票纸卷外包
- 流属性/单位：物品数量 / Item(s)
- 数量规则：G_receipt_wrap_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_packing`
- 来源：

### 过程：实际对象生命周期供给（`capital`）

#### 输入

##### 产品流

###### 界定建筑主体的完整生命周期供给（`premises_life`）

对象实例生命周期等效量，不是当期采购量：c_asset固定完整BOM、各阶段原生分母、暴露/寿命及全历史替换。只纳入实际独立范围实例；不存在须有证据，合同内含来源不得重复同一对象阶段。 真正终结零暴露实例按c_asset原授权采购数量分支处理，不虚构设备小时。

- 选定流：界定建筑主体的完整生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_premises_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：

###### 实际储存货架的完整生命周期供给（`rack_life`）

对象实例生命周期等效量，不是当期采购量：c_asset固定完整BOM、各阶段原生分母、暴露/寿命及全历史替换。只纳入实际独立范围实例；不存在须有证据，合同内含来源不得重复同一对象阶段。 真正终结零暴露实例按c_asset原授权采购数量分支处理，不虚构设备小时。

- 选定流：实际储存货架的完整生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_rack_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：

###### 结账柜台的完整生命周期供给（`counter_life`）

对象实例生命周期等效量，不是当期采购量：c_asset固定完整BOM、各阶段原生分母、暴露/寿命及全历史替换。只纳入实际独立范围实例；不存在须有证据，合同内含来源不得重复同一对象阶段。 真正终结零暴露实例按c_asset原授权采购数量分支处理，不虚构设备小时。

- 选定流：结账柜台的完整生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_counter_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：

###### 集成收银终端的完整生命周期供给（`pos_life`）

对象实例生命周期等效量，不是当期采购量：c_asset固定完整BOM、各阶段原生分母、暴露/寿命及全历史替换。只纳入实际独立范围实例；不存在须有证据，合同内含来源不得重复同一对象阶段。 真正终结零暴露实例按c_asset原授权采购数量分支处理，不虚构设备小时。

- 选定流：集成收银终端的完整生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_pos_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：

###### 本地网络路由器的完整生命周期供给（`router_life`）

对象实例生命周期等效量，不是当期采购量：c_asset固定完整BOM、各阶段原生分母、暴露/寿命及全历史替换。只纳入实际独立范围实例；不存在须有证据，合同内含来源不得重复同一对象阶段。 真正终结零暴露实例按c_asset原授权采购数量分支处理，不虚构设备小时。

- 选定流：本地网络路由器的完整生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_router_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：

###### 安防摄像机的完整生命周期供给（`camera_life`）

对象实例生命周期等效量，不是当期采购量：c_asset固定完整BOM、各阶段原生分母、暴露/寿命及全历史替换。只纳入实际独立范围实例；不存在须有证据，合同内含来源不得重复同一对象阶段。 真正终结零暴露实例按c_asset原授权采购数量分支处理，不虚构设备小时。

- 选定流：安防摄像机的完整生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_camera_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：

###### 网络录像机的完整生命周期供给（`nvr_life`）

对象实例生命周期等效量，不是当期采购量：c_asset固定完整BOM、各阶段原生分母、暴露/寿命及全历史替换。只纳入实际独立范围实例；不存在须有证据，合同内含来源不得重复同一对象阶段。 真正终结零暴露实例按c_asset原授权采购数量分支处理，不虚构设备小时。

- 选定流：网络录像机的完整生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_nvr_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：

###### 温湿度记录仪的完整生命周期供给（`logger_life`）

对象实例生命周期等效量，不是当期采购量：c_asset固定完整BOM、各阶段原生分母、暴露/寿命及全历史替换。只纳入实际独立范围实例；不存在须有证据，合同内含来源不得重复同一对象阶段。 真正终结零暴露实例按c_asset原授权采购数量分支处理，不虚构设备小时。

- 选定流：温湿度记录仪的完整生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_logger_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：

###### 照明灯具的完整生命周期供给（`light_life`）

对象实例生命周期等效量，不是当期采购量：c_asset固定完整BOM、各阶段原生分母、暴露/寿命及全历史替换。只纳入实际独立范围实例；不存在须有证据，合同内含来源不得重复同一对象阶段。 真正终结零暴露实例按c_asset原授权采购数量分支处理，不虚构设备小时。

- 选定流：照明灯具的完整生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_light_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：

###### 通风风扇的完整生命周期供给（`fan_life`）

对象实例生命周期等效量，不是当期采购量：c_asset固定完整BOM、各阶段原生分母、暴露/寿命及全历史替换。只纳入实际独立范围实例；不存在须有证据，合同内含来源不得重复同一对象阶段。 真正终结零暴露实例按c_asset原授权采购数量分支处理，不虚构设备小时。

- 选定流：通风风扇的完整生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_fan_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：

###### 人工库存推车的完整生命周期供给（`trolley_life`）

对象实例生命周期等效量，不是当期采购量：c_asset固定完整BOM、各阶段原生分母、暴露/寿命及全历史替换。只纳入实际独立范围实例；不存在须有证据，合同内含来源不得重复同一对象阶段。 真正终结零暴露实例按c_asset原授权采购数量分支处理，不虚构设备小时。

- 选定流：人工库存推车的完整生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_trolley_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：

###### 接收检验秤的完整生命周期供给（`balance_life`）

对象实例生命周期等效量，不是当期采购量：c_asset固定完整BOM、各阶段原生分母、暴露/寿命及全历史替换。只纳入实际独立范围实例；不存在须有证据，合同内含来源不得重复同一对象阶段。 真正终结零暴露实例按c_asset原授权采购数量分支处理，不虚构设备小时。

- 选定流：接收检验秤的完整生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_balance_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：

###### 可重复使用称量容器的完整生命周期供给（`weighing_bin_life`）

对象实例生命周期等效量，不是当期采购量：c_asset固定完整BOM、各阶段原生分母、暴露/寿命及全历史替换。只纳入实际独立范围实例；不存在须有证据，合同内含来源不得重复同一对象阶段。 真正终结零暴露实例按c_asset原授权采购数量分支处理，不虚构设备小时。

- 选定流：可重复使用称量容器的完整生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_weighing_bin_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：

###### 干式泄漏收集吸尘设备的完整生命周期供给（`vacuum_life`）

对象实例生命周期等效量，不是当期采购量：c_asset固定完整BOM、各阶段原生分母、暴露/寿命及全历史替换。只纳入实际独立范围实例；不存在须有证据，合同内含来源不得重复同一对象阶段。 真正终结零暴露实例按c_asset原授权采购数量分支处理，不虚构设备小时。

- 选定流：干式泄漏收集吸尘设备的完整生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_vacuum_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：

### 过程：电信可用服务（`network`）

#### 输入

##### 产品流

###### 零售电信连接可用服务（`connection_hour`）

按c_network通过实际预留端点秒分配的真实连接小时标量；远程来源只有有精确证据时才排除已单列本地路由/设备/电力阶段。

- 选定流：零售电信连接可用服务
- 流属性/单位：时间 / h
- 数量规则：CONNECTION_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_network`
- 来源：

### 过程：具名零售支持服务（`support`）

#### 输入

##### 产品流

###### 商户原始付款授权尝试（`payment_attempt`）

按c_support及冻结已签发商业目的行，计数真实原始授权尝试，含被拒/取消/未执行尝试；重试为实际不同尝试，不是复制发票行。

- 选定流：商户原始付款授权尝试
- 流属性/单位：物品数量 / Item(s)
- 数量规则：PAYMENT_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 预留行政人员容量服务（`admin_capacity`）

同一人员容量时钟的实际合同人员小时，含有证据的实际消耗非执行预留，处理与空闲阶段互斥。原生人员小时按c_job与环境向量分开。

- 选定流：预留行政人员容量服务
- 流属性/单位：时间 / person*h
- 数量规则：ADMIN_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 预留零售表面清洁服务（`cleaning_reservation`）

实际完整任务原始预订正值预留表面m2，独立于实际作业/完成表面及执行成功；完整实际来源阶段按c_support及c_job，包含失败资源。

- 选定流：预留零售表面清洁服务
- 流属性/单位：面积 / m2
- 数量规则：CLEAN_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 一个实际在场员工班次的卫生设施可用服务（`staff_sanitary`）

不同人员/实际班次原件按c_support使用固定完整班次分配窗口及事先预留互斥目的时间；单次如厕为子事件，不新建一个班次。

- 选定流：一个实际在场员工班次的卫生设施可用服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：STAFF_SAN_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 一次实际客户到店的卫生设施可用服务（`visitor_sanitary`）

一个实际客户入场至出场访问是固定原件及完整分配窗口；冻结互斥完整图包括购物/咖啡馆/其他目的，不把一次访问完整复制到各SKU。

- 选定流：一次实际客户到店的卫生设施可用服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：VISITOR_SAN_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 原始零售质量控制请求（`qa_job`）

仅计实际已签发原始零售质控请求；首次真实预留/申请独立于签发、样品、结果或成功，作为资源历史起点。真实重复为子阶段，除非实际新签发请求。已签发计数0时，c_job仍通过直接原生分支保留实际已耗资源。

- 选定流：原始零售质量控制请求
- 流属性/单位：物品数量 / Item(s)
- 数量规则：QA_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 原始干态肥料围堵收集请求（`incident_job`）

计实际已签发干式围堵请求，含实际吸附物/防护用品/工具及至载体封闭待发运的清理。签发前已耗资源在实际签发计数0时仍按c_job保留；只有确切阶段证明时才排除独立范围吸尘器寿命/电力及运输/处理。

- 选定流：原始干态肥料围堵收集请求
- 流属性/单位：物品数量 / Item(s)
- 数量规则：INCIDENT_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

### 过程：失败保管、废物及处理（`residual`）

#### 输入

##### 产品流

###### 颗粒NPK肥料污染固体废物载体的完整处理服务（`treat_fertilizer_carrier`）

原生服务标量为与该单一载体匹配、不同的实际完全处理原始处理前入口kg。c_waste固定完整/部分阶段范围及所有剩余完成U份额；发运/接收本身不够。

- 选定流：颗粒NPK肥料污染固体废物载体的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_fertilizer_carrier_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 废弃瓦楞运输纸箱载体的完整处理服务（`treat_carton_carrier`）

原生服务标量为与该单一载体匹配、不同的实际完全处理原始处理前入口kg。c_waste固定完整/部分阶段范围及所有剩余完成U份额；发运/接收本身不够。

- 选定流：废弃瓦楞运输纸箱载体的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_carton_carrier_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 废弃小票纸供应残余载体的完整处理服务（`treat_thermal_carrier`）

原生服务标量为与该单一载体匹配、不同的实际完全处理原始处理前入口kg。c_waste固定完整/部分阶段范围及所有剩余完成U份额；发运/接收本身不够。

- 选定流：废弃小票纸供应残余载体的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_thermal_carrier_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 原始部分废物操作请求（`partial_waste_job`）

仅计真实原始已签发共同操作请求，绝不按载体克隆。c_waste固定合格完整质量时间轨迹及原生资源恢复；实际接收前/无载体/签发前资源在签发计数0时仍按DIRECT_NATIVE_RESOURCE保留。之后完整内含时替换每原始来源历史。

- 选定流：原始部分废物操作请求
- 流属性/单位：物品数量 / Item(s)
- 数量规则：PARTIAL_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

#### 输出

##### 产品流

###### 向供应商退回的完整密封准入颗粒NPK肥料原盒（`supplier_return`）

仅为实物保管转移附属记录，不是第二次特征化商品供给。实际事件/接收人/状态与W/I责任按c_goods独立保留；本卡从不证明T或完整处理。

- 选定流：向供应商退回的完整密封准入颗粒NPK肥料原盒
- 流属性/单位：物品数量 / Item(s)
- 数量规则：RETURN_COUNT_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 外部接收者持有的内含剩余颗粒NPK肥料的损坏原盒载体（`external_damaged`）

仅为实物保管转移附属记录，不是第二次特征化商品供给。实际事件/接收人/状态与W/I责任按c_goods独立保留；本卡从不证明T或完整处理。

- 选定流：外部接收者持有的内含剩余颗粒NPK肥料的损坏原盒载体
- 流属性/单位：质量 / kg
- 数量规则：EXTERNAL_KG_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

##### 废物流

###### 颗粒NPK肥料污染固体废物载体（`fertilizer_carrier`）

扣除外部称量容器皮重后的实际直接发运净kg，具完整实际组成/状态/接收准入。c_waste保留独立接收/完成份额及实物退回；当前保留库存不再从直接发运量重复扣除。

- 选定流：颗粒NPK肥料污染固体废物载体
- 流属性/单位：质量 / kg
- 数量规则：DISPATCH_fertilizer_carrier_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 废弃瓦楞运输纸箱载体（`carton_carrier`）

扣除外部称量容器皮重后的实际直接发运净kg，具完整实际组成/状态/接收准入。c_waste保留独立接收/完成份额及实物退回；当前保留库存不再从直接发运量重复扣除。

- 选定流：废弃瓦楞运输纸箱载体
- 流属性/单位：质量 / kg
- 数量规则：DISPATCH_carton_carrier_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 废弃小票纸供应残余载体（`thermal_carrier`）

扣除外部称量容器皮重后的实际直接发运净kg，具完整实际组成/状态/接收准入。c_waste保留独立接收/完成份额及实物退回；当前保留库存不再从直接发运量重复扣除。

- 选定流：废弃小票纸供应残余载体
- 流属性/单位：质量 / kg
- 数量规则：DISPATCH_thermal_carrier_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

### 过程：未内含零售运输（`transport`）

#### 输入

##### 产品流

###### 接收后未内含的载货道路运输（`loaded_transport`）

经c_transport逐模式匹配各层后的实测标量活动量，以自身服务方B/D独立展开。仅排除a_route证明已内含的责任阶段；载重或道路距离为零从不证明无空车/带动力静止活动。

- 选定流：接收后未内含的载货道路运输
- 流属性/单位：运输活动 / t*km
- 数量规则：LOADED_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：

###### 接收后未内含的空车道路行驶（`empty_transport`）

经c_transport逐模式匹配各层后的实测标量活动量，以自身服务方B/D独立展开。仅排除a_route证明已内含的责任阶段；载重或道路距离为零从不证明无空车/带动力静止活动。

- 选定流：接收后未内含的空车道路行驶
- 流属性/单位：运输活动 / vehicle*km
- 数量规则：EMPTY_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：

###### 接收后未内含的车辆带动力静止服务（`idle_transport`）

经c_transport逐模式匹配各层后的实测标量活动量，以自身服务方B/D独立展开。仅排除a_route证明已内含的责任阶段；载重或道路距离为零从不证明无空车/带动力静止活动。

- 选定流：接收后未内含的车辆带动力静止服务
- 流属性/单位：运输活动 / vehicle*h
- 数量规则：IDLE_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_pool | 所有清单行 | 在结果出现前冻结同一配置分店报告池h及original_ID总体。失败/零销售批次、闭店/空闲区间和重复工作均保留在该池。Q_h为最终有效、完整密封且符合资格验收的不同original_ID数，每原包最多一次；退款/折价本身不改变Q。实际撤销验收时，修订原池/版本的Q及所有相关分子/去向/历史；仅实物退回不撤销有效验收。整个Q=0池保留原始来源且不能归一化，不得删除或转入成功池。 |  |
| a_sources | 所有清单行 | 各互斥来源阶段x按各自单位恢复为R_x=a_x*B_x/D_x，或当z_x为每同一原生单位且保留原D/版本时，R_x=a_x*z_x。B_x为对应独立、正、有限原生D_x的原始环境交换向量；a_x为标量实测活动量，绝非已展开向量。确切FINAL_OWNER原始份额保留其实际已分配值。以完整原始阶段/来源守恒证明B_all=B_unassigned+sum_allh B_exact_h。只有未分配部分承受剩余来源→托运→事件→目的责任人份额；只跳过有证明已应用的层，变量标成目标不算证明。按c_complete汇总兼容交换/属性/单位的原始分子，再除Q一次。 |  |
| a_drivers | 所有清单行 | 优先使用实测直接拆分：q_h=q_direct_h+q_shared*a_h。正的共享来源必须使用固定、同阶段、全受益对象完整有限且与整来源对账的分配驱动量；保留失败/未使用/空闲预留。仅直接或已证明无共享来源时，先省略未定义比率再计算；禁止0*未定义。共享范围/驱动量未知即不完整。场地设施公用量采用互斥服务地面m2*s；设备运行采用预留实物设备容量*s；当期销售或名义功率/产品额定值不可替代。不同驱动单位不得相加。 |  |
| a_route | loaded_transport; empty_transport; idle_transport | 展开前为每一实际原始运输阶段指定唯一归属：ORIGINAL_I归原商品W/I；ASSET_SOURCE归完整对象V后再作寿命分配；JOB_SOURCE归原服务任务；PACKING_SOURCE归原纸/纸箱/袋；或真正未内含的接收后RETAIL运输。已内含原生活动记录仅作QA，不再在运输卡展开。不同服务商不能证明阶段互斥。保留实际阶段/区间/来源ID及已应用层证据；每个剩余层按c_transport。 |  |
| a_no_credit | 所有清单行 | 不得自动给避免制造/回收信用，不得将退供应商或废物发运视为处理完成。在接收方确实承担前保留原商品W/I责任。T转移须有签署的持续责任人/系统/来源版本证明，仅移动签收不够。消费者持有的失败商品保留实际状态/接收者/载体证据及F或未决O责任，不自动成为零售商废物。 |  |


## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | retail_service; failed_original | 原始实测账及匹配来源记录 |original_ID; portion_ID; label_region; label_version; GTIN; supplier_fill_kg; full_BOM; nutrient_basis; D_W; B_W; I_activity; D_I; B_I; stage_ID; responsibility; final_acceptance; event_ID; event_class; event_time; physical_holder; complete_configuration; K_open; entry_0to1; exit_1to0; condemn_last; missing_last; K_observed_close; supplier_return_count; external_gross_kg; external_tare_kg; current_carrier_state; recipient_owner; original_pool; version; original_supplier_mass_record_ID; package_photo_ID; branch_address; assortment_record_ID; transaction_channel; customer_purpose; original_request_ID; sample_fate_ID; ambient_logger_ID; zone_ID; timestamp; temperature_C; relative_humidity_percent; configured_cadence_s; observed_dryness; actual_storage_criterion; gap_start; gap_end; calibration_ID; independent_stock_count_ID; goods_ledger_ID; carrier_ledger_ID; original_record_ID; configuration_g_ID; manufacturer_ID; current_recipe_revision; ingredient_ID; ingredient_chemical_identity; ingredient_mass_kg; ingredient_mass_basis; ingredient_source_ID; ingredient_source_version; seaweed_taxon_ID; seaweed_material_state; seaweed_source_ID; nutrient_quantity; nutrient_unit; nutrient_reporting_basis; actual_granulation_route; same_original_prefill_record_ID; pack_component_source_ID; pack_component_native_extent; pack_component_native_D; actual_nominal_fill_kg; complete_recipe_closure_proof_ID; Q_h; CORE_h_x; W_F_h; E_h; EXT_m_h_x; property; unit; EXT_direct_h_x; external_carrier_ID; external_recipient_ID; external_measurement_UTC; external_constituent_set_ID; external_holder_ID; external_balance_ID; external_calibration_ID; external_zero_record_ID; external_net_kg |在供应商发运和本店接收点读取原始标签/批次/实际地区养分声明及报告基准、完整当前供应商配方、确切原包灌装净重记录、完整原初级包装BOM及原生W/I记录。不得从名义重、未开封毛重、SDS组分范围或养分和推断实际填充；同一原包认证质量/BOM缺失即不完整，不暗中允许抽样估算。逐笔记录实际保管/验收/状态事件及原包、子件/份额ID和时间戳；独立实物盘点期初/末及父件存在转换，在对应交接点以经校准毛/皮重仪器称实际失败载体。全期间连续温湿度日志用一个实际记录仪/区域时钟和经响应验证的配置采样节奏、观测值、缺口/时钟/校准及供应商实际储存条件；干燥防霜目测/状态证据独立。不得虚构数值储存限值。独立牺牲质控按请求及实际样品去向，不作客户演示。执行c_goods、a_pool、b_scope；保留实际新包装/旧版冲突。 逐g采完整当前原料身份/质量/基准/来源/版本、实际存在时的海藻身份/状态/来源、造粒/放行、每项养分值/单位/报告基准，以及各初级包装组分来源/原生活动/D。完整配方须与同原件直接灌装记录对账；案例英国氧化物及爱尔兰元素标签不能定义其他地区或完整组成。 Q_h是同一原池Q计数，不是第二分母。按c_complete保留c_goods的W_F_h、c_energy的E_h以及逐property/unit来源分辨CORE_h_x、EXT_m_h_x和互斥EXT_direct_h_x账；它们是相同原来源的派生视图，不是额外测量或贡献。 按c_goods外部载体计量：在真实外部接收者处独立观察每个当前损坏整载体，保留原件/份额/组成ID、相同状态/时刻校准毛重和仅外部托具皮重、零检及当前版本替换；不扣保留纸盒/内衬/内容物，不再乘原配方kg。 | 原包/事件计数为Item(s)；内容物/包装/载体为kg；温度degC及相对湿度%RH；时间戳s；各B交换单位及对应原生D | 每次原包接收、移动、验收/状态变化和采样；独立期初/末盘点；连续配置记录节奏 | 事先冻结池及完整原包历史和所有迟到修正 | 供应商发运、本店接收区、实际储存/货架/收银及每个实际外部持有人 | 每参考流 | 可追溯标签及批次/BOM记录、独立盘点/称重、校准、缺口闭合、签署验收/责任证据 |
| cp_energy | retail | electricity | 原始实测账及匹配来源记录 | meter_ID; source_ID; interval_start; interval_end; mode; mean_W; delta_s; parent_contains_submeter; direct_MJ; active_MJ; idle_MJ; facility_MJ; reserved_device_capacity_s; all_reserved_device_capacity_s; served_floor_m2_s; all_served_floor_m2_s; included_stage_ID; source_owner; original_pool; version; calibration_ID; gap_start; gap_end; meter_segment_ID; segment_meter_ID; segment_open_utc; segment_close_utc; raw_open_kWh; raw_close_kWh; correction_open_kWh; correction_close_kWh; boundary_event_ID; boundary_event_type; before_meter_ID; after_meter_ID; before_last_raw_kWh; after_first_raw_kWh; before_last_correction_kWh; after_first_correction_kWh; before_last_utc; after_first_utc; register_calibration_proof; logger_interval_ID; logger_mean_raw_W; logger_correction_W; logger_start_utc; logger_end_utc; disjoint_gap_logger_proof | 读取同表无复位连续段初/末原读数、带符号真实减指示校准修正及UTC；每复位/换表独立记实际前末/后初值、新旧ID与UTC，不跨表相减。实际已覆盖缺口用互斥合格记录器区间，或该区间独占仅记录器模式；保留原均W、带符号修正、起止和实际时长。按c_energy精确一次换算及全受益来源分配。 | kWh原始/校准读数及带符号修正；UTC/s连续段时钟；W原始/修正记录均值；MJ；endpoint*s/m2*s/GB*s/m3*s来源驱动量 | 每表计区间/复位及每配置记录区间 | 完整营业/闭店/空闲/维护池区间 | 所有直接/共享/房东服务的零售回路 | 每参考流 | 表号/时钟/校准、接线证据、完整驱动量及来源对账 |
| cp_packing | packing | carton_source; receipt_paper; receipt_core; receipt_wrap | 原始实测账及匹配来源记录 | source_ID; original_source_m0_kg; actual_BOM; B_source; D_source; native_extent; native_unit; inbound_activity; inbound_B; inbound_D; W_exclusion_proof; container_ID; first_open_time; pre_open_loss_time; reserved_original_ID; reserved_count_target; reserved_count_all; roll_ID; core_kg; wrapper_kg; segment_ID; segment_gross_kg; holder_tare_kg; segment_area_m2; uniformity_samples_kg; uniformity_samples_m2; uniformity_uncertainty; print_job_ID; line_ID; line_rectangle_m2; exclusive_blank_cut_m2; shared_blank_cut_m2; all_line_rectangle_m2; source_state; current_reference_portion_kg; cumulative_final_exports_kg; confirmed_missing_kg; print_energy_source_ID; original_owner; original_pool; version; component_ID; component_material; component_BOM; component_B; component_D; component_native_extent; source_component_mode; original_baseline_segment_kg; original_baseline_segment_ID; original_baseline_time; assigned_original_area; all_original_area; reserved_paper_area_target_m2; all_reserved_paper_area_m2; component_first_open_time; component_pre_open_loss_time; complete_roll_vector_conservation | 在实际原始接收时保留完整同状态来源/BOM/原生制造及入场记录。以经校准毛/皮重称完整纸箱/卷纸净纸，排除外部容器/纸芯/外包材；跨期跟踪实际来源ID及互斥当前/累计状态。首次开箱在结果出现前保留全部实际已装原包ID预留。每实际打印任务称各纸段净kg，或先以代表性纸段重量/面积和不确定度独立证明实际同卷质量/面积均匀性，再作面积换算；记录完整互斥打印/空白/裁切几何及失败打印。按c_packing独立对账库存和首次使用，不只读发票。 | kg；m2；Item(s)预留计数；各来源/阶段原生活动单位及B交换单位 | 每原始来源、领用/首次开箱/打印/丢弃/转移及独立截止库存 | 全部受益期间的完整原始来源历史 | 实际接收店、收银打印机及实际持有/接收者 | 每参考流 | 同来源完整BOM、使用时实际均匀性测试、经校准重量和尺寸、来源守恒 |
| cp_capital | capital | premises_life; rack_life; counter_life; pos_life; router_life; camera_life; nvr_life; logger_life; light_life; fan_life; trolley_life; balance_life; weighing_bin_life; vacuum_life | 原始实测账及匹配来源记录 |asset_ID; instance_ID; model; full_BOM; n_a; source_ID; stage_ID; activity_stage; native_unit_stage; B_stage; D_stage; source_mode; original_owner; included_stage_ID; geometry_polygon; void_area_m2; deck_area_m2; counter_top_m2; floor_area_m2; availability_start; availability_end; reserved_capacity_s; all_reserved_capacity_s; measured_exposure_h; expected_life_h; actual_allhistory_exposure; retired_at; old_V; new_V; old_f; new_f; original_Q; original_pool; version; weighing_state; treatment_completion; calibration_ID; reserved_processing_s; endpoint_reserved_s; frozen_FOV_m2_s; reserved_storage_GB_s; bytes_unit; simultaneous_served_union_m2_s; reserved_cargo_m3_s; reserved_platform_m2_s; reserved_bin_m3_s; reserved_cleanup_m2_s; terminal_zero_exposure_proof; procurement_authorization_ID; procurement_authorized_utc; procurement_original_line_ID; procurement_original_owner; procurement_original_purpose; procurement_original_pool; procurement_reserved_quantity_Item; all_procurement_reserved_quantity_Item; actual_ordered_instance_count; procurement_quantity_unit; procurement_map_conservation; exposure_branch; old_exposure_branch; old_procurement_map; new_procurement_map; e_a_h; L_a |安装/首次使用时盘点每实际对象实例和完整BOM/来源范围；测量真实建筑多边形/空洞/货架板/柜台几何，或一个实物设备可用时钟，含全部实际互斥直接/共享预留及空闲/失败。组合记录仪通道共享一个实际设备时间轴。取得同暴露单位独立有据预期寿命，绝不从额定功率或商品销量推断。读取制造、安装/入场、修理/维护及实际终端去向完整原始阶段原生活动/B/D或确切责任原记录；按c_asset采每新事件和全历史新旧版本。即使扣其皮重/公用量，称量容器/秤/吸尘器和灯具来源仍须覆盖。 独立审全可用/预留/备用历史，区分正暴露和真正终结E0。后者读取实际不可变下单前同实例签署采购目的数量Item(s)，具全部责任图并与实际下单一个实例求和一致、来源/行/时间及完整新旧历史；不得损失后虚构小时或分配。 e_a_h和L_a为c_asset中该实例实测责任暴露量及同基准完整预期寿命的精确别名，不增加对象数或时钟。 | Item(s)实物实例；m/m2几何；h实物设备；m2*h几何暴露；s处理/端点时钟；m2*s视场/服务面积/秤台/清理驱动量；GB*s储存预留；m3*s货舱/容器预留；各阶段原生单位/D及B交换单位；Item(s)实际下单/预留采购数量；无量纲分支/份额 | 每安装、使用/预留区间、维护、寿命/BOM修订和退役 | 整个实际预期生命周期及全部历史受益对象；最终实际退役闭合E | 界定建筑/货架板/台面及全部具名实际设备/服务商/终端接收者 | 每参考流 | 实测几何/时钟/校准、完整实例/BOM/阶段、新旧全历史份额账及终端证明 |
| cp_network | network | connection_hour | 原始实测账及匹配来源记录 |connection_ID; source_ID; interval_start_s; interval_end_s; direct_j_h; shared_hours_j; reserved_endpoint_ID; r_j_h; all_r_j; D_j; B_j; native_unit; exact_owner_raw; included_stage_ID; original_pool; version; job_ID; original_request_time; original_reservation_time; original_purpose; D_job; all_direct_originals; all_shared_originals; stage_ID; stage_state; measured_stage_activity; stage_native_unit; B_stage; D_stage; applied_layers; exact_owner_ID; B_job_unassigned; B_job_all; original_Q; source_clock_start; source_clock_end; consumption_evidence; scope_BOM; resource_reservation_ID; source_event_ID; request_issued_flag; issued_request_ID; issued_request_utc; issuance_coverage_proof; source_extent_mode; actual_processing_capacity_s; all_actual_processing_capacity_s; observed_consumed_start_utc; observed_consumed_end_utc; frozen_reserved_capacity_time; all_frozen_reserved_capacity_time; layer_actual_processing_capacity_s; all_layer_actual_processing_capacity_s; layer_reserved_capacity_time; all_layer_reserved_capacity_time; direct_stage_raw; old_direct_stage_raw; new_count_contract_stage_raw; source_extent_conservation; replacement_delta; source_hours_j |读取原连接起止及实际服务方连接小时范围/原生D/B。独立记录全部实际预留端点连接时间戳，含失败/空置/闭店预留；测直接归属与未分配物理来源区间，不重复时钟。核实远程范围与精确本地资本/电力排除、c_network及c_job确切责任守恒。 独立读取实际签发与预留/申请覆盖。记录原来源事件/预留ID、已签发标志/计数/UTC，以及无签发请求时仍实际执行或消耗非执行的原生时钟/范围。按c_job拆COUNT_CONTRACT与DIRECT_NATIVE_RESOURCE阶段集合，采完整同阶段全责任处理或冻结已消耗容量时间图、确切责任/已应用层、原生B/D及新旧替换守恒。 source_hours_j为c_network中同一实物区间(end_s-start_s)/3600，由这些原时钟派生一次，不是第二连接。 | 连接h；端点预留s；各来源原生活动单位/D及环境交换单位 | 每实际连接/预留/来源阶段区间及合同修订 | 完整原服务方区间及含空闲的池历史 | 实际远程服务商与本地端点 | 每参考流 | 服务商原单位/范围、时钟及完整端点图/来源阶段对账 |
| cp_support | support | payment_attempt; admin_capacity; cleaning_reservation; staff_sanitary; visitor_sanitary; qa_job; incident_job | 原始实测账及匹配来源记录 |attempt_ID; issued_line_ID; line_issue_time; commercial_purpose; target_line_count; all_line_count; request_ID; child_attempt_ID; staff_ID; person_shift_ID; visit_ID; ingress_time; egress_time; shift_start; shift_end; original_booking_surface_m2; reserved_surface_target_m2; all_reserved_surface_m2; worked_surface_m2; completed_surface_m2; purpose_start; purpose_end; reserved_target_s; all_reserved_s; full_clock_s; direct_native; shared_native; native_unit; D_job; all_owner_original_count; stage_activity; stage_native_unit; B_stage; D_stage; B_job_unassigned; B_job_exact_h; scope_BOM; presence_proof; original_pool; version; request_issued_flag; issued_request_ID; issued_request_utc; issuance_coverage_proof; resource_reservation_ID; source_extent_mode; job_ID; source_ID; original_request_time; original_reservation_time; original_purpose; all_direct_originals; all_shared_originals; stage_ID; stage_state; measured_stage_activity; applied_layers; exact_owner_ID; exact_owner_raw; B_job_all; original_Q; source_clock_start; source_clock_end; consumption_evidence; source_event_ID; actual_processing_capacity_s; all_actual_processing_capacity_s; observed_consumed_start_utc; observed_consumed_end_utc; frozen_reserved_capacity_time; all_frozen_reserved_capacity_time; layer_actual_processing_capacity_s; all_layer_actual_processing_capacity_s; layer_reserved_capacity_time; all_layer_reserved_capacity_time; direct_stage_raw; old_direct_stage_raw; new_count_contract_stage_raw; source_extent_conservation; replacement_delta; q_job_h |在结果前读取实际原始不可变付款尝试/已签发行、人员容量时钟、清洁预订和预留表面、人员班次、到店入/出及原始质控/事故请求。在来源签发时冻结实际全目的完整互斥预留，再独立观察完整时钟、作业/完成结果及实际执行/消耗非执行来源范围和原生B/D。独立于目标分配计实际全责任原始D。卫生员工完整班次与访客完整访问窗口为不同合同；不存在须完整设施/服务证明，未知仍不完整。无结果时仍采日常质控/事故样品/载体去向及全部真实仪器/资源；仅凭发票/标题不声称完整服务合同。剩余任务份额之前，原始来源按c_support/c_job及匹配物理运输/处理/寿命方法。 独立读取实际签发与预留/申请覆盖。记录原来源事件/预留ID、已签发标志/计数/UTC，以及无签发请求时仍实际执行或消耗非执行的原生时钟/范围。按c_job拆COUNT_CONTRACT与DIRECT_NATIVE_RESOURCE阶段集合，采完整同阶段全责任处理或冻结已消耗容量时间图、确切责任/已应用层、原生B/D及新旧替换守恒。 q_job_h为c_support/c_job下每个实际来源原生标量；各自服务/单位/来源归属独立保留，不把人员小时、面积和计数相加，也不当环境向量。 | Item(s)尝试/行/班次/访问/请求；person*h行政容量；m2预留/作业表面；s目的/处理/容量时钟；各原来源原生单位/D及B交换单位 | 每原始签发/预留/事件/阶段及完整班次/访问/来源时钟区间 | 完整原任务、全受益目的及之后修正历史 | 实际商店/服务商/辅助设施及实际质控/事故接收者 | 每参考流 | 冻结实际目的图、来源时钟/BOM/原生单位合同、完整向量及全责任D守恒 |
| cp_residual | residual | supplier_return; external_damaged; fertilizer_carrier; treat_fertilizer_carrier; carton_carrier; treat_carton_carrier; thermal_carrier; treat_thermal_carrier; partial_waste_job | 原始实测账及匹配来源记录 |carrier_ID; carrier_class; portion_ID; source_ID; constituent_state; receiver_admission; consignment_ID; attempt_ID; return_ID; event_ID; event_time; D_gross_kg; D_holder_tare_kg; R_gross_kg; R_holder_tare_kg; unique_original_U_kg; completion_stage_ID; completed_source_set; direct_target_dispatch_kg; source_portion_kg; all_source_portion_kg; held_open; actual_condemned_kg; actual_returned_kg; actual_dispatch_kg; actual_sample_exit_kg; confirmed_missing_kg; held_observed_close; retained_portion_ID; event_free_proof; start_gross_kg; start_tare_kg; end_gross_kg; end_tare_kg; state_start_time; state_end_time; job_ID; D_job; all_owner_original_count; stage_ID; entry_time; exit_time; split_merge_ID; mass_sample_kg; sample_time; qualified_cadence_s; response_proof; gap_start; gap_end; mass_time_integral_kg_s; layer_completed_U_kg; all_layer_completed_U_kg; layer_mass_time_kg_s; all_layer_mass_time_kg_s; reserved_capacity_time; all_reserved_capacity_time; actual_stage_activity; stage_native_unit; B_stage; D_stage; B_job_unassigned; B_job_exact_h; assigned_scope; applied_layers; original_pool; original_Q; version; calibration_ID; direct_original_request_count; shared_original_request_count; prerequest_target_reserved_handling_capacity_s; all_prerequest_reserved_handling_capacity_s; integral_mode; instrument_configuration_ID; firmware_algorithm_ID; gross_raw_kg_i; external_holder_tare_kg_i; zero_drift_kg_i; mass_calibration_correction_kg_i; mass_calibration_object_ID; mass_calibration_range_kg; device_time_s_i; reference_utc_i; clock_rate_ratio; clock_offset_s; response_lag_s; clock_pair_start; clock_pair_end; lag_challenge_proof; affine_clock_qualification; integral_segment_ID; J_net_open; J_net_close; cumulative_integral_unit; reset_before_counter; reset_after_counter; reset_utc; event_boundary_sample_before_ID; event_boundary_sample_after_ID; qualification_challenge_profile; heldout_integral_recovery; declared_J_error_budget; qualified_max_gap_s; qualified_clock_lag_bound_s; sample_uncertainty_kg; J_uncertainty_kg_s; redundant_channel_ID; redundant_channel_raw_sample; substituted_interval_ID; interval_coverage_proof; layer_J_stage_p_kg_s; all_layer_J_stage_p_kg_s; source_extent_mode; issuance_coverage_proof; request_issued_flag; issued_request_ID; issued_request_utc; resource_reservation_ID; source_extent_conservation; replacement_delta; original_request_time; original_reservation_time; original_purpose; native_unit; all_direct_originals; all_shared_originals; stage_state; measured_stage_activity; exact_owner_ID; exact_owner_raw; B_job_all; source_clock_start; source_clock_end; consumption_evidence; scope_BOM; source_event_ID; actual_processing_capacity_s; all_actual_processing_capacity_s; observed_consumed_start_utc; observed_consumed_end_utc; frozen_reserved_capacity_time; all_frozen_reserved_capacity_time; layer_actual_processing_capacity_s; all_layer_actual_processing_capacity_s; layer_reserved_capacity_time; all_layer_reserved_capacity_time; direct_stage_raw; old_direct_stage_raw; new_count_contract_stage_raw; supplier_return_count; external_gross_kg; external_tare_kg; recipient_owner; responsibility; original_ID; goods_ledger_ID; carrier_ledger_ID; original_record_ID; external_carrier_ID; external_recipient_ID; external_measurement_UTC; external_constituent_set_ID; external_holder_ID; external_balance_ID; external_calibration_ID; external_zero_record_ID; external_net_kg |在每原载体来源/发运/接收/退回/完成点，以同状态识别实测毛重和外部容器皮重。独立测接收入量及实际完全完成的原始份额，不由签收推U。跟踪实际载体谱系与独立期初/末待处理库存；无事件同一保留份额初/末实测及时间决定观测状态变化项，不由闭合反解。部分来源积分须在实际进/出/拆/并/事件边界及全过程固定经响应验证节奏观察经校准份额重量，保留时间戳缺口/不确定度及全责任同阶段质量时间图。接收前/非执行资源时钟及因果预留独立观测。读取真实原始共同操作请求和完整/原生B/D及执行/消耗范围，拒绝克隆请求ID。每载体须签署实际组成/状态准入及完整处理证明；未知/部分完成独立保留。c_waste/c_goods/c_job固定归属和历史。 独立读取实际签发与预留/申请覆盖。记录原来源事件/预留ID、已签发标志/计数/UTC，以及无签发请求时仍实际执行或消耗非执行的原生时钟/范围。按c_job拆COUNT_CONTRACT与DIRECT_NATIVE_RESOURCE阶段集合，采完整同阶段全责任处理或冻结已消耗容量时间图、确切责任/已应用层、原生B/D及新旧替换守恒。 每部分份额/阶段保留实际毛/皮/零点/校准序列及净算法/固件、参考/设备配对时钟、独立合格时钟速率/偏移/lag及事件前后边界观测。按c_waste选择互斥完整区间的合格无复位净仪器积分或修正样本梯形。使用前验证实际动态质量/时间挑战和留出回收/误差/节奏/最大缺口；仅合格同容器冗余通道插值可重构缺失边界样本，保留原替代数据且无重叠。单接收重量或库存端点不能建立阶段轨迹。 按c_goods外部载体计量：在真实外部接收者处独立观察每个当前损坏整载体，保留原件/份额/组成ID、相同状态/时刻校准毛重和仅外部托具皮重、零检及当前版本替换；不扣保留纸盒/内衬/内容物，不再乘原配方kg。 | kg实际发运/退回/接收/原U/库存/份额；Item(s)原始请求/退货；s/h阶段时钟；kg*s部分积分；capacity*time预留；各B交换单位及对应原生D；kg毛/皮/零点/带符号修正；设备/参考s及UTC；无量纲时钟速率；s偏移/lag/最大缺口；kg*s累积/原始/修正J及不确定度；kg*s_device累积积分与kg*s_reference修正J分开 | 每实物事件/来源阶段和配置部分质量时间节奏；独立期初/末库存；每进/出/拆/并紧前/紧后边界及合格轨迹节奏，全部复位/缺口/冗余区间 | 原载体/请求至核实完成的全历史及每退回/修订 | 实际商店、外部商品持有人、运输方、处理前接收及最终处理点 | 每参考流 | 经校准独立交接点、签署准入/完成、不同份额图、完整/部分阶段对账及带符号残差 |
| cp_transport | transport | loaded_transport; empty_transport; idle_transport | 原始实测账及匹配来源记录 | source_ID; trip_ID; leg_ID; consignment_ID; event_ID; original_purpose_owner; assigned_scope; actual_assigned_activity; applied_layers; mode; native_activity; native_unit; B_provider; D_provider; allowable_payload_kg; vehicle_loaded_kg; vehicle_tare_kg; cargo_gross_kg; provider_matched_kg; disjoint_excluded_kg; cargo_geometry_m; binding_capacity_unit; reservation_ID; frozen_reserved_c; all_reserved_c; measured_km; powered_idle_s; layer_matching_driver; all_layer_matching_driver; stage_ID; contained_owner; calibration_ID; original_pool; version; weighing_mode; weighing_ID; scale_ID; raw_weight_kg; zero_reading_kg; calibration_correction_kg; loaded_weighing_utc; tare_weighing_utc; vehicle_configuration_ID; loaded_noncargo_object_ID; tare_noncargo_object_ID; loadedtime_noncargo_kg; taretime_noncargo_kg; external_nontravelling_holder_tare_kg; travelling_component_ID; provider_matched_component_kg; disjoint_excluded_component_kg; component_state; provider_payload_basis; weighing_uncertainty_kg; bay_geometry_ID; cell_ID; geometry_observed_utc; bay_vertices_m; cargo_cell_vertices_m; required_clearance_m3; internal_accessible_void_m3; outer_bay_m3; fixed_intrusion_m3; provider_matched_occupied_m3; disjoint_excluded_occupied_m3; accessible_unoccupied_void_m3; occupied_volume_m3; geometry_uncertainty_m3; binding_capacity_qualification; layer_occupied_m3; all_layer_occupied_m3 | 在两个实际UTC测正确原始/零点/校准重量、对象ID及车辆运行配置。仅互斥采用CARGO_WEIGH或VEHICLE_PAIR，具独立装载/空车时非货物对象质量，并按c_transport明确相减。实测货物组件与实际服务方匹配及互斥排除集合对账。任何经证体积限制路线测实际装载/货舱/单元顶点、侵入物、不可用间隙和可用空隙。冻结全受益发车前实际匹配kg或m3预留，读实际路线/空车km及带动力静止时钟；保留每剩余同模式层驱动量、实际已归属范围及原生B/D/阶段证明。 | kg载荷；m/m3几何；km；s；t*km；vehicle*km；vehicle*h；kg*km或m3*km；kg*s或m3*s；各服务方原生D/B交换单位 | 每实际车程/分段/装货/预留/带动力静止区间及修订 | 全部原责任事件，含失败及逆向分段 | 实际实测路线/来源车辆及全部受益托运/责任人 | 每参考流 | 秤/时钟/GPS校准、限制容量证明、服务方单位/阶段图及各层完整闭合 |


### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_goods | retail_service; failed_original; supplier_return; external_damaged |独立保留不可变original_ID及子件/份额portion_ID账。每个原包记录供应商实际完整填充/BOM/实际地区标签养分报告基准，以及原W=(1 Item(s)/D_W)*B_W，互斥I按自身活动/D_I恢复。不以名义1.5 kg代替，也不推断完整组成。当前责任为单选S/F/T/O：S为最终有效验收；F为实际本店负责的失败原包；T为经证实持续外部/内部责任人；O为无论何处持有的未决责任；和=1。N_F_h=sum original F；W_F_h=sum_F(W+I)；N_F_h>0时本输入数量N_F_h/Q_h、背景W_F_h/N_F_h，只展开W_F_h一次；穷尽证明N_F_h=0时同时省略两者，不作0/0。Q_h=最终有效、完整合格原包的不同数量。实物累计交付计unique(original_ID,event_ID)，包含从未验收的出库；财务/状态编辑不是移动。从供应商接收、内部入/出、客户交付、客户退回、退供应商为明确类别；汇总时匹配内部ID抵消。店内商品父件存在是尚有任何实际未丢弃商品子件，不等于完整配置：K_pred=K_open+entry_0to1-exit_1to0-condemn_last-missing_last；实物进出转换、最后子件报废和经确认最后子件缺失是互斥事件类。K_residual=K_observed_close-K_pred，正值为未解释增加/负值为未解释短缺，不得强迫闭合。子件质量与整载体kg独立；已离店原包不因无移动F再扣一次。日常牺牲原包只成为F一次；实际样品/待处理载体移动不重复扣原包。按a_pool替换撤销验收的原历史；重售或破损后代不再次制造。实际密封退供应商计数与当前外部损坏载体kg仅作保管转移QA，须有真实接收者/状态及持续责任。 EXTERNAL_KG_h为独立实测当前外部持有损坏原件整载体，包含实际剩余肥料和附着原包装，不是仅内容物质量。在实际外部接收者/时刻记录external_carrier_ID/original_ID/portion_ID/状态及完整组成集合；external_net_kg=external_gross_kg-external_tare_kg，其中external_tare_kg仅为独立实测外部称量托具，绝不扣仍保留的原纸盒/内衬/内容物。保留同托具/状态/时刻经校准天平及零检证据；一体秤盘不再算皮重。EXTERNAL_KG_h按确切责任人/池/版本对每个不同当前实物载体仅求和一次，替换旧状态记录而不累计多次观察。原配方来源kg、载体kg、实际外部保管、丢弃及S/F/T/O各自独立；该附属记录不增加环境向量、处理或制造质量。 |original_ID; portion_ID; label_region; label_version; GTIN; supplier_fill_kg; full_BOM; nutrient_basis; D_W; B_W; I_activity; D_I; B_I; stage_ID; responsibility; final_acceptance; event_ID; event_class; event_time; physical_holder; complete_configuration; K_open; entry_0to1; exit_1to0; condemn_last; missing_last; K_observed_close; supplier_return_count; external_gross_kg; external_tare_kg; current_carrier_state; recipient_owner; original_pool; version; Q_h; external_carrier_ID; external_recipient_ID; external_measurement_UTC; external_constituent_set_ID; external_holder_ID; external_balance_ID; external_calibration_ID; external_zero_record_ID; external_net_kg | Q_h; N_F_h; W_F_h; K_residual; RETURN_COUNT_h; EXTERNAL_KG_h | westland-growmore; westland-pack; un-cpc |
| c_energy | electricity | 将每个实物电表时间轴拆为内部无复位、回卷或换表的实测连续段k。经校准读数R_k=raw_register_k+register_correction_k，其中修正量为独立证明的真实读数减指示读数，单位kWh。E_raw_MJ=3.6*sum_k[(raw_close_kWh+correction_close_kWh)-(raw_open_kWh+correction_open_kWh)]，仅用同一表匹配初/末UTC。每次复位/回卷保存实际前末与后初读数，换表保存旧表末与新表初读数及各自表ID、原始值、带符号修正和UTC；分别结束/开始连续段，绝不跨表相减或加泛化复位量。边界缺口须有互斥合格独立记录器观测，否则不完整。另一互斥模式仅记录器时，mean_W=logger_mean_raw_W+logger_correction_W，带符号W修正指真实减指示区间均值；delta_s为经校准logger_end_utc减logger_start_utc的秒数。E_raw_MJ=sum(mean_W*delta_s)/1000000，采用互斥经校准实测区间。同一来源/时间区间表计与记录器模式互斥；3.6或W*s换算仅用一次。负连续段差值按实际反向/修正证据调查，绝不夹为零。仅当父表实际包含子表时扣子表；独立互斥表不相互扣除。以实测同单位闭合拆分直接、设备执行、设备预留空闲/固定和场地池。设备池采用全受益对象（含闭店/失败预留）实测预留实物设备容量*s份额；场地池采用实际服务地面m2*s。E_h为已归属来源MJ之和，不再乘目标份额。只排除经证明服务方内含的精确来源/事件/阶段/区间；本地打印、摄像采集及NVR存储电力仍在此，除非其他确切责任来源实际内含。不得用目录W或额定值当耗电。 | meter_ID; source_ID; interval_start; interval_end; mode; mean_W; delta_s; parent_contains_submeter; direct_MJ; active_MJ; idle_MJ; facility_MJ; reserved_device_capacity_s; all_reserved_device_capacity_s; served_floor_m2_s; all_served_floor_m2_s; included_stage_ID; source_owner; original_pool; version; calibration_ID; gap_start; gap_end; meter_segment_ID; segment_meter_ID; segment_open_utc; segment_close_utc; raw_open_kWh; raw_close_kWh; correction_open_kWh; correction_close_kWh; boundary_event_ID; boundary_event_type; before_meter_ID; after_meter_ID; before_last_raw_kWh; after_first_raw_kWh; before_last_correction_kWh; after_first_correction_kWh; before_last_utc; after_first_utc; register_calibration_proof; logger_interval_ID; logger_mean_raw_W; logger_correction_W; logger_start_utc; logger_end_utc; disjoint_gap_logger_proof | E_h |  |
| c_asset | premises_life; rack_life; counter_life; pos_life; router_life; camera_life; nvr_life; logger_life; light_life; fan_life; trolley_life; balance_life; weighing_bin_life; vacuum_life | 每个a是一个实际识别的实物实例，具有完整型号/BOM（n_a=1 Item(s)，非异质清单）。建筑主体包含界定完整结构/装饰/服务围护，但排除已具名货架/柜台/设备/灯具及所有运行；货架暴露用所有层水平板实际面积和；柜台用可用水平台面；建筑用实际服务地面总足迹，按实测多边形/尺寸排除空洞。e_a_h为原池实测对应预留m2*h；L_a为相同完整对象几何m2乘有依据的预期寿命h。电动/人工设备含经证明集成BOM的POS扫描/显示/打印、本地路由/CPE、摄像头、NVR/存储盘、一个组合温湿度记录仪、灯/风扇、推车、秤/称量容器和干式吸尘器，采用实物设备h：按全受益对象实际预留容量*s，把每一真实完整互斥可用时间轴只拆一次；同时观测同一区域的记录仪通道绝不重复实物设备h。仅直接实例无需共享比率。纳入实际备用/闭店/预留区间。完整对象V_a=sum_stage(activity_stage*B_stage/D_stage)，制造计数1用自身原生D，独立安装/入场/维护/修理/终端实际事件用自身原生单位/D，之后才求和。匹配最终建筑拆除载体、设备/组件状态及实际接收/处理，不假定整栋建筑成为废物。排除当期运行电力及已内含精确任务阶段；无证明不得省远程服务方资本。f_a_h=e_a_h/L_a；LIFE_type_h=sum实际实例f_a_h。每个原生单实例生命周期等效量携带自身V_a，不取异型号平均负担。保留全历史责任人/池/Q/B/D/几何/暴露/版本。中期修订L不得短于已测暴露；保留新旧原始阶段原生数据和原Q，按delta=f_new*V_new-f_old*V_old替换全部历史，不重启制造，不在中期将历史归一为1。仅实际最终退役时E_a=sum全历史实际e。独立证明E_a>0时，以f_final=e/E_a替换全部旧记录。穷尽来源/可用/备用/预留证据证明真正E_a=0时，绝不求e/E_a，执行下面固定ZERO_EXPOSURE_PROCUREMENT分支。累计份额和<=1；未解释残差仍不完整，不归退休池。首次使用前损失仍为同一实物实例/历史，保留真实原始制造/入场与终端来源向量V，不另制造。有证明的真实预留/备用可用量构成正实际暴露，仍执行普通e/L及最终正E规则。仅未运行不证明零暴露。 实物设备时间的固定预留驱动量为：POS实测预留处理秒；路由器预留端点连接秒；摄像机冻结互斥原始视场受益m2*s，含空置预留；NVR实际预留储存GB*s（GB=10^9 bytes，GiB=2^30 bytes，明确换算），空闲空盘不用已存byte*time；组合记录仪实际同时服务并集m2*s；灯/风扇实际服务地面m2*s；推车实测预留货舱m3*s；秤预留秤台m2*s；称量容器预留可用m3*s；吸尘器预留清理表面m2*s。来源期间原摄像/NVR受益图在之后保留与销售中保持冻结。实际同来源执行/空闲设备电力在直接拆分后用相同有意义驱动量类型；不得由驱动量推断来源消耗。 ZERO_EXPOSURE_PROCUREMENT仅用于任何实际暴露之前已实际终结损失/退役，且有独立全历史E_a=0证明；与正可用/预留/备用暴露互斥。读取同一单实例采购不可变实际下单前授权/合同：每个原始受益目的/池具有签署预留采购数量p_a_h，单位为该确切对象的Item(s)，不是虚构运行小时或之后销售/失败量。保留原授权行/责任人/目的/时间/单位和数量证据，结果后不得拆/并/克隆原行。真实独占下单目的实际p_a_h=1 Item(s)，其他为0。共同原件必须有资源前签署的全部目的同一对象分数数量图，独立证明p_all=sum全部p_a_h=实际下单一个实例（1 Item(s)）；未知份额或不完整图均不完整，绝不重归一。此为实际采购责任数量记录，不是建模者指定负担份额。f_zero_h=p_a_h/p_all将一个完整V_a（含实际终端阶段）只分配一次。保留原始来源/B/D、所有原责任人/池/Q/版本及旧分配；逐条以delta=f_zero_new_h*V_new_a-f_old_h*V_old_a替换旧记录，保持原始单对象范围。不把未解释残差归损失期受益对象。尚未终结损失时，零暴露未用对象保留未分配原V/历史，不提前分配全寿命。之后修正证据证实正暴露/继续使用，或原采购事实改变时，按匹配修正分支/来源/数量差值替换全部旧零分支责任历史，不重新制造，不同时保留两分支。原授权或完整零暴露证据缺失即不完整，绝不虚构小时或零环境负担。 | asset_ID; instance_ID; model; full_BOM; n_a; source_ID; stage_ID; activity_stage; native_unit_stage; B_stage; D_stage; source_mode; original_owner; included_stage_ID; geometry_polygon; void_area_m2; deck_area_m2; counter_top_m2; floor_area_m2; availability_start; availability_end; reserved_capacity_s; all_reserved_capacity_s; measured_exposure_h; e_a_h; expected_life_h; L_a; actual_allhistory_exposure; retired_at; old_V; new_V; old_f; new_f; original_Q; original_pool; version; weighing_state; treatment_completion; calibration_ID; reserved_processing_s; endpoint_reserved_s; frozen_FOV_m2_s; reserved_storage_GB_s; bytes_unit; simultaneous_served_union_m2_s; reserved_cargo_m3_s; reserved_platform_m2_s; reserved_bin_m3_s; reserved_cleanup_m2_s; terminal_zero_exposure_proof; procurement_authorization_ID; procurement_authorized_utc; procurement_original_line_ID; procurement_original_owner; procurement_original_purpose; procurement_original_pool; procurement_reserved_quantity_Item; all_procurement_reserved_quantity_Item; actual_ordered_instance_count; procurement_quantity_unit; procurement_map_conservation; exposure_branch; old_exposure_branch; old_procurement_map; new_procurement_map | LIFE_type_h; V_a; historical_delta |  |
| c_packing | carton_source; receipt_paper; receipt_core; receipt_wrap | 保留持续原始source_ID、参考量m0、完整实际BOM及独立制造/原生D和单独恢复入场V；须精确来源阶段证明供应商运输纸箱被W排除。G_carton_source_h为首次开箱或互斥开箱前整来源损失时分配的原纸箱kg：每个同质同SKU纸箱的实际已装original_ID容量预留计数涵盖全部失败/未使用预留及全部池，份额=count_target/count_all，count_all须已知且为正。不采用后来成功销售或F状态。再使用不重复购入。热敏纸参考kg排除实际纸芯和独立包材，涂层仍属纸。各实际打印任务，扣除容器/纸芯后独立称量消耗纸段净量；或仅在实际同卷称重证明均匀性后用纸段面积。将实际原纸分成互斥行矩形（含失败空白行）、专属空白/裁切及行矩形以外共享空白/裁切；共享外部面积只按全部实际行矩形面积分一次，仅共享实际存在时要求正已知分母。G_receipt_paper_h=sum实际首次使用且已归属来源kg，含失败打印和使用前损失；优先直接纸kg，绝不再乘来源份额。未用库存保留未分配W/I；已打印保留在制品携带原首次使用责任及打印电力来源ID，之后领用替换以前池历史，不另收费。当前互斥未用/在制品/客户输出/待处理废物/已知缺失份额及累计最终输出与原始来源参考量对账；来源参考kg不是当前湿载体kg。每次状态转换替换旧状态。实物纸/箱发运用独立实测当前载体kg；纳入全部实际直接来源/使用前损失分支，避免0/0并保留未知残差。 小票纸卷固定采用组件向量模式：实际供应商纸/卷芯/外包向量互斥并与完整原纸卷供应求和对账，绝不按猜测组件质量拆完整纸卷环境向量。各原来源先按自身原生单位恢复V_s=native_extent*B_source/D_source+inbound_activity*inbound_B/inbound_D。纸及完整纸箱原来源贡献为(G_s_h/original_source_m0_kg)*V_s。纸G必须是原接收参考状态纸kg，不是之后受潮纸段kg：采用与来源匹配原基线精确识别纸段重量，或经实际同一原纸卷原基线称重均匀性验证的面积图G=m0*assigned_original_area/all_original_area，具全部纸段覆盖和不确定度；模式互斥。之后湿重仅实物QA，不改冻结来源图。各组件来源记录以同一实际组件/source_ID明确B_source=component_B、D_source=component_D、native_extent=component_native_extent。完整卷芯/外包各具自身原计数1/原生D及V，排除在纸向量外；首次开包或互斥开包前整件损失时，按事先冻结实际全部原始受益对象/未用预留纸面积m2作目标/全部份额，全部须正且已知，将计数1归属。G_receipt_core_h、G_receipt_wrap_h为上述已归属原件计数，独立于领用纸kg；之后丢弃不再计一次。小票纸供应残余载体只在实际纸/卷芯/外包确实混成同一实际准入完整载体时纳入；接收方须签每实际组成/状态，否则完整性前增加独立实际载体卡。客户带出纸及保留未用组件不是废物发运。 | source_ID; original_source_m0_kg; actual_BOM; B_source; D_source; native_extent; native_unit; inbound_activity; inbound_B; inbound_D; W_exclusion_proof; container_ID; first_open_time; pre_open_loss_time; reserved_original_ID; reserved_count_target; reserved_count_all; roll_ID; core_kg; wrapper_kg; segment_ID; segment_gross_kg; holder_tare_kg; segment_area_m2; uniformity_samples_kg; uniformity_samples_m2; uniformity_uncertainty; print_job_ID; line_ID; line_rectangle_m2; exclusive_blank_cut_m2; shared_blank_cut_m2; all_line_rectangle_m2; source_state; current_reference_portion_kg; cumulative_final_exports_kg; confirmed_missing_kg; print_energy_source_ID; original_owner; original_pool; version; component_ID; component_material; component_BOM; component_B; component_D; component_native_extent; source_component_mode; original_baseline_segment_kg; original_baseline_segment_ID; original_baseline_time; assigned_original_area; all_original_area; reserved_paper_area_target_m2; all_reserved_paper_area_m2; component_first_open_time; component_pre_open_loss_time; complete_roll_vector_conservation | G_carton_source_h; G_receipt_paper_h; G_receipt_core_h; G_receipt_wrap_h |  |
| c_network | connection_hour | 各真实物理连接区间j的实测source_hours_j=(end_s-start_s)/3600、服务方独立连接h原生D_j及实际完整远程网络B_j。保留实际正空闲可用量、本地路由/CPE精确来源阶段排除及服务方完整原范围。直接责任source_hours为实际已分配小时；未分配共享区间使用全部实际预留端点连接秒r_j_h（含失败/未使用预留）：CONNECTION_j_h=direct_j_h+shared_hours_j*r_j_h/sum_allh r_j_h。不把端点时长当新增物理连接h，不把同区间再算作不同执行/空闲/固定连接活动。正共享可用量无已知预留分母时即不完整。确切责任环境阶段按c_job绕过外层，不再乘连接份额。 | connection_ID; source_ID; interval_start_s; interval_end_s; source_hours_j; direct_j_h; shared_hours_j; reserved_endpoint_ID; r_j_h; all_r_j; D_j; B_j; native_unit; exact_owner_raw; included_stage_ID; original_pool; version | CONNECTION_h |  |
| c_job | connection_hour; payment_attempt; admin_capacity; cleaning_reservation; staff_sanitary; visitor_sanitary; qa_job; incident_job; partial_waste_job | 保留真实原始source/job_ID、覆盖所有原始直接责任人及共享原件的实际独立同单位原生总D_job、原生标量q_job_h、全部执行/失败/取消/实际消耗非执行来源范围及确切边界证据。不使用成功结果因子。预订量不是资源实测。先按各阶段实测activity*B_stage/D_stage或经证实际已分配原向量恢复每个原始阶段/环境分子，再作剩余任务归属。运输按a_route/c_transport；处理按c_waste；资产先按c_asset全历史e/L一次。已最终责任阶段绝不乘完整任务因子：以来源/阶段/版本守恒拆原始B_job_all=B_job_unassigned+sum_allh B_job_exact_h；仅COUNT_CONTRACT且已核正D_job才求B_job_h=(q_job_h/D_job)*B_job_unassigned+B_job_exact_h；DIRECT_NATIVE_RESOURCE完全绕过该计数式。原生标量q与展开环境B在量纲上分开。卡片显示实际来源原生服务标量q/Q；背景展开保留确切责任B绕过外层，不能q*whole_B/D。仅在真实已签发计数合同分支，D_job为独立全责任人实际已签发原始计数，求q_job_h/D_job前须为正；目标q_job_h可为零，确切责任原始资源仍保留。预留/申请或签发前取消仅为资源来源证据，绝非已签发请求。穷尽实际签发记录可合法证明D_job=0且q_job_h=0，而仍有真实资源被消耗。此时不得求计数比率或虚构请求，转入下面互斥DIRECT_NATIVE_RESOURCE分支。每实际资源展开自身原生D_stage仍须正。来源覆盖/合同/原生单位缺失阻断完整性，不虚构完整服务商。完整实际清洁只在原范围证明时内含真实化学品/水/工具/电力/处理；本地已独立归属运行/资本以完整向量守恒精确排除一次。现场日常秤/容器/记录仪/吸尘器属于独立资本，除非确切相同阶段经证明在任务内。不同实际原生服务不得混成未定义h单位。 展开前以原来源守恒将实际来源/事件/阶段/时间范围拆为COUNT_CONTRACT与DIRECT_NATIVE_RESOURCE；同阶段不得同时进入两者。DIRECT_NATIVE_RESOURCE也覆盖真实签发前、签发前取消、接收前/无载体或经证明计数合同范围未含的实际消耗非执行来源。按各自匹配原生单位恢复R_stage=measured_stage_activity*B_stage/D_stage（或实际已分配原始向量）。实际执行人员/处理/设备来源用独立观测且具有因果性的顺序占用处理容量秒；实际消耗非执行/备用来源用资源前冻结、对应实测消耗区间的实际预留匹配容量*时间。在每个剩余来源→事件→原始目的责任层，使用目标匹配阶段驱动量/全部受益对象同阶段完整驱动量，保留失败/未用预留。优先直接拆分/确切最终责任原始量，仅跳过经证已应用层；不得把并发工作计成额外实物来源时间。正共享来源须已知有限正驱动总量；经证仅直接/无共享来源在求值前省略比率。原生运输、资产及处理来源仍用c_transport/c_asset/c_waste物理方法，不改用处理驱动量。将所得原始R_stage_h汇入c_complete一个互斥EXT_direct_h_x，最终只除Q_h一次，独立于请求卡显示的零原生计数。之后计数合同内含时，以delta=R_new_h-R_old_h替换旧直接阶段及全原责任人/池/Q/版本历史，绝不再加一份来源或制造。签发/来源范围未知或真实原生证据缺失即不完整；证明已签发计数为零本身并不导致不完整。 | job_ID; source_ID; original_request_time; original_reservation_time; original_purpose; native_unit; D_job; all_direct_originals; all_shared_originals; q_job_h; stage_ID; stage_state; measured_stage_activity; stage_native_unit; B_stage; D_stage; applied_layers; exact_owner_ID; exact_owner_raw; B_job_unassigned; B_job_all; original_pool; original_Q; version; source_clock_start; source_clock_end; consumption_evidence; scope_BOM; resource_reservation_ID; source_event_ID; request_issued_flag; issued_request_ID; issued_request_utc; issuance_coverage_proof; source_extent_mode; actual_processing_capacity_s; all_actual_processing_capacity_s; observed_consumed_start_utc; observed_consumed_end_utc; frozen_reserved_capacity_time; all_frozen_reserved_capacity_time; layer_actual_processing_capacity_s; all_layer_actual_processing_capacity_s; layer_reserved_capacity_time; all_layer_reserved_capacity_time; direct_stage_raw; old_direct_stage_raw; new_count_contract_stage_raw; source_extent_conservation; replacement_delta | B_job_h; native_q_job_h; R_stage_h; EXT_direct_h_x; source_extent_conservation; replacement_delta |  |
| c_support | payment_attempt; admin_capacity; cleaning_reservation; staff_sanitary; visitor_sanitary; qa_job; incident_job | PAYMENT_h为实际直接原始尝试数加共享尝试数乘资源使用前冻结已签发目标商业目的行数/全部原始目的行数。保留真实不可变行ID及全责任人目的；不得为负担拆/并/克隆行，也不以之后执行秒替代。每次被拒/未执行尝试仍存在。ADMIN_h为预留人员服务personh：每个实际完整人员时钟按事先预留目的秒只拆一次；执行与实际消耗非执行区间互斥，完整来源personh与服务方原生D独立。CLEAN_h按冻结同任务互斥全受益表面图汇总已归属原始预订预留表面m2；直接优先，实际作业/完成m2另作QA，按c_job保留设置/出行/取消/零作业资源。STAFF_SAN_h为每原件一个实际人员/在场班次，固定完整班次窗口及事先互斥目的时间图；VISITOR_SAN_h为实际入场/出场访问，完整事先购物/咖啡馆/其他目的图及固定完整访问窗口。各共享原件的目标标量=原始标量*目标预留秒/全部目的预留秒；保留空闲/失败预留及完整观测时钟闭合。这两个实际卫生单位合同与原生D独立；明确实际存在/不存在/缺失服务覆盖。QA_h、INCIDENT_h仅计实际独立证明已签发的原始请求，绝不将仅预留/申请或签发前取消计成请求。首次预留/申请保留为实际资源历史起点，之后样品/结果/清理成功独立记录。直接已签发原件优先；共享已签发原始计数用独立观测冻结请求前全目的预留处理容量秒分配。穷尽证明无签发原件时计数0，实际已耗资源按c_job的DIRECT_NATIVE_RESOURCE处理，不虚构签发请求或成功因子。子尝试保留实际阶段资源，不新计原件，除非确实重新签发。原始全责任D不是仅目标直接加共享计数。c_job保留执行或产出为零时实际执行/消耗非执行原始来源；不得留给下游选择分配窗口/驱动量。 | attempt_ID; issued_line_ID; line_issue_time; commercial_purpose; target_line_count; all_line_count; request_ID; child_attempt_ID; staff_ID; person_shift_ID; visit_ID; ingress_time; egress_time; shift_start; shift_end; original_booking_surface_m2; reserved_surface_target_m2; all_reserved_surface_m2; worked_surface_m2; completed_surface_m2; purpose_start; purpose_end; reserved_target_s; all_reserved_s; full_clock_s; direct_native; shared_native; native_unit; D_job; all_owner_original_count; stage_activity; stage_native_unit; B_stage; D_stage; B_job_unassigned; B_job_exact_h; scope_BOM; presence_proof; original_pool; version; request_issued_flag; issued_request_ID; issued_request_utc; issuance_coverage_proof; resource_reservation_ID; source_extent_mode | PAYMENT_h; ADMIN_h; CLEAN_h; STAFF_SAN_h; VISITOR_SAN_h; QA_h; INCIDENT_h |  |
| c_transport | loaded_transport; empty_transport; idle_transport | 每实际车程/分段/来源，以车辆允许载荷/实际皮重或实测净货舱几何及实际发车前冻结预留，观察实际载荷或体积容量限制的适用证据。在各层用同一个实测限制kg或m3定义c。每实际货物/分段的称重模式互斥：CARGO_WEIGH时cargo_kg=cargo_gross_kg-external_nontravelling_holder_tare_kg；VEHICLE_PAIR时cargo_kg=vehicle_loaded_kg-vehicle_tare_kg-(loadedtime_noncargo_kg-taretime_noncargo_kg)。后式中装载称重时减空车称重时的非货物质量为正，表示装载称重时燃料/人员/设备更多，必须减去而非加上。在各实际称重UTC独立测这些非货物对象集合及数量，不得从货物闭合反解其差。全部weight_kg为经校准raw_weight_kg-zero_reading_kg+calibration_correction_kg；修正量指真实质量减去已扣零指示质量。保留秤/零点/校准、确切车辆/运行配置、两UTC及所有实际随行/不随行对象ID；同配置差异必须由独立观测非货物项完整解释。随行原商品/包装/载体仍属货物；CARGO_WEIGH只扣实际不随行外部称量容器。以完整原组件ID/状态/基准及实际服务方单位准入，在有据不确定度内对账cargo_kg=sum实际provider_matched_component_kg+sum实际disjoint_excluded_component_kg。排除组件仍保留真实环境责任来源，不再乘包装份额。载货原生A_load=sum(net_provider_payload_kg/1000*observed_km)用实测匹配载荷kg，1000仅一次，绝不用名义1.5kg。每个剩余来源→托运→事件→原始目的责任层都使用：当binding_capacity_unit=kg时载货份额=匹配实际kg*km/sum全部匹配实际kg*km，binding_capacity_unit=m3时为匹配实际占用m3*km/sum全部匹配实际占用m3*km；空车份额=发车前冻结因果预留c*实测空车km/sum全部c*空车km，含失败/未使用预留；带动力静止份额=冻结预留c*实测带动力静止s/sum全部c*静止s。实际原生空车A_empty=实测车辆km，A_idle=实测带动力s/3600 vehicleh。优先实际直接已分配量，只跳过经证已应用层；分配至托运不跳过原责任人。实际存在共享模式的驱动量为零/未知即不完整；仅直接/已证无共享模式在计算前省略比率。LOADED_h、EMPTY_h、IDLE_h为所得标量活动量和，不是activity*B/D向量；各匹配服务方B/D独立恢复，先按a_route路由已内含来源阶段，再最终除Q。真实人工转移不虚构道路活动；其实际装卸资源保留在原生责任来源。 限制单位为m3时，用实测实际净货舱几何及实际装载/预留配置，不用标签尺寸或质量转体积。测实际可用货舱边界顶点/尺寸和固定侵入物，以及互斥实际货物装载单元顶点/尺寸及实测必需不可用间隙。每个阻塞单元/间隙只归一次实际货主；可用未占空隙独立保留。occupied_volume_m3为这些互斥实测货物单元的并集，扣除其包围单元内实测可用空隙。对账outer_bay_m3=fixed_intrusion_m3+provider_matched_occupied_m3+disjoint_excluded_occupied_m3+accessible_unoccupied_void_m3。保留几何/时间/对象/单元ID及不确定度，独立证实观测体积容量限制，在每个剩余载货/空车/静止层使用匹配占用/预留m3，不退回kg。当分配驱动量为限制体积距离时，t*km服务方活动仍为独立实测质量距离。容量资格/几何未知即不完整；不采用名义包体积或1.5kg换算。 | source_ID; trip_ID; leg_ID; consignment_ID; event_ID; original_purpose_owner; assigned_scope; actual_assigned_activity; applied_layers; mode; native_activity; native_unit; B_provider; D_provider; allowable_payload_kg; vehicle_loaded_kg; vehicle_tare_kg; cargo_gross_kg; provider_matched_kg; disjoint_excluded_kg; cargo_geometry_m; binding_capacity_unit; reservation_ID; frozen_reserved_c; all_reserved_c; measured_km; powered_idle_s; layer_matching_driver; all_layer_matching_driver; stage_ID; contained_owner; calibration_ID; original_pool; version; weighing_mode; weighing_ID; scale_ID; raw_weight_kg; zero_reading_kg; calibration_correction_kg; loaded_weighing_utc; tare_weighing_utc; vehicle_configuration_ID; loaded_noncargo_object_ID; tare_noncargo_object_ID; loadedtime_noncargo_kg; taretime_noncargo_kg; external_nontravelling_holder_tare_kg; travelling_component_ID; provider_matched_component_kg; disjoint_excluded_component_kg; component_state; provider_payload_basis; weighing_uncertainty_kg; bay_geometry_ID; cell_ID; geometry_observed_utc; bay_vertices_m; cargo_cell_vertices_m; required_clearance_m3; internal_accessible_void_m3; outer_bay_m3; fixed_intrusion_m3; provider_matched_occupied_m3; disjoint_excluded_occupied_m3; accessible_unoccupied_void_m3; occupied_volume_m3; geometry_uncertainty_m3; binding_capacity_qualification; layer_occupied_m3; all_layer_occupied_m3 | LOADED_h; EMPTY_h; IDLE_h |  |
| c_waste | supplier_return; external_damaged; fertilizer_carrier; treat_fertilizer_carrier; carton_carrier; treat_carton_carrier; thermal_carrier; treat_thermal_carrier; partial_waste_job | 各实际载体保留不同来源/份额/托运/尝试/退回ID、整体组成/状态及签署接收准入。D为实际发运毛重减外部容器皮重；R为独立称量同状态接收方处理前入口；U为与完整来源匹配、实际完全处理的不同原始处理前入口份额。全部实物发运和真实退回kg保留作库存QA；无移动状态编辑替换原记录。DISPATCH_carrier_h为已归属目标实际净发运（优先直接实测，否则固定同来源同状态原份额kg/全部份额kg一次）；不再扣库存。Held_pred=held_open+actual_condemned_kg+actual_returned_kg+independent_same_retained_state_change_kg-actual_dispatch_kg-actual_sample_exit_kg-confirmed_missing_kg。各独立状态变化项观察无事件同一保留份额ID、经校准初/末毛/皮/净重和时间，排除单独记录实际增加/移除/样品；不推断水/化学排放，不从闭合反解。held_residual=held_observed_close-held_pred，正值未解释增加/负值未解释短缺。U_carrier_h仅汇总归属责任人的不同已完成原始入口kg；每个剩余共享层使用相同已完成来源集合的完成U kg/sum全部完成U kg，不用D/R或未完成份额。实际已签发合同范围内的拒收/部分/操作资源保留在partial_waste_job：一个真实原始签发共同请求，用原始全责任人原生计数D_job，不按载体复制。真实无签发请求资源则保留在其明确DIRECT_NATIVE_RESOURCE账中，不虚构请求计数。载体在场执行来源在每个剩余层采用下面固定计量法得到的同一个合格独立观测份额积分J_stage_p_kg_s，覆盖实际进/出/拆/并边界。每个剩余层驱动份额均为匹配目标J_stage_p_kg_s/sum全部匹配J_stage_p_kg_s。绝不以接收重、期初/末库存端点或闭合残差替代轨迹。实际消耗接收前/无载体/非执行来源则在每个剩余层采用实际原生范围/B/D及事先冻结匹配预留限制容量*时间。直接确切责任原始来源按c_job绕过已应用层。完整U与部分来源/阶段互斥；之后完整内含时替换全部原责任人/池/版本分子/差值，不新增一份。D/U为零不抹掉真实资源。废物输出为保管附属记录；仅匹配处理输入特征化完整处理一次，无信用也不重复排放所含物质。 PARTIAL_h=sum直接原始请求数+sum共享原始请求数*prerequest_target_reserved_handling_capacity_s/all_prerequest_reserved_handling_capacity_s；原生D_job独立覆盖所有直接责任人及共享请求。此计数分配不替代独立资源阶段质量时间/预留容量时间分配，也不再次乘已最终归属向量。 每份额/阶段固定实际仪器配置和一个互斥模式。原始净质量m_i=gross_raw_kg_i-external_holder_tare_kg_i-zero_drift_kg_i+mass_calibration_correction_kg_i。外部容器不包括实际载体内容物/包装，后者仍在m_i中。正zero_drift为独立观察的正空载示值；正质量修正为真实质量减已扣零指示质量。保留原始毛/皮/零点/修正数据、校准对象/范围及单位。设备时间戳t_i转实物参考时间tau_i=clock_rate_ratio*t_i+clock_offset_s-response_lag_s，依据独立起止UTC配对时钟观察、经验证仿射漂移及独立挑战测得的正响应延迟；不从运行闭合估lag。INSTRUMENT_NET_INTEGRAL要求合格仪器，保存实际固件/算法，在按设备秒累积kg*s积分前执行上述净质量计算。对每个完整事件边界连续段，仅同仪器无复位的J_net_close-J_net_open求和，再乘clock_rate_ratio一次；通过反时间映射读取确切实物边界计数。保存实际复位前/后计数和分段ID，不跨复位相减。已为净积分时不再次扣皮重/零点/校准。SAMPLE_TRAPEZOID则用全部有序实测修正(tau_i,m_i)，在连续同份额区间按J=sum_i[0.5*(m_i+m_next)*(tau_next-tau_i)]积分为kg*s。每次进/出/拆/并紧前/紧后均观察，突变拆成独立区间，绝不跨实际转移插值或拼接不同份额。事先以独立已知时间/质量挑战轨迹验证实际配置，覆盖实际质量/速率/基质及事件转换，进行独立留出回收/积分比对及预先声明的验收不确定度/误差预算。保留实际资格推导最大sample_gap_s、经响应验证节奏、时钟/lag界限及J误差条件，不设数值默认。梯形仅跨符合资格且gap<=qualified_max_gap_s、误差覆盖有效的同状态相邻时间戳；更大缺口或无边界观察不得用直线或库存端点补齐。唯一重构为同一容器/份额同步记录且独立校准合格的冗余质量通道：先按自身精确净质量/时间修正，再仅在其合格最大缺口、同一不中断状态和误差范围内，对相邻修正样本线性插值，取得要求的实物边界样本。保留替代原通道ID/区间，不与有效主样本重叠。无独立覆盖即该实际阶段不完整。记录完整缺口起止、样本/区间覆盖、资格/回收/不确定度及拆并谱系。连续仪器与采样模式覆盖互斥实际区间，只相加不重复积分。在每个载体在场分配层使用所得J；接收前/无载体/非执行分支保留独立实际消耗原生范围及冻结容量*时间，已签发计数0按DIRECT_NATIVE_RESOURCE/c_job。FULL_U、计数合同部分和直接原生部分来源/事件/阶段集合互斥对账；之后内含时替换旧原始责任人/池/版本历史。 PARTIAL_h仅计实际已签发原始操作请求。穷尽无签发证据使PARTIAL_h=0，但不删除已耗接收前/无载体/部分资源：省略q/D_job，按DIRECT_NATIVE_RESOURCE/c_job以真实原生范围恢复进入EXT_direct_h_x/Q_h。绝不为正计数分母虚构请求。 | carrier_ID; carrier_class; portion_ID; source_ID; constituent_state; receiver_admission; consignment_ID; attempt_ID; return_ID; event_ID; event_time; D_gross_kg; D_holder_tare_kg; R_gross_kg; R_holder_tare_kg; unique_original_U_kg; completion_stage_ID; completed_source_set; direct_target_dispatch_kg; source_portion_kg; all_source_portion_kg; held_open; actual_condemned_kg; actual_returned_kg; actual_dispatch_kg; actual_sample_exit_kg; confirmed_missing_kg; held_observed_close; retained_portion_ID; event_free_proof; start_gross_kg; start_tare_kg; end_gross_kg; end_tare_kg; state_start_time; state_end_time; job_ID; D_job; all_owner_original_count; stage_ID; entry_time; exit_time; split_merge_ID; mass_sample_kg; sample_time; qualified_cadence_s; response_proof; gap_start; gap_end; mass_time_integral_kg_s; layer_completed_U_kg; all_layer_completed_U_kg; layer_mass_time_kg_s; all_layer_mass_time_kg_s; reserved_capacity_time; all_reserved_capacity_time; actual_stage_activity; stage_native_unit; B_stage; D_stage; B_job_unassigned; B_job_exact_h; assigned_scope; applied_layers; original_pool; original_Q; version; calibration_ID; direct_original_request_count; shared_original_request_count; prerequest_target_reserved_handling_capacity_s; all_prerequest_reserved_handling_capacity_s; integral_mode; instrument_configuration_ID; firmware_algorithm_ID; gross_raw_kg_i; external_holder_tare_kg_i; zero_drift_kg_i; mass_calibration_correction_kg_i; mass_calibration_object_ID; mass_calibration_range_kg; device_time_s_i; reference_utc_i; clock_rate_ratio; clock_offset_s; response_lag_s; clock_pair_start; clock_pair_end; lag_challenge_proof; affine_clock_qualification; integral_segment_ID; J_net_open; J_net_close; cumulative_integral_unit; reset_before_counter; reset_after_counter; reset_utc; event_boundary_sample_before_ID; event_boundary_sample_after_ID; qualification_challenge_profile; heldout_integral_recovery; declared_J_error_budget; qualified_max_gap_s; qualified_clock_lag_bound_s; sample_uncertainty_kg; J_uncertainty_kg_s; redundant_channel_ID; redundant_channel_raw_sample; substituted_interval_ID; interval_coverage_proof; layer_J_stage_p_kg_s; all_layer_J_stage_p_kg_s; source_extent_mode; issuance_coverage_proof; request_issued_flag; issued_request_ID; issued_request_utc; resource_reservation_ID; source_extent_conservation; replacement_delta | DISPATCH_carrier_h; U_carrier_h; PARTIAL_h; held_residual; J_stage_p_kg_s; EXT_direct_h_x |  |
| c_complete | 所有清单行 | 保留原始核心分子CORE_h_x，包含失败原包W_F_h及已归属电力E_h，加上互斥包装/寿命/任务/运输/处理展开来源分子EXT_m_h_x。展开前将所有实物原生活动与独立匹配服务方D对账；卡片标量不是环境向量。按每个相同交换/属性/单位x，精确来源/事件/阶段/版本去重，完整RETAIL_x=(CORE_h_x+sum_m EXT_m_h_x)/Q_h一次。确切最终责任原始份额必须只属于一个CORE或EXT分子；已在B_job_h的份额不再独立增加。不同单位活动不得相加；归一值未恢复原分母不得相加。不同时加入卡展开及同一模块向量。新证据/迟退时同步修正原历史分子和Q。Q_h及所有实际求值原生D/L须正且有限；省略已证不存在比率不豁免它们。最终有效S的商品W/I仅在独立披露GOODS_x加入，绝不作为完成RETAIL的条件。 EXT_m_h_x明确包含c_job中互斥实际原生资源分支EXT_direct_h_x，含已证计数0/D_job0的签发前与接收前资源。不求不存在的计数分母；只求真实资源原生D_stage及正Q_h，保留确切责任绕过外层与来源阶段互斥。 | CORE_h_x; W_F_h; E_h; EXT_m_h_x; source_ID; event_ID; stage_ID; native_activity; B_provider; D_provider; property; unit; original_pool; original_Q; Q_h; version; exact_owner_raw; EXT_direct_h_x; source_extent_mode; source_extent_conservation; replacement_delta | RETAIL_x |  |


### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_identity | 所有清单行 | 完整原件/准入配置/地区标签/原生来源身份、完整BOM/配方及各实际流/属性/单位/接收者绑定，是完整数据集前提。未核UUID仅为语义候选。不得从旧SDS/网页虚构默认值、现批证明、安全或标准符合性。 | 实际直读记录、标签、来源版本、原生分母及完整阶段/BOM证据 |
| dq_coverage | 所有清单行 | 覆盖每实际正来源及每受益对象/区间/状态。证明不存在仅省略该交换/未定义比率；未知为不完整。由输入推导的商品/待处理/材料库存及带符号残差独立对账，不靠补零平衡。 | 独立盘点、全责任来源守恒、连续状态/时钟覆盖、校准及不存在记录 |
| dq_revision | 所有清单行 | 迟退、验收修正、寿命/BOM/来源变化以新旧证据替换原责任人/池/版本分子分母历史。科学适用性与最终流身份须独立审核；双语结构检查只作补充。 | 完整新旧来源及暴露账、原Q及带符号替换差值 |


## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_reference | 所有清单行 | 核实b_scope、a_pool和c_goods：一个实际完整配置、最终有效Q、独立实物/责任账及RETAIL不含S制造。每卡用reference_flow基准和一个最终Q。Q=0保留原始未完成池。 |  |
| v_sources | 所有清单行 | 完整性前按a_sources/c_complete核每实际原生标量、独立D、原向量、剩余分配层及确切来源/事件/阶段/责任版本。计数不可替代实物质量，向量不可替代标量。资产全历史份额与所有驱动总量须对账，不隐藏未知份额。 |  |
| v_residual | 所有清单行 | 核实c_waste实际D/R/不同已完成U、完整/部分阶段互斥、载体准入及全部实际失败资源；无自动信用或内含物质排放。核全允许路线b_plant不存在及连续实际储存证据。任何未知范围/状态/来源/去向都是不完整，绝非通过的零。 |  |
| v_bilingual | 所有清单行 | 核中英对象/状态/方向/类型/单位/公式/分母、条件、否定、来源用途及每协议字段对齐；正常从英文再生成structured并查实际解析数组。有限计量通过或来源引用均不构成科学批准。 |  |


## 10. 已发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 符合限定的增量RETAIL零售服务；成功商品GOODS独立声明 |
| allowed_use | 仅实际同准入颗粒NPK配置g、专业店内渠道、证明允许路线及完整匹配来源 |
| excluded_use | 排除未核实或不相容配方/结构/状态路线、浓缩液、散装重包、施用/稀释/喷洒、农药零售、批发、非专业综合店、网络或邮购、客户配送、开包演示及验收仍有效之后的客户使用/回收。日常破坏性质控仍纳入。只允许经证明无服务供暖/制冷装置、固定燃烧和制冷剂的干燥防霜零售路线；电照明、通风风扇、安防及信息设备仍纳入。存在游离液体的化学品事故、化学反应或证实肥料向外环境释放时，必须先补充与状态对应的方法，数据集才可宣称完整。 |
| required_metadata | 实际国家/地区标签及实际配方版本及原批次/GTIN; 完整原内容物/初级包装BOM及供应商实际填充kg; N与P2O5/K2O标签基准区别于ROI元素及完整组成; 实际分店专业品类及私人园艺店内渠道; 无额外手提袋或客户配送/施用; 本店接收与最终有效验收交接点; 事先池Q及全原始S/F/T/O历史; 实际干燥防霜储存证据及连续状态覆盖; 全期间无服务冷热装置证明及具名用电支持; 实际完整来源/BOM/原生D及只一次责任范围; 实际载体D/R/U及外部接收者状态; 未核流身份及科学审核完成 |
| required_quality_disclosure | 未核身份/来源合同/当前组成；实际实测覆盖和不确定性、失败批次、库存残差、原生D、全部历史修订及科学审核状态 |
| update_trigger | 新配方/地区/包装/渠道/装置/去向/来源/原生单位，或验收/寿命历史改变 |


## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc | official_guidance | United Nations Statistics Division, CPC Version 3.0 62272, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62272 (retrieved 2026-11-03) | 官方专业店子类说明纳入346组肥料与农药；本肥料单配置实体渠道范围较窄。不提供化学配方或零售实测。 |
| westland-growmore | literature | Westland Horticulture, Westland Growmore product page, https://www.gardenhealth.com/westland-growmore (retrieved 2026-11-03) | 新海藻颗粒产品、1.5kg选项、N/P2O5/K2O标签口径和干燥防霜储存；明确旧版本并存及残留矛盾无有机成分FAQ。当前完整配方/批次/原生生命周期清单仍未核。施用量及家庭使用声明不作为零售数量/默认值。 |
| westland-pack | literature | Westland Horticulture, Growmore manufacturer pack image, https://www.gardenhealth.com/wp-content/uploads/2018/12/0003_20600163-Westland-Growmore-1kg-3D-1024x1024.jpg (retrieved 2026-11-03) | 实际图片显示NEW WITH ADDED SEAWEED和1.5kg e、GB复合7-7-7及独立ROI元素声明。文件名1kg/20600163仅作定位，不是已验证SKU/当前批次质量/BOM。原厂盒及实际内衬/封口/标签须由实际原批证明。 |
| westland-sds | handbook | Westland Horticulture, Growmore Safety Data Sheet v3.0, 7 January2021, pp1,3–4, https://www.gardenhealth.com/wp-content/uploads/2018/12/Growmore.pdf (retrieved 2026-11-03) | 历史链接SDS识别园艺肥料及历史干式泄漏/储存考虑。其40–50%石灰石危险组分披露既非完整组成，也非当前新海藻配方。不采用数值限值/因子或当前安全批准。实际当前事故防护/接收合同须有当前匹配批次文件。 |
| trowell-growmore | literature | Trowell Garden Centre, Westland Growmore1.5kg20600020, https://www.trowellgardencentre.co.uk/products/westland-growmore (retrieved 2026-11-03) | 真实专业园艺中心商品页/盒规格先例；店码45259/商品页20600020未证与厂家图片同一现批新海藻产品。其马粪声明冲突，不采用。网页有货/配送不证明店内私人园艺成交或全店专业性。 |
| trowell-store | literature | Trowell Garden Centre, About Us, https://www.trowellgardencentre.co.uk/pages/about-us (retrieved 2026-11-03) | 实际实体园艺中心/商店先例，地址Stapleford Rd,Trowell,NottinghamNG9 3TG，且有扩展购物与咖啡馆；b_scope仍要求实际分店经营品类、部门边界、当前库存及收银证据。 |
