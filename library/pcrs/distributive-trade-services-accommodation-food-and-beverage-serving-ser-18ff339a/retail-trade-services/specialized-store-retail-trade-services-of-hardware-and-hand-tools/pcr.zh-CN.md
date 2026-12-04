---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-hardware-and-hand-tools
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 专业工具店全新可调水泵钳单把零售

## 1. 范围与适用性

本候选方法覆盖声明钢制钳体/钳口、关节、表面处理及握把结构的全新完整单把可调水泵钳，实体工具专门柜台零售，适用受支持的scope及class_scope规则。品牌/型号、长度、调节档位、钳口形状/额定值、完整钢/合金/涂层/握把/BOM及包装为实际g数据，不设KNIPEX/Cobra8701250/EAN门槛。一完整组装钳为一服务，不是纯钢kg、钳口数或标称质量。排除电绝缘/系绳结构、套装/机床；仅干式人工检查，不工件试用/修理/破坏QA/新增零售包材打印。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-hardware-and-hand-tools |
| classification_refs | CPC3.0 62265; narrower; Specialized store retail trade services, of hardware and hand tools |
| covered_products | 声明钢制钳体/钳口、关节、表面处理及握把结构的全新完整单把可调水泵钳，实体工具专门柜台零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 非钢制或电绝缘/系绳结构、套装/其他手工具/机床；批发/网购/配送；工件试用/维修/破坏QA；新增零售包装打印 |
| representative_product | KNIPEX Cobra87 01 250; EAN4003773022022；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 零售商从供应商接收; 常温干燥货架; 干式人工检查; 有人值守柜台; 顾客自提; 退回残余 |
| market_state | 新完整原单把钳; 经核实同批组装包装; 不等同纯钢或名义质量 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 全新可调单把水泵钳的专业工具店柜台零售 |
| 数量要求 | 一次最终有效原单把钳零售服务 |
| 性能要求 | 范围内准确实际新完整配置及合格验收; 不暗示安全使用或标准批准 |
| 使用寿命或周期 | 原预先声明队列至修正截止及后期历史修订 |
| reference_flow_link | service_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一把全新可调水泵钳的专业工具店柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际 SKU、EAN、地区、修订、批次; 完整原始组装和包装清单; 单把、新品、手动、未经实际工作状态; 实体专业工具店分店及有人值守柜台交易; 接货及修正合格交接口; 原队列、起止、截止、版本; 累计移动及最终有效原件 Q; S/F/T/O 及外部持有接收状态; 干式检查与专用演示历史; 全期间装置、新增包装未发生证明; 原生来源、供应 D 及分配映射; 未绑定身份、数量、背景、资格缺口; configuration_ID; 钢号、调节/关节机构、尺寸、钳口形状、表面处理、握把及完整原包装; configuration_source_ID; configuration_BOM_revision |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | service_out; failed_plier | 物品数量 | Item(s) | 服务数、完整原件数、实物父件存在、碎片 kg、最终废物 kg 不同。无335g或0.35kg计数质量默认换算。 |
| normalization | all inventory rows |  |  | 所有最终清单数量均每参考流，reference_flow，使用有类型原始台账且最终 Q 仅一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售商从供应商接收的实际完整同配置原件 |
| starting_condition_role | 保管起点; 原 F W/I 仍必需 |
| product_classification_scope | CPC3.0 62265 narrower;4292 钳类手工具子集 |
| recursive_input_rule | 服务不是商品制造; failed_plier 为真实产品输入，不是排除的保管附属 |
| upstream_dataset_requirement | 原完整 W 计数原生加独立 I 自身运输原生 D; S 仅另名 GOODS |
| disclosure | 完整明确核心支持完成方法; 实际来源组成供应方数量身份资格门槛明确 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_parameters | all inventory rows | 本类别接纳分别有证据的配置：钢号、调节/关节机构、尺寸、钳口形状、表面处理、握把及完整原包装。品牌、目录型号、品种名、具体尺寸及包装件数为溯源参数，不是排他准入门槛。保留已声明产品类别、零售渠道、养护/操作、设施及围护路线约束。采集前固定configuration_ID=g及实际完整BOM、原来源/分母与验收规格；配置变化须分别具备身份、来源和数量记录。一项参考服务仍为一个最终有效完整原件交接，内部部件、药片、纸张或枕套不增加服务Q。每个具体产品/废物流行绑定一个实际g、实物状态、流身份及属性/单位；不得把多配置混合物绑定到一个案例UUID，也不得沿用案例质量、组成、来源向量、性能或排放系数。新增实际材料、载体或资源路线须先具备自身原子行及固定方法才可完整，未知不作零。按原件及g分别核对库存、失败、退回与S/F/T/O。同质g按实际归属原始分子及独立对账Q_g计算；披露构成的同类混合汇总只在来源归属后合并相容交换身份/属性/单位的原始量，再除以全部最终有效服务数一次，保留各g及构成，不据此认定产品性能等同。Q_g=0不能生成单位结果，其实际归属失败/闲置负担须保留于原责任池及适用混合总量，不能丢弃。分类关系保持narrower；本候选范围修订不代表mapping已接受、独立科学批准或流身份已解决。 | knipex-water-pump-class |
| scope | all inventory rows | 准入全新完整单把可调水泵钳，声明实际钢号、关节、表面处理和握把结构，实际专业工具店有人柜台、顾客现场领取。品牌/型号/长度/档位数依实际g变化，保留供方地区/版本/批次和完整钳口/关节/调节机构/握把/涂层组装及实际存在的按钮/弹簧及每项原包装BOM。不设KNIPEX8701250/EAN或排他店商门槛；排除电绝缘/系绳或非钢制结构、SB促销套装、其他工具/机床，不宣称整个62265。须实际收货/库存/柜台证据，ITS和厂家案例不证明当地交易/批次/包装BOM；保留干式手工检查，不工件试用/修理/破坏QA或新增零售包装/打印。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc-62265; knipex-current; knipex-2022; its-product; its-stores |
| class_scope | all inventory rows | 可复用类别：声明钢制钳体/钳口、关节、表面处理及握把结构的全新完整单把可调水泵钳，实体工具专门柜台零售。品牌/型号、长度、调节档位、钳口形状/额定值、完整钢/合金/涂层/握把/BOM及包装为实际g数据，不设KNIPEX/Cobra8701250/EAN门槛。一完整组装钳为一服务，不是纯钢kg、钳口数或标称质量。排除电绝缘/系绳结构、套装/机床；仅干式人工检查，不工件试用/修理/破坏QA/新增零售包材打印。 采集前按厂家/场址/地区、实际钢号/合金、锻造及硬化路线、实际关节/调节机构及实际存在的按钮/弹簧结构、钳头/钳体表面和握把聚合物/涂层、批次、完整组装及原包装BOM、标称规格与独立实测完整工具/包装质量和尺寸、放行储存与验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62265; knipex-current; knipex-2022; its-product; its-stores; ghg-product |
| route | all inventory rows | 起点为零售商实际从供应商接货，终点为修正后最终合格柜台交接，并跟踪退回及残余。纳入常温干燥货架、人工搬运、数字记录和收据，不添加零售包装或打印。须有全期间证据，证明直接、共享、房东、租用、临时、备用区域及营业、关闭、空闲、维护时段均不存在供热、制冷、外购热、燃烧或制冷剂装置；明确的本地用电信息技术和安防仍纳入。线上订货、配送、批发、实际夹持工件、机械加工、组装、维修、待售商品清洗、润滑及破坏性检查均在此窄路线之外，不等于资源为零。干式调节机构开合及独立常规外观、尺寸、称量检查纳入。活动、装置、边界未知即不完整，证据齐备前不得宣称本路线适用。 | its-stores; knipex-current |
| original_owner | failed_plier; service_out; demo_support | 每 original_ID 只有一个当前 S/F/T/O：S 为最终有效验收原件；F 为真实最终零售损失、废弃或经确认失踪，并注明责任；T 为有证据的延续责任转移，含配对专用演示转移；O 为无论实物何处存放均未解决的原 W/I 责任。开封或顾客退回不自动成为 F/废物。外部持有而未验收的商品须记录接收方、状态、责任人，不能虚构为零售商废物。供应商退回须有签收和延续 W/I 责任人。W_i 是供应商发运时实际完整原件制造：W_i=(1/D_goods_i)*B_goods_i，其中物件计数原生 D_goods_i 独立核实。独立入场 I_i 按实际原生活动乘其匹配 B_i/D_i，不能用计数除 tkm。已核实 W 内含 I 与独立 I 互斥，分界未知即不完整。N_F 为不同原件 F 数，failed_plier 用 N_F/Q 乘 W_F/N_F，其中 W_F=sum_F(W_i)，不得重复加入 W_F。穷尽证实 N_F=0 则省略展开及 W_F/N_F，未知不是0。S 的 W/I 仅属另名可选 GOODS。T/O 延续义务，转售或碎片不得重复背景。 | ghg-product |
| support_scope | all inventory rows | 纳入每张明确的资产卡、用电运行、网络、支付、管理、安防采集和存储、常规检查、地面清洁、员工卫生设施事件、原 F 入场及实际未包含的逆向、废物运输处理。完整实际对象或服务包仅在实际匹配原生 D、完整组成阶段及来源守恒证据下保持整体。这是必需完成方法，不宣称已有真实供应方。顾客出行、使用及个人卫生活动排除并披露；另行预先计划的方法研究仅有真实前瞻用途及来源时间分离证据才可排除。已知组件不能藏在通用扩展条款内。实际新增独立本地设备或不相容废物状态，须有明确双语卡、协议及正常同步，完整性才能成立。当前未绑定身份、未测数量及背景均保留为候选完成门槛。 |  |
| demo_state | demo_support; failed_plier; service_out | 未改变的普通货架展示是库存。通用专用干式动作演示须在首次专用使用前确定原始用途和开始预留，记录配对商品与资产身份，将同一原 W/I 转入生命周期 V 一次，不另购、不复制 F。不实际夹持工件、不演示磨损去料或表面翻修；该路线需另行审查范围。演示对象原生计数1及实测预留物理设备小时 e/L 按 asset_method。原始拆除包装及演示终端载体处理先归入原 V，再乘相同寿命份额，不属当前独立废物。此处排除演示钳后续转售；保持延续责任，不能重新标成新品。仅有原始请求、用途、开封及全使用历史证明无更早通用专用使用时，为具体顾客请求重复干式展示待售原件才可保持临时检查，所有实际检查资源保留。 | knipex-current |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 单把钳柜台零售 | required | 实际存在或签署全期间未发生，未知不完整 | 单把钳柜台零售 | Q |
| assets | 物理零售支持生命周期 | required | 实际存在或签署全期间未发生，未知不完整 | 物理零售支持生命周期 | Q |
| digital | 网络支付管理安防 | required | 实际存在或签署全期间未发生，未知不完整 | 网络支付管理安防 | Q |
| inspection | 常规干式动作检查 | required | 实际存在或签署全期间未发生，未知不完整 | 常规干式动作检查 | Q |
| cleaning | 地面清洁预留 | required | 实际存在或签署全期间未发生，未知不完整 | 地面清洁预留 | Q |
| sanitary | 员工卫生设施事件 | required | 实际存在或签署全期间未发生，未知不完整 | 员工卫生设施事件 | Q |
| waste | 实际残余载体处理 | conditional | 实际存在或签署全期间未发生，未知不完整 | 实际残余载体处理 | Q |
| freight | 未包含道路运输 | conditional | 实际存在或签署全期间未发生，未知不完整 | 未包含道路运输 | Q |

### 过程：单把钳柜台零售 (`retail`)

#### 输入

##### 产品流

###### 零售电表处的交流电 (`electricity_in`)

实测零售用电，含纳入的本地信息技术、安防及干式动作检查；按准确阶段排除已由服务包包含的来源。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6*E_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：

###### 供应商发运时零售失败责任下的完整原始可调单把水泵钳 (`failed_plier`)

每个 F 原件的完整多材料钳及经核实原包装制造；匹配的 W_F/N_F 不能用纯钢背景替代，独立入场 I 另行恢复。

- 选定流：供应商发运时零售失败责任下的完整原始可调单把水泵钳
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：knipex-current; knipex-2022

#### 输出

##### 产品流

###### 一把全新可调水泵钳的专业工具店柜台零售服务 (`service_out`)

经所有验收修订后最终有效的完整原件，每 original_ID 只计一次，不是累计交接次数，也不是商品生产产出。

- 选定流：一把全新可调水泵钳的专业工具店柜台零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_goods`
- 来源：un-cpc-62265; its-product; its-stores

### 过程：物理零售支持生命周期 (`assets`)

#### 输入

##### 产品流

###### 完整已安装零售建筑主体生命周期服务 (`building_support`)

实际完整室内安装面积参考，不含货架、柜台、灯具、设备对象及当前运行。 仅汇总本行 matching_asset_set_r；逐实际对象应用 asset_activity，再分别求标量与向量和。

- 选定流：完整已安装零售建筑主体生命周期服务
- 流属性/单位：面积 / m2
- 数量规则：sum_a_in_matching_row(A_a*f_a_h)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product

###### 完整零售展示货架生命周期服务 (`shelf_support`)

一个有身份的实际货架，含固定层板、表面处理及连接件；暴露基于每层实测可用层板。 仅汇总本行 matching_asset_set_r；逐实际对象应用 asset_activity，再分别求标量与向量和。

- 选定流：完整零售展示货架生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a_in_matching_row(A_a*f_a_h)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product

###### 完整服务柜台生命周期服务 (`counter_support`)

一个实际柜台，含台面、框架和饰面，不含收银电子设备。 仅汇总本行 matching_asset_set_r；逐实际对象应用 asset_activity，再分别求标量与向量和。

- 选定流：完整服务柜台生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a_in_matching_row(A_a*f_a_h)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product

###### 完整零售灯具生命周期服务 (`lighting_support`)

一套实际安装灯具，含驱动器和支架，不含运行用电。 仅汇总本行 matching_asset_set_r；逐实际对象应用 asset_activity，再分别求标量与向量和。

- 选定流：完整零售灯具生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a_in_matching_row(A_a*f_a_h)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product

###### 完整收银终端生命周期服务 (`checkout_support`)

一台实际终端；仅实际物料清单所含的屏幕、集成扫码器及支付键盘纳入，独立设备不得虚构或默认为包含。 仅汇总本行 matching_asset_set_r；逐实际对象应用 asset_activity，再分别求标量与向量和。

- 选定流：完整收银终端生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a_in_matching_row(A_a*f_a_h)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product

###### 完整本地网络路由器生命周期服务 (`cpe_support`)

一台实际路由器/CPE及实际电源，不含远端网络资本及实测连接运行。 仅汇总本行 matching_asset_set_r；逐实际对象应用 asset_activity，再分别求标量与向量和。

- 选定流：完整本地网络路由器生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a_in_matching_row(A_a*f_a_h)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product

###### 完整零售安防摄像机生命周期服务 (`camera_support`)

一台有身份的摄像机，含镜头、支架及实际电源；录像主机及采集、存储运行另列。 仅汇总本行 matching_asset_set_r；逐实际对象应用 asset_activity，再分别求标量与向量和。

- 选定流：完整零售安防摄像机生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a_in_matching_row(A_a*f_a_h)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product

###### 完整本地安防录像主机生命周期服务 (`recorder_support`)

一台实际 NVR，含实际硬盘、外壳及电源，不另加重复的完整硬盘制造行。 仅汇总本行 matching_asset_set_r；逐实际对象应用 asset_activity，再分别求标量与向量和。

- 选定流：完整本地安防录像主机生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a_in_matching_row(A_a*f_a_h)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product

###### 完整本地管理电脑生命周期服务 (`admin_device_support`)

一台配置有证据的完整实际管理电脑；后台服务与本地用电分开。 仅汇总本行 matching_asset_set_r；逐实际对象应用 asset_activity，再分别求标量与向量和。

- 选定流：完整本地管理电脑生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a_in_matching_row(A_a*f_a_h)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product

###### 完整本地称量天平生命周期服务 (`balance_support`)

一台实际校准天平，含一体秤盘、传感器、机体、显示器及实际电池；外部称量容器必须明确纳入物料清单。 仅汇总本行 matching_asset_set_r；逐实际对象应用 asset_activity，再分别求标量与向量和。

- 选定流：完整本地称量天平生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a_in_matching_row(A_a*f_a_h)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product

###### 完整本地尺寸卡尺生命周期服务 (`calliper_support`)

一把实际完整卡尺及实际电池，用于常规尺寸检查；不得由商品尺寸推算制造。 仅汇总本行 matching_asset_set_r；逐实际对象应用 asset_activity，再分别求标量与向量和。

- 选定流：完整本地尺寸卡尺生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a_in_matching_row(A_a*f_a_h)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product

###### 完整本地几何测量卷尺生命周期服务 (`tape_support`)

一把实际完整校准卷尺，用于现场地面、层板、柜台几何及包装测量。 仅汇总本行 matching_asset_set_r；逐实际对象应用 asset_activity，再分别求标量与向量和。

- 选定流：完整本地几何测量卷尺生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a_in_matching_row(A_a*f_a_h)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product

###### 完整专用可调干式动作演示钳生命周期服务 (`demo_support`)

仅前瞻指定的专用干式动作演示，须有配对商品转资产记录并延续原 W/I。普通未改变的货架展示仍属商品；本路线不含演示钳后续转售。 仅汇总本行 matching_asset_set_r；逐实际对象应用 asset_activity，再分别求标量与向量和。

- 选定流：完整专用可调干式动作演示钳生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a_in_matching_row(A_a*f_a_h)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product

### 过程：网络支付管理安防 (`digital`)

#### 输入

##### 产品流

###### 零售互联网连接小时服务 (`network_in`)

唯一实际连接时钟，配完整原生供应方边界；本地 CPE 单独举证或准确包含一次。

- 选定流：零售互联网连接小时服务
- 流属性/单位：时间 / h
- 数量规则：H_net_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_network`
- 来源：

###### 原始支付授权尝试服务 (`payment_in`)

每次实际原始授权尝试，含拒绝、撤销及零执行；实际开立购物篮行的用途映射在资源发生前冻结。 仅真实发出才计数；发出前、零原生的真实资源按 job_method 进入不重叠 job_direct_raw_h_x，不造服务计数。

- 选定流：原始支付授权尝试服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：J_pay_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_jobs_digital`
- 来源：

###### 原始零售管理请求服务 (`admin_in`)

实际有界的原始库存、对账、记录管理请求，含固定服务窗口工作及失败请求，并有完整原始开立工作项映射。 仅真实发出才计数；发出前、零原生的真实资源按 job_method 进入不重叠 job_direct_raw_h_x，不造服务计数。

- 选定流：原始零售管理请求服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：J_admin_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_jobs_digital`
- 来源：

###### 安防图像帧采集服务 (`capture_in`)

每个独立实际 frame_ID 为一帧，不是一录像小时或一比特；原生帧标量及其匹配帧服务分母D均计帧。每个实际资源阶段按capture_method以自身实测原生范围/B/D独立恢复，含无帧/空闲来源，不虚构帧或除零帧。

- 选定流：安防图像帧采集服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_frame_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capture`
- 来源：

###### 安防数据存储容量时间服务 (`storage_in`)

实际保留的十进制吉字节小时，独立分配空闲容量，并保留原始采集责任映射。

- 选定流：安防数据存储容量时间服务
- 流属性/单位：数据存储时间 / GB*h
- 数量规则：G_store_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_storage`
- 来源：

### 过程：常规干式动作检查 (`inspection`)

#### 输入

##### 产品流

###### 原始常规水泵钳干式动作检查请求服务 (`qa_in`)

实际常规身份、锈蚀、钳口、铰接、手柄外观及干式调节机构开合检查，并含尺寸、称量质量检查；失败、中止的全部资源仍保留。不纳入实际夹持工件、破坏性试验或待售商品润滑、清洗。 仅真实发出才计数；发出前、零原生的真实资源按 job_method 进入不重叠 job_direct_raw_h_x，不造服务计数。

- 选定流：原始常规水泵钳干式动作检查请求服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：J_qa_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_jobs_qa`
- 来源：knipex-current

### 过程：地面清洁预留 (`cleaning`)

#### 输入

##### 产品流

###### 原始预留地面面积零售清洁服务 (`cleaning_in`)

一个实际有界地面清洁预留合同，不是完成清洁面积；完整原始来源包含实际配方、水、设备、清洁载体处理及失败阶段。

- 选定流：原始预留地面面积零售清洁服务
- 流属性/单位：面积 / m2
- 数量规则：R_clean_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clean`
- 来源：

### 过程：员工卫生设施事件 (`sanitary`)

#### 输入

##### 产品流

###### 原始员工卫生设施进入事件服务 (`sanitary_in`)

一次实际员工进入至离开卫生设施的事件；其分配窗口固定为该员工完整实际在岗班次，采用冻结用途预留及不重叠时间单元。顾客个人卫生活动排除并披露。

- 选定流：原始员工卫生设施进入事件服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：J_san_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_sanitary`
- 来源：

### 过程：实际残余载体处理 (`waste`)

#### 输出

##### 废物流

###### 废弃准入水泵钳及碎片固体载体 (`tool_waste`)

实际已废弃完整钳或有身份碎片，含涂层钢材、铰接及手柄部分和实际附着污染；必须有接收方对完整状态、组成的签署准入证据。不得替用纯钢，也不另计所含涂层排放。 仅正原发运可承载匹配处理供应；真实零发运资源使用不重叠 treatment_direct_raw_h_x。

- 选定流：废弃准入水泵钳及碎片固体载体
- 流属性/单位：质量 / kg
- 数量规则：D_tool_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：

###### 废弃原始水泵钳包装混合固体载体 (`packaging_waste`)

经核实实际原包装、纸箱、薄膜、扎带、标签形成一个已签署准入的相容完整载体；分流至其他载体的来源部分在此排除。任何不相容载体在完整性成立前须有其真实独立身份。 仅正原发运可承载匹配处理供应；真实零发运资源使用不重叠 treatment_direct_raw_h_x。

- 选定流：废弃原始水泵钳包装混合固体载体
- 流属性/单位：质量 / kg
- 数量规则：D_pack_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：

### 过程：未包含道路运输 (`freight`)

#### 输入

##### 产品流

###### 未包含的载货公路运输服务 (`loaded_transport`)

供应方匹配的实测载荷及实际路线；原生 t*km 与背景 B/D 不同。

- 选定流：未包含的载货公路运输服务
- 流属性/单位：运输活动 / t*km
- 数量规则：T_loaded_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_freight`
- 来源：

###### 未包含的空车公路行驶服务 (`empty_transport`)

实际空驶路段，含失败行程；冻结因果容量距离分配不得用当前零载荷代替。

- 选定流：未包含的空车公路行驶服务
- 流属性/单位：运输活动 / vehicle*km
- 数量规则：T_empty_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_freight`
- 来源：

###### 未包含的通电或燃机运行静止道路车辆服务 (`idle_transport`)

实际动力开启的静止时长；不得因道路距离为零而遗漏，使用独立预留容量时间映射。

- 选定流：未包含的通电或燃机运行静止道路车辆服务
- 流属性/单位：运输活动 / vehicle*h
- 数量规则：T_idle_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_freight`
- 来源：

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| pool_method | all inventory rows | 预先冻结同配置、场址、路线的 pool_ID、起止及截止，含所有失败、拒绝、空闲、关闭及零销售队列。Q 为当前截止版本最终有效合格完整交接的不同 original_ID 数，同一原件转售不能增加 Q。真实撤销验收即替换有效性，即使无实物退回；纯财务变化且验收仍有效则不撤销。最终有效数不得再次减撤销。Q=0 保留且不能归一化。后期退回、来源、寿命修订替换原历史分子、Q、去向、版本并保留可审计差额，不归入新队列。不按价格分配，不作共产品或回收抵扣。 | ghg-product |
| direct_method | all inventory rows | 优先采用实际直接计量细分。对同一同单位实测来源，有证据 shared_n=0 时 attributed_n_h=direct_n_h，不计算不存在的比值。shared_n>0 时 attributed_n_h=direct_n_h+shared_n*d_h/all_d；all_d=sum_all(d_h)>0，须有限、已知且覆盖所有失败、未用受益对象。直接与共享集合不重叠，sum_all(attributed_n_h)=source_n。已准确分至 FINAL_OWNER 的数量保留实际 assigned_n、范围、来源、阶段、责任人、队列、版本及证明，只跳过已经应用的层；省略系数的完整来源不是已分配数量。覆盖未知即不完整，不得将已知份额重新归一化。各后续方法固定 d_h 及原生单位；原生活动标量始终与环境交换向量分开。 | ghg-product |
| asset_method | building_support; shelf_support; counter_support; lighting_support; checkout_support; cpe_support; camera_support; recorder_support; admin_device_support; balance_support; calliper_support; tape_support; demo_support | 对每一个确切型号、组成、阶段的实际物理资产 a，A_a 为完整原始计数1，建筑除外，其为实际安装地面参考 m2。分别恢复每个制造安装、实际维护更换事件、自有运输和终端阶段 k：V_a_x=sum_k(actual_n_a_k*B_a_k_x/D_a_k)，或采用有证明的已展开原始 x，两模式互斥；实际 n 与原生 D 同单位，x 交换单位另记。不得将单事件向量直接加到尚未展开的多物件制造 B。仅准确范围证据齐备时可用同对象完整生命周期供应方。排除独立当前运行用电、数字后台及地面清洁阶段；对象表面处理、电池、电源、校准维护确实包含，不得用纯主材代理。远端供应方资本保留，除非证明准确同一阶段已排除。预期 f_a_h=e_a_h/L_a；e 是原队列实测暴露，L 为相同几何单位的完整预期寿命，须已知正值且不短于已观测总量。建筑 e 用内墙内实际水平地面、扣柱洞楼梯井；货架 e 用各实际可用水平层板、扣立柱孔洞；柜台 e 用实际水平台面、扣立面孔洞；均使用不重叠实测预留 m2*h。其余资产用单一物理对象设备小时钟：区间秒/3600 一次；直接顺序区间加实际共享物理小时乘全部受益对象预留设备秒份额，保留空闲、未用、失败；并发预留只分配一个物理时钟，不叠加时钟。预期 L 使用相同完整寿命基准，无任意名义寿命。仅最终退役时 f_final_a_h=e_actual_a_h/sum_all_history(e_actual_a_h)。运行期间寿命、组成修订仍用预期 L，并在原队列/Q 替换每条旧 fV，delta=f_new*V_new-f_old*V_old，不重启制造、不强制当前份额合为1、不把残余给最后用户。未解释残余保持不完整，累计全历史份额<=1。每个实际匹配对象子记录贡献 A_a*f_a_h/Q，配自身准确 V_a_x/A_a，结果仅为 f_a_h*V_a_x/Q，再在本行匹配记录内求和。完整终端物件直接净重已排除移除件，物料清单重建是互斥模式，不能再扣一次。实际拆除载体是经核实材料状态，不是完整建筑。所有终端来源、载体责任只乘同一寿命份额一次。实际单独组装的内含终端处理，采用 waste_method 的计量及完整、部分、入口前原生来源分配，先恢复实际 n*B/D 再入原 V_a；资产内不应用独立废物输出 D/Q 步骤。终端原始向量先进入原 V_a，再乘同一寿命份额，不新增重复前景载体输出。 每个字面资产行 r 固定 matching_asset_set_r，仅含该行真实匹配的物理 asset_ID、型号、组成记录并明确行归属。一个资产记录不能同时归两个独立行集合，准确内含阶段保留一个责任人。每 a 分别计算自身 A_a、f_a_h、V_a_x 及原生 D。行 r 显示标量为 sum_a_in_matching_row(A_a*f_a_h)/Q，使用行原生单位；环境展开为 sum_a_in_matching_row(f_a_h*V_a_x)/Q，每个匹配记录配 V_a_x/A_a。相同原生活动标量与相同交换属性单位向量分别求和，不把不同 B 向量相加后除一个任意 A，不向每行复制全店资产集。逐设备独立采集归属，不强制额外拆卡或造物件。 | ghg-product |
| job_method | payment_in; admin_in; qa_in | 原生服务计数仅在实际原始授权尝试或请求真实发出时开始：支付为一个原始授权尝试，管理为开立的有界请求或固定窗口工作，检查为开立的有身份干式检查请求。实际 issuance_ID、时间、状态及唯一 original_ID 证明计数；发出前准备、预留、取消都不是尝试或请求，不能制造 N_j 或虚构用途行。执行、重试子阶段不创造新原始请求，除非另有真实发出证据。真实已发出的有界来源 j 中，N_j=D_job 为独立计数原始请求或尝试集合，与每阶段原生供应 D_stage 分开。资源前冻结支付的实际开立购物篮行数、管理的实际开立工作项数、检查的独立标识样品父件数，覆盖全部用途。N_j>0 且 all_purpose_count_j>0 时，按 direct_method 用 q_j_h=N_j*purpose_count_j_h/all_purpose_count_j，保留拒绝、撤销、取消、零执行的已发原件。q_j_h 为原生计数，不是 n*B/D。实际执行来源用实测顺序占用处理秒，实际已耗非处理来源用冻结因果预留容量秒，完整全受益映射及各自实际原生 n_stage*B_stage_x/D_stage 恢复，不重叠；预约本身不是资源数量，执行0不能抹去已耗来源。来源真实历史从首次真实资源应用或预留开始，即使永无请求发出。已发原生来源 D_job>0 时，V_carriable_j_h_x=q_j_h*B_job_unassigned_x/D_job；仅 q_j_h>0 时该向量才可进入匹配原生卡供应 V_carriable_j_h_x/q_j_h。准确最终责任实际阶段 V_exact_h_x 与 B_job_unassigned_x 分开，直接进入 job_direct_raw_h_x，不再乘外用途份额。N_j=0、D_job=0 或目标 purpose_count_j_h=0 时，不计算任何零原生比值、不造请求、不强求用途数变正、不删真实资源。将各实际已耗的发出前、预留前、执行及准确责任来源，按真实 preparation_ID、窗口、来源、阶段、责任人、队列、版本及自身独立正原生 D_stage，或已证明展开原始 x，保留。优先实际直接细分；共享执行来源按实际顺序占用处理秒，共享实际已耗非处理来源在每剩余来源责任层按资源前冻结的同单位因果预留容量秒映射，分母完整已知正值并含失败、未用用途。这些是真实预留用途，不是虚构开立行。所成已归属原始 x 为 job_direct_raw_h_x，与原生服务计数分开。有证明的真实无分配才跳过其不存在比值；数量、映射、身份缺失或证据冲突不完整，但合法实测原生0而有已知归属正资源是有效情况。job_total_h_x=job_carried_h_x+job_direct_raw_h_x，每唯一来源、阶段、区间、责任贡献只能归一条路径，不能两条。后续真实发出或包内包含须在原队列/Q 替换全历史承载、直接量：job_delta_h_x=job_new_carried_h_x+job_new_direct_h_x-job_old_carried_h_x-job_old_direct_h_x。原完整来源含实际人员资源、远端后台资本、失败阶段、出行、供应耗材及生成载体处理，仅排除有准确证明的本地资产、用电阶段。无真实原生及完整阶段证据不能声称已有供应合同。 | ghg-product |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_class_configuration | retail | all inventory rows | 供应方身份、原配置及收货证据 | configuration_ID; configuration_source_ID; configuration_BOM_revision; actual_label; original_ID; configuration_parameters; actual_component_count; measured_mass_state; source_native_D; source_stage_ID; original_owner; pool_ID; Q_version | 准入前逐配置记录实际标签、完整供应方BOM及来源范围，核实原件收货、部件数量和包装状态。采集scope_parameters及参考限定信息要求的每项参数，核实而非复制目录案例。 | 实际声明尺寸/件数；适用时独立实测同状态kg；保留各来源原单位 | 每次原件收货及配置/来源/BOM修订 | 完整原批群，含失败/退回/持有原件及更正 | 实际准入专门店路线及其来源供应方 | 按configuration_ID及原来源分层，每原件只对账一次，保留失败/零产出层。不以标称替代实际质量，不跨不相容来源身份平均。 | 匹配批次/标签/BOM、独立测量、来源边界、原件ID及明确未解决缺口 |
| cp_goods | retail | failed_plier; service_out | 原始实测来源台账 |ledger_ID; record_ID; source_ID; pool_ID; version; Q; original_ID; child_ID; event_ID; state; recipient; responsibility; final_valid; N_F; N_F_status; zero_failure_evidence_ID; W_i; I_i; B_goods_i; D_goods_i; W_F; opening; received_entry; customer_return_entry; internal_in_entry; gross_departure; supplier_departure; internal_out_departure; condemnation_exit; confirmed_missing_exit; observed_close; predicted_close; residual; original_pack_BOM; original_assembly_BOM; SKU; EAN; region; revision; lot; counter_transaction_ID; branch_ID; actual_net_plier_kg; actual_package_kg; observed_adjustment_positions; observed_dimensions_mm; measurement_record_ID; calibration_ID; scale_ID; calliper_ID; no_plant_evidence_ID; no_added_pack_evidence_ID; core_raw_x; z_m_x; D_m; original_source_extent; object_ID; stage_ID; owner_ID; external_raw_h_x; exact_owner_raw_h_x; W_i_x; I_i_x; job_direct_raw_h_x; treatment_direct_raw_h_x; job_carried_h_x; treatment_carried_h_x; source_stage_interval_owner_key; job_delta_h_x; treatment_delta_h_x; destination_class; consignment_ID; portion_ID; source_mode; attribution_level; assigned_n; assigned_scope; assigned_unit; assigned_layer_proof_ID; included_layers; n_s; D_s; B_s; n_s_unit; D_s_unit; exchange_unit_x; payload_kg; loaded_km; empty_km; powered_seconds; idle_h; capacity_basis; binding_capacity_proof_ID; bay_geometry_record_ID; technical_payload_record_ID; reservation_freeze_ID; reserved_capacity_child; d_source_consignment; all_d_source; d_consignment_event; all_d_consignment; d_event_owner; all_d_event; a_source_consignment; a_consignment_event; a_event_owner; q_h; T_loaded_h; T_empty_h; T_idle_h; zero_child_proof_ID; measured_manual_resource_ID; weigh_mode; cargo_set_ID; cargo_component_ID; cargo_component_state; cargo_weigh_UTC; cargo_gross_kg; cargo_scale_ID; cargo_calibration_ID; cargo_zero_record_ID; external_holder_ID; external_holder_tare_kg; external_holder_tare_time_UTC; external_holder_tare_scale_ID; external_holder_tare_calibration_ID; external_holder_tare_zero_ID; no_holder_proof_ID; M_cargo_kg; vehicle_ID; loaded_weigh_time_UTC; operating_tare_weigh_time_UTC; vehicle_loaded_total_kg; vehicle_operating_tare_kg; loaded_scale_ID; loaded_scale_calibration_ID; loaded_scale_zero_ID; operating_tare_scale_ID; operating_tare_scale_calibration_ID; operating_tare_scale_zero_ID; loaded_fixed_configuration_ID; tare_fixed_configuration_ID; fixed_base_equivalence_proof_ID; noncargo_component_ID; noncargo_component_class; noncargo_component_loaded_time_kg; noncargo_component_tare_time_kg; noncargo_component_measurement_ID; noncargo_component_state_ID; noncargo_loaded_time_kg; noncargo_tare_time_kg; delta_noncargo_kg; provider_matched_component_ID; provider_excluded_component_ID; matched_component_kg; excluded_component_kg; provider_payload_kg; excluded_loaded_kg; payload_residual_kg; payload_definition_ID; provider_original_pack_inclusion_ID; provider_travelling_carrier_inclusion_ID; cargo_partition_proof_ID; payload_uncertainty_record_ID; cargo_change_event_ID; attributed_n_h; source_n; clock_ID; absence_evidence_ID; uncertainty_record_ID; configuration_g_ID; manufacturer_ID; steel_grade; alloy_composition_source_ID; forging_route; hardening_route; surface_finish_ID; grip_polymer_ID; assembly_component_ID; assembly_component_source_ID; assembly_component_native_extent; assembly_component_native_unit; assembly_component_B_x; assembly_component_D; actual_tool_length_mm; jaw_geometry_record_ID; rated_configuration_source_ID; original_pack_component_source_ID |在从供应商接货、库存、柜台、顾客、供应商、内部各口保留实际原件身份子件状态，检查型号、EAN、批次、组装及实际包装清单，独立记录原接收数及每累计移动转变。独立取得实际分店有人值守柜台零售交易及最终验收、财务状态证据，网页不能替代。核对当前厂家修订与旧尺寸、零售18档和0.35kg冲突；按需用校准天平卡尺独立测完整钳净重及完整包装。测量属身份质量核对，不是335g默认或干质量换算。保留原 W/I 原生供应及全部 S/F/T/O、当前保管证明。 逐g采实际材料/锻造/硬化/表面/握把及每项完整组装组件来源、原生活动/B/D、实测规格/钳口配置和实际包装来源。不得从厂家案例尺寸或钳名称推断合金、聚合物、完整组装质量或生命周期清单。 | 计数; kg; mm; 时间戳; 独立来源原生单位 | 每实际事件、区间及修订 | 完整原来源窗口及全部历史修订 | 实际场址供应口及每实际受益对象 | 每参考流 | 原始记录、有效校准时钟缺口及签署来源未发生责任证据; 应用 count_method |
| cp_power | retail | electricity_in | 原始实测来源台账 | ledger_ID; record_ID; source_ID; pool_ID; version; Q; meter_ID; parent_ID; source_stage_ID; meter_mode; mean_W; delta_seconds; q_kWh; direct_n_h; shared_n; served_floor_m2; served_interval_h; reserved_device_seconds; d_h; all_d; attributed_kWh_h; E_h; calibration_ID; clock_ID; gap_ID; continuous_segment_ID; register_ID; segment_start_UTC; segment_end_UTC; segment_open_reading_ID; segment_close_reading_ID; segment_open_raw_kWh; segment_close_raw_kWh; segment_open_correction_kWh; segment_close_correction_kWh; segment_open_cal_kWh; segment_close_cal_kWh; segment_calibration_mode; segment_import_kWh; reset_event_ID; reset_time_UTC; reset_last_pre_kWh; reset_last_pre_reading_ID; reset_first_post_kWh; reset_first_post_reading_ID; replacement_event_ID; replacement_time_UTC; replacement_old_meter_ID; replacement_old_final_kWh; replacement_old_final_reading_ID; replacement_new_meter_ID; replacement_new_initial_kWh; replacement_new_initial_reading_ID; register_discontinuity_event_ID; import_register_definition_ID; segment_coverage_proof_ID; aligned_parent_submeter_interval_ID; unmeasured_boundary_gap_ID; core_raw_x; z_m_x; D_m; original_source_extent; object_ID; stage_ID; event_ID; owner_ID; external_raw_h_x; exact_owner_raw_h_x; W_i_x; I_i_x; job_direct_raw_h_x; treatment_direct_raw_h_x; job_carried_h_x; treatment_carried_h_x; source_stage_interval_owner_key; job_delta_h_x; treatment_delta_h_x; attributed_n_h; source_n; absence_evidence_ID; uncertainty_record_ID | 每实际复位、换表、寄存器不连续，采原始前末后初或旧末新初真实 kWh 数值、不同电表寄存器身份及同步时间。按 power_method 组成完整不重叠无复位同寄存器端点对，保留原始或已校准模式、校准修正及准确父分表包含区间。不跨不同寄存器、不把缺失边界读数默认为0，独立审计缺口重叠及实际入场寄存器定义。同来源同区间记录仪、电表互斥。 | kWh; W; s; m2; h; 比值; MJ | 每连续段端点及每实际复位、换表、不连续、记录仪区间、修订 | 完整原来源窗口及全部历史修订 | 实际场址供应口及每实际受益对象 | 每参考流 | 原始记录、有效校准时钟缺口及签署来源未发生责任证据; 应用 power_method |
| cp_assets | assets | building_support; shelf_support; counter_support; lighting_support; checkout_support; cpe_support; camera_support; recorder_support; admin_device_support; balance_support; calliper_support; tape_support; demo_support | 原始实测来源台账 | ledger_ID; record_ID; source_ID; pool_ID; version; Q; asset_ID; physical_device_ID; model; BOM; stage_ID; actual_n_a_k; D_a_k; B_a_k_x; native_unit; exchange_unit_x; already_raw_x; source_mode; A_a; A_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new; f_old; V_new; V_old; delta; surface_ID; level_ID; polygon_vertices_m; excluded_polygons_m; surface_area_m2; geometry_instrument_ID; geometry_calibration_ID; reservation_ID; reserved_area_m2; reserved_interval_h; device_interval_s; direct_device_h; shared_device_h; reserved_device_seconds; all_reserved_device_seconds; expected_history_ID; actual_history_ID; original_goods_transfer_ID; asset_row_ID; matching_asset_set_r; row_membership_proof_ID; core_raw_x; z_m_x; D_m; original_source_extent; object_ID; event_ID; owner_ID; external_raw_h_x; exact_owner_raw_h_x; W_i_x; I_i_x; job_direct_raw_h_x; treatment_direct_raw_h_x; job_carried_h_x; treatment_carried_h_x; source_stage_interval_owner_key; job_delta_h_x; treatment_delta_h_x; destination_class; original_ID; consignment_ID; portion_ID; attribution_level; assigned_n; assigned_scope; assigned_unit; assigned_layer_proof_ID; included_layers; n_s; D_s; B_s; n_s_unit; D_s_unit; payload_kg; loaded_km; empty_km; powered_seconds; idle_h; capacity_basis; binding_capacity_proof_ID; bay_geometry_record_ID; technical_payload_record_ID; reservation_freeze_ID; reserved_capacity_child; d_source_consignment; all_d_source; d_consignment_event; all_d_consignment; d_event_owner; all_d_event; a_source_consignment; a_consignment_event; a_event_owner; q_h; T_loaded_h; T_empty_h; T_idle_h; zero_child_proof_ID; measured_manual_resource_ID; weigh_mode; cargo_set_ID; cargo_component_ID; cargo_component_state; cargo_weigh_UTC; cargo_gross_kg; cargo_scale_ID; cargo_calibration_ID; cargo_zero_record_ID; external_holder_ID; external_holder_tare_kg; external_holder_tare_time_UTC; external_holder_tare_scale_ID; external_holder_tare_calibration_ID; external_holder_tare_zero_ID; no_holder_proof_ID; M_cargo_kg; vehicle_ID; loaded_weigh_time_UTC; operating_tare_weigh_time_UTC; vehicle_loaded_total_kg; vehicle_operating_tare_kg; loaded_scale_ID; loaded_scale_calibration_ID; loaded_scale_zero_ID; operating_tare_scale_ID; operating_tare_scale_calibration_ID; operating_tare_scale_zero_ID; loaded_fixed_configuration_ID; tare_fixed_configuration_ID; fixed_base_equivalence_proof_ID; noncargo_component_ID; noncargo_component_class; noncargo_component_loaded_time_kg; noncargo_component_tare_time_kg; noncargo_component_measurement_ID; noncargo_component_state_ID; noncargo_loaded_time_kg; noncargo_tare_time_kg; delta_noncargo_kg; provider_matched_component_ID; provider_excluded_component_ID; matched_component_kg; excluded_component_kg; provider_payload_kg; excluded_loaded_kg; payload_residual_kg; payload_definition_ID; provider_original_pack_inclusion_ID; provider_travelling_carrier_inclusion_ID; cargo_partition_proof_ID; payload_uncertainty_record_ID; cargo_change_event_ID; carrier_ID; parent_ID; attempt_ID; return_ID; completion_proof_ID; source_stage_mode; native_n_k; native_D_k; B_k_x; dispatch_gross_kg; dispatch_tare_kg; D_g; D_g_h; actual_target_portion_kg; all_original_portion_kg; receiver_gross_kg; receiver_tare_kg; R_g; U_p; completed_U_child_kg; all_completed_U_kg; mean_interval_portion_kg; residence_seconds; portion_kg_seconds_child; all_portion_kg_seconds; reserved_capacity_seconds_child; all_reserved_capacity_seconds; actual_assigned_n; opening_held; actual_discarded_kg; actual_returned_waste_kg; dispatched_kg; sample_exit_kg; confirmed_missing_kg; independent_state_change_kg; observed_held_close; predicted_held_close; held_residual; retained_portion_ID; endpoint_start_gross; endpoint_start_tare; endpoint_end_gross; endpoint_end_tare; start_net; end_net; endpoint_time_ID; endpoint_scale_ID; endpoint_calibration_ID; endpoint_zero_ID; event_free_proof_ID; independent_close_record_ID; holder_ID; admission_BOM_ID; treatment_raw_h_x; D_tool_h; D_pack_h; mass_interval_ID; mass_interval_start_UTC; mass_interval_end_UTC; mass_interval_start_time_s; mass_interval_end_time_s; mass_interval_source_ID; mass_interval_consignment_ID; mass_interval_carrier_ID; mass_interval_owner_ID; mass_state_ID; mass_entry_event_ID; mass_exit_event_ID; mass_split_event_ID; mass_merge_event_ID; mass_addition_event_ID; mass_removal_event_ID; mass_parent_child_lineage_ID; mass_integral_mode; mass_instrument_ID; mass_algorithm_version; mass_integral_raw_kg_s; mass_integral_report_ID; mass_integral_applied_correction_state_ID; mass_sample_ID; mass_sample_correction_mode; mass_gross_sample_kg; mass_holder_tare_sample_kg; mass_holder_ID; mass_calibration_correction_kg; mass_zero_correction_kg; net_mass_sample_kg; net_mass_i_kg; net_mass_i_plus1_kg; mass_raw_time_UTC_s; mass_clock_offset_s; mass_response_lag_s; mass_time_alignment_mode; mass_effective_time_s; mass_effective_time_i_s; mass_effective_time_i_plus1_s; mass_sample_calibration_ID; mass_sample_zero_ID; mass_time_reference_ID; mass_declared_max_interval_s; mass_observed_interval_s; mass_gap_start_UTC; mass_gap_end_UTC; mass_gap_resolution_ID; mass_qualification_ID; mass_reference_instrument_ID; mass_reference_calibration_ID; mass_reference_zero_ID; mass_reference_time_ID; mass_known_challenge_kg; mass_known_challenge_time_s; mass_reference_integral_kg_s; mass_heldout_recovery_record_ID; mass_qualification_acceptance_ID; mass_qualification_uncertainty_ID; mass_reconstruction_qualification_ID; mass_membership_partition_ID; J_p_u; treatment_attachment_mode; treatment_preparation_ID; treatment_preparation_window_ID; treatment_provider_h_x; treatment_new_carried_h_x; treatment_new_direct_h_x; treatment_old_carried_h_x; treatment_old_direct_h_x; attributed_n_h; source_n; calibration_ID; clock_ID; absence_evidence_ID; uncertainty_record_ID | 标识每实际物理对象及完整组成来源原生参考，保留购装、原维护运输事件及终端接收记录。用校准卷尺按米测地面层板台面多边形顶点，记录真实表面层级孔洞身份，以外多边形面积减实测孔洞。观测同步唯一设备时钟、直接预留区间及完整全责任共享映射。取得相同几何小时单位的预期完整寿命历史证据，保留每旧向量份额 Q 和替换差额。逐条件仪器、专用演示证明未发生或包含，不造设备。 每实际对象采 asset_row_ID、matching_asset_set_r、row_membership_proof_ID，仅本行匹配集合贡献。逐原对象计算原生活动向量后再行内求和，不能暗选一件或向每行复制全店集合。 | 计数或原安装 m2; m; 预留 m2*h; 物理设备*h; s; 比值; 独立原生 n/D 及 x 单位 | 每实际事件、区间及修订 | 完整原来源窗口及全部历史修订 | 实际场址供应口及每实际受益对象 | 每参考流 | 原始记录、有效校准时钟缺口及签署来源未发生责任证据; 应用 asset_activity |
| cp_jobs_digital | digital | payment_in; admin_in | 原始实测来源台账 | ledger_ID; record_ID; source_ID; pool_ID; version; Q; job_ID; original_request_ID; attempt_ID; child_stage_ID; job_class; native_unit; N_j; D_job; purpose_freeze_ID; issued_line_ID; issued_work_item_ID; specimen_parent_ID; purpose_count_j_h; all_purpose_count_j; q_j_h; n_stage; D_stage; B_stage_x; stage_native_unit; exchange_unit_x; performed_seconds; consumed_nonprocessing_extent; causal_reserved_capacity_seconds; all_causal_reserved_capacity_seconds; all_processing_seconds; direct_n_h; shared_n; d_h; all_d; assigned_n; assigned_scope; assigned_layer_proof_ID; stage_ID; B_job_unassigned_x; V_exact_h_x; V_job_total_x; V_job_h_x; J_pay_h; J_admin_h; J_qa_h; outcome; calibration_ID; clock_ID; issuance_ID; issuance_time_UTC; issuance_status; preparation_ID; preparation_window_ID; pre_resource_purpose_reservation_ID; resource_first_application_UTC; resource_first_reservation_UTC; job_source_route; V_carriable_j_h_x; job_carried_h_x; job_direct_raw_h_x; job_total_h_x; job_new_carried_h_x; job_new_direct_h_x; job_old_carried_h_x; job_old_direct_h_x; job_delta_h_x; source_stage_interval_owner_key; reserved_capacity_seconds_h; all_reserved_capacity_seconds; source_coverage_proof_ID; core_raw_x; z_m_x; D_m; original_source_extent; object_ID; event_ID; owner_ID; external_raw_h_x; exact_owner_raw_h_x; W_i_x; I_i_x; treatment_direct_raw_h_x; treatment_carried_h_x; treatment_delta_h_x; destination_class; original_ID; consignment_ID; portion_ID; source_mode; attribution_level; assigned_unit; included_layers; n_s; D_s; B_s; n_s_unit; D_s_unit; payload_kg; loaded_km; empty_km; powered_seconds; idle_h; capacity_basis; binding_capacity_proof_ID; bay_geometry_record_ID; technical_payload_record_ID; reservation_freeze_ID; reserved_capacity_child; d_source_consignment; all_d_source; d_consignment_event; all_d_consignment; d_event_owner; all_d_event; a_source_consignment; a_consignment_event; a_event_owner; q_h; T_loaded_h; T_empty_h; T_idle_h; zero_child_proof_ID; measured_manual_resource_ID; weigh_mode; cargo_set_ID; cargo_component_ID; cargo_component_state; cargo_weigh_UTC; cargo_gross_kg; cargo_scale_ID; cargo_calibration_ID; cargo_zero_record_ID; external_holder_ID; external_holder_tare_kg; external_holder_tare_time_UTC; external_holder_tare_scale_ID; external_holder_tare_calibration_ID; external_holder_tare_zero_ID; no_holder_proof_ID; M_cargo_kg; vehicle_ID; loaded_weigh_time_UTC; operating_tare_weigh_time_UTC; vehicle_loaded_total_kg; vehicle_operating_tare_kg; loaded_scale_ID; loaded_scale_calibration_ID; loaded_scale_zero_ID; operating_tare_scale_ID; operating_tare_scale_calibration_ID; operating_tare_scale_zero_ID; loaded_fixed_configuration_ID; tare_fixed_configuration_ID; fixed_base_equivalence_proof_ID; noncargo_component_ID; noncargo_component_class; noncargo_component_loaded_time_kg; noncargo_component_tare_time_kg; noncargo_component_measurement_ID; noncargo_component_state_ID; noncargo_loaded_time_kg; noncargo_tare_time_kg; delta_noncargo_kg; provider_matched_component_ID; provider_excluded_component_ID; matched_component_kg; excluded_component_kg; provider_payload_kg; excluded_loaded_kg; payload_residual_kg; payload_definition_ID; provider_original_pack_inclusion_ID; provider_travelling_carrier_inclusion_ID; cargo_partition_proof_ID; payload_uncertainty_record_ID; cargo_change_event_ID; asset_ID; physical_device_ID; model; BOM; actual_n_a_k; D_a_k; B_a_k_x; already_raw_x; A_a; A_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new; f_old; V_new; V_old; delta; surface_ID; level_ID; polygon_vertices_m; excluded_polygons_m; surface_area_m2; geometry_instrument_ID; geometry_calibration_ID; reservation_ID; reserved_area_m2; reserved_interval_h; device_interval_s; direct_device_h; shared_device_h; reserved_device_seconds; all_reserved_device_seconds; expected_history_ID; actual_history_ID; original_goods_transfer_ID; asset_row_ID; matching_asset_set_r; row_membership_proof_ID; carrier_ID; parent_ID; return_ID; completion_proof_ID; source_stage_mode; native_n_k; native_D_k; B_k_x; dispatch_gross_kg; dispatch_tare_kg; D_g; D_g_h; actual_target_portion_kg; all_original_portion_kg; receiver_gross_kg; receiver_tare_kg; R_g; U_p; completed_U_child_kg; all_completed_U_kg; mean_interval_portion_kg; residence_seconds; portion_kg_seconds_child; all_portion_kg_seconds; reserved_capacity_seconds_child; actual_assigned_n; opening_held; actual_discarded_kg; actual_returned_waste_kg; dispatched_kg; sample_exit_kg; confirmed_missing_kg; independent_state_change_kg; observed_held_close; predicted_held_close; held_residual; retained_portion_ID; endpoint_start_gross; endpoint_start_tare; endpoint_end_gross; endpoint_end_tare; start_net; end_net; endpoint_time_ID; endpoint_scale_ID; endpoint_calibration_ID; endpoint_zero_ID; event_free_proof_ID; independent_close_record_ID; holder_ID; admission_BOM_ID; treatment_raw_h_x; D_tool_h; D_pack_h; mass_interval_ID; mass_interval_start_UTC; mass_interval_end_UTC; mass_interval_start_time_s; mass_interval_end_time_s; mass_interval_source_ID; mass_interval_consignment_ID; mass_interval_carrier_ID; mass_interval_owner_ID; mass_state_ID; mass_entry_event_ID; mass_exit_event_ID; mass_split_event_ID; mass_merge_event_ID; mass_addition_event_ID; mass_removal_event_ID; mass_parent_child_lineage_ID; mass_integral_mode; mass_instrument_ID; mass_algorithm_version; mass_integral_raw_kg_s; mass_integral_report_ID; mass_integral_applied_correction_state_ID; mass_sample_ID; mass_sample_correction_mode; mass_gross_sample_kg; mass_holder_tare_sample_kg; mass_holder_ID; mass_calibration_correction_kg; mass_zero_correction_kg; net_mass_sample_kg; net_mass_i_kg; net_mass_i_plus1_kg; mass_raw_time_UTC_s; mass_clock_offset_s; mass_response_lag_s; mass_time_alignment_mode; mass_effective_time_s; mass_effective_time_i_s; mass_effective_time_i_plus1_s; mass_sample_calibration_ID; mass_sample_zero_ID; mass_time_reference_ID; mass_declared_max_interval_s; mass_observed_interval_s; mass_gap_start_UTC; mass_gap_end_UTC; mass_gap_resolution_ID; mass_qualification_ID; mass_reference_instrument_ID; mass_reference_calibration_ID; mass_reference_zero_ID; mass_reference_time_ID; mass_known_challenge_kg; mass_known_challenge_time_s; mass_reference_integral_kg_s; mass_heldout_recovery_record_ID; mass_qualification_acceptance_ID; mass_qualification_uncertainty_ID; mass_reconstruction_qualification_ID; mass_membership_partition_ID; J_p_u; treatment_attachment_mode; treatment_preparation_ID; treatment_preparation_window_ID; treatment_provider_h_x; treatment_new_carried_h_x; treatment_new_direct_h_x; treatment_old_carried_h_x; treatment_old_direct_h_x; attributed_n_h; source_n; absence_evidence_ID; uncertainty_record_ID | 读取实际原授权日志、开立管理或固定窗口请求及不可变资源前行或工作项，独立观测顺序执行处理时钟与实际已耗非处理容量来源。匹配供应方原生 D、阶段 B、完整远端本地边界、结果及真实来源原生单位。包含拒绝、取消、重复及零执行阶段。 原生计数另采真实 issuance_ID、时间、状态；每真实发出前准备取消资源保留 preparation_ID、窗口、原生计量及资源前冻结直接或预留容量用途映射。无已发原件不能造请求尝试数。采不重叠 job_carried_h_x 与 job_direct_raw_h_x 来源键及各原替换差额，合法原生0而有真实归属资源按 job_method 原始分支。 | 原始尝试或请求计数; s; 同单位原生阶段活动/D; 有类型 x 单位 | 每实际事件、区间及修订 | 完整原来源窗口及全部历史修订 | 实际场址供应口及每实际受益对象 | 每参考流 | 原始记录、有效校准时钟缺口及签署来源未发生责任证据; 应用 job_activity |
| cp_jobs_qa | inspection | qa_in | 原始实测来源台账 | ledger_ID; record_ID; source_ID; pool_ID; version; Q; job_ID; original_request_ID; attempt_ID; child_stage_ID; job_class; native_unit; N_j; D_job; purpose_freeze_ID; issued_line_ID; issued_work_item_ID; specimen_parent_ID; purpose_count_j_h; all_purpose_count_j; q_j_h; n_stage; D_stage; B_stage_x; stage_native_unit; exchange_unit_x; performed_seconds; consumed_nonprocessing_extent; causal_reserved_capacity_seconds; all_causal_reserved_capacity_seconds; all_processing_seconds; direct_n_h; shared_n; d_h; all_d; assigned_n; assigned_scope; assigned_layer_proof_ID; stage_ID; B_job_unassigned_x; V_exact_h_x; V_job_total_x; V_job_h_x; J_pay_h; J_admin_h; J_qa_h; outcome; calibration_ID; clock_ID; issuance_ID; issuance_time_UTC; issuance_status; preparation_ID; preparation_window_ID; pre_resource_purpose_reservation_ID; resource_first_application_UTC; resource_first_reservation_UTC; job_source_route; V_carriable_j_h_x; job_carried_h_x; job_direct_raw_h_x; job_total_h_x; job_new_carried_h_x; job_new_direct_h_x; job_old_carried_h_x; job_old_direct_h_x; job_delta_h_x; source_stage_interval_owner_key; reserved_capacity_seconds_h; all_reserved_capacity_seconds; source_coverage_proof_ID; core_raw_x; z_m_x; D_m; original_source_extent; object_ID; event_ID; owner_ID; external_raw_h_x; exact_owner_raw_h_x; W_i_x; I_i_x; treatment_direct_raw_h_x; treatment_carried_h_x; treatment_delta_h_x; destination_class; original_ID; consignment_ID; portion_ID; source_mode; attribution_level; assigned_unit; included_layers; n_s; D_s; B_s; n_s_unit; D_s_unit; payload_kg; loaded_km; empty_km; powered_seconds; idle_h; capacity_basis; binding_capacity_proof_ID; bay_geometry_record_ID; technical_payload_record_ID; reservation_freeze_ID; reserved_capacity_child; d_source_consignment; all_d_source; d_consignment_event; all_d_consignment; d_event_owner; all_d_event; a_source_consignment; a_consignment_event; a_event_owner; q_h; T_loaded_h; T_empty_h; T_idle_h; zero_child_proof_ID; measured_manual_resource_ID; weigh_mode; cargo_set_ID; cargo_component_ID; cargo_component_state; cargo_weigh_UTC; cargo_gross_kg; cargo_scale_ID; cargo_calibration_ID; cargo_zero_record_ID; external_holder_ID; external_holder_tare_kg; external_holder_tare_time_UTC; external_holder_tare_scale_ID; external_holder_tare_calibration_ID; external_holder_tare_zero_ID; no_holder_proof_ID; M_cargo_kg; vehicle_ID; loaded_weigh_time_UTC; operating_tare_weigh_time_UTC; vehicle_loaded_total_kg; vehicle_operating_tare_kg; loaded_scale_ID; loaded_scale_calibration_ID; loaded_scale_zero_ID; operating_tare_scale_ID; operating_tare_scale_calibration_ID; operating_tare_scale_zero_ID; loaded_fixed_configuration_ID; tare_fixed_configuration_ID; fixed_base_equivalence_proof_ID; noncargo_component_ID; noncargo_component_class; noncargo_component_loaded_time_kg; noncargo_component_tare_time_kg; noncargo_component_measurement_ID; noncargo_component_state_ID; noncargo_loaded_time_kg; noncargo_tare_time_kg; delta_noncargo_kg; provider_matched_component_ID; provider_excluded_component_ID; matched_component_kg; excluded_component_kg; provider_payload_kg; excluded_loaded_kg; payload_residual_kg; payload_definition_ID; provider_original_pack_inclusion_ID; provider_travelling_carrier_inclusion_ID; cargo_partition_proof_ID; payload_uncertainty_record_ID; cargo_change_event_ID; asset_ID; physical_device_ID; model; BOM; actual_n_a_k; D_a_k; B_a_k_x; already_raw_x; A_a; A_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new; f_old; V_new; V_old; delta; surface_ID; level_ID; polygon_vertices_m; excluded_polygons_m; surface_area_m2; geometry_instrument_ID; geometry_calibration_ID; reservation_ID; reserved_area_m2; reserved_interval_h; device_interval_s; direct_device_h; shared_device_h; reserved_device_seconds; all_reserved_device_seconds; expected_history_ID; actual_history_ID; original_goods_transfer_ID; asset_row_ID; matching_asset_set_r; row_membership_proof_ID; carrier_ID; parent_ID; return_ID; completion_proof_ID; source_stage_mode; native_n_k; native_D_k; B_k_x; dispatch_gross_kg; dispatch_tare_kg; D_g; D_g_h; actual_target_portion_kg; all_original_portion_kg; receiver_gross_kg; receiver_tare_kg; R_g; U_p; completed_U_child_kg; all_completed_U_kg; mean_interval_portion_kg; residence_seconds; portion_kg_seconds_child; all_portion_kg_seconds; reserved_capacity_seconds_child; actual_assigned_n; opening_held; actual_discarded_kg; actual_returned_waste_kg; dispatched_kg; sample_exit_kg; confirmed_missing_kg; independent_state_change_kg; observed_held_close; predicted_held_close; held_residual; retained_portion_ID; endpoint_start_gross; endpoint_start_tare; endpoint_end_gross; endpoint_end_tare; start_net; end_net; endpoint_time_ID; endpoint_scale_ID; endpoint_calibration_ID; endpoint_zero_ID; event_free_proof_ID; independent_close_record_ID; holder_ID; admission_BOM_ID; treatment_raw_h_x; D_tool_h; D_pack_h; mass_interval_ID; mass_interval_start_UTC; mass_interval_end_UTC; mass_interval_start_time_s; mass_interval_end_time_s; mass_interval_source_ID; mass_interval_consignment_ID; mass_interval_carrier_ID; mass_interval_owner_ID; mass_state_ID; mass_entry_event_ID; mass_exit_event_ID; mass_split_event_ID; mass_merge_event_ID; mass_addition_event_ID; mass_removal_event_ID; mass_parent_child_lineage_ID; mass_integral_mode; mass_instrument_ID; mass_algorithm_version; mass_integral_raw_kg_s; mass_integral_report_ID; mass_integral_applied_correction_state_ID; mass_sample_ID; mass_sample_correction_mode; mass_gross_sample_kg; mass_holder_tare_sample_kg; mass_holder_ID; mass_calibration_correction_kg; mass_zero_correction_kg; net_mass_sample_kg; net_mass_i_kg; net_mass_i_plus1_kg; mass_raw_time_UTC_s; mass_clock_offset_s; mass_response_lag_s; mass_time_alignment_mode; mass_effective_time_s; mass_effective_time_i_s; mass_effective_time_i_plus1_s; mass_sample_calibration_ID; mass_sample_zero_ID; mass_time_reference_ID; mass_declared_max_interval_s; mass_observed_interval_s; mass_gap_start_UTC; mass_gap_end_UTC; mass_gap_resolution_ID; mass_qualification_ID; mass_reference_instrument_ID; mass_reference_calibration_ID; mass_reference_zero_ID; mass_reference_time_ID; mass_known_challenge_kg; mass_known_challenge_time_s; mass_reference_integral_kg_s; mass_heldout_recovery_record_ID; mass_qualification_acceptance_ID; mass_qualification_uncertainty_ID; mass_reconstruction_qualification_ID; mass_membership_partition_ID; J_p_u; treatment_attachment_mode; treatment_preparation_ID; treatment_preparation_window_ID; treatment_provider_h_x; treatment_new_carried_h_x; treatment_new_direct_h_x; treatment_old_carried_h_x; treatment_old_direct_h_x; attributed_n_h; source_n; absence_evidence_ID; uncertainty_record_ID | 预留或应用前读取真实常规干式检查原请求、样品身份。独立记录外观身份、锈蚀、钳口、铰接、手柄、实际干式调节机构开合及完整配置、尺寸称量结果，不以结果代请求计数。保留失败、中止、无结果资源及每实际来源、时钟、原生 D。本路线不允许实际夹持、毁样、待售商品润滑清洗，须全期间实际观察签署，不能凭网页无提及。本地天平卡尺卷尺寿命与电力保持阶段不重叠。 原生计数另采真实 issuance_ID、时间、状态；每真实发出前准备取消资源保留 preparation_ID、窗口、原生计量及资源前冻结直接或预留容量用途映射。无已发原件不能造请求尝试数。采不重叠 job_carried_h_x 与 job_direct_raw_h_x 来源键及各原替换差额，合法原生0而有真实归属资源按 job_method 原始分支。 | 原始检查请求计数; s; mm; kg; 原生阶段活动/D; 有类型 x 单位 | 每实际事件、区间及修订 | 完整原来源窗口及全部历史修订 | 实际场址供应口及每实际受益对象 | 每参考流 | 原始记录、有效校准时钟缺口及签署来源未发生责任证据; 应用 job_activity |
| cp_network | digital | network_in | 原始实测来源台账 | ledger_ID; record_ID; source_ID; pool_ID; version; Q; connection_ID; interval_ID; start_UTC; end_UTC; H_source; D_net; n_stage; D_stage; B_stage_x; stage_native_unit; exchange_unit_x; endpoint_ID; reservation_ID; reserved_endpoint_seconds; direct_n_h; shared_n; d_h; all_d; H_net_h; V_exact_h_x; embedded_asset_ID; included_stage_ID; excluded_stage_ID; clock_ID; calibration_ID; core_raw_x; z_m_x; D_m; original_source_extent; object_ID; stage_ID; event_ID; owner_ID; external_raw_h_x; exact_owner_raw_h_x; W_i_x; I_i_x; job_direct_raw_h_x; treatment_direct_raw_h_x; job_carried_h_x; treatment_carried_h_x; source_stage_interval_owner_key; job_delta_h_x; treatment_delta_h_x; destination_class; original_ID; consignment_ID; portion_ID; source_mode; attribution_level; assigned_n; assigned_scope; assigned_unit; assigned_layer_proof_ID; included_layers; n_s; D_s; B_s; n_s_unit; D_s_unit; payload_kg; loaded_km; empty_km; powered_seconds; idle_h; capacity_basis; binding_capacity_proof_ID; bay_geometry_record_ID; technical_payload_record_ID; reservation_freeze_ID; reserved_capacity_child; d_source_consignment; all_d_source; d_consignment_event; all_d_consignment; d_event_owner; all_d_event; a_source_consignment; a_consignment_event; a_event_owner; q_h; T_loaded_h; T_empty_h; T_idle_h; zero_child_proof_ID; measured_manual_resource_ID; weigh_mode; cargo_set_ID; cargo_component_ID; cargo_component_state; cargo_weigh_UTC; cargo_gross_kg; cargo_scale_ID; cargo_calibration_ID; cargo_zero_record_ID; external_holder_ID; external_holder_tare_kg; external_holder_tare_time_UTC; external_holder_tare_scale_ID; external_holder_tare_calibration_ID; external_holder_tare_zero_ID; no_holder_proof_ID; M_cargo_kg; vehicle_ID; loaded_weigh_time_UTC; operating_tare_weigh_time_UTC; vehicle_loaded_total_kg; vehicle_operating_tare_kg; loaded_scale_ID; loaded_scale_calibration_ID; loaded_scale_zero_ID; operating_tare_scale_ID; operating_tare_scale_calibration_ID; operating_tare_scale_zero_ID; loaded_fixed_configuration_ID; tare_fixed_configuration_ID; fixed_base_equivalence_proof_ID; noncargo_component_ID; noncargo_component_class; noncargo_component_loaded_time_kg; noncargo_component_tare_time_kg; noncargo_component_measurement_ID; noncargo_component_state_ID; noncargo_loaded_time_kg; noncargo_tare_time_kg; delta_noncargo_kg; provider_matched_component_ID; provider_excluded_component_ID; matched_component_kg; excluded_component_kg; provider_payload_kg; excluded_loaded_kg; payload_residual_kg; payload_definition_ID; provider_original_pack_inclusion_ID; provider_travelling_carrier_inclusion_ID; cargo_partition_proof_ID; payload_uncertainty_record_ID; cargo_change_event_ID; asset_ID; physical_device_ID; model; BOM; actual_n_a_k; D_a_k; B_a_k_x; native_unit; already_raw_x; A_a; A_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new; f_old; V_new; V_old; delta; surface_ID; level_ID; polygon_vertices_m; excluded_polygons_m; surface_area_m2; geometry_instrument_ID; geometry_calibration_ID; reserved_area_m2; reserved_interval_h; device_interval_s; direct_device_h; shared_device_h; reserved_device_seconds; all_reserved_device_seconds; expected_history_ID; actual_history_ID; original_goods_transfer_ID; asset_row_ID; matching_asset_set_r; row_membership_proof_ID; carrier_ID; parent_ID; attempt_ID; return_ID; completion_proof_ID; source_stage_mode; native_n_k; native_D_k; B_k_x; dispatch_gross_kg; dispatch_tare_kg; D_g; D_g_h; actual_target_portion_kg; all_original_portion_kg; receiver_gross_kg; receiver_tare_kg; R_g; U_p; completed_U_child_kg; all_completed_U_kg; mean_interval_portion_kg; residence_seconds; portion_kg_seconds_child; all_portion_kg_seconds; reserved_capacity_seconds_child; all_reserved_capacity_seconds; actual_assigned_n; opening_held; actual_discarded_kg; actual_returned_waste_kg; dispatched_kg; sample_exit_kg; confirmed_missing_kg; independent_state_change_kg; observed_held_close; predicted_held_close; held_residual; retained_portion_ID; endpoint_start_gross; endpoint_start_tare; endpoint_end_gross; endpoint_end_tare; start_net; end_net; endpoint_time_ID; endpoint_scale_ID; endpoint_calibration_ID; endpoint_zero_ID; event_free_proof_ID; independent_close_record_ID; holder_ID; admission_BOM_ID; treatment_raw_h_x; D_tool_h; D_pack_h; mass_interval_ID; mass_interval_start_UTC; mass_interval_end_UTC; mass_interval_start_time_s; mass_interval_end_time_s; mass_interval_source_ID; mass_interval_consignment_ID; mass_interval_carrier_ID; mass_interval_owner_ID; mass_state_ID; mass_entry_event_ID; mass_exit_event_ID; mass_split_event_ID; mass_merge_event_ID; mass_addition_event_ID; mass_removal_event_ID; mass_parent_child_lineage_ID; mass_integral_mode; mass_instrument_ID; mass_algorithm_version; mass_integral_raw_kg_s; mass_integral_report_ID; mass_integral_applied_correction_state_ID; mass_sample_ID; mass_sample_correction_mode; mass_gross_sample_kg; mass_holder_tare_sample_kg; mass_holder_ID; mass_calibration_correction_kg; mass_zero_correction_kg; net_mass_sample_kg; net_mass_i_kg; net_mass_i_plus1_kg; mass_raw_time_UTC_s; mass_clock_offset_s; mass_response_lag_s; mass_time_alignment_mode; mass_effective_time_s; mass_effective_time_i_s; mass_effective_time_i_plus1_s; mass_sample_calibration_ID; mass_sample_zero_ID; mass_time_reference_ID; mass_declared_max_interval_s; mass_observed_interval_s; mass_gap_start_UTC; mass_gap_end_UTC; mass_gap_resolution_ID; mass_qualification_ID; mass_reference_instrument_ID; mass_reference_calibration_ID; mass_reference_zero_ID; mass_reference_time_ID; mass_known_challenge_kg; mass_known_challenge_time_s; mass_reference_integral_kg_s; mass_heldout_recovery_record_ID; mass_qualification_acceptance_ID; mass_qualification_uncertainty_ID; mass_reconstruction_qualification_ID; mass_membership_partition_ID; J_p_u; treatment_attachment_mode; treatment_preparation_ID; treatment_preparation_window_ID; treatment_provider_h_x; treatment_new_carried_h_x; treatment_new_direct_h_x; treatment_old_carried_h_x; treatment_old_direct_h_x; attributed_n_h; source_n; absence_evidence_ID; uncertainty_record_ID | 读取原供应连接区间、登记、会话记录及实际端点预留，同步起止时钟，保留完整失败、未用区间及独立供应原生分母阶段记录。保留本地内含资产来源证明，不凭供应商名称推断。 | 连接h; 端点*s; 原生阶段活动/D; 有类型 x 单位 | 每实际事件、区间及修订 | 完整原来源窗口及全部历史修订 | 实际场址供应口及每实际受益对象 | 每参考流 | 原始记录、有效校准时钟缺口及签署来源未发生责任证据; 应用 network_method |
| cp_capture | digital | capture_in | 原始实测来源台账 | ledger_ID; record_ID; source_ID; pool_ID; version; Q; frame_ID; capture_window_ID; n_frame; D_frame; n_stage; D_stage; B_stage_x; stage_native_unit; exchange_unit_x; actual_no_frame_resource_x; FOV_map_ID; polygon_vertices_m; FOV_union_m2_seconds_h; direct_n_h; shared_n; d_h; all_d; N_frame_h; V_exact_h_x; embedded_asset_ID; included_stage_ID; excluded_stage_ID; clock_ID; core_raw_x; z_m_x; D_m; original_source_extent; object_ID; stage_ID; event_ID; owner_ID; external_raw_h_x; exact_owner_raw_h_x; W_i_x; I_i_x; job_direct_raw_h_x; treatment_direct_raw_h_x; job_carried_h_x; treatment_carried_h_x; source_stage_interval_owner_key; job_delta_h_x; treatment_delta_h_x; destination_class; original_ID; consignment_ID; portion_ID; source_mode; attribution_level; assigned_n; assigned_scope; assigned_unit; assigned_layer_proof_ID; included_layers; n_s; D_s; B_s; n_s_unit; D_s_unit; payload_kg; loaded_km; empty_km; powered_seconds; idle_h; capacity_basis; binding_capacity_proof_ID; bay_geometry_record_ID; technical_payload_record_ID; reservation_freeze_ID; reserved_capacity_child; d_source_consignment; all_d_source; d_consignment_event; all_d_consignment; d_event_owner; all_d_event; a_source_consignment; a_consignment_event; a_event_owner; q_h; T_loaded_h; T_empty_h; T_idle_h; zero_child_proof_ID; measured_manual_resource_ID; weigh_mode; cargo_set_ID; cargo_component_ID; cargo_component_state; cargo_weigh_UTC; cargo_gross_kg; cargo_scale_ID; cargo_calibration_ID; cargo_zero_record_ID; external_holder_ID; external_holder_tare_kg; external_holder_tare_time_UTC; external_holder_tare_scale_ID; external_holder_tare_calibration_ID; external_holder_tare_zero_ID; no_holder_proof_ID; M_cargo_kg; vehicle_ID; loaded_weigh_time_UTC; operating_tare_weigh_time_UTC; vehicle_loaded_total_kg; vehicle_operating_tare_kg; loaded_scale_ID; loaded_scale_calibration_ID; loaded_scale_zero_ID; operating_tare_scale_ID; operating_tare_scale_calibration_ID; operating_tare_scale_zero_ID; loaded_fixed_configuration_ID; tare_fixed_configuration_ID; fixed_base_equivalence_proof_ID; noncargo_component_ID; noncargo_component_class; noncargo_component_loaded_time_kg; noncargo_component_tare_time_kg; noncargo_component_measurement_ID; noncargo_component_state_ID; noncargo_loaded_time_kg; noncargo_tare_time_kg; delta_noncargo_kg; provider_matched_component_ID; provider_excluded_component_ID; matched_component_kg; excluded_component_kg; provider_payload_kg; excluded_loaded_kg; payload_residual_kg; payload_definition_ID; provider_original_pack_inclusion_ID; provider_travelling_carrier_inclusion_ID; cargo_partition_proof_ID; payload_uncertainty_record_ID; cargo_change_event_ID; asset_ID; physical_device_ID; model; BOM; actual_n_a_k; D_a_k; B_a_k_x; native_unit; already_raw_x; A_a; A_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new; f_old; V_new; V_old; delta; surface_ID; level_ID; excluded_polygons_m; surface_area_m2; geometry_instrument_ID; geometry_calibration_ID; reservation_ID; reserved_area_m2; reserved_interval_h; device_interval_s; direct_device_h; shared_device_h; reserved_device_seconds; all_reserved_device_seconds; expected_history_ID; actual_history_ID; original_goods_transfer_ID; asset_row_ID; matching_asset_set_r; row_membership_proof_ID; carrier_ID; parent_ID; attempt_ID; return_ID; completion_proof_ID; source_stage_mode; native_n_k; native_D_k; B_k_x; dispatch_gross_kg; dispatch_tare_kg; D_g; D_g_h; actual_target_portion_kg; all_original_portion_kg; receiver_gross_kg; receiver_tare_kg; R_g; U_p; completed_U_child_kg; all_completed_U_kg; mean_interval_portion_kg; residence_seconds; portion_kg_seconds_child; all_portion_kg_seconds; reserved_capacity_seconds_child; all_reserved_capacity_seconds; actual_assigned_n; opening_held; actual_discarded_kg; actual_returned_waste_kg; dispatched_kg; sample_exit_kg; confirmed_missing_kg; independent_state_change_kg; observed_held_close; predicted_held_close; held_residual; retained_portion_ID; endpoint_start_gross; endpoint_start_tare; endpoint_end_gross; endpoint_end_tare; start_net; end_net; endpoint_time_ID; endpoint_scale_ID; endpoint_calibration_ID; endpoint_zero_ID; event_free_proof_ID; independent_close_record_ID; holder_ID; admission_BOM_ID; treatment_raw_h_x; D_tool_h; D_pack_h; mass_interval_ID; mass_interval_start_UTC; mass_interval_end_UTC; mass_interval_start_time_s; mass_interval_end_time_s; mass_interval_source_ID; mass_interval_consignment_ID; mass_interval_carrier_ID; mass_interval_owner_ID; mass_state_ID; mass_entry_event_ID; mass_exit_event_ID; mass_split_event_ID; mass_merge_event_ID; mass_addition_event_ID; mass_removal_event_ID; mass_parent_child_lineage_ID; mass_integral_mode; mass_instrument_ID; mass_algorithm_version; mass_integral_raw_kg_s; mass_integral_report_ID; mass_integral_applied_correction_state_ID; mass_sample_ID; mass_sample_correction_mode; mass_gross_sample_kg; mass_holder_tare_sample_kg; mass_holder_ID; mass_calibration_correction_kg; mass_zero_correction_kg; net_mass_sample_kg; net_mass_i_kg; net_mass_i_plus1_kg; mass_raw_time_UTC_s; mass_clock_offset_s; mass_response_lag_s; mass_time_alignment_mode; mass_effective_time_s; mass_effective_time_i_s; mass_effective_time_i_plus1_s; mass_sample_calibration_ID; mass_sample_zero_ID; mass_time_reference_ID; mass_declared_max_interval_s; mass_observed_interval_s; mass_gap_start_UTC; mass_gap_end_UTC; mass_gap_resolution_ID; mass_qualification_ID; mass_reference_instrument_ID; mass_reference_calibration_ID; mass_reference_zero_ID; mass_reference_time_ID; mass_known_challenge_kg; mass_known_challenge_time_s; mass_reference_integral_kg_s; mass_heldout_recovery_record_ID; mass_qualification_acceptance_ID; mass_qualification_uncertainty_ID; mass_reconstruction_qualification_ID; mass_membership_partition_ID; J_p_u; treatment_attachment_mode; treatment_preparation_ID; treatment_preparation_window_ID; treatment_provider_h_x; treatment_new_carried_h_x; treatment_new_direct_h_x; treatment_old_carried_h_x; treatment_old_direct_h_x; attributed_n_h; source_n; calibration_ID; absence_evidence_ID; uncertainty_record_ID | 保留实际原帧身份、窗口、来源原生计数及无帧资源阶段。采集前实测摄像机视场多边形、时间、遮挡及全受益空预留映射，依据真实来源验证空间覆盖、同步帧时钟、频率和缺口。取得完整原生供应帧阶段证据，不能将名义帧率乘小时当观测帧。 | 实际帧计数; m2*s; s; 原生阶段活动/D; 有类型 x 单位 | 每实际事件、区间及修订 | 完整原来源窗口及全部历史修订 | 实际场址供应口及每实际受益对象 | 每参考流 | 原始记录、有效校准时钟缺口及签署来源未发生责任证据; 应用 capture_method |
| cp_storage | digital | storage_in | 原始实测来源台账 | ledger_ID; record_ID; source_ID; pool_ID; version; Q; packet_ID; capture_window_ID; original_capture_owner_map_ID; storage_interval_ID; retained_bytes; retention_seconds; byte_unit; G_source; G_store_h; reserved_storage_bytes_seconds; n_stage; D_stage; B_stage_x; stage_native_unit; exchange_unit_x; actual_idle_raw_x; direct_n_h; shared_n; d_h; all_d; V_exact_h_x; embedded_asset_ID; included_stage_ID; excluded_stage_ID; clock_ID; core_raw_x; z_m_x; D_m; original_source_extent; object_ID; stage_ID; event_ID; owner_ID; external_raw_h_x; exact_owner_raw_h_x; W_i_x; I_i_x; job_direct_raw_h_x; treatment_direct_raw_h_x; job_carried_h_x; treatment_carried_h_x; source_stage_interval_owner_key; job_delta_h_x; treatment_delta_h_x; destination_class; original_ID; consignment_ID; portion_ID; source_mode; attribution_level; assigned_n; assigned_scope; assigned_unit; assigned_layer_proof_ID; included_layers; n_s; D_s; B_s; n_s_unit; D_s_unit; payload_kg; loaded_km; empty_km; powered_seconds; idle_h; capacity_basis; binding_capacity_proof_ID; bay_geometry_record_ID; technical_payload_record_ID; reservation_freeze_ID; reserved_capacity_child; d_source_consignment; all_d_source; d_consignment_event; all_d_consignment; d_event_owner; all_d_event; a_source_consignment; a_consignment_event; a_event_owner; q_h; T_loaded_h; T_empty_h; T_idle_h; zero_child_proof_ID; measured_manual_resource_ID; weigh_mode; cargo_set_ID; cargo_component_ID; cargo_component_state; cargo_weigh_UTC; cargo_gross_kg; cargo_scale_ID; cargo_calibration_ID; cargo_zero_record_ID; external_holder_ID; external_holder_tare_kg; external_holder_tare_time_UTC; external_holder_tare_scale_ID; external_holder_tare_calibration_ID; external_holder_tare_zero_ID; no_holder_proof_ID; M_cargo_kg; vehicle_ID; loaded_weigh_time_UTC; operating_tare_weigh_time_UTC; vehicle_loaded_total_kg; vehicle_operating_tare_kg; loaded_scale_ID; loaded_scale_calibration_ID; loaded_scale_zero_ID; operating_tare_scale_ID; operating_tare_scale_calibration_ID; operating_tare_scale_zero_ID; loaded_fixed_configuration_ID; tare_fixed_configuration_ID; fixed_base_equivalence_proof_ID; noncargo_component_ID; noncargo_component_class; noncargo_component_loaded_time_kg; noncargo_component_tare_time_kg; noncargo_component_measurement_ID; noncargo_component_state_ID; noncargo_loaded_time_kg; noncargo_tare_time_kg; delta_noncargo_kg; provider_matched_component_ID; provider_excluded_component_ID; matched_component_kg; excluded_component_kg; provider_payload_kg; excluded_loaded_kg; payload_residual_kg; payload_definition_ID; provider_original_pack_inclusion_ID; provider_travelling_carrier_inclusion_ID; cargo_partition_proof_ID; payload_uncertainty_record_ID; cargo_change_event_ID; asset_ID; physical_device_ID; model; BOM; actual_n_a_k; D_a_k; B_a_k_x; native_unit; already_raw_x; A_a; A_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new; f_old; V_new; V_old; delta; surface_ID; level_ID; polygon_vertices_m; excluded_polygons_m; surface_area_m2; geometry_instrument_ID; geometry_calibration_ID; reservation_ID; reserved_area_m2; reserved_interval_h; device_interval_s; direct_device_h; shared_device_h; reserved_device_seconds; all_reserved_device_seconds; expected_history_ID; actual_history_ID; original_goods_transfer_ID; asset_row_ID; matching_asset_set_r; row_membership_proof_ID; carrier_ID; parent_ID; attempt_ID; return_ID; completion_proof_ID; source_stage_mode; native_n_k; native_D_k; B_k_x; dispatch_gross_kg; dispatch_tare_kg; D_g; D_g_h; actual_target_portion_kg; all_original_portion_kg; receiver_gross_kg; receiver_tare_kg; R_g; U_p; completed_U_child_kg; all_completed_U_kg; mean_interval_portion_kg; residence_seconds; portion_kg_seconds_child; all_portion_kg_seconds; reserved_capacity_seconds_child; all_reserved_capacity_seconds; actual_assigned_n; opening_held; actual_discarded_kg; actual_returned_waste_kg; dispatched_kg; sample_exit_kg; confirmed_missing_kg; independent_state_change_kg; observed_held_close; predicted_held_close; held_residual; retained_portion_ID; endpoint_start_gross; endpoint_start_tare; endpoint_end_gross; endpoint_end_tare; start_net; end_net; endpoint_time_ID; endpoint_scale_ID; endpoint_calibration_ID; endpoint_zero_ID; event_free_proof_ID; independent_close_record_ID; holder_ID; admission_BOM_ID; treatment_raw_h_x; D_tool_h; D_pack_h; mass_interval_ID; mass_interval_start_UTC; mass_interval_end_UTC; mass_interval_start_time_s; mass_interval_end_time_s; mass_interval_source_ID; mass_interval_consignment_ID; mass_interval_carrier_ID; mass_interval_owner_ID; mass_state_ID; mass_entry_event_ID; mass_exit_event_ID; mass_split_event_ID; mass_merge_event_ID; mass_addition_event_ID; mass_removal_event_ID; mass_parent_child_lineage_ID; mass_integral_mode; mass_instrument_ID; mass_algorithm_version; mass_integral_raw_kg_s; mass_integral_report_ID; mass_integral_applied_correction_state_ID; mass_sample_ID; mass_sample_correction_mode; mass_gross_sample_kg; mass_holder_tare_sample_kg; mass_holder_ID; mass_calibration_correction_kg; mass_zero_correction_kg; net_mass_sample_kg; net_mass_i_kg; net_mass_i_plus1_kg; mass_raw_time_UTC_s; mass_clock_offset_s; mass_response_lag_s; mass_time_alignment_mode; mass_effective_time_s; mass_effective_time_i_s; mass_effective_time_i_plus1_s; mass_sample_calibration_ID; mass_sample_zero_ID; mass_time_reference_ID; mass_declared_max_interval_s; mass_observed_interval_s; mass_gap_start_UTC; mass_gap_end_UTC; mass_gap_resolution_ID; mass_qualification_ID; mass_reference_instrument_ID; mass_reference_calibration_ID; mass_reference_zero_ID; mass_reference_time_ID; mass_known_challenge_kg; mass_known_challenge_time_s; mass_reference_integral_kg_s; mass_heldout_recovery_record_ID; mass_qualification_acceptance_ID; mass_qualification_uncertainty_ID; mass_reconstruction_qualification_ID; mass_membership_partition_ID; J_p_u; treatment_attachment_mode; treatment_preparation_ID; treatment_preparation_window_ID; treatment_provider_h_x; treatment_new_carried_h_x; treatment_new_direct_h_x; treatment_old_carried_h_x; treatment_old_direct_h_x; attributed_n_h; source_n; calibration_ID; absence_evidence_ID; uncertainty_record_ID | 从原始日志测实际数据包字节及保留区间端点，保留删除、覆盖、重试、缺口及原采集映射，并有独立空闲容量预留证据；验证十进制二进制单位、时钟及真实供应参考。 | 字节; s; GB*h; 原生阶段活动/D; 有类型 x 单位 | 每实际事件、区间及修订 | 完整原来源窗口及全部历史修订 | 实际场址供应口及每实际受益对象 | 每参考流 | 原始记录、有效校准时钟缺口及签署来源未发生责任证据; 应用 storage_method |
| cp_clean | cleaning | cleaning_in | 原始实测来源台账 | ledger_ID; record_ID; source_ID; pool_ID; version; Q; clean_job_ID; reservation_ID; reservation_freeze_ID; polygon_vertices_m; reserved_m2_h; D_clean; q_clean_h; R_clean_h; worked_m2; completed_m2; attempt_ID; stage_ID; n_stage; D_stage; B_stage_x; stage_native_unit; exchange_unit_x; B_clean_unassigned_x; V_exact_h_x; V_clean_h_x; direct_n_h; shared_n; d_h; all_d; assigned_n; assigned_scope; assigned_layer_proof_ID; included_stage_ID; excluded_stage_ID; core_raw_x; z_m_x; D_m; original_source_extent; object_ID; event_ID; owner_ID; external_raw_h_x; exact_owner_raw_h_x; W_i_x; I_i_x; job_direct_raw_h_x; treatment_direct_raw_h_x; job_carried_h_x; treatment_carried_h_x; source_stage_interval_owner_key; job_delta_h_x; treatment_delta_h_x; destination_class; original_ID; consignment_ID; portion_ID; source_mode; attribution_level; assigned_unit; included_layers; n_s; D_s; B_s; n_s_unit; D_s_unit; payload_kg; loaded_km; empty_km; powered_seconds; idle_h; capacity_basis; binding_capacity_proof_ID; bay_geometry_record_ID; technical_payload_record_ID; reserved_capacity_child; d_source_consignment; all_d_source; d_consignment_event; all_d_consignment; d_event_owner; all_d_event; a_source_consignment; a_consignment_event; a_event_owner; q_h; T_loaded_h; T_empty_h; T_idle_h; zero_child_proof_ID; measured_manual_resource_ID; weigh_mode; cargo_set_ID; cargo_component_ID; cargo_component_state; cargo_weigh_UTC; cargo_gross_kg; cargo_scale_ID; cargo_calibration_ID; cargo_zero_record_ID; external_holder_ID; external_holder_tare_kg; external_holder_tare_time_UTC; external_holder_tare_scale_ID; external_holder_tare_calibration_ID; external_holder_tare_zero_ID; no_holder_proof_ID; M_cargo_kg; vehicle_ID; loaded_weigh_time_UTC; operating_tare_weigh_time_UTC; vehicle_loaded_total_kg; vehicle_operating_tare_kg; loaded_scale_ID; loaded_scale_calibration_ID; loaded_scale_zero_ID; operating_tare_scale_ID; operating_tare_scale_calibration_ID; operating_tare_scale_zero_ID; loaded_fixed_configuration_ID; tare_fixed_configuration_ID; fixed_base_equivalence_proof_ID; noncargo_component_ID; noncargo_component_class; noncargo_component_loaded_time_kg; noncargo_component_tare_time_kg; noncargo_component_measurement_ID; noncargo_component_state_ID; noncargo_loaded_time_kg; noncargo_tare_time_kg; delta_noncargo_kg; provider_matched_component_ID; provider_excluded_component_ID; matched_component_kg; excluded_component_kg; provider_payload_kg; excluded_loaded_kg; payload_residual_kg; payload_definition_ID; provider_original_pack_inclusion_ID; provider_travelling_carrier_inclusion_ID; cargo_partition_proof_ID; payload_uncertainty_record_ID; cargo_change_event_ID; asset_ID; physical_device_ID; model; BOM; actual_n_a_k; D_a_k; B_a_k_x; native_unit; already_raw_x; A_a; A_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new; f_old; V_new; V_old; delta; surface_ID; level_ID; excluded_polygons_m; surface_area_m2; geometry_instrument_ID; geometry_calibration_ID; reserved_area_m2; reserved_interval_h; device_interval_s; direct_device_h; shared_device_h; reserved_device_seconds; all_reserved_device_seconds; expected_history_ID; actual_history_ID; original_goods_transfer_ID; asset_row_ID; matching_asset_set_r; row_membership_proof_ID; carrier_ID; parent_ID; return_ID; completion_proof_ID; source_stage_mode; native_n_k; native_D_k; B_k_x; dispatch_gross_kg; dispatch_tare_kg; D_g; D_g_h; actual_target_portion_kg; all_original_portion_kg; receiver_gross_kg; receiver_tare_kg; R_g; U_p; completed_U_child_kg; all_completed_U_kg; mean_interval_portion_kg; residence_seconds; portion_kg_seconds_child; all_portion_kg_seconds; reserved_capacity_seconds_child; all_reserved_capacity_seconds; actual_assigned_n; opening_held; actual_discarded_kg; actual_returned_waste_kg; dispatched_kg; sample_exit_kg; confirmed_missing_kg; independent_state_change_kg; observed_held_close; predicted_held_close; held_residual; retained_portion_ID; endpoint_start_gross; endpoint_start_tare; endpoint_end_gross; endpoint_end_tare; start_net; end_net; endpoint_time_ID; endpoint_scale_ID; endpoint_calibration_ID; endpoint_zero_ID; event_free_proof_ID; independent_close_record_ID; holder_ID; admission_BOM_ID; treatment_raw_h_x; D_tool_h; D_pack_h; mass_interval_ID; mass_interval_start_UTC; mass_interval_end_UTC; mass_interval_start_time_s; mass_interval_end_time_s; mass_interval_source_ID; mass_interval_consignment_ID; mass_interval_carrier_ID; mass_interval_owner_ID; mass_state_ID; mass_entry_event_ID; mass_exit_event_ID; mass_split_event_ID; mass_merge_event_ID; mass_addition_event_ID; mass_removal_event_ID; mass_parent_child_lineage_ID; mass_integral_mode; mass_instrument_ID; mass_algorithm_version; mass_integral_raw_kg_s; mass_integral_report_ID; mass_integral_applied_correction_state_ID; mass_sample_ID; mass_sample_correction_mode; mass_gross_sample_kg; mass_holder_tare_sample_kg; mass_holder_ID; mass_calibration_correction_kg; mass_zero_correction_kg; net_mass_sample_kg; net_mass_i_kg; net_mass_i_plus1_kg; mass_raw_time_UTC_s; mass_clock_offset_s; mass_response_lag_s; mass_time_alignment_mode; mass_effective_time_s; mass_effective_time_i_s; mass_effective_time_i_plus1_s; mass_sample_calibration_ID; mass_sample_zero_ID; mass_time_reference_ID; mass_declared_max_interval_s; mass_observed_interval_s; mass_gap_start_UTC; mass_gap_end_UTC; mass_gap_resolution_ID; mass_qualification_ID; mass_reference_instrument_ID; mass_reference_calibration_ID; mass_reference_zero_ID; mass_reference_time_ID; mass_known_challenge_kg; mass_known_challenge_time_s; mass_reference_integral_kg_s; mass_heldout_recovery_record_ID; mass_qualification_acceptance_ID; mass_qualification_uncertainty_ID; mass_reconstruction_qualification_ID; mass_membership_partition_ID; J_p_u; treatment_attachment_mode; treatment_preparation_ID; treatment_preparation_window_ID; treatment_provider_h_x; treatment_new_carried_h_x; treatment_new_direct_h_x; treatment_old_carried_h_x; treatment_old_direct_h_x; attributed_n_h; source_n; calibration_ID; clock_ID; absence_evidence_ID; uncertainty_record_ID | 预约时按米测真实原预留水平地面多边形，冻结全用途预留 m2 映射。读取真实原合同及每尝试、中止阶段时钟活动、实际 n/B/D 来源范围、独立已作业和已完成 m2、完整化学品水设备载体证据。不能替用完成面积、仅发票或猜未发生。 | 预留、作业、完成 m2 分别记录; m; s; 原生阶段活动/D; 有类型 x 单位 | 每实际事件、区间及修订 | 完整原来源窗口及全部历史修订 | 实际场址供应口及每实际受益对象 | 每参考流 | 原始记录、有效校准时钟缺口及签署来源未发生责任证据; 应用 clean_method |
| cp_sanitary | sanitary | sanitary_in | 原始实测来源台账 | ledger_ID; record_ID; source_ID; pool_ID; version; Q; occasion_ID; accesser_ID; ingress_UTC; egress_UTC; occasion_count; shift_ID; shift_arrival_UTC; shift_departure_UTC; purpose_freeze_ID; time_cell_ID; direct_or_reserved_purpose_seconds_h; direct_n_h; shared_n; d_h; all_d; J_san_h; n_stage; D_stage; B_stage_x; stage_native_unit; exchange_unit_x; V_exact_h_x; included_stage_ID; excluded_stage_ID; no_use_evidence_ID; missing_evidence_ID; core_raw_x; z_m_x; D_m; original_source_extent; object_ID; stage_ID; event_ID; owner_ID; external_raw_h_x; exact_owner_raw_h_x; W_i_x; I_i_x; job_direct_raw_h_x; treatment_direct_raw_h_x; job_carried_h_x; treatment_carried_h_x; source_stage_interval_owner_key; job_delta_h_x; treatment_delta_h_x; destination_class; original_ID; consignment_ID; portion_ID; source_mode; attribution_level; assigned_n; assigned_scope; assigned_unit; assigned_layer_proof_ID; included_layers; n_s; D_s; B_s; n_s_unit; D_s_unit; payload_kg; loaded_km; empty_km; powered_seconds; idle_h; capacity_basis; binding_capacity_proof_ID; bay_geometry_record_ID; technical_payload_record_ID; reservation_freeze_ID; reserved_capacity_child; d_source_consignment; all_d_source; d_consignment_event; all_d_consignment; d_event_owner; all_d_event; a_source_consignment; a_consignment_event; a_event_owner; q_h; T_loaded_h; T_empty_h; T_idle_h; zero_child_proof_ID; measured_manual_resource_ID; weigh_mode; cargo_set_ID; cargo_component_ID; cargo_component_state; cargo_weigh_UTC; cargo_gross_kg; cargo_scale_ID; cargo_calibration_ID; cargo_zero_record_ID; external_holder_ID; external_holder_tare_kg; external_holder_tare_time_UTC; external_holder_tare_scale_ID; external_holder_tare_calibration_ID; external_holder_tare_zero_ID; no_holder_proof_ID; M_cargo_kg; vehicle_ID; loaded_weigh_time_UTC; operating_tare_weigh_time_UTC; vehicle_loaded_total_kg; vehicle_operating_tare_kg; loaded_scale_ID; loaded_scale_calibration_ID; loaded_scale_zero_ID; operating_tare_scale_ID; operating_tare_scale_calibration_ID; operating_tare_scale_zero_ID; loaded_fixed_configuration_ID; tare_fixed_configuration_ID; fixed_base_equivalence_proof_ID; noncargo_component_ID; noncargo_component_class; noncargo_component_loaded_time_kg; noncargo_component_tare_time_kg; noncargo_component_measurement_ID; noncargo_component_state_ID; noncargo_loaded_time_kg; noncargo_tare_time_kg; delta_noncargo_kg; provider_matched_component_ID; provider_excluded_component_ID; matched_component_kg; excluded_component_kg; provider_payload_kg; excluded_loaded_kg; payload_residual_kg; payload_definition_ID; provider_original_pack_inclusion_ID; provider_travelling_carrier_inclusion_ID; cargo_partition_proof_ID; payload_uncertainty_record_ID; cargo_change_event_ID; asset_ID; physical_device_ID; model; BOM; actual_n_a_k; D_a_k; B_a_k_x; native_unit; already_raw_x; A_a; A_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new; f_old; V_new; V_old; delta; surface_ID; level_ID; polygon_vertices_m; excluded_polygons_m; surface_area_m2; geometry_instrument_ID; geometry_calibration_ID; reservation_ID; reserved_area_m2; reserved_interval_h; device_interval_s; direct_device_h; shared_device_h; reserved_device_seconds; all_reserved_device_seconds; expected_history_ID; actual_history_ID; original_goods_transfer_ID; asset_row_ID; matching_asset_set_r; row_membership_proof_ID; carrier_ID; parent_ID; attempt_ID; return_ID; completion_proof_ID; source_stage_mode; native_n_k; native_D_k; B_k_x; dispatch_gross_kg; dispatch_tare_kg; D_g; D_g_h; actual_target_portion_kg; all_original_portion_kg; receiver_gross_kg; receiver_tare_kg; R_g; U_p; completed_U_child_kg; all_completed_U_kg; mean_interval_portion_kg; residence_seconds; portion_kg_seconds_child; all_portion_kg_seconds; reserved_capacity_seconds_child; all_reserved_capacity_seconds; actual_assigned_n; opening_held; actual_discarded_kg; actual_returned_waste_kg; dispatched_kg; sample_exit_kg; confirmed_missing_kg; independent_state_change_kg; observed_held_close; predicted_held_close; held_residual; retained_portion_ID; endpoint_start_gross; endpoint_start_tare; endpoint_end_gross; endpoint_end_tare; start_net; end_net; endpoint_time_ID; endpoint_scale_ID; endpoint_calibration_ID; endpoint_zero_ID; event_free_proof_ID; independent_close_record_ID; holder_ID; admission_BOM_ID; treatment_raw_h_x; D_tool_h; D_pack_h; mass_interval_ID; mass_interval_start_UTC; mass_interval_end_UTC; mass_interval_start_time_s; mass_interval_end_time_s; mass_interval_source_ID; mass_interval_consignment_ID; mass_interval_carrier_ID; mass_interval_owner_ID; mass_state_ID; mass_entry_event_ID; mass_exit_event_ID; mass_split_event_ID; mass_merge_event_ID; mass_addition_event_ID; mass_removal_event_ID; mass_parent_child_lineage_ID; mass_integral_mode; mass_instrument_ID; mass_algorithm_version; mass_integral_raw_kg_s; mass_integral_report_ID; mass_integral_applied_correction_state_ID; mass_sample_ID; mass_sample_correction_mode; mass_gross_sample_kg; mass_holder_tare_sample_kg; mass_holder_ID; mass_calibration_correction_kg; mass_zero_correction_kg; net_mass_sample_kg; net_mass_i_kg; net_mass_i_plus1_kg; mass_raw_time_UTC_s; mass_clock_offset_s; mass_response_lag_s; mass_time_alignment_mode; mass_effective_time_s; mass_effective_time_i_s; mass_effective_time_i_plus1_s; mass_sample_calibration_ID; mass_sample_zero_ID; mass_time_reference_ID; mass_declared_max_interval_s; mass_observed_interval_s; mass_gap_start_UTC; mass_gap_end_UTC; mass_gap_resolution_ID; mass_qualification_ID; mass_reference_instrument_ID; mass_reference_calibration_ID; mass_reference_zero_ID; mass_reference_time_ID; mass_known_challenge_kg; mass_known_challenge_time_s; mass_reference_integral_kg_s; mass_heldout_recovery_record_ID; mass_qualification_acceptance_ID; mass_qualification_uncertainty_ID; mass_reconstruction_qualification_ID; mass_membership_partition_ID; J_p_u; treatment_attachment_mode; treatment_preparation_ID; treatment_preparation_window_ID; treatment_provider_h_x; treatment_new_carried_h_x; treatment_new_direct_h_x; treatment_old_carried_h_x; treatment_old_direct_h_x; attributed_n_h; source_n; calibration_ID; clock_ID; absence_evidence_ID; uncertainty_record_ID | 读取员工实际设施进入离开事件及同员工在岗班次到离，原始冻结全用途不重叠时间单元含其他用途空闲，实测完整窗口闭合。核实实际完整卫生来源原生 D 阶段，签署未用与观测缺失分开。 | 事件计数; s; 原生阶段活动/D; 有类型 x 单位 | 每实际事件、区间及修订 | 完整原来源窗口及全部历史修订 | 实际场址供应口及每实际受益对象 | 每参考流 | 原始记录、有效校准时钟缺口及签署来源未发生责任证据; 应用 sanitary_method |
| cp_freight | freight | loaded_transport; empty_transport; idle_transport | 原始实测来源台账 | ledger_ID; record_ID; source_ID; pool_ID; version; Q; stage_ID; destination_class; original_ID; consignment_ID; event_ID; owner_ID; portion_ID; source_mode; attribution_level; assigned_n; assigned_scope; assigned_unit; assigned_layer_proof_ID; included_layers; n_s; D_s; B_s; n_s_unit; D_s_unit; exchange_unit_x; payload_kg; loaded_km; empty_km; powered_seconds; idle_h; capacity_basis; binding_capacity_proof_ID; bay_geometry_record_ID; technical_payload_record_ID; reservation_freeze_ID; reserved_capacity_child; d_source_consignment; all_d_source; d_consignment_event; all_d_consignment; d_event_owner; all_d_event; a_source_consignment; a_consignment_event; a_event_owner; q_h; T_loaded_h; T_empty_h; T_idle_h; zero_child_proof_ID; measured_manual_resource_ID; weigh_mode; cargo_set_ID; cargo_component_ID; cargo_component_state; cargo_weigh_UTC; cargo_gross_kg; cargo_scale_ID; cargo_calibration_ID; cargo_zero_record_ID; external_holder_ID; external_holder_tare_kg; external_holder_tare_time_UTC; external_holder_tare_scale_ID; external_holder_tare_calibration_ID; external_holder_tare_zero_ID; no_holder_proof_ID; M_cargo_kg; vehicle_ID; loaded_weigh_time_UTC; operating_tare_weigh_time_UTC; vehicle_loaded_total_kg; vehicle_operating_tare_kg; loaded_scale_ID; loaded_scale_calibration_ID; loaded_scale_zero_ID; operating_tare_scale_ID; operating_tare_scale_calibration_ID; operating_tare_scale_zero_ID; loaded_fixed_configuration_ID; tare_fixed_configuration_ID; fixed_base_equivalence_proof_ID; noncargo_component_ID; noncargo_component_class; noncargo_component_loaded_time_kg; noncargo_component_tare_time_kg; noncargo_component_measurement_ID; noncargo_component_state_ID; noncargo_loaded_time_kg; noncargo_tare_time_kg; delta_noncargo_kg; provider_matched_component_ID; provider_excluded_component_ID; matched_component_kg; excluded_component_kg; provider_payload_kg; excluded_loaded_kg; payload_residual_kg; payload_definition_ID; provider_original_pack_inclusion_ID; provider_travelling_carrier_inclusion_ID; cargo_partition_proof_ID; payload_uncertainty_record_ID; cargo_change_event_ID; core_raw_x; z_m_x; D_m; original_source_extent; object_ID; external_raw_h_x; exact_owner_raw_h_x; W_i_x; I_i_x; job_direct_raw_h_x; treatment_direct_raw_h_x; job_carried_h_x; treatment_carried_h_x; source_stage_interval_owner_key; job_delta_h_x; treatment_delta_h_x; attributed_n_h; source_n; calibration_ID; clock_ID; absence_evidence_ID; uncertainty_record_ID | 记录真实行程路线定位、路段时钟、独立载荷毛皮重和随车对象定义、车辆货厢容量资格及每来源运单事件责任层的出发前全责任预留。用校准时钟秤观测载货空驶动力静止、真实已含供应原生阶段及准确已分范围数量。包内移动保留链接核对，不在此再展开。 每实际载荷集合、时间、路段只采 transport_method 的 cargo_object_set 或 vehicle_difference 一个模式，记录各指定真实配对数值、组件集、来源接收状态时间秤校准零检、独立实测带符号非货物差、固定基础配置证明、供应匹配和排除实际组件 kg 及独立 M_cargo 闭合。包装随车载具仍是货物，原组件不是外皮重。模式、供应基准未知或配对观测缺失均不完整。 | kg; km; s; t*km; vehicle*km; vehicle*h; 容量 kg; 比值; 原生阶段活动/D; 有类型 x 单位 | 每真实路段、载荷集变化、配对称量、预留及修订 | 完整原来源窗口及全部历史修订 | 实际场址供应口及每实际受益对象 | 每参考流 | 原始记录、有效校准时钟缺口及签署来源未发生责任证据; 应用 transport_method |
| cp_waste | waste | tool_waste; packaging_waste | 原始实测来源台账 | ledger_ID; record_ID; source_ID; pool_ID; version; Q; carrier_ID; portion_ID; parent_ID; event_ID; owner_ID; consignment_ID; attempt_ID; return_ID; completion_proof_ID; source_stage_mode; native_n_k; native_D_k; B_k_x; native_unit; exchange_unit_x; dispatch_gross_kg; dispatch_tare_kg; D_g; D_g_h; actual_target_portion_kg; all_original_portion_kg; receiver_gross_kg; receiver_tare_kg; R_g; U_p; completed_U_child_kg; all_completed_U_kg; mean_interval_portion_kg; residence_seconds; portion_kg_seconds_child; all_portion_kg_seconds; reserved_capacity_seconds_child; all_reserved_capacity_seconds; actual_assigned_n; assigned_scope; assigned_layer_proof_ID; included_layers; opening_held; actual_discarded_kg; actual_returned_waste_kg; dispatched_kg; sample_exit_kg; confirmed_missing_kg; independent_state_change_kg; observed_held_close; predicted_held_close; held_residual; retained_portion_ID; endpoint_start_gross; endpoint_start_tare; endpoint_end_gross; endpoint_end_tare; start_net; end_net; endpoint_time_ID; endpoint_scale_ID; endpoint_calibration_ID; endpoint_zero_ID; event_free_proof_ID; independent_close_record_ID; holder_ID; admission_BOM_ID; treatment_raw_h_x; D_tool_h; D_pack_h; mass_interval_ID; mass_interval_start_UTC; mass_interval_end_UTC; mass_interval_start_time_s; mass_interval_end_time_s; mass_interval_source_ID; mass_interval_consignment_ID; mass_interval_carrier_ID; mass_interval_owner_ID; mass_state_ID; mass_entry_event_ID; mass_exit_event_ID; mass_split_event_ID; mass_merge_event_ID; mass_addition_event_ID; mass_removal_event_ID; mass_parent_child_lineage_ID; mass_integral_mode; mass_instrument_ID; mass_algorithm_version; mass_integral_raw_kg_s; mass_integral_report_ID; mass_integral_applied_correction_state_ID; mass_sample_ID; mass_sample_correction_mode; mass_gross_sample_kg; mass_holder_tare_sample_kg; mass_holder_ID; mass_calibration_correction_kg; mass_zero_correction_kg; net_mass_sample_kg; net_mass_i_kg; net_mass_i_plus1_kg; mass_raw_time_UTC_s; mass_clock_offset_s; mass_response_lag_s; mass_time_alignment_mode; mass_effective_time_s; mass_effective_time_i_s; mass_effective_time_i_plus1_s; mass_sample_calibration_ID; mass_sample_zero_ID; mass_time_reference_ID; mass_declared_max_interval_s; mass_observed_interval_s; mass_gap_start_UTC; mass_gap_end_UTC; mass_gap_resolution_ID; mass_qualification_ID; mass_reference_instrument_ID; mass_reference_calibration_ID; mass_reference_zero_ID; mass_reference_time_ID; mass_known_challenge_kg; mass_known_challenge_time_s; mass_reference_integral_kg_s; mass_heldout_recovery_record_ID; mass_qualification_acceptance_ID; mass_qualification_uncertainty_ID; mass_reconstruction_qualification_ID; mass_membership_partition_ID; J_p_u; treatment_attachment_mode; treatment_preparation_ID; treatment_preparation_window_ID; source_stage_interval_owner_key; treatment_carried_h_x; treatment_direct_raw_h_x; treatment_provider_h_x; treatment_new_carried_h_x; treatment_new_direct_h_x; treatment_old_carried_h_x; treatment_old_direct_h_x; treatment_delta_h_x; pack_ID; component_ID; original_ID; current_state; component_vector_ID; native_pack_D; source_conservation_ID; pack_open; pack_received; pack_returned; pack_internal_in; pack_customer_out; pack_supplier_out; pack_internal_out; pack_dispatched; pack_sample; pack_missing; pack_state_change; pack_observed_close; packaging_predicted_close; pack_residual; core_raw_x; z_m_x; D_m; original_source_extent; object_ID; stage_ID; external_raw_h_x; exact_owner_raw_h_x; W_i_x; I_i_x; job_direct_raw_h_x; job_carried_h_x; job_delta_h_x; destination_class; source_mode; attribution_level; assigned_n; assigned_unit; n_s; D_s; B_s; n_s_unit; D_s_unit; payload_kg; loaded_km; empty_km; powered_seconds; idle_h; capacity_basis; binding_capacity_proof_ID; bay_geometry_record_ID; technical_payload_record_ID; reservation_freeze_ID; reserved_capacity_child; d_source_consignment; all_d_source; d_consignment_event; all_d_consignment; d_event_owner; all_d_event; a_source_consignment; a_consignment_event; a_event_owner; q_h; T_loaded_h; T_empty_h; T_idle_h; zero_child_proof_ID; measured_manual_resource_ID; weigh_mode; cargo_set_ID; cargo_component_ID; cargo_component_state; cargo_weigh_UTC; cargo_gross_kg; cargo_scale_ID; cargo_calibration_ID; cargo_zero_record_ID; external_holder_ID; external_holder_tare_kg; external_holder_tare_time_UTC; external_holder_tare_scale_ID; external_holder_tare_calibration_ID; external_holder_tare_zero_ID; no_holder_proof_ID; M_cargo_kg; vehicle_ID; loaded_weigh_time_UTC; operating_tare_weigh_time_UTC; vehicle_loaded_total_kg; vehicle_operating_tare_kg; loaded_scale_ID; loaded_scale_calibration_ID; loaded_scale_zero_ID; operating_tare_scale_ID; operating_tare_scale_calibration_ID; operating_tare_scale_zero_ID; loaded_fixed_configuration_ID; tare_fixed_configuration_ID; fixed_base_equivalence_proof_ID; noncargo_component_ID; noncargo_component_class; noncargo_component_loaded_time_kg; noncargo_component_tare_time_kg; noncargo_component_measurement_ID; noncargo_component_state_ID; noncargo_loaded_time_kg; noncargo_tare_time_kg; delta_noncargo_kg; provider_matched_component_ID; provider_excluded_component_ID; matched_component_kg; excluded_component_kg; provider_payload_kg; excluded_loaded_kg; payload_residual_kg; payload_definition_ID; provider_original_pack_inclusion_ID; provider_travelling_carrier_inclusion_ID; cargo_partition_proof_ID; payload_uncertainty_record_ID; cargo_change_event_ID; attributed_n_h; source_n; calibration_ID; clock_ID; absence_evidence_ID; uncertainty_record_ID | 每次实际来源发运用有身份校准天平测毛皮重，保留当时零检及容器身份组成；独立取得接收方预处理秤、时间、毛皮重及完整处理部分证明。独立观测不重叠初末库存、无事件保留部分端点重量，各端点独立秤校准零检皮重，并独立称期末合计。跟踪原钳包装碎片退回谱系及每层真实完整、部分、入口前来源时钟原生参考，部分阶段使用实际时间加权部分质量；保留所有载体退回移动。接收方签署准入须覆盖实际载体完整状态组成及处理，不是只有许可证或照片。 每真实部分阶段的部分区间，独立采校准毛皮重或有证明已修正净质量时间样本、完整对齐边界及进出加入移除拆合托具事件。按 waste_method 只选并验证连续仪器积分或样本梯形模式，保留实际已知质量动态试验、参考积分、留出恢复、响应滞后、频率缺口不确定度证据；质量区间及 kg*s 归属覆盖全部剩余分配层。库存核对端点或一次入口重不能替代阶段轨迹。另采 treatment_attachment_mode 及准确来源键：正历史 D 承载向量或真实 D0 直接原生原始资源，含准备窗口、自身原生 n/D 及固定全责任映射，不造 kg、接收方、载体。保留完整原新旧路径替换历史。 | 载体 kg; 原件计数核对; 端点 kg; kg*s; 容量*s; 比值; 原生阶段活动/D; 有类型 x 单位 | 每真实质量样本、积分区间及进出拆合、来源阶段、发运退回、接收处理事件及修订 | 完整原来源窗口及全部历史修订 | 实际场址供应口及每实际受益对象 | 每参考流 | 原始记录、有效校准时钟缺口及签署来源未发生责任证据; 应用 waste_method, packaging_stock |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_method | failed_plier; service_out | Q=count_distinct(final_valid original_ID)；N_F=count_distinct(current F original_ID)。累计实物事件以 unique(original_ID,event_ID) 独立计数。仅商品父件存在指至少一个未废弃商品子件实物仍在，观测0转1、1转0，不是子件数或完整配置。predicted_close=opening+received_entry+customer_return_entry+internal_in_entry-gross_departure-supplier_departure-internal_out_departure-condemnation_exit-confirmed_missing_exit；residual=observed_close-predicted_close，正为多出、负为短缺。进出只计真实父件转变一次；已离开原件不能因后续无移动 F/废弃再次离开。报废将实际余留子件转入待运废物，不是实物外运。部分或损坏退回可恢复父件存在，但绝不增加完整服务 Q。子件身份、状态、质量谱系、隔离、外部持有接收方及当前 S/F/T/O 分别保留；最终撤销验收不是实物退回。W/I、逐原件实际原生入场及 N_F0 证明依 original_owner。 | original_ID; child_ID; event_ID; state; recipient; responsibility; final_valid; Q; N_F; N_F_status; zero_failure_evidence_ID; W_i; I_i; B_goods_i; D_goods_i; W_F; opening; received_entry; customer_return_entry; internal_in_entry; gross_departure; supplier_departure; internal_out_departure; condemnation_exit; confirmed_missing_exit; observed_close; predicted_close; residual; original_pack_BOM; original_assembly_BOM; SKU; EAN; region; revision; lot; counter_transaction_ID; branch_ID; pool_ID; version | Q; N_F; 独立父件存在残差及完整配置 |  |
| power_method | electricity_in | 电表模式在每复位、换表、寄存器回卷或不连续、校准模式改变及相关父分表边界，将实际来源期间拆为不重叠 continuous_segment_ID。每段使用同一物理 meter_ID/register_ID，保留实测 segment_open_raw_kWh、segment_close_raw_kWh、端点 UTC、读数身份及有效端点校准。raw_plus_correction 模式：segment_open_cal_kWh=segment_open_raw_kWh+segment_open_correction_kWh，segment_close_cal_kWh=segment_close_raw_kWh+segment_close_correction_kWh；already_calibrated 模式直接保留真实端点值，不再修正。segment_import_kWh=segment_close_cal_kWh-segment_open_cal_kWh；q_kWh=sum_segments(segment_import_kWh)，覆盖完整不重叠来源。声明寄存器测入场电能，未解释负段或未知进出混合不完整，不能截成0。实际复位前末读、复位后初读分别属于旧段末及新段初；换表旧表末读、新表初读同样绑定两个不同段端点。它们是有时间和配置的真实 kWh 数值，不是跨不同寄存器追加的偏移量。不得用新表读数减旧表读数。核实边界、缺口未漏测且无重叠或重复；真实边界读数、覆盖缺失即不完整，不能凭校准标签或名义复位0推断。记录仪模式 q_kWh=sum(mean_W*delta_seconds)/3600000 覆盖其实际区间，与同来源同区间寄存器模式互斥，保留原时钟校准频率缺口。仅实测父表确实包含相同阶段且对齐区间时扣分表一次。独立设施照明来源按实际服务地面 m2*h，本地执行空闲设备来源按预留设备秒，使用 direct_method，保留全部失败关闭空闲。E_h=sum(attributed_kWh_h)，最终数量仅一次3.6*E_h/Q MJ，不把已积分时长再积分。 | meter_ID; source_ID; parent_ID; source_stage_ID; meter_mode; mean_W; delta_seconds; q_kWh; direct_n_h; shared_n; served_floor_m2; served_interval_h; reserved_device_seconds; d_h; all_d; attributed_kWh_h; E_h; calibration_ID; clock_ID; gap_ID; Q; pool_ID; version; continuous_segment_ID; register_ID; segment_start_UTC; segment_end_UTC; segment_open_reading_ID; segment_close_reading_ID; segment_open_raw_kWh; segment_close_raw_kWh; segment_open_correction_kWh; segment_close_correction_kWh; segment_open_cal_kWh; segment_close_cal_kWh; segment_calibration_mode; segment_import_kWh; reset_event_ID; reset_time_UTC; reset_last_pre_kWh; reset_last_pre_reading_ID; reset_first_post_kWh; reset_first_post_reading_ID; replacement_event_ID; replacement_time_UTC; replacement_old_meter_ID; replacement_old_final_kWh; replacement_old_final_reading_ID; replacement_new_meter_ID; replacement_new_initial_kWh; replacement_new_initial_reading_ID; register_discontinuity_event_ID; import_register_definition_ID; segment_coverage_proof_ID; aligned_parent_submeter_interval_ID; unmeasured_boundary_gap_ID | 3.6*E_h/Q MJ |  |
| asset_activity | building_support; shelf_support; counter_support; lighting_support; checkout_support; cpe_support; camera_support; recorder_support; admin_device_support; balance_support; calliper_support; tape_support; demo_support | 每个同对象实际记录应用 asset_method。e_a_h 为实测暴露；最终退役全历史实测替换前 f_a_h=e_a_h/L_a；V_a_x=sum_k(actual_n_a_k*B_a_k_x/D_a_k)，实际已证明展开的原始阶段直接保留。activity=A_a*f_a_h/Q，单位为原 A_a_unit，配供应向量 V_a_x/A_a。delta=f_new*V_new-f_old*V_old 替换各原队列记录，并保留相同原数量及原生 D。 每个字面资产行 r 固定 matching_asset_set_r，仅含该行真实匹配的物理 asset_ID、型号、组成记录并明确行归属。一个资产记录不能同时归两个独立行集合，准确内含阶段保留一个责任人。每 a 分别计算自身 A_a、f_a_h、V_a_x 及原生 D。行 r 显示标量为 sum_a_in_matching_row(A_a*f_a_h)/Q，使用行原生单位；环境展开为 sum_a_in_matching_row(f_a_h*V_a_x)/Q，每个匹配记录配 V_a_x/A_a。相同原生活动标量与相同交换属性单位向量分别求和，不把不同 B 向量相加后除一个任意 A，不向每行复制全店资产集。逐设备独立采集归属，不强制额外拆卡或造物件。 | asset_ID; physical_device_ID; model; BOM; source_ID; stage_ID; actual_n_a_k; D_a_k; B_a_k_x; native_unit; exchange_unit_x; already_raw_x; source_mode; A_a; A_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new; f_old; V_new; V_old; delta; surface_ID; level_ID; polygon_vertices_m; excluded_polygons_m; surface_area_m2; geometry_instrument_ID; geometry_calibration_ID; reservation_ID; reserved_area_m2; reserved_interval_h; device_interval_s; direct_device_h; shared_device_h; reserved_device_seconds; all_reserved_device_seconds; expected_history_ID; actual_history_ID; original_goods_transfer_ID; Q; pool_ID; version; asset_row_ID; matching_asset_set_r; row_membership_proof_ID | sum_a_in_matching_row(A_a*f_a_h)/Q; sum_a_in_matching_row(f_a_h*V_a_x)/Q; 历史替换差额 | ghg-product |
| job_activity | payment_in; admin_in; qa_in | J_pay_h/J_admin_h/J_qa_h 仅汇总 job_method 下真实已发原始原生 q_j_h，无真实发出则无原生计数。N_j>0 且 all_purpose_count_j 完整正值时 q_j_h=N_j*purpose_count_j_h/all_purpose_count_j。D_job>0 时 V_carriable_j_h_x=q_j_h*B_job_unassigned_x/D_job；仅 q_j_h>0 时匹配原生供应=V_carriable_j_h_x/q_j_h，不计算零比值。实际来源 n_stage*B_stage_x/D_stage 及固定实测执行秒、已耗非处理预留容量秒映射独立于原生计数恢复 job_direct_raw_h_x，准确最终责任原始量绕过外用途份额。原生0或目标用途0且有真实已知归属资源时，原始来源模式有效，不造请求行。job_total_h_x=job_carried_h_x+job_direct_raw_h_x，原唯一来源键将两模式分开。后期包含用 job_delta_h_x=job_new_carried_h_x+job_new_direct_h_x-job_old_carried_h_x-job_old_direct_h_x 替换原队列来源 Q 版本历史，不能另加一份。标量与有类型向量分别求和，最终除 Q 一次。 | job_ID; original_request_ID; attempt_ID; child_stage_ID; job_class; native_unit; N_j; D_job; purpose_freeze_ID; issued_line_ID; issued_work_item_ID; specimen_parent_ID; purpose_count_j_h; all_purpose_count_j; q_j_h; n_stage; D_stage; B_stage_x; stage_native_unit; exchange_unit_x; performed_seconds; consumed_nonprocessing_extent; causal_reserved_capacity_seconds; all_causal_reserved_capacity_seconds; all_processing_seconds; direct_n_h; shared_n; d_h; all_d; assigned_n; assigned_scope; assigned_layer_proof_ID; source_ID; stage_ID; B_job_unassigned_x; V_exact_h_x; V_job_total_x; V_job_h_x; J_pay_h; J_admin_h; J_qa_h; outcome; calibration_ID; clock_ID; Q; pool_ID; version; issuance_ID; issuance_time_UTC; issuance_status; preparation_ID; preparation_window_ID; pre_resource_purpose_reservation_ID; resource_first_application_UTC; resource_first_reservation_UTC; job_source_route; V_carriable_j_h_x; job_carried_h_x; job_direct_raw_h_x; job_total_h_x; job_new_carried_h_x; job_new_direct_h_x; job_old_carried_h_x; job_old_direct_h_x; job_delta_h_x; source_stage_interval_owner_key; reserved_capacity_seconds_h; all_reserved_capacity_seconds; source_coverage_proof_ID | J_pay_h/Q; J_admin_h/Q; J_qa_h/Q; job_carried_h_x/Q 加不重叠 job_direct_raw_h_x/Q; 历史替换差额 |  |
| network_method | network_in | 唯一连接区间 H_source=(end_UTC-start_UTC)/3600 h，供应方原生 D_net 单位为连接小时。优先直接细分；共享 d_h 为实际冻结的预留端点连接秒，all_d 含空闲、失败、未用端点。H_net_h=sum(已归属连接小时)。对执行传输及实际已耗非处理容量阶段，恢复不重叠实际 n_stage*B_stage_x/D_stage，独立匹配原生 D_net 后再乘端点份额；供应范围须含远端资本、能源，仅有证明才排除准确本地 CPE、用电。内含本地物理 e/L 最终责任向量在最终 Q 前只进入一次 V_exact_h_x，并绕过外端点份额，同时排除独立同资产阶段。一个连接不能再被另一个重叠小时来源重复计数。零流量不能证明实际容量、用电不存在。 | connection_ID; interval_ID; start_UTC; end_UTC; H_source; D_net; n_stage; D_stage; B_stage_x; stage_native_unit; exchange_unit_x; endpoint_ID; reservation_ID; reserved_endpoint_seconds; direct_n_h; shared_n; d_h; all_d; H_net_h; V_exact_h_x; embedded_asset_ID; included_stage_ID; excluded_stage_ID; clock_ID; calibration_ID; source_ID; Q; pool_ID; version | H_net_h/Q h |  |
| capture_method | capture_in | 计数不同实际采集 frame_ID，来源范围 n_frame 及独立匹配供应方 D_frame 均为帧；丢帧、失败、无帧来源阶段保留实际耗用资源，不虚构帧产出。采集前冻结不重叠实际视场水平受益对象多边形时间，含空闲、失败预留。直接或共享实际帧归属使用 d_h=FOV_union_m2_seconds_h，all_d 须完整正值。N_frame_h=sum(已归属帧)；原采集原始向量逐来源恢复 n_stage*B_stage_x/D_stage，再乘相同冻结映射一次。本地摄像机、录像主机、用电阶段仅有准确来源证据才排除，远端资本保留。无帧但有实际资源是原采集窗口的来源阶段分子，以相同冻结视场映射在最终 Q 前独立恢复，不得删除或除零帧数。身份仍为实际帧数，不虚构成功。准确责任人的内含本地 e/L 绕过外层份额。后续保留时间不能重新分配采集生产。 | frame_ID; capture_window_ID; n_frame; D_frame; n_stage; D_stage; B_stage_x; stage_native_unit; exchange_unit_x; actual_no_frame_resource_x; FOV_map_ID; polygon_vertices_m; FOV_union_m2_seconds_h; direct_n_h; shared_n; d_h; all_d; N_frame_h; V_exact_h_x; embedded_asset_ID; included_stage_ID; excluded_stage_ID; source_ID; clock_ID; Q; pool_ID; version | N_frame_h/Q 帧; 独立恢复的无帧原始资源/Q |  |
| storage_method | storage_in | 对每实际数据包来源，G_source=sum(retained_bytes*retention_seconds)/(10^9*3600) GB*h；逐包直接计量与完整汇总来源加数据包份额互斥。实际活动存储来源按实测数据包字节时间分配并保持原采集责任映射。正值实际空闲存储来源用冻结预留存储字节时间，含空、失败、未用预留，不能用零保留字节驱动量；每个不重叠阶段先按真正原生单位恢复 n_stage*B_stage_x/D_stage，再乘剩余映射。字节=十进制 GB*10^9；仅实际声明时 GiB=2^30 字节。G_store_h 是已归属原生容量时间活动，不是环境向量。无保留字节却真实耗用的资源，按固定空闲预留映射单独在最终 Q 前恢复，不虚构存储字节。本地 NVR、用电准确排除及内含 e/L 按 network_method；采集生产来源不再进入存储。 | packet_ID; capture_window_ID; original_capture_owner_map_ID; storage_interval_ID; retained_bytes; retention_seconds; byte_unit; G_source; G_store_h; reserved_storage_bytes_seconds; n_stage; D_stage; B_stage_x; stage_native_unit; exchange_unit_x; actual_idle_raw_x; direct_n_h; shared_n; d_h; all_d; V_exact_h_x; embedded_asset_ID; included_stage_ID; excluded_stage_ID; source_ID; clock_ID; Q; pool_ID; version | G_store_h/Q GB*h; 独立空闲原始资源/Q |  |
| clean_method | cleaning_in | 每个原始实际清洁预留在预约时以实测多边形固定 D_clean=原预留水平地面 m2>0。冻结完整不重叠全部受益预留地面映射，优先直接分支，共享 d_h=reserved_m2_h，all_d=sum_all(reserved_m2_h)。q_clean_h 为已归属预留 m2，R_clean_h=sum(q_clean_h)，不是 worked_m2 或 completed_m2。每原预留只计一次，重复为子尝试；保留全部实际出行、准备、中止、失败、未用阶段。各自原生 n_stage*B_stage_x/D_stage 先恢复，再使用原 D_clean 及剩余映射；不重叠完整 B_clean_unassigned_x 加实际最终责任 V_exact_h_x，得 V_clean_h_x=q_clean_h*B_clean_unassigned_x/D_clean+V_exact_h_x。真实完整服务包含配方、供水、工具洗涤、人员设备运输、设备生命周期维护及全部实际清洁所生固液载体处理，含清洁收集的真实尘土、漆、金属、聚合物颗粒，不重复所含物质排放。排除另行发运的废弃商品、原包装及准确列明本地来源阶段。无真实合同和完整来源证据即不完整，不能虚构完整服务。即使完成工作为零及后期修订，也保留原面积及来源范围。 | clean_job_ID; reservation_ID; reservation_freeze_ID; polygon_vertices_m; reserved_m2_h; D_clean; q_clean_h; R_clean_h; worked_m2; completed_m2; attempt_ID; stage_ID; source_ID; n_stage; D_stage; B_stage_x; stage_native_unit; exchange_unit_x; B_clean_unassigned_x; V_exact_h_x; V_clean_h_x; direct_n_h; shared_n; d_h; all_d; assigned_n; assigned_scope; assigned_layer_proof_ID; included_stage_ID; excluded_stage_ID; Q; pool_ID; version | R_clean_h/Q m2; V_clean_h_x/Q |  |
| sanitary_method | sanitary_in | 一次真实员工进入至离开卫生设施 occasion_ID 为原生计数1，不可在访问与班次间后选。分配窗口固定为该员工有原到离证据的完整实际在岗班次。资源使用前冻结覆盖完整班次的不重叠全用途时间单元、预留，含其他 SKU、休息、失败、未用用途；d_h=direct_or_reserved_purpose_seconds_h，all_d=sum_all(d_h)=实际完整班次秒>0。仅独立证明整个事件专属时可用直接分支。J_san_h=sum(occasion_count*d_h/all_d)，保持原事件映射，不能向每 SKU 复制完整员工时长。实际原生阶段 n*B/D 先恢复进完整原卫生事件来源，再乘用途份额一次，准确责任阶段绕过份额。包含实际供水、皂纸、完整固液载体处理、设施设备能源运输生命周期，与清洁、建筑、用电分开。省略前须有来源阶段证据；实际缺失与未发生是不同分支，未知不是零。顾客个人设施保持在声明边界之外。 | occasion_ID; accesser_ID; ingress_UTC; egress_UTC; occasion_count; shift_ID; shift_arrival_UTC; shift_departure_UTC; purpose_freeze_ID; time_cell_ID; direct_or_reserved_purpose_seconds_h; direct_n_h; shared_n; d_h; all_d; J_san_h; n_stage; D_stage; B_stage_x; stage_native_unit; exchange_unit_x; V_exact_h_x; source_ID; included_stage_ID; excluded_stage_ID; no_use_evidence_ID; missing_evidence_ID; Q; pool_ID; version | J_san_h/Q Item(s) |  |
| transport_method | loaded_transport; empty_transport; idle_transport; failed_plier; building_support; shelf_support; counter_support; lighting_support; checkout_support; cpe_support; camera_support; recorder_support; admin_device_support; balance_support; calliper_support; tape_support; demo_support; cleaning_in; sanitary_in; payment_in; admin_in; qa_in; tool_waste; packaging_waste | 展开前固定每实际来源阶段环境去向：ORIGINAL_I 归原 W/I 并仅一次选当前 S/F/T/O；ASSET_SOURCE 归原 V_a 后再寿命分配；JOB_SOURCE 归真实原工作；CLEAN_SOURCE/SANITARY_SOURCE 归原服务；有证据 TREATMENT_SOURCE 归载体来源。实际未包含的原 F 入场及接货后逆向、零售、废物道路阶段进入三张明确运输卡，已含原生移动仍作质量核对。ORIGINAL_I 先恢复逐原件入场原生活动及自身 B/D，再仅一次选当前 F 进入这些运输标量分子；S 仅入另名 GOODS，T/O 保留来源责任。所成 I 向量已由运输卡展开，不能再另加核心原始 I。完整运输供应方须有实际装卸搬运阶段覆盖证明，否则以各不同实际来源向量按原生 n/D 恢复进该原入场包，再仅一次应用原 F 责任，不能虚构道路距离。每实际道路来源→运单→事件或原始部分→最终责任人层均分别保留实际原生活动 n_s 与原生供应 D_s。载货模式 n_s=sum(实际供应方匹配 payload_kg*loaded_km)/1000 t*km，每层驱动为实际匹配子载荷 kg 乘实际载货 km，覆盖父层全部子项。空驶模式 n_s=实际空车 vehiclekm，每层驱动为出发前冻结因果 reserved_capacity_child*实际 empty_km；动力开启静止模式 n_s=实际动力开启秒/3600 vehicleh，每层驱动为冻结 reserved_capacity_child*实际 idle_h。容量基准由真实技术允许载荷、皮重及实测货厢几何固定；此固体工具路线用独立证明实际限制性的 kg 容量；未知或体积受限来源在完整性前须有真实审查匹配方法，不能默认为均分。每共享层 a=d_child/sum_all(d_child)，同模式单位完整正有限分母含失败、未用预留；直接分支保留实际 assigned_n，不算不存在0/0。来源 q_h=sum(n_s*a_source_consignment*a_consignment_event*a_event_owner)；CONSIGNMENT/CARRIER/FINAL_OWNER 模式从该证明范围的实际已分原生数量开始，只跳过证明已用层，不是删系数后的全来源。已分事件运输仍仅应用尚未用的原 F、寿命或工作责任，准确最终责任证明可跳过。载货0也保留实际空驶、静止，零子分支仅在真实无分配证明且未遗失实际资源时成立。q_h*B_s/D_s 展开，n_s_unit=D_s_unit；驱动量不是环境向量。原 I 只选择 F 原件一次，真实逆向、失败事件历史不因后期 S/F/T/O 改写。每个未变实物载荷集合、路段只选一个实际 weigh_mode：cargo_object_set 或 vehicle_difference，不得两者相加。cargo_object_set 模式标识每个随车货物对象组件，含完整钳、原包装、随车托盘载具扎带，并记录 cargo_set_ID、cargo_component_ID、实际称量口状态时间。cargo_gross_kg 为该完整集合加明确外部不随车称量托具；M_cargo_kg=cargo_gross_kg-external_holder_tare_kg，皮重须独立实测同托具同状态时间秤校准零检。一体秤盘属天平，真实无外托具须观测证明。原包装、随车载具是货物，不能当外皮重。vehicle_difference 模式用同一实际车辆、相同固定基础配置，独立保留载货与运行皮重两时刻、秤、零检、校准、状态配对记录。vehicle_loaded_total_kg、vehicle_operating_tare_kg 是实际整车秤值；独立实测 noncargo_loaded_time_kg、noncargo_tare_time_kg，分别汇总该时刻真实燃料运行耗材、人员及非货物松散运行装备组件质量，各有身份测量状态及完整组件闭合。delta_noncargo_kg=noncargo_loaded_time_kg-noncargo_tare_time_kg；M_cargo_kg=vehicle_loaded_total_kg-vehicle_operating_tare_kg-delta_noncargo_kg，仅一次。正差表示载货时非货物更重，扣除；负差则增加恢复货物。有证明同非货物状态才为实际差0，不是默认。不同车辆固定配置、非货物组件变化未知或时间秤条件不匹配均不完整，不能猜标准皮重、油量、人员质量修正。两互斥模式均将完整观测随车货物集合划为实际 provider_matched_component_ID 与不重叠 provider_excluded_component_ID，完整并集；保留实测逐组件 kg、实际原包装载具包含依据及接收来源责任。provider_payload_kg=sum(matched_component_kg)，excluded_loaded_kg=sum(excluded_component_kg)；payload_residual_kg=M_cargo_kg-provider_payload_kg-excluded_loaded_kg，正为未解释多出、负为重复或超额记账。在声明且合格的测量不确定度内独立核对，不能由闭合反求未知组件或重缩已知份额。仅真实供应原生 payload_definition_ID 及原包装、随车载具基准有证据后 payload_kg=provider_payload_kg；供应包含关系未知阻断完整性。排除的随车对象仍按真实内含范围或不重叠实际来源阶段保留准确运输来源责任，不自动再乘份额，也不删除。装卸或对象状态变化时实测复核集合并分路段，不能用目录335g、0.35kg、尺寸作载荷。保持质量限制容量资格，不切换体积模式。步行人工搬运保留真实资源，不造道路行程。T_loaded_h/T_empty_h/T_idle_h 为独立已归属原生活动标量和，不是 B/D 向量。 | source_ID; stage_ID; destination_class; original_ID; consignment_ID; event_ID; owner_ID; portion_ID; source_mode; attribution_level; assigned_n; assigned_scope; assigned_unit; assigned_layer_proof_ID; included_layers; n_s; D_s; B_s; n_s_unit; D_s_unit; exchange_unit_x; payload_kg; loaded_km; empty_km; powered_seconds; idle_h; capacity_basis; binding_capacity_proof_ID; bay_geometry_record_ID; technical_payload_record_ID; reservation_freeze_ID; reserved_capacity_child; d_source_consignment; all_d_source; d_consignment_event; all_d_consignment; d_event_owner; all_d_event; a_source_consignment; a_consignment_event; a_event_owner; q_h; T_loaded_h; T_empty_h; T_idle_h; zero_child_proof_ID; measured_manual_resource_ID; Q; pool_ID; version; weigh_mode; cargo_set_ID; cargo_component_ID; cargo_component_state; cargo_weigh_UTC; cargo_gross_kg; cargo_scale_ID; cargo_calibration_ID; cargo_zero_record_ID; external_holder_ID; external_holder_tare_kg; external_holder_tare_time_UTC; external_holder_tare_scale_ID; external_holder_tare_calibration_ID; external_holder_tare_zero_ID; no_holder_proof_ID; M_cargo_kg; vehicle_ID; loaded_weigh_time_UTC; operating_tare_weigh_time_UTC; vehicle_loaded_total_kg; vehicle_operating_tare_kg; loaded_scale_ID; loaded_scale_calibration_ID; loaded_scale_zero_ID; operating_tare_scale_ID; operating_tare_scale_calibration_ID; operating_tare_scale_zero_ID; loaded_fixed_configuration_ID; tare_fixed_configuration_ID; fixed_base_equivalence_proof_ID; noncargo_component_ID; noncargo_component_class; noncargo_component_loaded_time_kg; noncargo_component_tare_time_kg; noncargo_component_measurement_ID; noncargo_component_state_ID; noncargo_loaded_time_kg; noncargo_tare_time_kg; delta_noncargo_kg; provider_matched_component_ID; provider_excluded_component_ID; matched_component_kg; excluded_component_kg; provider_payload_kg; excluded_loaded_kg; payload_residual_kg; payload_definition_ID; provider_original_pack_inclusion_ID; provider_travelling_carrier_inclusion_ID; cargo_partition_proof_ID; payload_uncertainty_record_ID; cargo_change_event_ID | T_loaded_h/Q t*km; T_empty_h/Q vehicle*km; T_idle_h/Q vehicle*h; 按类型分流的原始向量 |  |
| waste_method | tool_waste; packaging_waste | 原始废弃时冻结 portion_ID、父件、来源、事件、责任、队列映射；必须有相容实际完整载体组成状态及接收方签署准入，不是通用废物选择器。工具载体含实际手柄、涂层、铰接、钳体碎片一次；包装载体含实际纸箱、薄膜、扎带、标签部分一次。不得在两者或清洁、资产包载体间重复部分。D_g 为实际完整发运直接净重 kg=dispatch_gross_kg-dispatch_tare_kg，皮重仅外部容器，不是所含工具包装。独立接收 R_g=receiver_gross_kg-receiver_tare_kg，测于预处理入口。优先直接目标数量；共享同状态载体 D_g_h=D_g*actual_target_portion_kg/all_original_portion_kg，分母完整正值并保留准确已分配分支；R 有自身实际入口映射，不能照抄 D。待运库存核对：predicted_held_close=opening_held+actual_discarded_kg+actual_returned_waste_kg-dispatched_kg-sample_exit_kg-confirmed_missing_kg+independent_state_change_kg；held_residual=observed_held_close-predicted_held_close，正多出、负短缺。对无事件同保留部分端点独立称量，各有毛重、皮重、时刻、秤、校准、零检，state_change=end_net-start_net；不得由闭合反推或解释为排放。独立期末合计另测。真实退回尝试均只记一次实物移动，无移动状态修改替换记录。U_p 是同一原始同状态预处理入口净 kg，仅该部分最终实际完整处理有证明才成立，不是处理后产出或全部发运、接收 kg。完整阶段来源→运单→载体→责任人每个剩余共享层驱动均为原已证完整处理 U_p。每实际部分处理、搬运阶段独立观测 mass_interval_ID、窗口及准确 portion_ID、状态、来源、运单、载体、责任归属；每进入、离开、加入、移除、拆分、合并、托具变更、来源时钟边界均分段，保留真实事件时刻及父子质量谱系。每无事件部分区间只用一个 mass_integral_mode：qualified_instrument_integral 或 qualified_sample_trapezoid。仪器模式仅当保留的原仪器报告明确证明本准确对齐区间已校准完整部分净质量积分、单位 kg*s 时，令 J_p_u=mass_integral_raw_kg_s；保留实际仪器、算法、窗口、已用修正状态及完整原质量时间轨迹；raw 指原报告字节，不指未修正毛重积分。未经证明平均值、毛重积分不能用此模式。样本模式用实际独立校准毛皮重样本，含两区间边界及全部内部有效样本时间。raw_plus_correction：net_mass_sample_kg=mass_gross_sample_kg+mass_calibration_correction_kg+mass_zero_correction_kg-mass_holder_tare_sample_kg，使用真实带符号校准、零点修正；already_corrected 模式保留真实净质量样本，不再重复修正扣皮。皮重仅实际外托具，不是废物所含组件。mass_effective_time_s=mass_raw_time_UTC_s+mass_clock_offset_s-mass_response_lag_s，依据实际时钟、响应滞后资格；已对齐时间不再移位。有效间隔须正，J_p_u=sum_i((net_mass_i_kg+net_mass_i_plus1_kg)*0.5*(mass_effective_time_i_plus1_s-mass_effective_time_i_s))；仅在独立合格同状态样本区间内插值，不能跨事件跳变。不能把接收一次质量或湿态库存核对两端点默认成未观测搬运区间恒重。两模式都须预先独立验证同载体、状态、量程的动态资格：可追溯已知质量阶跃、斜坡及真实变化事件时间试验，独立更高分辨率校准质量时间参考积分，记录探测器响应、滞后、频率、不确定度，并以留出积分恢复对比预先声明有科学依据验收标准。资格固定允许变化速率、声明最大采样间隔及来源状态条件，不造数值容差。保留实际频率、起止覆盖和每缺口事件；频率超资格、质量状态归属未解决或缺口无独立合格完整原始重构，则该区间不完整，不能默认为入口质量、零或由闭合插值。每拆分区间 residence_seconds=mass_interval_end_time_s-mass_interval_start_time_s>0，须使用其积分报告或样本轨迹相同合格对齐时钟及完整观测端点。仅真实覆盖该正时长，mean_interval_portion_kg=J_p_u/residence_seconds；portion_kg_seconds_child 在每剩余来源、运单、载体、责任层，均为按冻结完整不重叠子归属选择的同一实际 J_p_u 记录之和。完整父层驱动和须核对同区间，不重复拆合历史；归属、残余未知保持不完整。真实入口前、无载体、非处理来源在每剩余层用实测原生范围及冻结因果预留容量秒，U 为0不能删除真实资源。完整、部分、入口前来源阶段不重叠；先恢复实际 n_k*B_k/D_k，再乘剩余驱动层；准确已分范围只跳过证明用过的层，按 transport_method。原生范围、D、单位与 Ukg、kg*s、容量秒驱动量分开。每唯一来源、阶段、区间、责任、队列、版本键，将实际已归属处理原始 x 仅分至一个 treatment_attachment_mode。dispatch_provider 模式仅在原历史 D_g_h>0 时成立：treatment_provider_h_x=treatment_carried_h_x/D_g_h，实际废物输出 D_g_h/Q 仅展开该 treatment_carried_h_x/Q 一次。历史 D_g_h=0 对真实已耗入口前、无载体、非处理资源是合法 direct_raw_zero_dispatch 模式：保留自身实际 native_n_k/native_D_k、实测原生范围或已证明展开原始 x、固定完整预留及剩余责任映射、准确来源 preparation_ID、窗口、责任、队列、版本，形成 treatment_direct_raw_h_x。不在0计算载体供应比值、不造发运 kg 或 carrier_ID、不强求完成 U 变正、不删资源。仅真实来源、原生计量、归属未知才不完整。treatment_raw_h_x=treatment_carried_h_x+treatment_direct_raw_h_x，来源键不重叠。treatment_direct_raw_h_x 是 complete_method 明确直接原始分子成员，不能同时是已承载供应向量。即使当前无发运，原已正历史 D 仍保持该原分母；不能借其他载体队列 D。后续真实发运、完整部分阶段包含或处理完成，须在原队列/Q 用 treatment_delta_h_x=treatment_new_carried_h_x+treatment_new_direct_h_x-treatment_old_carried_h_x-treatment_old_direct_h_x 替换全部原来源历史，按实情移除旧直接或承载副本。不重复产品处理输入、不造新发运0分母。接收状态完成合同来源未知仍不完整，不自动乘完整处理因子或金属抵扣。 | carrier_ID; portion_ID; parent_ID; source_ID; event_ID; owner_ID; consignment_ID; attempt_ID; return_ID; completion_proof_ID; source_stage_mode; native_n_k; native_D_k; B_k_x; native_unit; exchange_unit_x; dispatch_gross_kg; dispatch_tare_kg; D_g; D_g_h; actual_target_portion_kg; all_original_portion_kg; receiver_gross_kg; receiver_tare_kg; R_g; U_p; completed_U_child_kg; all_completed_U_kg; mean_interval_portion_kg; residence_seconds; portion_kg_seconds_child; all_portion_kg_seconds; reserved_capacity_seconds_child; all_reserved_capacity_seconds; actual_assigned_n; assigned_scope; assigned_layer_proof_ID; included_layers; opening_held; actual_discarded_kg; actual_returned_waste_kg; dispatched_kg; sample_exit_kg; confirmed_missing_kg; independent_state_change_kg; observed_held_close; predicted_held_close; held_residual; retained_portion_ID; endpoint_start_gross; endpoint_start_tare; endpoint_end_gross; endpoint_end_tare; start_net; end_net; endpoint_time_ID; endpoint_scale_ID; endpoint_calibration_ID; endpoint_zero_ID; event_free_proof_ID; independent_close_record_ID; holder_ID; admission_BOM_ID; treatment_raw_h_x; D_tool_h; D_pack_h; Q; pool_ID; version; mass_interval_ID; mass_interval_start_UTC; mass_interval_end_UTC; mass_interval_start_time_s; mass_interval_end_time_s; mass_interval_source_ID; mass_interval_consignment_ID; mass_interval_carrier_ID; mass_interval_owner_ID; mass_state_ID; mass_entry_event_ID; mass_exit_event_ID; mass_split_event_ID; mass_merge_event_ID; mass_addition_event_ID; mass_removal_event_ID; mass_parent_child_lineage_ID; mass_integral_mode; mass_instrument_ID; mass_algorithm_version; mass_integral_raw_kg_s; mass_integral_report_ID; mass_integral_applied_correction_state_ID; mass_sample_ID; mass_sample_correction_mode; mass_gross_sample_kg; mass_holder_tare_sample_kg; mass_holder_ID; mass_calibration_correction_kg; mass_zero_correction_kg; net_mass_sample_kg; net_mass_i_kg; net_mass_i_plus1_kg; mass_raw_time_UTC_s; mass_clock_offset_s; mass_response_lag_s; mass_time_alignment_mode; mass_effective_time_s; mass_effective_time_i_s; mass_effective_time_i_plus1_s; mass_sample_calibration_ID; mass_sample_zero_ID; mass_time_reference_ID; mass_declared_max_interval_s; mass_observed_interval_s; mass_gap_start_UTC; mass_gap_end_UTC; mass_gap_resolution_ID; mass_qualification_ID; mass_reference_instrument_ID; mass_reference_calibration_ID; mass_reference_zero_ID; mass_reference_time_ID; mass_known_challenge_kg; mass_known_challenge_time_s; mass_reference_integral_kg_s; mass_heldout_recovery_record_ID; mass_qualification_acceptance_ID; mass_qualification_uncertainty_ID; mass_reconstruction_qualification_ID; mass_membership_partition_ID; J_p_u; treatment_attachment_mode; treatment_preparation_ID; treatment_preparation_window_ID; source_stage_interval_owner_key; treatment_carried_h_x; treatment_direct_raw_h_x; treatment_provider_h_x; treatment_new_carried_h_x; treatment_new_direct_h_x; treatment_old_carried_h_x; treatment_old_direct_h_x; treatment_delta_h_x | D_tool_h/Q kg; D_pack_h/Q kg; treatment_carried_h_x/Q 加不重叠 treatment_direct_raw_h_x/Q; J_p_u 及 mean_interval_portion_kg; 历史替换差额 |  |
| packaging_stock | packaging_waste | 按实际原 pack_ID、组件、状态、接收口保留原包装来源部分，含未开库存、实际拆下待运包装、顾客交付、供应商或内部转移、取样、确认失踪及真实废物出口；当前状态互斥，真实历史出口累计。packaging_predicted_close=pack_open+pack_received+pack_returned+pack_internal_in-pack_customer_out-pack_supplier_out-pack_internal_out-pack_dispatched-pack_sample-pack_missing+pack_state_change；pack_residual=pack_observed_close-packaging_predicted_close，正多出、负短缺。相同保留部分无事件端点独立称量确定 pack_state_change。原制造 W_i 已按准确实际包装来源范围、原生 D 计一次，共享运输箱不能向每把钳复制整体。须有实际供应商组件向量或实际完整原始来源的原生分配边界并保持来源守恒，不是任意按质量拆环境向量。演示来源包装归演示 V 及寿命，不属此独立来源部分。此路线无零售新增实体袋、纸质收据或打印标签；各实体打印、包装活动须有全期间真实未发生证据。数字记录、数字收据允许且其真实数字资源仍纳入。实体材料状态、未发生证据未知均不完整。 | pack_ID; component_ID; original_ID; current_state; component_vector_ID; native_pack_D; source_conservation_ID; pack_open; pack_received; pack_returned; pack_internal_in; pack_customer_out; pack_supplier_out; pack_internal_out; pack_dispatched; pack_sample; pack_missing; pack_state_change; pack_observed_close; packaging_predicted_close; pack_residual; endpoint_start_gross; endpoint_start_tare; endpoint_end_gross; endpoint_end_tare; event_free_proof_ID; independent_close_record_ID; Q; pool_ID; version | 独立原包装状态及来源守恒 |  |
| complete_method | all inventory rows | 对每环境交换身份、属性、单位 x，以外部归一化量 z_m_x 自身原始来源分母、范围、版本恢复原始 z_m_x*D_m，已原始 x 保持原始。原独立 n*B/D、直接共享及剩余责任层均恰用一次。RETAIL_x=(core_raw_x+sum_disjoint(external_raw_h_x)+exact_owner_raw_h_x)/Q。核心原始量含真实零售用电及失败制造一次、原 F 入场 I 和真实逆向处理支持，不能再加 W_F 或 S。正值无帧、无保留字节、失败工作资源，即使显示原生结果活动0，也保留其独立恢复原始 x 阶段；完整性前须有明确来源、阶段、原生范围、责任证明，不能造计数。按准确来源、对象、事件、时间、生命周期阶段排重，不能仅凭供应方名称；内含本地 e/L 最终责任部分绕过已用外层份额，并排除匹配独立资产阶段。只合并相容相同交换、属性、单位，不能将 kg 加 MJ、活动加向量或归一化量加原始量。可另名 GOODS_x=RETAIL_x+sum_S(W_i_x+I_i_x)/Q；完整 RETAIL 不要求加 S 制造。每实际卡、来源、有类型 D、合同组成阶段数量身份及负值、残差不确定性均按固定方法解决前不能声称完整。科学资格独立于解析和有限检查通过。 job_direct_raw_h_x、treatment_direct_raw_h_x 是经固定原生阶段及剩余责任分配后 exact_owner_raw_h_x 中不重叠的明确成员，不是在 exact_owner_raw_h_x 之外再加的数量。job_carried_h_x、treatment_carried_h_x 已在各自匹配卡、核心或外部原始展开内。跨承载、直接路径核对 source_stage_interval_owner_key，保留标量0却有合法真实正原始来源的情形。后期请求、发运或完整包若承载原直接来源，须用相应新旧 job_delta_h_x 或 treatment_delta_h_x 替换原路径、责任、队列、版本分子，移除旧直接贡献，不能在旧量上再加新承载合计。不得除缺失原生服务数或发运数。仅实际矛盾或缺失来源责任证据才阻断此原始来源分支，单纯零计数不阻断。 | core_raw_x; z_m_x; D_m; original_source_extent; source_ID; object_ID; stage_ID; event_ID; owner_ID; pool_ID; version; external_raw_h_x; exact_owner_raw_h_x; W_i_x; I_i_x; Q; job_direct_raw_h_x; treatment_direct_raw_h_x; job_carried_h_x; treatment_carried_h_x; source_stage_interval_owner_key; job_delta_h_x; treatment_delta_h_x | RETAIL_x; 可选另名 GOODS_x |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| original_evidence | all inventory rows | 保留原始厂家零售版本、实际批次组装包装组成及供应阶段原生分母证据，以及全部计量校准量程时钟频率缺口记录。搜索摘要与规格不能确立前景数量或完整清单。 | 原始字节、收据; 实际原批次及现场来源记录 |
| stock_and_states | all inventory rows | 累计移动、父件存在、完整合格服务、来源 S/F/T/O、实物 kg、废物发运接收完成均分开。残差一律为观测减预测，正多出负短缺须调查，不强制闭合或推排放。 | 独立台账、事件身份、配对测量、接收证明 |
| support_completeness | all inventory rows | 每明确必需支持须有全期间签署存在或未发生及实际来源阶段组成原生 D 证据。真实完整有界服务包可保留一张可计量卡；实际缺失数量、供应方、型号保持固定方法下待采，不能虚构。 | 完整原生来源向量、全责任映射; 当前不确定性登记 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_scope | all inventory rows | 核实较窄4292钳路线及准确新单原件身份组成、分店柜台验收。名义335g、0.35kg、18/25档及旧新尺寸只属冲突规格证据，不作实际载荷、损失、寿命、能源。目录提到标准不能推断符合标准或安全批准。 | un-cpc-62265; knipex-current; knipex-2022; its-product |
| validate_identity | all inventory rows | 每候选行及支持属性单位，在准确官方原始直读 UUID、公开状态、名称、类型、物态、属性、单位、介质及 receipt/hash 证明前保持未绑定。不得猜 UUID、用金钱代理或纯材料设备。缺失绑定是明确候选门槛，不是数量零或方法批准。 |  |
| validate_complete | all inventory rows | 审计真实英中卡、强制规则协议字段、Inputs、输出及机器指导、准确单过程协议归属和来源 Used for。核对原库存、来源原生 D 活动向量、全部受益和、历史 fV 替换及一次 Q 前原始恢复。即使模式指纹有限检查通过，未知或未支持字段的科学问题仍不完整。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | unit_process |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 匹配新单把钳柜台 RETAIL，实际完成和资格齐备后使用，可选另名 GOODS |
| excluded_use | 整个62265; 机床; 线上配送; 仅制造; 工件试用维修路线; 来源缺失却声称完整 |
| required_metadata | 准确原件包装清单修订批次分店口; 原 Q 来源责任队列版本; 原生 D 及映射; 每明确来源阶段 |
| required_quality_disclosure | 未绑定流身份及非参考支持单位、真实数量供应方组成及科学审查待定、残差不确定性 |
| update_trigger | 原件组成路线供应方寿命修订; 后期验收退回处理; 来源测量修正 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62265 | official_guidance | UNSD CPC3.0 62265 explanatory note, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62265; retrieved2026-11-01, original read2026-11-03 | 分类4292含钳，442机床不属此窄路线，不是方法或场址证明。 |
| knipex-current | handbook | KNIPEX Product Information87 01 250, https://cdn.knipex.com/datasheets/87-01-250-en.pdf; retrieved2026-11-03, page1 General/Technical details | 真实厂家型号、EAN、饰面、手柄及干式机械身份。当前名义335g、250x49x17mm、25档仅作身份，不是现场质量组成、零售资源、寿命或符合性证明。 |
| knipex-2022 | handbook | KNIPEX Product information87 01 250, dated12.12.2022, https://web-assets.knipex.com/sites/default/files/Product%20data%20sheet%20EN%2087%2001%20250.pdf; retrieved2026-11-03, page1 | 历史同型号 EAN、335g、25档及250x44x14mm尺寸；来源冲突须实际修订批次验证，不能挑方便数据。 |
| its-product | handbook | ITS Knipex Cobra Water Pump Pliers250mm, KPX8701250, https://its.co.uk/pd/87-01-250-Knipex-Cobra-Water-Pump-Pliers-250mm-_KPX8701250.htm; retrieved2026-11-03, Description/Specification/Click&Collect | 一手所售型号87 01 250及条码4003773022022。18档、0.35kg及旧尺寸与厂家冲突；网页可购性不是现场库存或柜台验收，实际原包装未解决。 |
| its-stores | handbook | ITS Store Locations, https://its.co.uk/stores; retrieved2026-11-03, GET PROFESSIONAL ADVICE/FIND TOOLS and store-address sections | 实际专业工具店店面、咨询、实物拿取及店内购买路线存在。不能证明该 SKU 已购买、批次组成或所有通用展示均属待售商品。 |
| ghg-product | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard2011, chapter9 PDFpage65 printed63 tables9.1/9.2, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅支持一般细分和物理关系原则；PCR 专用驱动公式为所著方法，不提供默认数、场址证据、科学批准或全标准符合声明。 |
| knipex-water-pump-class | handbook | KNIPEX, Pipe wrenches and water pump pliers; https://www.knipex.com/products/pipe-wrenches-and-water-pump-pliers; accessed 2026-12-01 | 目录展示水泵钳关节、表面处理及握把变体；仅适用所声明单把工具类别和零售路线，必须取得具体来源BOM与数量。 |
