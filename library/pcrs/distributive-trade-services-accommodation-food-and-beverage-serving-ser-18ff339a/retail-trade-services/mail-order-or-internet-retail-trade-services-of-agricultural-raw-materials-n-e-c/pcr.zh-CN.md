---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-agricultural-raw-materials-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 原封生野花蜜塑料单罐私人住宅互联网到门零售

## 1. 范围与适用性

本候选方法覆盖全新原封单塑料罐天然未经加热过滤野花生蜂蜜，保留天然所含组分，每私人非经营互联网订单一罐并美国境内到门配送，适用受支持的route_admission及class_scope规则。品牌零售商商品ID、地域花源、实际蜂种批次来源组成加工证据、标称实测净蜜、聚合物盖内衬标签及完整包装BOM定义g，不设ReallyRawHoney/623/美国产/2磅10盎司门槛。一完整罐订单为一服务，不是旧URL十二罐案例；须实际标签放行证明生野花蜜状态，不推聚合物密度水分纯度或厂家LCI默认。原完整服务商品边界、生物状态验收和全部逆向资源保留，排除发酵加工品及改包零售加热混合分装；事前采集实际退货条款版本起点窗口结案，不套其他卖家政策。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-agricultural-raw-materials-n-e-c |
| classification_refs | CPC 3.0 62319; narrower |
| covered_products | 全新原封单塑料罐天然未经加热过滤野花生蜂蜜，保留天然所含组分，每私人非经营互联网订单一罐并美国境内到门配送；实际同质g及私人住宅到门互联网邮购路线，不设字面品牌/型号门槛 |
| excluded_products | 其他天然商品/加工保藏发酵蜂蜜制品、改初包/零售混热分装、商业批发转售采购/自提仅陈列；生状态来源未匹配证据 |
| representative_product | Really Raw Honey 2磅10盎司塑料罐；当前目录产品 ID 623；须核实际批次/标签/单罐订单准入。；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 实际有据网店接受、库存预留、拣选包装、承运送至私人门口、裁定及全部实际逆向/终端阶段。 |
| market_state | 全新密封罐；厂家描述为完全未经加工、保留天然所含成分的天然蜂蜜；不推定聚合物组成或实测质量。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 单罐密封塑料罐装生野花蜜的网上零售与到门配送 |
| How much | 一项最终有效单罐零售服务，1 Item(s)。 |
| How well | 实际合格密封产品及私人门口验收，完成原订单裁定且尝试不得重复计数。 |
| How long or cycle | 从原网店/订单及库存预留至最终去向，全部迟到事件替换原历史。 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 单罐密封塑料罐装生野花蜜的网上零售与到门配送 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | SKU; lot; original_ID; single_jar_configuration; actual_label; private_retail_purpose; website_order_channel; supplier_receiving_gates; domestic_door_delivery; final_acceptance; original_pool_and_cutoff; return_reversal_state; source_stage_registry; all_owner_denominators; identity_and_field_completion |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 参考为一项最终有效服务，不是一kg蜂蜜或一次订单尝试；采用 acceptance_count。 |
| single_normalization | 所有清单行 |  |  | 每行采用每参考流及 basis_kind reference_flow；先采原生分子，再仅一次 normalize_service。其他物理/原生单位不能替代最终分母。 |
| physical_mass | dry_carrier; honey_carrier; dry_treatment; honey_treatment | 质量 | kg | 指定门的实际同状态经校准载体/份额kg；D、R、U各有独立记录。罐装名义重量不是换算。 |
| energy_unit | site_electricity | 净热值, 低位热值 | MJ | 仅将实际实测kWh乘3.6换为MJ一次；该身份不指定实际能源结构。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际供应方发运/零售收货门的原密封单罐；披露网店/预留能力及全部原始源历史。 |
| starting_condition_role | 增量零售服务；原商品边界按S/F/T/O划分。 |
| product_classification_scope | 仅天然蜂蜜零售子范围，窄于广泛农业原料邮购/互联网类。 |
| recursive_input_rule | 不得将另一零售服务递归为蜂蜜制造；仅按恢复要求保留实际供应产品W及独立运入I。 |
| upstream_dataset_requirement | 实际范围匹配原生源、独立观测D及完整原所有者/阶段历史，含失败商品和所含资源阶段。 |
| disclosure | 实际零售商/供应方/现场/地区/期间/批次、参考/池版本、全部排除及未解决科学、现场、流身份门。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| route_admission | 所有清单行 | 准入一全新完整密封塑料罐未经加热过滤野花天然生蜂蜜，一实际美国境内私人非经营互联网订单住宅到门配送。品牌卖家商品ID产地标称装量依实际g变化，不设ReallyRawHoney623/2磅10盎司/美国产排他门槛。核实实际标签批次花源地源、来源制备加工组成及完整聚合物盖内衬标签包装BOM、供应原范围实测数量、实际订单到门验收条款。案例12ct旧URL不证明十二罐，目录运重尺寸非实际净蜜或包裹几何。排除批发商业转售采购自提仅陈列、以发酵品销售/加工保藏制品、改初包零售混合加热分装和其他商品。同仍合格原件后续家庭再售须完整历史。实际事前适用退货条款和全部失败逆向终端资源保留，不因付款方排除或默认政策。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | rrh-jar; rrh-home; un-leaf; un-parent |
| class_scope | 所有清单行 | 可复用类别：全新原封单塑料罐天然未经加热过滤野花生蜂蜜，保留天然所含组分，每私人非经营互联网订单一罐并美国境内到门配送。品牌零售商商品ID、地域花源、实际蜂种批次来源组成加工证据、标称实测净蜜、聚合物盖内衬标签及完整包装BOM定义g，不设ReallyRawHoney/623/美国产/2磅10盎司门槛。一完整罐订单为一服务，不是旧URL十二罐案例；须实际标签放行证明生野花蜜状态，不推聚合物密度水分纯度或厂家LCI默认。原完整服务商品边界、生物状态验收和全部逆向资源保留，排除发酵加工品及改包零售加热混合分装；事前采集实际退货条款版本起点窗口结案，不套其他卖家政策。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-leaf; un-parent; rrh-home; rrh-jar; rrh-returns |
| service_gates | 所有清单行 | 增量零售前景始于实际订单/网店能力及零售商接收、预留原密封商品；包括成功订单前的共享准备，以及全部实际网站、通信、支付、库存、拣选包装、配送和逆向活动，直至最终去向。终点为经核实的私人门口交接和裁定后有效性，并包括其全部后续实物退回、冲正、损失和终端残余物服务。最终成功商品的供应方制造与原始运入排除于本增量服务，留在独立购入商品系统中；失败原件则依 original_responsibility 仅恢复一次。排除顾客使用及普通验收后消费；与零售有关的实物退回仍纳入，不因邮费支付方而出界。网页不能证明实际合格现场、供应方、交易或LCI。 | un-parent; rrh-returns |
| complete_stages | 所有清单行 | 维护一个不可变 stage_registry_ID，记录 source_ID/版本、原生单位与独立观测范围D、stage_ID、包含/排除边界及所有者/池/版本。完整原生服务必须是真实有界配置，不得以费用换算排放或采用不透明的全支持向量。每个所含阶段只有一个来源责任者：场所资本含主体、固定温控和卫生设施、安装、维修/替换、维护运输和终端资源，排除可移动资产及运行；设备源含其自身制造、维修、运输和终端，排除用电。温控、普通清洁和员工卫生设施三项独立来源仅含各自实际运行资源/终端污水，排除资本/维修阶段并彼此互斥；依 facility_operation 和 sanitary_source 分开其直接及剩余公共阶段。托管源含远程服务器/网络/存储/备份/管理，排除本地设备；支付源含供应方执行阶段，排除商户托管。包裹/废物源仅负责记录的门。包装源止于零售收货，含原始包装及运入，排除本地载体收集/运输/处理。重叠必须通过替换受影响源阶段分子并传递修正消除，不得隐去实际资源。缺源范围或新增实际资产、化学品、样品、燃料、释放或服务时，数据集须保持不完整，直至由原子行或经证明所含原生阶段覆盖。 |  |
| absence_and_quality | 所有清单行 | 纳入实际服务该路线的共享/房东/临时/待机/无人温控、公用资源、互联网、管理、质量保证、清洁及员工卫生设施资源。零值须有完整期间、面积和受益者范围的实际不存在证据，不能以无发票代替。员工 person_ID 与 shift_ID 的实际时间轴将订单、库存、管理、支持、闲置/预留和失败工作仅归属一次；排除工资、通勤及个人饮食。卫生记录须匹配每个实际使用者 person_ID 及原 shift_ID；访客不得借用员工班次。实际产品验收采用适用批次/标签和有来源的法律要求；不得虚构数值合规、密度、寿命、采样周期或容差。仅作背景的记录仪不能证明未观测连续时段合规。未知泄漏、物种或缺失移动保持不完整，不得变为零或笼统基本排放。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| orders | 网上订单及支付 | required | 全部实际资源；零值须证明不存在。 | 前景服务 | 每参考流 |
| fulfilment | 收货、库存及包装 | required | 全部实际资源；零值须证明不存在。 | 前景服务 | 每参考流 |
| originals | 失败原商品责任 | required | 全部实际资源；零值须证明不存在。 | 前景服务 | 每参考流 |
| delivery | 到门及逆向包裹履约 | required | 全部实际资源；零值须证明不存在。 | 前景服务 | 每参考流 |
| residuals | 实物残余及终端服务 | required | 全部实际资源；零值须证明不存在。 | 前景服务 | 每参考流 |

### 过程：网上订单及支付（`orders`）

#### 输入

##### 产品流

###### 托管网店订单处理服务（`hosted_order`）

针对明确网店配置的实际预留计算服务小时，含失败请求、放弃购物车、订单通信与备份；网络阶段纳入同一经核实源。

- 选定流：托管网店订单处理服务
- 流属性/单位：时间 / h
- 数量规则：H_web / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_orders`

###### 电子支付指令处理服务（`payment_attempt`）

按不可变供应方指令ID计数每次真实执行的授权、扣款、撤销、退款或冲正指令；新一次实际执行的重试另计。

- 选定流：电子支付指令处理服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_pay / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_orders`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：收货、库存及包装（`fulfilment`）

#### 输入

##### 产品流

###### 完整履约场所建筑主体及固定装修（`premises_capital`）

每个真实资产实例保留其独立完整来源与历史；暴露驱动量为净楼面面积乘预留时长，m2*h。不得用主要材料代替完整对象。

- 选定流：完整履约场所建筑主体及固定装修
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_premises_capital / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整储物货架（`rack_capital`）

每个真实资产实例保留其独立完整来源与历史；暴露驱动量为净货架支撑面积乘预留时长，m2*h。不得用主要材料代替完整对象。

- 选定流：完整储物货架
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_rack_capital / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整包装工作台（`bench_capital`）

每个真实资产实例保留其独立完整来源与历史；暴露驱动量为净工作台表面积乘预留时长，m2*h。不得用主要材料代替完整对象。

- 选定流：完整包装工作台
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_bench_capital / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整订单处理计算机（`computer_capital`）

每个真实资产实例保留其独立完整来源与历史；暴露驱动量为实际设备预留小时，h。不得用主要材料代替完整对象。

- 选定流：完整订单处理计算机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_computer_capital / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整运单标签打印机（`printer_capital`）

每个真实资产实例保留其独立完整来源与历史；暴露驱动量为实际设备预留小时，h。不得用主要材料代替完整对象。

- 选定流：完整运单标签打印机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_printer_capital / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整包裹称重秤（`scale_capital`）

每个真实资产实例保留其独立完整来源与历史；暴露驱动量为实际设备预留小时，h。不得用主要材料代替完整对象。

- 选定流：完整包裹称重秤
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_scale_capital / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整本地网络路由器（`router_capital`）

每个真实资产实例保留其独立完整来源与历史；暴露驱动量为实际设备预留小时，h。不得用主要材料代替完整对象。

- 选定流：完整本地网络路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_router_capital / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整包装胶带切割器（`dispenser_capital`）

每个真实资产实例保留其独立完整来源与历史；暴露驱动量为实际设备预留小时，h。不得用主要材料代替完整对象。

- 选定流：完整包装胶带切割器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_dispenser_capital / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整包装剪刀（`shears_capital`）

每个真实资产实例保留其独立完整来源与历史；暴露驱动量为实际设备预留小时，h。不得用主要材料代替完整对象。

- 选定流：完整包装剪刀
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_shears_capital / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`（`site_electricity`）

使用点电力；实际电压、地理位置及供应方另行披露。含照明和本地设备运行；仅扣除已证明包含于母表且已纳入其他来源的分表阶段。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：E_site / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`

###### 履约场所温控运行服务（`thermal_operation`）

一项明确温控区域的运行服务，含实际供暖、制冷、待机和无人运行；资本和维修归 premises_capital。实际燃料、购入能源、水和制冷剂释放均纳入其原生源，不得假定不存在。

- 选定流：履约场所温控运行服务
- 流属性/单位：时间 / h
- 数量规则：H_thermal / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_facility`

###### 履约场所清洁运行服务（`hygiene_operation`）

一项明确场所清洁运行服务，含实际洗涤剂、水、污水、清洁出行及耗材；固定设施归 premises_capital，员工卫生设施使用另列。

- 选定流：履约场所清洁运行服务
- 流属性/单位：时间 / h
- 数量规则：H_hygiene / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_facility`

###### 完整瓦楞纸运送箱（`shipping_carton`）

实际接收的完整SKU，含实际存在的原始芯、底纸和外包装。保留原始纸箱容量及全部首次使用和使用前损失份额；不得以后续湿皮重代替原始源范围。

- 选定流：完整瓦楞纸运送箱
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：P_shipping_carton / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_packaging`

###### 完整纸质缓冲片包装（`cushion_pack`）

实际接收的完整SKU，含实际存在的原始芯、底纸和外包装。保留原始片容量及全部首次使用和使用前损失份额；不得以后续湿皮重代替原始源范围。

- 选定流：完整纸质缓冲片包装
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：P_cushion_pack / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_packaging`

###### 完整压敏包装胶带卷（`tape_roll`）

实际接收的完整SKU，含实际存在的原始芯、底纸和外包装。保留原始可用胶带米数容量及全部首次使用和使用前损失份额；不得以后续湿皮重代替原始源范围。

- 选定流：完整压敏包装胶带卷
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：P_tape_roll / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_packaging`

###### 完整运单标签卷（`label_roll`）

实际接收的完整SKU，含实际存在的原始芯、底纸和外包装。保留原始枚标签容量及全部首次使用和使用前损失份额；不得以后续湿皮重代替原始源范围。

- 选定流：完整运单标签卷
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：P_label_roll / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_packaging`

###### 员工卫生设施运行能力服务（`sanitary_operation`）

一个实测预留人小时的员工卫生支持能力；实际使用者关联原 person_ID 及 shift_ID，含失败和闲置工作。

- 选定流：员工卫生设施运行能力服务
- 流属性/单位：时间 / h
- 数量规则：H_sanitary / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_facility`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 单罐密封塑料罐装生野花蜜的网上零售与到门配送（`retail_service`）

一项对应一罐全新密封蜂蜜、由私人顾客在门口验收且最终有效的零售服务；全部原订单尝试和撤销均已对账。

- 选定流：单罐密封塑料罐装生野花蜜的网上零售与到门配送
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_acceptance`
- 来源：`un-parent`

##### 废物流

##### 基本流

### 过程：失败原商品责任（`originals`）

#### 输入

##### 产品流

###### 归属零售失败责任的原始密封塑料罐装生野花蜜（`failed_original`）

仅对应最终失败的唯一原件，在原供应方发运门核算背景产品责任；实物退回或转售不得再次制造。

- 选定流：归属零售失败责任的原始密封塑料罐装生野花蜜
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_original / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_originals`

###### 归属失败蜂蜜原件的原供应方至零售商运入托运服务（`failed_inbound`）

已完成原根指令计数活动，与 inbound_origin 构造的阶段向量 V_failed_inbound_complete 分开。实际收货前运输可以含国际运输段；国内配送子范围不得改变既往运输历史。

- 选定流：归属失败蜂蜜原件的原供应方至零售商运入托运服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_inbound / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_originals`

###### 未完成原供应方至零售商运入托运的已消耗能力（`failed_inbound_partial`）

失败原件实际收货前已消耗能力；H活动与 V_failed_inbound_partial 依 inbound_origin 分别重建，不能第二次按根计数收费。

- 选定流：未完成原供应方至零售商运入托运的已消耗能力
- 流属性/单位：时间 / h
- 数量规则：H_inbound_partial / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_originals`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：到门及逆向包裹履约（`delivery`）

#### 输入

##### 产品流

###### 已完成的零售包裹运输指令服务（`parcel_complete`）

实际关闭的唯一根承运指令，含其经证明范围内的配送、重投、拒收及实物退回阶段。已完成的拒收运输指令仍是活动量，并非零售验收。

- 选定流：已完成的零售包裹运输指令服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_parcel / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_delivery`

###### 未完成零售包裹运输指令的已消耗运力（`parcel_partial`）

未完成或执行前已消耗阶段的实际独立运力时钟；含准备、中断、等待和实际部分运输，不含仅预订的未来运力。

- 选定流：未完成零售包裹运输指令的已消耗运力
- 流属性/单位：时间 / h
- 数量规则：H_parcel_partial / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_delivery`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：实物残余及终端服务（`residuals`）

#### 输入

##### 产品流

###### 已完成的废物载体运输指令服务（`waste_transport`）

一个对应已识别物理托运载体的完整实际运输指令；每个来源保留完整载体身份及路线，不混成未定义的运输单位。

- 选定流：已完成的废物载体运输指令服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_waste_transport / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`

###### 封闭干燥包装残余物托运载体的完全处理服务（`dry_treatment`）

已确认完成整个规定处理及后续终端阶段的唯一原始处理前份额。收货不等于处理完成。

- 选定流：封闭干燥包装残余物托运载体的完全处理服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：U_dry_treatment / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`

###### 封闭收容废弃蜂蜜托运载体的完全处理服务（`honey_treatment`）

已确认完成整个规定处理及后续终端阶段的唯一原始处理前份额。收货不等于处理完成。

- 选定流：封闭收容废弃蜂蜜托运载体的完全处理服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：U_honey_treatment / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`

###### 未完成废物载体接运及处理的已消耗处理能力（`waste_partial`）

对应收货前准备、运输、等待、中断及部分处理且尚未纳入已关闭完整服务源的实际独立作业时钟。

- 选定流：未完成废物载体接运及处理的已消耗处理能力
- 流属性/单位：时间 / h
- 数量规则：H_waste_partial / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 封闭的干燥包装残余物托运载体（`dry_carrier`）

一个实际封闭称重并记录组成、状态的物理载体，容器仅计一次；区分总发运、返回质量与接收方收货。不得将其中所含物质再次加为独立废物排放。

- 选定流：封闭的干燥包装残余物托运载体
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：D_dry_carrier / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_carriers`

###### 封闭收容的废弃蜂蜜托运载体（`honey_carrier`）

一个实际封闭称重并记录组成、状态的物理载体，容器仅计一次；区分总发运、返回质量与接收方收货。不得将其中所含物质再次加为独立废物排放。

- 选定流：封闭收容的废弃蜂蜜托运载体
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：D_honey_carrier / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_carriers`

##### 基本流

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| owner_allocation | 所有清单行 | 优先采用物理隔离的直接计量活动。应用共享份额前固定全部受益者，含失败、闲置、放弃、非本PCR及预留部分。场所/库存空间按实际净预留面积乘时间分配；货架在每个 shelf_level_ID 内求并集并扣孔洞，再跨层求和，不同层XY重叠仍分别计入。设备小时采用 duration_i=(end_i-start_i)/3600 及同区间所有者份额，并完整划分唯一外层设备时钟。共享空闲可用能力按该区间各所有者实际预留能力分配，不能按成功Q分配。正源存在未知或非正全所有者分母时保持不完整；不得重新归一已知份额掩盖未知所有者。物理源、载体、指令与最终所有者/池/版本必须区分。 |  |
| native_source | 所有清单行 | 对每个源s采集完整实际环境向量 V_s、按声明参考单位独立计量的原生 D_s 及实际原生目标范围 B_s。先仅一次恢复 V_target=V_s*(B_s/D_s)，再应用有据且不同的所有者层。不得用目标交付量、支付额、收入、费用、额定能力或库存残差代替 D_s。本PCR已固定来源包含范围及几何/时钟算法；实际供应方和数量可以待采。不同配置分别保留 V_s、B_s、D_s 后相加恢复贡献。源阶段修正替换 V_s 并重算全部原历史；向量差不能替换 D_s，后者仅在独立证明范围修正时改变。已经归属所有者的向量不得再次分配。 |  |
| no_credit | 所有清单行 | 退回、再用、退款、库存差异或处理收货均不产生共产品、替代产品抵扣或自动回收抵扣。物理载体/容器所有权与原始商品W/I责任分开。成功商品制造不加入本服务，失败原件恢复不得转成第二项产品抵扣。Q=0池的全部活动必须保留并标为不可归一，不能丢弃或移入新的成功批次。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | fulfilment | retail_service | 原始账与关联来源 | ledger_ID; record_ID; service_ID; original_order_ID; original_ID; SKU; lot; package; customer_purpose; purchase_time; accepted_order_time; cancel_time; dispatch_ID; door_handover_time; evidence_ID; return_ID; reversal_ID; amount_adjustment_type; final_valid_service_ID; owner_ID; pool_ID; version; cutoff | 零售订单负责人记录每次接受/取消，并对网站、支付供应方、承运交接原件对账。即使同批也为每罐指定不可变 original_ID；须有实际签收/扫描到门收货或等效收件证明及裁定状态。匹配全部实物逆向及纯财务变动。冻结披露的原SKU期间池及截止时点，不得仅凭日历静默结案；审查全部已知待决案及后续修订。目录本身不能证明交易。 应用 acceptance_count；独立汇总最终有效服务为Q；保留原所有者/池/版本。 | Item(s)；ISO时间；财务状态仅为状态，不作数量分母 | 逐事件及每次截止修订 | 含迟到退回的完整原服务历史 | 商户、实际私人收件门口及全部逆向保管门 | 每参考流 | 订单/标签图像、收件签收证据、执行回执、完整裁定及状态变动日志 |
| cp_orders | orders | hosted_order; payment_attempt | 原始账与关联来源 | source_ID; scope_ID; stage_ID; configuration_ID; ledger_ID; record_ID; instruction_ID; request_ID; owner_ID; request_CPU_s; reserved_vCPU; start; end; transfer_bytes; executed_instruction_ID; execution_state; D_web; V_web; D_pay; V_pay; native_B; native_D; version | 商户IT负责人及供应方保留原始实测预留区间与执行记录；独立取得同一真实配置/期间的全源服务范围。按同步起止计算每段h；实际请求剖析将CPU秒及传输字节关联全部所有者。普通/放弃/失败请求保留冻结的实际预留商店/SKU所有者图，不能按成功销售分配。原生源包含所含电力/资产/网络/管理及失败执行；不得从费用推导V或D。同一事件各过程视图复用同一不可变 ledger_ID/record_ID，不能复制成新活动。 web_source 和 payment_source 产生未归一 H_web、N_pay及归属向量，再仅一次 normalize_service。 | 固定单vCPU服务h；vCPU；s；byte；已执行指令Item(s)；原生源单位 | 逐预留变动、请求及已执行指令；供应方源期间 | 全部运行/闲置/失败区间及全源历史 | 按 complete_stages 划分商户本地网络与远程托管/支付边界 | 每参考流 | 供应方签署计量/配置/源阶段证据；同步时钟审核；所有者/分母闭合 |
| cp_assets | fulfilment | premises_capital; rack_capital; bench_capital; computer_capital; printer_capital; scale_capital; router_capital; dispenser_capital; shears_capital | 原始账与关联来源 | asset_ID; row_id; BOM; source_ID; source_scope; V_source; B_a; D_source; source_unit; stage_ID; geometry_ID; shelf_level_ID; net_area; owner_ID; reserved_share; start; end; e_a; L_a; life_evidence; repair_ID; calibration_ID; reference_asset_ID; energy_state; retirement_ID; pool_ID; version | 设施/设备负责人清点每个真实实例、完整BOM/阶段和计量支持，测绘实际净楼面/货架/工作台几何量并保留设备预留时钟。采用经校准长度与计时源，记录不确定度/证书及每次几何、所有权、寿命变动。以同一暴露单位取得独立全寿命证据；厂家名义寿命本身不是实测寿命。全源原生D须独立于目标使用对账。asset_life 已固定完整历史替换及所有权，不得虚构设备质量。额外未知运行、展示或参考资产保持不完整，直至纳入或证明已含于来源。 asset_life：A_row=sum_a f_a，向量=sum_a f_a*V_a；保留累积全所有者闭合后 normalize_service。 | 资产Item(s)；m2；s；h；楼面/货架/表面m2*h；独立源原生单位 | 逐购入、区间/所有者变动、维修/校准、源/寿命修订及退役 | 跨全体所有者及期间的完整已观测资产寿命 | 实际服务场所、货架层、各独立设备及参考资源 | 每参考流 | 测绘、BOM、完整源、原生分母、时钟日志、签署寿命依据及实际校准资源阶段 |
| cp_power | fulfilment | site_electricity | 原始账与关联来源 | meter_ID; ledger_ID; record_ID; circuit_ID; source_scope; start; end; kWh_start; kWh_end; correction_true_minus_indicated; reset_ID; old_endpoint; new_startpoint; included_submeter_ID; parent_ID; owner_ID; net_floor_area; reserved_h; provider; voltage; calibration_ID; uncertainty; gaps | 能源负责人在每个期间/回路/重置/所有者边界读取实际经校准同表端点；保留完整覆盖和有符号真值减示值修正。扣减前独立证明哪只分表纳入哪只母表。先计物理隔离设备；共享余量按固定全所有者净楼面面积*h，含实际待机/关门时段。校准/参考/计时资源记入 cp_assets/cp_facility 的实际源阶段；缺口阻断完整性。 site_power 产生未归一 E_site；normalize_service 仅一次。 | 端点/修正kWh；乘3.6后的MJ；s；m2*h | 逐计量段边界及修正 | 含待机/无人的完整池期间 | 实际商户回路、所含全部房东/分租户及源内分表 | 每参考流 | 原始仪表图像/下载、回路图、校准及源阶段扣减证据 |
| cp_facility | fulfilment | thermal_operation; hygiene_operation; sanitary_operation | 原始账与关联来源 | service_ID; source_ID; stage_ID; configuration_ID; ledger_ID; record_ID; start; end; zone_ID; net_area; owner_ID; reserved_h; person_ID; shift_ID; accessor_ID; access_time; reserved_person_h; actual_resource_ID; meter_ID; resource_start; resource_end; signed_correction; chemical_identity; refrigerant_identity; fuel_basis; water_import; effluent_volume; effluent_density; sample_temperature; waste_ID; native_B; D_thermal_full_clock_record; D_cleaning_full_clock_record; D_sanitary_native_record; V_thermal_full_record; V_cleaning_full_record; V_sanitary_full_record; calibration_ID; source_version; source_scope; source_start_j; source_end_j; source_member_ID; D_thermal_clock_j; D_hygiene_clock_j; direct_stage_ID; direct_resource_ID; direct_owner_ID; V_full_js; V_direct_owned; V_thermal_common_js; V_cleaning_common_js; H_thermal_owner_j; H_hygiene_owner_j; B_resource; D_resource; V_sanitary_full_s; V_sanitary_direct_owned; V_sanitary_common_s; H_sanitary_scope_s; D_sanitary_native_s | 设施服务负责人及实际供应方保留整个源期间配置/阶段/资源记录，按 site_power 保留实际同表无重置段及修正。分开温控、普通清洁与员工卫生运行，证明实际运行/待机/无人范围。原生D由完整全源原服务时钟/几何/人员预留独立采集，不得用完成清洁面积或成功销售替代。分别计量水进口、实际化学品量及实际接收污水。若重建污水kg，以扣皮的经校准已知体积样品在相同采样状态/温度称量，density=net_mass/sample_volume，仅乘匹配实测污水体积；不得从中推导物种。保留实际获采纳源特定方法/采样周期/不确定度及缺口，不得虚构数值批准。参考/QA/校准、员工实际任务时间和出行、所含计量能耗及废物处理均须有原生源/所有者阶段。正源缺实际供应方数据时保持不完整。 facility_operation 与 sanitary_source 固定归属原生范围/向量；normalize_service 仅一次，不再计母表或资本。 原完整源、全所有者直接实测和独立有据剩余公共资源/阶段记录必须分开，匹配源范围/版本、完整原时钟端点、原生D成员及精确同期间几何/预留。V/H别名依 facility_operation 和 sanitary_source 派生。不得用活跃小时D匹配完整时钟H，也不得提取直接阶段后再施加完整源。 | 服务h；s；m2*h；人*h；使用事件；资源kWh/MJ/kg/m3；密度kg/m3；源原生单位 | 逐服务区间、使用/资源事件及源/几何变动 | 完整源期间，含运行/闲置/部分及卫生设施使用历史 | 全部实际受服务面积/使用者/房东及原生供应方资源 | 每参考流 | 完整阶段登记、公用资源原件、全源D成员、实际使用者班次匹配及接收方/校准证据 |
| cp_packaging | fulfilment | shipping_carton; cushion_pack; tape_roll; label_roll | 原始账与关联来源 | original_pack_ID; SKU; BOM; source_ID; source_version; D_pack; C_j; original_portion_ID; G_j; state; original_order_ID; owner_ID; capacity_unit; receipt_time; first_use_time; pre_use_loss_time; transfer_ID; core_ID; liner_ID; wrapper_ID; scale_ID; encoder_ID; calibration_ID; actual_waste_carrier_ID | 包装负责人冻结每个完整未用收货及原始容量：逐个计纸箱、实际片数和标签数；胶带用经校准编码器计完整原始可用长度，保留回卷/操作资源，再用同一经校准系统在每个订单边界记录放带长度。缓冲片即使裁切也以首次使用的一张原片计，边料不构成第二投入。使用前损失采用同一原始容量单位和唯一份额。独立盘点未用余量；差异保持未决，不反推消耗。读取含芯/底纸/外包装及运入的实际原始完整包装源和B/D；即使未开封也跟踪其物理去向。全部计量/QA资源均须有来源/能耗/所有者阶段。 packaging_origin 在最终/Q前产生P_row及所有者向量和。 | 原完整包装Item(s)；纸箱/片/标签数；胶带m；当前残余kg仅作实物QA | 逐收货、首次使用、使用前损失、转移及物理去向 | 完整原包装历史及全部旧所有者修订 | 零售收货及实际包装/库存/废物门 | 每参考流 | 原始SKU/容量/BOM证据、计数/编码器日志、校准及全源原生D |
| cp_originals | originals | failed_original; failed_inbound; failed_inbound_partial | 原始账与关联来源 | ledger_ID; record_ID; original_ID; original_supplier_gate; W_source_ID; W_version; V_W_original; B_W_original; D_W_source; I_source_ID; I_version; V_I_full_root_record; B_root_original_record; D_root_source_record; shipment_ID; leg_ID; parcel_ID; measured_dimensions; original_count; responsibility_state; fate; custody_state; final_owner; pool_ID; version; service_ID; stock_event_ID; root_instruction_ID; source_scope; source_version; original_loading_gate_ID; stage_ID; parcel_ID; v_b0; u_o0; v_bl; u_ol; B_root_r; D_root_r; V_root_rl; source_start; source_end; reserved_volume; loaded_km; empty_km; capacity_start; capacity_end; D_partial_pl; V_partial_pl; resource_meter_ID; source_unit; all_source_member_ID; parcel_length0; parcel_width0; parcel_height0; object_length0; object_width0; object_height0; parcel_length_l; parcel_width_l; parcel_height_l; object_length_l; object_width_l; object_height_l; target_original_reserved_parcel_volume_h; all_original_reserved_parcel_volume_h | 库存/来源负责人独立匹配原罐收货、供应方门产品源、全部原始托运历史及全源D，保留原包装和其他受益者。原始责任S/F/T/O与实际保管状态分开。每次退回/转售/转移/损失/状态变动均替换同一原件记录历史。托运全包裹几何及载货/空驶/怠速源记录依 parcel_source。cp_originals 与 cp_acceptance 对同一实际原商品/状态事件读取同一不可变 ledger_ID/record_ID；供应方发运和收货测量保留各自真实溯源，不能虚构复制。W/I缺失或损失去向未知时保持不完整。 original_responsibility；计唯一F，原生W/I仅恢复一次，保留未归一所有者历史。 对实际根/运输段/包裹/原件记录执行 inbound_origin。每个原生全源分母须独立记录成员、计量覆盖和源/版本。派生 a_r0F、a_rlF、h_pl、H_inbound_partial、N_inbound及两类I向量须从这些原件重建，不得虚构为独立原始观测。保留全部原阶段直接实测及全受益者原生范围。 | 原罐Item(s)；原生托运Item(s)；尺寸m；体积m3；实际源原生单位；已消耗原始运入能力h；源期间原生单位 | 逐原件保管/责任变动及迟到修正 | 原供应方发运至全部原件最终状态 | 实际供应方门、收货、退回及持续转移 | 每参考流 | 实际供应方/源响应、首次收货标签/批次、源D及守恒全原件去向/所有者表 |
| cp_delivery | delivery | parcel_complete; parcel_partial | 原始账与关联来源 | ledger_ID; record_ID; instruction_ID; root_instruction_ID; child_leg_ID; source_scope; source_ID; stage_ID; version; original_ID; service_ID; carrier_ID; parcel_ID; length; width; height; gross_mass; actual_route_km; loaded_km; empty_km; idle_start; idle_end; reserved_volume; capacity_start; capacity_end; owner_ID; execution_state; D_parcel; V_parcel; D_partial; V_partial; resource_meter_ID; source_calibration_ID | 承运负责人记录实际根指令、全部运输段/站点、到门交接/拒收、原包裹几何/毛质量及独立计量源资源，含空驶/怠速/失败阶段。在每次装载/所有权/状态变动时采用经校准尺寸/秤、实际里程/路线和同步时钟，保留误差/缺口。独立取得精确配置的全源原生D。部分能力按每个作业区间直接独立计量并记录来源及全部预留受益者，不能假定连续插值。物理不变根指令仅保留一个源；独立退回有自身执行ID和门。厂家重量/运价/宣传承运名称均不能证明实际方式或数量。 parcel_source；在/Q前保留完整/部分阶段替换及原生向量。 | 根指令Item(s)；能力h；m；m3；kg；t*km；km；怠速h；原生源单位 | 逐装载/站点/段/状态/所有者变动及指令结案 | 全部发运、重投、拒收及退回历史，含未完成资源 | 零售发运至实际私人门口及源范围内全部逆向门 | 每参考流 | 原始扫描/收件证明、校准几何量、全所有者承运资源/源计量及全源D |
| cp_carriers | residuals | dry_carrier; honey_carrier | 原始账与关联来源 | ledger_ID; record_ID; carrier_ID; portion_ID; parent_carrier_ID; composition; state; owner_ID; original_purpose; original_ID; generated_mass; open_mass; gross_dispatch_D; physical_return_mass; intake_R; observed_close; measured_state_change; confirmed_missing; dispatch_time; return_time; scale_ID; tare; calibration_ID; destination; source_version | 废物负责人封闭称量每个实际载体，混合前在同一状态称量各所有者份额，容器公共质量/源责任仅记一次。在每次接收/返回/拆分/合并/生成/发运时称量匹配份额，保留校准皮重/状态；独立观测期初期末库存。区分D/R/U及来源责任。接收收货原件与发运是不同实测；同一物理测量的视图复用同一不可变 ledger_ID/record_ID。未知丢失/变化质量不得假定排放。即使处理尚未完成，实际收容/吸附/清理源阶段和操作资源仍为必需。 carrier_custody；总D与独立R/U不得互换；normalize_service仅一次。 | 物理载体/份额kg；ISO时间；源原生单位 | 逐物理事件及独立库存截止 | 含返回及留存份额的完整载体历史 | 实际零售实物保管及接收方门 | 每参考流 | 称重原件、组成/份额映射、签署去向及独立库存对账 |
| cp_treatment | residuals | waste_transport; dry_treatment; honey_treatment; waste_partial | 原始账与关联来源 | job_ID; root_instruction_ID; stage_registry_ID; stage_ID; carrier_ID; portion_ID; original_owner; original_pool; original_Q_version; source_ID; source_scope; native_unit; V_transport; D_transport; V_U; D_U; V_partial; D_partial_h; measured_pre_treatment_kg; intake_R; complete_confirmation; terminal_confirmation; job_start; job_end; capacity_state; reserved_owner_map; resource_meter_ID; calibration_ID; gaps; history_version | 实际接收方/承运源负责人提供独立根运输完成、实际接收收货、原始同状态处理前份额质量、路线特定完整/终端证明，以及全源完成D_U。每个未完成作业须有独立直接起止/状态和资源仪表日志及固定全受益者预留图；缺口不得猜测积分。独立记录同一源期间/范围的实际原生 D_partial_h。跟踪源/能耗/校准/收容/清洁/操作/出行阶段及最终残余路线，所含阶段不得重复。原始D/R/U和源/作业记录保留不同溯源；共享视图引用相同不可变原记录，不得重复。原生供应方/过程来源可以作为未来完成要求，但无实际原件不得声称已取得。 waste_service 产生独立 N_waste_transport、U及 H_waste_partial，保留完整原生向量乘数和旧所有者历史；/Q仅一次。 | 运输指令Item(s)；原始处理前kg；已消耗能力h；全部精确原生源单位 | 逐作业阶段、物理份额事件、完成或来源修订 | 完整原载体/服务历史，含D=0/U>0及U=0部分作业 | 实际运输、接收方准备/收货、处理及全部终端供应方 | 每参考流 | 接收方路线/终端证明、仪表/时钟校准、独立D成员及阶段/资源守恒 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_service | 所有清单行 | Q>0时，exchange=q_owned/Q，最终归一仅一次。q_owned 为最终归一前独立采集或重建的原所有者分子。参考产出=1 Item(s)。Q=0不可归一；保留每个分子及其所有者历史。 | q_owned; Q | exchange |  |
| acceptance_count | retail_service | Q=sum final_valid_service_ID。service_ID 为一个原订单行的一罐服务，须确认该合格原件已交到私人顾客门口。待定、取消、拒收、遗失、无论有无实物移动的全额解除及报废均不计。无解除的仅价格部分退款不改Q。实际换货对应另一原罐，但同一单罐 service_ID 在最终有效换货后至多计一次；实物重寄消耗资源。以后独立合格转售采用新 service_ID，但保留同一原商品谱系。队列发起前采集实际适用卖方政策及版本、精确起算事件时间、窗口期限和商品状态凭证要求，逐案件采用该实际政策及适用义务。证据案例公开政策为购买日起30天，要求未用/原状态/原包装/购买证明；本案例不得替换为发运或收货日期，也不得作为其他卖方默认。运行结案还须裁定全部已知事件。迟到退回或状态修正须替换原Q、所有者分子、去向和源版本并贯穿历史，不得重置批次。 | final_valid_service_ID; Q; cp_acceptance | Q | rrh-returns |
| original_responsibility | failed_original; failed_inbound; failed_inbound_partial | 在实际供应方发运门冻结每个唯一原罐的 original_ID、数量、密封配置、W_source/版本及独立计量原生 B_W/D_W。W止于该门；I始于该门并止于首次零售收货。每个原件仅处于一个责任状态：S最终有效成功商品、F归属零售责任的最终失败/遗失、T保留所有者历史的持续转移，或O留存/未决。F_original=唯一F原件数。V_failed_original=sum_unique_F V_W_original*(B_W_original/D_W_source)，仅归 failed_original；包含至该门的实际原罐/初包装及归属原始外包装制造。V_failed_inbound_complete 与 V_failed_inbound_partial 依 inbound_origin 分别仅归两张I卡。V_F_QA=V_failed_original+V_failed_inbound_complete+V_failed_inbound_partial 仅作对账总和，不得附加于任何卡或额外施加。若证明W已包含某运输阶段，重建前须从I剔除。退回/转移保留同一原件；最终转售为S的原件不得再次制造。当前湿载体质量不能替代原件数量/W/I。迟到重分类须替换全部原源/所有者/池/版本/Q后代。 | original_ID; F_original; V_W_original; B_W_original; D_W_source; V_failed_inbound_complete; V_failed_inbound_partial; cp_originals | V_failed_original; V_F_QA |  |
| inbound_origin | failed_inbound; failed_inbound_partial | 必须有四层关联账：不可变根托运r -> 实际阶段/运输段l -> 实际装载包裹b -> 原罐/物件o；每个根/阶段仅有一个当前 source_scope/版本，并保留旧版本。在原始装载门以经校准尺寸测各包裹外接体积 v_b0，及同一实际装载状态下各原物件三个实测正交最大尺寸之积 u_o0=object_length0*object_width0*object_height0；包裹公共空隙/包装按 u_o0/sum_all_objects_in_b u_o0 仅分配一次。全部商品/所有者均进分母，含S/F/T/O及非本PCR商品。a_r0F=sum_b [v_b0/sum_all_root_loaded_parcels v_b0 * sum_F_in_b u_o0/sum_all_objects_in_b u_o0]。N_inbound=sum_unique_COMPLETED_r B_root_r*a_r0F；B_root_r为独立记录的原生根指令范围，不是最终交付Q。该计数活动与环境向量构造分开。每次实际运输段装载/重新包装事件须记录新匹配几何/状态/内容物：a_rlF=sum_b [v_bl/sum_all_carried_parcels v_bl * sum_F_in_b u_ol/sum_all_objects_in_b u_ol]。每段采用该实际最大尺寸求 u_ol=object_length_l*object_width_l*object_height_l 及 v_bl=parcel_length_l*parcel_width_l*parcel_height_l。包裹变动后不得假定旧几何不变。实际载货资源采用该 a_rlF；处理/准备/等待阶段采用实际全所有者预留包裹体积*h；空驶采用关联前一线路全部包裹实际体积*载货km，无前一载货线路时采用实际冻结发运预留图。纯根指令管理采用 a_r0F。遗失/移除原件保留已执行阶段历史；后续阶段采用实际存在/预留原所有者。每个已完成根源必须提供独立计量原生 D_root_r 及阶段拆分 V_root_rl，精确互斥划分后满足 sum_l V_root_rl=V_root_r。仅一次恢复 v_rl=V_root_rl*(B_root_r/D_root_r)，再按上述阶段份额求 V_failed_inbound_complete=sum_unique_r_l a_rlF*v_rl。不得用一个不明逐段份额汇总乘完整根向量，或按每包裹/运输段重复完整根。阶段向量仅可由实际阶段资源记录及其独立原生B/D构造；子向量只构造/核实根，不再次收费。未完成原始运入逐实际独立能力区间测 h_pl=(end_pl-start_pl)/3600 及同一区间实际全所有者预留份额 a_plF=target_original_reserved_parcel_volume_h/all_original_reserved_parcel_volume_h，含失败/空闲预留份额；H_inbound_partial=sum a_plF*h_pl。以同范围独立实际已消耗源 D_partial_pl、V_partial_pl 求 V_failed_inbound_partial=sum V_partial_pl*(h_pl/D_partial_pl)*a_plF，不能再乘根计数比。纳入部分运输、空驶/怠速、准备、中断及执行前已消耗能力；排除仅未来预订。正活动缺阶段向量、全所有者几何、原生D或历史时保持不完整。以后完整源仅替换原历史中现已包含的部分阶段。完成计数N与部分h分别报告于不同卡；已构造所有者向量不得再乘N、a_r0F或第二次B/D。不得从库存残差倒推缺失初始移动或来源份额。收货前方式/地区采用实际历史，可以包含国际运输；国内到门限制仅用于收货后。 | root_instruction_ID; source_scope; source_version; original_loading_gate_ID; stage_ID; leg_ID; parcel_ID; original_ID; v_b0; u_o0; v_bl; u_ol; a_r0F; a_rlF; B_root_r; D_root_r; V_root_rl; source_start; source_end; reserved_volume; loaded_km; empty_km; h_pl; a_plF; D_partial_pl; V_partial_pl; cp_originals; parcel_length0; parcel_width0; parcel_height0; object_length0; object_width0; object_height0; parcel_length_l; parcel_width_l; parcel_height_l; object_length_l; object_width_l; object_height_l; target_original_reserved_parcel_volume_h; all_original_reserved_parcel_volume_h | N_inbound; H_inbound_partial; V_failed_inbound_complete; V_failed_inbound_partial |  |
| asset_life | premises_capital; rack_capital; bench_capital; computer_capital; printer_capital; scale_capital; router_capital; dispenser_capital; shears_capital | 对实际实例a按完整原生资产范围恢复 V_a=V_source*(B_a/D_source)。f_a=e_a/L_a；分子和独立有据的预期全寿命 L_a 采用同一资产几何/设备及暴露单位。A_row=sum_a f_a；环境向量=sum_a f_a*V_a；不得用一个代表V代替全部实例。e_a 为实际区间暴露乘同区间最终所有者份额之和，含预留闲置/支持能力。保留全部受益者和期间，满足 sum f_a<=1 且预期 L_a>=实测累积暴露。退役时以实际完整暴露替换预期L，并重算全部旧所有者/池/版本/Q历史。终端资源沿用同一寿命责任图且仅一次，不得重复制造。校准/参考/计时资源须有自身实际原生范围、来源/能耗状态、寿命及所有者；可以包含于精确证明的资产源阶段，但不得视为无环境负担。 | e_a; L_a; V_source; B_a; D_source; cp_assets | A_row |  |
| site_power | site_electricity | 同一仪表无重置段 K_segment=end-start+correction_true_minus_indicated。重置/更换段采用观测旧终点和新起点；不得跨表相减或再加第二次重置修正。K_site=归属 K_segment 之和，且仅扣除独立证明纳入母表并已在温控、普通清洁或员工卫生设施来源中的分表阶段。先采用物理隔离设备读数；其余公共照明/待机按全所有者实际预留净楼面面积*h分配，含无人/失败能力。保留完整母源及所有者闭合。E_site=3.6*K_site 仅为kWh到MJ单位换算。 | meter_ID; start; end; correction_true_minus_indicated; K_site; cp_power | E_site |  |
| packaging_origin | shipping_carton; cushion_pack; tape_roll; label_roll | 每个实际原始完整SKU收货j冻结不可变原生包装范围 D_pack，按行记录原始可用容量 C_j：纸箱/缓冲片/标签计数或胶带米数；取得至零售收货、含芯/底纸/外包装及运入的V_j。跟踪唯一原始份额处于互斥未用、首次使用、使用前损失、转移状态。P_row=sum_j G_j/C_j，其中G_j为按原始基准计的首次使用加使用前损失容量，向原订单/池仅归属一次；在独立证明原生B/D恢复后，V_owned=sum_j (G_j/C_j)*V_j。首次使用份额按实际原订单目的归属；失败及已打开未用包装保留实际失败目的。源/使用历史修正须替换旧贡献。当前湿芯、底纸或包装边角料是独立实物QA，不得替代 C_j/G_j；库存残差不是消耗。采集全部原始载体去向，不能仅采可售内容物。 | D_pack; C_j; G_j; V_j; cp_packaging | P_row |  |
| web_source | hosted_order | H_web=本商店所有者在固定实测托管配置下的实际预留 vCPU_h 之和。原生 D_web 为完全同一源配置/期间独立计量的全受益者预留 vCPU_h。恢复完整 V_web*H_web/D_web，包含服务器/存储/网络/备份/安全/远程管理的电力及设备。商店共享能力按每个原始请求实测活跃CPU秒分配；区间闲置预留能力按冻结的所有者预留vCPU份额分配，保留放弃、失败和非订单请求。网络子活动采用逐传输实际字节及供应方全源字节分母；仅构造/核实所含阶段，不再次收费。未知请求所有者/能力/缺口保持不完整。本服务h指实测预留 vCPU_h，不是人工小时或订单数。 | H_web; D_web; V_web; cp_orders | V_web_owned |  |
| payment_source | payment_attempt | N_pay 为按阶段及固定供应方配置计的实际原始执行指令数，含失败、零扣款、退款及冲正执行。采集同一配置/阶段的完整原生 V_pay 和独立全源已执行指令 D_pay；V_owned=V_pay*N_pay/D_pay。指令计数是活动分母，绝不是价格，也不能用CPU/时间份额改写该计数。若确实由直接实测资源构造逐指令向量，则直接相加已分配向量，不再乘全事件或时间份额。保留每次真实尝试ID；未执行请求的资源保留于网站历史。 | N_pay; D_pay; V_pay; cp_orders | V_pay_owned |  |
| facility_operation | thermal_operation; hygiene_operation | 温控及普通清洁活动 H_thermal/H_hygiene 为实测等效所有者服务时钟h，与向量构造分开。对每个原配置/源区间j独立记录 D_clock_j=(source_end_j-source_start_j)/3600，精确覆盖源的原运行+待机+无人+中断+失败完整时钟、全部区域和受益者。目标 H_owner_j 为该同一区间时钟乘实际预留受服务净楼面面积/全部受服务预留楼面面积的积分；活动 H=sum_unique_j H_owner_j，不能对每个资源阶段重复H。完整源阶段 V_full_js 包含同一区间/范围实际资源。先为全部所有者物理隔离实际直接阶段/资源份额，按各自独立 B_resource/D_resource 仅一次恢复原生向量，仅向目标所有者求和为 V_direct_owned。另定义 V_common_js 为剔除这些精确识别已含直接份额后、有独立证据的剩余公共阶段源；保留原源原生分母，并逐资源满足 sum_all_owner_direct + V_common_js = V_full_js。有符号向量扣减仅限已证明包含的同一源阶段且有独立剩余资源证据，不能用于倒推缺失实物流。V_thermal_owned=V_thermal_direct_owned+sum_j_s V_thermal_common_js*(H_thermal_owner_j/D_thermal_clock_j)；V_cleaning_owned=V_cleaning_direct_owned+sum_j_s V_cleaning_common_js*(H_hygiene_owner_j/D_hygiene_clock_j)。直接归属后不得再乘完整 V_full 源；直接向量也不得再乘H/D。实际变化区间的资源与所有者份额须成对，不能以不相干活跃小时份额乘完整期间汇总向量。划分前按实际原生范围/独立D仅一次恢复阶段 V_full；扣减不能替换D。来源含实际能源/燃料/制冷剂释放/水/化学品/污水及这些运行的参考/校准资源，排除另有责任的资本/维修/用电阶段。保留清洁出行、准备、等待、零完成作业及实际无人服务；正公共阶段缺失或 D_clock非正时阻断完整性。员工卫生运行为 sanitary_source 下第三项独立服务，不是普通清洁。 | source_ID; source_scope; source_version; source_start_j; source_end_j; D_thermal_clock_j; D_hygiene_clock_j; H_thermal_owner_j; H_hygiene_owner_j; V_full_js; V_direct_owned; V_thermal_common_js; V_cleaning_common_js; B_resource; D_resource; cp_facility | V_thermal_owned; V_cleaning_owned |  |
| parcel_source | parcel_complete; parcel_partial | 唯一根 instruction_ID/source_scope/版本为承运原生服务对象；子运输段只构造或核实它，不得重复完整向量。N_parcel 计唯一已关闭根指令，不论配送是否成功；D_parcel 为同一服务配置独立观测的全源已关闭根数。对实际匹配完整源，V_owned=V_parcel*N_parcel/D_parcel。固定体积空间分配：装载时由三个经校准尺寸测出每个实际包裹外接长方体体积；载货段资源按占用体积除以全部承载包裹体积分配；实际载货t*km另以实测毛质量和路线km取得。空驶km按实际前一关联线路各包裹体积*载货km分配；怠速资源按同区间全部受益者预留包裹体积*h分配。若路线没有前一载货包裹集合，空驶km归发运时预留所有者图，不得从成功交付倒推。实际母源须披露原始载货/空驶/怠速资源及车辆/能源/资本，以核查内部阶段分配。H_parcel_partial 记录关联同一根指令的独立实际车辆/处理能力时钟，并保留实际载货/空驶/怠速阶段、独立计量源及全部预留能力受益者。D_partial 为同范围独立实际已消耗能力h；V_partial_owned=V_partial*H_parcel_partial/D_partial。排除未来预订。之后完成时，若完整源已包含先前部分阶段，则替换先前记录，保留原所有者。顾客付费退回及换货运输采用同一门和责任规则。 | instruction_ID; N_parcel; D_parcel; V_parcel; H_parcel_partial; D_partial; V_partial; cp_delivery; cp_originals | V_parcel_owned |  |
| carrier_custody | dry_carrier; honey_carrier | 对每个封闭物理 carrier_ID 和唯一实测 portion_ID，记录生成质量、总发运D、实际实物返回质量、收货R、独立观测期末库存及独立实测同一留存份额状态变化。Predicted_close=open+generated+physical_returns+measured_state_change-dispatched-confirmed_missing；residual=observed_close-predicted_close；正值表示实测盈余，负值表示实测短缺，均不得虚构转移或排放。退回/子集须有自身匹配同状态实测份额，不得假定比例不变。共享载体按同状态独立称量所有者份额分配；容器公共质量及来源按首次封闭时冻结的原始目的图分配，含失败份额且仅计一次。干载体含实际接收外纸箱、缓冲片/胶带/标签边料、芯/底纸/外包装。蜂蜜载体含实际拒收密封/打开罐、蜂蜜、碎片及实际收容资源，逐项独立识别组成后作为一个收容对象称重。容器制造/清理/吸附资源必须包含于精确证明的废物服务阶段，排除已计包装；否则不完整。当前湿蜂蜜载体kg不是 failed_original 计数，也不是原始W/I。未收容损失在完成前须有实际物种/介质和已固定实测程序；库存残差与湿质量损失不能识别排放。 | carrier_ID; portion_ID; D_dry_carrier; D_honey_carrier; cp_carriers | D_carrier |  |
| waste_service | waste_transport; dry_treatment; honey_treatment; waste_partial | 在原 stage_registry_ID 中区分运输、接收方收货前准备/等待、部分处理、完全处理和后续终端阶段。N_waste_transport 为唯一已关闭根载体运输指令数，完整源按 V_transport*N_waste_transport/D_transport，D_transport 为独立全源已关闭根数。对载体运输应用 parcel_source 的体积/空驶/怠速规则，不能再计已含包裹费用。R仅为实际接收收货。U_dry_treatment/U_honey_treatment 为唯一份额已实际完成完整原生路线及下游终端阶段的独立称量原始处理前kg，须匹配接收方证据。D_U 为同路线/源范围独立全源完全处理kg；V_complete_owned=V_U*U/D_U；后续湿产出质量不能作该分母。D可以为零而历史库存产生U>0；保留实际服务及原Q/源历史。部分阶段采用直接独立 job_ID 时钟，逐状态记录起止、仪表/source_ID、原生独立实测 D_partial_h 与目标已消耗 H_waste_partial：V_partial_owned=V_partial*H_waste_partial/D_partial_h。时钟包括动员、部分收集/运输、收货前等待/中断及部分加工；即使U=0，实际收货、人工、仪表、设备、收容、清洁和终端资源仍记于原阶段。全所有者预留能力图须含失败/空闲受益者；缺口保持不完整，不得以假定零积分。以后完整源仅替换原历史中重叠部分阶段，不能新增第二笔负担。 | N_waste_transport; D_transport; V_transport; U_dry_treatment; U_honey_treatment; D_U; V_U; H_waste_partial; D_partial_h; V_partial; cp_treatment | V_waste_owned |  |
| sanitary_source | sanitary_operation | H_sanitary 为独立记录目标预留人*h；D_sanitary_native 为精确同一源配置及完整源期间独立实测的全受益者实际预留人*h，涵盖其运行/待机/无人/失败资源范围。它不是活跃清洁小时或成功销售，必须明确实际源期间成员。该活动与阶段向量构造分开。每个实际 accessor_ID/person_ID 必须匹配其自身原 shift_ID 及预留；访客须有自身实际使用/预留记录。每个原源阶段s的 V_sanitary_full_s 为完整实际向量，按实际原生范围/独立 D_source 仅恢复一次。独立直接计量使用者资源采用自身真实 B_resource/D_resource，归实际使用者原所有者为 V_sanitary_direct_owned。V_sanitary_common_s 是另一个剩余源变量，剔除全部所有者已证明直接份额；逐资源满足 direct-all+common=full，剩余资源须有独立证据且原生D不变。精确公共阶段所有者份额为目标预留人*h除以同一阶段源期间/配置独立全受益者预留人*h；保留源期间资源/暴露配对，不混不相干期间。V_sanitary_owned=V_sanitary_direct_owned+sum_s V_sanitary_common_s*(H_sanitary_scope_s/D_sanitary_native_s)。提取直接资源后不得再以H/D乘 V_sanitary_full，直接所有者向量也不得再乘该比。实物H活动按实际服务预留仅汇总一次，不能按每个资源阶段重复；已构造所有者向量不得再乘H。完整源含实际水、污水、耗材、卫生设施特定清洁及终端资源；固定设施仍归 premises_capital，普通清洁仍归 hygiene_operation。即使无使用完成，实际正闲置/无人资源仍须纳入；缺失/零原生预留分母时保留这些资源及数据集不完整状态，不能宣布免费或转至新批次。 | source_ID; stage_ID; source_scope; source_version; source_start; source_end; H_sanitary; H_sanitary_scope_s; D_sanitary_native_s; V_sanitary_full_s; V_sanitary_direct_owned; V_sanitary_common_s; B_resource; D_resource; person_ID; accessor_ID; shift_ID; cp_facility | V_sanitary_owned |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| identity_completion | 所有清单行 | 每个未解决选定流均为候选，记录精确row_id、对象/状态/类型/属性/单位及拟定原生范围。数据集完成前须对该确切交换取得实际官方直读状态、双语名称、UUID和属性/单位/介质匹配；数量/质量支持身份不绑定任何服务/材料流。仅 site_electricity 采用历史已核实使用点交流电产品身份；实际供电结构/电压/供应方仍待数据。时间/原生服务支持及全部完整源配置均须实际核实。 | 官方记录原件及源特定阶段/绑定审查 |
| metrology_completion | 所有清单行 | e_a、H_web、H_thermal、H_hygiene、H_sanitary、P_row、N_parcel、U、Q等数量别名均为派生量，不得虚构为独立原始观测；按所指协议原字段及计算规则逐项重建。保留实际校准/参考来源、仪表/时钟ID、不确定度、有符号修正、实际频次和完整覆盖。QA样品及其去向、源能耗及出行均纳入其精确源阶段。背景记录仪缺口不能暗示连续验收。实际正源缺原生D、尺寸、寿命、所有者或阶段数据时不完整；缺失绝不等于零。 | 原始源账、证书、完整所有者/阶段闭合及签署审核 |
| source_limitations | 所有清单行 | 厂家页面仅确立明确当前产品/渠道/政策声明，不能证明现场库存、实际交易、所述塑料罐以外的材料组成、实测质量、包裹几何、LCI、寿命、源供应方或科学批准。实际产品和路线须有现场原证据方可准入；旧URL、目录与实际标签/订单配置冲突未解决前不得准入。披露全部时间/地理/源/身份不确定性，并在独立科学、现场及身份审查前保留候选状态。 | 实际标签/批次/订单/签收/原生来源及独立审查 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_route | 所有清单行 | 核对 route_admission、原始单罐配置、零售目的、实际网站接受/取消、密封产品身份及最终私人到门证明；全部必需限定信息须齐备。源目录或支付扣款均不能证明最终有效Q。 | rrh-jar; rrh-home; un-leaf; un-parent |
| validate_conservation | 所有清单行 | 逐行重建分子与仅一次最终/Q，核对原始源、所有者/池/版本及全受益者守恒。检查S/F/T/O互斥、旧W/I及原始份额、独立原生D、多实例资产和/寿命历史、完整时钟、完整与部分服务阶段、包装原始容量，以及独立物理D/R/U/期末库存记录。未知正源、Q=0、去向未匹配、能力缺失未计量或源阶段未覆盖均属不完整，并阻断完整数据集。 |  |
| validate_semantics | 所有清单行 | 比较实际解析英中文身份、参考、清单数量、方向、类型、单位、规则、全部采集/计算/质量字段及来源用途；明确否定、例外和原订单门必须进入投影。Schema/指纹/有限检查成功仅证明机械一致性。不得凭审查标记声称方法批准或绑定。未绑定行不得变成虚假UUID绑定流。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 增量零售服务数据集 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅限具完整原生证据的准入单罐网上到私人门口零售路线。 |
| excluded_use | 全分类叶覆盖、蜂蜜制造影响、商业批发、顾客使用、无证据合规或科学批准。 |
| required_metadata | 全部必需限定信息、精确源/原生D及所有者/阶段历史、库存/退回/Q版本及未绑定身份。 |
| required_quality_disclosure | 实际独立科学/现场/身份审查、未解决正资源和计量/来源不确定性；机械检查不是批准。 |
| update_trigger | 实际批次/标签/渠道/到门/退回/所有者/源/原生D/寿命/保管变动或迟到事件须替换受影响原历史。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-leaf | official_guidance | UNSD CPC Version 3.0 subclass 62319 说明; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62319 | 列举范围含天然蜂蜜0291；不声明覆盖整个分类叶。 |
| un-parent | official_guidance | UNSD CPC Version 3.0 group 623 说明; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/623 | 新货远程订单接受及送达顾客门口范围。 |
| rrh-home | web_evidence | Really Raw Honey 制造商网站产品说明; https://www.reallyrawhoney.com/ | 厂家描述美国野花、完全未经加工且保留天然所含成分的蜂蜜；不推定质量、实测现场或LCI。 |
| rrh-jar | web_evidence | Really Raw Honey, 2 lb. 10 oz. Jar of RRH; 当前产品目录中的产品 ID 623; https://www.reallyrawhoney.com/product/2-lb-10oz-plastic-jar-12ct-case/ | 当前单塑料罐及网上购物车身份；旧URL、宣传重量/尺寸与当前实际订单/标签分别准入核对。 |
| rrh-returns | web_evidence | Really Raw Honey, Refund and Returns Policy; https://www.reallyrawhoney.com/refund_returns/ | 购买日起退回窗口、实际未用/原状态/原包装/证明条件、原价与特价退款范围、缺陷换货及邮寄退回流程；不得因支付方自动排除资源。 |
