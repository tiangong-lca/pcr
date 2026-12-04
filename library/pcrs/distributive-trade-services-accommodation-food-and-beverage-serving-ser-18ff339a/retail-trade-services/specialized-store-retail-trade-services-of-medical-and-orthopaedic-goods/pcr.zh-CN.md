---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-medical-and-orthopaedic-goods
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 专门实体店完整全新成人无轮折叠助行架零售

## 1. 范围与适用性

本候选方法覆盖含原厂握把、脚垫、紧固及调节部件的全新完整原装成人无轮折叠铝制助行架，未改动实体医疗用品专门柜台零售，适用受支持的admission及class_scope规则。品牌/型号、地区版本、尺寸/出厂预设调节及实际铝/其他材料/部件/包装BOM为g参数，不设Drive10200-1门槛。完整原架为一参考，不是纯铝、腿数或运输整箱。青少年/有轮/通电和拆件在范围外；无零售装配、调高度/适配/试用/临床评估或开包/重包/商品清洁。保留仅电子凭证、自然通风及全期无服务设备证明，覆盖房东/共享/备用/闭店；包装不证明无菌或安全使用/临床/法律批准。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-medical-and-orthopaedic-goods |
| classification_refs | CPC 3.0 62274; narrower |
| covered_products | 含原厂握把、脚垫、紧固及调节部件的全新完整原装成人无轮折叠铝制助行架，未改动实体医疗用品专门柜台零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 青少年/有轮/动力或其他结构；整箱/部件/附件零售、批发/网络邮购/租赁；个体适配/调高度/装配改装/修理/临床/演示试用；开包重包/加袋纸收据/清洁/有效验收后回收 |
| representative_product | Drive 10200-1 Adult Each无轮原始整件，须核实实际批次、版本及包装；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 零售商从供应方实际接收gate→原物保管→实体门店选购→柜台验收→后续版本及去向更正 |
| market_state | 全新完整出厂成品原物，未经改变及演示；不得仅凭包装认定无菌或非无菌状态 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 实体专门店柜台增量零售服务，并非助行架制造或临床使用 |
| 数量要求 | 一件适用原始完整配置的一个最终有效验收服务 |
| 性能要求 | 按admission及service_count核实实际原始完整配置、保管及最终有效验收；不作临床性能声明 |
| 使用寿命或周期 | 自原零售接收至声明截止并涵盖全部关联后续更正；不假定器械使用寿命 |
| reference_flow_link | accepted_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一台全新完整成人无轮折叠助行架的专门店零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际原型号地区版本及完整物料清单; 原单件及包装配置; 实体专门店门店渠道; 非动力且无轮; 全新未经演示状态; 接收及最终验收gate; 同配置池及覆盖截止; 原物ID验收退回去向历史; 来源原生分母及阶段范围; 全过程无服务设备证据; 仅电子凭证及无追加包装; 全部身份数量背景缺口及不确定性 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_count_basis | accepted_service | 物品数量 | Item(s) | 一个不同原物完整最终有效服务；不进行件数转质量。采用service_count，原始商品及载体台账独立。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售商接收适用完整未改变原物，保留实际供应发运W、独立接收入场I来源及责任 |
| starting_condition_role | 增量零售服务起点，并非商品零负担声明 |
| product_classification_scope | CPC 3.0 62274; narrower |
| recursive_input_rule | 不得递归购买同类零售服务隐藏商品W/I；failed_original为实际产品背景责任。原保管校验事件不自动获得背景。 |
| upstream_dataset_requirement | 每输入须匹配实际状态、型号、物料、原生单位及阶段来源；按goods_responsibility、source_partition和one_normalization还原及排除 |
| disclosure | 增量RETAIL排除S商品W/I，单独GOODS补加须明示。记录全部实际T/O责任、辅助gate排除、条件缺席证据及未解身份背景现场数据。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| admission | all inventory rows | 采用实际医疗用品专门实体柜台零售全新完整原装成人无轮折叠铝制助行架，品牌/型号/尺寸/地区按实际g变化。批次接收核实实际厂家型号/地区/版本、出厂预设配置、完整架及原握把/脚垫/紧固/调节部件和完整原包装BOM。不设Drive10200-1或目录质量/宽度/承重/保修默认值，不以纯铝作整架身份，不由Each推密封纸箱。排除青少年/有轮/动力/整箱替代及范围内全部适配/试用/组装/演示/修理/开包/重包排除路线。实际分店保管/柜台记录证明渠道，非网页。核验仅电子凭证、自然通风全期无供暖/制冷/购热/燃烧/制冷剂设备，涵盖房东/共享/临时/备用/闭店。其他实际路线须先明确评审状态特定方法/卡，不能凭服务/包装推无菌、临床适用、法律合规或安全使用批准。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc-62274; drive-walkers-2026; drive-10200-page |
| class_scope | 所有清单行 | 可复用类别：含原厂握把、脚垫、紧固及调节部件的全新完整原装成人无轮折叠铝制助行架，未改动实体医疗用品专门柜台零售。品牌/型号、地区版本、尺寸/出厂预设调节及实际铝/其他材料/部件/包装BOM为g参数，不设Drive10200-1门槛。完整原架为一参考，不是纯铝、腿数或运输整箱。青少年/有轮/通电和拆件在范围外；无零售装配、调高度/适配/试用/临床评估或开包/重包/商品清洁。保留仅电子凭证、自然通风及全期无服务设备证明，覆盖房东/共享/备用/闭店；包装不证明无菌或安全使用/临床/法律批准。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62274; drive-walkers-2026; drive-10200-page; ghg-product-2011 |
| physical_stock | accepted_service; failed_original; discard_carrier | 父物总体为在零售商保管内至少有一个实物在场、尚未丢弃商品子件的original_id，不是完整合格配置数或废物kg。独立观测期初期末每父物存在状态及完整child_id、状态、保管集合；逐实际事件保留前后存在指示。仅定义以下有限互斥变化计数：supplier_receipt_01、customer_return_01、internal_in_01分别为供应到货、顾客退回、内部接收实际导致的0→1；customer_handover_10、supplier_return_10、internal_out_10分别为最后一个未丢弃子件经实际相应gate离开导致的1→0；discard_lastchild_10为现场最后一个未丢弃子件实际转为留置废物；confirmed_missing_lastchild_10必须有独立确认最后一个未丢弃子件消失的证据，不是未解释残差。每original_id及event_id只能属于一个原因，或没有父物变化。尚有其他未丢弃子件时新增碎片不构成0→1；离开部分但仍留子件不构成1→0。parent_close_present=parent_open_present+supplier_receipt_01+customer_return_01+internal_in_01-customer_handover_10-supplier_return_10-internal_out_10-discard_lastchild_10-confirmed_missing_lastchild_10。不设置独立状态变化调节项。实物总移动另记台账，不能替代上述变化计数。验收撤销、隔离、财务变化或无移动记录修正不产生保管变化；真实丢弃处置仅属于上述商品转留置废物类别，并非之后发运。已离开父物不得因无移动F或丢弃决定再次退出。留置废物平衡为close_kg=open_kg+actual_condemned_kg+actual_waste_returns+independently_measured_same_retained_portion_change-dispatched_kg-sample_exit_kg-confirmed_missing_kg；该独立质量状态项必须用无事件同一保留份额端点毛皮重及实际校准时钟测得，不用父物数或闭合反推。每个分类型台账均定义residual=observed_close-predicted_close，正负都须调查，不虚构转移、排放或强制修正。子件覆盖或丢失确认未知则完整性未解决。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 接收、保管及验收柜台服务 | required | 纳入实际适用来源；证实缺席仅略去该缺席来源；未知则不完整 | 按source_partition互斥来源责任方 | 每参考流 |
| utilities | 本地零售用电 | conditional | 纳入实际适用来源；证实缺席仅略去该缺席来源；未知则不完整 | 按source_partition互斥来源责任方 | 每参考流 |
| staff | 零售助理值勤 | conditional | 纳入实际适用来源；证实缺席仅略去该缺席来源；未知则不完整 | 按source_partition互斥来源责任方 | 每参考流 |
| digital | 网络、销售应用及支付 | conditional | 纳入实际适用来源；证实缺席仅略去该缺席来源；未知则不完整 | 按source_partition互斥来源责任方 | 每参考流 |
| assets | 已识别零售实物资产 | conditional | 纳入实际适用来源；证实缺席仅略去该缺席来源；未知则不完整 | 按source_partition互斥来源责任方 | 每参考流 |
| cleaning | 场所清洁合同 | conditional | 纳入实际适用来源；证实缺席仅略去该缺席来源；未知则不完整 | 按source_partition互斥来源责任方 | 每参考流 |
| sanitary | 现场卫生设施使用 | conditional | 纳入实际适用来源；证实缺席仅略去该缺席来源；未知则不完整 | 按source_partition互斥来源责任方 | 每参考流 |
| freight | 未被其他来源包含的接收后运输 | conditional | 纳入实际适用来源；证实缺席仅略去该缺席来源；未知则不完整 | 按source_partition互斥来源责任方 | 每参考流 |
| residual | 丢弃物发运及实际处理 | conditional | 纳入实际适用来源；证实缺席仅略去该缺席来源；未知则不完整 | 按source_partition互斥来源责任方 | 每参考流 |

### 过程：接收、保管及验收柜台服务 (`retail`)

#### 输入

##### 产品流

###### 零售商接收gate处含原包装的原始完整成人无轮折叠铝制助行架 (`failed_original`)

本卡仅承担原始整件的F责任。采用实际完整原始供应来源在接收处的向量，独立还原的入场阶段仅计一次；并非第二次实物接收，也非全部进货。采用goods_responsibility。

- 选定流：零售商接收gate处含原包装的原始完整成人无轮折叠铝制助行架
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`
- 来源：drive-walkers-2026

#### 输出

##### 产品流

###### 一台全新完整成人无轮折叠助行架的专门店零售服务 (`accepted_service`)

一台原始完整配置的最终有效验收服务；商品制造并非该服务产出。采用service_count。

- 选定流：一台全新完整成人无轮折叠助行架的专门店零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：method_formula
- 采集协议：`cp_goods`
- 来源：un-cpc-62274; drive-walkers-2026

### 过程：本地零售用电 (`utilities`)

#### 输入

##### 产品流

###### 零售使用点交流电 (`retail_electricity`)

实测本地零售电路；仅在准确电表及来源阶段证据支持时扣除已包含的清洁或卫生阶段，不采用设备额定功率。采用electricity_total。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：E_retail_MJ / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_electricity`
- 来源：

### 过程：零售助理值勤 (`staff`)

#### 输入

##### 产品流

###### 零售助理付薪值勤小时服务 (`assistant_duty`)

同一实际岗位覆盖接收、存货搬运、柜台及本地行政；同时执行的任务划分同一人员时间线，不增加人时。不得将外部会计或临床服务藏入该岗位。采用staff_total。

- 选定流：零售助理付薪值勤小时服务
- 流属性/单位：时间 / h
- 数量规则：H_staff / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_staff`
- 来源：

### 过程：网络、销售应用及支付 (`digital`)

#### 输入

##### 产品流

###### 零售互联网连接可用服务 (`network_access`)

一个实际供应方连接小时及其独立原生分母；本地路由器、用电及远端供应方阶段必须准确互斥。采用digital_totals。

- 选定流：零售互联网连接可用服务
- 流属性/单位：时间 / h
- 数量规则：H_network / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_network`
- 来源：

###### 零售销售应用可用服务 (`pos_application`)

一个实际合同中的销售应用可用小时，仅含已证实的供应方远端应用范围，不采用无依据的通用信息服务包。采用digital_totals。

- 选定流：零售销售应用可用服务
- 流属性/单位：时间 / h
- 数量规则：H_pos / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_pos`
- 来源：

###### 电子支付授权尝试服务 (`payment_attempt`)

实际唯一原始支付授权尝试，无论成功或失败；真实购物篮行的商业目的须在资源消耗前固定。子重试使用实际发出的独立尝试ID。采用payment_total。

- 选定流：电子支付授权尝试服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_payment / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_payment`
- 来源：

###### 电子授权实际消耗非执行容量服务 (`payment_reserved`)

尝试发出之前或未发出时，授权来源实际独立计量已消耗预约容量小时，排除尝试供应方已含阶段；预约本身不等于消耗。完整前须核实原生合同、完整范围及原始时钟。采用payment_total。

- 选定流：电子授权实际消耗非执行容量服务
- 流属性/单位：时间 / h
- 数量规则：H_payment_reserved / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_payment`
- 来源：

### 过程：已识别零售实物资产 (`assets`)

#### 输入

##### 产品流

###### 自然通风零售场所完整建筑结构生命周期 (`asset_building`)

一处实际建筑，含固定装修、门、电路、固定公用表和管路，排除已独立列示的设施及卫生器具；采用净内部地面面积时间。

- 选定流：自然通风零售场所完整建筑结构生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：F_building / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 助行架存放架完整生命周期 (`asset_rack`)

一个实际同型存放架，含完整支撑及表面处理；采用所有层级实际可用水平承载表面面积时间。

- 选定流：助行架存放架完整生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：F_rack / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 零售柜台完整生命周期 (`asset_counter`)

一个实际柜台型号，排除销售设备；采用实际可用工作表面面积时间。

- 选定流：零售柜台完整生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：F_counter / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 零售一体计算机完整生命周期 (`asset_aio`)

一台实际一体机，含核实物料清单中的内置屏幕及外围部件；采用一条实物设备小时线。

- 选定流：零售一体计算机完整生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：F_aio / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 电子支付读卡器完整生命周期 (`asset_terminal`)

一台实际支付读卡器及内置部件，不得与应用或授权供应方的本地资本重复；采用一条实物设备小时线。

- 选定流：电子支付读卡器完整生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：F_terminal / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 零售网络路由器完整生命周期 (`asset_router`)

一台实际完整本地路由器及证实的电源适配器；采用一条实物设备小时线，不得对每个同时连接终端各计一小时。

- 选定流：零售网络路由器完整生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：F_router / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 本地存储安防摄像机完整生命周期 (`asset_camera`)

一台实际集成摄像机，含已核实采集、录像及本地存储物料范围；未经审查扩展不含外置录像机及云范围。camera_joint_timeline按当前采集、原保留目的及闲置预约划分一个完整设备区间，不按帧重复整设备。

- 选定流：本地存储安防摄像机完整生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：F_camera / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 零售LED灯具完整生命周期 (`asset_luminaire`)

一盏实际完整灯具及驱动器，排除已在建筑内的固定线路；按互斥服务面积预约划分一条实物设备小时线。

- 选定流：零售LED灯具完整生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：F_luminaire / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 零售废物称重秤完整生命周期 (`asset_scale`)

发运使用的实际经校准完整秤，含内置显示器及秤台；一条实物设备小时线。

- 选定流：零售废物称重秤完整生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：F_scale / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 可重复使用废物称量容器完整生命周期 (`asset_holder`)

作为皮重扣除的实际外部不随行容器，含完整容器本体及封闭部件；一条实物小时线，不得作为随行载体第二次计入。

- 选定流：可重复使用废物称量容器完整生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：F_holder / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 常规零售测量卷尺完整生命周期 (`asset_tape`)

用于地面、架和柜台测量的实际完整常规仪器，不虚构采购，也不自动作为研究工具豁免；一条实物仪器小时线。

- 选定流：常规零售测量卷尺完整生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：F_tape / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 手动存货搬运车完整生命周期 (`asset_trolley`)

仅实际存在时纳入；完整实物搬运车含轮及轴承，并非仅钢质量。采用含预约闲置的一条实物设备小时线。

- 选定流：手动存货搬运车完整生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：F_trolley / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

### 过程：场所清洁合同 (`cleaning`)

#### 输入

##### 产品流

###### 完整场所清洁预约服务 (`premises_cleaning`)

按原始预约表面m2计量的同范围实际清洁合同；纳入已预约、失败及执行阶段实际消耗的全部资源。排除商品清洁及已另计的准确来源阶段。采用cleaning_total。

- 选定流：完整场所清洁预约服务
- 流属性/单位：面积 / m2
- 数量规则：C_clean / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_cleaning`
- 来源：

### 过程：现场卫生设施使用 (`sanitary`)

#### 输入

##### 产品流

###### 现场卫生设施完整预约容量服务 (`sanitary_access`)

一实际原始设施预约容量小时，具有完整声明范围及独立原生D；实际进入至离开的使用次为独立来源观测，不是虚构按成功次数的分母。采用sanitary_total。

- 选定流：现场卫生设施完整预约容量服务
- 流属性/单位：时间 / h
- 数量规则：H_sanitary / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_sanitary`
- 来源：

### 过程：未被其他来源包含的接收后运输 (`freight`)

#### 输入

##### 产品流

###### 道路货运，载货载荷距离 (`loaded_transport`)

仅计未被其他来源包含的接收后事件实际匹配载货吨公里。原始入场、资产、清洁和处理运输先归入各自来源。采用transport_total。

- 选定流：道路货运，载货载荷距离
- 流属性/单位：运输活动 / t*km
- 数量规则：T_loaded / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_transport`
- 来源：

###### 道路货运车辆，空驶距离 (`empty_transport`)

实测空驶车辆公里，采用出发前原始因果容量预约，不以零吨公里替代。采用transport_total。

- 选定流：道路货运车辆，空驶距离
- 流属性/单位：长度 / km
- 数量规则：T_empty / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_transport`
- 来源：

###### 道路货运车辆有动力静止可用服务 (`idle_transport`)

实际有动力静止车辆小时，采用匹配的预约容量时间归属，不虚构发动机或怠速因子。采用transport_total。

- 选定流：道路货运车辆有动力静止可用服务
- 流属性/单位：时间 / h
- 数量规则：T_idle / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_transport`
- 来源：

### 过程：丢弃物发运及实际处理 (`residual`)

#### 输入

##### 产品流

###### 丢弃成人无轮助行架批次的完整处理服务 (`full_treatment`)

按实际完成处理的唯一原始处理前接收份额匹配完整处理。仅发运或接收不等于完整处理；输出载体不得再次挂接处理供应方。采用treatment_total。

- 选定流：丢弃成人无轮助行架批次的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_treatment / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`
- 来源：

###### 丢弃助行架未完成处理的实际作业服务 (`partial_handling`)

完整处理范围之外实际执行的同阶段作业小时；已消耗的非执行阶段来源按treatment_total归入reserved_handling，不得虚构执行小时。

- 选定流：丢弃助行架未完成处理的实际作业服务
- 流属性/单位：时间 / h
- 数量规则：H_partial / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`
- 来源：

###### 丢弃助行架实际消耗非执行处理容量服务 (`reserved_handling`)

完整处理及执行作业以外实际消耗的非执行工作站容量小时；采用一实际原始来源时钟及原生h，不采用仅预约小时或无关人员设备小时之和。采用treatment_total。

- 选定流：丢弃助行架实际消耗非执行处理容量服务
- 流属性/单位：时间 / h
- 数量规则：H_reserved / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`
- 来源：

#### 输出

##### 废物流

###### 含实际原包装的丢弃原始成人无轮助行架批次 (`discard_carrier`)

接收方接受框架、握把、脚垫、碎片及原包装全部组分的实际同状态完整废物批次。内部报废并非发运；采用直接毛重减皮重kg，不用平衡反推。采用waste_total。

- 选定流：含实际原包装的丢弃原始成人无轮助行架批次
- 流属性/单位：质量 / kg
- 数量规则：D_waste / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_waste`
- 来源：

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| source_partition | all inventory rows | 每原始来源、事件、实物及生命周期阶段只有一个环境责任方：ORIGINAL_I随原物V_i；ASSET_SOURCE先进入对应资产V_a再分寿命；CLEANING_SOURCE或SANITARY_SOURCE先进入原清洁任务或卫生使用；TREATMENT_SOURCE进入匹配实际处理；仅未被包含的接收后零售事件使用运输卡。来源B/D、实际原生活动及还原交换向量互不等同。各分配层先采用直接实测分项：x_h=x_direct_h+x_shared*d_h/sum_all d；不得在扣直接量后再分整个母总量。准确最终责任方份额保留实际已分原始量，仅略过证实已应用的层。完整合同须划分B_all=B_unassigned+sum_all B_exact_h，并还原numerator_h=(q_h/D_native)*B_unassigned+B_exact_h；原生D_native独立覆盖全部直接及共享原始活动，不等于目标q_h。准确责任方量不得再乘整任务份额。须比较组分、事件、时间、实物和生命周期阶段，不能仅看供应方ID。仅合并相同交换、属性和单位的原始分子，不得将kg加MJ或将标量小时加向量。范围、来源身份或分母未知表示不完整；保留失败、取消及闲置时实际消耗阶段。 | ghg-product-2011 |
| asset_lifetime | asset_building; asset_rack; asset_counter; asset_aio; asset_terminal; asset_router; asset_camera; asset_luminaire; asset_scale; asset_holder; asset_tape; asset_trolley | 每卡仅允许同一实际型号及物料清单，每实物实例a独立识别；不匹配的多型号须在完整前拆成独立卡。还原一个完整生命周期V_a：实际制造数量/原生D*B，加各实际安装、入场、维护、更换及终端阶段各自匹配活动/原生D*B或证实已展开原始量。不得将单物事件加到多物制造B后再除一次。内置部件不另购入。e_a_h与预期总寿命L_a必须同单位：建筑为净内部地面m2*h，排除空洞并使用实际互斥地面多边形；架为全部实际层级可用水平承载m2*h且不重复重叠；柜台为可用工作表面m2*h；其他设备为实物设备h。设备先按事前全部目的预约划分一条实物时间线：一体机、支付终端、路由器采用实际预约终端或端点容量秒；完整集成摄像机按camera_joint_timeline构建唯一采集、保留及闲置联合实物时间线并保留原责任历史；灯具采用互斥照明地面m2*秒；搬运车、秤、容器、卷尺各采用含闲置的自身实际原始预约实物秒。直接专用证据允许略去不存在的共享比率。f_a_h=e_a_h/L_a，采用实际暴露量及独立有据且不短于已观测累计量的L_a；F_class=sum_a f_a_h，不在购入时计整件。每历史池更正分子为f_new*V_new-f_old*V_old，保留新旧原始数量、原生D、阶段、来源版本及原Q。运行期更正采用修订预期L，不强行使历史和为1。仅最终退役时f_final_a_h=e_actual_a_h/sum_all_history e_actual_a，替换全部历史分配；无解释残差仍不完整。终端载体、运输和维修随同一历史份额一次，不按退役期销售分配。建筑仅含固定线路管路，卫生器具及列示独立资产互斥。物料清单、寿命或阶段未知，不得完整或置零。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | accepted_service; failed_original | 原始来源、事件及实测区间记录 | original_id; pool_id; lot_id; model_revision; actual_bom; channel_records; absence_evidence; acceptance_state; acceptance_event; event_time; cutoff; version; S_i; F_i; T_i; O_i; n_i; B_W_i; D_W_i; a_i; B_I_i; D_I_i; stage_owner; source_version; parent_presence_events; full_configuration_state; custody_ledger; waste_ledger; endpoint_weights; calibration; observed_close; predicted_close; source_id; event_id; object_id; stage_id; owner_id; attribution_level; actual_native_activity; direct_quantity; shared_quantity; all_drivers; exact_owner_quantity; child_id; child_merchandise_state; child_physical_custody; parent_presence_before; parent_presence_after; transition_cause; parent_open_present; parent_close_present; configuration_g_ID; manufacturer_site; actual_region; manufacturing_route; actual_material_component_BOM; original_grips_feet_fasteners_adjustment_parts; adult_nonwheeled_folding_evidence; factory_set_dimensions; original_packing_BOM; measured_original_gross_kg; actual_release_acceptance_specification; lot_release_evidence; actual_background_source_version; configuration_evidence_status | 实际接收时逐原物扫码并核实供应方完整实际配置及包装记录，核对发票、实物原物及不开包渠道证据，不得凭目录宣称未见物料清单。逐次观测真实保管与验收事件，记录原物、子份额、批次ID、gate、时间和接收方。父物存在数及完整配置分别计数。接收及交付时检查包装完整性、实际损坏及受潮状态；保留当期厂家批次存储说明，不编限值。实际废物载体采用经校准毛皮重，任何同一保留份额变化以无事件区间独立测量。保留供应W及每独立I阶段原生活动、B/D和责任版本。全过程以观察、房东账单图纸及区间检查核实排除过程及无服务设备的完整缺席。 对父物存在，逐事件核查前后完整未丢弃子件集合，仅按physical_stock有限最后子件变化类别计数，实物总移动另记。cp_goods及cp_waste只查看同一原始保管记录一次，不重复测量。 每个configuration_g_ID准入前及型号、地区、批次、BOM或来源修订时，检查实际厂家原始结构放行记录及供应商完整部件包装BOM。明确核实成人、无轮、折叠铝框结构及真实握把、脚垫、紧固和调节部件；其他材料与出厂预设尺寸分记，不作纯铝或目录重量。保留实际批次验收规格、来源运输需要的完整原物毛质量及实际制造来源版本。记录证据状态及原件关联，结构部件包装或来源证据缺失阻断准入。实际部件净量来自独立供应记录或已归属样本工作，不得开包或调节其后计入本未改动服务的商品。 | ID；父物存在指示及原父物Item(s)变化计数；独立完整配置Item(s)；子件状态；独立kg；校准秒；实际来源原生单位 | 每次接收、移动及验收状态变化；期初期末盘点；每服务区间全过程 | 声明池全过程、全部开闭店及失败区间和关联后续更正 | 实际来源、门店或接收方，含原始ID、范围及全部受益方 | 每参考流 | 供应批次物料及阶段来源；原事件扫码台账；校准称量；实际门店柜台证据；缺席记录及签署责任 |
| cp_electricity | utilities | retail_electricity | 原始来源、事件及实测区间记录 | meter_id; interval_id; register_start; register_end; reset_record; mean_W; delta_seconds; meter_mode; circuit_scope; direct_quantity; shared_quantity; all_drivers; contained_stage; source_id; event_id; object_id; stage_id; owner_id; attribution_level; actual_native_activity; exact_owner_quantity; source_version; camera_interval_id; camera_cell_start_seconds; camera_cell_end_seconds; camera_original_owner_pool_version; camera_joint_map | 先核实电路包含范围。在边界、复位及更换时读经校准寄存器，或将记录的实测区间平均功率在带时间戳非重叠区间积分，计量模式互斥。工作、设备闲置固定及照明来源分别计量，并按electricity_total记录实际直接任务量及完整预约设备时间或服务面积时间图。保留缺口、校准和准确已含子表阶段ID。 集成摄像机耦合电路使用实测E_c及cp_assets保留的同一camera_joint_timeline原责任图ID，对该来源替代通用设备工作闲置分配，不重复实物测量。 | kWh；W；秒；MJ；设备秒；m2*秒 | 每电表边界和区间、每复位换表；适合工作周期且经验证的完整功率记录频次 | 声明池全过程、全部开闭店及失败区间和关联后续更正 | 实际来源、门店或接收方，含原始ID、范围及全部受益方 | 每参考流 | 校准、原时间序列、电路图及完整来源受益方对账 |
| cp_staff | staff | assistant_duty | 原始来源、事件及实测区间记录 | person_id; duty_cell_id; actual_start; actual_end; original_purpose; issued_line_id; prior_reservation; all_purpose_capacity_seconds; actual_standby; native_source_scope; B_native; D_native; source_id; event_id; object_id; stage_id; owner_id; attribution_level; actual_native_activity; direct_quantity; shared_quantity; all_drivers; exact_owner_quantity; source_version | 在门店采实际排班、付薪值勤及带时间戳互斥人员单元；资源消耗前固定真实商业目的及行预约，将全部工作、闲置和失败单元对账至原付薪时间线。按staff_total核实实际用工服务原生来源、同人员小时分母及准确纳排阶段；不得假定工资到环境因子。 | 人员秒；人员小时；来源原生单位 | 每值勤单元、班次及更正；每原始来源版本 | 声明池全过程、全部开闭店及失败区间和关联后续更正 | 实际来源、门店或接收方，含原始ID、范围及全部受益方 | 每参考流 | 排班薪资出勤、实际时钟、已发行预约及完整来源范围 |
| cp_network | digital | network_access | 原始来源、事件及实测区间记录 | connection_id; interval_start; interval_end; direct_hours; shared_hours; all_endpoint_reservation_seconds; B_native; D_native; exact_owner_quantity; source_id; event_id; object_id; stage_id; owner_id; attribution_level; actual_native_activity; direct_quantity; shared_quantity; all_drivers; source_version | 读取实际原供应方可用记录及端点预约日志，对一条连接时间线、全部端点目的及未用失败预约对账。按digital_totals及source_partition核实原生h分母及来源阶段范围，包括实际本地设备与供应方重叠。 | 连接h；端点预约秒；供应方原生单位 | 每连接区间及来源合同版本 | 声明池全过程、全部开闭店及失败区间和关联后续更正 | 实际来源、门店或接收方，含原始ID、范围及全部受益方 | 每参考流 | 原合同及原生服务参考、可用日志及准确阶段排除证据 |
| cp_pos | digital | pos_application | 原始来源、事件及实测区间记录 | app_source_id; interval_start; interval_end; direct_hours; shared_hours; all_terminal_capacity_seconds; B_native; D_native; exact_owner_quantity; source_id; event_id; object_id; stage_id; owner_id; attribution_level; actual_native_activity; direct_quantity; shared_quantity; all_drivers; source_version | 保留实际应用可用区间及原始全部目的终端容量预约，独立于任务成败；审核真实供应方远端资源、原生h及准确本地排除。离线本地软件供给须有匹配实际可用来源，不虚构云服务。 | 应用h；终端容量秒；原生单位 | 每可用区间、预约及来源版本 | 声明池全过程、全部开闭店及失败区间和关联后续更正 | 实际来源、门店或接收方，含原始ID、范围及全部受益方 | 每参考流 | 实际合同可用范围、原始容量图及供应方来源阶段 |
| cp_payment | digital | payment_attempt; payment_reserved | 原始来源、事件及实测区间记录 | attempt_id; original_request_id; issued_line_id; prior_purpose; d_j_h; all_line_purposes; direct_attempts; shared_attempts; D_attempt; executed_stage_extent; consumed_nonprocessing_extent; actual_capacity_hours; source_clock; native_contract; capacity_unit; prior_capacity_time_map; direct_capacity_hours; shared_capacity_hours; B_native; D_native; exact_owner_quantity; source_id; event_id; object_id; stage_id; owner_id; attribution_level; actual_native_activity; direct_quantity; shared_quantity; all_drivers; source_version | 在结果产生前采每实际已发授权及父子ID，含失败；保留原始已发行及资源消耗前目的图。取得供应方独立完整尝试原生分母及执行和非执行原来源范围。逐原尝试核对全部责任份额；独立记录payment_reserved实际非执行source_clock、native_contract及actual_capacity_hours，保留直接共享及准确责任份额，不虚构新尝试。 | 授权尝试次数；已发行数；实际非执行容量h；来源时钟秒；capacity_unit*秒预约驱动量；各阶段原生活动独立记录 | 每实际请求、尝试、来源阶段及更正 | 声明池全过程、全部开闭店及失败区间和关联后续更正 | 实际来源、门店或接收方，含原始ID、范围及全部受益方 | 每参考流 | 原授权购物篮日志、供应方独立分母及阶段对账 |
| cp_assets | assets | asset_building; asset_rack; asset_counter; asset_aio; asset_terminal; asset_router; asset_camera; asset_luminaire; asset_scale; asset_holder; asset_tape; asset_trolley | 原始来源、事件及实测区间记录 | asset_id; model_revision; actual_bom; physical_instance_quantity; stage_id; actual_stage_activity; B_native; D_native; actual_exposure; expected_lifetime; all_history_exposure; prior_reservation; geometry; source_version; old_vector; new_vector; original_Q; source_id; event_id; object_id; owner_id; attribution_level; actual_native_activity; direct_quantity; shared_quantity; all_drivers; exact_owner_quantity; camera_interval_id; camera_cell_start_seconds; camera_cell_end_seconds; camera_capture_request_id; camera_capture_profile; camera_capture_footprints; camera_stored_source_id; camera_retention_start_seconds; camera_retention_end_seconds; camera_stored_record_state; camera_original_owner_pool_version; camera_idle_reservation_footprints; camera_coverage_contract; camera_clock_calibration; camera_geometry_calibration | 安装及每来源变化时检查实际同型完整实物、物料及组分重叠。用经校准设备测量实际净地面多边形、各水平架层及柜台表面长度，排除空洞及重叠。记录一条实物设备时间线、事前互斥目的预约及实际暴露；集成摄像机按camera_joint_timeline采全部实际采集、保留及闲置原目的足迹和存储状态记录、同配置完整覆盖合同、校准时间戳及米坐标多边形；当前采集与仍保留旧来源联合划分唯一实物区间，重复帧不产生新设备小时。保留贯穿存储及全部历史的原责任方池版本。保留全部安装、维修、运输和终端原生来源及独立预期寿命依据。按asset_lifetime对账全部历史受益方暴露，修订或退役时替换每旧版本。本例常规勘测或零售值勤实际用设备须进入具名实际资产物料范围；真正专用于LCA研究的仪器可事前独立排除，后来混用按真实来源纳入。 | Item(s)；m；m2；秒；设备h；m2*h；阶段原生单位 | 每安装、来源或阶段变化；完整暴露区间；每修订退役 | 声明池全过程、全部开闭店及失败区间和关联后续更正 | 实际来源、门店或接收方，含原始ID、范围及全部受益方 | 每参考流 | 实际物料及供应来源；校准几何记录；实物时钟责任台账；完整寿命修订 摄像机另需实际同质覆盖权合同、采集配置、原存储记录创建删除日志、完整全部责任方并集面积时间线及份额和为一的实物时钟闭合。 |
| cp_cleaning | cleaning | premises_cleaning | 原始来源、事件及实测区间记录 | cleaning_job_id; signed_scope; original_reserved_surface; direct_reserved_surface; shared_reserved_surface; all_reserved_surface; measured_polygons; worked_surface; accepted_surface; B_native; D_native; stage_id; exact_owner_quantity; source_id; event_id; object_id; owner_id; attribution_level; actual_native_activity; direct_quantity; shared_quantity; all_drivers; source_version | 实际原始预约时保留签署完整任务范围及预约表面多边形，包含全部原始直接共享目的。独立测原始总D和几何；观测实际作业、验收表面及全部执行取消阶段。按cleaning_total核实实际完整组分资源原生向量、清洁设备工具容器、公用表、运输及废物接收完成；不假定已存在供应方。 | 预约、作业、验收m2分别记录；各阶段原生单位 | 每实际原始预约及每实际阶段更正 | 声明池全过程、全部开闭店及失败区间和关联后续更正 | 实际来源、门店或接收方，含原始ID、范围及全部受益方 | 每参考流 | 签署范围、实测多边形、原生分母及完整实际阶段资源证据 |
| cp_sanitary | sanitary | sanitary_access | 原始来源、事件及实测区间记录 | occasion_id; user_id; entry_time; exit_time; original_visit_or_shift; direct_capacity_hours; shared_capacity_hours; target_reserved_purpose_seconds; all_reserved_purpose_seconds; D_sanitary; water_meter; sewer_carrier; density_gross_kg; density_tare_kg; density_volume_m3; density_temperature; fitting_id; actual_exposure; expected_lifetime; all_history_exposure; source_clock; native_contract; stage_id; B_native; D_native; exact_owner_quantity; source_id; event_id; object_id; owner_id; attribution_level; actual_native_activity; direct_quantity; shared_quantity; all_drivers; source_version | 记录真实唯一设施进入离开及其事前原班次访问目的，交付数据保护个人信息。观测原始实际设施预约容量h及独立D_sanitary、native_contract、source_clock；按sanitary_total保留完整窗口互斥目的时钟及直接共享容量集合。读取实际校准供排水测量，需体积换算时采用实测温度下同状态重力密度；入口表不得再扣内部回用。核实完整卫生器具物料寿命及实际清洁、运输、处理阶段及来源ID；与场所清洁建筑来源区分。 | 设施容量h；独立使用次数；秒；m3；kg；kg/m3；温度；器具设备h；原生单位 | 每实际使用次、计量区间及来源寿命变化 | 声明池全过程、全部开闭店及失败区间和关联后续更正 | 实际来源、门店或接收方，含原始ID、范围及全部受益方 | 每参考流 | 真实使用目的时钟、校准、原生分母、器具历史及准确阶段排除 |
| cp_transport | freight | loaded_transport; empty_transport; idle_transport | 原始来源、事件及实测区间记录 | trip_id; segment_id; consignment_id; event_id; original_purpose; attribution_level; actual_assigned_quantity; payload_kg; distance_km; powered_seconds; vehicle_tare; allowable_payload; cargo_geometry; prior_reserved_capacity; all_mode_drivers; source_stage; B_native; D_native; source_id; object_id; stage_id; owner_id; actual_native_activity; direct_quantity; shared_quantity; all_drivers; exact_owner_quantity; source_version | 每实际区段观测路线、时钟及载货、空驶、有动力状态。采用经校准同配置毛皮重或实测货物份额确定载荷，仅扣外部不随行称量容器，并独立修正车辆非货物状态变化。将实载对象对账至供应方匹配载荷及互斥排除对象，后者仍有运输责任。保留实际技术载荷皮重或实测净货厢几何，以及出发前全部受益方预约。按transport_total审核各下层同模式分母、实际已分来源范围及原生供应参考。 | kg；m3；km；秒；吨公里；车辆公里；车辆小时；各模式驱动量分别记录 | 每实际区段、预约、保管事件及更正 | 声明池全过程、全部开闭店及失败区间和关联后续更正 | 实际来源、门店或接收方，含原始ID、范围及全部受益方 | 每参考流 | 校准载荷几何、路线时钟、来源阶段、实际供应单位及完整受益方闭合 |
| cp_waste | residual | discard_carrier | 原始来源、事件及实测区间记录 | waste_consignment_id; dispatch_time; carrier_state; constituent_record; gross_kg; tare_kg; holder_id; receiver_acceptance; returned_waste_id; original_owner; final_fate; waste_ledger; endpoint_weights; calibration; source_id; event_id; object_id; stage_id; owner_id; attribution_level; actual_native_activity; direct_quantity; shared_quantity; all_drivers; exact_owner_quantity; source_version; child_id; child_merchandise_state; child_physical_custody; parent_presence_before; parent_presence_after; transition_cause; parent_open_present; parent_close_present; original_id; event_time; custody_ledger; observed_close; predicted_close | 实际废物发运时用经校准秤称完整同状态批次毛皮重；实物核查原组分状态及接收方签署接收条件。独立盘库存，测实际退回保留份额及任何无事件变化。关联每原物份额、事件、接收方及去向；实际废物退回是新实物事件，不是状态修订。库存平衡仅作physical_stock校验。 父物存在字段为同一原始台账校验视图，最后子件由商品转留置废物不是总发运，之后废物发运不得再次移除父物。 | kg；独立原父物Item(s)变化；子件状态及存在指示；校准秒 | 每发运、退回及状态事件和独立截止盘点称量 | 声明池全过程、全部开闭店及失败区间和关联后续更正 | 实际来源、门店或接收方，含原始ID、范围及全部受益方 | 每参考流 | 校准、原始磅单、全部组分接收条件、保管记录及最终去向证据 |
| cp_treatment | residual | full_treatment; partial_handling; reserved_handling | 原始来源、事件及实测区间记录 | treatment_request_id; receiver_intake_id; original_portion_id; R_intake; U_completed; all_completed_U; consumed_nonprocessing_extent; prior_capacity_time; actual_capacity_hours; source_clock; native_contract; exact_owner_quantity; B_native; D_native; stage_id; original_owner; source_version; source_id; event_id; object_id; owner_id; attribution_level; actual_native_activity; direct_quantity; shared_quantity; all_drivers; execution_interval_id; direct_owner_id; direct_pool_id; direct_version; execution_start_seconds; execution_end_seconds; dedicated_scope_proof; direct_native_activity; direct_resource_quantity; source_all_owner_closure; child_portion_lineage; clock_start_error_seconds; clock_end_error_seconds; clock_start_resolution_seconds; clock_end_resolution_seconds; clock_calibration_id; missing_interval_evidence | 独立用实际经校准毛皮重称接收方处理前R及唯一原始已完成U份额。部分执行按treatment_total仅允许直接实测细分：在已识别专用工作站，逐互斥执行区间记录原始最终责任方池版本及经校准始末时钟秒，保留直接原生资源读数、实际已分来源量、完整原生B/D及独立全部责任方来源闭合。每次进出、责任资源边界改变或拆合时停止并重启区间，重启前观测准确父子谱系。用原时钟来源日志独立核对完整区间覆盖。保留时钟校准、分辨率、漂移误差界限，按treatment_total计算明确同单位u_seconds、u_h及duration_lower_h；端点缺失、谱系覆盖未知或时长下界非正表示不完整，不填补、插值或用质量代理。实际共享执行而未直接细分须经审查扩展。独立记录reserved_handling的实际消耗非执行容量h、source_clock、native_contract及事前全部责任方同单位容量时间图，不用仅预约来源，不重复完整或部分阶段。替换全部历史完成来源责任版本。 | 独立D/R/U kg；原份额ID；校准时钟秒；直接实测执行h；实际非执行容量h；各来源原生资源单位及容量时间驱动量分别记录 | 每实际接收完成；每执行始末及进出责任来源拆合边界；每非执行来源区间及修订 | 声明池全过程、全部开闭店及失败区间和关联后续更正 | 实际来源、门店或接收方，含原始ID、范围及全部受益方 | 每参考流 | 独立接收完成证据；直接细分表及专属责任时钟区间；校准误差界限及无缺失事件覆盖；原始全部责任方来源守恒 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| admission | all inventory rows | 仅采用范围内产品及实体专门店渠道。批次接收时核实厂家型号、地区、版本、完整原物及包装物料清单；不允许整箱、青少年型或有轮型替代。实际门店保管及柜台凭证证明渠道，网页不能证明。目录质量、尺寸、承重或保修均不得变为现场质量、分配驱动量或寿命。核实仅电子凭证、无现场开包、适配、试用、重包或演示。全过程无服务设备证据包括房东、共享、备用及闭店供给。实际其他路线须经状态特定审查扩展，完整前固定方法。 实际核实的原始完整框架物料清单必须包含出厂实际握把、脚垫、紧固件及调节部件；不得将完整助行架绑定为纯铝。商业Each不证明密封纸箱、包装组成或实测质量。该零售服务及其包装既不确立无菌也不确立非无菌状态、临床适用性、法律合规或安全使用批准，不得从目录或本PCR推断上述结论。 | original_id; lot_id; model_revision; actual_bom; channel_records; absence_evidence | 适用性及范围证据 | un-cpc-62274; drive-walkers-2026; drive-10200-page |
| service_count | accepted_service | 采集前固定同配置池h及覆盖截止日。Q为截止时具有一次最终有效完整配置验收的不同original_id数，不采用总交付再重复减撤销。仅财务退款不改变仍有效验收；即使无实物退回，撤销也移除服务；隔离本身不撤销有效验收。拒收或开包退回不自动成为废物。晚到证据替换原池分母、来源责任及全部历史分子和版本；实际新移动保留事件日期。所有失败或零销售批次仍留在事前固定同配置池中；Q=0时不可归一化，不得删除。 | original_id; pool_id; acceptance_state; acceptance_event; event_time; cutoff; version | Q最终有效服务数 |  |
| goods_responsibility | failed_original | 每件原物i保留互斥S_i+F_i+T_i+O_i=1：S为最终有效验收商品；F为确认失败、丢弃或丢失的原物责任；T为有凭证的持续供应方、内部或下游责任；O为无论实物所在何处尚未解决的责任。不得用当前碎片kg推断背景责任。W_i为完整实际供应方发运处原物制造和包装，按匹配件数单位n_i*B_W_i/D_W_i还原。I_i为独立实际入场及搬运来源向量，每实际阶段按a_i*B_I_i/D_I_i或证实已展开的原始量还原，不得用件数分母除运输。已包含I与独立I模式以阶段守恒为据互斥。V_i=W_i+I_i。N_F=sum_i F_i；N_F>0时failed_original每件背景为sum_i(F_i*V_i)/N_F，N_F/Q仅展开该原始总量一次。穷尽证据证明N_F=0时略去该除法；未知表示不完整。成功S背景不属于增量RETAIL；单独命名GOODS系统才加sum_i S_i*V_i/Q一次。T/O向量及持续责任须披露，不得为零或重复F。整件转入专用资产须经保留来源的审查扩展，不得新增制造。 | original_id; S_i; F_i; T_i; O_i; n_i; B_W_i; D_W_i; a_i; B_I_i; D_I_i; stage_owner; source_version | N_F及原始整件V_i责任 |  |
| physical_stock | accepted_service; failed_original; discard_carrier | 父物总体为在零售商保管内至少有一个实物在场、尚未丢弃商品子件的original_id，不是完整合格配置数或废物kg。独立观测期初期末每父物存在状态及完整child_id、状态、保管集合；逐实际事件保留前后存在指示。仅定义以下有限互斥变化计数：supplier_receipt_01、customer_return_01、internal_in_01分别为供应到货、顾客退回、内部接收实际导致的0→1；customer_handover_10、supplier_return_10、internal_out_10分别为最后一个未丢弃子件经实际相应gate离开导致的1→0；discard_lastchild_10为现场最后一个未丢弃子件实际转为留置废物；confirmed_missing_lastchild_10必须有独立确认最后一个未丢弃子件消失的证据，不是未解释残差。每original_id及event_id只能属于一个原因，或没有父物变化。尚有其他未丢弃子件时新增碎片不构成0→1；离开部分但仍留子件不构成1→0。parent_close_present=parent_open_present+supplier_receipt_01+customer_return_01+internal_in_01-customer_handover_10-supplier_return_10-internal_out_10-discard_lastchild_10-confirmed_missing_lastchild_10。不设置独立状态变化调节项。实物总移动另记台账，不能替代上述变化计数。验收撤销、隔离、财务变化或无移动记录修正不产生保管变化；真实丢弃处置仅属于上述商品转留置废物类别，并非之后发运。已离开父物不得因无移动F或丢弃决定再次退出。留置废物平衡为close_kg=open_kg+actual_condemned_kg+actual_waste_returns+independently_measured_same_retained_portion_change-dispatched_kg-sample_exit_kg-confirmed_missing_kg；该独立质量状态项必须用无事件同一保留份额端点毛皮重及实际校准时钟测得，不用父物数或闭合反推。每个分类型台账均定义residual=observed_close-predicted_close，正负都须调查，不虚构转移、排放或强制修正。子件覆盖或丢失确认未知则完整性未解决。 | child_id; child_merchandise_state; child_physical_custody; parent_presence_before; parent_presence_after; transition_cause; parent_open_present; parent_close_present; original_id; event_id; event_time; custody_ledger; waste_ledger; endpoint_weights; calibration; observed_close; predicted_close | 有限父物变化计数及独立分类型库存残差 |  |
| source_partition | all inventory rows | 每原始来源、事件、实物及生命周期阶段只有一个环境责任方：ORIGINAL_I随原物V_i；ASSET_SOURCE先进入对应资产V_a再分寿命；CLEANING_SOURCE或SANITARY_SOURCE先进入原清洁任务或卫生使用；TREATMENT_SOURCE进入匹配实际处理；仅未被包含的接收后零售事件使用运输卡。来源B/D、实际原生活动及还原交换向量互不等同。各分配层先采用直接实测分项：x_h=x_direct_h+x_shared*d_h/sum_all d；不得在扣直接量后再分整个母总量。准确最终责任方份额保留实际已分原始量，仅略过证实已应用的层。完整合同须划分B_all=B_unassigned+sum_all B_exact_h，并还原numerator_h=(q_h/D_native)*B_unassigned+B_exact_h；原生D_native独立覆盖全部直接及共享原始活动，不等于目标q_h。准确责任方量不得再乘整任务份额。须比较组分、事件、时间、实物和生命周期阶段，不能仅看供应方ID。仅合并相同交换、属性和单位的原始分子，不得将kg加MJ或将标量小时加向量。范围、来源身份或分母未知表示不完整；保留失败、取消及闲置时实际消耗阶段。 | source_id; event_id; object_id; stage_id; owner_id; attribution_level; actual_native_activity; B_native; D_native; direct_quantity; shared_quantity; all_drivers; exact_owner_quantity; source_version | 互斥原始来源分子及已应用层证据 | ghg-product-2011 |
| electricity_total | retail_electricity | 每互斥实际电路区间采用末初表差并按记录修正复位及换表，或sum measured mean_W*delta_seconds/3600000 kWh，两模式互斥。kWh乘3.6换MJ一次。直接零售来源量保留；共享设备工作kWh采用实际独立计量任务分项，共享设备闲置及固定kWh采用含空置失败预约的实测预约设备秒，共享照明kWh采用实际互斥服务地面m2*秒。先划分实测母来源池，再用这些不同单位驱动量，并对其kWh总量对账。正来源不得使用未知或零总驱动量。仅当母表确含相同清洁或卫生来源区间且已在该服务内完整还原时才扣相应子表；独立表不扣。E_retail_MJ为已归属兼容MJ之和，不进行第二次归属。 仅对不可分的集成摄像机电路，采用camera_joint_timeline对实际实测电路单元提供唯一联合原责任方份额，替代以上通用工作闲置分配，不对同一摄像机来源二次分配。 | meter_id; interval_id; register_start; register_end; reset_record; mean_W; delta_seconds; meter_mode; circuit_scope; direct_quantity; shared_quantity; all_drivers; contained_stage; camera_interval_id; camera_cell_start_seconds; camera_cell_end_seconds; camera_original_owner_pool_version; camera_joint_map | E_retail_MJ归属后原始电量 |  |
| staff_total | assistant_duty | H_staff=sum本池归属实际付薪人员秒/3600。将一人实际时间线分为互斥值勤单元；直接单元随实际原请求目的。共享柜台或行政单元采用资源消耗前固定的真实已发购物篮行预约，每原行在含失败未用请求的全部受益方间仅计一次；闲置单元采用同期全部实际目的的事前值勤容量秒。预约与实际消耗待命分别记录。不得把同时任务相加成人员时间，也不得按成功销售分配。服务背景为实际用工值勤来源及原生人员小时D，排除已另计场所、本地公用事业、数字服务、清洁及卫生阶段；实际且互斥的远端雇主行政保留。雇员通勤及家庭个人活动属于增量gate外辅助活动；现场卫生设施使用仍纳入。 | person_id; duty_cell_id; actual_start; actual_end; original_purpose; issued_line_id; prior_reservation; all_purpose_capacity_seconds; actual_standby; native_source_scope; B_native; D_native | H_staff归属后原始人员小时 |  |
| digital_totals | network_access; pos_application | 网络区间n的h_n为一条实测连接时间线，秒/3600换小时。直接连接份额保留实际已分h；共享h按事前独立固定的全部实际终端和目的预约端点连接秒分配，含闲置失败预约，不得按终端重复路由器区间。H_network汇总已归属h_n。H_pos采用一条实际应用可用时间线，按全部目的原始预约终端容量秒分配，与执行任务时钟互斥；零交易仍保留正闲置服务。各供应来源原生D为独立同单位完整来源范围，须由实际合同和原始资源阶段核实。本地计算机、路由器、支付终端、摄像机资本及现场电力仅在准确范围证据支持时从供应向量排除；真正供应方远端资本和能源保留。 | connection_id; app_source_id; interval_start; interval_end; direct_hours; shared_hours; all_endpoint_reservation_seconds; all_terminal_capacity_seconds; B_native; D_native; exact_owner_quantity | H_network及H_pos原始原生小时 |  |
| payment_total | payment_attempt; payment_reserved | 每实际发出的授权尝试j均独立于结果计数。资源消耗前以原始已发购物篮行目的定义d_j_h为h的真实预约已发行数，之后不得拆合原行改变分配；a_j_h=d_j_h/sum_all d_j。A_payment为互斥直接目标尝试及共享实际尝试*a_j_h之和。供应方D_attempt独立统计全部原始实际尝试，包括失败；按各自原生范围分别还原实际执行及实际消耗非执行阶段，再采用source_partition。取消但未发出尝试的请求不虚构尝试。H_payment_reserved为已证实单一原服务时钟及原生合同中的实际消耗非执行授权容量h；直接来源分项优先，共享容量h采用资源消耗前同单位全部目的预约容量时间份额。排除尝试供应方已含全部阶段，保留实际原来源原生D及准确责任方量。合同、时钟或阶段身份未知则不完整，不虚构小时服务。不得用执行秒重写固定尝试目的。 | attempt_id; original_request_id; issued_line_id; prior_purpose; d_j_h; all_line_purposes; direct_attempts; shared_attempts; D_attempt; executed_stage_extent; consumed_nonprocessing_extent; actual_capacity_hours; source_clock; native_contract; capacity_unit; prior_capacity_time_map; direct_capacity_hours; shared_capacity_hours; B_native; D_native | A_payment归属后原始尝试数；H_payment_reserved实际消耗容量原始h |  |
| asset_lifetime | asset_building; asset_rack; asset_counter; asset_aio; asset_terminal; asset_router; asset_camera; asset_luminaire; asset_scale; asset_holder; asset_tape; asset_trolley | 每卡仅允许同一实际型号及物料清单，每实物实例a独立识别；不匹配的多型号须在完整前拆成独立卡。还原一个完整生命周期V_a：实际制造数量/原生D*B，加各实际安装、入场、维护、更换及终端阶段各自匹配活动/原生D*B或证实已展开原始量。不得将单物事件加到多物制造B后再除一次。内置部件不另购入。e_a_h与预期总寿命L_a必须同单位：建筑为净内部地面m2*h，排除空洞并使用实际互斥地面多边形；架为全部实际层级可用水平承载m2*h且不重复重叠；柜台为可用工作表面m2*h；其他设备为实物设备h。设备先按事前全部目的预约划分一条实物时间线：一体机、支付终端、路由器采用实际预约终端或端点容量秒；完整集成摄像机按camera_joint_timeline构建唯一采集、保留及闲置联合实物时间线并保留原责任历史；灯具采用互斥照明地面m2*秒；搬运车、秤、容器、卷尺各采用含闲置的自身实际原始预约实物秒。直接专用证据允许略去不存在的共享比率。f_a_h=e_a_h/L_a，采用实际暴露量及独立有据且不短于已观测累计量的L_a；F_class=sum_a f_a_h，不在购入时计整件。每历史池更正分子为f_new*V_new-f_old*V_old，保留新旧原始数量、原生D、阶段、来源版本及原Q。运行期更正采用修订预期L，不强行使历史和为1。仅最终退役时f_final_a_h=e_actual_a_h/sum_all_history e_actual_a，替换全部历史分配；无解释残差仍不完整。终端载体、运输和维修随同一历史份额一次，不按退役期销售分配。建筑仅含固定线路管路，卫生器具及列示独立资产互斥。物料清单、寿命或阶段未知，不得完整或置零。 | asset_id; model_revision; actual_bom; physical_instance_quantity; stage_id; actual_stage_activity; B_native; D_native; actual_exposure; expected_lifetime; all_history_exposure; prior_reservation; geometry; source_version; old_vector; new_vector; original_Q | F_class及含历史替换的生命周期向量 |  |
| cleaning_total | premises_cleaning | 仅允许实际签署、同范围且完整的场所清洁预约合同。原始D_clean为全部直接责任方及共享预约的独立实测原始预约表面m2总量；已作业或已验收m2仅为结果校验，并非D。C_clean为目标直接原始预约m2加未分配共享原始预约m2按资源消耗前互斥受益方预约表面图加权之和，各同单位分母须完整且为正。以实际测得多边形及原始任务ID对预约面积对账；失败、取消或未作业时实际资源阶段仍纳入。还原人工、清洁剂、水、废水、工具容器资产和运输的实际完整来源阶段向量；source_partition区分准确责任方阶段及已另计本地公用事业。不得虚构供应方或成功服务因子；实际完整范围未知则不完整。实际来源、原生数量及阶段范围独立于标量预约m2。 | cleaning_job_id; signed_scope; original_reserved_surface; direct_reserved_surface; shared_reserved_surface; all_reserved_surface; measured_polygons; worked_surface; accepted_surface; B_native; D_native; stage_id; exact_owner_quantity | C_clean归属后原始预约m2及完整实际来源 |  |
| sanitary_total | sanitary_access | 原生服务为一实际现场卫生设施预约容量小时，并非成功使用次或整班次数。完整前核实一个真实完整同设施服务范围、独立原始设施容量h分母D_sanitary、原始时钟及来源期间。自行组装的实际原期间来源仅含各器具按asset_lifetime用实际设备h/预期总寿命计得的该期间生命周期，不得将整个器具采购除以短期间。H_sanitary=sum实际直接已分设施容量h+共享实际原容量h*target_reserved_purpose_seconds/all_reserved_purpose_seconds，采用事前完整互斥的雇员原付薪班次或顾客唯一门店访问目的图，含闭店、闲置及失败预约。预约不等于实际消耗，原范围须确立实际供给预约容量及消耗阶段。实际进入离开使用次仅为唯一观测子事件，不按开水龙头重复计，也不作为分配分母。直接供排水及事件资源随实测原使用次责任并沿用同一固定班次访问图；准确责任原始份额不再乘容量份额。还原实际供水来源及直接实测完整污水载体及匹配原生B/D；完整载体需体积转kg时，采用实际温度下经校准已知体积的同状态重力密度，不由仅水平衡推算。保留实际卫生清洁、运输及处理，排除已另计准确场所清洁本地公用阶段，并从建筑排除器具。实际家庭及通勤在gate外。实际合同原生范围、时钟、寿命或正全部目的分母缺失表示不完整，不虚构服务包或置零。 | occasion_id; user_id; entry_time; exit_time; original_visit_or_shift; direct_capacity_hours; shared_capacity_hours; target_reserved_purpose_seconds; all_reserved_purpose_seconds; D_sanitary; water_meter; sewer_carrier; density_gross_kg; density_tare_kg; density_volume_m3; density_temperature; fitting_id; actual_exposure; expected_lifetime; all_history_exposure; stage_id; B_native; D_native; exact_owner_quantity; source_clock; native_contract | H_sanitary实际设施容量原始h及互斥实际来源 |  |
| transport_total | loaded_transport; empty_transport; idle_transport | 记录来源→批次→事件→原始目的责任方及起始attribution_level。各剩余层中，载货驱动量为实际匹配载荷吨*区段km，空驶为出发前固定因果预约货运容量*实际空驶km，有动力静止为同单位因果预约容量*实际有动力小时。须独立从车辆允许净载荷、皮重或净货厢几何及真实预约确定实际约束kg或m3，含失败未用预约，不得后来任选质量或体积。kg/1000换t、秒/3600换h，各一次。每模式在每一层都有完整且为正的全部受益方同单位分母；空驶来源下层不得退回当前载体kg。实际来源原生tkm、车辆km及车辆h始终是标量，与a*B/D分开。供应方已分到批次、事件或最终责任方时，从实际已分原生量开始，仅略过证实已应用层。T_loaded、T_empty、T_idle仅汇总兼容的最终归属独立标量活动；已包含原始I、资产、任务及处理阶段保留校验并仅进入其自身来源向量一次。阶段覆盖或容量证据未知则不完整；零距离不抹除实际有动力静止。 | trip_id; segment_id; consignment_id; event_id; original_purpose; attribution_level; actual_assigned_quantity; payload_kg; distance_km; powered_seconds; vehicle_tare; allowable_payload; cargo_geometry; prior_reserved_capacity; all_mode_drivers; source_stage; B_native; D_native | T_loaded吨公里；T_empty公里；T_idle小时 |  |
| waste_total | discard_carrier | D_waste为发出gate处实际同状态批次毛重kg减皮重kg之和；保管库存、接收R及原始商品N_F互相独立。经校准皮重仅排除外部称量容器，不排除实际随行原包装或碎片。废物退回为与原尝试关联的真实独立移动，不得作为虚构负处理或第二次报废。保留全部组分和实物状态接收许可、来源责任及批次证据。完整载体之外不再计组分排放或信用。该输出为按treatment_total关联完整或部分实际处理来源的实物载体，不再对同一输出挂接废物处理背景。最终去向未知则不完整。 | waste_consignment_id; dispatch_time; carrier_state; constituent_record; gross_kg; tare_kg; holder_id; receiver_acceptance; returned_waste_id; original_owner; final_fate | D_waste原始发运kg及匹配实际去向 |  |
| treatment_total | full_treatment; partial_handling; reserved_handling; discard_carrier | 独立测实际发运D、接收方处理前净接收R及实际完成匹配完整处理的唯一原始处理前份额U。U_treatment为直接目标已完成份额与按实际原始同状态接收责任图分配的共享已完成份额之和；每一剩余完整处理分母仅含对应已完成U原始接收，不含拒收或未完R。完整B/D必须匹配实际组分、状态及完整已执行阶段。之后完成时替换原责任方来源版本及差量，不重复增加。适用的部分执行路线仅允许直接实测细分：每实际执行区间有一个明确原始最终责任方、池及版本，以及专用实物工作站资源边界。取得经校准时钟秒表示的实际始末时间，duration_h=(execution_end_seconds-execution_start_seconds)/3600，仅换算一次且时长非负有限；H_partial为这些直接归属实际执行h之和。逐项实测原生资源量及证实实际已分供应方量属于准确原区间、份额和责任方；在每一剩余来源、批次、事件和责任层保留实际已分值、完整来源范围、原生B/D及独立全部责任方来源闭合，不再乘目标份额。不允许未解决共享执行池、采样插值kg*time、接收质量代理或之后选择算法。每次进入离开、责任方或资源边界改变、拆分或合并时，停止旧区间；记录实际父子份额谱系及直接资源细分后才能建立独立新区间，不将母资源复制给各子件。记录时钟校准、分辨率及漂移界限：u_seconds=clock_start_error_seconds+clock_end_error_seconds+clock_start_resolution_seconds+clock_end_resolution_seconds，各端点误差界限包含实际校准漂移；u_h=u_seconds/3600，duration_lower_h=duration_h-u_h。duration_lower_h非正、端点缺失、变化未观测、谱系未解或来源覆盖未闭合均表示不完整，不置零或填补缺口。实际同时共享但未完整直接细分的区间须先经单独方法扩展审查。实际消耗的接收前及非执行来源采用自身实测原生范围/B/D。H_reserved为已核实原生合同及原时钟上的实际消耗单工作站容量h；直接细分优先，共享非执行h仅在每一剩余层按完整事前因果同单位预约容量时间图分配。该量独立于执行h及已完成U，两者为零时仍保留。完整处理、部分执行及实际消耗非执行阶段集合以原来源闭合为据互斥。原生范围、时钟或数量未知则不完整。仅接收不等于处理，不自动给予回收信用、组成或成功因子。 | treatment_request_id; receiver_intake_id; original_portion_id; R_intake; U_completed; all_completed_U; execution_interval_id; direct_owner_id; direct_pool_id; direct_version; execution_start_seconds; execution_end_seconds; dedicated_scope_proof; direct_native_activity; direct_resource_quantity; source_all_owner_closure; child_portion_lineage; clock_start_error_seconds; clock_end_error_seconds; clock_start_resolution_seconds; clock_end_resolution_seconds; clock_calibration_id; missing_interval_evidence; consumed_nonprocessing_extent; prior_capacity_time; actual_capacity_hours; source_clock; native_contract; exact_owner_quantity; B_native; D_native; stage_id; original_owner; source_version | U_treatment千克；直接实测H_partial小时；H_reserved小时；准确原责任方来源闭合 |  |
| one_normalization | all inventory rows | 显示的原生标量q_row与实际B/D展开必须分开。对每交换x，还原全部互斥核心原始分子n_core_x、必要准确责任方补充分子n_exact_x及兼容外部归一化z_m_x*original_D_m，保留原来源、池、版本及单位。Result_x=(n_core_x+n_exact_x+sum_disjoint z_m_x*original_D_m)/Q。不得重加已由N_F/Q展开的失败原物或已在完整实物、任务向量内的阶段。所有显示卡采用每参考流及reference_flow基准；协议采原始总量，不预除Q。Q及全部已计算原生D、寿命、正共享驱动总量必须为正。证明缺席或直接专用分支略去不存在比率，未知不得置零。完整表示实际实物、背景来源身份、原生分母、阶段、去向及现场数量均有证据；缺失UUID可保留候选未验证，但不得冒称已绑定。 通用raw_card_activity为该行已由service_count、electricity_total、staff_total、digital_totals、payment_total、asset_lifetime、cleaning_total、sanitary_total、transport_total或treatment_total算得的确切未归一化q_row标量，不是另测数量。n_core_x为这些原来源兼容还原核心交换，n_exact_x为source_partition的实际最终责任方专属原量且排除已在n_core_x内的份额。z_m_x及original_D_m为同一外部原归一化交换及其独立有据原分母，不是目标Q。source_id和source_version保留实际来源原件，original_pool为原pool_id，exchange_property_unit为原向量实际交换元数据，相同后方可汇总。 | Q; raw_card_activity; n_core_x; n_exact_x; z_m_x; original_D_m; source_id; original_pool; source_version; exchange_property_unit | 仅归一化一次的兼容结果向量 |  |
| camera_joint_timeline | asset_camera; retail_electricity | 保留真实集成摄像、采集及本地存储硬件整件。本方法适用的分配单位为实际合同中的同质受保护地面覆盖权；必须证明实际共同采集分辨率、频次、编码及完整采集、保留和闲置服务范围，并证明其适用于被保留原记录。这是固定PCR分配设计，不宣称已存在合同，也不以相同面积证明相同用电。实际同时配置不同或完整覆盖权依据未证实则不完整，须经审查扩展，不得后来改用字节或帧加权。用全部采集预约变化、实际保留来源创建删除到期、责任几何配置变化及闲置预约构建同一设备时间线。采用校准秒，每互斥单元c的delta_seconds_c=end-start。对每原始责任方池h，U_h_c为该单元内实际有效采集预约地面足迹、仍在本地保留的原来源足迹和实际闲置预约足迹的平面几何并集。被保留原来源ID沿用实际原采集足迹及原责任方池版本，直至真实删除；责任更正须替换原记录和历史分配，不将旧保留改属当前商品。同一原责任方的重复帧、多通道、重叠覆盖权及同一足迹采集加保留，仅在并集中出现一次，不按帧或阶段重复。同坐标的不同原责任方代表有证据的不同合同覆盖权，并非重复实测地面；真实完整合同必须支持该联合范围。在同一实际米坐标平面构建实测地面多边形，按实际覆盖及遮挡边界裁剪，形成互斥平面并集分区，以有向鞋带面积扣除孔洞计算m2。仅对同单位各责任方并集面积求和：D_c=sum_all_owners area(U_owner_c)>0。全部责任方集合须含当前实际采集、旧保留目的及闲置空置失败预约；覆盖权、几何、原责任谱系、存储状态或正D_c缺失则该单元不完整，不用当前销售兜底。joint_share_h_c=area(U_h_c)/D_c；e_camera_h=sum_c(delta_seconds_c/3600*joint_share_h_c)。因此sum_all_h e_camera_h等于唯一实测实物设备时间h；旧保留与当前采集不得各拿完整设备h。asset_lifetime采用该e_camera_h及同实物设备h的寿命L/E和原责任方历史Q。耦合摄像机电路实测E_c仅按同一joint_share_h_c分给同一原责任方池一次，不再乘当前采集、闲置或设备份额，也不按存储帧数分配。cp_assets及cp_electricity为同一不可变来源图ID的单过程视图，不重复测量。时钟缺口、删除不确定性或几何合同范围未合格则不完整，保留独立原测量不确定性，不设默认系数。 | camera_interval_id; camera_cell_start_seconds; camera_cell_end_seconds; camera_capture_request_id; camera_capture_profile; camera_capture_footprints; camera_stored_source_id; camera_retention_start_seconds; camera_retention_end_seconds; camera_stored_record_state; camera_original_owner_pool_version; camera_idle_reservation_footprints; camera_coverage_contract; camera_clock_calibration; camera_geometry_calibration | 唯一实物e_camera_h时间线；摄像机E_c份额；不可变原责任图 | ghg-product-2011 |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_completion | all inventory rows | 每未绑定具体流须保留明确未验证，直至实际官方直读响应及receipt精确哈希确立UUID、状态、类型、名称、属性、单位及介质匹配。搜索或历史审核不能绑定；数量支持仅为历史原身份依据，并非服务绑定。 | 实际原响应receipt及逐行语义核对；manifest未解ID |
| field_completeness | all inventory rows | 记录采什么、何处何时、实际单位、频次、覆盖缺口、校准、全部受益方来源责任及不确定性。不使用数值默认、缺失置零或未经证明完整合同。每实际必要新增物或状态须在完整前具名建卡并进入支持的固定协议规则扩展。 | 原实测字段来源范围、来源库存对账及缺失登记 |
| conditional_source | all inventory rows | 实际存在则纳入，完整证实缺席则略去不存在比率，条件未知则不完整；不得计算0乘未定义比率。已计算的实际原生D、L和Q仍须为正。 | 全过程自有共享房东备用来源图及明确存在缺席记录 |
| bilingual_projection | all inventory rows | 逐一比较双语实际解析卡、协议字段、规则输入输出及来源用途，含义务、否定、gate状态、单位及分母。以上强制规则须进入支持表字段，从当前源生成structured并核实实际投影，不仅检查schema及指纹。 | 准确源投影哈希及实质双语解析字段回读 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validation_complete | all inventory rows | 要求admission、完整最终有效Q、已调查有符号残差的商品和留置废物分类型平衡、完整原来源阶段守恒及实际条件证据；来源原生D、e/L和已计算共享驱动量须单位匹配且有限为正。所有未解UUID、背景及现场事实须保留明确完成条件。核对全部历史更正及唯一完整处理接收，不推断抵消、回收信用或省略失败资源。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 增量专门店零售服务前景；不暗示发布状态 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅限完成条件后的同配置实体专门店RETAIL；单独GOODS按goods_responsibility补加 |
| excluded_use | 排除10210-1等有轮型号、青少年型及整箱变型、动力器械、另售附件、互联网或邮购交易、批发、租赁、个体适配或高度调节、装配改装、维修、临床评估、演示及试用。未经改变的货架商品仍为商品。本路线不包括现场开包、重新包装、追加购物袋、纸质收据、商品清洁，以及验收仍有效之后的顾客回收。实际发生的排除路线必须先经独立审查扩展，才能宣称完整，不得假定未发生。本路线采用电子销售凭证及自然通风场所，不使用服务本路线的供暖、制冷、制冷剂或燃烧设备。全过程缺席证据必须覆盖自有、房东、共享、临时及备用系统和闭店期间；缺失证据表示适用性不完整，不得当作零。 |
| required_metadata | 全部必需限定信息、实际范围原生来源身份单位分母、原池截止版本及更正谱系 |
| required_quality_disclosure | 全部条件证据、有符号库存残差、不确定性、来源现场UUID缺口及未验证合同背景；不暗示科学批准 |
| update_trigger | 实际型号、物料、状态、渠道、来源、设备、原生分母、去向、寿命、验收更正或冲突新证据 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62274 | official_guidance | UNSD CPC 3.0, 62274 explanatory note; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62274 | 分类边界指向481组商品，不批准全叶等价或实际门店渠道 |
| drive-walkers-2026 | handbook | Drive Medical, Walkers Catalog 2026, printed/PDF page 4; https://www.drivemedical.com/hubfs/Walkers_Catalog_2026-1.pdf?hsLang=en | 真实10200-1 Adult Each无轮配置与相邻10210有轮型号的区分；并非实际供应批次物料、现场质量、门店、清单或寿命证据。 |
| drive-10200-page | handbook | Drive Medical original 10200-1 product page; https://shop.drivemedical.com/us/en/products/mobility/walkers/push-button/deluxe-folding-walker-two-button/p/10200-1 | 仅交叉核对明确10200-1/Adult/Each选项；不采用无关SSP218DDA-ELR模板字段及混杂整箱青少年规格；目录数量不作实测值。 |
| ghg-product-2011 | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard (2011), chapter 9, printed page 63/PDF page 65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅支持优先细分及有据物理分配的一般原则；具体驱动量公式为待科学审查PCR方法设计，并非标准指定公式或完整合规声明。 |
