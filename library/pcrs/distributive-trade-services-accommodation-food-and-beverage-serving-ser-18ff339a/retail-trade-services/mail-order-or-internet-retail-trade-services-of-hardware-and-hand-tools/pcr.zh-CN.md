---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-hardware-and-hand-tools
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 锻造镀铬两用扳手互联网零售（包含商品）

## 1. 范围与适用性

适用性由b_class、b_route及b_source共同约束。品牌和尺寸只作实际分层；这不是整个CPC叶或单品牌规则。

## 2. 产品类别识别

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-hardware-and-hand-tools |
| classification_refs | CPC 3.0:62365; narrower; 手动扳手4292类，不含机床442 |
| covered_products | 本规则适用于一个真实类别：全新完整的一体锻造铬钒钢两用扳手，同一公制标称尺寸的固定开口端与非棘轮梅花端，经淬硬、回火和镀铬，无绝缘层、包覆握把或活动机构。品牌、供应商、尺寸、长度、梅花几何形状、净质量、钢成分、镀层结构和实际原包装均为配置变量；不同尺寸并非功能等价。排除棘轮、活动头、活动开口、电动、绝缘、包覆握把、不锈钢、钛及防爆工具、套装、旧货、翻新货和工具修理。不同的失败前驱商品保留其真实身份与历史，须有独立审查的上游交换，不能改成最终扳手身份。 |
| excluded_products | 适用私人消费者互联网订单、商家仓库收货、常温存放、拣货及包裹包装、公路快递交付以及责任范围内的退货、拒收、再次投递与换货。每个零售服务场址和包裹路段均须证明其适用零售路线；上游工具及包装生产另按b_source约束。不包括实体店结账、自提、批发、供应商直发、零售空运路段及顾客使用工具。商家零售履约场所须采用电力运行且无燃烧设备、制冷剂设备或工艺化学品；上游制造、外包数字服务、印刷、公路车辆及处理仍须在其完整来源中保留真实能源、冷却及化学品；须通过资产、公用工程及现场检查证明不存在，不能凭缺少记录推定。实际原包装及新增包装可由瓦楞纸板、LDPE袋、丙烯酸胶黏剂BOPP胶带、完整纸基压敏标签组件及未涂布纸质单据构成。其他包装、水活化胶带、工具物理加工、腐蚀事故或未列直接排放须先补充具体交换的方法扩展，方可声称完整；已有正负荷须保留。 |
| representative_product | Draper35386 14mm制造商规格与PROTRADE35378DRA 13mm零售案例彼此独立，不能串成同SKU实测交易；仅各自证明产品或商品渠道。实际批次、单件结构和收货须逐项核对。 |
| production_route | 仓库收货、互联网订单、电力常温储存、人工拣包、公路快递、责任退回与最终确认 |
| market_state | 全新完整干态一体钢工具及实际原包装；最终尺寸配置固定但原始来源历史独立 |

## 3. 参考流

| Field | Value |
| --- | --- |
| What | 交付所声明实际配置的新制两用扳手，包含商品与互联网零售 |
| How much | 一项最终合格保留履约权益 |
| How well | 按b_class、b_route、b_gates检验完整身份与状态，按b_clock结清 |
| How long or cycle | 预设来源队列至实际适用时钟及已知索赔闭合，后续更正原版本 |
| reference_flow_link | retail_out |

| Field | Value |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 包含商品的一件镀铬锻造铬钒钢非棘轮两用扳手互联网零售履约 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 最终权益ID; 最终尺寸及几何配置; 实际钢成分与镀层结构; 原始来源g及供应商批次; 原包装物料清单及实测净质量; 商家订单与政策版本; 来源及零售路线; 场址与时期; 实物放行与全部责任后续历史; 原生A及各分量B/D和受益者; 时区日历及截止; 完整性和未结状态 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | Rule |
| --- | --- | --- | --- | --- |
| m_count | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 参考数量是一次最终权益，不是工具质量、付款或包裹次数；不同原生单位仅按各行实测换算。 |
| m_native | 所有清单行 |  |  | 每行保留所声明原生单位；质量按实际状态、皮重和校准称重，时间按实际半开区间，计数按唯一事件；所有n_j最终仅按c_normal除Q一次。 |

## 5. 系统边界

### 边界概化

| Field | Value |
| --- | --- |
| declared_starting_condition | 实际资源开采至原工具及原包装制造和入库；零售从实物收货及可归属线上活动开始 |
| starting_condition_role | goods_inclusive_upstream_interface |
| product_classification_scope | CPC3.0 62365 narrower；4292手动两用扳手互联网零售 |
| recursive_input_rule | 原成品工具保留完整上游一次；不递归增加零售服务，不再添加第二份钢材或成功商品 |
| upstream_dataset_requirement | 实际对象、供应商或配置、状态、验收界面、属性或原生单位不同，须建立独立交换实例。原始g与最终履约权益h作为独立轴保留，记录原来源模型、版本与哈希、原生分量向量B、准确分母D及全部受益者。每个原始工具来源须覆盖开采、合金钢生产及再生成分基准、坯料准备、加热锻造及修边废料、机加工及拉削、淬硬淬火回火、抛光清洗、实际镀层结构（按证据为单层或多层）及镀液、废气、废水处理、检验拒收返工、完整原包装及到零售收货点的入库运输，以及全部辅助材料、公用工程、耗材、资本维护和实际废物排放。须以供应商记录确认实际工艺阶段；遗漏真实阶段即阻断完整性。成品工具投入一次拥有上述上游阶段，不得重复计入通用钢材及完整工具。完整原包装归该来源；重复使用不产生第二次制造。制造商规格仅证明自身产品案例，不证明实际组成、批次质量、清单或标准合规。 |
| disclosure | 包含商品及全部支持；候选身份、实测数据和资源覆盖未完成时不得声称完整 |

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| b_class | 全部记录 | 本规则适用于一个真实类别：全新完整的一体锻造铬钒钢两用扳手，同一公制标称尺寸的固定开口端与非棘轮梅花端，经淬硬、回火和镀铬，无绝缘层、包覆握把或活动机构。品牌、供应商、尺寸、长度、梅花几何形状、净质量、钢成分、镀层结构和实际原包装均为配置变量；不同尺寸并非功能等价。排除棘轮、活动头、活动开口、电动、绝缘、包覆握把、不锈钢、钛及防爆工具、套装、旧货、翻新货和工具修理。不同的失败前驱商品保留其真实身份与历史，须有独立审查的上游交换，不能改成最终扳手身份。 | draper-spec; protrade-product |
| b_route | 全部记录 | 适用私人消费者互联网订单、商家仓库收货、常温存放、拣货及包裹包装、公路快递交付以及责任范围内的退货、拒收、再次投递与换货。每个零售服务场址和包裹路段均须证明其适用零售路线；上游工具及包装生产另按b_source约束。不包括实体店结账、自提、批发、供应商直发、零售空运路段及顾客使用工具。商家零售履约场所须采用电力运行且无燃烧设备、制冷剂设备或工艺化学品；上游制造、外包数字服务、印刷、公路车辆及处理仍须在其完整来源中保留真实能源、冷却及化学品；须通过资产、公用工程及现场检查证明不存在，不能凭缺少记录推定。实际原包装及新增包装可由瓦楞纸板、LDPE袋、丙烯酸胶黏剂BOPP胶带、完整纸基压敏标签组件及未涂布纸质单据构成。其他包装、水活化胶带、工具物理加工、腐蚀事故或未列直接排放须先补充具体交换的方法扩展，方可声称完整；已有正负荷须保留。 | protrade-delivery; protrade-returns |
| b_gates | 全部记录 | 本系统包含商品：每件真实原始工具与包装的来源从资源开采开始；零售前景从仓库实际收货开始，并纳入所有可归属的线上及订单工作，包括失败订单。发货前须以无损方式检查全新完整工具身份、几何形状、镀层状态和原配置。合格实物交接须有正确、完整、无损商品及收件交接记录；仅发运、到达、合同风险转移或付款均不足。合格放行后的正常拆封、使用和包装处置不纳入，也不算零售缺陷。实物保管在交接时结束；后续合同观察不是仓库或消费者库存。责任退回成员仅在有记录的外部入口重新进入。无关的下游使用保修及维修不纳入；已有或已通知的销售缺陷、未结索赔及其责任退货保持未结。 | protrade-terms; protrade-delivery; protrade-returns |
| b_clock | 全部履约权益历史 | 在得知结果前预先固定来源队列、报告期、合格最终配置h及唯一履约权益ID。每笔真实销售须存档适用的有日期订单、商家政策及消费者条款，记录每项触发事件、期限、日历日或工作日规则、时区、节假日及截止计算。采用适用取消、状态通知、退回期限中的最晚截止，并结清全部已知索赔及关联实物去向后才确认h；时钟冲突或不明确时须取得权威澄清，期间保持未结。PROTRADE案例的消费者取消规则排除周末和法定假日，与简短摘要及损坏通知期限有差异；均不是全类别默认值。终身保修既不是无限零售库存期，也不是设备寿命；后来发现的原销售缺陷按真实日期修订原队列版本。合格且被保留的换货可履行h一次；取消或未履行的h输出为零。退款本身不能证明实物去向，也不会自动否定已合格保留的履约。 | protrade-terms; protrade-returns |
| b_source | 每个原始来源与服务实例 | 实际对象、供应商或配置、状态、验收界面、属性或原生单位不同，须建立独立交换实例。原始g与最终履约权益h作为独立轴保留，记录原来源模型、版本与哈希、原生分量向量B、准确分母D及全部受益者。每个原始工具来源须覆盖开采、合金钢生产及再生成分基准、坯料准备、加热锻造及修边废料、机加工及拉削、淬硬淬火回火、抛光清洗、实际镀层结构（按证据为单层或多层）及镀液、废气、废水处理、检验拒收返工、完整原包装及到零售收货点的入库运输，以及全部辅助材料、公用工程、耗材、资本维护和实际废物排放。须以供应商记录确认实际工艺阶段；遗漏真实阶段即阻断完整性。成品工具投入一次拥有上述上游阶段，不得重复计入通用钢材及完整工具。完整原包装归该来源；重复使用不产生第二次制造。制造商规格仅证明自身产品案例，不证明实际组成、批次质量、清单或标准合规。 | draper-spec; protrade-product |
| b_packages | 全部材料及印刷实例 | 实际来源、成员、物料清单与界面归属必须明确。瓦楞箱及LDPE袋按供应状态计量，与包裹实际携带质量分别测量。胶带为不可分的BOPP与丙烯酸胶黏剂组件，不重复计入所含胶黏剂。标签为完整纸、胶黏剂、离型底纸组件，按实际尺寸、印刷工艺实例计数；完整来源包含基材、底纸、胶黏剂、墨水或碳粉、印刷电力、打印机资本维护及成品验收前转换拒收物与处理。未涂布纸质单据同样包含实际纸张、印刷及验收前拒收物。商家、承包商或顾客印刷均须固定责任人、实际成品验收界面及同源全部受益者。验收后损坏标签或单据及剥离底纸归零售废物一次。记录附着及分离成员历史；运输标签质量不含已剥离底纸；仍附在纸箱或袋上的标签随其载体，不另报一份废物。基材或构造未知阻断该实例。原工厂印刷及标签已含在原来源中，不是新零售投入。 | protrade-returns |
| b_services | 全部原生服务行 | 每张服务卡为有界的单一原生服务实例，须有实际提供者或责任人、类型、配置、场址、时期，并按a_source、a_drivers及c_service提供可独立检查的完整来源资源。仅外部合同供应需要商业合同；自营及责任范围内家庭工作仍须有实际测量责任人和资源边界。商家目录、下单、授权、扣款、清算、取消、冲正、退款、失败、争议、储存、拣货、包装、支持及全部失败和零销售工作不得消失。不得以费用、工资、订单数或付款金额代替环境活动量。实际分量或燃料、排放若不在已核实完整服务来源内，须在完整性声明前补充其原子交换，不得以未定义剩余服务掩盖。 | protrade-terms; protrade-returns |
| b_waste | 全部废物载体 | 每个真实分类载体与处理阶段采用c_waste。未污染的镀层钢拒收工具、带实际附着纸及胶带的瓦楞载体、带附着标签的LDPE载体、移除的BOPP胶带、分离的硅涂层纸基底纸、分离的未涂布印刷纸及完整未用标签组件均为独立实物交换，不再重复计算其中金属或胶黏剂。不得给予回收抵扣、替代收益、默认全程处理，或在重入时新增制造。实际未列混合、污染载体或成员去向不完整，须先作状态特定扩展才能声称完整；质量失踪绝不能算零废物。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| goods | 商品来源 | required | 全部实际原始g | upstream_product | 原始验收计数D独立于Q |
| retail | 互联网履约与责任废物 | required | 全部实际责任活动 | foreground | 最终Q及各原生分量 |

### 过程：商品来源 (`goods`)

#### 输入

##### 产品流

###### 完整镀铬锻造铬钒钢非棘轮两用扳手 (`original_spanner`)

完整原始工具及实际原包装至零售收货；按b_source及a_goods包含商品来源。

- 选定流：完整镀铬锻造铬钒钢非棘轮两用扳手
- 流属性/单位：物品数量 / Item(s)
- 数量规则：T_original_spanner/Q；按cp_original_spanner独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_original_spanner`
- 来源：`draper-spec`; `protrade-product`

### 过程：互联网履约与责任废物 (`retail`)

#### 输入

##### 产品流

###### 瓦楞纸板包裹箱 (`carton`)

实际新增干供应状态纸箱或纸套，再用不重复制造。

- 选定流：瓦楞纸板包裹箱
- 流属性/单位：质量 / kg
- 数量规则：T_carton/Q；按cp_carton独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_carton`
- 来源：

###### 低密度聚乙烯包裹袋 (`bag`)

实际LDPE膜袋，不重复附着标签质量。

- 选定流：低密度聚乙烯包裹袋
- 流属性/单位：质量 / kg
- 数量规则：T_bag/Q；按cp_bag独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_bag`
- 来源：

###### 带丙烯酸压敏胶黏剂的BOPP包装胶带 (`tape`)

实际不可分干态胶带组件，不适用水活化路线。

- 选定流：带丙烯酸压敏胶黏剂的BOPP包装胶带
- 流属性/单位：质量 / kg
- 数量规则：T_tape/Q；按cp_tape独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_tape`
- 来源：

###### 带离型底纸的成品印刷纸基压敏包裹标签组件 (`label`)

一个实际构造尺寸的成品标签组件，完整印刷来源按b_packages。

- 选定流：带离型底纸的成品印刷纸基压敏包裹标签组件
- 流属性/单位：物品数量 / Item(s)
- 数量规则：T_label/Q；按cp_label独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_label`
- 来源：`protrade-returns`

###### 成品印刷未涂布纤维素纸质退货单据 (`document`)

一种实际尺寸及印刷配置的退货或发运单据，此处不含工厂原单据。

- 选定流：成品印刷未涂布纤维素纸质退货单据
- 流属性/单位：物品数量 / Item(s)
- 数量规则：T_document/Q；按cp_document独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_document`
- 来源：`protrade-returns`

###### 常温封闭仓库储存服务 (`space_service`)

一个实测储存空间服务配置，完整覆盖来源运营及建筑资本。

- 选定流：常温封闭仓库储存服务
- 流属性/单位：体积*时间 / m3*h
- 数量规则：T_space_service/Q；按cp_space_service独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_space_service`
- 来源：

###### 人工包裹拣货包装服务 (`pick_service`)

一种真实人工履约活动，来源排除已归其他行的材料印刷及仓库建筑。

- 选定流：人工包裹拣货包装服务
- 流属性/单位：时间 / h
- 数量规则：T_pick_service/Q；按cp_pick_service独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_pick_service`
- 来源：

###### 人工互联网订单客户支持服务 (`support_service`)

真实商家或必要家庭支持与退货准备，不隐藏于服务器或支付次数。

- 选定流：人工互联网订单客户支持服务
- 流属性/单位：时间 / h
- 数量规则：T_support_service/Q；按cp_support_service独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_support_service`
- 来源：

###### 互联网零售物理CPU计算服务 (`cpu_service`)

实际计算实例须有虚拟至物理等效关系和完整计算来源。

- 选定流：互联网零售物理CPU计算服务
- 流属性/单位：核*时间 / core*h
- 数量规则：T_cpu_service/Q；按cp_cpu_service独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_cpu_service`
- 来源：

###### 互联网零售持久数据储存服务 (`data_service`)

实际储存配置记录副本及保留，不重复计算或网络资源。

- 选定流：互联网零售持久数据储存服务
- 流属性/单位：数据量*时间 / GB*h
- 数量规则：T_data_service/Q；按cp_data_service独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_data_service`
- 来源：

###### 互联网零售数据传输服务 (`network_service`)

实际网络路径及传输数据服务，包含活动与预留待机资源。

- 选定流：互联网零售数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：T_network_service/Q；按cp_network_service独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_network_service`
- 来源：

###### 电子支付处理操作服务 (`pay_service`)

实际支付合同中的一种真实操作类型配置；授权不是清算或退款。

- 选定流：电子支付处理操作服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：T_pay_service/Q；按cp_pay_service独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_pay_service`
- 来源：`protrade-terms`

###### 公路包裹货运服务 (`road_service`)

一个实际公路运输配置路段，完整承运来源含空驶负债。

- 选定流：公路包裹货运服务
- 流属性/单位：质量*距离 / t*km
- 数量规则：T_road_service/Q；按cp_road_service独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_road_service`
- 来源：`protrade-delivery`

#### 输出

##### 产品流

###### 包含商品的一件镀铬锻造铬钒钢非棘轮两用扳手互联网零售履约 (`retail_out`)

一项最终合格保留的实际配置完整全新工具履约权益，包含制造与零售。

- 选定流：包含商品的一件镀铬锻造铬钒钢非棘轮两用扳手互联网零售履约
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_retail_out`
- 来源：`protrade-terms`

##### 废物流

###### 拒收镀铬铬钒钢两用扳手 (`w_tool`)

一个在明确界面分类的真实载体，附着物随载体；实际完整阶段处理按c_waste。

- 选定流：拒收镀铬铬钒钢两用扳手
- 流属性/单位：质量 / kg
- 数量规则：T_w_tool/Q；按cp_w_tool独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_w_tool`
- 来源：

###### 带附着标签及包装胶带的废瓦楞纸板载体 (`w_carton`)

一个在明确界面分类的真实载体，附着物随载体；实际完整阶段处理按c_waste。

- 选定流：带附着标签及包装胶带的废瓦楞纸板载体
- 流属性/单位：质量 / kg
- 数量规则：T_w_carton/Q；按cp_w_carton独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_w_carton`
- 来源：

###### 带附着标签的废LDPE袋载体 (`w_bag`)

一个在明确界面分类的真实载体，附着物随载体；实际完整阶段处理按c_waste。

- 选定流：带附着标签的废LDPE袋载体
- 流属性/单位：质量 / kg
- 数量规则：T_w_bag/Q；按cp_w_bag独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_w_bag`
- 来源：

###### 分离的BOPP丙烯酸胶黏剂包装胶带废物 (`w_tape`)

一个在明确界面分类的真实载体，附着物随载体；实际完整阶段处理按c_waste。

- 选定流：分离的BOPP丙烯酸胶黏剂包装胶带废物
- 流属性/单位：质量 / kg
- 数量规则：T_w_tape/Q；按cp_w_tape独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_w_tape`
- 来源：

###### 分离的硅涂层纸基标签离型底纸废物 (`w_liner`)

一个在明确界面分类的真实载体，附着物随载体；实际完整阶段处理按c_waste。

- 选定流：分离的硅涂层纸基标签离型底纸废物
- 流属性/单位：质量 / kg
- 数量规则：T_w_liner/Q；按cp_w_liner独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_w_liner`
- 来源：

###### 分离的未涂布印刷纤维素纸废物 (`w_paper`)

一个在明确界面分类的真实载体，附着物随载体；实际完整阶段处理按c_waste。

- 选定流：分离的未涂布印刷纤维素纸废物
- 流属性/单位：质量 / kg
- 数量规则：T_w_paper/Q；按cp_w_paper独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_w_paper`
- 来源：

###### 带底纸的废完整未用纸基胶黏标签组件 (`w_label`)

一个在明确界面分类的真实载体，附着物随载体；实际完整阶段处理按c_waste。

- 选定流：带底纸的废完整未用纸基胶黏标签组件
- 流属性/单位：质量 / kg
- 数量规则：T_w_label/Q；按cp_w_label独立采集原始量，最终归一化一次。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_w_label`
- 来源：

## 7. 分配与共产品处理

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| a_source | 全部提供者及分量层 | 先划分互斥来源。每层原生资源分量须标为gross_total、有证据的剩余量或已归属目标量。对总量G_k，以同原生单位减去全部受益者互斥直接计量d_ik，R_k=G_k-sum_i(d_ik)，并验证非负。目标X_hk=d_hk+R_k*w_hk/sum_i(w_ik)。已有证据的剩余量仅分配R，不再次扣除直接量。已归属目标量原样保留，不再次分配。完整分母包含其他商品、失败活动及空闲预留容量等全部受益者，且时期、范围须匹配。负剩余量、缺受益者、有正资源但分母为零或权重未知，均阻断完成。 |  |
| a_activity | 全部服务行 | 目标原生服务量A独立来自原生事件或暴露记录，直接活动互斥，并采用a_source相同的总量及剩余量纪律。原生A不得乘任何资源能耗占比或资本寿命比例。按a_drivers独立计算分量X，保留原来源分母D。然后才计算f_hk=X_hk/A_h及n_h=A_h/Q，因此n_h*f_hk=X_hk/Q仅一次。每个配置、原生分量保留自己的系数，不得将不同对象汇成同一流UUID。 |  |
| a_drivers | 全部分量X | 固定驱动量如下：活动计算用实测核秒，待机计算用预留物理核*h；储存用实际字节*h；活动网络用传输字节，待机网络用预留带宽*时间；仓储运营用实际占用或预留m3*h并映射到建筑计量所需面积*h；劳动工作场所运营用映射工作位面积*h，设备运营用实际通电运行时间，不将人时默认成资产时。公路活动燃料按逐段实测载货吨公里分配；空驶燃料、驾驶员及车辆待机以完整路线车辆时间为基础，在路线全部货件间按实测载荷吨公里比例分配；有正资源却无受益者的纯空驶路线保持未结。各商品载荷先由实际内容质量加直接归属携带包装确定，再按该基数比例分配公共包装，之后才核算运输。资本X=完整资产B乘以(目标实际服务等效容量*时间)/(实际可用服务等效容量*可用寿命)，必须保留括号。记录实际投用退役寿命及容量映射，不把保修当寿命，也不假设虚拟核等于物理核。建筑运营和资本拥有不同资源，不得对同一分量双重分配。 |  |
| a_intervals | 全部待机及资本驱动量 | 事件、人员、资产、空间或容量单元须有唯一ID及实际半开时间区间。预留包含占用与空闲子集：合并重叠区间，仅补加真正未预留的占用，不得对同一完整分量累加任务、预留及空闲。区分人员与映射设备、活动与待机资源。保留未使用容量和共同受益者；任何占比前均执行a_source。共享资源总量须与全部目标、非目标输出及留存负债对账。 |  |
| a_goods | 全部原始g及最终h | 每件实物原始g保留来源、配置及完整制造、原包装和入库向量B_g/D_g。互斥来源计数账与原生资源分量向量分别保留。最终合格保留原始件一次拥有完整向量；与尝试履约关联的不可逆丢失或拒收原始件，将其完整可归属向量计入该权益或队列，并纳入最终成功换货负荷；可恢复库存、转售或退供应商原始件携带同一向量与归属历史，不二次制造。不得过早将可恢复退货当不可逆失败，也不得向原权益与转售权益重复计制造。只有包含公共负荷且有证据的可加分量向量才可拆成员，否则正的共同负债保持未结。财务贷项不消除实物负荷。 |  |
| a_scope | 全部完成结果 | 强制结果包含成功及失败的可归属商品和全部零售、支持资源，不是仅增量服务。下游不得再加第二份成功商品数据集。无共产品或避免产品抵扣。其他配置仅可作为具名独立分层或透明组合报告：全部原始可归属分量分子求和后除以sum Q，保留正资源零Q分层；仅正Q加权平均不完整。不同尺寸、容量、功能分层不得宣传为性能可互换。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_original_spanner | goods | original_spanner | foreground_record | 原始ID；供应商；实际尺寸与物料清单；原始验收计数D；B原生分量；批次；来源模型版本哈希；入库界面；不可逆或转售归属 | 逐实物来源核对供应商记录及校准工具净重和包装称重；审计b_source全部阶段和原始全部受益者。 原始量、原生D及分量X独立保留；按c_goods归属后按c_normal每参考流仅除Q一次。 | Item(s) | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_carton | retail | carton | foreground_record | 来源ID；纸板构造；干质量；新用及再用ID；皮重；尺寸；全部包裹内容 | 以校准秤逐实际构造尺寸称重或取可追溯批样；计数耗用件并与全部受益者对账。 原始量、原生D及分量X独立保留；按c_pack归属后按c_normal每参考流仅除Q一次。 | kg | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_bag | retail | bag | foreground_record | 来源；聚合物及封口构造；清洁供应质量；新用再用ID；批次；拒收物 | 核对树脂及物料清单，称量实际袋批次；整体封口归准确组件来源。 原始量、原生D及分量X独立保留；按c_pack归属后按c_normal每参考流仅除Q一次。 | kg | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_tape | retail | tape | foreground_record | 卷及来源；BOPP丙烯酸结构；长度；实际单位长度质量；卷芯皮重；贴用及拒收长度 | 测量去卷芯的卷质量差，并以长度及校准单位长度质量交叉核对；保留完整胶黏剂组件。 原始量、原生D及分量X独立保留；按c_pack归属后按c_normal每参考流仅除Q一次。 | kg | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_label | retail | label | foreground_record | 标签及来源ID；尺寸；纸胶底纸物料清单；验收件数；墨或碳粉；电力；打印机；拒收物；剥离质量 | 在声明界面计数实际验收印刷组件；称整件与剥离底纸，审计完整印刷资源及全部受益者。 原始量、原生D及分量X独立保留；按c_pack归属后按c_normal每参考流仅除Q一次。 | Item(s) | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_document | retail | document | foreground_record | 单据及来源ID；纸等级；尺寸；验收件数；印刷责任人；墨或碳粉；电力；打印机；拒收物 | 逐笔记录商家、承包商或责任顾客印刷事件与界面；审计纸张及印刷完整来源，资本仅一次。 原始量、原生D及分量X独立保留；按c_pack归属后按c_normal每参考流仅除Q一次。 | Item(s) | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_space_service | retail | space_service | foreground_record | 责任人场址；空间单元；实际尺寸；预留占用区间；全部货品；建筑计量；容量；寿命 | 积分实测互斥m3和小时，合并预留；按a_drivers独立采集电水清洁建筑及资产谱。 原始量、原生D及分量X独立保留；按c_service归属后按c_normal每参考流仅除Q一次。 | m3*h | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_pick_service | retail | pick_service | foreground_record | 人员活动责任人；起止；全部任务受益者；工作位资产映射；通电时间；服务来源B/D | 逐人员记录任务区间及真实待命排班，另映射设备；来源含设备运营资本维护及互斥工作场所资源。 原始量、原生D及分量X独立保留；按c_service归属后按c_normal每参考流仅除Q一次。 | h | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_support_service | retail | support_service | foreground_record | 人员责任人；联系或准备类型；起止；预留班次；全部受益者；办公资产；实际家庭资源 | 记录咨询取消失败退货争议人时；映射完整实际工作资源，分开印刷及包装分量。 原始量、原生D及分量X独立保留；按c_service归属后按c_normal每参考流仅除Q一次。 | h | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_cpu_service | retail | cpu_service | foreground_record | 提供者合同；物理核；虚拟映射；活动核秒；预留；任务ID；全部租户；设备电力冷却资本 | 读取实际调度预留和物理资产计量；采用a_drivers，不假设vCPU等于物理核。 原始量、原生D及分量X独立保留；按c_service归属后按c_normal每参考流仅除Q一次。 | core*h | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_data_service | retail | data_service | foreground_record | 提供者合同；字节；时间；预留；副本；GB定义；全部租户；储存资产；电力资本 | 积分实际字节时间并合并预留；仅提供者单位一致时用十进制GB=10^9字节；副本仅计一次。 原始量、原生D及分量X独立保留；按c_service归属后按c_normal每参考流仅除Q一次。 | GB*h | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_network_service | retail | network_service | foreground_record | 提供者合同路径；传输字节；重试；带宽预留时间；全部用户；GB基准；网络资产电力资本 | 读取接口服务计数与预留，含失败流量；记录GB换算及全部提供者资源覆盖。 原始量、原生D及分量X独立保留；按c_service归属后按c_normal每参考流仅除Q一次。 | GB | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_pay_service | retail | pay_service | foreground_record | 处理者合同类型；操作唯一ID；授权扣款清算冲正退款失败争议；全部客户；原生计数D；资源分量 | 按准确类型计数原始操作记录，含重复及失败；独立审计提供者计算储存网络人工资本资源，排除商家已拥有的重复量。 原始量、原生D及分量X独立保留；按c_service归属后按c_normal每参考流仅除Q一次。 | Item(s) | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_road_service | retail | road_service | foreground_record | 承运者合同路线段；起讫；日期；实测携带质量；公路km；全部货件；空段；燃料；车辆寿命容量 | 用追踪、公路里程日志及校准包裹质量；按c_road审计完整活动待机资本维护站点驾驶员及失败退回覆盖。 原始量、原生D及分量X独立保留；按c_road归属后按c_normal每参考流仅除Q一次。 | t*km | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_retail_out | retail | retail_out | foreground_record | 权益ID；最终配置；全部原始g；订单政策日期；放行；索赔退回换货退款；截止日历；最终决定 | 将原始订单及签收与全部后续历史及b_clock关联；完成必要闭合后仅确认一项最终权益。 原始量、原生D及分量X独立保留；按c_final归属后按c_normal每参考流仅除Q一次。 | Item(s) | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_w_tool | retail | w_tool | foreground_record | 来源成员原源；载体状态物料清单；校准皮重毛重净重；生成；有符号界面移动；重入；持有在途；接收阶段验收资源 | 以校准秤逐真实载体状态称重并保留监管链；匹配移动ID、接收净验收拒收及实测阶段资源，不由发运推断全处理。 原始量、原生D及分量X独立保留；按c_waste归属后按c_normal每参考流仅除Q一次。 | kg | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_w_carton | retail | w_carton | foreground_record | 来源成员原源；载体状态物料清单；校准皮重毛重净重；生成；有符号界面移动；重入；持有在途；接收阶段验收资源 | 以校准秤逐真实载体状态称重并保留监管链；匹配移动ID、接收净验收拒收及实测阶段资源，不由发运推断全处理。 原始量、原生D及分量X独立保留；按c_waste归属后按c_normal每参考流仅除Q一次。 | kg | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_w_bag | retail | w_bag | foreground_record | 来源成员原源；载体状态物料清单；校准皮重毛重净重；生成；有符号界面移动；重入；持有在途；接收阶段验收资源 | 以校准秤逐真实载体状态称重并保留监管链；匹配移动ID、接收净验收拒收及实测阶段资源，不由发运推断全处理。 原始量、原生D及分量X独立保留；按c_waste归属后按c_normal每参考流仅除Q一次。 | kg | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_w_tape | retail | w_tape | foreground_record | 来源成员原源；载体状态物料清单；校准皮重毛重净重；生成；有符号界面移动；重入；持有在途；接收阶段验收资源 | 以校准秤逐真实载体状态称重并保留监管链；匹配移动ID、接收净验收拒收及实测阶段资源，不由发运推断全处理。 原始量、原生D及分量X独立保留；按c_waste归属后按c_normal每参考流仅除Q一次。 | kg | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_w_liner | retail | w_liner | foreground_record | 来源成员原源；载体状态物料清单；校准皮重毛重净重；生成；有符号界面移动；重入；持有在途；接收阶段验收资源 | 以校准秤逐真实载体状态称重并保留监管链；匹配移动ID、接收净验收拒收及实测阶段资源，不由发运推断全处理。 原始量、原生D及分量X独立保留；按c_waste归属后按c_normal每参考流仅除Q一次。 | kg | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_w_paper | retail | w_paper | foreground_record | 来源成员原源；载体状态物料清单；校准皮重毛重净重；生成；有符号界面移动；重入；持有在途；接收阶段验收资源 | 以校准秤逐真实载体状态称重并保留监管链；匹配移动ID、接收净验收拒收及实测阶段资源，不由发运推断全处理。 原始量、原生D及分量X独立保留；按c_waste归属后按c_normal每参考流仅除Q一次。 | kg | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |
| cp_w_label | retail | w_label | foreground_record | 来源成员原源；载体状态物料清单；校准皮重毛重净重；生成；有符号界面移动；重入；持有在途；接收阶段验收资源 | 以校准秤逐真实载体状态称重并保留监管链；匹配移动ID、接收净验收拒收及实测阶段资源，不由发运推断全处理。 原始量、原生D及分量X独立保留；按c_waste归属后按c_normal每参考流仅除Q一次。 | kg | 逐事件及来源计量区间 | 完整预设队列及责任后续闭合 | 实际责任人场址及全部受益者 | 每参考流 | 原始凭证及哈希、校准、唯一ID、全受益者对账；b_source至b_waste及a_source至a_scope适用。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_final | retail_out | Q=sum_h I_h，I_h仅在b_gates及b_clock规定的最终合格保留履约后取一；无论发出多少次换货，每个权益h最多一个I_h。保留实际最终配置及每个不同原始前驱g。Q=0时保留全部分子为未结负债，不生成单位结果。 | entitlement_history; final_configuration; cp_retail_out | Q; 最终权益账 | protrade-terms; protrade-returns |
| c_normal | 所有清单行 | 每个准确交换实例j按a_source、a_activity、a_goods及c_waste保留原生原始总量和可归属分子T_j；归一化数量n_j=T_j/Q。最终Q仅除一次；上游原生D_j、制造计数、原生A及分量X都不是Q。本规则不给具体数量或换算默认值。 | T_j; Q; original_source; instance_id | n_j; 原生归属账 |  |
| c_goods | original_spanner | 每个原始g的匹配来源系数v_gk=B_gk/D_g采用原始验收工具计数D_g和各分量原生单位。按a_goods将完整或可加原始向量归属最终h，明确y_gh归属和未结状态：y_gh为实际原始g归属h的非负原始件数，sum_h(y_gh)加留存、转出及未结原始计数归属须等于真实g计数；R_hk=sum_g(y_gh*v_gk)。仅相加原生单位兼容分量。来源计数不能由kg或kWh分量相加取得，也不得把g重命名为h。本卡原始计数T可因不可逆失败原始件大于Q。 | B_gk; D_g; y_gh; cp_original_spanner; Q | 原始数量; R_hk/Q |  |
| c_stock | 所有实物成员 | 每个互斥保管单元：closing=opening+new_receipts+external_reentry+internal_in-internal_out-consumer_release-supplier_transfer-waste_generation-loss。仓库与承运内部移动采用同一来源目的移动ID，等量反号；合格放行后消费者在零售库存外。原始实物来源及成员ID贯穿退货和重包装。重入不是新收货或制造。期初期末持有库存不得加入生成量；须有有符号计数及同状态质量对账并明确差异。 | member_ids; movement_ids; opening; receipts; release; fate; closing | 有符号保管余额; 未结差异 |  |
| c_service | space_service; pick_service; support_service; cpu_service; data_service; network_service; pay_service; road_service | 每个准确提供者、服务类型、配置及时期，按本行cp采集原生A和完整分量来源B/D。按a_activity固定全部受益者份额，依a_source、a_drivers及a_intervals逐分量推导X。保留与来源系数B_k/D_k相同单位的原分母D_k及实际目标分量活动E_hk，互斥归属后X_hk=(B_k/D_k)*E_hk。n=A/Q，f_k=X_k/A；有正资源但A=0或Q=0单元保持未结负债，不能相除或静默舍弃。不得假设每销售一次付款或每包裹一次打印。 | native_A; B_k; D_k; E_hk; cp_space_service; cp_pick_service; cp_support_service; cp_cpu_service; cp_data_service; cp_network_service; cp_pay_service; cp_road_service; Q | n; 逐分量f_k; X_k/Q | protrade-terms |
| c_pack | carton; bag; tape; label; document | 逐包装成员保留原始制造归属账：其可归属首次使用或不可逆报废仅计一次，包括携带尚未归属原始负荷的期初库存。未耗用期末或转出库存携带原有向量留给后续受益者；不得以本期采购减全部期末库存，也不得再次计入已归属期初或再用成员。按c_stock对账收货、期初期末、首次使用、报废及转移；再用不二次制造，但实际准备仍计入。验收件数、实际尺寸物料清单的质量、实测印刷拒收物及全部受益者印刷X分别保留。印刷来源已含墨、电力或资本时，在商家或支持总资源池分配剩余量前扣除相同分量；须导出全部受益者的直接印刷分量，不限目标。混合包裹b_i=实测内容质量_i+直接归属携带包装_i；公共携带包装质量c按c*b_i/sum_i(b_i)分配。不携带底纸不入b或c；记录实际含水状态、皮重与未知项。 | source_BOM; accepted_units; measured_mass; print_components; b_i; c; Q | 材料范围; 非循环载荷份额; 印刷对账 | protrade-returns |
| c_road | road_service | 原生A=sum_legs(实测载荷吨数*实际公路距离km)，逐个载货路段唯一，不重复original_spanner已含的原入库运输。按a_drivers分别推导燃料、能源、资本、维护、驾驶员及站点资源，包括空驶和失败路线；这些分量不减少A。纳入出库、拒收或失败投递、商家责任下顾客退货准备、收取、换货及退回重入。同一界面的处理运输仅归c_waste；不设默认距离或装载因子。 | actual_leg; payload; distance; tour; cp_road_service; Q | 原生吨公里; 分量X; 公路量A/Q | protrade-delivery; protrade-returns |
| c_waste | w_tool; w_carton; w_bag; w_tape; w_liner; w_paper; w_label | 逐来源成员载体：来源持有单元closing_held=opening_held+new_generation+external_reentry+internal_transfer_in-dispatch-onsite_conversion-internal_transfer_out。另行在途余额closing_transit=opening_transit+dispatch-receiver_net_acceptance-return_to_origin-other_confirmed_exit。场内转换及接收阶段保留输出残余物、转移与资源；dispatch仅为界面物流，不是新增生成或处理。发运退回须匹配移动ID；内部重入抵消先前物流移动。固定界面和时期的真实净外向载体T=外向穿越-内向穿越，与new_generation不同；须对账期初期末持有与在途库存。逐接收处理阶段采用实际净接收量和真实资源X_stage，含拒收、返工、部分处理，阶段B/D匹配该范围。阶段分量只加一次后除Q，不得对每次发运套默认全处理因子。分离成员减少父载体，仅形成真实子成员转移，不二次初始生成；附着成员留在父载体。 | carrier_origin; signed_movement; held_states; stage_acceptance; B; D; X_stage; Q | 净载体交换T/Q; 阶段资源向量/Q; 未结负债 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | 全部实例 | 每个未绑定具体流在完整可用数据集前均须独立直读：准确实际实例对象、官方中英文名、UUID、状态、类型、状态介质、参考属性单位与来源版本日期哈希凭证一致。计数支持UUID仅绑定计数属性单位，不识别商品或支付服务。不得近名替代。 | 逐实例官方响应及匹配凭证哈希；来源模型身份与实际物料清单。 |
| dq_complete | 全部上游及服务 | 按b_source、b_services及a_drivers纳入全部正的实际制造、服务阶段及责任资源。条件不存在须有现场合同资产事件证据。身份未绑定或数量缺失保持未结，不可标核实或零；不完整服务来源不能用费用或平均订单因子代替。 | 阶段资源归属矩阵、有符号计量对账、完整服务来源B/D和受益者。 |
| dq_measure | 全部cp记录 | 逐真实事件及计量区间采集原生原始量，覆盖完整预设时期，包括待机假日失败及零输出分层。校准秤表，保留时区容量物料清单、抽样方案和不确定性。不以目录质量当批次实测质量，不虚构数字换算。 | 原始事件日志、校准、完整时期覆盖、独立发票库存计量核对及缺失登记。 |
| dq_closure | 全部队列 | 按真实原始与最终权益轴保留未结库存、共同负债、零分母及后续索赔，不得事后缩期隐藏。政策期限未知或实物去向未结阻断最终Q与完整性。 | b_clock计算及适用证据、c_stock和c_waste对账、有日期版本更正。 |

## 9. 校验规则

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | 全部数据包 | 在数据集元数据、过程说明或等效字段声明全部必需限定信息，并提供b_class及b_route证据。最终配置与真实原始来源保持分离。品牌与SKU用于追溯，不是唯一适用门槛。 |  |
| v_count | 全部输出 | retail_out明确为每参考流1 Item(s)；最终Q按c_final，不额外输出重复换货，保留全部原始负荷。 |  |
| v_sources | 全部行 | 每卡、协议及来源实例的对象过程方向类型状态单位和实际采集字段一致。准确原始B/D、原生服务A及分量X分别有证据，c_normal最终仅除Q一次。 |  |
| v_ownership | 全部资源 | 逐分量层证明全部受益者直接、剩余及已归属量，包括印刷扣重、原商品及携带包装；完整资本及其中原件不得再作部件重复计算。实际更换须有日期并与完整资产来源不重叠。 |  |
| v_balance | 全部实物历史 | 要求c_stock及c_waste有符号载体成员对账、互斥保管、真实重入及逐阶段验收量。不得以逐发运重复处理、成员缺失或材料抵扣闭合未结余额。 |  |
| v_readiness | 全部结果 | 具有未绑定具体流的候选自编方法不是科学批准，也不是已测完整LCA。完整结果须解决全部实际身份数量来源受益者时钟去向并完成全部必要服务；零或未知分母及实际越界过程阻断该声明。 |  |

## 10. 发布数据集画像

| Field | Value |
| --- | --- |
| dataset_role | goods_inclusive_retail |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅同配置同路线完整来源的具名数据，不证明不同尺寸功能等效 |
| excluded_use | 仅增量服务、整CPC类别默认、科学或法规合规证明、下游重复商品 |
| required_metadata | 全部必需限定信息、各实际来源与最终权益轴、逐实例协议、完整时期和a_scope组合方法 |
| required_quality_disclosure | 全部未绑定身份、缺数据、资源覆盖、零分母、未结库存及索赔，不确定性及源版本 |
| update_trigger | 实际配置路线政策来源变化或后续事件，按真实日期更正原队列版本 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc62365 | official_guidance | UNSD CPC Version3.0 subclass62365; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62365 | 互联网贸易手动扳手属于4292子集，narrower关系，不证明方法批准 |
| draper-spec | standard | Draper Tools35386 14mm 产品规格说明; https://www.drapertools.com/product/35386/draper-expert-combination-spanner-14mm/ | 制造商自身锻造铬钒钢、淬硬回火镀铬及端部案例；不作实际LCI或各规格默认 |
| protrade-product | standard | PROTRADE Draper combination spanners listing35378DRA/20552 13mm; https://www.protrade.co.uk/manufacturer/draper-combination-spanners-10 | 真实单只工具零售及同族描述案例，不与35386拼成同一商品或实测成交 |
| protrade-terms | standard | PROTRADE Terms and Conditions, PartA sections3-9; https://www.protrade.co.uk/terms-and-conditions | 实际消费者订单、取消日历及支付规则案例，须核对真实适用版本；非法律意见 |
| protrade-delivery | handbook | PROTRADE Delivery Information; https://www.protrade.co.uk/delivery-information | 签收、追踪及投递失败案例；不证明实际公路模式或现场数量 |
| protrade-returns | handbook | PROTRADE Returns and Exchanges; https://www.protrade.co.uk/returns | 退货单打印、包装、收取检验换货案例；与详细条款日历差异按b_clock处理 |
| draper-business | standard | Draper Tools Terms of Business; https://www.drapertools.com/terms-of-business | 制造商声明不直接向公众零售；不得将模板退货页当真实商家合同 |
