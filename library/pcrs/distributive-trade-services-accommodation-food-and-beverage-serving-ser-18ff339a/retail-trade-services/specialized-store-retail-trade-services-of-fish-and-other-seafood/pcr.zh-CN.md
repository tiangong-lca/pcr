---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-fish-and-other-seafood
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 常温专门店原厂密封橄榄油浸沙丁鱼罐头零售

## 1. 范围与适用性

本PCR定义未添加香辛料、原封保存加工沙丁鱼罐头的实体专门店增量零售方法。范围及实际门槛由b_scope、b_gate、b_route约束；方法设计不声称完整标准符合性或具体门店已满足条件。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-fish-and-other-seafood |
| classification_refs | CPC 3.0 62224; narrower; 保存加工组212 |
| covered_products | 原厂密封金属罐装、未添加香辛料的热保存Sardina pilchardus沙丁鱼与橄榄油及盐的专门店柜台零售；实际品牌、装量、配方/BOM定义g |
| excluded_products | 活体/生鲜/冷藏/冷冻鱼；其他物种、添加香辛料/其他介质配方或保存路线；非金属/礼盒/混合SKU套装；开罐销售及加工 |
| representative_product | NURI Sardines in Olive Oil125g及Lata条码5601268100072仅为商业定位案例，不是物种、配方、质量、纸包装或分店库存默认值 |
| production_route | 实体专门店常温收货、陈列、柜台验收；按b_route证明全部服务区域条件 |
| market_state | 原封罐内保存加工的橄榄油浸熟沙丁鱼；标称净内容物包含油，区别于沥干鱼、干物质、罐壳及完整包装毛重 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 原封罐头的实体专门店零售服务，非罐头制造 |
| 数量要求 | 1个不同原罐的最终有效验收服务；Q个最终服务形成同池分母 |
| 性能要求 | 核实同一物种、SKU、批次、原封口及状态；无开罐销售，真实验收门槛而非食品合规承诺 |
| 使用寿命或周期 | 完整收货至最终有效交接/去向周期，含失败、退回及事后修订 |
| reference_flow_link | service_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一罐原封原装橄榄油浸沙丁鱼罐头的实体专门店零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 分店及实体专门店渠道; 实际SKU和批次标签; 物种及完整配方; 原封口/涂层/标签/纸包装BOM; 标称与实际毛/净/沥干质量; 池起止及版本; 验收及撤销历史; 原始来源及S/F/T/O责任; 全部支持受益对象及缺席证据; 实际供应阶段和参考单位; 资产历史及寿命暴露; 废物状态及实际最终处理 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_count | service_out; failed_tin; supplier_handover; external_unaccepted | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 完整原罐和服务分别计数，不用125g转质量，也不把1条鱼当1罐。 |
| m_ac | ac | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 1 kWh=3.6 MJ；按c_ops只换算一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际完整罐在门店收货；原商品制造在供应商发运门槛单列 |
| starting_condition_role | foreground_receiving_gate |
| product_classification_scope | CPC3.0:62224; narrower; 保存加工212子集 |
| recursive_input_rule | 不以另一零售服务递归代替原罐；failed_tin为独立商品生产来源，按a_goods一次耦合 |
| upstream_dataset_requirement | 精确商品W、独立入场I及支持向量/参考D/阶段/责任；b_completion |
| disclosure | 公开增量RETAIL边界、S排除、F输入、T/O继续责任及全部未知；GOODS必须另列 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_scope | all inventory rows | 仅准入实体专门店柜台零售原厂未开封金属罐装、未添加香辛料的热保存Sardina pilchardus沙丁鱼、橄榄油及盐。按供应放行、原标签及实测BOM核验物种、完整配方、橄榄油等级/精炼状态、热保存、放行常温储存和实际包装/批次；品牌和标称装量不是门槛。仅对NURI案例，Lata与制造商描述完整性不同，须核实实际批次身份，不套用相邻辣味配方或Shopify运输重量。记录实际原封口/涂层/标签及存在的纸包装，不假定所有品牌均有纸包装。排除其他物种/介质、添加香辛料配方、非金属容器、礼盒/混合SKU套装、分装、开罐销售、鱼品加工及冰/冷藏/冷冻/活体路线。212保存加工品仍为较窄子集，042/043/044/045/049组在范围外。须有分店品类/渠道、实际标签、收货及柜台交付证据；咖啡餐饮、参观、批发及远程销售为其他受益对象。 | `un-cpc62224`; `nuri-manufacturer`; `lata-nuri`; `pinhais-shop` |
| class_scope | all inventory rows | 可复用类别为原厂密封金属罐装、未添加香辛料的热保存Sardina pilchardus沙丁鱼、橄榄油及盐的常温实体专门柜台零售。橄榄油状态/等级、鱼条数、装量、包装及纸包装为实际配置数据，不继承NURI默认值。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家或包装规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均袋/罐或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc62224; nuri-manufacturer; lata-nuri |
| b_gate | all inventory rows | 增量RETAIL系统从门店实际收货开始，包含收货检验、常温存储、货架/柜台处理、结账、退货、隔离及直到最终去向的全部归属失败操作，并含所归属支持供应链和资本。原商品源W_i覆盖供应商发运时制造及完整原包装，不含入场运输I_i。成功S商品的W/I不计入RETAIL；失败F原罐通过failed_tin计入一次。T责任继续交给明确的下游责任方；O以原始来源保持未结状态。这些是背景责任而非物理交换。仅在另行命名的GOODS系统加入S。若供应方合并入场运输，须提供有证据且不重叠的分阶段向量；无法拆分时完整性不成立。退货产生的实际运输、操作和损失均保留在RETAIL中，不因财务结算而消失。 | `ghg-product-2011` |
| b_route | all inventory rows | 本常温路线不允许为目标服务的商品制冷、冰/水陈列、热处理、固定燃烧、供暖/制冷设备或制冷剂设备，无论其为直接、共享、房东、租用、临时或备用设施。须证明所有服务区域及营业、闭店、闲置、维护期间均不存在这些来源，包括购入的非制冷剂供热；零销售不是缺席证据。实际照明、通风扇、收银、网络和本地安防仍须计入。未经审查并增加原子交换，不允许外部云视频服务或除入口供水之外的现场清洁配方。本条是适用性门槛，不声称所述工厂商店已经符合。设备或化学品使用未知时不完整，不得记零。保存熟制商品不使用活体呼吸方法，依据不是仅仅密封。若发现不同商品状态或泄漏/发酵反应，须隔离并审查具体状态及路径扩展；不得用质量损失推断室外排放。 | `nuri-manufacturer`; `retail-jrc-2013` |
| b_completion | all inventory rows | 每项实际新增来源须在数据集完整前增设有名称的原子卡、单一流身份、真实供应方参考量D_j和向量z_j、原始记录及双语同步。此处通过交流电、水、清洁废液、热敏纸、纸箱、互联网、支付、外包行政、按需常规实验室检验及分别列出的资本行覆盖实际必要支持。合同服务人员工资不能替代该服务的物理资源。按来源/事件/时间/资产组成划定阶段，不能仅凭供应商名称去重。把归一化外部向量恢复为原始C_j=z_j*D_j；本来为原始C_j的保持原始。仅对相同交换/属性/单位/阶段键合并：完整分子N_k=N_core_k+sum(C_j_k*a_j_h)，先按来源ID和事件去重，再统一除Q一次。不得相加kg/MJ/数量、重复加入交流电或失败原罐，也不得对已完成归一化的清单卡再次归一化。须完成所有必要模块才可声称完整RETAIL；本候选不声称已取得完整实测清单。 | `ghg-product-2011` |
| b_presence | all inventory rows | 各条件资产、网络/支付/行政/实验室服务、载体和移动，由cp_asset/cp_support/cp_waste/cp_transport记录真实存在、精确范围和实测数量，或完整期间缺席证据。未知绝不等于零。各卡资产型号和完整有界维护合同（含实际保养/修理）须同质；如有多个型号/合同，须在数据集完整前拆为对应型号原子卡。购物袋、独立销售标签、可重复使用托盘/周转箱或其他支持不得消失；新增实际对象须先有固定来源/数量/责任方法和具名卡。本纸箱仅含已核完整制造；原罐纸包装属于W_i。 所有公式中，经证明为零的共享来源完全不计算该比值；每项正共享来源均须有已知、有限且为正的完整同单位分母。无来源须有缺席证据，不是默认。 | `ghg-product-2011` |
| b_source_stages | failed_tin; carton; roll_core; roll_wrapper; thermal_paper; ac; internet; payment; admin; lab; all inventory rows | W_i仅指供应商发运时原完整零售罐的制造/内容物/封口/涂层/标签/纸包，排除另列二级运输纸箱。核验原供应商阶段/BOM范围。若整供应向量包含同一纸箱，须独立取证组件/过程细分向量；归一化模式C_supplier_total=z_supplier*D_supplier或实际原始源模式恢复后，每个同交换/属性/单位/阶段键保持C_supplier_total=sum_i(W_i)+sum_carton(V_carton)+sum_other_named(V_other)。各实际carton_ID向量仅由carton按其原首次开启责任图计一次，不能按纸箱质量份额扣环境向量。源分离未知时不完整。完整原热敏卷按c_roll以独立取证纸/芯/包装向量同样守恒。对各外部供应方，仅可剔除本店已计且完全相同的本地source_ID/事件/时间/资产/阶段向量重叠，须有实测边界证据及相同交换/属性/单位键。远端供应方自己的能源、建筑、设备、耗材及处理必须留在其实际完整服务背景。不能因本店也有交流电/资产行或流UUID相同就排除供应方能源/资本。保留原完整供应向量、原D、精确移出本地重叠向量及守恒核对；重叠未知时不完整，不假定扣除。 | `ghg-product-2011` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 原封保存沙丁鱼罐头专门店零售 | required | b_scope; b_gate; b_route | 前景零售服务 | service_out;1 Item(s) |

### 过程：原封罐头零售（`retail`）

#### 输入

##### 产品流

###### 完整原装橄榄油浸沙丁鱼罐头 (`failed_tin`)

按a_goods归属F的完整原罐生产源；内容物、封口、涂层及原纸包装计一次，排除独立入场运输。

- 选定流: 完整原装橄榄油浸沙丁鱼罐头
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_goods`
- 来源: `ghg-product-2011`

###### 交流电 (`ac`)

按c_ops原始累计寄存器或平均功率记录模式取得实际门店照明、风扇、结账、网络和本地安防运行量。仅去除精确已含本地事件重复；按c_provider_overlap保留外部供应方自身远端能源。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: E_h_MJ/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_ops`
- 来源: `ghg-product-2011`

###### 入口自来水 (`water`)

用于实际仅用水的货架/地面擦拭，在门店入口表计量；按c_clean。

- 选定流：自来水 `e5fef5ef-cb14-4e50-b037-cbf93e30b87c`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: W_h_kg/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_clean`
- 来源: `ghg-product-2011`

###### 含涂层热敏收据纸 (`thermal_paper`)

用于收据（含失败打印）的实际纸张净源领用量；按a_materials和c_material。

- 选定流: 含涂层热敏收据纸
- 流属性/单位: 质量 / kg
- 数量规则: G_paper_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_material`
- 来源: `ghg-product-2011`

###### 含封合及印刷的完整瓦楞运输纸箱 (`carton`)

一个实际完整纸箱型号/BOM；按a_materials的首次开启或首次使用前损失责任，不按沙丁鱼净kg。 同一纸箱源须明确从原W_i排除，或按b_source_stages经核实组件分离保持守恒，不重复购置纸箱。

- 选定流: 含封合及印刷的完整瓦楞运输纸箱
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_carton_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_material`
- 来源: `ghg-product-2011`

###### 固定线路互联网接入连接 (`internet`)

一个实际接入合同的连接小时；排除支付、外包行政、门店用电及资本；按c_support。

- 选定流: 固定线路互联网接入连接
- 流属性/单位: 时间 / h
- 数量规则: H_net_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_support`
- 来源: `ghg-product-2011`

###### 银行卡支付授权服务 (`payment`)

实际唯一授权尝试（含失败/撤销）；按c_support用实测处理秒数分配多行购物篮一次。

- 选定流: 银行卡支付授权服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_auth_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_support`
- 来源: `ghg-product-2011`

###### 外包零售记账服务 (`admin`)

实际合同记账工时，按全体受益对象任务处理秒数分配；按c_support。

- 选定流: 外包零售记账服务
- 流属性/单位: 时间 / h
- 数量规则: H_admin_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_support`
- 来源: `ghg-product-2011`

###### 一罐完整送检沙丁鱼罐头的实验室检验服务 (`lab`)

按真实检测合同、仅在常规质量调查发生时计入，不假定方法或数量。牺牲原罐制造归F一次。合同固定样品运输、分析资源和残留物；按c_support。

- 选定流: 一罐完整送检沙丁鱼罐头的实验室检验服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_lab_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_support`
- 来源: `ghg-product-2011`

###### 服务零售房间的完整结构壳体 (`shell`)

仅一个实际完整结构房间壳体实例，独立实测原制造商/现场范围，不自动含室内装修、柜台、货架或打印机。c_asset恢复完整实例向量；c_area固定室内服务地板m2*h，e、L和最终全历史E同基准。

- 选定流: 服务零售房间的完整结构壳体
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_shell_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整独立零售陈列货架 (`shelf`)

一个实际完整独立陈列货架型号/BOM。c_area固定逐层实测可用水平搁板面之和，不选正立面/占地替代。经证同一货架柜台资产仅由规范counter记录一次并用一套表面并集历史，不新增第二货架购置。

- 选定流: 完整独立零售陈列货架
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_shelf_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整零售电灯具 (`luminaire`)

一个实际完整同质型号/BOM的制造和安装源。按a_capital和c_asset使用其专属暴露单位；此输入为按寿命归属的购置量，不是运行或退役时再次购置。

- 选定流: 完整零售电灯具
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_luminaire_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整电通风扇 (`fan`)

一个实际完整同质型号/BOM的制造和安装源。按a_capital和c_asset使用其专属暴露单位；此输入为按寿命归属的购置量，不是运行或退役时再次购置。

- 选定流: 完整电通风扇
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_fan_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整本地收银计算机 (`pos`)

一个实际完整收银计算机型号/BOM，按预留设备时间h作寿命归属。不假定其内含打印机；具名printer输入覆盖实际热敏收据打印设备。集成对象须按a_asset_objects核实原范围/组件向量证据，不计两份整源。

- 选定流: 完整本地收银计算机
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_pos_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整银行卡支付终端 (`terminal`)

一个实际完整同质型号/BOM的制造和安装源。按a_capital和c_asset使用其专属暴露单位；此输入为按寿命归属的购置量，不是运行或退役时再次购置。

- 选定流: 完整银行卡支付终端
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_terminal_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整互联网路由器 (`router`)

一个实际完整同质型号/BOM的制造和安装源。按a_capital和c_asset使用其专属暴露单位；此输入为按寿命归属的购置量，不是运行或退役时再次购置。

- 选定流: 完整互联网路由器
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_router_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 含录像机及硬盘的完整本地视频监控套件 (`security`)

一个实际完整同质型号/BOM的制造和安装源。按a_capital和c_asset使用其专属暴露单位；此输入为按寿命归属的购置量，不是运行或退役时再次购置。

- 选定流: 含录像机及硬盘的完整本地视频监控套件
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_security_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整可重复使用棉清洁布 (`wipe`)

一个实际完整同质型号/BOM的制造和安装源。按a_capital和c_asset使用其专属暴露单位；此输入为按寿命归属的购置量，不是运行或退役时再次购置。

- 选定流: 完整可重复使用棉清洁布
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_wipe_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 质量约束的公路有载货运 (`loaded_carriage`)

按a_transport和c_transport记录真实匹配车辆/来源/路段活动，含失败/返程；独立保留供应方向量和分母。

- 选定流: 质量约束的公路有载货运
- 流属性/单位: 质量*距离 / t*km
- 数量规则: A_loaded_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_transport`
- 来源: `ghg-product-2011`

###### 公路货运车辆空驶 (`empty_carriage`)

按a_transport和c_transport记录真实匹配车辆/来源/路段活动，含失败/返程；独立保留供应方向量和分母。

- 选定流: 公路货运车辆空驶
- 流属性/单位: 车辆距离 / vehiclekm
- 数量规则: A_empty_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_transport`
- 来源: `ghg-product-2011`

###### 货运车辆有动力静止闲置运行 (`idle_carriage`)

按a_transport和c_transport记录真实匹配车辆/来源/路段活动，含失败/返程；独立保留供应方向量和分母。

- 选定流: 货运车辆有动力静止闲置运行
- 流属性/单位: 车辆时间 / vehicleh
- 数量规则: A_idle_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_transport`
- 来源: `ghg-product-2011`

###### 服务零售房间的完整结构壳体的合同维护服务（含实际保养/修理） (`maint_shell`)

实际同型号有界维护工时（含实际保养/修理）及原签署任务资源向量，含明确的真实修理部件，排除另计资产运输和终端处理。不假设年度维护或合并修理材料质量；按c_asset_events。 维护含实际定期保养、预防性维护、适用的清洁/洗涤及故障修理，保留原事件资源；不局限故障修理，也不是虚构年度定额。

- 选定流: 服务零售房间的完整结构壳体的合同维护服务（含实际保养/修理）
- 流属性/单位: 时间 / h
- 数量规则: H_maint_shell_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整独立零售陈列货架的合同维护服务（含实际保养/修理） (`maint_shelf`)

实际同型号有界维护工时（含实际保养/修理）及原签署任务资源向量，含明确的真实修理部件，排除另计资产运输和终端处理。不假设年度维护或合并修理材料质量；按c_asset_events。 维护含实际定期保养、预防性维护、适用的清洁/洗涤及故障修理，保留原事件资源；不局限故障修理，也不是虚构年度定额。

- 选定流: 完整独立零售陈列货架的合同维护服务（含实际保养/修理）
- 流属性/单位: 时间 / h
- 数量规则: H_maint_shelf_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整零售电灯具的合同维护服务（含实际保养/修理） (`maint_luminaire`)

实际同型号有界维护工时（含实际保养/修理）及原签署任务资源向量，含明确的真实修理部件，排除另计资产运输和终端处理。不假设年度维护或合并修理材料质量；按c_asset_events。 维护含实际定期保养、预防性维护、适用的清洁/洗涤及故障修理，保留原事件资源；不局限故障修理，也不是虚构年度定额。

- 选定流: 完整零售电灯具的合同维护服务（含实际保养/修理）
- 流属性/单位: 时间 / h
- 数量规则: H_maint_luminaire_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整电通风扇的合同维护服务（含实际保养/修理） (`maint_fan`)

实际同型号有界维护工时（含实际保养/修理）及原签署任务资源向量，含明确的真实修理部件，排除另计资产运输和终端处理。不假设年度维护或合并修理材料质量；按c_asset_events。 维护含实际定期保养、预防性维护、适用的清洁/洗涤及故障修理，保留原事件资源；不局限故障修理，也不是虚构年度定额。

- 选定流: 完整电通风扇的合同维护服务（含实际保养/修理）
- 流属性/单位: 时间 / h
- 数量规则: H_maint_fan_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整本地收银计算机的合同维护服务（含实际保养/修理） (`maint_pos`)

实际同型号有界维护工时（含实际保养/修理）及原签署任务资源向量，含明确的真实修理部件，排除另计资产运输和终端处理。不假设年度维护或合并修理材料质量；按c_asset_events。 维护含实际定期保养、预防性维护、适用的清洁/洗涤及故障修理，保留原事件资源；不局限故障修理，也不是虚构年度定额。

- 选定流: 完整本地收银计算机的合同维护服务（含实际保养/修理）
- 流属性/单位: 时间 / h
- 数量规则: H_maint_pos_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整银行卡支付终端的合同维护服务（含实际保养/修理） (`maint_terminal`)

实际同型号有界维护工时（含实际保养/修理）及原签署任务资源向量，含明确的真实修理部件，排除另计资产运输和终端处理。不假设年度维护或合并修理材料质量；按c_asset_events。 维护含实际定期保养、预防性维护、适用的清洁/洗涤及故障修理，保留原事件资源；不局限故障修理，也不是虚构年度定额。

- 选定流: 完整银行卡支付终端的合同维护服务（含实际保养/修理）
- 流属性/单位: 时间 / h
- 数量规则: H_maint_terminal_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整互联网路由器的合同维护服务（含实际保养/修理） (`maint_router`)

实际同型号有界维护工时（含实际保养/修理）及原签署任务资源向量，含明确的真实修理部件，排除另计资产运输和终端处理。不假设年度维护或合并修理材料质量；按c_asset_events。 维护含实际定期保养、预防性维护、适用的清洁/洗涤及故障修理，保留原事件资源；不局限故障修理，也不是虚构年度定额。

- 选定流: 完整互联网路由器的合同维护服务（含实际保养/修理）
- 流属性/单位: 时间 / h
- 数量规则: H_maint_router_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 含录像机及硬盘的完整本地视频监控套件的合同维护服务（含实际保养/修理） (`maint_security`)

实际同型号有界维护工时（含实际保养/修理）及原签署任务资源向量，含明确的真实修理部件，排除另计资产运输和终端处理。不假设年度维护或合并修理材料质量；按c_asset_events。 维护含实际定期保养、预防性维护、适用的清洁/洗涤及故障修理，保留原事件资源；不局限故障修理，也不是虚构年度定额。

- 选定流: 含录像机及硬盘的完整本地视频监控套件的合同维护服务（含实际保养/修理）
- 流属性/单位: 时间 / h
- 数量规则: H_maint_security_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整可重复使用棉清洁布的合同维护服务（含实际保养/修理） (`maint_wipe`)

实际同型号有界维护工时（含实际保养/修理）及原签署任务资源向量，含明确的真实修理部件，排除另计资产运输和终端处理。不假设年度维护或合并修理材料质量；按c_asset_events。 维护含实际定期保养、预防性维护、适用的清洁/洗涤及故障修理，保留原事件资源；不局限故障修理，也不是虚构年度定额。

- 选定流: 完整可重复使用棉清洁布的合同维护服务（含实际保养/修理）
- 流属性/单位: 时间 / h
- 数量规则: H_maint_wipe_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整密封沙丁鱼罐头的接收及未完成尝试处理服务 (`handle_intact`)

该确定载体接收/拒收/退回/部分处理尝试的实际合同工时，保留原任务专属资源和匹配供应方单位。排除其唯一完整处理U、独立运输和重复内含材料；按c_handling。

- 选定流: 完整密封沙丁鱼罐头的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_handle_intact_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`

###### 含残余破损沙丁鱼罐的接收及未完成尝试处理服务 (`handle_damaged`)

该确定载体接收/拒收/退回/部分处理尝试的实际合同工时，保留原任务专属资源和匹配供应方单位。排除其唯一完整处理U、独立运输和重复内含材料；按c_handling。

- 选定流: 含残余破损沙丁鱼罐的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_handle_damaged_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`

###### 捕集沙丁鱼和橄榄油泄漏物的接收及未完成尝试处理服务 (`handle_spill`)

该确定载体接收/拒收/退回/部分处理尝试的实际合同工时，保留原任务专属资源和匹配供应方单位。排除其唯一完整处理U、独立运输和重复内含材料；按c_handling。

- 选定流: 捕集沙丁鱼和橄榄油泄漏物的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_handle_spill_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`

###### 完整水基清洁废液的接收及未完成尝试处理服务 (`handle_effluent`)

该确定载体接收/拒收/退回/部分处理尝试的实际合同工时，保留原任务专属资源和匹配供应方单位。排除其唯一完整处理U、独立运输和重复内含材料；按c_handling。

- 选定流: 完整水基清洁废液的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_handle_effluent_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`

###### 完整废弃瓦楞纸箱的接收及未完成尝试处理服务 (`handle_carton`)

该确定载体接收/拒收/退回/部分处理尝试的实际合同工时，保留原任务专属资源和匹配供应方单位。排除其唯一完整处理U、独立运输和重复内含材料；按c_handling。

- 选定流: 完整废弃瓦楞纸箱的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_handle_carton_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`

###### 废弃热敏收据纸的接收及未完成尝试处理服务 (`handle_paper`)

该确定载体接收/拒收/退回/部分处理尝试的实际合同工时，保留原任务专属资源和匹配供应方单位。排除其唯一完整处理U、独立运输和重复内含材料；按c_handling。

- 选定流: 废弃热敏收据纸的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_handle_paper_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`

###### 原热敏纸卷的完整一次性纸板芯 (`roll_core`)

一个实际同质原纸板管型号/BOM，独立计数且经供应商核验。仅在c_roll证明完整纸卷组件向量精确守恒后，其制造才与净纸和保护包装向量分列；不假定无纸芯。

- 选定流: 原热敏纸卷的完整一次性纸板芯
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_core_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_material`
- 来源: `ghg-product-2011`

###### 热敏纸卷的完整原保护包装 (`roll_wrapper`)

一个真实有界原保护包装型号/BOM，含交付时实际膜/纸/封合/标签组件；核验组成及所含原卷数量，不假设纯聚乙烯。按c_roll划定制造/首次开启责任，与纸/纸芯及收货纸箱分开。

- 选定流: 热敏纸卷的完整原保护包装
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_wrapper_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_material`
- 来源: `ghg-product-2011`

###### 原热敏纸卷纸板芯的接收及未完成尝试处理服务 (`handle_core`)

拒收/退回/部分尝试的实际源专属处理工时及精确原任务向量；按c_handling排除完整U处理、独立运输及重复本地来源阶段。

- 选定流: 原热敏纸卷纸板芯的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_handle_core_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`

###### 原热敏纸卷保护包装的接收及未完成尝试处理服务 (`handle_wrapper`)

拒收/退回/部分尝试的实际源专属处理工时及精确原任务向量；按c_handling排除完整U处理、独立运输及重复本地来源阶段。

- 选定流: 原热敏纸卷保护包装的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_handle_wrapper_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`

###### 完整独立零售结账柜台 (`counter`)

一个实际完整、物理识别的同质型号/BOM安装来源，按a_capital及c_asset，并满足a_asset_objects/c_area的对象/面积/暴露门槛。制造/安装排除独列装置、门店运行和另计事件阶段；不假定已含在壳体或计算机中。

- 选定流: 完整独立零售结账柜台
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_counter_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整独立零售结账柜台的合同维护服务（含实际保养/修理） (`maint_counter`)

实际有界同对象维护/保养/修理任务工时及精确原签署资源向量、实际部件和供应方D；按c_asset_events及c_provider_overlap。只有精确相同实际来源/阶段已另列时，才排除运输、本店电量及唯一完整终端处理。 维护含实际定期保养、预防性维护、适用的清洁/洗涤及故障修理，保留原事件资源；不局限故障修理，也不是虚构年度定额。

- 选定流: 完整独立零售结账柜台的合同维护服务（含实际保养/修理）
- 流属性/单位: 时间 / h
- 数量规则: H_maint_counter_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 服务零售房间的完整固定室内表面装修 (`finishes`)

一个实际完整、物理识别的同质型号/BOM安装来源，按a_capital及c_asset，并满足a_asset_objects/c_area的对象/面积/暴露门槛。制造/安装排除独列装置、门店运行和另计事件阶段；不假定已含在壳体或计算机中。

- 选定流: 服务零售房间的完整固定室内表面装修
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_finishes_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 服务零售房间的完整固定室内表面装修的合同维护服务（含实际保养/修理） (`maint_finishes`)

实际有界同对象维护/保养/修理任务工时及精确原签署资源向量、实际部件和供应方D；按c_asset_events及c_provider_overlap。只有精确相同实际来源/阶段已另列时，才排除运输、本店电量及唯一完整终端处理。 维护含实际定期保养、预防性维护、适用的清洁/洗涤及故障修理，保留原事件资源；不局限故障修理，也不是虚构年度定额。

- 选定流: 服务零售房间的完整固定室内表面装修的合同维护服务（含实际保养/修理）
- 流属性/单位: 时间 / h
- 数量规则: H_maint_finishes_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整热敏收据打印机 (`printer`)

一个实际完整、物理识别的同质型号/BOM安装来源，按a_capital及c_asset，并满足a_asset_objects/c_area的对象/面积/暴露门槛。制造/安装排除独列装置、门店运行和另计事件阶段；不假定已含在壳体或计算机中。

- 选定流: 完整热敏收据打印机
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_printer_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整热敏收据打印机的合同维护服务（含实际保养/修理） (`maint_printer`)

实际有界同对象维护/保养/修理任务工时及精确原签署资源向量、实际部件和供应方D；按c_asset_events及c_provider_overlap。只有精确相同实际来源/阶段已另列时，才排除运输、本店电量及唯一完整终端处理。 维护含实际定期保养、预防性维护、适用的清洁/洗涤及故障修理，保留原事件资源；不局限故障修理，也不是虚构年度定额。

- 选定流: 完整热敏收据打印机的合同维护服务（含实际保养/修理）
- 流属性/单位: 时间 / h
- 数量规则: H_maint_printer_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 服务房间结构壳体被接受的混合拆除载体的接收及未完成尝试处理服务 (`handle_terminal_shell`)

仅针对该识别终端载体的实际源专属接收/拒收/退回/部分处理工时，具有独立原合同/向量D及事件阶段ID。c_terminal_handling先将真实资源归原资产，再乘一次全历史寿命份额，排除该载体唯一完整U处理及精确已另列运输/本地阶段。这不是在用资产的维护。

- 选定流: 服务房间结构壳体被接受的混合拆除载体的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_terminal_handle_shell_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整独立零售陈列货架的寿命终结废物的接收及未完成尝试处理服务 (`handle_terminal_shelf`)

仅针对该识别终端载体的实际源专属接收/拒收/退回/部分处理工时，具有独立原合同/向量D及事件阶段ID。c_terminal_handling先将真实资源归原资产，再乘一次全历史寿命份额，排除该载体唯一完整U处理及精确已另列运输/本地阶段。这不是在用资产的维护。

- 选定流: 完整独立零售陈列货架的寿命终结废物的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_terminal_handle_shelf_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整零售电灯具的寿命终结废物的接收及未完成尝试处理服务 (`handle_terminal_luminaire`)

仅针对该识别终端载体的实际源专属接收/拒收/退回/部分处理工时，具有独立原合同/向量D及事件阶段ID。c_terminal_handling先将真实资源归原资产，再乘一次全历史寿命份额，排除该载体唯一完整U处理及精确已另列运输/本地阶段。这不是在用资产的维护。

- 选定流: 完整零售电灯具的寿命终结废物的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_terminal_handle_luminaire_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整电通风扇的寿命终结废物的接收及未完成尝试处理服务 (`handle_terminal_fan`)

仅针对该识别终端载体的实际源专属接收/拒收/退回/部分处理工时，具有独立原合同/向量D及事件阶段ID。c_terminal_handling先将真实资源归原资产，再乘一次全历史寿命份额，排除该载体唯一完整U处理及精确已另列运输/本地阶段。这不是在用资产的维护。

- 选定流: 完整电通风扇的寿命终结废物的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_terminal_handle_fan_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整本地收银计算机的寿命终结废物的接收及未完成尝试处理服务 (`handle_terminal_pos`)

仅针对该识别终端载体的实际源专属接收/拒收/退回/部分处理工时，具有独立原合同/向量D及事件阶段ID。c_terminal_handling先将真实资源归原资产，再乘一次全历史寿命份额，排除该载体唯一完整U处理及精确已另列运输/本地阶段。这不是在用资产的维护。

- 选定流: 完整本地收银计算机的寿命终结废物的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_terminal_handle_pos_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整银行卡支付终端的寿命终结废物的接收及未完成尝试处理服务 (`handle_terminal_terminal`)

仅针对该识别终端载体的实际源专属接收/拒收/退回/部分处理工时，具有独立原合同/向量D及事件阶段ID。c_terminal_handling先将真实资源归原资产，再乘一次全历史寿命份额，排除该载体唯一完整U处理及精确已另列运输/本地阶段。这不是在用资产的维护。

- 选定流: 完整银行卡支付终端的寿命终结废物的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_terminal_handle_terminal_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整互联网路由器的寿命终结废物的接收及未完成尝试处理服务 (`handle_terminal_router`)

仅针对该识别终端载体的实际源专属接收/拒收/退回/部分处理工时，具有独立原合同/向量D及事件阶段ID。c_terminal_handling先将真实资源归原资产，再乘一次全历史寿命份额，排除该载体唯一完整U处理及精确已另列运输/本地阶段。这不是在用资产的维护。

- 选定流: 完整互联网路由器的寿命终结废物的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_terminal_handle_router_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 含录像机及硬盘的完整本地视频监控套件的寿命终结废物的接收及未完成尝试处理服务 (`handle_terminal_security`)

仅针对该识别终端载体的实际源专属接收/拒收/退回/部分处理工时，具有独立原合同/向量D及事件阶段ID。c_terminal_handling先将真实资源归原资产，再乘一次全历史寿命份额，排除该载体唯一完整U处理及精确已另列运输/本地阶段。这不是在用资产的维护。

- 选定流: 含录像机及硬盘的完整本地视频监控套件的寿命终结废物的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_terminal_handle_security_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整可重复使用棉清洁布的寿命终结废物的接收及未完成尝试处理服务 (`handle_terminal_wipe`)

仅针对该识别终端载体的实际源专属接收/拒收/退回/部分处理工时，具有独立原合同/向量D及事件阶段ID。c_terminal_handling先将真实资源归原资产，再乘一次全历史寿命份额，排除该载体唯一完整U处理及精确已另列运输/本地阶段。这不是在用资产的维护。

- 选定流: 完整可重复使用棉清洁布的寿命终结废物的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_terminal_handle_wipe_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整独立零售结账柜台的寿命终结废物的接收及未完成尝试处理服务 (`handle_terminal_counter`)

仅针对该识别终端载体的实际源专属接收/拒收/退回/部分处理工时，具有独立原合同/向量D及事件阶段ID。c_terminal_handling先将真实资源归原资产，再乘一次全历史寿命份额，排除该载体唯一完整U处理及精确已另列运输/本地阶段。这不是在用资产的维护。

- 选定流: 完整独立零售结账柜台的寿命终结废物的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_terminal_handle_counter_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 零售房间固定室内装修被接受的混合拆除载体的接收及未完成尝试处理服务 (`handle_terminal_finishes`)

仅针对该识别终端载体的实际源专属接收/拒收/退回/部分处理工时，具有独立原合同/向量D及事件阶段ID。c_terminal_handling先将真实资源归原资产，再乘一次全历史寿命份额，排除该载体唯一完整U处理及精确已另列运输/本地阶段。这不是在用资产的维护。

- 选定流: 零售房间固定室内装修被接受的混合拆除载体的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_terminal_handle_finishes_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整热敏收据打印机的寿命终结废物的接收及未完成尝试处理服务 (`handle_terminal_printer`)

仅针对该识别终端载体的实际源专属接收/拒收/退回/部分处理工时，具有独立原合同/向量D及事件阶段ID。c_terminal_handling先将真实资源归原资产，再乘一次全历史寿命份额，排除该载体唯一完整U处理及精确已另列运输/本地阶段。这不是在用资产的维护。

- 选定流: 完整热敏收据打印机的寿命终结废物的接收及未完成尝试处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_terminal_handle_printer_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

#### 输出

##### 产品流

###### 一罐原封原装橄榄油浸沙丁鱼罐头的实体专门店零售服务 (`service_out`)

服务而非商品制造：按a_service最终有效验收一个唯一原封原罐。

- 选定流: 一罐原封原装橄榄油浸沙丁鱼罐头的实体专门店零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: 固定值（`fixed_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 方法公式（`method_formula`）
- 采集协议: `cp_goods`
- 来源: `ghg-product-2011`

###### 实际交给供应商的原封原装橄榄油浸沙丁鱼罐头 (`supplier_handover`)

仅为物理总供应商交接辅助流，每个原件/事件对计一次；不作负制造或替代商品抵扣。保留原责任延续及实际退回。 物理保管量与W/I责任独立，a_custody禁止副产品/替代/负背景抵扣。

- 选定流: 实际交给供应商的原封原装橄榄油浸沙丁鱼罐头
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_supplier_events_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_goods`
- 来源: `ghg-product-2011`

###### 顾客留存但无有效验收的原封原装橄榄油浸沙丁鱼罐头 (`external_unaccepted`)

实际当前外部无效验收留存辅助流；须明确接收者/状态和F/T/O背景责任，不是服务或自动门店废物。 物理保管量与W/I责任独立，a_custody禁止副产品/替代/负背景抵扣。

- 选定流: 顾客留存但无有效验收的原封原装橄榄油浸沙丁鱼罐头
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_external_invalid_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_goods`
- 来源: `ghg-product-2011`

##### 废物流

###### 含密封内容物及原包装的废弃完整沙丁鱼罐头 (`intact_tin_waste`)

与精确匹配状态对应、被接受并实际完整处理的未开封罐/内容物/原纸包载体；用独立实测U_intact_h，D_intact_h另作外运QA。 U需求仅含c_waste唯一证明已完成的原处理前份额，不按全部接收R权重分配已完成需求。

- 选定流: 含密封内容物及原包装的废弃完整沙丁鱼罐头
- 流属性/单位: 质量 / kg
- 数量规则: U_intact_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`

###### 含实际留存鱼油残余的破损沙丁鱼罐 (`damaged_tin_waste`)

实测破损罐及残余载体质量，排除另行捕集泄漏物；须由接收方签署接受实际组成/状态。 实际数量按c_waste为唯一完整处理同状态接收方处理前净量U；直接外运D另作原始保管QA，不是处理量。 U需求仅含c_waste唯一证明已完成的原处理前份额，不按全部接收R权重分配已完成需求。

- 选定流: 含实际留存鱼油残余的破损沙丁鱼罐
- 流属性/单位: 质量 / kg
- 数量规则: U_damaged_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`

###### 捕集的沙丁鱼与橄榄油泄漏物 (`captured_spill`)

实际单独收集的鱼/油混合物；排除已在废液、擦布或破罐中的部分；不从库存缺口推算泄漏。 实际数量按c_waste为唯一完整处理同状态接收方处理前净量U；直接外运D另作原始保管QA，不是处理量。 U需求仅含c_waste唯一证明已完成的原处理前份额，不按全部接收R权重分配已完成需求。

- 选定流: 捕集的沙丁鱼与橄榄油泄漏物
- 流属性/单位: 质量 / kg
- 数量规则: U_spill_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`

###### 完整水基零售清洁废液 (`cleaning_effluent`)

接收方处理前的完整清洁液载体，按c_waste使用唯一完整处理U_effluent_h。门店出口直接V*rho为c_clean的独立D_effluent_h，不扣供水平衡或库存。 U需求仅含c_waste唯一证明已完成的原处理前份额，不按全部接收R权重分配已完成需求。

- 选定流: 完整水基零售清洁废液
- 流属性/单位: 质量 / kg
- 数量规则: U_effluent_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_clean`
- 来源: `ghg-product-2011`

###### 废弃完整瓦楞运输纸箱 (`carton_waste`)

接收方处理前的完整废弃纸箱载体，使用唯一完整处理U_carton_h；另行保留实际外运D_carton_h及此前购置责任。 U需求仅含c_waste唯一证明已完成的原处理前份额，不按全部接收R权重分配已完成需求。

- 选定流: 废弃完整瓦楞运输纸箱
- 流属性/单位: 质量 / kg
- 数量规则: U_carton_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`

###### 废弃热敏收据纸 (`paper_waste`)

接收方处理前的热敏纸载体，使用唯一完整处理U_paper_h；实际外运D_paper_h及已印/未用原源状态独立保留。纸芯/外包装不属于此流。 U需求仅含c_waste唯一证明已完成的原处理前份额，不按全部接收R权重分配已完成需求。

- 选定流: 废弃热敏收据纸
- 流属性/单位: 质量 / kg
- 数量规则: U_paper_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`

###### 服务房间结构壳体被接受的混合拆除载体 (`terminal_shell`)

来自该房间结构壳体、实际独立识别的混合拆除载体，组成/状态已实测明确，接收方签署接受完整混合物。U_terminal_shell_h为独立称量、唯一实际完整处理的原同状态处理前净接收量，按原壳体寿命份额归属。不是交付一座完整房间/建筑。已分离拆下组件须有其自己的实际载体计量和原子卡；直接已净混合载体称重不再次扣这些部件。无可追溯范围/接受证据时不完整。

- 选定流: 服务房间结构壳体被接受的混合拆除载体
- 流属性/单位: 质量 / kg
- 数量规则: U_terminal_shell_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整独立零售陈列货架的寿命终结废物 (`terminal_shelf`)

接收方处理前门槛、唯一实际完整处理的同状态完整资产净载体kg，按c_asset_events作寿命归属。直接净称重与组件重建互斥。此前全部实际总外运/退回尝试保留为原始QA及实际处理/运输资源。

- 选定流: 完整独立零售陈列货架的寿命终结废物
- 流属性/单位: 质量 / kg
- 数量规则: U_terminal_shelf_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整零售电灯具的寿命终结废物 (`terminal_luminaire`)

接收方处理前门槛、唯一实际完整处理的同状态完整资产净载体kg，按c_asset_events作寿命归属。直接净称重与组件重建互斥。此前全部实际总外运/退回尝试保留为原始QA及实际处理/运输资源。

- 选定流: 完整零售电灯具的寿命终结废物
- 流属性/单位: 质量 / kg
- 数量规则: U_terminal_luminaire_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整电通风扇的寿命终结废物 (`terminal_fan`)

接收方处理前门槛、唯一实际完整处理的同状态完整资产净载体kg，按c_asset_events作寿命归属。直接净称重与组件重建互斥。此前全部实际总外运/退回尝试保留为原始QA及实际处理/运输资源。

- 选定流: 完整电通风扇的寿命终结废物
- 流属性/单位: 质量 / kg
- 数量规则: U_terminal_fan_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整本地收银计算机的寿命终结废物 (`terminal_pos`)

接收方处理前门槛、唯一实际完整处理的同状态完整资产净载体kg，按c_asset_events作寿命归属。直接净称重与组件重建互斥。此前全部实际总外运/退回尝试保留为原始QA及实际处理/运输资源。

- 选定流: 完整本地收银计算机的寿命终结废物
- 流属性/单位: 质量 / kg
- 数量规则: U_terminal_pos_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整银行卡支付终端的寿命终结废物 (`terminal_terminal`)

接收方处理前门槛、唯一实际完整处理的同状态完整资产净载体kg，按c_asset_events作寿命归属。直接净称重与组件重建互斥。此前全部实际总外运/退回尝试保留为原始QA及实际处理/运输资源。

- 选定流: 完整银行卡支付终端的寿命终结废物
- 流属性/单位: 质量 / kg
- 数量规则: U_terminal_terminal_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整互联网路由器的寿命终结废物 (`terminal_router`)

接收方处理前门槛、唯一实际完整处理的同状态完整资产净载体kg，按c_asset_events作寿命归属。直接净称重与组件重建互斥。此前全部实际总外运/退回尝试保留为原始QA及实际处理/运输资源。

- 选定流: 完整互联网路由器的寿命终结废物
- 流属性/单位: 质量 / kg
- 数量规则: U_terminal_router_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 含录像机及硬盘的完整本地视频监控套件的寿命终结废物 (`terminal_security`)

接收方处理前门槛、唯一实际完整处理的同状态完整资产净载体kg，按c_asset_events作寿命归属。直接净称重与组件重建互斥。此前全部实际总外运/退回尝试保留为原始QA及实际处理/运输资源。

- 选定流: 含录像机及硬盘的完整本地视频监控套件的寿命终结废物
- 流属性/单位: 质量 / kg
- 数量规则: U_terminal_security_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整可重复使用棉清洁布的寿命终结废物 (`terminal_wipe`)

接收方处理前门槛、唯一实际完整处理的同状态完整资产净载体kg，按c_asset_events作寿命归属。直接净称重与组件重建互斥。此前全部实际总外运/退回尝试保留为原始QA及实际处理/运输资源。

- 选定流: 完整可重复使用棉清洁布的寿命终结废物
- 流属性/单位: 质量 / kg
- 数量规则: U_terminal_wipe_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 废弃原热敏纸卷纸板芯 (`core_waste`)

接收方处理前实际独立识别的同状态完整组件载体，实测组成且签署接受；按c_waste使用唯一完整处理U，另留物理总外运/退回。 U需求仅含c_waste唯一证明已完成的原处理前份额，不按全部接收R权重分配已完成需求。

- 选定流: 废弃原热敏纸卷纸板芯
- 流属性/单位: 质量 / kg
- 数量规则: U_core_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`

###### 废弃原热敏纸卷保护包装 (`wrapper_waste`)

接收方处理前实际独立识别的同状态完整组件载体，实测组成且签署接受；按c_waste使用唯一完整处理U，另留物理总外运/退回。 U需求仅含c_waste唯一证明已完成的原处理前份额，不按全部接收R权重分配已完成需求。

- 选定流: 废弃原热敏纸卷保护包装
- 流属性/单位: 质量 / kg
- 数量规则: U_wrapper_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`

###### 完整独立零售结账柜台的寿命终结废物 (`terminal_counter`)

接收方处理前实际识别的同状态完整对象净载体，匹配精确实际型号/BOM及签署接受；按c_asset_events及原全历史寿命份额使用唯一完整处理U。直接净称重与组件重建互斥；拆下打印机部件/柜台内物品及全部实际总外运/退回/部分尝试另行测量。

- 选定流: 完整独立零售结账柜台的寿命终结废物
- 流属性/单位: 质量 / kg
- 数量规则: U_terminal_counter_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 零售房间固定室内装修被接受的混合拆除载体 (`terminal_finishes`)

仅来自同一已知地板/墙面/顶棚装修组件的实际识别拆除混合物，状态/组成实测且接收方签署接受。这是真实混合载体，不是完整已安装房间。独立实测原处理前U按c_asset_events仅计唯一完整处理；已分离结构壳体/装置/部件及此前外运/退回/部分事件各自独立。直接已净载体称重不再扣拆下部件。

- 选定流: 零售房间固定室内装修被接受的混合拆除载体
- 流属性/单位: 质量 / kg
- 数量规则: U_terminal_finishes_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

###### 完整热敏收据打印机的寿命终结废物 (`terminal_printer`)

接收方处理前实际识别的同状态完整对象净载体，匹配精确实际型号/BOM及签署接受；按c_asset_events及原全历史寿命份额使用唯一完整处理U。直接净称重与组件重建互斥；拆下打印机部件/柜台内物品及全部实际总外运/退回/部分尝试另行测量。

- 选定流: 完整热敏收据打印机的寿命终结废物
- 流属性/单位: 质量 / kg
- 数量规则: U_terminal_printer_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_asset`
- 来源: `ghg-product-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_service | service_out; failed_tin; supplier_handover; external_unaccepted | 观察结果前冻结pool_ID、配置、分店及起止日期，并建立持久original_ID；在事先固定的同配置池内保留营业、闭店、失败及零销售群组。Q为该池最终有效消费者实体交接验收的不同original_ID数量，每个仅计一次；即使没有退回，撤销验收也使其失效，仅调价退款而验收仍有效则不改变Q。不再次减去已撤销ID。退回后重售的同一原罐不产生新原件或两个最终服务。迟发修订须以实际日期替换原分子、Q、来源责任和去向版本，不得把负担转给新的成功期间。Q=0不可归一化，原始资源和责任须保留。 | `ghg-product-2011` |
| a_sources | all inventory rows | 优先直接计量细分。对每一同质原始来源记录，q_h=q_direct_h+q_shared*a_h。设施照明/房间固定来源的a_h=served_area_time_h/sum_all(served_area_time)；收银/路由器/通风扇/安防设备的a_h=reserved_device_seconds_h/sum_all(reserved_device_seconds)。不同驱动量必须先拆为独立实测的运行、闲置及固定来源池，不能相加不同单位的驱动量。分母包含全部实际受益对象、失败预留、闲置/闭店及共享餐饮/参观。互斥电路电量相加；仅从确实包含该子表的母表扣除一次。全体受益对象分母须已知且为正，分配数量须与整个实测来源核对，不得对已知份额重新归一化以掩盖未知部分。cp_ops和c_ops规定相应测量。 经证实仅直接来源q_shared=0时，不计算a_h或任何共享分母，只用真实q_direct_h。有正共享来源时，完整同单位分母须已知、有限且为正。 | `ghg-product-2011` |
| a_goods | failed_tin; supplier_handover; external_unaccepted; intact_tin_waste; damaged_tin_waste; captured_spill | 每一原罐i具有独立实际收货数量、完整包装毛质量和原制造向量W_i，并有一个当前互斥S/F/T/O责任及原池/版本。N_F=sum_i(F_i)；failed_tin=N_F/Q使用实际同质完整原件源向量，不是可食鱼肉kg或标称125g。F_i一次计入确认丢失、永久失败的外部留存、判废及常规牺牲检验原罐。物理碎片不再次取得W_i；可恢复原件保持O，只有明确继续责任方及背景交接时才可转T。S/F/T/O修订须同时替换旧向量和I_i责任。保留b_source_stages定义的完整原零售罐包装，排除另建模二级纸箱；若组件确实归属不同责任方，须取得供应商组件向量并新增独立卡，不得按质量拆环境向量。整商品来源量是实际已归属的源数量，不得使用仅省略分配因子的整票总量。 W_F=sum_i(F_i*W_i)；N_F>0时失败罐每原件供应向量为W_F/N_F，因此(N_F/Q)*(W_F/N_F)=W_F/Q恰一次。已证N_F=0时省略输入和比值并保留缺席证据。独立I_F=sum_i(F_i*I_goods_i)，其中I_goods_i为按c_transport物理源拆分后的原零售罐主包装运输源，仅通过有类型运输活动计一次；S入场不计RETAIL。 | `ghg-product-2011` |
| a_capital | shell; shelf; luminaire; fan; pos; terminal; router; security; wipe; maint_shell; terminal_shell; maint_shelf; terminal_shelf; maint_luminaire; terminal_luminaire; maint_fan; terminal_fan; maint_pos; terminal_pos; maint_terminal; terminal_terminal; maint_router; terminal_router; maint_security; terminal_security; maint_wipe; terminal_wipe; counter; finishes; printer; maint_counter; terminal_counter; maint_finishes; terminal_finishes; maint_printer; terminal_printer; handle_terminal_shell; handle_terminal_shelf; handle_terminal_luminaire; handle_terminal_fan; handle_terminal_pos; handle_terminal_terminal; handle_terminal_router; handle_terminal_security; handle_terminal_wipe; handle_terminal_counter; handle_terminal_finishes; handle_terminal_printer | 各资本行为一个实际完整型号/BOM/来源范围，保留model_ID及独立单位数量n_a；异质型号须在完整前另设卡。制造/安装向量V_a不含电力、耗材、另计维护和最终处理，除非精确签署范围已包含这些阶段。壳体/装修用实际室内服务地板面积×时间，货架用实际逐层可用水平搁板面面积×时间，柜台用实际可用水平工作面面积×时间，均为m2*h且严格按c_area几何/区间方法；灯具/风扇/收银/支付终端/路由器/安防/打印机用实测预留设备时间h；擦布按每一可重复使用擦布实际清洁面积m2。当前f_a_h=e_recorded_a_h/L_expected_a，分子分母同单位；不得按销售或质量分配。持久台账覆盖所有历史受益对象。退役时以f_final_a_h=e_actual_a_h/sum_all_history(e_actual_a_h)替换每条历史分配；每个原池/版本的delta=f_new*V_new-f_old*V_old。寿命修订替换全部旧数量，不重启制造负担。最终核对前累计份额<=1；不明余量保持不完整，不转嫁退役期间。独立资产运输、实际维护保养/修理/替换及完整资产终端净量处理向量均沿相同全历史份额计一次。精确完整生命周期包与分阶段模式互斥。直接完整资产净称重已排除拆下部件；组件重建为另一互斥模式。不得用修理材料kg之和计一个全新资产。 下标a对应一个实际完整物理单元；n_a为该单元独立观察数量1，不得以组数量乘已相加设备暴露。多个单元逐一列出自己的暴露/寿命历史。建筑/固定装置/IT/安防范围互斥；终端擦布kg含实际留存污物/水，直接净称重后不再扣除。 | `ghg-product-2011` |
| a_materials | carton; thermal_paper; water; cleaning_effluent; carton_waste; paper_waste; captured_spill | 保留持久耗材原始source_ID/m0及源物质份额。纸张m0是含涂层、扣除纸芯及独立包装的实测热敏纸净kg。已打印行矩形（含失败空白行）、专属空白/裁切及共享空白/裁切构成完整互斥面积分区；只有行外废料进入空白/裁切。共享行/裁切按全体受益对象实际预留行面积分配。首次领用以G_h=sum(q_direct_h+q_shared*a_h)一次确定原始源kg归属；独立使用前损失按事先预留源面积份额，不按当前成功销量。制造和入场运输按G_h/m0一次归属。已打印在制品跨期携带纸张及实际打印电表来源责任，并替换旧版本，不得在领用时再收费。原纸箱制造/运输由每个完整容器唯一的首次开启事件，或首次开启前丢失/损坏事件归属，二者互斥；用事先冻结的全体受益对象实际预留容器数量，分母须已知且为正。复用纸箱不再购入一次。完整纸箱含封合/印刷/BOM，不是主体纸板kg。物理原始源守恒为累计最终输出加当前互斥的未用/使用中/在制/留置状态；替换状态不新增输出。当前湿载体质量与原始源参考量不同。退供应商的未使用存货保留明确的未归属源责任。水和废液按c_clean处理；捕集油不再取得第二份商品来源。 | `ghg-product-2011`; `retail-jrc-2013` |
| a_transport | loaded_carriage; empty_carriage; idle_carriage | 保留实际原供应方活动A，以及同单位的独立参考向量B/D。有载源活动为实测载荷t×有载km；空驶源为vehiclekm；有动力静止闲置运行为vehicleh。核验供应方排除项/覆盖、车型、实测约束货运单位及所有实际路线（含失败/返程）。每个源段r及票c的有载份额a_loaded_c_r=payload_c_r/sum_all(payload_r)，仅适用于有证据的质量约束有载路线。空驶份额a_empty_c_r=reserved_capacity_c_r*empty_km_r/sum_all(reserved_capacity_r*empty_km_r)，按启程前冻结的实际同一约束kg单位；静止闲置运行份额a_idle_c_r=reserved_capacity_c_r*idle_h_r/sum_all(reserved_capacity_r*idle_h_r)。包括未用及失败预留。体积约束或多式联运须增加匹配且经审查的原子扩展。q_h=sum(A_r*a_mode_c_r*o_c_h)，其中o_c_h是原始源最终责任份额：原商品入场取F，耗材取G/m0，资本先归属资产分子再乘一次寿命份额；操作/废物取实际原受益对象。已分配到票的A_c替代A_r*a_mode_c_r，不能替代为整源A_r；精确归属最终责任方的A_c_h仅跳过已证明完成的层级。只有精确供应方已覆盖相同实际空驶/静止闲置运行时才不另计。覆盖未知或全体受益对象分母为零/未知均不完整。 有动力静止运行按实际匹配车辆/动力系统/供应方类别测量，不推定内燃发动机、通用发动机怠速排放因子或电/燃料零。全部观测运行能源/资源保留在经核实运输供应范围。 | `ghg-product-2011` |
| a_custody | supplier_handover; external_unaccepted | 这两个Product输出仅为实测物理保管辅助流。其正向总交接/当前保管数量与原W/I的S/F/T/O责任独立。不是有价值副产品供应、避免制造、替代或负背景抵扣。退供应商或T输出不再扣减已从RETAIL排除的W/I，也不抵消实际处理/逆向运输。保留明确接收者、状态、original_ID/event_ID及继续源责任账；仅商品责任转移而无移动不产生保管输出。后续实体退回替换保管状态或增加其唯一实际事件，不复制原件。 保管辅助流本身不挂生产或处理供应方，原W/I按a_goods另行继续。 | `ghg-product-2011` |
| a_asset_objects | shell; shelf; counter; finishes; printer; pos; maint_counter; terminal_counter; maint_finishes; terminal_finishes; maint_printer; terminal_printer | 壳体仅指结构房间壳体；装修为实际有界完整地板/墙面/顶棚表面安装，由room_ID、完整实际材料/安装BOM和供应方来源范围识别，排除结构壳体、独立柜台/货架、灯/风扇、收银/打印机/路由器/安防及运行。签署的实际完整装修安装可为一个有界物理源，不得借此藏入独立设备。柜台为实际完整独立结账工作面/主体/安装储物结构，具型号/BOM，不自动属于壳体、货架或收银计算机。POS为实际收银计算机；printer为实际完整热敏打印设备，含实际打印头/进纸/裁切/外壳和型号专属组件，不假定已含在计算机中。所有对象须有原制造商/现场型号BOM及实测安装资产身份。物理集成计算机/打印机须经核实供应商组件/过程细分向量，在同交换/属性/单位/阶段键守恒V_integrated=V_computer+V_printer+V_other_actual，或有明确核实的真实完整组装身份和一个原始源；缺证据时不完整，不得计两个完整购置源或虚构已含打印机。物理独立者本PCR分别记录。若实际同一货架兼作柜台，须证明相同asset_ID/型号/BOM/来源边界，选canonical_asset_row=counter记录该完整物理实例；shelf不再为同ID记录第二套购置/维护保养修理/终端源，并明确已含源定位而非声称无实物。按c_area使用真实水平面并集的一套暴露，不相加两套e/L。包含储存/结账全部受益对象及闲置/闭店预留。一个原来源、一个维护事件源及一个终端载体连同原来源ID和全历史替换纠正保留；异质或未核实组合对象不能仅称包就合并。 | `ghg-product-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_tin; service_out; supplier_handover; external_unaccepted | 商品及保管台账 | original_ID; event_ID; final_valid_original_ID; F_i; supplier_handover; external_invalid; W_i; I_i; W_F; N_F; I_F; opening; received; internal_in; customer_returns; supplier_returns; actual_gross_customer_handover; internal_out; condemnation; confirmed_missing_goods; opening_held; condemned_kg; actual_waste_returns; independently_measured_same_portion_state_change; actual_waste_dispatch; sample_exit_kg; confirmed_missing_held; observed_closing; provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; source_quantity_mode; overlap_evidence_ID; ledger_ID; record_ID; pool_ID; timestamp; calibration_ID; uncertainty; presence_absence_evidence; source_stage_scope; quantity_mode | 在收货/柜台/退货/供应商/实验室门槛逐原件和真实移动扫码。记录实际标签/物种/配方/封口/BOM，独立数量和校准秤完整包装毛kg；不以标称含量、沥干鱼肉或运输平台重量代替。维护最终有效性及原S/F/T/O/W/I历史、独立物理事件、接收者/状态、隔离及去向。关联牺牲常规QA，样品不输出服务。汇总时相同事件的内部进出抵消。 保留精确本地重叠来源/事件/时间/资产/阶段证据及完整实际远端供应范围；按c_provider_overlap。 | Item(s); kg; 日期; 来源向量实际单位; 实际供应方向量单位 | 逐事件/区间并期末核对 | 全池及迟发修订；全部营业/闲置/闭店/失败 | 实际分店及全部共享服务边界 | 每参考流 | 原件/校准/全体分母/责任版本/独立实测库存及余差调查 |
| cp_ops | retail | ac | 电表记录 | interval_ID; interval_start; interval_end; quantity_mode; meter_ID; meter_serial; register_segment_ID; register_open_j; register_close_j; meter_multiplier_j; reset_event_ID; rollover_event_ID; replacement_event_ID; old_register_close; new_register_open; bridge_timestamp; mean_W_j_t; delta_seconds_j_t; logger_calibration; kWh_j; kWh_direct_h; kWh_shared; a_h; served_area_time_h; all_served_area_time; reserved_device_seconds_h; all_reserved_device_seconds; source_ID; parent_meter_ID; submeter_ID; meter_topology; source_subdivision_record; provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; W_i; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; source_quantity_mode; overlap_evidence_ID; ledger_ID; record_ID; pool_ID; timestamp; calibration_ID; uncertainty; presence_absence_evidence; source_stage_scope | 各边界读取累计表数，只有互斥记录仪模式才记录分时平均有功功率。保留表计拓扑、校准、复位、区间长度、全受益对象面积时间/设备秒及来源池拆分，含闲置/闭店/失败。按b_route证明设备缺席；已知IT/安防仍计入。 保留原始开/闭寄存器及全部实际复位/换表/溢出桥接读数；按c_ops。 保留精确本地重叠来源/事件/时间/资产/阶段证据及完整实际远端供应范围；按c_provider_overlap。 | kWh; W; s; m2*h; 比值; 实际供应方向量单位 | 逐事件/区间并期末核对 | 全池及迟发修订；全部营业/闲置/闭店/失败 | 实际分店及全部共享服务边界 | 每参考流 | 原件/校准/全体分母/责任版本/独立实测库存及余差调查 |
| cp_clean | retail | water; cleaning_effluent | 仅用水清洁遍次记录 | V_water_direct_h; V_water_shared; V_effluent_direct_h; V_effluent_shared; rho_water; rho_effluent; cleaned_area_h; all_cleaned_area; cleaning_pass_ID; source_ID; wipe_retention_kg; supply_stock_kg; U_effluent_h; preintake_volume_m3; preintake_density_kg_m3; treatment_complete_proof_ID; D_direct_x_h; D_shared_c_x; dispatch_source_kg_c_x_s; all_dispatch_source_kg_c_x; source_owner_share_s_h; D_effluent_h; R_PRE_c_x; m_PRE_k_c_s_p; preintake_mass_mode; preintake_gross_kg; preintake_tare_kg; preintake_temperature; preintake_calibration_ID; original_intake_event_ID; original_portion_ID; lineage_ID; provider_source_ID; physical_source_ID; consignment_ID; carrier_ID; original_ID; attempt_ID; return_event_ID; actual_waste_returns; receiver_state; treatment_state; full_provider_treatment_scope; proof_original_preintake_portion_ID; completion_timestamp; current_proof_version; unique_completed_origin_registry; owner_s_p_h; original_owner_map_ID; original_pool_ID; version; U_assigned_k_c; U_assigned_k_c_s_p; U_assigned_k_c_s_p_h; attribution_mode; assigned_scope; allocation_receipt_ID; original_cleaning_pass_ID; frozen_carton_owner_map; original_paper_job_owner_map; frozen_container_owner_map; a_clean_h; exact_prior_stage_overlap_evidence_ID; provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; W_i; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; source_quantity_mode; overlap_evidence_ID; ledger_ID; record_ID; pool_ID; timestamp; calibration_ID; uncertainty; presence_absence_evidence; source_stage_scope; quantity_mode | 每次实际清洁独立读取入口及排液表；在记录温度下用经校准已知体积取样重量法测密度，样品必须与实际水/完整废液同状态。代表性完整载体样品保留固体，并一次记录实际移出破坏性样品去向。测量全部受益对象实际清洁面积、湿布留存kg及独立捕集/储存观察，不由余差反推。 保留精确本地重叠来源/事件/时间/资产/阶段证据及完整实际远端供应范围；按c_provider_overlap。 记录独立实际D/R_PRE尝试、各原处理前实测份额的唯一谱系及精确完整处理完成证明。按c_waste，U-origin权重/分母仅含已证完成原份额；其余R份额和真实阶段资源另保留。两个视图仅复用同一原记录一次。 | m3; kg/m3; kg; m2; 温度; 比值; 实际供应方向量单位 | 逐事件/区间并期末核对 | 全池及迟发修订；全部营业/闲置/闭店/失败 | 实际分店及全部共享服务边界 | 每参考流 | 原件/校准/全体分母/责任版本/独立实测库存及余差调查 |
| cp_material | retail | thermal_paper; carton; roll_core; roll_wrapper | 原耗材及首次使用台账 | first_use_direct_kg_h; first_use_shared_kg; exclusive_preuse_loss_kg; attributed_print_area_h; all_print_area; reserved_source_area_h; all_reserved_source_area; unique_first_open_or_preopen_loss_container; reserved_container_count_h; all_reserved_container_count; m0; source_ID; WIP_version; line_rectangles; exclusive_blank_cut; shared_blank_cut; roll_ID; paper_source_ID; core_ID; wrapper_ID; full_roll_BOM; original_roll_gross_kg; m0_s; original_core_net_kg; original_wrapper_net_kg; source_state; source_temperature; source_humidity; V_roll_total_s; V_paper_s; V_core_s; V_wrapper_s; V_other_named_s; original_component_D; mass_mapping_mode; portion_ID; original_portion_gross_kg; original_portion_tare_kg; original_portion_net_kg; A_total_s; A_portion_s; sample_coupon_ID; sample_source_coordinate; sample_tare_kg; sample_gross_kg; sample_net_kg; sample_area_m2; sample_repeat_ID; sample_state; combined_expanded_uncertainty; prespecified_coverage_plan; scale_calibration; area_calibration; current_unused_s; current_inuse_unprinted_s; current_printedWIP_s; current_held_s; current_transit_s; current_customer_s; current_supplier_s; current_other_internal_s; cumulative_unique_final_treated_s; cumulative_unique_sample_consumed_s; cumulative_confirmed_missing_s; original_event_ID; paper_G_owner_pool_version; print_meter_owner_pool_version; actual_unique_unit_u; actual_reserved_original_net_paper_kg_u_h; sum_all_actual_reserved_original_net_paper_kg_u; container_first_open_ID; container_preopen_loss_ID; frozen_container_owner_map; container_current_state; independently_received_container_count; actual_wrapper_contained_roll_IDs; G_s_h; provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; W_i; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; source_quantity_mode; overlap_evidence_ID; ledger_ID; record_ID; pool_ID; timestamp; calibration_ID; uncertainty; presence_absence_evidence; source_stage_scope; quantity_mode | 经校准秤独立称量原卷纸净量和纸芯/包装。测量实际互斥行/空白/裁切几何及事件领用/源份额。记录原纸箱型号/BOM/封合和唯一开启或开启前损失及冻结全受益对象预留；保留未用/已用/在制/顾客/留置/输出状态及独立库存数量/质量。使用具名roll_core/roll_wrapper及其载体/处理卡；实质不同或另行分离组件须有其匹配实际原子扩展。 核对完整原卷BOM及独立实测纸/芯/包装原件；c_roll控制分段/均匀模式和持久源库存。 保留精确本地重叠来源/事件/时间/资产/阶段证据及完整实际远端供应范围；按c_provider_overlap。 | kg; Item(s); m2; 比值; 日期; m2; kg/m2; 样片几何/状态; 计量不确定度; 实际供应方向量单位 | 逐事件/区间并期末核对 | 全池及迟发修订；全部营业/闲置/闭店/失败 | 实际分店及全部共享服务边界 | 每参考流 | 原件/校准/全体分母/责任版本/独立实测库存及余差调查 |
| cp_asset | retail | shell; shelf; luminaire; fan; pos; terminal; router; security; wipe; maint_shell; terminal_shell; maint_shelf; terminal_shelf; maint_luminaire; terminal_luminaire; maint_fan; terminal_fan; maint_pos; terminal_pos; maint_terminal; terminal_terminal; maint_router; terminal_router; maint_security; terminal_security; maint_wipe; terminal_wipe; counter; finishes; printer; maint_counter; terminal_counter; maint_finishes; terminal_finishes; maint_printer; terminal_printer; handle_terminal_shell; handle_terminal_shelf; handle_terminal_luminaire; handle_terminal_fan; handle_terminal_pos; handle_terminal_terminal; handle_terminal_router; handle_terminal_security; handle_terminal_wipe; handle_terminal_counter; handle_terminal_finishes; handle_terminal_printer | 持久资产暴露台账 | n_a; e_recorded_a_h; L_expected_a; e_actual_a_h; all_history_exposure; f_old; V_old; V_new; model_ID; asset_ID; source_ID; original_pool_ID; version; maintenance_event_ID; terminal_net_kg; provider_z_a; provider_D_a; V_a_raw; source_quantity_mode; complete_instance_geometry; complete_instance_BOM; canonical_asset_row; unique_asset_source_scope; actual_maintenance_work_h_e; unique_fullytreated_pretreatment_net_kg_c; f_asset_e_h; f_asset_c_h; actual_assigned_final_beneficiary_quantity; provider_D; job_resource_vector; repair_parts_scope; terminal_attempt_ID; original_owner; attribution_level; terminal_gross_dispatch_kg; terminal_return_kg; terminal_observed_closing_kg; terminal_removed_component_kg; work_h_e; z_e; provider_D_e; C_e; C_e_assigned_asset; z_t; provider_D_t; U_asset_t; terminal_source_ID; removed_component_source_ID; provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; W_i; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; overlap_evidence_ID; room_ID; manufacturer_BOM; installation_BOM; source_scope; surface_ID; actual_polygon_coordinates; measured_length_m; measured_width_m; permanent_void_area_m2; unserved_room_area_m2; permanent_blocked_area_m2; usable_tier_ID; tier_surface_geometry; approved_usable_top_evidence; geometry_calibration; A_floor_a; A_shelf_a; A_counter_a; A_union_a; A_basis_a; interval_ID; interval_start; interval_end; delta_h_v; measured_reserved_area_a_h_v; reservation_cell_ID; beneficiary_pool_ID; reservation_role; original_reservation_map_version; expected_available_same_basis_area_a_v; expected_available_delta_h_v; expected_service_h_a; measured_reserved_device_seconds_a_h_v; all_actual_history_exposure; actual_geometry_correction_ID; integrated_component_vector_evidence; V_integrated; V_computer; V_printer; V_other_actual; actual_complete_assembly_identity; surface_elevation_m; elevation_ID; H_e; processing_seconds_e_a; sum_all_actual_processing_seconds_e; H_e_a; C_e_a; H_e_a_h; C_e_a_h; f_asset_a_h; carrier_ID; terminal_service_source_ID; original_history_version; actual_handling_scope; completed_treatment_source_ID; maintenance_source_ID; freight_source_ID; exact_local_overlap_ID; ledger_ID; record_ID; pool_ID; timestamp; calibration_ID; uncertainty; presence_absence_evidence; source_stage_scope; quantity_mode | 盘点实际完整型号/BOM及签署阶段范围、购置n、每受益对象/期间实测预留暴露、同单位预期寿命证据、全部维护保养/修理/替换及实际终端净称重。面积几何和计时、设备预留计数及各布清洁面积独立QA。若独列，完整房间结构排除货架/灯/风扇/收银/网络/安防；完整供应包已含组件按精确来源ID从外部模块剔除。维护全部历史分配版本及最终替换差额。 保留精确本地重叠来源/事件/时间/资产/阶段证据及完整实际远端供应范围；按c_provider_overlap。 按c_area实测室内地板多边形、每层可用搁板面、柜台工作面、唯一表面ID和完整预留区间；按a_asset_objects核对互斥壳体/装修/柜台/计算机/打印机BOM。 按c_terminal_handling把终端尝试处理来源与在用资产维护来源分开。 | Item(s); m2*h 房间结构/货架; h 设备; m2 擦布; kg 终端; 来源向量实际单位; 实际供应方向量单位; m; m2; m2*h; 设备h; 几何/时间校准 | 逐事件/区间并期末核对 | 全池及迟发修订；全部营业/闲置/闭店/失败 | 实际分店及全部共享服务边界 | 每参考流 | 原件/校准/全体分母/责任版本/独立实测库存及余差调查 |
| cp_support | retail | internet; payment; admin; lab | 合同及原始活动日志 | source_connection_h; endpoint_seconds_h; all_endpoint_seconds; unique_attempt_count; line_processing_seconds_h; all_line_processing_seconds; actual_contract_work_h; job_processing_seconds_h; all_job_processing_seconds; routine_original_examination_ID; original_ID; actual_method_ID; provider_D; provider_vector; original_pool_ID; version; H_net_direct_h; N_auth_direct_h; H_admin_direct_h; provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; W_i; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; source_quantity_mode; overlap_evidence_ID; ledger_ID; record_ID; pool_ID; timestamp; calibration_ID; uncertainty; presence_absence_evidence; source_stage_scope; quantity_mode | 读取精确连接区间、供应方参考D/向量阶段范围、端点预留、授权尝试及实测行处理秒、实际记账工时/任务秒。保留全部失败/未用预留及所有受益对象。常规送检罐记录original_ID、实际实验室方法/资源/样品去向、完整合同包含证据及所需互斥运输/处理原子扩展；门店外观封口/批次检验保留在门店用电/操作记录。不假定研究或符合标准。 保留精确本地重叠来源/事件/时间/资产/阶段证据及完整实际远端供应范围；按c_provider_overlap。 | h; s; Item(s); 来源向量实际单位; 比值; 实际供应方向量单位 | 逐事件/区间并期末核对 | 全池及迟发修订；全部营业/闲置/闭店/失败 | 实际分店及全部共享服务边界 | 每参考流 | 原件/校准/全体分母/责任版本/独立实测库存及余差调查 |
| cp_transport | retail | loaded_carriage; empty_carriage; idle_carriage | 实际公路票据路段日志 | A_loaded_r; A_empty_r; A_idle_r; A_c; A_c_h; a_loaded_c_r; a_empty_c_r; a_idle_c_r; o_c_h; payload_c_r; all_payload_r; reserved_capacity_c_r; all_reserved_capacity_r; loaded_km_r; empty_km_r; idle_h_r; B; D; attribution_level; source_ID; consignment_ID; original_pool_ID; version; measured_original_event_payload_kg_c_e; sum_all_event_payload_kg_c; reserved_capacity_kg_c_e; sum_all_event_reserved_capacity_kg_c; actual_idle_h_c_e; sum_all_event_idle_capacity_time_c; t_mode_c_e; owner_e_h; measured_source_work_seconds_e_h; sum_all_source_work_seconds_e; a_event_e_h; event_ID; owner_map_version; original_allocation_receipt_ID; A_c_e; A_c_e_h; F_i; G_s_h; m0_s; asset_source_numerator_ID; material_source_branch; owner_u_h; owner_carton_u_h; reserved_container_count_u_h; all_reserved_container_count_u; physical_source_ID; source_payload_kg_r; sum_all_source_payload_kg_r; measured_total_payload_kg_r; source_consignment_payload_kg_c; source_event_payload_kg_c_e; source_reserved_capacity_kg_r; source_event_reserved_capacity_kg_c_e; I_goods_i; original_case_inclusive_activity; actual_assigned_container_source_activity; physical_source_allocation_receipt_ID; provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; W_i; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; source_quantity_mode; overlap_evidence_ID; ledger_ID; record_ID; pool_ID; timestamp; calibration_ID; uncertainty; presence_absence_evidence; source_stage_scope; quantity_mode | 记录精确车辆/供应方/行程/路段及票据原件、独立称重载荷、GPS/里程距离、有动力静止闲置运行计时、约束容量证据及启程前实际预留容量。读取原供应方活动单位、B/D及attribution_level、最终责任/来源/池/版本。增加或排除前匹配空驶/静止闲置运行覆盖，保留失败/返程。资产运输保留在资产分子。 保留精确本地重叠来源/事件/时间/资产/阶段证据及完整实际远端供应范围；按c_provider_overlap。 | t; 预留容量kg; km; h; t*km; vehiclekm; vehicleh; 来源向量实际单位; 比值; 实际供应方向量单位 | 逐事件/区间并期末核对 | 全池及迟发修订；全部营业/闲置/闭店/失败 | 实际分店及全部共享服务边界 | 每参考流 | 原件/校准/全体分母/责任版本/独立实测库存及余差调查 |
| cp_waste | retail | intact_tin_waste; damaged_tin_waste; captured_spill; carton_waste; paper_waste; handle_intact; handle_damaged; handle_spill; handle_effluent; handle_carton; handle_paper; core_waste; wrapper_waste; handle_core; handle_wrapper | 完整载体外运及处理回执 | opening; received; internal_in; customer_returns; supplier_returns; actual_gross_customer_handover; supplier_handover; internal_out; condemnation; confirmed_missing_goods; opening_held; condemned_kg; actual_waste_returns; independently_measured_same_portion_state_change; actual_waste_dispatch; sample_exit_kg; confirmed_missing_held; observed_closing; original_ID; event_ID; D_direct_x_h; D_shared_c_x; dispatch_source_kg_c_x_s; all_dispatch_source_kg_c_x; source_owner_share_s_h; D_effluent_h; R_PRE_c_x; m_PRE_k_c_s_p; preintake_mass_mode; preintake_gross_kg; preintake_tare_kg; preintake_volume_m3; preintake_density_kg_m3; preintake_temperature; preintake_calibration_ID; original_intake_event_ID; original_portion_ID; lineage_ID; provider_source_ID; physical_source_ID; consignment_ID; carrier_ID; attempt_ID; return_event_ID; receiver_state; treatment_state; full_provider_treatment_scope; treatment_complete_proof_ID; proof_original_preintake_portion_ID; completion_timestamp; current_proof_version; unique_completed_origin_registry; owner_s_p_h; original_owner_map_ID; original_pool_ID; version; U_assigned_k_c; U_assigned_k_c_s_p; U_assigned_k_c_s_p_h; attribution_mode; assigned_scope; allocation_receipt_ID; original_cleaning_pass_ID; frozen_carton_owner_map; original_paper_job_owner_map; frozen_container_owner_map; a_clean_h; exact_prior_stage_overlap_evidence_ID; actual_attempt_work_h_direct_x_h; actual_attempt_work_h_shared_c_x; attempt_source_work_seconds_c_x_h; all_attempt_source_work_seconds_c_x; provider_D; provider_vector; original_owner; source_ID; attribution_level; provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; W_i; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; source_quantity_mode; overlap_evidence_ID; ledger_ID; record_ID; pool_ID; timestamp; calibration_ID; uncertainty; presence_absence_evidence; source_stage_scope; quantity_mode | 每次外运用校准秤毛重减皮重直接取得完整载体实际净kg，另作处理前接收称重及实际完整同状态处理证明。记录全部拒收/退回/部分处理状态和移动；接收不等于处理。独立期初/末留置称重、无事件相同留存份额端点状态变化、样品移出及确认丢失用于QA；不由闭合反推状态变化。完整原罐/破罐/泄漏/纸/纸箱与废液/擦布/实验室份额互斥。须取得接收方签署实际状态组成接受及完整供应边界。 保留精确本地重叠来源/事件/时间/资产/阶段证据及完整实际远端供应范围；按c_provider_overlap。 记录独立实际D/R_PRE尝试、各原处理前实测份额的唯一谱系及精确完整处理完成证明。按c_waste，U-origin权重/分母仅含已证完成原份额；其余R份额和真实阶段资源另保留。两个视图仅复用同一原记录一次。 | kg; Item(s) 商品QA; 日期; 比值; 来源向量实际单位; 实际供应方向量单位; m3; kg/m3; 原处理前接收kg; 证明时间戳 | 逐事件/区间并期末核对 | 全池及迟发修订；全部营业/闲置/闭店/失败 | 实际分店及全部共享服务边界 | 每参考流 | 原件/校准/全体分母/责任版本/独立实测库存及余差调查 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_goods | service_out; failed_tin; supplier_handover; external_unaccepted | Q=count_distinct(final_valid_original_ID); N_F=sum(F_i); N_supplier_events_h=count_unique(实际供应商交接的original_ID,event_ID); N_external_invalid_h=count_distinct(当前外部无有效验收original_ID)。状态编辑与实际移动分开。独立观察原收货数量和原始源W_i。 | original_ID; event_ID; final_valid_original_ID; F_i; supplier_handover; external_invalid; W_i; I_i; W_F; N_F; I_F | Q; N_F; N_supplier_events_h; N_external_invalid_h | `ghg-product-2011` |
| c_stock | all inventory rows | 仅商品预计期末数量=opening+received+internal_in+customer_returns+supplier_returns-actual_gross_customer_handover-supplier_handover-internal_out-condemnation-confirmed_missing_goods。客户总交接包括已验收及未验收的物理移动，每个(original_ID,event_ID)计一次；状态编辑不产生移动。留置废物预计期末kg=opening_held+condemned_kg+actual_waste_returns+independently_measured_same_portion_state_change-actual_waste_dispatch-sample_exit_kg-confirmed_missing_held。判废移出商品一次并以实测kg加入留置一次；以后外运仅移出留置。signed_residual=observed_closing-predicted_closing，正值为观察过剩，负值为短缺；不能加回余差强制闭合。源基线纠正同时替换W/I/责任/历史，不作处置。牺牲整罐转F并一次移交实验室/留置去向，罐内样品不再次移出商品。 | opening; received; internal_in; customer_returns; supplier_returns; actual_gross_customer_handover; supplier_handover; internal_out; condemnation; confirmed_missing_goods; opening_held; condemned_kg; actual_waste_returns; independently_measured_same_portion_state_change; actual_waste_dispatch; sample_exit_kg; confirmed_missing_held; observed_closing; original_ID; event_ID | 独立数量/kg平衡及signed_residual | `ghg-product-2011` |
| c_ops | ac | 每个唯一表计/电路区间使用互斥累计寄存器模式或经校准平均有功功率记录仪模式。寄存器模式：每个无中断读数段j，kWh_j=(register_close_j-register_open_j)*meter_multiplier_j。复位、溢出或换表时，按实际独立留存的旧表终值/新表初值和事件时间拆段；仅相加同一物理区间的实测段，不能加无关电表或猜未观测溢出。缺桥接读数则不完整。记录仪模式：kWh_j=sum(mean_W_j_t*delta_seconds_j_t)/3600000，不再乘时间积分。保留interval_ID/起止/模式/meter_ID/序列号/拓扑和校准；同一电量不同时用两模式。先实测细分来源，再由原始区间kWh_j按a_sources得到实际kWh_direct_h和kWh_shared，E_h_MJ=3.6*sum(kWh_direct_h+kWh_shared*a_h)。母/子表扣除要求相同区间边界且确实包含，每个实测组件仅扣一次。仅直接不算共享比值；正共享分母有限、已知、完整且为正。包含营业/闲置/闭店/失败期间。 | interval_ID; interval_start; interval_end; quantity_mode; meter_ID; meter_serial; register_segment_ID; register_open_j; register_close_j; meter_multiplier_j; reset_event_ID; rollover_event_ID; replacement_event_ID; old_register_close; new_register_open; bridge_timestamp; mean_W_j_t; delta_seconds_j_t; logger_calibration; kWh_j; kWh_direct_h; kWh_shared; a_h; served_area_time_h; all_served_area_time; reserved_device_seconds_h; all_reserved_device_seconds; source_ID; parent_meter_ID; submeter_ID; meter_topology; source_subdivision_record | E_h_MJ | `ghg-product-2011` |
| c_clean | water; cleaning_effluent | 对每个实际清洁遍次先直接细分入口水及完整废液，否则按实测m2的a_clean_h=cleaned_area_h/sum_all(cleaned_area)分配，包含全部服务受益对象。W_h_kg=sum((V_water_direct_h+V_water_shared*a_clean_h)*rho_water); D_effluent_h=sum((V_effluent_direct_h+V_effluent_shared*a_clean_h)*rho_effluent)。实际入口表不含内部回用，不再扣除。直接废液V*rho包含实际溶解/悬浮物，不扣蒸发/库存/泄漏。独立供水/捕集/储存平衡仅作QA，不推断室外排放。原泄漏物源责任与载体份额分开。湿可重复使用擦布的留存独立称量，不得同时计入外排废液/泄漏kg。 证实仅直接的供水或废液使用真实直接量，不计算a_clean_h。正共享遍次数量须有有限已知且为正的all_cleaned_area。完整废液外排D_effluent_h与实际处理前接收U_effluent_h及c_waste完整/部分处理证据独立，不二次扣减直接V*rho数量。 | V_water_direct_h; V_water_shared; V_effluent_direct_h; V_effluent_shared; rho_water; rho_effluent; cleaned_area_h; all_cleaned_area; cleaning_pass_ID; source_ID; wipe_retention_kg; supply_stock_kg; U_effluent_h; preintake_volume_m3; preintake_density_kg_m3; treatment_complete_proof_ID | W_h_kg; D_effluent_h | `ghg-product-2011` |
| c_material | thermal_paper; carton | G_paper_h=sum(first_use_direct_kg_h+first_use_shared_kg*a_paper_h+exclusive_preuse_loss_kg*a_reserved_paper_h)。a_paper_h=attributed_print_area_h/all_print_area；a_reserved_paper_h=reserved_source_area_h/all_reserved_source_area。实际纸源kg按c_roll互斥的实测分段称重或经实验资格核验的同原卷均匀模式取得；面积份额不得靠标称定量或未验证均匀假设映射m0；含涂层。N_carton_h=sum(unique_first_open_or_preopen_loss_container*a_carton_h)；a_carton_h=reserved_container_count_h/all_reserved_container_count。按a_materials一次计算，保留持久来源及在制品版本。 | first_use_direct_kg_h; first_use_shared_kg; exclusive_preuse_loss_kg; attributed_print_area_h; all_print_area; reserved_source_area_h; all_reserved_source_area; unique_first_open_or_preopen_loss_container; reserved_container_count_h; all_reserved_container_count; m0; source_ID; WIP_version; line_rectangles; exclusive_blank_cut; shared_blank_cut | G_paper_h; N_carton_h | `ghg-product-2011` |
| c_asset | shell; shelf; luminaire; fan; pos; terminal; router; security; wipe; counter; finishes; printer | 对每一行x：N_x_h=sum_a(n_a*f_a_h)。按a_capital固定暴露单位及完整源向量；资产关联运输/维护保养修理/终端处理先归资产，再乘同一f一次。最终历史差额在最终除Q前应用于各资产分子及来源阶段版本。不设默认预期寿命。 对每个物理识别实例a，provider_z_a为其精确原始源每供应方参考单位向量，provider_D_a为同一完整实例独立取证的同单位实际范围；壳体含其完整几何/BOM。归一化源模式恢复V_a=provider_z_a*provider_D_a；原始源模式直接保留实测V_a_raw，二者互斥。清单计数贡献n_a*f_a_h使用得到的每一真实完整实例向量V_a，恰得到f_a_h*V_a一次。没有取证原D和完整匹配范围，不得把供应方地板m2或不完整主体材料kg当一个完整房间/货架/设备。不采用组数量或猜测房间面积转换。 | n_a; e_recorded_a_h; L_expected_a; e_actual_a_h; all_history_exposure; f_old; V_old; V_new; model_ID; asset_ID; source_ID; original_pool_ID; version; maintenance_event_ID; terminal_net_kg; provider_z_a; provider_D_a; V_a_raw; source_quantity_mode; complete_instance_geometry; complete_instance_BOM; canonical_asset_row; unique_asset_source_scope | N_shell_h; N_shelf_h; N_luminaire_h; N_fan_h; N_pos_h; N_terminal_h; N_router_h; N_security_h; N_wipe_h; N_counter_h; N_finishes_h; N_printer_h | `ghg-product-2011` |
| c_support | internet; payment; admin; lab | 使用互斥的真实最终责任方直接记录和共享记录。H_net_h=H_net_direct_h+sum(source_connection_h*endpoint_seconds_h/all_endpoint_seconds); N_auth_h=N_auth_direct_h+sum(unique_attempt_count*line_processing_seconds_h/all_line_processing_seconds); H_admin_h=H_admin_direct_h+sum(actual_contract_work_h*job_processing_seconds_h/all_job_processing_seconds)。直接量是真实已归属原始数量，非未分配整源总量。证实仅直接模式没有共享项且不计算比值。每项正共享源须有有限、已知且为正的全体受益对象同单位分母，含空置/失败预留。网络区间唯一且不重叠，购物篮授权尝试唯一。N_lab_h=count(一次归属该原池的实际常规送检原罐检验)，保留固定实际实验室方法、原计量单位、全部资源/向量范围及失败复测。门店按F一次取得牺牲商品W/I；样品运输/分析/残余要么由精确实验室合同证实已含，要么按b_completion添加匹配独立原子模块，不得兼计。另行披露的方法研究须事前目的及实际共享源分配，不得因负担大小改称研究。 | source_connection_h; endpoint_seconds_h; all_endpoint_seconds; unique_attempt_count; line_processing_seconds_h; all_line_processing_seconds; actual_contract_work_h; job_processing_seconds_h; all_job_processing_seconds; routine_original_examination_ID; original_ID; actual_method_ID; provider_D; provider_vector; original_pool_ID; version; H_net_direct_h; N_auth_direct_h; H_admin_direct_h | H_net_h; N_auth_h; H_admin_h; N_lab_h | `ghg-product-2011` |
| c_transport | loaded_carriage; empty_carriage; idle_carriage | A_loaded_h=sum(A_loaded_r*a_loaded_c_r*o_c_h); A_empty_h=sum(A_empty_r*a_empty_c_r*o_c_h); A_idle_h=sum(A_idle_r*a_idle_c_r*o_c_h)。按a_transport选取各模式驱动量和归属层级。供应方向量B/D独立于A；A_c或A_c_h仅替代已分配的源数量。不得重复乘资本寿命份额，不把成功原商品入场I_S计入RETAIL。 固定票到原事件e的层级：d_loaded_c_e=measured_original_event_payload_kg_c_e；t_loaded_c_e=d_loaded_c_e/sum_all_event_payload_kg_c。d_empty_c_e=reserved_capacity_kg_c_e；t_empty_c_e=d_empty_c_e/sum_all_event_reserved_capacity_kg_c。d_idle_c_e=reserved_capacity_kg_c_e*actual_idle_h_c_e；t_idle_c_e=d_idle_c_e/sum_all_event_idle_capacity_time_c。各分母均为该票/来源段所有原事件实际同单位d的完整和。有载/空驶/静止闲置运行事件图分别保留，含全部实际受益对象及未用/失败预留。证实专属原事件取t=1而不算比值。每个正共享事件分母必须实测、完整、有限、正且与分子驱动量同单位。然后o_c_h=sum_e(t_mode_c_e*owner_e_h)，a_transport中原源到票分配应用一次。owner_e_h由原事件账固定：原商品入场按实际original_ID映射当前F_i和原责任池；耗材购置按其原物理源分支：纸张取该paper_source_ID的首次使用/使用前损失G_s_h/m0_s，原卷纸芯和保护包装各取c_roll独立冻结完整容器owner_u_h，原运输纸箱取c_material唯一首次开启/开启前损失owner_carton_u_h=reserved_container_count_u_h/all_reserved_container_count_u。不得将纸当前G/m0套到纸芯/包装或纸箱源；资产运输先入精确资产源分子，再乘其一次全历史f_a_h；普通门店支持、失败/逆向/废物操作取原事件源冻结池图a_event_e_h=measured_source_work_seconds_e_h/sum_all_source_work_seconds_e，含失败/闲置预留，或证实真实专属事件责任。商品事后S/F/T/O变化仅筛原商品制造/入场，不回写已发生支持/逆向事件责任。共享事件须实测完整同单位处理秒分母，不得观察成功后选池。冻结event_ID/source_ID/owner_map_version/original_pool_ID，仅有记录的原测量纠正才替换。A_c_e或A_c_e_h须为对应精确范围实际已分配数量并关联原分配回执；跳层不能代入整A_c或A_r。供应方B/D独立于这些实际活动量。 每个实际行程段保留不同physical_source_ID：含原零售罐/原纸包的商品源、二级运输纸箱、净纸、纸卷芯、保护包装。在同一门槛独立测实际源载荷kg，使sum_all_source_payload_kg_r等于measured_total_payload_kg_r；带符号载荷余差须调查。票c内完整事件/来源质量之和等于该票来源载荷；有载行程份额、票/事件份额及所选责任分支各一次。空驶/静止闲置运行保留自己的完整来源/事件预留容量kg或容量时间图，不沿用有载质量份额。若原I_i或已归属票的活动含二级箱/芯/包装重量，须先保留并按有证据物理源份额拆同一实际运输活动，再用当前F或独立容器责任图。I_F=sum(F_i*I_goods_i)仅使用实际已归属原零售罐主包装源的运输量；纸箱/纸芯/包装只用另行已归属其源的实际活动。不能保留含箱重I_F又计同一箱运。已归属原I_goods_i或精确容器源的活动保留其真实已归属范围，不重复物理源份额。来源分离未知、全载荷/预留分母不核对时不完整，不得猜包装重零、按商品标签拆供应向量或遗漏共享物理源。 | A_loaded_r; A_empty_r; A_idle_r; A_c; A_c_h; a_loaded_c_r; a_empty_c_r; a_idle_c_r; o_c_h; payload_c_r; all_payload_r; reserved_capacity_c_r; all_reserved_capacity_r; loaded_km_r; empty_km_r; idle_h_r; B; D; attribution_level; source_ID; consignment_ID; original_pool_ID; version; measured_original_event_payload_kg_c_e; sum_all_event_payload_kg_c; reserved_capacity_kg_c_e; sum_all_event_reserved_capacity_kg_c; actual_idle_h_c_e; sum_all_event_idle_capacity_time_c; t_mode_c_e; owner_e_h; measured_source_work_seconds_e_h; sum_all_source_work_seconds_e; a_event_e_h; event_ID; owner_map_version; original_allocation_receipt_ID; A_c_e; A_c_e_h; F_i; G_s_h; m0_s; asset_source_numerator_ID; material_source_branch; owner_u_h; owner_carton_u_h; reserved_container_count_u_h; all_reserved_container_count_u; physical_source_ID; source_payload_kg_r; sum_all_source_payload_kg_r; measured_total_payload_kg_r; source_consignment_payload_kg_c; source_event_payload_kg_c_e; source_reserved_capacity_kg_r; source_event_reserved_capacity_kg_c_e; I_goods_i; original_case_inclusive_activity; actual_assigned_container_source_activity; physical_source_allocation_receipt_ID | A_loaded_h; A_empty_h; A_idle_h | `ghg-product-2011` |
| c_waste | intact_tin_waste; damaged_tin_waste; captured_spill; carton_waste; paper_waste; cleaning_effluent; core_waste; wrapper_waste | 每个具名同状态载体x保留三个独立门槛：实际总外运D、独立实测接收方原处理前接收R_PRE，以及有精确完整处理供应范围实际完成证明的唯一原处理前来源kg U。不得由D推R、由D/R推U，或用处理后残渣、完成百分比、库存余差推U。各原物理来源s和份额p保留original_intake_event_ID、original_portion_ID、lineage_ID、供应源provider_source_ID k、consignment_ID c、实际状态及独立实测原处理前质量m_PRE_k_c_s_p。固体用经校准实际毛减皮净kg；液体可在互斥模式用独立实测同状态接收体积×密度，保留原体积/密度/温度。P_U仅包含唯一原份额：完成证明必须指向同一原处理前份额/状态，并证明精确匹配供应方全部处理范围实际完成。仅对p属于P_U时，U_origin_kg_k_c_s_p=m_PRE_k_c_s_p；未完成/拒收/仅接收/未知份额排除于全部U-origin分子和分母，保留在R_PRE/保管/状态及其实际处理资源中，不取得完整处理因子。不推断一个p按百分比部分完成：可物理分离的已完成子份额必须各有自己的原处理前实测份额ID/质量和完整证明，才可纳入。后续状态/证明修订替换原版本，不新增移动或另一份U。拒收/退回后重送的尝试保留实际独立R/退回事件；仅唯一实际完成的合格接收原份额版本计U一次。改变物理状态须匹配原子载体/供应范围，不用此前拒收或已改变状态的R质量替代。各供应源k和票c仅从同一P_U聚合：U_complete_origin_k=sum_c_s_p(U_origin_kg_k_c_s_p)；U_complete_origin_k_c=sum_s_p(U_origin_kg_k_c_s_p)。原冻结owner_s_p_h的依据为：罐/泄漏取原original_ID/池图，纸箱取首次开启图，纸取原纸任务/来源图，废液取原清洁m2遍次图a_clean_h，纸芯/保护包装取c_roll原完整容器首次开启/开启前损失图。仅应用一次：U_owner_kg_k_c_s_p_h=U_origin_kg_k_c_s_p*owner_s_p_h；完整已知责任覆盖须满足sum_all_h(U_owner_kg_k_c_s_p_h)=U_origin_kg_k_c_s_p。未知责任份额不重归一化。优先目标分子U_x_h=sum_k_c_s_p(U_owner_kg_k_c_s_p_h)，最终清单需求U_x_h/Q一次。在互斥未分配源模式下，等价于sum_k[U_complete_origin_k*sum_c[(U_complete_origin_k_c/U_complete_origin_k)*sum_s_p[(U_origin_kg_k_c_s_p/U_complete_origin_k_c)*owner_s_p_h]]]。此表示中的物理源到票、票到原份额每层比值，均仅由相同供应方/载体/状态/来源范围内、唯一证明完整处理的原处理前U-origin kg实测/聚合而来。U比值不含全部接收R kg或外运D kg。每个实际求值的正分母须完整、已知、有限且为正；经证实无U的来源不算比值。每个原范围的归属模式互斥：未分配源用实际U_complete_origin_k及完整集合层级；已归属票模式用实际U_assigned_k_c，仅跳过已证的源到票层，仍保留同一已完成原份额/责任层；已归属原份额模式用实际U_assigned_k_c_s_p，仅应用尚未完成的原责任图；精确最终责任模式直接相加实际U_assigned_k_c_s_p_h，不再乘目标份额。各已归属量须追溯到精确唯一P_U原份额ID、原实测kg、完整供应范围完成证明、归属范围和分配回执，绝不是仅省略因子的未分配整源总量。同一原份额不同时合并整源及其已归属子级表示。外运归属独立：D_x_h=D_direct_x_h+sum_c_s(D_shared_c_x*dispatch_source_kg_c_x_s/all_dispatch_source_kg_c_x*source_owner_share_s_h)，同门槛真实来源分别称量，外运分母完整、正、有限、已知，原责任图一次。经证仅直接D使用实际已归属D_direct_x_h而不算比值。c_clean已归属D_effluent_h直接使用，不重分配。R_PRE_c_x为该实际门槛/尝试所有接收量的独立实测，保留真实拒收/未完成/退回状态；仅作QA/保管，绝不作U分配分母。按c_stock保留原始物理总移动和留置库存，不从直接外运kg二次扣库存。真实接收/拒收/退回/部分阶段资源继续按c_handling固定实测阶段处理秒及原责任方法归属，保留真实供应源/D及精确原阶段/事件范围；不对这些资源总量或已归属目标量再乘U/R、完成份额或第二次目标份额。以后完整供应向量仅在c_provider_overlap有精确相同事件/阶段已含证明时，才排除另已计此前资源，不泛删失败尝试。泄漏/破罐/实验室/废液/擦布份额仍为互斥载体，不重复原商品制造。纸芯/包装同状态物理U kg独立于原计件制造及纸G/m0。 完成状态、原份额身份或责任覆盖未知不构成零影响或完整数据集；解决前保留明确未完成/不确定去向和实际资源记录。 | D_direct_x_h; D_shared_c_x; dispatch_source_kg_c_x_s; all_dispatch_source_kg_c_x; source_owner_share_s_h; D_effluent_h; R_PRE_c_x; m_PRE_k_c_s_p; preintake_mass_mode; preintake_gross_kg; preintake_tare_kg; preintake_volume_m3; preintake_density_kg_m3; preintake_temperature; preintake_calibration_ID; original_intake_event_ID; original_portion_ID; lineage_ID; provider_source_ID; physical_source_ID; consignment_ID; carrier_ID; original_ID; attempt_ID; return_event_ID; actual_waste_returns; receiver_state; treatment_state; full_provider_treatment_scope; treatment_complete_proof_ID; proof_original_preintake_portion_ID; completion_timestamp; current_proof_version; unique_completed_origin_registry; owner_s_p_h; original_owner_map_ID; original_pool_ID; version; U_assigned_k_c; U_assigned_k_c_s_p; U_assigned_k_c_s_p_h; attribution_mode; assigned_scope; allocation_receipt_ID; original_cleaning_pass_ID; frozen_carton_owner_map; original_paper_job_owner_map; frozen_container_owner_map; a_clean_h; exact_prior_stage_overlap_evidence_ID | D_intact_h; D_damaged_h; D_spill_h; D_carton_h; D_paper_h; D_core_h; D_wrapper_h; R_PRE_c_x; U_origin_kg_k_c_s_p; U_complete_origin_k; U_complete_origin_k_c; U_owner_kg_k_c_s_p_h; U_intact_h; U_damaged_h; U_spill_h; U_effluent_h; U_carton_h; U_paper_h; U_core_h; U_wrapper_h | `ghg-product-2011` |
| c_asset_events | maint_shell; terminal_shell; maint_shelf; terminal_shelf; maint_luminaire; terminal_luminaire; maint_fan; terminal_fan; maint_pos; terminal_pos; maint_terminal; terminal_terminal; maint_router; terminal_router; maint_security; terminal_security; maint_wipe; terminal_wipe; maint_counter; terminal_counter; maint_finishes; terminal_finishes; maint_printer; terminal_printer | H_maint_x_h=sum_e(actual_maintenance_work_h_e*f_asset_e_h)。U_terminal_x_h=sum_c(unique_fullytreated_pretreatment_net_kg_c*f_asset_c_h)。每个实际维护保养/修理任务具有签署的精确型号/BOM/操作范围及按实际供应方工时计的原始资源向量，含实际明确修理部件，排除独立运输/完整终端处理/门店电量。D及资源实测，不假定年度包或相加修理材料质量。供应方已归资产的仍按历史受益对象f归属；精确最终受益对象源用真实已归属量，仅跳过已证明的f。终端接收净量与外运、退回/部分尝试及拆除部件独立。总移动/库存仍为QA；失败终端处理实际工时使用c_terminal_handling和具名handle_terminal_x卡的独立H_terminal_handle_x_h，排除维护保养修理及完整U处理。H_maint_x_h仅含在用资产实际养护/保养/洗涤/修理，不含退役载体接收或部分处理。保留a_capital相同全历史替换差额及事件/版本去重。 对在用资产维护保养/洗涤/修理事件e，独立记录原合同实际work_h_e和每参考工时z_e，provider_D_e单位h。仅归一化模式恢复C_e=z_e*provider_D_e；原始C_e模式保留原资源总量。核验provider_D_e等于实际原任务范围；只有work_h_e正且有限才有每实际工时向量C_e/work_h_e，于是(work_h_e*f_asset_e_h)*(C_e/work_h_e)=C_e*f_asset_e_h一次。已归属资产分子必须是真实C_e_assigned_asset，不是省略份额的整源C_e。终端供应方每kg向量z_t以独立称量的原完整处理前kg D_t恢复C_t=z_t*provider_D_t，然后精确资产载体按U_asset_t/D_t一次、历史f一次归属。已证无事件/载体时不计算比值。正分配源要求完整已知有限且为正的原分母。壳体拆除为terminal_shell中接受的实测混合载体，不是完整建筑。壳体维护保养修理/拆除操作及全部移出组件/载体来源ID互斥。 | actual_maintenance_work_h_e; unique_fullytreated_pretreatment_net_kg_c; f_asset_e_h; f_asset_c_h; actual_assigned_final_beneficiary_quantity; provider_D; job_resource_vector; repair_parts_scope; terminal_attempt_ID; asset_ID; model_ID; original_owner; original_pool_ID; version; attribution_level; terminal_gross_dispatch_kg; terminal_return_kg; terminal_observed_closing_kg; terminal_removed_component_kg; work_h_e; z_e; provider_D_e; C_e; C_e_assigned_asset; z_t; provider_D_t; U_asset_t; terminal_source_ID; removed_component_source_ID; canonical_asset_row; unique_asset_source_scope | H_maint_shell_h; U_terminal_shell_h; H_maint_shelf_h; U_terminal_shelf_h; H_maint_luminaire_h; U_terminal_luminaire_h; H_maint_fan_h; U_terminal_fan_h; H_maint_pos_h; U_terminal_pos_h; H_maint_terminal_h; U_terminal_terminal_h; H_maint_router_h; U_terminal_router_h; H_maint_security_h; U_terminal_security_h; H_maint_wipe_h; U_terminal_wipe_h; H_maint_counter_h; U_terminal_counter_h; H_maint_finishes_h; U_terminal_finishes_h; H_maint_printer_h; U_terminal_printer_h | `ghg-product-2011` |
| c_handling | handle_intact; handle_damaged; handle_spill; handle_effluent; handle_carton; handle_paper; handle_core; handle_wrapper | H_handle_x_h=sum(actual_attempt_work_h_direct_x_h)+sum(actual_attempt_work_h_shared_c_x*attempt_source_work_seconds_c_x_h/all_attempt_source_work_seconds_c_x)。h供应源为实际原任务范围，独立保留同单位D/向量及冻结载体/票/尝试/状态和原责任。共享任务按实测来源处理秒分配；保留全部实际受益对象和失败预留，份额和1，不混合异质源单位。仅直接模式使用真实已归属工时，不算比值。正共享工时须有限已知且为正的完整分母。已归属票的保留实际已归属工时；除非已证精确最终责任/池/版本，其他来源/责任阶段仍须一次应用。按事件/阶段ID排除精确已含完整U处理、运输/材料/门店用电，保留其余全部实际失败/部分资源。 | actual_attempt_work_h_direct_x_h; actual_attempt_work_h_shared_c_x; attempt_source_work_seconds_c_x_h; all_attempt_source_work_seconds_c_x; provider_D; provider_vector; original_owner; original_pool_ID; version; source_ID; consignment_ID; attempt_ID; receiver_state; treatment_state; attribution_level | H_handle_intact_h; H_handle_damaged_h; H_handle_spill_h; H_handle_effluent_h; H_handle_carton_h; H_handle_paper_h; H_handle_core_h; H_handle_wrapper_h | `ghg-product-2011` |
| c_roll | thermal_paper; roll_core; roll_wrapper; core_waste; wrapper_waste | 原收货时识别roll_ID/paper_source_ID/core_ID/wrapper_ID及完整实际原BOM。在记录状态/温度/湿度下，经校准分别称量原毛重、含涂层净纸m0_s、纸芯及完整保护包装；标签净重/定量不替代测量。独立取得供应商或实证过程细分向量V_paper_s,V_core_s,V_wrapper_s及实际其他具名组件，使按精确原D恢复归一化向量后，每个同交换/属性/单位/阶段键满足V_roll_total_s=V_paper_s+V_core_s+V_wrapper_s+V_other_named_s。组件不得按质量分环境向量；无法拆分或有未具名组件时不完整。每个原份额仅选一种纸质量映射模式：分段模式在打印/使用前，用校准去皮秤直接称每个唯一原领用/裁切份额，匹配原来源及全部样品/裁切/失败份额；均匀模式测原纸总面积A_total_s及实际净m0_s，仅经同原卷单位面积质量资格验证后才可m_portion_s=m0_s*A_portion_s/A_total_s。均匀验证在预定原卷起止和每个实际任务段边界取独立破坏性全宽/纵向样片，在同一记录状态测原始皮/毛/净质量及面积；这些真实牺牲份额计入首次使用/使用前损失来源及实际去向。样片单位面积质量两两实测差不得超出按事先覆盖方案、独立由秤/面积/状态测量推导的合成扩展计量不确定度；失败/未知则必须改直接分段，不能用标称定量。保留样片矩阵、原始重复测量和原源坐标。实际任务行/空白/裁切面积为a_materials的完整互斥图，含失败行；均匀模式不得由库存闭合推定。不作干物质声明或水损失因子。每个原源份额只保留一个当前状态或一个不可逆最终去向。accounted_source_kg_s=current_unused_s+current_inuse_unprinted_s+current_printedWIP_s+current_held_s+current_transit_s+current_customer_s+current_supplier_s+current_other_internal_s+cumulative_unique_final_treated_s+cumulative_unique_sample_consumed_s+cumulative_confirmed_missing_s。source_residual_s=accounted_source_kg_s-m0_s，正为过剩，负为短缺；须调查，不能强制闭合。这些是冻结原参考源kg，不是改变后的湿载体kg。移动/退回按原件/事件ID替换旧状态，物理总事件另留。已印在制保留原纸G和真实打印表责任/池/版本，领用时不新增制造/打印。G_s_h首次使用/使用前损失责任与物理状态账独立。对完整纸芯/包装u，N_u_h=sum(actual_unique_unit_u*owner_u_h)；owner_u_h=actual_reserved_original_net_paper_kg_u_h/sum_all_actual_reserved_original_net_paper_kg_u，在首次开启/退绕前，或互斥完整开启前损失前冻结。含所有实际受益对象及未用/失败预留，完整分母有限已知且为正；证实唯一实际受益对象取1而不算比值。每个原容器只计一次，独立于纸G/m0和后续损坏。原计数单元保持未用/已用/留置/在途/顾客/供应商/其他内部/最终处理/确认丢失互斥状态，并与独立收货数量核对；同状态载体kg独立。制造/入场及纸芯/包装终端载体/尝试操作沿相同原冻结图计一次。实际无组件须有完整原BOM/收货证据；可重复使用或实质不同组件须在完整前匹配经审查卡。 直接分段模式须在任何打印/使用前的原基线独立确定原参考份额kg。各份额原坐标/状态及校准证据须匹配母m0_s；独立相加实测份额及实测剩余原库存。后续改变的湿重量仅作QA，不重定义冻结源kg。无法在匹配状态确定原参考份额kg时，质量关系不完整；不得推断水变化或把余差强归零。 对同一paper_source_ID记录分别应用c_material实际首次使用/使用前损失方程取得G_s_h；G_paper_h=sum_s(G_s_h)。事件q_direct/q_shared份额已经归属h的按原记录相加，不再从整来源分配第二次。该分源G_s_h是运输owner_e_h使用的耗材源分子，与当前物理去向库存独立。 | roll_ID; paper_source_ID; core_ID; wrapper_ID; full_roll_BOM; original_roll_gross_kg; m0_s; original_core_net_kg; original_wrapper_net_kg; source_state; source_temperature; source_humidity; V_roll_total_s; V_paper_s; V_core_s; V_wrapper_s; V_other_named_s; original_component_D; mass_mapping_mode; portion_ID; original_portion_gross_kg; original_portion_tare_kg; original_portion_net_kg; A_total_s; A_portion_s; sample_coupon_ID; sample_source_coordinate; sample_tare_kg; sample_gross_kg; sample_net_kg; sample_area_m2; sample_repeat_ID; sample_state; combined_expanded_uncertainty; prespecified_coverage_plan; scale_calibration; area_calibration; current_unused_s; current_inuse_unprinted_s; current_printedWIP_s; current_held_s; current_transit_s; current_customer_s; current_supplier_s; current_other_internal_s; cumulative_unique_final_treated_s; cumulative_unique_sample_consumed_s; cumulative_confirmed_missing_s; original_event_ID; paper_G_owner_pool_version; print_meter_owner_pool_version; actual_unique_unit_u; actual_reserved_original_net_paper_kg_u_h; sum_all_actual_reserved_original_net_paper_kg_u; container_first_open_ID; container_preopen_loss_ID; frozen_container_owner_map; container_current_state; independently_received_container_count; actual_wrapper_contained_roll_IDs; G_s_h; first_use_direct_kg_h; first_use_shared_kg; exclusive_preuse_loss_kg; attributed_print_area_h; all_print_area; reserved_source_area_h; all_reserved_source_area | G_paper_h; N_core_h; N_wrapper_h; accounted_source_kg_s; source_residual_s; complete_roll_vector_reconciliation | `ghg-product-2011` |
| c_provider_overlap | all inventory rows | 各精确供应源仅在归一化源模式C_provider_complete=provider_z_complete*provider_D_original；原始源模式保留独立实测C_provider_complete_raw。C_provider_net=C_provider_complete-C_verified_local_overlap，仅适用于交换/属性/单位/来源/事件/时间/资产/阶段键相同，且明确证实该本地量已在前景、并包含在该供应边界。只作一次匹配扣除，不删除供应方全部电力/资本。保留provider_remote_scope及所有必要远端源；最终统一Q前恢复/加入匹配互斥遗漏向量。商品/纸箱按b_source_stages组件向量守恒，不能按标称125g、纸箱kg或财务抵扣扣除。 | provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; W_i; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; source_quantity_mode; overlap_evidence_ID | C_provider_complete; C_provider_net; supplier_component_vector_conservation | `ghg-product-2011` |
| c_area | shell; shelf; counter; finishes; printer; pos; maint_counter; terminal_counter; maint_finishes; terminal_finishes; maint_printer; terminal_printer | 分配前固定面积基准。A_floor_a为完整房间实例实际室内墙内侧之间、经测量的服务地板平面多边形，扣除实测永久结构空洞及另行不服务房间；保留可移动货架/柜台下地板，不重复扣其占地。壳体和装修的暴露均用这一服务地板基准，但制造/安装向量互斥；装修供应方原D可为实际墙/顶棚/地板施工范围，按c_asset独立恢复，不假定等于地板暴露面积。A_shelf_a为每个实际安装层独立实测可用水平承载面之和，排除实际永久孔洞/被占不可用部分；只有实际批准可用服务证据才纳入顶面。不得用正立面、占地、标称目录尺寸或未实测层数乘积替代。A_counter_a为独立实测实际可用水平柜台工作面及实际安装储物承载面之和，各面扣除实测永久孔口/被占部分，不是柜体正立面或占地。柜台储存和结账受益对象均在这套固定完整水平服务面容量上预留格。识别surface_ID及实测多边形/长/宽/几何校准。经证明同一货架柜台实例使用A_union_a=area(实际识别可用水平面的并集)，同一物理surface_ID重复面仅合并一次；规范counter来源在全部e/L/历史中用同一并集基准。每个实测小时区间v，保留实际表面/地板格到全部受益池的完整互斥预留图，含储存/结账、未用/失败及闲置/闭店预留。e_recorded_a_h=sum_v(measured_reserved_area_a_h_v*delta_h_v)。不同角色标签不得复制相同物理格/时间；原预留重叠或不完整须调查/保持不完整，不得销售后均分。预期L_a=sum_v(expected_available_same_basis_area_a_v*expected_available_delta_h_v)，由独立证据支持实际容量/寿命时序；容量恒定特例L_a=A_basis_a*expected_service_h_a。最终E_a=sum_all_history_h(e_actual_a_h)使用相同原几何/单位及全部实际预留；历史几何/预留纠正替换旧记录和f/V差额，不重启制造。打印机/收银计算机用预留设备时间h，即实测秒/3600，不用纸kg/打印产量驱动；预期寿命容量和最终E同为设备时间。结构/搁板/工作面/装修/打印机新增或翻修按实际事件专属源变动，不任意转换面积或计新完整资产。无默认几何或寿命。 表面并集保留实际标高和不同层面：不同高度的相同地板投影仍是不同物理面，仅合并相同实际surface/elevation_ID。L_expected_a=L_a，来自这套固定同基准容量时序。原预期及最终全历史暴露使用相同几何定义，不得从搁板面换为地板/正面。a_capital/c_asset_events的维护包括实际预防性保养、养护及适用擦布洗涤，以及修理。 | room_ID; asset_ID; model_ID; canonical_asset_row; manufacturer_BOM; installation_BOM; source_scope; surface_ID; actual_polygon_coordinates; measured_length_m; measured_width_m; permanent_void_area_m2; unserved_room_area_m2; permanent_blocked_area_m2; usable_tier_ID; tier_surface_geometry; approved_usable_top_evidence; geometry_calibration; A_floor_a; A_shelf_a; A_counter_a; A_union_a; A_basis_a; interval_ID; interval_start; interval_end; delta_h_v; measured_reserved_area_a_h_v; reservation_cell_ID; beneficiary_pool_ID; reservation_role; original_reservation_map_version; expected_available_same_basis_area_a_v; expected_available_delta_h_v; expected_service_h_a; measured_reserved_device_seconds_a_h_v; all_actual_history_exposure; actual_geometry_correction_ID; integrated_component_vector_evidence; V_integrated; V_computer; V_printer; V_other_actual; actual_complete_assembly_identity; surface_elevation_m; elevation_ID; L_expected_a | e_recorded_a_h; L_a; E_a; unique_asset_source_scope | `ghg-product-2011` |
| c_terminal_handling | handle_terminal_shell; handle_terminal_shelf; handle_terminal_luminaire; handle_terminal_fan; handle_terminal_pos; handle_terminal_terminal; handle_terminal_router; handle_terminal_security; handle_terminal_wipe; handle_terminal_counter; handle_terminal_finishes; handle_terminal_printer | 每个原资产a及终端尝试e使用独立实际终端处理服务源。保留实际来源工时H_e及原每供应方工时z_e和单位h的provider_D_e，或互斥实际原始资源向量C_e。仅归一化模式C_e=z_e*provider_D_e。核验实际H_e及provider_D_e覆盖相同观测任务范围；只有H_e有限且为正才有每实际任务工时向量C_e/H_e。共享尝试资源先按各实际原资产实测processing_seconds_e_a/sum_all_actual_processing_seconds_e归属，完整分母已知有限且为正，含全部失败/未用受益对象；证实专属资产直接用实际H_e_a，不算比值。H_terminal_handle_x_h=sum_e(H_e_a*f_asset_a_h)，保留原asset_ID/池/历史/版本。实际已归属资产的H_e_a/C_e_a替代真实已分配来源量；精确最终受益对象模式用实际H_e_a_h/C_e_a_h，仅跳过有证据的寿命层。按a_capital应用一次全历史f及相同历史替换差额。供应方自己的远端能源/建筑/设备仍含；按c_provider_overlap仅扣精确已计本地来源/事件/阶段重叠。唯一完整U处理、运输及在用资产维护均有其独立精确来源阶段，不把这些向量挂到本处理交换。已证零尝试不算比值；原来源数量/范围/分母未知时不完整。 | H_e; z_e; provider_D_e; C_e; source_quantity_mode; processing_seconds_e_a; sum_all_actual_processing_seconds_e; H_e_a; C_e_a; H_e_a_h; C_e_a_h; f_asset_a_h; asset_ID; terminal_attempt_ID; carrier_ID; terminal_service_source_ID; original_pool_ID; original_history_version; actual_handling_scope; completed_treatment_source_ID; maintenance_source_ID; freight_source_ID; exact_local_overlap_ID | H_terminal_handle_shell_h; H_terminal_handle_shelf_h; H_terminal_handle_luminaire_h; H_terminal_handle_fan_h; H_terminal_handle_pos_h; H_terminal_handle_terminal_h; H_terminal_handle_router_h; H_terminal_handle_security_h; H_terminal_handle_wipe_h; H_terminal_handle_counter_h; H_terminal_handle_finishes_h; H_terminal_handle_printer_h | `ghg-product-2011` |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| q_applicability | all inventory rows | 逐批次核对b_scope/b_route，制造商与零售配料声明不得混同；不以网售SoldOut/运输重量证明库存/净质量。 | 原批次标签、供应商完整配方/BOM、分店渠道/设施全期记录 |
| q_quantities | all inventory rows | 严格保留原总量、已归属量及最终归一化量；检查所有公式输入、同单位分母及测量不确定度。未知不为零。 | 校准记录/完整来源及受益对象台账 |
| q_fates | all inventory rows | 样品、丢失、隔离、判废、物理退回、纯财务变化和服务撤销分别保留；同一背景及载体不重计。 | c_stock、c_waste独立平衡及签署处理证明 |
| q_review | all inventory rows | 官方身份/数量/背景/阶段完成条件逐行关闭之前不得声称完整；科学审查待完成，中文仅aligned。 | 行级官方原件及回执、实测数据和独立方法/翻译审查 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_identity | all inventory rows | 所有未绑定行保留候选。使用前须以官方原响应及完整性回执绑定精确状态/对象/方向/类型/属性/单位和匹配背景，核对供应方范围及实际数量证据；搜索结果或科学审查标记不充分。交流电身份本身不确定供电组合、电压、供应方或影响向量。要求Q>0、完整期间适用性证据、完整责任/去向和来源台账、全部条件缺席证据及互斥阶段。任何未知均阻止数据集完整，不得采用零、标称因子、任意回收率或抵扣。本方法记录已完成编写并保持candidate状态；独立方法学及科学审核/批准仍待完成。 | `ghg-product-2011` |
| v_stock | all inventory rows | 通过c_stock分别核对仅商品数量、留置废物物理kg及最终服务Q。判废为商品转留置废物的内部状态变化，不作两次退出。实际废物外运与处理前接收净量为独立实测门槛。只有相同状态的唯一、实际完全处理净载体kg才取得完整匹配处理向量；仅接收、拒收及部分处理保留实际处理/运输/资源和剩余库存。改变状态须在完整前增加原子卡。失败商品如仍由外部持有，须有明确接收者/状态和继续W/I责任，不自动成为门店废物。入口水/废液、耗材、资产及全部分配源分别核对。带符号不明余差与确认丢失不同，不能虚构排放或处理。 | `retail-jrc-2013` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | incremental_retail_service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅已证实同一SKU/完整状态/实体渠道/常温路线的增量RETAIL；符合全部完成条件后使用 |
| excluded_use | 商品生产替代、完整商品系统、鲜活冷链、食品安全/标准符合性证明 |
| required_metadata | pool_ID; version; Q; original_ID; 实际标签/BOM; provider_D; 来源阶段/责任方; 全部受益对象; c_stock; 资产历史 |
| required_quality_disclosure | 候选身份、科学审查、适用性、未结S/F/T/O、余差及全部未完成模块逐项披露 |
| update_trigger | SKU/配方/包装/路线/设施/供应方阶段变化；晚退/验收撤销/寿命或源基线修订替换原版本 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc62224 | official_guidance | UNSD CPC Version3.0,62224,Explanatory note. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62224 | 明确212保存加工子集及其余鲜活组的排除，不证明方法或库存 |
| nuri-manufacturer | handbook | Conservas Pinhais,NURI,Products:SARDINES125gr,Sardines in Olive Oil. https://www.conservaspinhais.com/en/nuri | 制造商未添加香辛料的125g品及3–5条鱼/精炼橄榄油描述；不证明完整配方、物种、实测LCI或门店库存 |
| lata-nuri | handbook | Lata,Nuri Sardines in Olive Oil,product description. https://lata.shop/products/nuri-sardines-in-olive-oil | 零售商声明Sardina pilchardus/橄榄油/盐和125g；当前缺货，仅SKU/配料证据，批次标签须另核 |
| pinhais-shop | handbook | Conservas Pinhais,Museu Vivo,Frequently asked questions/opening hours. https://www.conservaspinhais.com/visitar-pinhais | 官方实体商店存在/营业说明；不证明目标SKU当前在店或无制冷供暖/具体运营方法 |
| ghg-product-2011 | standard | WRI/WBCSD,Product Life Cycle Accounting and Reporting Standard(2011),chapters6–7,9,PDF29–38,64–71. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 服务参考、边界透明及先细分后物理关系分配的通用依据；本PCR方程为明确设计，不声称标准要求这些具体方程或完整符合 |
| retail-jrc-2013 | official_guidance | European Commission JRC,Best Environmental Management Practice in the Retail Trade Sector(2013),EUR25998EN,PDF17–19,149–150,351,361–362. https://susproc.jrc.ec.europa.eu/activities/emas/documents/RetailTradeSector.pdf | 零售能源/照明/废物过程完整性和适用性；不移用零售平均因子、优秀阈值或食物损失率 |
