---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-coffee-tea-and-spices
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物负担的工厂包装纯红茶袋泡茶市场摊位零售

## 1. 范围与适用性

适用scope_gate及全部边界/计量/采集规则。本文是产品类方法，不是实际交易或完整现场数据。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-coffee-tea-and-spices |
| classification_refs | CPC 3.0 62427; narrower |
| covered_products | 工厂将干燥氧化山茶属茶树Camellia sinensis红茶装入浸泡过滤袋，以原始完整零售包装在临时市场摊位面对面向最终消费者销售。各品牌、产地、红茶拼配、袋数、标称净重及滤袋/外包装结构均可适用。每个实际配置g记录茶叶身份/产地、袋数、茶叶净含量、滤袋/线/标签/独立封套/外包装组成、供应者、批次和声明储存条件；逐g独立计算。准入不由单个尺寸、品牌或SKU决定。 |
| excluded_products | 排除散装未包装茶、绿/白/乌龙/草本茶、调味混合物、脱咖啡因茶、速溶提取物、即饮饮料、现场冲泡/试饮、重新包装/拼配、冷藏、批发、固定店铺及网络/邮购/自动售货/上门路线。这些具有不同组成、转换、加工或服务边界。工厂包装滤袋配置确定可计件卫生搬运对象及随货包装，纯普通红茶固定上游加工类别而不设任意等级。发生被排除活动须扩展并审查方法，不得删除其负担。最终保留交付后的消费者出行、冲泡和通常处置在本零售服务外。 |
| representative_product | 跨品牌及包装配置的工厂包装纯红茶袋泡茶。 |
| production_route | 茶树种植→萎凋/揉捻/氧化/干燥及拼配→滤袋填装及零售包装→供应商发运→公路运输及干燥保管→摊位展示和完整包装交付→原件组索赔/退回结清。 |
| market_state | 干燥成品茶，完整原零售包装，实际保管及交付状态。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一件完整工厂包装纯红茶袋泡茶的市场摊位零售供应 |
| How much | 最终保留的一件完整g零售包装。 |
| How well | 身份/完整性/储存/期限符合已声明验收条件；未知不合格。 |
| How long or cycle | 原包装组至全部责任索赔结清。 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一件完整工厂包装纯红茶袋泡茶的市场摊位零售供应 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | g/茶身份及产地/滤袋数/核实含量/包装组成/供应方/批次；原件ID/权益；关口/来源B/D及哈希；场址/责任/期间；验收/退回/终态；不确定性及未验证身份。 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | 完整零售包装供应数量 | Item(s) | 参考量1 Item(s)，Q按c_count；件数不由质量换算，所有本征活动及库存独立采集。 |
| m_units | all inventory rows |  |  | 各卡保留本征单位，只除Q一次；1000kg=1t、3600s=1h。不设通用包装重、袋数、含量或体积密度换算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 货物来源从茶种植到供应商发运；零售采集从该发运开始。 |
| starting_condition_role | 含货物的零售服务来源交接。 |
| product_classification_scope | CPC3.0 62427; narrower |
| recursive_input_rule | 同件退回/内转携带原向量，不新增递归零售服务。 |
| upstream_dataset_requirement | 实际g、准确关口及完整来源B/D/哈希，逐组件不重复。 |
| disclosure | 完整范围、发生/未发生证据、数量/来源/身份缺口。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 工厂将干燥氧化山茶属茶树Camellia sinensis红茶装入浸泡过滤袋，以原始完整零售包装在临时市场摊位面对面向最终消费者销售。各品牌、产地、红茶拼配、袋数、标称净重及滤袋/外包装结构均可适用。每个实际配置g记录茶叶身份/产地、袋数、茶叶净含量、滤袋/线/标签/独立封套/外包装组成、供应者、批次和声明储存条件；逐g独立计算。准入不由单个尺寸、品牌或SKU决定。 排除散装未包装茶、绿/白/乌龙/草本茶、调味混合物、脱咖啡因茶、速溶提取物、即饮饮料、现场冲泡/试饮、重新包装/拼配、冷藏、批发、固定店铺及网络/邮购/自动售货/上门路线。这些具有不同组成、转换、加工或服务边界。工厂包装滤袋配置确定可计件卫生搬运对象及随货包装，纯普通红茶固定上游加工类别而不设任意等级。发生被排除活动须扩展并审查方法，不得删除其负担。最终保留交付后的消费者出行、冲泡和通常处置在本零售服务外。 | un-route; un-leaf; twinings; yorkshire |
| reference_gate | retail_service | 一个Item(s)指声明g的一件完整原始零售包装，含其全部茶滤袋和初级包装，经合格交付后最终保留；不指单个滤袋、多个零售包装的运输箱、支付、kg或杯。Q为唯一最终保留包装件数，不是总发出量或营业额。袋数及实际/经核实标示茶叶含量为配置元数据，不用于质量到件数换算。仅同g同关口可比较，或另测内容物并显式改变功能基准；不声称营养或饮料等价。 |  |
| gates | goods; road; custody; handling | 货物来源含种植及农业投入/排放、实际茶叶制造/拼配、滤袋/线/标签/封套及零售外包装、包装能源、生产废品、设施及至供应商发运的运输。零售从该发运开始，含公路趟次、干燥保管、摊位占用、搬运、销售/支付、退回、损失及责任处理。货物不是零负担。转入期初库存携带原上游及累计零售向量。供应商和零售来源须共用准确且不重叠的发运接口。 |  |
| source_gate | all source-linked inputs | 逐实际供应方/配置/阶段保留合同、来源模型哈希、本征服务产出D>0及同场址/期间完整匹配资源向量B，以B/D为本征因子。含消耗能源/水/材料、所需人员和仪器活动、资本制造/维护/寿命/处置、实际排放和废物处理。自营与外包服务采用同等记录展开。维护组件级归属及全部受益者分母。价格、供应方名称、泛称Item(s)或仅发票不能提供物理因子。资源覆盖缺失是不完整，不是零。 公路/支付按c_component_target、c_transport及c_payment_resources取得实际目标转移前向量，并匹配独立观测原生A_road/N_auth；全服务方B/D不是目标来源。其明确零原生正资源绝对量路径不虚造活动。 保管/摊位/搬运按c_shared_resources采用同样准确目标X_shared/A路径，含零原生绝对量路径。 |  |
| custody_gate | goods; custody; stall; discard | 采用制造者批次特定干燥储存及验收说明；不规定通用含水率、温度或货架期数字。收货及每次发出/退回检查身份、件数、包装完整、污染、异味、期限及保管历史。记录各段温度/相对湿度、事件和时间；验收未知/失败须隔离并排除于Q。包装—大气交换采用c_exchange逐物种逐方向、与实际包装、茶、条件及时长匹配的已验证系数。质量稳定或未观察事件不能证明相反方向交换为零。本方法不虚设强制实验，也不接纳未匹配净质量漂移作为系数。实际采用委托试验建立界限时，须按source_gate保留特定方法/配置/运行次数、完整人员/仪器/空间/能源/水/试剂/快递/残余资源及隔离破坏样品去向；来源测量不是免费测试。 | yorkshire |
| ownership | road; custody; stall; handling; payment; paper; treat | 公路拥有车辆/驾驶员/燃料/维护及其提供运输包装。保管拥有摊外储存空间、储存资产、能源、定期清洁及其时间关口的包装—大气交换。摊位拥有实际面积、棚/展示资产、能源、保洁及摊位保管期间交换。搬运拥有记录的操作人员工时及独立拥有的搬运设备，排除公路驾驶员及保管/摊位已含空间能源。支付仅拥有明确类型支付网络操作。每项资源组件仅一个归属；独立拥有的人员和空间同时发生不构成重复。商户加纸袋及废物处理仅在服务B未含时另列。原滤袋/零售包装随货物内含，不再加计。 |  |
| return_boundary | goods; opening; retail_service; carry; supplier_return; transfer | 客户发出G及退回R为本闭合原件组模型内部事件，不另作外部产品输入/输出交换。只有最终保留服务Q为客户边界产出。c_stock保留实体G/R件数及原向量，含破损退回。跨模型供应商或跨址转移则采用明确出/入卡、准确匹配交接及原向量收据；破损材料须按实际状态去向分类，不纳为完整库存。 |  |
| tea_source_allocation | goods | 首先隔离实际独立种植/制造路线及直接可归属作业。仅含可用干茶等级（含可售茶末）的共同阶段，保持c_tea_source实测干茶质量分配，鲜叶不作干茶或零售Q。有真实非茶共同有用产出时，先细分其完整责任和可计量共享服务；对机理/记录证明物理关系不能提供可用分配依据的不可分剩余阶段池，固定用tea_non_tea_economic分全部有用产出，包括茶。不能把非茶输出塞入茶干质量分母、只扣后处理或将供方选择当方法。额外物理机理有可用依据时先按a_causal_source/c_causal_source执行；q_joint_mechanism区分须固定整池经济处理的固有归属不可用与暂缺物理证据。完成茶来源分配后，才按实际材料/工序驱动加入各原包装配置专属资源。 | ghg-product-2011 |
| tea_non_tea_economic | goods | 细分及适用固定物理方法之后，若q_joint_mechanism确认physical_allocation_unusable，即物理关系本身不能建立或不能用作分配依据，本分支必须用于指定整个剩余共同池。这包含有据非线性交互或实体固定联产比导致无法确定可用产出专属物理贡献的情形，即便总生产机理已知。若存在可用且验证过的物理依据，非线性本身不够构成回退。此回退方法已固定，不要求供方自选方法或新增机理专属PCR研发。通常可补的表计/产出/库存记录、可获取系数或验证缺失，属missing_field_evidence，不属本准入条件；不能因方便或结果更低切换。签字来源判定记录实际机理/约束、检验过的适用物理依据及其不能表达贡献的原因，与尚待采集记录分别列明。按来源层级检查显著纯品牌溢价、供给约束和关联交易价格影响；采用有据且不含这些影响的同关口相同物理品级价值，保留实际第三方对照及后续成本扣减证据。禁止任意校正价格；缺可靠关口估值仍属证据不完整，不能赋零。本PCR固定将整个剩余池按经济价值分配，包含目标产品及全部其他有用产出；不能保留目标的物理份额再追加共产品经济份额。各产出用实际净数量q_j和进一步加工前的同阶段关口单位价值p_j，统一货币/基准日期，按匹配生产年度12个月数量加权关口价格；v_j=q_j*p_j，R=B_gross-sum_all D_j，X_j=D_j+R*v_j/sum_all v。D_j为互斥且单独计量的产品专属作业；此类作业不能把产品从剩余共同生产受益者中移除。已是剩余R不得再次扣除，已归属X直接使用。全部有用生产产出含已分配成品库存均参加；库存保留准确向量，后续放行不再分配。闭合前将未解决在制品及继承期初库存按实际向量单独保留；损失/废物不获产品价值或抵扣，其负责生产/处理资源仅一次留在B。每项有用产出均留在完整产出集，采用有据非负关口价值。独立证实真实零关口价值的有用产出保留v_j=0，总价值分母为正时经济权重为零；不得虚构正价或删产出。未分类的零值、负值、缺失或不可靠价值须核实实体分类/估值证据并保持不完整，不能截零或当作已核真实零值。处置费不是产品价值。R=0无需除法；正R但总价值缺失或非正时保留绝对责任并判不完整；负R或负数量须修正。X_target是全部已分配生产产出的向量，不是发运向量。保留单位/批次谱系：继承期初库存向量与本期生产向量，须对到实际放行/发运、期末结存和其他外转互斥向量。均质新产出分拆按占实际该产出数量的实测份额携带向量，或保留直接追踪原件/批次向量；库存放行携原已分配向量，不再分配。生产损失/废物及其处理已一次留在负责有用产出的X；后续库存损失把原向量留在负责履行/损失队列，不得作为库存外转抵扣或再次添加生产损失项。发运因子仅为V_actual_dispatch/actual_target_dispatch；不得把全期间X_target除以较小发运量。仅将准确实际放行向量携入零售队列一次。要求全产出/组件sum X=B对账、供接转移编号及价格期间敏感性（各年度实测最低/最高关口单价）；敏感性不替代固定基准分支。无替代抵扣。 | ghg-product-2011 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 含货物负担的工厂包装纯红茶袋泡茶市场摊位零售 | required | 实际满足scope_gate | foreground | retail_service |

### 过程：含货物负担的工厂包装纯红茶袋泡茶市场摊位零售 (`retail`)

#### 输入

##### 产品流

###### 工厂包装纯红茶滤袋零售包装 (`goods`)

供应商发运关口新购完整包装，按g计P。货物来源含全部声明初级包装，不是散茶质量。实体件数为P/Q，但最终服务负担依vector规则，转出/期末库存向量不得重复计入。

- 选定流: 工厂包装纯红茶滤袋零售包装
- 流属性/单位: 完整零售包装数量 / Item(s)
- 数量规则: P / Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `c_stock`

###### 转入的工厂包装纯红茶零售包装 (`opening`)

期初及转入包装携带原向量，不算新制造。S0与Tin分别保留交接证据。

- 选定流: 转入的工厂包装纯红茶零售包装
- 流属性/单位: 完整零售包装数量 / Item(s)
- 数量规则: (S0 + Tin) / Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `c_stock`

###### 闭合趟次公路货运 (`road`)

归属本组的实际装载毛质量吨公里，含每次有载退回腿；本征完整趟次因子按shared含空驶及全部车辆/驾驶员资源。 X_road依c_transport互斥毛/残余/已分配路径计算。零tkm不删除直接有据正趟次资源。

- 选定流: 闭合趟次公路货运
- 流属性/单位: 质量距离 / tkm
- 数量规则: A_road / Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `c_road`

###### 包装茶摊外干燥仓储占用 (`custody`)

实占摊外面积时间；边界明确来源含完整干燥仓储服务及custody_gate包装交换，不含摊位时间。

- 选定流: 包装茶摊外干燥仓储占用
- 流属性/单位: 面积时间 / m2*h
- 数量规则: A_custody / Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `c_space`

###### 临时干货市场摊位占用 (`stall`)

实际摊位占地面积时间，含布设/收摊及应归闲置期；来源按ownership含空间、棚/展示资产及公用资源。

- 选定流: 临时干货市场摊位占用
- 流属性/单位: 面积时间 / m2*h
- 数量规则: A_stall / Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `c_space`

###### 包装茶零售操作工作 (`handling`)

计时收货/点数/展示/交付/退回工作；一项匹配操作工时服务，含未归其他方的实际搬运设备。来源披露工作/出差边界，不引入无依据人员食物因子。

- 选定流: 包装茶零售操作工作
- 流属性/单位: 时间 / h
- 数量规则: A_handling / Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `c_work`

###### 电子支付授权尝试生命周期 (`payment`)

电子销售条件项：一个Item(s)是声明服务方/配置的一次原授权尝试生命周期，含失败及至索赔结清全部实际关联扣款/退款/结算。c_payment_resources固定实际目标组件向量，独立观测N_auth为正时F_payment=X_payment/N_auth，不按全服务方件数平均。不是费用或任意单个网络事件。

- 选定流: 电子支付授权尝试生命周期
- 流属性/单位: 授权尝试生命周期数量 / Item(s)
- 数量规则: N_auth / Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `c_payment`

###### 未涂布牛皮纸手提袋 (`paper`)

条件项为商户另加未涂布牛皮纸手提袋，称供应干态质量；不要求必用。实际其他手提材料须有其原子卡/来源，不能冒用此名。排除服务来源已含袋。

- 选定流: 未涂布牛皮纸手提袋
- 流属性/单位: 质量 / kg
- 数量规则: A_paper / Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `c_material`

###### 废弃包装红茶处理 (`treat`)

一项边界明确的整包装红茶废物合同处理链，准确约定接收进料组成和路线。A_treat为链入口实测验收kg事件量，退回再接收批次分别标识；不是生成W或内部阶段吞吐之和。c_treatment记录各阶段验收A_s及实际资源X_s，含失败/部分完成阶段和具唯一ID的重复工作。来源仅含其拥有的收运/运输/处理组件；商户独立控制的公路腿归road。入口验收为零时，已发生应归X_s仍直接进入B_retained/Q，不虚造验收kg或零因子。

- 选定流: 废弃包装红茶处理
- 流属性/单位: 质量 / kg
- 数量规则: A_treat / Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `c_waste`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 一件完整工厂包装纯红茶袋泡茶的市场摊位零售供应 (`retail_service`)

合格最终保留零售供应，含货物及分配损失/服务。总实体发出G另记并对账；实体平衡中不得以Q替代G。

- 选定流: 一件完整工厂包装纯红茶袋泡茶的市场摊位零售供应
- 流属性/单位: 供应完整零售包装数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `c_stock`

###### 期末库存完整红茶零售包装 (`carry`)

期末库存携带准确原始及累计向量，未完成销售不是Q。

- 选定流: 期末库存完整红茶零售包装
- 流属性/单位: 完整零售包装数量 / Item(s)
- 数量规则: S1 / Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `c_stock`

###### 退供应商红茶零售包装 (`supplier_return`)

实体退供应商，附责任验收及向量交接；退款独立，不是避免产品。

- 选定流: 退供应商红茶零售包装
- 流属性/单位: 完整零售包装数量 / Item(s)
- 数量规则: V / Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `c_stock`

###### 向外转移完整红茶零售包装 (`transfer`)

实体内部/跨址转移至具名受益者，附准确向量收据，不是另一消费者零售服务。

- 选定流: 向外转移完整红茶零售包装
- 流属性/单位: 完整零售包装数量 / Item(s)
- 数量规则: Tout / Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `c_stock`

##### 废物流

###### 废弃工厂包装红茶 (`discard`)

实际生成整包装废弃红茶W kg，附原包装件数L及已核茶/滤袋/外包装BOM。W是生成量，不是处理验收量。按c_treatment保留生成库存、阶段收据、拒收/退回废物、残余及终态；本实体交接不另加处理负担。接收合同须接纳实际整包装进料。破坏试验产生的改变后残余不可称整包装废物：L保留原包装毁损件数，试验方在其完整来源中拥有改变后残余身份、数量及处理。此残余质量排除于W并独立对账。

- 选定流: 废弃工厂包装红茶
- 流属性/单位: 质量 / kg
- 数量规则: W / Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `c_waste`

##### 基本流

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| cohort | all inventory rows | 一个g的原包装组须结清全部零售商责任索赔。实体件数平衡S0+P+R+Tin=G+Tout+V+L+S1，G含每次向客户总发出，R为实际客户退回，含同件退回后重发。跟踪唯一ID或审计批次权益。Q只计最终仍保留的最后合格交付；拒收、退回、损失、内转、试验及库存不进Q。晚到索赔重开。要求Q>0。不假设共产品或避免产品信用。 |  |
| vector | goods; opening; carry; supplier_return; transfer; retail_service | 每件携带原采购负担及按事件累积的应归服务。内部转移、期末库存或退供应商须转交该准确向量及匹配实体；信用、退款或变化质量不能重置。最终产出接收自身向量及未转给其他责任受益者的本组拒收/损失/退回搬运。实体库存/退回卡为台账转移，不是额外避免负担信用。核全部来源向量=保留服务向量+转出向量，损失/处理仅归一次。不得将全部采购计入本期Q又把相同负担带入库存。 |  |
| shared | road; custody; stall; handling; payment; paper; treat | 先拆直接可归属组件。保管/摊位用实测占地面积时间，劳动/设备用实际计时任务，其他真正共享剩余采用固定匹配物理驱动，含全部实际受益者及失败/损失作业。公路和支付须改按c_component_target及下述组件专用规则：完整直接覆盖仅移除同一组件已全覆盖物理需求，部分覆盖仅移除其匹配需求，其余需求保留在该剩余分母。有直接工作的事件或货物仍可使用其他共享组件。支付按c_payment_resources逐原授权尝试生命周期归属实际物理组件，不按服务方/配置件数平均。公路保留含空驶/调车资源及其他货物的完整发出至返回趟次；c_transport固定匹配剩余载货距离，而独立采集原生tkm保持不变。已归属向量不再乘第二份额。 保管、摊位和搬运逐实际组件执行c_component_target及c_shared_resources：完整直接向量与匹配完整需求一同退出；部分直接覆盖只移除有据已覆盖需求，受益者其余需求仍保留。原生面积时间/人工小时仍独立观测，不能从资源份额推断。 |  |
| capital_life | all source-linked inputs | 资本制造、更换、维护及报废归属唯一资产/组件ID。采用实际或有文件支持预期寿命生产驱动D_life及匹配完整寿命资源向量B_asset。生产资产按适用情况采用全部应归可用产出干质量或包装运行时间；服务资产采用与资产功能匹配的全部受益者占地面积小时、运行小时或完整趟次载货距离。含全部使用者，闲置/待机/空驶资源保留在分子，独立实测闲置能源只加一次。目标接收B_asset*d_target/D_life；要求D_life>0并记录寿命假设/敏感性。已内含资产或零件不可重加。无寿命证据则来源不完整，不按本期Q折旧。 支付须按c_payment_resources固定各实际组件预留/活跃原生寿命驱动，并按c_component_target固定直接/剩余责任；不得以生命周期/事件件数摊销实体资产。 |  |
| a_causal_source | goods | 明确固定的产品/阶段方法及独立细分后，当一手机理方程或受控证据建立可用物理分配依据时，按c_causal_source执行：逐实际受益者j，由实测生产投入/产出及适用工况确定非负同组件原生需求d_total_kj。可识别加性式d_total_kj=a_kj*q_j是一种准入形式，a_kj单位为组件原生资源单位/产出本征单位；它不是通用模型，也不是唯一可用物理关系。若一手方程无需建模者另选交互/基础份额即可唯一确定各受益者需求，非线性原生需求函数也准入；只有总量非线性生产定律，不能证明各自需求。独立计量U_k须与sum_all d_total_kj在验证过的计量/模型不确定性内一致，包含全部用户、库存及失败，无隐藏交互/基础组件。系数/函数须有明确一手方程、单位、适用工况及独立验证；仅回归拟合不够。加性系数若不能由一手守恒唯一确定，须受控独立变化识别；实体固定联产比不能靠虚构独立观察变成可识别。共享待机/准备/资本组件适用时用既有匹配服务/容量规则。q_j是因果生产需求，可识别失败归其负责受益者，不能把废物另立产品或把q_j当发运分母。适用时，仅茶等级分配（tea_source_allocation/c_tea_source）、tea_source_allocation的产品专属细分与实际包装归属，以及既有共享资源/资本规则（shared/capital_life）优先。按q_joint_mechanism区分固有物理归属不可用与计量暂缺；已知生产机理本身不禁止固定经济回退。 | ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| c_stock | retail | goods; opening; retail_service; carry; supplier_return; transfer | 原始计量与来源归属台账 | g; lot; original ID; entitlement; bag count; verified net contents; seal/acceptance; S0; P; R; Tin; G; Tout; V; L; S1; last handover; claim closure; original vector; source hash; owner | 责任库存保管员逐件扫码/计数收货、每次移动、交付、退回及结余，按g与采购/交付/索赔文件核对。保留标示/核实含量及整包装配置，不将kg换成Item(s)。签字期初/期末盘点及重复ID核查按c_count、c_balance确定Q。拒收破损/未知件，保留其损失或退回去向。 | Item(s) | 逐事件及组结清 | 完整闭合组及全部关联责任期间 | 全部供应商发运、保管、摊位、退回及转移关口 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| c_road | retail | road | 原始计量与来源归属台账 | tour ID; start/end depot; vehicle; leg; load beneficiaries; calibrated gross kg per leg; km; empty legs; driver hours; fuel; capital; maintenance; B; D; contract; hash; owner; source_mode; B_gross; Direct_all; Direct_target; B_residual; B_allocated_target; positive_resource_zero_activity; component_ID; component_source_version; I_k; F_k; J_k; Full_ik; partial_D_ik; source_mode; gross_B_k; residual_R_k; covered_physical_demand; remaining_demand; target_membership; pre_transfer_X; removed_component_demand_receipts; zero_activity_owner; all_user_denominator; original_cohort; source_corrections; d_original_j; d_covered_ik; d_remaining_ik; independently_observed_A_road | 承运方记录出发至返回站点每条载货及空驶路段，保留校准实际毛载荷/载货单、里程表/GPS路线及source_gate完整来源。独立采集逐受益者d_original和目标原生A_road tkm，不能从实测原生活动中扣除已直接覆盖需求。对每个资源组件记录完整受益者I_k、完整直接F_k、部分直接J_k向量、准确已覆盖路段/货载需求及c_component_target/c_transport剩余需求。核对每个完整来源向量及其直接需求移除；即使某一剩余分母剔除了部分匹配需求，原始整趟及其他货物记录仍须完整。某组件直接作业不删除另一池需求。缺匹配已覆盖需求证据阻断分配，不得按资源量比例推算tkm移除。 | kg；km；tkm（独立观测原生货运活动）；h；实际组件驱动单位；组件原生资源单位 | 逐趟/腿；结清匹配来源期 | 完整闭合组及全部关联责任期间 | 实际发出至返回公路趟次 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| c_space | retail | custody; stall | 原始计量与来源归属台账 | segment ID; g; area m2; timestamps h; temperature/RH; seal/incident; all occupants; actual assets/lifetime; utilities; cleaning; package exchanges/bounds; B; D; provider; contract; ownership; source hash; package_count_by_segment; H_pack; species; direction; air_compartment; coefficient_lower_upper_kg_per_package_h; validated_condition_envelope; maximum_duration; detection_limit; correlation; coefficient_source_hash; component_ID; component_source_version; I_k; F_k; J_k; Full_ik; partial_D_ik; gross_B_k; residual_R_k; source_mode; matched_total_covered_remaining_native_demand; target_membership; zero_activity_owner; pre_transfer_X_shared; independently_observed_A; all_component_closure | 保管员一致测量占用地面/货架面积，给保管及摊位段标时，含责任闲置期；调查全部受益者并区分直接/共享组件。记录现场表计/服务、资产寿命、维护及custody_gate包装条件交换覆盖。完整来源B/D用全部匹配段面积小时；温湿度仪须校准。同一组件不可被保管与摊位重复拥有。 交换界限须记录不重叠原包装占用区间及件数，逐条件/段计算H_pack，保留原验证研究、物种/方向/介质、系数单位、上下界、不确定性、检出限、温湿度和包装组成适用域及支持时长。每个实际段须匹配适用域，域外外推是不完整。来源责任者将所得交换仅计一次，与货物质量及包装库存分开。 为c_component_target/c_shared_resources采集完整/部分直接向量、独立实测同组件总/已覆盖/剩余需求及受益者回执。另保留实际完整原生活动，使用目标因子X/A前核组件全部X等于B；零活动不能删除正责任资源。 | m2; h; m2*h；s；实际组件驱动单位；组件原生资源单位 | 逐位置/时间变化；连续环境记录；来源期结清 | 完整闭合组及全部关联责任期间 | 实际摊外保管及临时摊位 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| c_work | retail | handling | 原始计量与来源归属台账 | job ID; pack/cohort; operative; start/end; direct/shared job; all beneficiaries; equipment ID/life/maintenance; staff coverage; B; D; source hash; component_ID; component_source_version; I_k; F_k; J_k; Full_ik; partial_D_ik; gross_B_k; residual_R_k; source_mode; matched_total_covered_remaining_native_demand; target_membership; zero_activity_owner; pre_transfer_X_shared; independently_observed_A; all_component_closure | 主管记录收货、展示、销售及退回工作起止和人员/设备身份，核工时表、出勤及设备日志。共享工作以观察的目标搬运秒数除全部工作受益者秒数拆分。来源含实际劳动服务及设备资源，以组件ID排除公路驾驶员及其他方已拥有设备。 为c_component_target/c_shared_resources采集完整/部分直接向量、独立实测同组件总/已覆盖/剩余需求及受益者回执。另保留实际完整原生活动，使用目标因子X/A前核组件全部X等于B；零活动不能删除正责任资源。 | h；s；实际组件驱动单位；组件原生资源单位 | 逐工作；期间核对 | 完整闭合组及全部关联责任期间 | 商户操作场所 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| c_payment | retail | payment | 原始计量与来源归属台账 | original checkout attempt ID; provider; operation/configuration; authorization outcome; linked capture/refund/settlement events; counts; period; network devices/energy/infrastructure; B; D; source hash; owner; component_ID; component_source_version; I_k; F_k; J_k; Full_ik; partial_D_ik; source_mode; gross_B_k; residual_R_k; covered_physical_demand; remaining_demand; target_membership; pre_transfer_X; removed_component_demand_receipts; zero_activity_owner; all_user_denominator; original_cohort; source_corrections; target_attempt_T_auth; observed_N_auth; linked_actual_event_task_IDs; active_terminal_seconds; reserved_device_seconds; active_CPU_core_seconds; reserved_core_seconds; transferred_bytes; occupied_reserved_byte_hours; reserved_port_Mbps_seconds; active_staff_seconds; room_area_time; idle_capacity_owner; all_user_lifetime_history; remaining_life_model; X_payment; F_payment | 支付操作方导出不可变原结账尝试记录及截至原队列索赔关闭的每个实际关联扣款/退款/结算事件，含失败；每个关联子任务仅有一个生命周期责任方。一原生服务单位仍是一次原授权尝试生命周期，不是每个关联事件。记录目标尝试T_auth、独立观测N_auth、全用户/非事件组件成员及c_component_target要求的准确完整/部分直接资源和匹配物理需求证据。采集c_payment_resources固定的终端/CPU/网络/存储/人员/空间原生驱动、闲置责任覆盖、完整硬件/BOM及全用户寿命/期间记录。重建实际目标组件及X_payment，N_auth为正时仅保留F_payment=X_payment/N_auth；同服务方/配置绝不准许整生命周期按件数平均。N_auth=0时按绝对量路径保留实际正责任向量，不虚造尝试。晚到退款/资源及更正留在原生命周期/队列。仅由完整全期付款方式、收银及处理方记录证实全为现金交易且无电子尝试时，才可证明电子支付活动未发生；电子记录缺失不能证明。现金行政仅一次留在handling。 | Item(s)（原生授权尝试生命周期）；设备秒；CPU核心秒；字节；字节小时；Mbps秒；人秒；m2*h；组件原生资源单位 | 逐原尝试及关联后续事件 | 完整闭合组及全部关联责任期间 | 商户终端及合同网络边界 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| c_material | retail | paper | 原始计量与来源归属台账 | material identity; composition; bag lot; scale tare; gross/net kg; issue/return; waste; procurement; source hash; included-service flag | 商户用校准秤称领用与退回纸袋库存，扣容器；记录实际未涂布牛皮纸组成及供应者从摇篮到交付来源。核材料库存及领用。仅扣实体未使用退回，不扣已用/废弃袋。不设通用袋重。若未另加袋，以观察及领用/采购/库存对账证明。 | kg | 逐材料领退及组结清 | 完整闭合组及全部关联责任期间 | 商户纸袋领用关口 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| c_waste | retail | discard; treat | 原始计量与来源归属台账 | original package IDs; L; waste lot; composition/condition; tare; gross/net W kg; destination; carrier; treatment route; weighbridge; transfer receipt; B; D; source hash; owner; W_open; W_gen; W_external_in; W_stock_end; W_inlet_return; A_treat; stage_ID; all_received; return_in; sent_next; reject_return_out; A_s; stage_rejected; stage_returned; stage_stock; residue; measured_transformation; X_s; owner_component_ID; merchant_reverse_road; terminal_receipt; altered_test_residue | 责任废物保管员记录原废弃件数L，并以校准皮重/毛重另称整包装废物流W；保留茶/滤袋/外包装组成及损坏状态。签字交接及终端处理收据须匹配一个完整kg来源。不用标称包重将损失件数换W，不以废料收入抵扣。破坏性样品计L，原货物/测试/处理向量只计一次。 区分整包装W_gen、期初库存、外来废物、链入口验收及入口退回；每次交接称量并核接收合同/BOM匹配。逐链阶段保留验收kg A_s、拒收/退回kg、阶段库存、残余/转化证据、部分/失败/完成状态、实际资源向量X_s及唯一事件/组件归属。验收零仍保留正资源。核逆运公路归属和重复阶段ID，不将已完成阶段计两次。改变后试验残余在试验来源中隔离，独立计量身份/去向，不是W。 | Item(s); kg | 逐废弃/交接及最终处理对账 | 完整闭合组及全部关联责任期间 | 商户废物关口至终端处理 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| c_source | retail | goods; road; custody; stall; handling; payment; paper; treat | 原始计量与来源归属台账 | provider; g; stage; source_gate; source_mode; model_hash; period; all_beneficiaries; B_gross; Direct_j; B_residual; native_D; dry_output_grade; m_as_received; measured_water_fraction_w; fresh_leaf_input; actual_yield; package_components; asset_ID; asset_components; B_asset; D_life; d_target; idle_resources; already_included_components; original_grade_lot; opening_WIP_vectors; produced_vectors; released_tea_quantity_vector; packed_g_vector; actual_dispatch_count; V_dispatch; closing_vectors; other_transfer_vectors; responsible_stock_loss_vectors; donor_receiver_IDs | 来源责任者取得逐服务方/配置/期间可查初级生产/服务记录及匹配关口/资源模型。茶记录全部可用等级的实际收到态质量/水分测量方法、校准和期间、拒收及独立实测鲜叶吞吐/产率。记录全部直接/共享受益者并应用c_tea_source。各资本组件记录实际或有依据预期寿命及敏感性、全部受益者寿命驱动、维护/更换和闲置资源；应用c_asset并标已内含组件。B/D须核到关联卡实际本征活动单位；费用、标题或借用不相关来源不能替代证据。 按c_tea_source记录原阶段/批次数量与向量，从生产/在制经茶放行、包装到实际完整包装发运；建立发运本征因子前核期初/期末/其他转移/损失责任。 | kg; h; m2*h; tkm; Item(s) | 逐服务方/关口/配置变化及匹配来源期 | 完整闭合组及全部关联责任期间 | 实际上游生产及各自营/外包来源场址 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| c_joint_source | retail | goods | 非茶共同来源责任与估值记录 | stage_pool_ID; mechanism_output_function_matrix; rejected_physical_basis_and_supplier_unavailability_evidence; allocation_branch_status; intrinsic_constraint_or_interaction_evidence; temporary_missing_field_owner; gate_value_brand_supply_related_party_check; source_mode; gross_B; disjoint_product_specific_D; residual_R; all_useful_outputs; q_j_native_unit; p_j_currency_per_native_unit; gate_price_month_quantity; currency_base_date; price_year; finished_stock_vector; opening_WIP_vector; losses_waste_owner; donor_receiver_transfer_ID; all_output_component_balance; annual_price_min_max_sensitivity | 供应生产者逐实际共同阶段/期间提供完整原始清单、产出功能/机理及失败物理基础证据；逐产品记录实测净产量、本征单位、同出口关口进一步加工前价与12个月实际交易量价、币种换算、全部直接作业与成品/在制库存向量。来源责任人与接收者核对每项产出/组件，商户验证茶向量及唯一原包装资源。按tea_non_tea_economic作年度量价与全向量对账及敏感性，保留未知绝对责任，不用零售价格或茶包计数估计非茶价格。 | kg；实际共产品本征单位；货币/本征单位；组件原生单位 | 每个共同阶段/产出/估值变化及年度闭合 | 完整生产队列及匹配12月年度 | 准确茶生产共同阶段关口及接收者 | per reference flow | 原始称量、签字机理及量价/组件/库存对账 |
| cp_causal_source | retail | goods | 物理来源实测与分配路径证据记录 | row_id; source_process_ID; source_version_hash; component_ID; gate_period; all_output_ID_function_state_destination; q_j_unit; U_k_unit; a_kj_unit; primary_mechanism_equation_locator; identifiability_derivation; controlled_independent_variation_rank; independent_validation_data; predeclared_uncertainty_envelope; zero_intercept_interaction_test; source_mode; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_beneficiary_balance; stock_dispatch_vector_IDs; missing_equation_or_evidence_ID; allocation_branch_status; intrinsic_constraint_or_interaction_evidence; temporary_missing_field_owner; gate_value_brand_supply_related_party_check; accountable_process_engineer; data_author_closure_decision | 指定供方过程工程师提供实际过程/组件图、一手物理方程及带单位需求推导、适用工况内全部原始投入/产出/表计数据和校准。通过机理守恒及独立验证确定实际产出专属需求；采用加性系数式时，须唯一机理识别或受控可识别变化，不能仅靠观察相关。将固有共同产出/交互约束与计量暂缺分别记录，按q_joint_mechanism定路径。来源责任人记录全部受益者、匹配直接/覆盖需求、独立U_k、验收前固定的不确定性、资源/库存向量及sum X=B。数据作者按准确证据哈希检查a_causal_source/c_causal_source，逐row/source/component记录通过或具体q_joint_mechanism失败项。逐实际运行/配置采集并核对完整来源期间、全部有用产出、库存及失败。经济路径由负责财务/来源保管人提供全部产出同关口12个月量价、成对库存/转移向量和实际相同物理品级第三方价值对照，识别品牌、供给约束、关联交易及有据后续成本调整。数据作者按固定经济规则核对可靠匹配估值及全池对账。不用合成系数、默认需求、任意回归归一化或供方自选分配因子。 | 组件原生资源单位；产出本征单位；资源单位/产出单位；已声明不确定性单位 | 每次实际运行/配置变化及来源期间闭合 | 全部原始来源期间、受控试验及独立验证 | 准确原生产阶段组件及全部实际接收者 | per reference flow | 一手机理、识别推导、原始干预/独立验证、校准及全组件对账 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_count | retail_service | Q=索赔结清后最后合格客户交付最终保留的g类唯一原包装件数。要求Q>0，不含退回、拒收、废弃、样品或未售件。 | original IDs; g; accepted last handovers; returns; claim closure; c_stock | Q |  |
| c_balance | goods; opening; carry; supplier_return; transfer; discard | 残差=S0+P+R+Tin-G-Tout-V-L-S1；调查后件数残差须为零。G计总发出，R计全部实际退回含破损；Q另算。实体毁坏样品属L。 | S0; P; R; Tin; G; Tout; V; L; S1; c_stock; c_waste | count balance residual |  |
| c_transport | road | 逐受益者独立实测完整闭合趟次d_original,j=sum_legs(gross_kg_j/1000*km)，含每次真实有载退回；原生A_road=sum_target d_original,j不因资源分配改变。每个准确资源组件k采用c_component_target互斥毛池、已有剩余或已有目标归属模式。完整直接覆盖k责任及其完整载货距离需求一起退出剩余集合；部分D_ik须有匹配已覆盖载货距离d_covered,ik证据。按实际路段/货载记录固定该组件/覆盖区间d_remaining,ik=d_original,ik-d_covered,ik，不能由资源金额比例推算。完整覆盖对该k无剩余需求；另一组件的直接作业不移除本k实际需求。仅按非负的全部受益者剩余毛载货距离需求分配R_k，加直接组件一次，再合计实际目标组件为X_road。可独立分离子任务拥有自身组件/池，不能据此把整批货物受益者排除于不相关剩余组件之外。完整趟次燃料、车辆/驾驶员/资产、空驶/调车及闲置负担仅一次留在其归属组件池，并有准确覆盖回执。直接需求配对、其他货物、来源范围、分母或因果证据缺失即分配不完整。A_road>0时factor=X_road/A_road仅重现X_road，不再乘tkm份额；c_vectors仅一次使用X_road，不并用两种表示。A_road=0但X_road>0时，准确应归绝对组件及原因果责任人留在c_vectors，不虚造tkm活动/因子。剩余为零不除法；正剩余而剩余需求零时保留绝对量/不完整；资源或需求负值须核对，不能截零。 | leg gross kg by beneficiary; leg km; source_mode; B_gross; Direct_all; Direct_target; B_residual; B_allocated_target; all beneficiary d_j; c_road; c_component_target; component_ID; component_source_version; I_k; F_k; J_k; Full_ik; partial_D_ik; source_mode; gross_B_k; residual_R_k; covered_physical_demand; remaining_demand; target_membership; pre_transfer_X; removed_component_demand_receipts; zero_activity_owner; all_user_denominator; original_cohort; source_corrections; d_original_j; d_covered_ik; d_remaining_ik | A_road; X_road; matched source factor |  |
| c_component_target | road; payment; custody; stall; handling | 对公路、支付、保管、摊位和搬运，分配前固定每个准确组件k、来源版本、期间/关口、完整实际受益者集合I_k及目标成员；各数量保留自身原生单位。本规则全部X均为c_vectors执行原件ID库存/资源转移之前的本期归属资源向量，绝非已除Q。F_k仅包含完整k向量Full_ik及全部匹配k需求均有证据且从同一组件一起移出的受益者；J_k=I_k minus F_k保留全部部分直接受益者。D_ik仅为J_k内互斥部分直接向量。毛池模式：R_k=B_k-sum_F Full_ik-sum_J D_ik。剩余模式：凭同一完整/直接向量和移除回执直接使用已有扣除证据的R_k，不能再扣一次。i属于J_k时，d_remaining,ik是准确移除D_ik已覆盖需求后，该同一剩余组件实际仍有的物理需求；X_ik=D_ik+R_k*d_remaining,ik/sum_J d_remaining,jk。i属于F_k时X_ik=Full_ik，不再领剩余份额。物理驱动固定于c_transport、c_payment_resources或c_shared_resources，不交由未来建模者选择。另一组件的直接资源不减少本组件需求；有直接作业的事件/货物若仍使用本组件剩余资源，仍保留其需求。R_k=0时用直接向量不除法；正R_k而剩余需求零/未知时，保留具名原因果绝对责任及分配不完整，不能均分或转嫁后期队列。已分配模式仅接受有证据的准确目标/关口/版本完整转移前X_target,k，不再加直接量或乘份额；来源若已扣转出，须按准确回执重建本转移前基准，否则不完整。要求资源/需求非负、同组件直接资源与需求配对，sum_all X_ik等于完整归属B_k。实际目标组件仅一次组装为X_road、X_payment或归属X_shared；c_vectors随后在组装后对实际转出原件ID向量只执行一次，不能逐组件扣后再扣整体。原始原生tkm、生命周期计数、面积时间及人工小时独立观测，不得以d_remaining或资源向量替换。 | component_ID; component_source_version; I_k; F_k; J_k; Full_ik; partial_D_ik; source_mode; gross_B_k; residual_R_k; covered_physical_demand; remaining_demand; target_membership; pre_transfer_X; removed_component_demand_receipts; zero_activity_owner; all_user_denominator; original_cohort; source_corrections | X_road; X_payment; complete_component_reconciliation; X_shared |  |
| c_payment_resources | payment | 一个原生Item(s)仍为一次原授权尝试生命周期，包含实际失败授权及责任索赔窗口内关联扣款/退款/结算。每个事件/子任务ID仅关联一个原始尝试及原包装/队列；同一尝试内重试不新增原生生命周期，真正不同原始尝试有自身ID。列明目标尝试集合T_auth，按c_activity独立计数N_auth=count(T_auth)。逐终端/远端/服务方组件先对全部实际用户/任务及闲置容量责任方执行c_component_target，包含非支付/非目标工作，再仅汇总属于T_auth的任务。运行驱动固定：先归属直接计量独占任务能源；剩余终端处理用实测活跃终端秒，计算用活跃CPU核心秒，网络动态工作用传输字节，留存/存储用实际占用字节小时，人员用活跃人秒，房间资源用占用/预留m2*h。各驱动保留独立物理组件池，不相加不同量纲。终端硬件和待机/基础资源用全用户预留设备秒；服务器硬件/基础用同一实际配置预留核心秒并含内存，独立存储硬件/基础仅在整机覆盖外用预留字节小时，网络硬件/基础用预留端口Mbps*秒，设施硬件/基础用预留面积时间。未预留闲置容量有记录责任方，不漏隐藏用户或基础负荷。支付资本按capital_life采用相同组件原生寿命服务驱动，记录全用户实际历史及剩余寿命模型/更正；缺因果适用性、遥测或寿命证据即不完整。硬件/BOM、单列能源、维护及实际处置组件不得重叠。实际目标生命周期组件仅一次求和为X_payment，保留不同失败/扣款/退款历史，不将其平均。N_auth>0时，F_payment=X_payment/N_auth，N_auth*F_payment=X_payment，再按c_vectors执行一次原件ID结转和最终除Q。全服务方生命周期B/D仅为诊断，即使服务方/配置相同也不例外；不得用事件计数均值或第二次生命周期份额替代实际目标X_payment。N_auth=0但向量为正时，资源留在原因果队列并从全部费率分子排除，作为绝对组件向量仅一次进入c_vectors，不虚造尝试。晚到退款/资源须更正原生命周期/队列来源版本及受影响既往结果，不转给后期队列。责任人缺失或最终Q=0保留绝对量及不完整。 | component_ID; component_source_version; I_k; F_k; J_k; Full_ik; partial_D_ik; source_mode; gross_B_k; residual_R_k; covered_physical_demand; remaining_demand; target_membership; pre_transfer_X; removed_component_demand_receipts; zero_activity_owner; all_user_denominator; original_cohort; source_corrections; target_attempt_T_auth; observed_N_auth; linked_actual_event_task_IDs; active_terminal_seconds; reserved_device_seconds; active_CPU_core_seconds; reserved_core_seconds; transferred_bytes; occupied_reserved_byte_hours; reserved_port_Mbps_seconds; active_staff_seconds; room_area_time; idle_capacity_owner; all_user_lifetime_history; remaining_life_model; X_payment; F_payment; c_payment; capital_life; c_component_target | N_auth; X_payment; F_payment; absolute_owned_resources |  |
| c_shared_resources | custody; stall; handling | 逐实际空间/劳动/设备组件执行c_component_target。保管/摊位共享空间、棚、展示及相关基础资源，采用全部受益者独立实测占用/预留m2*h；搬运劳动用实际任务人秒，独立拥有设备运行资源用实际设备运行秒。设备待机/资本组件按capital_life保留匹配全用户生产寿命驱动；除非人工时间确为有据实际资产驱动，否则不用人时摊设备。未预留闲置/准备资源保留具名原因果责任或已有匹配容量池。仅移除同组件完整/部分直接已覆盖需求，不相加不同单位或以资源比例删需求。逐归属来源合计目标转移前组件为X_shared；原生A_custody/A_stall/A_handling仍按c_activity独立观测。A>0时互斥本征因子为X_shared/A，不用全服务方B/D；c_vectors仅一次纳入X_shared，之后对原件ID转出仅扣一次。A=0时仍保留任何正原因果绝对X_shared，不虚造面积时间/小时。剩余零不除法；正剩余而剩余需求零/未知时保留绝对量/不完整，不能均分。 | component_ID; component_source_version; I_k; F_k; J_k; Full_ik; partial_D_ik; gross_B_k; residual_R_k; source_mode; matched_total_covered_remaining_native_demand; target_membership; zero_activity_owner; pre_transfer_X_shared; independently_observed_A; all_component_closure; c_space; c_work; c_component_target; capital_life | X_shared; target_native_factor; absolute_owned_resources | ghg-product-2011 |
| c_activity | custody; stall; handling; paper; payment; discard | A_custody、A_stall各自按不同关口sum占用m2*段h；真正共享残余组件按shared分配。A_handling=sum应归工作秒/3600。A_paper=领用-未用退回kg。N_auth=原授权尝试生命周期件数。W=sum实际净废弃包装kg。所有分子独立采集，不由Q推值。 | occupied m2; segment h; timed jobs; issued/unused-returned paper kg; original authorization attempts; measured W; c_space; c_work; c_material; c_payment; c_waste | A_custody; A_stall; A_handling; A_paper; N_auth; W |  |
| c_vectors | all inventory rows | B_total=sum新货原向量+带入向量+实际本征活动*(匹配B/D)，排除重复内部退回及内含组件。B_retained=B_total-B_carry-B_supplier_return-B_transfer，使用准确转出历史向量。保留服务接收应归损失货物及搬运/处理向量一次。核来源消耗与全部转出/保留受益者，不减销售额或kg推导替代向量。 在B_total中对公路、支付及处理仅一次纳入实际转移前X_road、X_payment、X_treat，并将这些组件从通用活动*(B/D)求和中排除。其目标因子表示仅为互斥等价形式，不是另一交换。原生活动为零仍保留实际正绝对组件。支付/公路X先组装，再在此按现有准确原件ID扣B_carry/B_supplier_return/B_transfer一次，不在此前对部分组件另扣。原生命周期晚到资源须更新原始来源向量及同一原始转出/保留受益者，不转给后期队列。废物库存同样携带历史及累计向量直至责任去向结清；责任终端处理未解决不得声明服务完整。 保管/摊位/搬运同样仅一次采用c_shared_resources实际转移前X_shared，并从通用活动*(B/D)求和排除。X_shared/A因子只是互斥等价形式，不是额外资源或原生份额；A=0的正资源仍保留绝对量。 | original goods vectors; opening/transfer vectors; native activities; matching source B/D; exported vectors; loss ownership; c_stock; c_road; c_space; c_work; c_payment; c_material; c_waste; X_road; X_treat; positive_resource_zero_activity; X_payment; c_payment_resources; c_component_target; pre_transfer_component_ownership; X_shared; c_shared_resources | B_retained |  |
| c_normalize | all inventory rows | 各独立采集实体分子按卡仅除Q一次。参考产品输出=1 Item(s)。最终含货物服务向量=B_retained/Q；库存/退回产出为转移向量，不是新增负担抵扣。匹配来源B/D的D是本征服务分母而非Q，不能已含最终Q归一化。 | Q; P; S0; Tin; R; S1; V; Tout; A_road; A_custody; A_stall; A_handling; N_auth; A_paper; W; B_retained; A_treat | per-reference physical exchanges; B_retained/Q |  |
| c_exchange | custody; stall | 逐物种k及方向d分别计算，恒定占用条件区间H_pack,j=N_packages,j*hours_j；每次件数/条件/责任变化须拆段。已验证系数l_kdj、u_kdj单位kg/(package*h)，0<=l<=u，须界定全部实际包装/茶/温度/相对湿度/时间适用域。交换区间E_kd=[sum(l_kdj*H_pack,j),sum(u_kdj*H_pack,j)] kg。只合计不重叠区间，破损包装仅用自身验证系数。计量/占用不确定性按区间运算，保留协方差或保守相加相关界限，披露检出限上界，不将未知l/u设零。保留入/出物种和空气介质，不由包装损失推CO2或抵消反向迁移。责任者在保管/摊位来源仅计各物种交换一次；来源向量合成后才按Q归一化。实际条件无验证系数即覆盖不完整。 | package_count_by_segment; segment_hours; species; direction; air_compartment; coefficient_lower_upper_kg_per_package_h; validated_condition_envelope; uncertainty; detection_limit; correlation; c_space | H_pack; species_direction_exchange_lower_kg; species_direction_exchange_upper_kg; uncertainty |  |
| c_treatment | discard; treat | W=W_gen为实测整包装生成量；商户废物平衡W_open+W_gen+W_external_in+W_inlet_return=A_treat+W_stock_end+other_documented_outward，拒收留库存或有明确实测外出去向。各阶段按状态/组成核期初+全部收货+退入=送下一段+拒收退外+期末+残余+实测转化。A_s仅为全部收货中验收子集；收货拒收材料不再计验收。未解释质量是不完整。A_s为阶段验收kg，不假设等于W或其他阶段。X_treat=sum唯一归属实际X_s，含部分/失败/零验收工作及合同逆运，排除商户road和已计完成组件。A_treat是链入口本征基准而非sum A_s；A_treat>0时factor=X_treat/A_treat。A_treat=0且X_treat>0则在c_vectors保留直接X_treat并只除Q一次，不虚造接收废物。终端处理仅在匹配终态收据下完成；生成及阶段库存携带准确累计原向量。改变后试验残余由试验来源核算，不入本整包装链。 | W_open; W_gen; W_external_in; W_inlet_return; W_stock_end; A_treat; A_s; all_received; return_in; sent_next; reject_return_out; other_documented_outward; stage_rejected; stage_returned; stage_stock; residue; measured_transformation; X_s; stage_ID; owner_component_ID; c_waste; c_road | waste balance residuals; A_treat; X_treat; treatment source factor |  |
| c_tea_source | goods | 同关口可用干茶产出j，m_dry_j=m_as_received_j*(1-w_j)，w_j单位kg水/kg收到态产出，0<=w_j<1，须有匹配实测证据。R_tea=B_gross-sum_all(Direct_j)；share_j=m_dry_j/sum_all(m_dry)；allocated_j=Direct_j+R_tea*share_j，分母为正、含全部可用茶等级，已分配来源不再分配。负残余须调查。独立实测鲜叶输入经实际加工产率关联，然后在所分茶向量上加g实际唯一滤袋/包装制造及包装作业资源。不得用通用鲜干产率、含水或每包袋数。 阶段闭合前单独保留继承期初及在制品向量，只对实际阶段关口已完成的有用生产产出分配；分离后直接作业不将某茶等级从仍共同的生产池移除。逐原等级/批次将生产向量核对到实际放行、期末成品、后续库存损失及其他转移。均质批次按实测数量份额携其已分配向量，可直接追踪批次保留原向量。各包装g仅接收其实际放行茶量/向量及唯一实际包装资源。供应商发运关口只用实际完整包装发运向量V_dispatch及匹配实发包装件数D_dispatch，不能将全生产向量除以较小发运件数。期初库存放行携原已分配向量；生产损失仅一次留在负责产出，后续库存损失留在其负责队列，不作外转抵扣或重复生产损失收费。货物来源完整前，须逐组件核对V_produced加继承向量等于互斥实际发运/期末/其他转移/责任损失向量。 | B_gross; Direct_j; m_as_received; measured_water_fraction_w; all_usable_tea_grades; fresh_leaf_input; actual_yield; package_components; c_source; original_grade_lot; opening_WIP_vectors; produced_vectors; released_tea_quantity_vector; packed_g_vector; actual_dispatch_count; V_dispatch; closing_vectors; other_transfer_vectors; responsible_stock_loss_vectors; donor_receiver_IDs | m_dry_j; tea_share_j; allocated_upstream_tea_vector; package_g_original_vector; actual_dispatch_vector; dispatch_native_factor | ghg-product-2011 |
| c_non_tea_source | goods | 先按tea_source_allocation验证分支条件；仅茶级使用c_tea_source；符合非茶不同功能条件的整个共同池，按tea_non_tea_economic的v_j、R及X_j分配。含成品库存和全部实际有用产出，随后只向原包装g加入独有滤袋/包装向量。表计/销量不足不能把非茶视为零，原始生产向量和库存责任保留。 | stage_pool_ID; mechanism_output_function_matrix; rejected_physical_basis_and_supplier_unavailability_evidence; allocation_branch_status; intrinsic_constraint_or_interaction_evidence; temporary_missing_field_owner; gate_value_brand_supply_related_party_check; source_mode; gross_B; disjoint_product_specific_D; residual_R; all_useful_outputs; q_j_native_unit; p_j_currency_per_native_unit; gate_price_month_quantity; currency_base_date; price_year; finished_stock_vector; opening_WIP_vector; losses_waste_owner; donor_receiver_transfer_ID; all_output_component_balance; annual_price_min_max_sensitivity; c_joint_source; c_source | allocated_upstream_tea_vector; package_g_original_vector | ghg-product-2011 |
| c_causal_source | goods | 逐已准入k及来源模式，完整直接向量Full_kj与部分直接D_kj分别记录。总量模式R_k=B_k-sum_all Full_kj-sum_all D_kj；已是剩余模式原样用记录R_k，同时保留原同组件总量/直接归属凭证，按原B_k=R_k+sum_all原Full_kj+sum_all原D_kj重建，保留原全部受益者覆盖及匹配已覆盖原生需求。缺原完整覆盖证据时，不能仅凭R_k声称全向量闭合；保留R_k及其责任，但依赖来源仍不完整，且不得再次扣除这些直接项；已归属模式原样用X_kj并跳过全部再分配。B_k、Full_kj、D_kj、U_k和各d_kj须覆盖同一实体资源组件、表计/过程边界、期间及全部用户。D_kj负担量、货币值或其占B_k比例，不能证明已覆盖原生需求。仅从d_total_kj移除直接计量或有机理证据的同组件覆盖需求：d_remaining_kj=d_total_kj-d_covered_kj。完整覆盖责任不留剩余需求；其他组件的直接作业不移除本组件需求。对剩余受益者J，X_kj=D_kj+R_k*d_remaining_kj/sum_J d_remaining_kj；完整覆盖者仅获Full_kj。要求系数、数量、需求、剩余非负，完整覆盖全部受益者，逐组件sum_all X_kj=B_k。R_k=0无需除法；正R_k但剩余需求零/未知时保留绝对归属并判不完整。不能跨组件相加不兼容驱动单位，不能用一组件系数分其他全部清单流。库存与发运按既有来源/库存规则携带实际归属向量；仅实际发运向量除匹配本征发运量。参数不确定性须传播至归属，不得改成自由份额。不能建立可用物理需求时按q_joint_mechanism处理：固有分配不可用者执行固定经济分支，计量暂缺者仍不完整；不得用任意非线性拆分制造物理份额。 | row_id; source_process_ID; source_version_hash; component_ID; gate_period; all_output_ID_function_state_destination; q_j_unit; U_k_unit; a_kj_unit; primary_mechanism_equation_locator; identifiability_derivation; controlled_independent_variation_rank; independent_validation_data; predeclared_uncertainty_envelope; zero_intercept_interaction_test; source_mode; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_beneficiary_balance; stock_dispatch_vector_IDs; missing_equation_or_evidence_ID; allocation_branch_status; intrinsic_constraint_or_interaction_evidence; temporary_missing_field_owner; gate_value_brand_supply_related_party_check; accountable_process_engineer; data_author_closure_decision; cp_causal_source | component_target_vectors; actual_dispatch_vector | ghg-product-2011 |
| c_asset | goods; road; custody; stall; handling; payment; treat | 各唯一拥有资产组件X_asset_target=B_asset*d_target/D_life，D_life>0且按capital_life匹配寿命驱动基准。合计评估期间目标服务/生产驱动，不从B_asset排除应归闲置负担；实测运行闲置能源仅在B_asset/其他来源未含时增加。保留全部受益者寿命使用及假设/不确定性。此分配仅纳入归属来源一次，不在其上再加另一整设备/零件输入，也不直接以零售Q除寿命制造。 | asset_ID; B_asset; D_life; d_target; all_beneficiary_lifetime_drivers; idle_resources; already_included_components; c_source | X_asset_target; unique_component_ownership |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_component_targets | road; payment; custody; stall; handling | 须具c_component_target完整组件I/F/J成员、准确完整/部分直接资源及匹配剩余需求记录、全用户及闲置归属、来源模式和守恒。原生A_road和N_auth仍独立观测。拒绝按服务方/配置平均生命周期、同组件重用已完整/部分覆盖原道路需求、重复来源表示或重复c_vectors结转。核对实际目标X、原始晚到资源更正和零活动绝对责任；缺证据仍不完整。 对c_shared_resources执行相同匹配需求及目标向量检查；仅茶等级同样须满足c_tea_source原生产/库存/包装/发运闭合，不能只检查经济分支。 | 组件/来源/期间台账；已覆盖路段/任务证据；目标ID；独立原生日志；转移前向量及一次转出回执 |
| q_identity | all inventory rows | 所有具体展示流均未验证、不绑定UUID。参考件数属性/单位组采用亲自核查的官方保留原记录及匹配完整性收据；它们不识别具体服务，也不声称新远程状态。实例完成前取得实际官方直读响应/收据，核哈希、状态、对象/类型、属性/单位及介质，并确认真实g/路线适用；近似名称或另一作者收据不绑定本对象。 | 逐实例原件/签字台账/完整来源/校准/语义及投影核对 |
| q_complete | retail | 具名责任者签原始记录及对账；保留完整期间、地域、校准、来源哈希、不确定性和发生/未发生证据。数量、供应方/资源范围、验收、身份缺失或未解残差阻断完整数据集。未观察到事件及包重稳定单独不足以证明零交换。新发现材料/废物/排放完成前须在归属来源逐原子表示或新增明确前景卡；本候选不授权无依据零默认。 | 逐实例原件/签字台账/完整来源/校准/语义及投影核对 |
| q_alignment | all inventory rows | 保留全部英中行ID、本征单位、数量、否定、关口、分配及完成条件；两次字节稳定同步后逐一核全部支持投影字段。有限计量检查仅是方法一致性，不是科学、身份或翻译审查批准。 | 逐实例原件/签字台账/完整来源/校准/语义及投影核对 |
| q_joint_mechanism | goods | 逐row_id goods/来源版本/组件/关口期间记录全部产出身份/功能/数量/本征单位/去向、绝对B/直接/库存/损失向量及适用固定物理规则。供方过程工程师提供实际机理约束及一手方程/验证证据；来源保管责任人提供原始表计/产出/库存/价格和供接记录；数据作者按本PCR层级签署唯一证据绑定判定。当指定固定方法或a_causal_source可确定实际贡献时，记physical_basis_usable；该依据输入缺失属missing_field_evidence，须明确字段/责任人/采集要求，不得自行经济切换。当有据共同交互、固定联产约束或功能不兼容使代表性产出专属物理依据不可用，而不只是未测量时，记physical_allocation_unusable。随后按tea_non_tea_economic的固定关口价值、直接组件、库存/发运及分母规则，对整个剩余池全部有用产出执行；已知总物理机理不阻断此路径。本情形无需新增PCR方法修订。若证据不能区分不可用与数据暂缺，记allocation_basis_unresolved及准确缺失工程师/保管证据；保留绝对向量和依赖结果不完整，直至已有分支判定获证据。完成要求记录路径/证据哈希、全受益者/向量对账、经济法可靠价格、已剩余来源原总量重建及发运/库存谱系。仅供方文字说明而无原始记录、或任意非线性交互系数，均不能通过。 | cp_causal_source; ghg-product-2011 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | retail | 完成数据集前核全部范围/参考/来源/质量义务、准确卡身份/单位/公式及本征库存/来源对账。缺卡、来源、身份或分母仍是不完整，不由schema通过推断批准。 执行q_component_targets及其实际目标向量、原生计数/tkm、匹配剩余需求和一次原件ID转移；仅总量守恒不足以证明受益者归属正确。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 供匹配实际g及摊位路线的下游建模。 |
| allowed_use | 完成全部身份/来源/计量及终态要求后同边界使用。 |
| excluded_use | 不作整叶平均、品牌合规、营养等价或零负担商品。 |
| required_metadata | 完整限定信息、Q、原生活动、来源关口/哈希及责任。 |
| required_quality_disclosure | 覆盖、未知项、未发生证据、不确定性及候选身份状态。 |
| update_trigger | 茶/包装配置/路线/处理/场址/材料/来源/合同/方法变化或晚到事件。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-route | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | CPC3.0路线定义明确包含市场摊位；不证明实际茶交易。 |
| un-leaf | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62427 | 咖啡、茶及香辛料叶；本袋泡茶摊位类更窄。 |
| twinings | handbook | https://twinings.co.uk/products/english-breakfast-80-tea-bags | 制造者原文：红茶滤袋产品及实际滤袋/纸盒/包膜结构，仅类别案例；不采用袋数、重量、冲泡配方或品牌准入。 |
| yorkshire | handbook | https://www.yorkshiretea.co.uk/our-teas | 独立制造者茶系列展示多种茶袋包装规格、干燥储存及不同滤袋封合材料；仅用于类别存在/配置证据，不采用数值因子。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chapter 9 requirements, printed p. 63; Figure 9.2, printed p. 66; sections 9.3.3–9.3.4, printed pp. 69–70; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 物理因子因果关系及物理关系本身不能建立或不能用于分配时的固定经济回退（第9章要求printed63，9.3.3–9.3.4指导）、共同过程出口价值与价格时间代表性依据；来源限于温室气体核算；可用需求准入及固有不可用/计量暂缺之区分是本PCR对来源层级的操作化，不是来源提供的通用非线性模型。本PCR把明确份额用于完整共同清单向量，属于候选PCR政策，不声称来源规定全环境分配或认可本PCR。 |
