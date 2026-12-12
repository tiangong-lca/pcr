---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-hides-skins-and-leather
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 完整干燥筒剥郊狼原毛皮的专门店柜台零售服务

## 1. 范围与适用性

本PCR针对同一已声明同质批次完整干燥筒剥郊狼原毛皮的增量专门店柜台服务。实际实例支持CPC62215内的实质原毛皮边界，不代表整个子类或已营运门店声称。使用数据前执行route_gate、fixed_route和complete_retail。方法设计、外部身份核实、中文对齐、现场适用性及科学批准彼此独立。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-hides-skins-and-leather |
| classification_refs | CPC3.0:62215；原干燥郊狼窄子集；接受/映射独立治理。 |
| covered_products | 有实际批次/规格及最终消费者验收的完整未鞣原干燥筒剥郊狼毛皮专门店现场柜台零售服务。 |
| excluded_products | 鞣制/整理革或毛皮；生皮宠物咬胶；湿态/盐渍/冷冻零售路线；其他物种；鞣制/制备作业；批发及纯网络渠道。 |
| representative_product | 批次3375-0425西俄勒冈原皮/筒剥/干燥郊狼，卖方XXXXL、躯干44–46英寸另加尾，棕色厚冬毛及已列缺陷；保留原始页目前缺货。 |
| production_route | 上游取得/保存/原包装至供应商发运W、独立入场I、门店收货/检查/干态保管/柜台交付；无现场毛皮加工。 |
| market_state | 未鞣保存生物原料，完整皮及附着毛，记录实际水/盐/油；干燥不等于无菌或无水。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 一张完整干燥筒剥郊狼原毛皮的柜台零售服务 |
| 数量要求 | 对一张唯一同批原完整毛皮的一次最终有效服务。 |
| 性能要求 | 顾客记录实际原皮/干燥/筒剥规格、尺寸/等级/缺陷及原状柜台验收；不虚构通用含水或法定质量限值。 |
| 使用寿命或周期 | 从核实零售商收货至最终消费者柜台验收与结算；关联退回/撤销回改原池。 |
| reference_flow_link | service_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一张完整干燥筒剥郊狼原毛皮的柜台零售服务 |
| Reference flow property | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| 必需限定信息 | Canis latrans物种及原批次/ID; 未鞣筒剥干燥原态及实际处理物料清单; 来源及躯干/尾长度方法; 颜色/毛密度/缺陷/约定等级; 实际专门场址与柜台路线; 收货与最终验收门; 预设池/期间/配置与Q; 未扣退回的实物总事件与最终保管状态; 供应商发运W与独立入场I; S/F/T/O当前责任与来源版本; 水/微生物/虫害/空气方法及不确定性; 部分核心/完整RETAIL阶段矩阵 |

实际数据包须声明每项必需限定信息。参考服务流身份待精确官方记录而未绑定；计数支持不是服务身份。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | service_output | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 参考数量1 Item(s)；Q为service_denominator下不同最终有效原件；全部最终数量按每参考流。 |
| wet_carrier | successful_pelt; supplier_return; external_failed_pelt; lab_sample; pelt_waste; fur_fragments; drainage_waste; pelt_waste_return; fur_fragments_return; drainage_return | 质量 | kg | 指定状态/时点实际净kg；排除独立皮重/包装，保留附着毛及实际来源组成。不设计数/尺寸转kg默认值。 |
| energy_unit | retail_ac | 净热值, 低位热值 | MJ | 实测kWh仅一次乘3.6转MJ；保留实际电路/供应方边界及分子归属。 |
| species_mass | co2_air; co2_uptake; water_air; water_uptake; oxygen_uptake; oxygen_air | 质量 | kg | 按exterior_species记录实际外界方向/空气区室的物种kg；不由湿皮损失换算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际零售商收货门的完整已干燥筒剥郊狼原毛皮；逐来源明确供应商发运W及独立I。 |
| starting_condition_role | 增量处理服务起点，明确失败原件背景责任。 |
| product_classification_scope | CPC62215涉及0295原皮/原毛皮；仅郊狼干态服务窄范围。 |
| recursive_input_rule | 不递归相同零售服务或乘保管旁账。保留failed_original产品投入W_F一次并独立补I_F；S仅在具名GOODS中。 |
| upstream_dataset_requirement | 精确物种/保存/来源参考、完整原包装及实际制造边界、独立入场；不按名称用成革生产替代。 |
| disclosure | 部分处理核心加强制来源阶段补全、实际路线证据及所有未绑定身份/现场/基质/科学缺口；不声称完整业务或方法批准。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| route_gate | retail; custody; residues; air | 仅纳入同一已声明规格批次的完整未鞣筒剥干燥郊狼（Canis latrans）原毛皮，保留毛被。入库和柜台检查须核实供应商物种、单张original_ID、来源、保存历史、实际盐/杀生剂/油脂/其他处理与原包装物料清单、长度方法、是否含尾、颜色、毛密度、缺陷和约定等级。实例为Moscow Hide and Fur批次3375-0425：西俄勒冈、棕色、原皮/筒剥/干燥，卖方标示XXXXL、躯干44–46英寸另加尾部，并列毛被缺陷。保留原页显示缺货；尺寸/品级为卖方描述，绝非质量或含水率因子。真实专门店须有日期明确的场址、库存和交易证据，证明相关商品窄范围经营、现场选择/检查及消费者柜台交付/付款。网络订购、邮政信箱、营业时间或批发供货不证明此路线。CPC622说明常有人员协助，并非普遍分类必要条件。本文不声称引证卖方已有核实的实体柜台。 | un-cpc62215; un-cpc622; moscow-coyote-lot; fao-hides-2009 |
| fixed_route | retail; custody; residues; air | 纳入的零售路线接收已干燥原毛皮，不切割待售库存地检查，干态存放、柜台展示后原状交付。不纳入零售现场加盐、洗涤、浸泡、去肉、浸灰、鞣制、整理、染色、施杀虫剂、机械干燥、制冷、加热或加湿。上游处理保留在原始向量W中，不假设不存在。须以整个池期间的温湿度记录和场址/房东设备证据，证明所有直接/共用/房东/租赁/临时/待机服务区域及营业/闭店/空闲/维护时段均无供热/供冷，包括外购及非制冷供热、燃烧和制冷剂设备。必要照明、计量、收银、信息技术与安防支持仍按complete_retail纳入。未知设备或处理不是0而是不完整；路线变化须在使用前增加实际原子卡并同步双语。明确允许独立牺牲性质控样品；它们不是顾客验收。 | fao-hides-2009 |
| original_responsibility | failed_original; service_output; successful_pelt; supplier_return; external_failed_pelt; lab_sample; pelt_waste; fur_fragments | 逐张保留供应商发运口制造/原包装向量W_i，以及在相同收货门的独立原始入场运输向量I_i。每张原件当前S_i/F_i/T_i/O_i为独热状态：最终有效成功、失败/报废/确认失踪/牺牲检测、具名转移责任、仍未结清。责任判定替换时须替换所有原池分子/版本。失败原件通过failed_original仅一次计入W_F=sum(F_i W_i)，独立I_F通过complete_retail计入。增量RETAIL排除S，即使该原件留在外部；仅另行命名的GOODS系统可加入sum(S_i(W_i+I_i))。供应商退回或未验收外部留存须指明延续的T/F责任、实际接收者/状态；实物转移不产生另一个W。供应商退回尚无责任归属时不完整。不得按当前毛/皮/水/盐质量拆分整张原件环境向量。W中已有的原毛被、盐和原包装在掉落、移除或丢弃时不重复取得制造负荷。零售新增物资有独立原制造及入场来源。 |  |
| physical_states | custody; residues; service_output | 货品数量平衡、湿载体质量平衡与服务台账须分开。按唯一(original_ID,event_ID)计数实际入库、内部入/出、顾客未扣退回的总交付、顾客实物退回、供应商交付及实验室交付；无移动状态更正不是实物移动。汇总抵消相同内部转移ID。报废或整张牺牲检测仅一次货品转在库废物，不是外部发运；随后从该在库废原件取样不得再次减货品。确认失踪、破坏性样品外出、实测状态变化和带符号未解残差须分开。成功实物毛皮、供应商退回、external_failed_pelt和lab_sample均为保管旁账流，不重复制造；废物输出仍须完整处理。顾客留存的失败物件不自动成为零售商废物。 |  |
| state_and_air | air; residues; custody | 干燥是商品状态，不等于无水、无菌、恒重或氧化/微生物活动为零。不得由湿质量损失推导外界H2O/CO2/O2或干物质。分别执行water_state和exterior_species；含附着毛及实际上游盐/油的当前完整原皮须匹配供应商组成证据。不将牛/山羊含水建议套用于此郊狼批次。完整固/液载体中的冷凝/滴液及水/有机物在载体中仅计一次，不再作为基本流输出。检测到其他外界物种或废物状态变化时，在完整之前须增加真实具体流卡、协议和经审查方法；未识别峰不能变为未指明VOC或0。 | fao-hides-2009 |
| complete_retail | all inventory rows | 这些卡构成部分干毛皮处理核心，不是完整门店结果。强制补全独立I_F；所有实际原包装去向（不重复W内制造），及独立零售新增包装/物资来源与去向；卫生/清洁供水、每种配方、擦布/容器与完整污水/废物处理；建筑/货架/柜台/计量/照明/收银/信息技术/安防资本；维护与报废；网络、支付、管理与安防后台运行；以及所有实际运输/质控服务。按cp_completion采集具名来源，在完整RETAIL之前展开为实际原子交换。外部运行向量须在相同来源/事件/时间排除已有电量分子E；仅电力包不得声称覆盖燃料/暖通/制冷剂。来源-阶段矩阵固定每个纳入/排除阶段。整包或单项来源模式互斥：只有原物件/物料清单、实际分母、有签认的完整生命周期范围与精确运输/运行/维护/末端排除项齐备，才可采用经核实的同合同完整包。供应方ID不同本身不证明无重叠。缺失实际向量/阶段/UUID仍是候选稿明确的不完整义务。成功货品S绝不是增量RETAIL的补全条件。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 柜台验收与增量运行 | required | 纳入的实际路线；观察到或未知来源均不得静默遗漏。 | 原始归属分子后共用Q | 每参考流 |
| custody | 实物保管与独立质控采样 | required | 纳入的实际路线；观察到或未知来源均不得静默遗漏。 | 原始归属分子后共用Q | 每参考流 |
| residues | 原毛皮固/液载体管理 | required | 纳入的实际路线；观察到或未知来源均不得静默遗漏。 | 原始归属分子后共用Q | 每参考流 |
| air | 最终外界物种传递 | conditional | 仅有cp_air证据才可确认实际方向不存在；未知即不完整。 | 原始归属分子后共用Q | 每参考流 |

### 过程：柜台验收与增量运行 (`retail`)

#### 输入

##### 产品流

###### 原供应商发运口整张干燥筒剥郊狼原毛皮，失败责任 (`failed_original`)

这是实际原完整产品背景投入，不是全部待售原皮的收货。它仅一次承载同质失败原件W_F；独立I_F必须补全。 按failed_background及original_responsibility取N_F/Q；供应商发运口实际供应方向量W_F/N_F，不用名义标准毛皮。

- 选定流：原供应商发运口整张干燥筒剥郊狼原毛皮，失败责任
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_retail`

###### 交流电 (`retail_ac`)

使用点实测电力覆盖纳入的处理及互斥支持电路。实际供电技术、地域及电压仍须独立供应方证据。 按electricity取E/Q MJ；原量归属后仅一次按3.6换算kWh。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：E/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_energy`

#### 输出

##### 产品流

###### 一张完整干燥筒剥郊狼原毛皮的柜台零售服务 (`service_output`)

对一张原完整毛皮合格的消费者柜台交付/验收；商品kg与环境历史另记。 1 Item(s)=Q/Q，按service_denominator，每参考流。

- 选定流：一张完整干燥筒剥郊狼原毛皮的柜台零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_retail`
- 来源：un-cpc62215; moscow-coyote-lot

### 过程：实物保管与独立质控采样 (`custody`)

#### 输入

#### 输出

##### 产品流

###### 干燥筒剥郊狼原毛皮，最终验收顾客保管 (`successful_pelt`)

最终验收实物交付时的实测完整原皮，含附着毛及实际原处理残留。该辅助流不把S背景加入RETAIL。 按goods_balance取sum(successful_handover_kg)/Q，仅互斥最终净部分。

- 选定流：干燥筒剥郊狼原毛皮，最终验收顾客保管
- 流属性/单位：质量 / kg
- 数量规则：sum(successful_handover_kg)/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_custody`

###### 干燥筒剥郊狼原毛皮，退回供应商保管 (`supplier_return`)

供应商最终持有的实际同状态净原皮，关联退回事件及延续的具名背景责任人；不计避免生产抵扣。 按goods_balance及original_responsibility取sum(supplier_return_kg)/Q。

- 选定流：干燥筒剥郊狼原毛皮，退回供应商保管
- 流属性/单位：质量 / kg
- 数量规则：sum(supplier_return_kg)/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_custody`

###### 干燥筒剥郊狼原毛皮，外部未验收保管 (`external_failed_pelt`)

实际留存但未验收原皮是向实际接收者/状态的产品保管转移，不自动成为废物处理活动。 按goods_balance取sum(external_failed_kg)/Q，不产生Q。

- 选定流：干燥筒剥郊狼原毛皮，外部未验收保管
- 流属性/单位：质量 / kg
- 数量规则：sum(external_failed_kg)/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_custody`

###### 用于破坏性水测定的郊狼原皮及附着毛样品 (`lab_sample`)

从牺牲在库原件送至具名实验室的一份实际原皮/毛样品载体；检测服务及实验室末端载体须补全。 按goods_balance、water_state及held_balance取sum(sample_kg)/Q，实际样品外出仅一次。

- 选定流：用于破坏性水测定的郊狼原皮及附着毛样品
- 流属性/单位：质量 / kg
- 数量规则：sum(sample_kg)/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_custody`

### 过程：原毛皮固/液载体管理 (`residues`)

#### 输入

##### 废物流

###### 退回的带附着毛废弃干燥郊狼原毛皮 (`pelt_waste_return`)

接收拒收/失败尝试后实际实物退回的同状态载体，保留原载体/托运/尝试/退回ID及实测当前净kg。改变或部分处理状态在完整之前须有独立原子身份；仅状态更正不是实物退回。 R_pelt/Q；按held_balance为同状态实物输入，不是又一次制造或完整处理。

- 选定流：退回的带附着毛废弃干燥郊狼原毛皮
- 流属性/单位：质量 / kg
- 数量规则：R_pelt/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_residues`

###### 退回的干态收集郊狼毛及原皮碎屑载体 (`fur_fragments_return`)

接收拒收/失败尝试后实际实物退回的同状态载体，保留原载体/托运/尝试/退回ID及实测当前净kg。改变或部分处理状态在完整之前须有独立原子身份；仅状态更正不是实物退回。 R_fragments/Q；按held_balance为同状态实物输入，不是又一次制造或完整处理。

- 选定流：退回的干态收集郊狼毛及原皮碎屑载体
- 流属性/单位：质量 / kg
- 数量规则：R_fragments/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_residues`

###### 退回的郊狼原毛皮含水滴液载体 (`drainage_return`)

接收拒收/失败尝试后实际实物退回的同状态载体，保留原载体/托运/尝试/退回ID及实测当前净kg。改变或部分处理状态在完整之前须有独立原子身份；仅状态更正不是实物退回。 R_liquid/Q；按held_balance为同状态实物输入，不是又一次制造或完整处理。

- 选定流：退回的郊狼原毛皮含水滴液载体
- 流属性/单位：质量 / kg
- 数量规则：R_liquid/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_residues`

#### 输出

##### 废物流

###### 带附着毛的废弃干燥郊狼原毛皮 (`pelt_waste`)

实际报废完整或取样剩余原皮/毛载体，与独立掉落碎屑及液体分开。保留实测完整/切割状态、上游盐/油组成与接收方接受；改变湿态/化学分析后状态须独立卡。 按held_balance取实测发运完整载体D_pelt/Q kg；另计唯一完整处理U_pelt/Q及实际失败处理，不再乘其中毛/水。

- 选定流：带附着毛的废弃干燥郊狼原毛皮
- 流属性/单位：质量 / kg
- 数量规则：D_pelt/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_residues`

###### 干态收集的郊狼毛及原皮碎屑载体 (`fur_fragments`)

该批实际单一收集载体，含掉毛/皮屑，有实测组成/状态及签认匹配接收范围。不重复计仍附着于皮的毛，也不将清洁擦布/包装混入本卡。 按held_balance取实际净载体发运D_fragments/Q；仅实际完整处理才计U_fragments/Q；制造仍在原W。

- 选定流：干态收集的郊狼毛及原皮碎屑载体
- 流属性/单位：质量 / kg
- 数量规则：D_fragments/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_residues`

###### 郊狼原毛皮的含水滴液载体 (`drainage_waste`)

条件性实际单独收集滴液/冷凝液，测定溶解有机物/盐/油组成并有完整接收接受。不虚构洗涤用水；须证明实际不存在或实测该完整液载体。 按held_balance由直接净kg或实际计量m3×同状态kg/m3密度取得D_liquid/Q；唯一U_liquid/Q及实际失败处理另记。

- 选定流：郊狼原毛皮的含水滴液载体
- 流属性/单位：质量 / kg
- 数量规则：D_liquid/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_residues`

### 过程：最终外界物种传递 (`air`)

#### 输入

##### 基本流

###### 从空气吸收二氧化碳 (`co2_uptake`)

仅已证实来源归属且跨最终外界空气边界的传递为基本交换。须核实实际化学物种、方向、空气区室、相关碳来源及匹配不确定性/供应方身份。室内生成不是此流。 按exterior_species取逐路径/时间可识别CO2 内向贡献之和kg/Q；全期净值仅质控，未解符号保持不完整。

- 选定流：从空气吸收二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：CO2_inward_kg/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_air`

###### 从空气吸收水蒸气 (`water_uptake`)

仅已证实来源归属且跨最终外界空气边界的传递为基本交换。须核实实际化学物种、方向、空气区室、相关碳来源及匹配不确定性/供应方身份。室内生成不是此流。 按exterior_species取逐路径/时间可识别H2O 内向贡献之和kg/Q；全期净值仅质控，未解符号保持不完整。

- 选定流：从空气吸收水蒸气
- 流属性/单位：质量 / kg
- 数量规则：H2O_inward_kg/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_air`

###### 从空气吸收氧气 (`oxygen_uptake`)

仅已证实来源归属且跨最终外界空气边界的传递为基本交换。须核实实际化学物种、方向、空气区室、相关碳来源及匹配不确定性/供应方身份。室内生成不是此流。 按exterior_species取逐路径/时间可识别O2 内向贡献之和kg/Q；全期净值仅质控，未解符号保持不完整。

- 选定流：氧气 `e2fb04b0-6555-11dd-ad8b-0800200c9a66`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：O2_inward_kg/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_air`

#### 输出

##### 基本流

###### 向空气排放二氧化碳 (`co2_air`)

仅已证实来源归属且跨最终外界空气边界的传递为基本交换。须核实实际化学物种、方向、空气区室、相关碳来源及匹配不确定性/供应方身份。室内生成不是此流。 按exterior_species取逐路径/时间可识别CO2 外向贡献之和kg/Q；全期净值仅质控，未解符号保持不完整。

- 选定流：向空气排放二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：CO2_outward_kg/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_air`

###### 向空气排放水蒸气 (`water_air`)

仅已证实来源归属且跨最终外界空气边界的传递为基本交换。须核实实际化学物种、方向、空气区室、相关碳来源及匹配不确定性/供应方身份。室内生成不是此流。 按exterior_species取逐路径/时间可识别H2O 外向贡献之和kg/Q；全期净值仅质控，未解符号保持不完整。

- 选定流：水蒸气 `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：H2O_outward_kg/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_air`

###### 向空气排放氧气 (`oxygen_air`)

仅已证实来源归属且跨最终外界空气边界的传递为基本交换。须核实实际化学物种、方向、空气区室、相关碳来源及匹配不确定性/供应方身份。室内生成不是此流。 按exterior_species取逐路径/时间可识别O2 外向贡献之和kg/Q；全期净值仅质控，未解符号保持不完整。

- 选定流：氧 `08a91e70-3ddc-11dd-9745-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：O2_outward_kg/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_air`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| source_allocation | retail_ac; all inventory rows | 优先直接实测细分：q_h=q_direct_h+q_shared*a_h。明确电路与父表包含关系；仅从包含子表的父表扣减，绝不从独立互斥供电重复扣减。分开实测同单位的活动、空闲及固定来源池，并使其总和与父表对账。active_seconds_h是h的实测预留设备秒与相同电路/来源活动状态时段的交集，含失败活动尝试；idle_seconds_h是实测预留设备秒与该电路/来源空闲状态时段的交集，含未用预留。分别跨全部受益者累加这些精确互斥时段量为all_active_seconds及all_idle_seconds，含明确未归属/空预留，不得丢弃；不同设备/功率类须分开实测来源池。活动与空闲为电表状态分类，不是营业总时长的两个名称；设施照明采用服务地板面积×时间。每个独立池用a_h=d_h/sum_all(d)分配，不混维度分配驱动量或销售额。保留闭店/空闲/零销售期间；分母未知或为零即不完整。后续来源公式累加已归属q_h，绝不再次分配原q_event。 |  |
| lifetime | all inventory rows | 对每个同质实际资产/型号/物料清单来源向量V，采集原池实测e_recorded_h。设备/照明/收银/信息技术/安防资本采用预留设备时间；建筑和货架采用服务面积×时间。预期f_h=e_recorded_h/L_expected。保留每个历史受益者、期间、来源、池与版本；寿命或V变更时，以delta=f_new_h V_new-f_old_h V_old替换每个旧f_h V记录。退役时，对所有历史记录采用f_final_h=e_actual_h/sum_all_history(e_actual)。份额不得超过1；未解释残留是不完整，绝不能放入退役期。除核实整包已含外，实际维修/更换是独立事件向量；资产运行不是购置。资产运输、维护和末端仅一次遵循相同寿命责任。供应方已含阶段/载体不重复增加。 |  |
| transport | all inventory rows | 按transport_quantities确定实际载货吨公里、独立空驶车辆公里和动力空闲车辆小时、匹配供应方向量/单位/原分母、全部容量份额及剩余来源/责任层。保留全部实际失败/返回/质控/废物阶段及独立F入场。S制造仍在RETAIL之外。资产货运停在其资产来源台账，且仅一次遵循lifetime。 |  |
| support_sources | all inventory rows | 共用清洁逐次优先直接数量；剩余实际水/配方/完整污水按实测cleaned_m2_h/sum_all(cleaned_m2)分别对每个同状态来源/载体分配；直接发运量不再扣留存/回用库存。来源物质责任另算：首次使用已归属q_h领用与互斥已归属使用前来源损失形成G_h=sum(first_use_q_h+preloss_q_h)，每个原制造和入场运输仅一次按G_h/m0归属；实物未用/已开/溶液/膜/工具/在库/外出状态替换旧状态并守恒原来源kg。新增冲洗水/污物不是配方kg。完整一次性原容器W/I按唯一首次开启或首次开启前整容器损失事件归属，依实际储存安排固定所有受益者实际预留容器数；对其他实际安排采用实测预留储存面积×时间，事先固定实际驱动模式证据；二者不重叠，之后损坏不再制造。须有完整容器物料清单、独立计数与实际原来源量。可重复容器执行lifetime。 按material_source_balance执行持续原来源实物公式、独立首次使用责任与容器首次开启责任。 |  |
| digital_sources | all inventory rows | 网络、分别的支付/管理事件、原拍摄生产及之后存储仅采用digital_source_quantities。保留各实际来源/单位/原分母与原受益图；存储字节量不能产生拍摄生产。优先直接实测来源细分，且仅移除相同归属层。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_retail | retail | service_output; failed_original | 原件、验收与背景责任台账 | original_ID; lot_ID; pool_ID; event_ID; receipt_time; handover_time; closure_time; acceptance_version; final_valid_IDs; revocation_ID; grade; body_length; tail_inclusion; defects; preservation_history; treatment_BOM; original_dispatch_kg; original_pack_BOM; W_source_ID; W_version; W_vector; I_source_ID; I_vector; S_i; F_i; T_i; O_i; recipient; ownership_version; premises_evidence; plant_absence_evidence | 收货及每次实际柜台事件标识整张毛皮；用经校准尺/秤及实际供应商批次/规格/包装记录，对照毛/皮外观缺陷与约定验收，保留消费者交易及实际场址证据。迟到事件回改原结算版本；审计发运口W及收货口独立I。 汇总方法：service_denominator与failed_background；保留原件/事件原量，一个最终Q及替换来源版本 | Item(s)；指定湿态/状态门kg；英寸或厘米，1英寸=2.54厘米；时间戳；无量纲独热状态 | 每个事件及期初/期末盘点；按仪器分辨率连续时间序列 | 预先固定同批池，全部营业/闭店/空闲/失败期间及迟到更正 | 供应商发运、门店收货与核实的专门店柜台 | 每参考流 | 校准、批次/物料清单、签认验收/撤销、来源阶段矩阵及W/I守恒 |
| cp_energy | retail | retail_ac | 电表与预留记录 | source_ID; circuit_ID; parent_includes_submeter; E_direct_kWh; E_shared_active_kWh; E_shared_idle_kWh; E_shared_fixed_kWh; active_seconds_h; all_active_seconds; idle_seconds_h; all_idle_seconds; served_m2h_h; all_served_m2h; meter_start; meter_end; provider_scope; period_ID; meter_state_interval_ID; meter_state_start; meter_state_end; actual_meter_state; device_reservation_ID; reserved_device_start; reserved_device_end; beneficiary_ID; device_power_class | 对每个实际处理、照明、计量、收银、信息技术/安防来源读经校准专用/互斥电路表。保留各来源活动/空闲时段设备预留，另测设施面积×时间，含闭店期间；活动+空闲+固定池与实际父表对账，不重复扣子表。 汇总方法：electricity；累加原始归属E MJ再仅除Q一次 | kWh；秒；m2*h；电表时间戳；无量纲份额 | 每个事件及期初/期末盘点；按仪器分辨率连续时间序列 | 预先固定同批池，全部营业/闭店/空闲/失败期间及迟到更正 | 实际门店及共用服务支持电路 | 每参考流 | 电表校准、单线图、所有受益者分配驱动量及电网/供应方边界 |
| cp_custody | custody | successful_pelt; supplier_return; external_failed_pelt; lab_sample | 未扣退回的实物总事件与最终接收者/状态台账 | original_ID; event_ID; state_ID; recipient; N_open; N_received; N_internal_in; N_internal_out; N_customer_gross; N_customer_return; N_supplier_gross; N_condemned; N_missing; N_close_observed; wet_net_kg; successful_handover_kg; supplier_return_kg; external_failed_kg; sample_kg; final_custody_ID; return_link; tare_kg; calibration_ID; mass_open_goods; mass_received; mass_internal_in; mass_internal_out; mass_customer_gross; mass_customer_return; mass_supplier_gross; mass_condemned; mass_shed_to_held; mass_drainage_to_held; mass_goods_missing; delta_pelt_state; mass_close_goods; independent_delta_water; validated_nonwater_state_delta; retained_portion_map; stratum_ID; N_h_t; n_h_t; selection_seed; sample_original_IDs; pi_h_t; water_kg_sample; wet_kg_sample; homogenate_net_kg; vessel_tare_kg; homogenization_recovery; condensate_recovery; heldout_whole_original_results; endpoint_time; retained_portion_ID; net_wet_r_start; net_wet_r_end; w_h_start; w_h_end; physical_event_ID; event_time; event_before_weight; event_after_weight; portion_state_map; scale_calibration; sample_temporarily_held_kg; sample_out_kg; sample_return_kg; sample_final_exit_kg; sample_return_state; held_delta_water; held_delta_nonwater | 每次未扣退回的总移动记录唯一原件/事件对，称当前完整毛皮净量并排除独立包装/皮重；拍摄附着毛及缺陷。通过关联退回/再售事件冻结不同最终外部保管状态，与最终有效服务分开。lab_sample使用实际牺牲在库来源样品托运，不是第二次货品外出。 汇总方法：goods_balance；未扣退回的总移动保留质控；输出kg仅为互斥最终净交付部分且仅除Q一次 | 分别为货品/事件计数Item(s)；当前湿载体与皮重kg；时间戳 | 每个事件及期初/期末盘点；按仪器分辨率连续时间序列 | 预先固定同批池，全部营业/闭店/空闲/失败期间及迟到更正 | 每个保管边界、柜台、供应商及实验室接收者 | 每参考流 | 秤核查、唯一ID、接收者/状态确认、签认退回匹配及W/I责任 |
| cp_residues | residues | pelt_waste; fur_fragments; drainage_waste; pelt_waste_return; fur_fragments_return; drainage_return | 分开的固体与液体载体保管/处理记录 | carrier_ID; original_ID; source_ID; state_ID; consignment_ID; attempt_ID; return_ID; M_open; M_generated; M_returned; delta_M_state; M_dispatched_gross; M_sample_exit; M_missing; M_close_observed; D; R; U; partial_processing; failed_handling; net_weight_kg; liquid_volume_m3; density_kgm3; temperature; contained_source_map; treatment_scope; sample_ID; stratum_ID; N_h_t; n_h_t; selection_seed; sample_original_IDs; pi_h_t; water_kg_sample; wet_kg_sample; homogenate_net_kg; vessel_tare_kg; homogenization_recovery; condensate_recovery; heldout_whole_original_results; endpoint_time; retained_portion_ID; net_wet_r_start; net_wet_r_end; w_h_start; w_h_end; physical_event_ID; event_time; event_before_weight; event_after_weight; portion_state_map; scale_calibration; sample_temporarily_held_kg; sample_out_kg; sample_return_kg; sample_final_exit_kg; sample_return_state; held_delta_water; held_delta_nonwater | 将报废整皮、独立收集掉毛/皮屑及实际滴液作为不同当前状态载体。经校准秤直接称每次发运/退回净量；直接计量液体仅用实际体积×相同温度/状态实测密度，绝不由失水量重建。独立盘点在库状态变化及样品；保留接收方组成/状态接受证据以及实际完整处理与拒收/部分报告。不假设产废量。 汇总方法：held_balance；实物D/R和唯一完整U分开，保留所有失败搬运/处理；归属分子仅除Q一次 | 完整当前湿载体kg；直接液体m3；匹配密度kg/m3；温度；样品ID；无量纲来源份额 | 每个事件及期初/期末盘点；按仪器分辨率连续时间序列 | 预先固定同批池，全部营业/闭店/空闲/失败期间及迟到更正 | 门店在库废物位置、所有实际载体及每次接收/处理尝试 | 每参考流 | 校准、联单、签认实际状态接收接受、样品追踪及完整处理边界 |
| cp_state | custody | successful_pelt; supplier_return; external_failed_pelt; lab_sample | 水专属性独立质控采样 | sample_ID; original_ID; paired_initial_ID; terminal_sample_ID; sample_wet_kg; oven_temperature_profile; water_signal; blank_water; calibration_water; recovery; interference_check; temperature_RH; state_time; scaled_water_kg; represented_portion_wet_kg; aliquot_wet_kg; uncorrected_detected_H2Okg; blank_H2Okg; recovery_fraction; actual_salt_oil_BOM; hair_slip; mould; insect_damage; uncertainty; stratum_ID; N_h_t; n_h_t; selection_seed; sample_original_IDs; pi_h_t; water_kg_sample; wet_kg_sample; homogenate_net_kg; vessel_tare_kg; homogenization_recovery; condensate_recovery; heldout_whole_original_results; endpoint_time; retained_portion_ID; net_wet_r_start; net_wet_r_end; w_h_start; w_h_end; physical_event_ID; event_time; event_before_weight; event_after_weight; portion_state_map; scale_calibration; sample_temporarily_held_kg; sample_out_kg; sample_return_kg; sample_final_exit_kg; sample_return_state | 严格执行water_state：冻结实际分层/总体/样本数/种子和独立初始/终点整原件ID；封闭完整基质均质化、独立称新试样、原检测器模式及同基质回收。使用state_segments端点记录，不重用消耗试样或修平残差。 汇总方法：仅water_state；保留实际实测样品去向与原F；不增加Q、不再扣一次样品 | 湿样及检出H2O kg；温度；相对湿度；时间；无量纲回收和不确定性 | 每批/条件的初始及终点状态，以及每次条件改变与质控事件 | 预先固定同批池，全部营业/闭店/空闲/失败期间及迟到更正 | 代表性的实际完整皮/毛/上游处理基质及具名实验室 | 每参考流 | 基质/温度验证、独立样品ID、回收、空白和干扰记录 |
| cp_air | air | co2_air; co2_uptake; water_air; water_uptake; oxygen_uptake; oxygen_air | 绝对气路测量及来源可辨识试验 | path_ID; interval_ID; calibration; air_stock; capture_stock; liquid_stock; internal_transfer; source_exposure; wet_dry_flag; detection_limit; molar_mass_kgmol; gas_constant_R; constant_source; uncertainty; room_control_volume; pelt_control_volume; F_wet_out_m3h; F_wet_in_m3h; P_abs_out_Pa; P_abs_in_Pa; T_out_K; T_in_K; signal_out_s; signal_in_s; zero_out_s; zero_in_s; slope_out_s; slope_in_s; composition_basis_out; composition_basis_in; timestamp_h; DP_out_C; DP_in_C; mirror_phase_out; mirror_phase_in; T_sample_out_C; T_sample_in_C; P_sample_out_Pa; P_sample_in_Pa; humidity_formula_revision; instrument_model; firmware_version; calibration_envelope; humid_air_reference; sample_line_recovery; y_s_k; source_IDs; target_source_ID; reference_source_state; reference_challenge_time; exposure_unit_j; apparatus_control_response; room_nuisance_response; replicate_observations; Sigma; A_reference_uncertainty; spectral_perturbation_bound; calibration_coverage; heldout_combined_response; species_spike_amount; signed_recovery_interval; linearity_validation; source_inventory_complete; actual_gas_composition; reference_molar_flow; compressibility_reference_source; compressibility_comparison_states; actual_compressibility_deviation; ideal_flux_bias_bound; assigned_flux_uncertainty_budget; per_C_signed_uncertainty; directional_resolution_validation; sign_reversal_time; g_k_j_tau; actual_exposure_j_tau; reference_exposure_j_tau; observed_lag_time; B_initial_k_j; initial_air_stock_by_source; initial_adsorbed_stock_by_source; initial_capture_stock_by_source; prepool_source_history; prior_source_owner_pool_version; independent_lag_challenge_response; postcutoff_tail_observations | 严格采用exterior_species、dewpoint_fixed及source_gls。分别采各出口与入口、实际原来源参考挑战及全部来源清单；记录协方差/线性/独立保留回收与原镜面相态。不纳入其他饱和或归属算法。 汇总方法：积分带符号原始外界来源kg；选已证方向，不重复扣背景/捕集；一个Q | 湿气m3/h；绝对压力Pa；K；摩尔分数；物种kg/h；h；空气/捕集/液体库存kg；无量纲回收 | 每路径按仪器分辨率连续覆盖，含营业/闭店/空闲时段与来源控制试验 | 预先固定同批池，全部营业/闭店/空闲/失败期间及迟到更正 | 实际嵌套毛皮/室内及最终外界边界、独立实验室控制 | 每参考流 | 可溯源、物种回收/可辨识、所有路径闭合及明确带符号不确定性 |
| cp_completion | retail | failed_original; retail_ac; service_output | 外部模块来源阶段及全历史责任台账 | core_raw_numerator; source_ID; event_ID; source_stage; original_owner; pool_ID; version; raw_module_numerator; z_normalized; D_original; provider_scope; e_recorded_h; L_expected; e_actual_h; V_old; V_new; first_use_q_h; preloss_q_h; m0; container_ID; container_first_open; container_preuse_loss; container_driver_mode; reserved_container_count_h; all_reserved_container_count; reserved_storage_m2h_h; all_reserved_storage_m2h; cleaned_m2; whole_BOM; package_exclusions; all_beneficiary_driver; original_source_state_balance; complete_treatment_evidence; absence_evidence; q_direct_h; q_shared; d_h; all_d; source_portion_ID; attributable_q_h; original_source_m0; all_endpoint_seconds; reserved_device_seconds; all_reserved_device_seconds; served_area_time; all_served_area_time; Z_raw_j; z_provider_j; D_provider; provider_denominator_unit; provider_exchange_unit; source_attribution_level; source_interval_ID; sourceh_v; D_net_sourceh; n_v_h; N_v; event_family; a_e; D_event_original; event_activity_unit; line_processing_seconds_e_h; L_e; capture_ID; capture_source_ID; Z_cap_raw_j; D_cap_original; unit_cap; capture_activity_c; FOV_geometry_record; zone_time_cell_ID; actual_FOV_beneficiary_footprint_m2_c_h_z; actual_capture_coverage_seconds_c_z; d_c_h; d_c_all; a_c_h; original_capture_owner; original_capture_pool; original_capture_version; storage_source_ID; Z_store_raw_j; D_store_Bh; packet_capture_index; byte_change_time; actual_stored_bytes_c; retention_hours; byte_unit; byteh_c; storage_mode; direct_q_store_j_c; source_stage_exclusions; m0_s; W_s; I_s; original_withdrawal_kg; source_portion_recipe_map; sum_cumulative_final_exports_s; current_unused_s; current_opened_s; current_solution_s; current_film_s; current_tool_s; current_held_s; known_missing_s; gross_source_dispatch_s; gross_source_return_s; source_return_ID; source_state_transition_ID; q_direct_k_h; q_shared_k; d_k_h; all_d_k; first_use_q_k_h; preloss_q_k_h; G_s_h; vehicle_ID; trip_ID; leg_ID; consignment_ID; attempt_ID; return_ID; actual_gross_payload_kg_l_c; actual_loaded_km_l; actual_empty_km_l; actual_powered_idle_h_l; mode_provider_source_ID; V_mode_j; D_mode; mode_activity_unit; provider_vector_is_raw_stage; provider_stage_coverage; capacity_binding_mode; capacity_eligibility_evidence; actual_matching_capacity_l_c; predeparture_frozen_causal_reserved_capacity_l_c; actual_causal_reserved_capacity_l_c; d_l_c; d_l_all; a_l_c; actual_source_transport_driver_l_c_s; all_source_transport_driver_l_c; b_l_c_s; owner_fraction_s_h; attribution_level; covered_layer_IDs; asset_source_ID; asset_transport_stage; freight_already_final_owner; F_i | 对每个必需complete_retail模块采集实际签认向量/单位/分母和互斥来源阶段矩阵。实读原供应方范围及实际所有受益者分配驱动量、首次使用/物资/容器历史与寿命修订；归一化模块恢复原量。核查原运输阶段/责任层及全部失败/空闲/空驶事件。此协议是唯一原模块记录的零售整合视图；展开卡须有单过程视图，不重复测量。 汇总方法：completion_sum；交换相容原分子加核心，仅一次共用Q；缺失范围保持不完整 | 原交换特定单位；kg；m3；kWh/MJ；秒/h；m2*h；t*km；vehiclekm；vehicleh；计数；B*h；无量纲责任 | 每个原来源/资产/事件及每次分配/寿命/责任修订 | 全部历史受益者及实际来源期间；最终退役替换及迟到去向更正 | 门店、共用/房东及实际上下游供应方 | 每参考流 | 签认范围/物料清单、全历史来源守恒、单位/驱动量图、供应方阶段排除及无重复E/W_F |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_denominator | service_output | Q=结算时有核实柜台验收的final_valid_IDs中不同original_ID数，每张原件至多一次。重复出售/退货事件不产生另一原件成功。之后撤销验收时即使无实物退回也从集合移除原件，不再次扣撤销数。验收有效的纯退款/折扣不改变Q。预先冻结同批池/配置，保留全部失败/零销售队列和实际日期；迟到状态/去向/数量变化同时替换原分子与Q，不记新队列。Q=0仍保留且不可归一化。service_output=Q/Q=1 Item(s)。 | original_ID; pool_ID; event_ID; acceptance_version; final_valid_IDs; revocation_ID; receipt_time; handover_time; closure_time; cp_retail | Q与每个原池的替换版本 |  |
| goods_balance | successful_pelt; supplier_return; external_failed_pelt; lab_sample | N_pred=N_open+N_received+N_internal_in+N_customer_return-N_internal_out-N_customer_gross-N_supplier_gross-N_condemned-N_missing；residual_N=N_close_observed-N_pred。正残差表示观测大于预测，负表示观测小于预测。未扣退回的总交付已含未验收实际移动，不再扣外部最终留存库存。实验室整张牺牲计入N_condemned，不再另计实验室货品外出；在库废物样品外出进入held_balance。当前完整原皮质量快照排除独立包装/皮重，包含附着毛及上游盐/油。successful_pelt=sum(successful_handover_kg)/Q；supplier_return=sum(supplier_return_kg)/Q；external_failed_pelt=sum(external_failed_kg)/Q；lab_sample=sum(sample_kg)/Q。这些kg字段为关联退回匹配后互斥最终净实物交付部分，不是未扣退回的总移动总量；保留实际状态/事件净称重。最终保管与Q仍独立。退回/重复交付保留为未扣退回的总移动质控，不重复辅助流最终责任；结算时按原件/状态/接收者报告互斥最终净交付部分。 | N_open; N_received; N_internal_in; N_internal_out; N_customer_gross; N_customer_return; N_supplier_gross; N_condemned; N_missing; N_close_observed; original_ID; event_ID; state_ID; wet_net_kg; supplier_return_kg; external_failed_kg; successful_handover_kg; sample_kg; cp_custody | 分类型货品计数质控及独立实测保管kg/Q |  |
| failed_background | failed_original | N_F=sum(F_i)为完整同质原件数；failed_original=N_F/Q Item(s)，供应商发运口供应方向量为W_F/N_F，其中W_F=sum(F_i W_i)。若N_F=0保留有证据的零值且不除零；供应商向量不同时展开同质来源独立投入，不对未知量求平均。依据W核实原发运参考kg及完整原包装/状态；当前湿kg不是制造参考kg。I_F=sum(F_i I_i)为独立强制入场运输；签认阶段分离证明W已包入时不重复。W/I分离未知即不完整。实际零售新增独立制造物资遵循source_allocation/support_sources，不采用整张原皮计数。 | original_ID; W_source_ID; W_version; W_vector; I_source_ID; I_vector; S_i; F_i; T_i; O_i; original_dispatch_kg; original_pack_BOM; recipient; ownership_version; cp_retail | N_F/Q张原毛皮及仅一次W_F，另补独立I_F |  |
| electricity | retail_ac | E=3.6*(E_direct_kWh+E_shared_active_kWh*active_seconds_h/all_active_seconds+E_shared_idle_kWh*idle_seconds_h/all_idle_seconds+E_shared_fixed_kWh*served_m2h_h/all_served_m2h)，逐实际互斥来源/电路/池计算后累加。活动/空闲设备池各自保留所有受益者秒数，不共用无关分母；这些符号表示各自相同来源计量。计算前执行source_allocation并记录电表包含关系。累加所有必需期间原始归属E，仅除Q一次；供应方电网组合/电压/地域/损失边界须匹配实际供电。 active_seconds_h/all_active_seconds及idle_seconds_h/all_idle_seconds严格为source_allocation定义的同来源实测预留交集，不是交易处理时间或营业总小时。非零来源池若匹配全部受益者驱动量零/未知即不完整。 | E_direct_kWh; E_shared_active_kWh; E_shared_idle_kWh; E_shared_fixed_kWh; active_seconds_h; all_active_seconds; idle_seconds_h; all_idle_seconds; served_m2h_h; all_served_m2h; source_ID; circuit_ID; parent_includes_submeter; cp_energy; meter_state_interval_ID; meter_state_start; meter_state_end; actual_meter_state; device_reservation_ID; reserved_device_start; reserved_device_end; beneficiary_ID; device_power_class | E MJ原始归属分子；retail_ac=E/Q MJ |  |
| held_balance | pelt_waste; fur_fragments; drainage_waste; lab_sample; pelt_waste_return; fur_fragments_return; drainage_return | 对每类载体，M_pred=M_open+M_generated+M_returned+delta_M_state-M_dispatched_gross-M_sample_exit-M_missing；residual_M=M_close_observed-M_pred（正为观测多出，负为观测短少）。M_generated为仅一次货品→废物转移，含整张牺牲毛皮；delta_M_state按state_segments由独立实测同留存部分端点held_delta_water+held_delta_nonwater确定，绝非闭账残差、外界气体或冻结原质量修正。M_sample_exit仅为关联sample_final_exit_kg，由分别保留的实际sample_out_kg/sample_return_kg计算；内部临时样品仍在M_close_observed中，不扣减。M_returned排除已在M_sample_exit净计的相同样品返回。样品和确认失踪不是未解残差。D_pelt、D_fragments、D_liquid为各载体类型D之和，U_pelt、U_fragments、U_liquid为各自U。D/R按唯一托运/尝试/退回及原载体ID计实际未扣退回的总发运/退回净kg；仅收货或状态更正不产生移动。完整处理活动U为签认匹配供应方范围后唯一最终同状态、实际完整处理净kg；拒收/退回/部分处理只计实际失败搬运/处理，不得获得完整处理U。直接D/R/U称重不再按期末库存或去向份额修正。不同状态/分离退回须增具体原子卡/图。pelt_waste、fur_fragments和drainage_waste报告实际D/Q，另以U/Q耦合处理及实际失败处理；完整载体kg不再乘其中水/盐/毛。 R_pelt、R_fragments、R_liquid为各载体类型实际同状态R之和，作为废物输入报告；D不与其静默净额化。 | carrier_ID; state_ID; M_open; M_generated; M_returned; delta_M_state; M_dispatched_gross; M_sample_exit; M_missing; M_close_observed; D; R; U; partial_processing; failed_handling; cp_residues; held_delta_water; held_delta_nonwater; sample_out_kg; sample_return_kg; sample_final_exit_kg; sample_temporarily_held_kg | 当前湿kg质控及各载体实际D/R/U/失败处理 |  |
| water_state | custody; residues; air | 固定水测定为干载气烘箱转移至库仑卡尔费休，使用实际完整原皮/毛/盐/油基质空白、认证水校准及实测同基质加标回收。仅采用原始校准检测器水模式：water_kg=(uncorrected_detected_H2Okg-blank_H2Okg)/recovery_fraction*represented_portion_wet_kg/aliquot_wet_kg。保留实际kg及recovery_fraction；实验室已扣空白/回收修正报告不得再修正或作原量。只有实际完整基质标准加入和重复回收证明无分解/挥发干扰的水释放平台后，才冻结烘箱温度阶梯与终点，保留每个实际温度/时间/回收观测；终点未知即不完整，不能套牛皮/成革默认值。采样固定为各初始/终点状态对不同整张牺牲原件进行分层不放回简单随机抽样，选择前按实际批次/处理/等级/保存/储存条件分层。冻结层总体N_h_t、样本n_h_t、随机种子、原件ID及入样概率pi_h_t=n_h_t/N_h_t。初始消耗原件与终点原件不同；初始消耗试样不能再次测定。整张牺牲原件仅一次进入F/在库废物。每张选中完整原件立即称湿净kg，在封闭保水容器中将完整皮、附着毛和实际处理物均质化，记录全部回收/冷凝，独立称完整均质物与新分取试样。缩放采用实际完整代表部分/试样质量，不用名义皮重或仅皮身份额。逸出物料/水未知，或无法代表皮/毛/处理，均阻断测定。每层/状态w_h_t=sum(water_kg_sample/pi_h_t)/sum(wet_kg_sample/pi_h_t)。以同实际条件下独立保留的完整原件，将固定分层外推与直接完整原件KF结果比较，须在传播测量/采样不确定性内；失败即不完整，不能再选另一测法。对该层独立称量留存部分r，W_r_t=net_wet_r_t*w_h_t，NW_r_t=net_wet_r_t-W_r_t。它们是state_segments下实测端点水与全部非水kg，不是推算外界物种、干态服务输出或化学排放模型。保留实测霉/虫/脱毛/气味及供应商/顾客约定验收；不采用通用水分、盐比例或保质期数值。 | sample_ID; original_ID; paired_initial_ID; terminal_sample_ID; sample_wet_kg; oven_temperature_profile; water_signal; blank_water; calibration_water; recovery; interference_check; temperature_RH; state_time; represented_portion_wet_kg; aliquot_wet_kg; uncorrected_detected_H2Okg; blank_H2Okg; recovery_fraction; stratum_ID; N_h_t; n_h_t; selection_seed; sample_original_IDs; pi_h_t; water_kg_sample; wet_kg_sample; homogenate_net_kg; vessel_tare_kg; homogenization_recovery; condensate_recovery; heldout_whole_original_results; endpoint_time; retained_portion_ID; net_wet_r_start; net_wet_r_end; w_h_start; w_h_end; physical_event_ID; event_time; event_before_weight; event_after_weight; portion_state_map; scale_calibration; sample_temporarily_held_kg; sample_out_kg; sample_return_kg; sample_final_exit_kg; sample_return_state; cp_state | 独立水kg、不确定性与当前状态变化；不替换成干参考 | fao-hides-2009 |
| exterior_species | co2_air; co2_uptake; water_air; water_uptake; oxygen_uptake; oxygen_air | 固定测量模式为每个外界路径/时段分别实测出口与入口绝对值。方向d各自按F_wet_d m3/h、P_abs_d Pa及T_d K计算n_d=P_abs_d*F_wet_d/(gas_constant_R*T_d) mol/h；flux_d_s=n_d*x_wet_d_s*molar_mass_kgmol_s。绝不假定入口/出口流量、压力或温度相等。NDIR CO2和顺磁O2原信号使用各自多点校准斜率与零点：x_basis_d_s=(signal_d_s-zero_d_s)/slope_d_s，须验证量程线性及实际毛/油挥发物干扰回收，不作未记载仪器修正。干基输出按x_wet_d_s=x_dry_d_s*(1-x_H2O_wet_d)转换，已湿基实测输出保持湿基。各方向H2O湿分数仅按dewpoint_fixed获得。对每路径实际时间戳用梯形法积分出口减入口，含营业/闭店/空闲/失败期间，形成y_s_k。按source_gls对y及实际不确定性保留每个已核实物种/路径/时间目标贡献C_s_k=A_k_target*beta_target。先在每个实际互斥k上辨识方向：outward_s=sum_k_with_identifiable_positive_C(C_s_k)，inward_s=-sum_k_with_identifiable_negative_C(C_s_k)。CO2_outward_kg/CO2_inward_kg、H2O_outward_kg/H2O_inward_kg及O2_outward_kg/O2_inward_kg为各自物种分别累加的方向分子。Net_Exterior_s=sum_k(C_s_k)=outward_s-inward_s仅作质控，绝不能之后再拆方向。使用各贡献传播不确定性判别符号，按实际检出的符号反转并经验证时间响应/分辨率划分观测；符号未解或时段内反转未解仍不完整，不能作为零、不存在、净额传递或自动抵扣。不得把一路径/时段的释放与另一路径/时段吸收抵消。各已分方向汇总分子仅除Q一次，不另扣环境背景。嵌套毛皮/室内空气、液体与捕集库存及实际内部转移仅作独立合并闭合质控；合并时抵消内部转移，不再从实测外界通量扣这些库存/捕集。不得以毛皮失重、室内生成或通风体积因子替代外界通量。捕获水/有机物仅随实际完整载体离开。 上述n=P*F/(R*T)仅为理想气体模式。须在各入口/出口实际组成、压力、温度范围内独立验证实际压缩性/参考摩尔流量比较，将理想流量偏差传播至各物种通量，并证明其在记录的分配测量不确定性预算内。保留参考来源/单位/状态覆盖及实际偏差。压缩性影响未知或过大则该固定模式不完整；不得暗设Z=1、改用其他气体算法或外推。 | path_ID; interval_ID; F_wet_out_m3h; F_wet_in_m3h; P_abs_out_Pa; P_abs_in_Pa; T_out_K; T_in_K; signal_out_s; signal_in_s; zero_out_s; zero_in_s; slope_out_s; slope_in_s; composition_basis_out; composition_basis_in; timestamp_h; molar_mass_kgmol; gas_constant_R; constant_source; air_stock; capture_stock; liquid_stock; internal_transfer; uncertainty; cp_air; actual_gas_composition; reference_molar_flow; compressibility_reference_source; compressibility_comparison_states; actual_compressibility_deviation; ideal_flux_bias_bound; assigned_flux_uncertainty_budget; per_C_signed_uncertainty; directional_resolution_validation; sign_reversal_time | 逐路径/时间C_s_k（kg）；CO2_outward_kg, CO2_inward_kg, H2O_outward_kg, H2O_inward_kg, O2_outward_kg, O2_inward_kg：原始方向kg分子；Net_Exterior_CO2, Net_Exterior_H2O, Net_Exterior_O2：kg，仅作质控 |  |
| completion_sum | all inventory rows | 按所采输入执行complete_retail、lifetime、transport_quantities、material_source_balance及digital_source_quantities；各原来源向量保持独立，再进入本交换相容最终汇总。对每个实际交换/属性/单位j，completed_j=(core_raw_numerator_j+sum_disjoint raw_module_numerator_j+sum_disjoint z_normalized_j*D_original)/Q。原始模块不乘D；已归一化核心卡在合并前恢复其精确原分子。核实D_original、来源阶段组成、原责任人/池/版本和来源ID；按实际事件/资产/时间/阶段去重，而非仅按ID。绝不把kg加MJ、纳入S、重复W_F/E或归一化已知份额掩盖未知。新展开原子模块在完整结果前须进入双语清单/协议并有有效流/供应方身份；部分核心不能标完整零售。 | core_raw_numerator; source_ID; event_ID; source_stage; original_owner; pool_ID; version; raw_module_numerator; z_normalized; D_original; provider_scope; e_recorded_h; L_expected; e_actual_h; V_old; V_new; first_use_q_h; preloss_q_h; m0; container_ID; container_first_open; container_preuse_loss; container_driver_mode; reserved_container_count_h; all_reserved_container_count; reserved_storage_m2h_h; all_reserved_storage_m2h; cleaned_m2; cp_completion; q_direct_h; q_shared; d_h; all_d; source_portion_ID; attributable_q_h; original_source_m0; all_endpoint_seconds; reserved_device_seconds; all_reserved_device_seconds; served_area_time; all_served_area_time | 每Q一个完整相容交换向量，或明确不完整核心 |  |
| pelt_mass_balance | successful_pelt; supplier_return; external_failed_pelt; lab_sample | mass_pred=mass_open_goods+mass_received+mass_internal_in+mass_customer_return+delta_pelt_state-mass_internal_out-mass_customer_gross-mass_supplier_gross-mass_condemned-mass_shed_to_held-mass_drainage_to_held-mass_goods_missing；residual_goods_mass=mass_close_goods-mass_pred，正为观测多出，负为观测短少。各质量在实际事件/状态实测，排除独立包装/皮重，含附着毛/实际原处理。未扣退回的总移动kg包括未验收实物交付和退回；最终保管kg字段为另一台账。报废/整张牺牲及掉毛/滴液依关联事件仅一次转在库载体；随后从在库废物移出的样品不再扣货品。对相同保留部分按retained_portion_map取delta_pelt_state=independent_delta_water+validated_nonwater_state_delta，排除独立外出毛/滴液/报废/样品。水项采用water_state及独立来源放大，不是总湿重差。independent_delta_water及validated_nonwater_state_delta均采用state_segments固定的端点湿重减KF与物理事件分段；不允许之后选择组成测法、使用闭账残差或外界气体推断。它不提供物种排放计算，也不改变冻结W发运kg。对账残差与各在库载体来源图，不把未知组成设为1。 | mass_open_goods; mass_received; mass_internal_in; mass_internal_out; mass_customer_gross; mass_customer_return; mass_supplier_gross; mass_condemned; mass_shed_to_held; mass_drainage_to_held; mass_goods_missing; delta_pelt_state; mass_close_goods; independent_delta_water; validated_nonwater_state_delta; retained_portion_map; cp_custody | 独立当前状态完整货品湿kg闭合，不推算外界传递 |  |
| dewpoint_fixed | co2_air; co2_uptake; water_air; water_uptake; oxygen_uptake; oxygen_air | 采用Buck Research CR-5附录1修订7/96的湿空气换算公式，不由建模者选择饱和函数。各入口/出口样品独立保留镜面实测液水/冰相、DP_d_C、样气温度T_sample_d_C及P_sample_d_Pa。Pm=P_sample_d_Pa/100为毫巴。实测液水时：EFw=1+10^-4*(7.2+Pm*(0.0320+5.9*10^-6*T_sample_d_C^2))；p_sat_w_Pa=100*6.1121*exp((18.678-DP_d_C/234.5)*DP_d_C/(DP_d_C+257.14))；x_H2O_wet_d=EFw*p_sat_w_Pa/P_sample_d_Pa。实测冰时：EFi=1+10^-4*(2.2+Pm*(0.0383+6.4*10^-6*T_sample_d_C^2))；p_sat_i_Pa=100*6.1115*exp((23.036-DP_d_C/333.7)*DP_d_C/(DP_d_C+279.82))；x_H2O_wet_d=EFi*p_sat_i_Pa/P_sample_d_Pa。须实际观测镜面相态，不可仅按温度把过冷液水默认为冰。冻结公式修订版、仪器型号/固件、样气压力计量、校准包络与相态确认。证明样气管无冷凝、干燥或泄漏，以独立认证湿空气核查验证实际压力/温度/组成范围的转换；超出已证湿空气/相态/校准覆盖或相态未知即不完整。不再次应用EF、压力转换或设备已报水分修正。 | DP_out_C; DP_in_C; mirror_phase_out; mirror_phase_in; T_sample_out_C; T_sample_in_C; P_sample_out_Pa; P_sample_in_Pa; humidity_formula_revision; instrument_model; firmware_version; calibration_envelope; humid_air_reference; sample_line_recovery; cp_air | 独立入口/出口H2O湿摩尔分数 | buck-cr5-humidity-2009 |
| source_gls | co2_air; co2_uptake; water_air; water_uptake; oxygen_uptake; oxygen_air | 固定来源归属采用无约束广义最小二乘，不选择模型、不钳非负、不正则化、不用伪逆。行k为exterior_species记录的物种/路径/时间观测y_s_k。列j枚举全部实际来源，包括人员、设施/清洁/背景，以及一列明确目标：含皮、原附着毛和全部实际盐/油/杀生剂处理的完整原毛皮队列。目标任何组成均不归空白/背景列。拟合前冻结实际source_ID、来源状态、参考挑战时间、实测来源暴露单位及完整路径来源参考响应。各来源在相同控制体安排、实际温湿度/气流下独立单独测量，并以前后无来源装置控制夹持；参考响应g_kj为来源单独带符号kg减匹配无来源装置响应，仅一次。实际门店y仅作仪器零点修正，不减空室。独立实测室内/其他来源基线作为干扰列。A_kj=sum_tau(g_k_j_tau*actual_exposure_j_tau/reference_exposure_j_tau)+B_initial_k_j，采用独立实测观测滞后下时间响应g_k_j_tau及相同暴露单位的实际来源历史。B_initial_k_j是池开始前空气/表面吸附/捕集库存的独立实测、带来源标识响应，不是从y扣库存。两种暴露均非名义计数或猜测停留。以独立重复测量求y及参考/空白/校准不确定性的完整协方差Sigma，将参考不确定性传播至A；采用beta=(transpose(A)*inverse(Sigma)*A)^-1*transpose(A)*inverse(Sigma)*y。须Sigma正定，白化A满列秩，且最小奇异值大于记录校准覆盖下传播的谱扰动界，否则归属不完整。以独立保留的实际混合来源挑战及认证物种加标验证固定线性叠加/暴露缩放，而非仅用拟合数据；目标回收预测和残差须落在独立传播的带符号不确定区间内。实际来源缺失、非线性、不可辨识或回收失败均阻断完整性。对每个实际互斥外界物种/路径/时间k分别保留C_s_k=A_k_target*beta_target及其传播带符号不确定性；这些贡献进入exterior_species中先逐k分方向的汇总，全期净值仅作质控。所有干扰/背景仅在这次拟合内部处理，之后不再扣；完整原皮毛/处理始终保留为目标。保留拟合目标带符号不确定性及独立嵌套/室内库存/转移质控，不用库存扣减强迫拟合闭合。 A与Sigma须在观测未知归属运行y之前，由独立已知来源试验冻结；不得从该y反向拟合A，也不得把仅仪器空白当完整毛皮/基质背景。缺少独立实际范围科学验证即不完整。 独立来源试验须测量实际暴露经室内空气、表面吸附/解吸及收集/捕集释放/移除的完整滞后响应，包含池开始前历史。以独立已知来源试验、实际初始空气/吸附/捕集库存及来源责任/历史记录冻结滞后/时间响应与初始库存响应；不得由未知运行y推导。A须包含全部实际前期及当前来源/历史列，或独立实测带来源标识控制贡献，包括任何仍留存的完整原皮/毛/处理。不得假定瞬时响应、初始记忆为零或截止后尾部为零。前期归属、滞后覆盖或实际状态验证缺失即不完整。延迟贡献保留原责任人/池/版本；旧队列记忆不得改归当前队列。结算后可测尾部在实际观测时更新原池分子/版本，不重复分配。初始库存和记忆项仅一次进入独立前向响应A；其独立库存/合并闭合仍为质控，绝不是又一次修正实测外界通量。 | y_s_k; source_IDs; target_source_ID; reference_source_state; reference_challenge_time; exposure_unit_j; apparatus_control_response; room_nuisance_response; replicate_observations; Sigma; A_reference_uncertainty; spectral_perturbation_bound; calibration_coverage; heldout_combined_response; species_spike_amount; signed_recovery_interval; linearity_validation; source_inventory_complete; cp_air; g_k_j_tau; actual_exposure_j_tau; reference_exposure_j_tau; observed_lag_time; B_initial_k_j; initial_air_stock_by_source; initial_adsorbed_stock_by_source; initial_capture_stock_by_source; prepool_source_history; prior_source_owner_pool_version; independent_lag_challenge_response; postcutoff_tail_observations | 各物种/路径/时间C_s_k及传播带符号不确定性；净值仅质控 |  |
| state_segments | custody; residues | 对货品和每个物理独立在库载体采用相同留存部分方法。按每次实际收货、内部转移、掉毛/皮屑移除、滴液收集、报废、交付、取样/返回和确认失踪事件划分原件/载体时间段。保留原件/载体/部分谱系、实际事件/状态时间及实物改变紧邻前后的直接校准湿净重。整皮/后代物收集盘和带时间戳检查/质量记录须检出来源物料转移；未观测转移使该段不完整。只有连续两物理事件之间持续留存的同一已标识物料部分才是r。事件跳变为实际实物量，绝非状态delta；不得把移出前试样外推到不同移出后部分。对每个无事件r独立测端点湿kg（同一校准称重围护/皮重，来源边界不变），各端点采用同期独立water_state分层w：delta_water_r=net_wet_r_end*w_h_end-net_wet_r_start*w_h_start；delta_nonwater_r=(net_wet_r_end-net_wet_r_end*w_h_end)-(net_wet_r_start-net_wet_r_start*w_h_start)。在实际互斥r/时段上分别累加这些独立端点差，得到货品independent_delta_water与validated_nonwater_state_delta，以及在库载体held_delta_water/held_delta_nonwater。delta_pelt_state=independent_delta_water+validated_nonwater_state_delta；delta_M_state=held_delta_water+held_delta_nonwater。非水指扣独立测定H2O后的全部净质量，含实际毛/盐/油；不是建模者另选组成测法、闭账残差或外界气体倒推。传播湿称重、采样、KF回收和部分映射不确定性；代表性/非水变化未知仍不完整，不是0。当前湿态不改变冻结供应商发运W参考kg。内部临时质控保管仍在现场期末库存，不是外出。实际sample_out与真实同状态sample_return为分别记录的未扣退回事件并保留原ID；仅经证明关联同状态部分可取sample_final_exit=sample_out-sample_return。已消耗/破坏改变部分为最终外出；之后改变状态载体须按已有具体卡扩展。不同时扣sample_out与sample_final_exit。无移动收货/状态更正替换记录，不产生移动。 | stratum_ID; N_h_t; n_h_t; selection_seed; sample_original_IDs; pi_h_t; water_kg_sample; wet_kg_sample; homogenate_net_kg; vessel_tare_kg; homogenization_recovery; condensate_recovery; heldout_whole_original_results; endpoint_time; retained_portion_ID; net_wet_r_start; net_wet_r_end; w_h_start; w_h_end; physical_event_ID; event_time; event_before_weight; event_after_weight; portion_state_map; scale_calibration; sample_temporarily_held_kg; sample_out_kg; sample_return_kg; sample_final_exit_kg; sample_return_state; independent_delta_water; validated_nonwater_state_delta; held_delta_water; held_delta_nonwater; cp_custody | 独立水/非水状态delta与实物样品事件 |  |
| digital_source_quantities | all inventory rows | 先精确恢复每个供应方来源向量Z_raw_j：真实原始向量保持不变；归一化向量仅一次取Z_raw_j=z_provider_j*D_provider，保留原source_ID/版本、每交换单位及分母单位。网络：每个实际唯一连接时段v有实测sourceh_v与供应方来源小时分母D_net_sourceh，sum_all_v(sourceh_v)=D_net_sourceh。按该时段为全部受益者/失败/未用预留记录端点连接秒n_v_h；N_v=sum_all_h(n_v_h)>0。q_net_j_h=sum_v(Z_net_raw_j*sourceh_v/D_net_sourceh*n_v_h/N_v)。来源小时不在这次份额之前再乘端点数。支付和管理为独立来源族：每个唯一实际事件e的a_e是严格匹配签认供应方分母单位的实测活动（来源按尝试次数计量为实际授权尝试数；来源按处理时间计时为实际处理秒）；q_event_j_e=Z_event_raw_j*a_e/D_event_original。每个真实购物篮/批次内部以实测line_processing_seconds_e_h及L_e=sum_all_h(line_processing_seconds_e_h)分配，包含失败尝试，并将实际预留空闲/固定处理时段记入独立事件类；q_event_j_h=sum_e(q_event_j_e*line_processing_seconds_e_h/L_e)。保留全部来源事件，核对sum_all_e(a_e)=D_event_original。不把一次完整授权给每个SKU重复计数；分母零或未知即不完整。拍摄生产：原摄像来源向量Z_cap_raw_j及实际原分母D_cap_original/unit_cap下，每次拍摄c有相同单位独立记录的原capture_activity_c，例如只有供应方按帧数计量才用有据帧数。q_cap_j_c=Z_cap_raw_j*capture_activity_c/D_cap_original。不得由存储字节推导该量。以实测平面图/视场交集划分互斥区域/时间单元，为全部受益者（含空预留）构造原受益图d_c_h=sum_z(actual_FOV_beneficiary_footprint_m2_c_h_z*actual_capture_coverage_seconds_c_z)；d_c_all=sum_all_h(d_c_h)>0；a_c_h=d_c_h/d_c_all。拍摄时冻结a_c_h、原拍摄来源/责任人/池/版本及实测几何；q_cap_j_h=sum_c(q_cap_j_c*a_c_h)。存储：另保留存储来源Z_store_raw_j、实际供应方原字节小时分母D_store_Bh及实际完整数据包/拍摄索引。各包/拍摄c按带时间戳字节变化与实际保存时间取byteh_c=integral(actual_stored_bytes_c(t) dt_h)，sum_all_c(byteh_c)=D_store_Bh。GB=10^9B，GiB=2^30B。汇总模式q_store_j_c=Z_store_raw_j*byteh_c/D_store_Bh，再以冻结的原拍摄责任图取q_store_j_h=sum_c(q_store_j_c*a_c_h)。互斥直接模式使用独立实测、已归属拍摄的q_store_j_c原量，仅应用仍未处理的原责任图。未来存储不得改变q_cap或a_c_h。完整来源若已归属精确最终责任人/池/版本，仅跳过有证据的已处理层。拍摄生产分子/单位/D缺失、视场单元/来源范围/数据包覆盖未知，或直接电力/后台阶段重叠均不完整；互联网服务本身不覆盖支付/管理/安防。 | Z_raw_j; z_provider_j; D_provider; provider_denominator_unit; provider_exchange_unit; source_attribution_level; source_interval_ID; sourceh_v; D_net_sourceh; n_v_h; N_v; event_family; event_ID; a_e; D_event_original; event_activity_unit; line_processing_seconds_e_h; L_e; capture_ID; capture_source_ID; Z_cap_raw_j; D_cap_original; unit_cap; capture_activity_c; FOV_geometry_record; zone_time_cell_ID; actual_FOV_beneficiary_footprint_m2_c_h_z; actual_capture_coverage_seconds_c_z; d_c_h; d_c_all; a_c_h; original_capture_owner; original_capture_pool; original_capture_version; storage_source_ID; Z_store_raw_j; D_store_Bh; packet_capture_index; byte_change_time; actual_stored_bytes_c; retention_hours; byte_unit; byteh_c; storage_mode; direct_q_store_j_c; source_stage_exclusions; cp_completion | 按原责任人的独立原始网络/事件/拍摄/存储交换分子 |  |
| material_source_balance | all inventory rows | 逐原物资来源s冻结实测原产品参考m0_s kg、发运制造W_s及独立入场I_s。用精确source_portion_ID谱系持续记录来源等价kg，与当前湿载体kg分开。来源部分采用直接称原领用及实际记录的同状态配方/部分映射；之后加入冲洗水/污物不是来源kg。未测混合来源部分保持未知，不设份额1或把已知部分重新归一。结算时physical_pred_s=sum_cumulative_final_exports_s+current_unused_s+current_opened_s+current_solution_s+current_film_s+current_tool_s+current_held_s+known_missing_s；residual_source_s=m0_s-physical_pred_s。此处正为原来源尚未解释，负为记录来源超过原量；两者均调查，不用残差造消耗/处置。全部当前状态互斥，每次状态转移替换旧状态；外出为保留单独实际总发运/返回及关联ID后的最终净来源部分，不是每次中间转移。未使用工厂密封和已开启残留分开。实际转化缺少验证的来源等价追踪即不完整，不能假定零或虚构组成平衡。责任是另一累积台账：各实际领用事件k和受益者h取q_k_h=q_direct_k_h+q_shared_k*d_k_h/sum_all_h(d_k_h)，优先直接实测细分，共用清洁来源按实际每次实测cleaned_m2。G_s_h=sum_k(first_use_q_k_h+preloss_q_k_h)，首次使用与使用前完整损失/报废为互斥原来源部分；每部分仅取得一次原责任，含确认使用前失踪，之后不再作为未归属失踪增加。制造及独立入场分子=(G_s_h/m0_s)*(W_s+I_s)，匹配实际同一原来源向量且仅一次；留存未归属来源和转移责任明确，sum_all_h(G_s_h)<=m0_s。完整载体发运/处理份额不得再乘其中G。完整一次性原容器来源按独立唯一container_ID计数：首次开启或首次开启前整容器损失，绝不二者兼计；同质不可分预留格位取f_container_h=reserved_container_count_h/all_reserved_container_count，否则按事先实证的实际储存安排取f_container_h=reserved_storage_m2h_h/all_reserved_storage_m2h。所有总分母覆盖全部受益者/未用预留且正值已知。容器数量及完整体/盖/衬/标/胶物料清单不是配方质量份额。首次使用后损坏不产生第二次制造；可重复容器执行lifetime。 | m0_s; W_s; I_s; source_portion_ID; original_withdrawal_kg; source_portion_recipe_map; sum_cumulative_final_exports_s; current_unused_s; current_opened_s; current_solution_s; current_film_s; current_tool_s; current_held_s; known_missing_s; gross_source_dispatch_s; gross_source_return_s; source_return_ID; source_state_transition_ID; q_direct_k_h; q_shared_k; d_k_h; all_d_k; first_use_q_k_h; preloss_q_k_h; G_s_h; cleaned_m2; container_ID; container_first_open; container_preuse_loss; container_driver_mode; reserved_container_count_h; all_reserved_container_count; reserved_storage_m2h_h; all_reserved_storage_m2h; whole_BOM; cp_completion | 持续原来源实物残差及独立仅一次G/容器责任 |  |
| transport_quantities | all inventory rows | 按载货托运集合及来源状态不变，把实际车辆路线分段，保留行程/路段/托运/来源/尝试/返回ID、实际失败路段及动力静止时段。载货路段l取A_loaded_l_tkm=(sum_all_c(actual_gross_payload_kg_l_c)/1000)*actual_loaded_km_l。实际货载总质量kg包含所运输原毛皮/包装/物资/资产状态，不用名义销售质量或车皮重。真实空驶路段A_empty_l_vehiclekm=actual_empty_km_l；动力静止空闲A_idle_l_vehicleh=actual_powered_idle_h_l；载荷零不使空驶/空闲活动为0。每模式有独立匹配签认供应方向量V_mode_j、原分母D_mode及活动单位；原阶段向量Z_l_j=V_mode_j*A_mode_l/D_mode，或直接保留独立实测整阶段原向量。V若已归一化，保留其实际归一/D，绝不再次乘D。核实完整供应方恰好覆盖实际载货/空驶/空闲阶段时，仅移除重叠外部阶段；范围未知即不完整。分配驱动量不是运输服务单位：逐路段冻结实际约束容量适用证据。质量约束用实际kg驱动量，容积约束用实际占用/预留m3，m3绝不变吨。载货d_l_c=actual_matching_capacity_l_c*actual_loaded_km_l；空驶d_l_c=predeparture_frozen_causal_reserved_capacity_l_c*actual_empty_km_l，含失败/未用预留；空闲d_l_c=actual_causal_reserved_capacity_l_c*actual_powered_idle_h_l。每路段/模式分别取d_l_all=sum_all_c(d_l_c)>0及a_l_c=d_l_c/d_l_all，不把载货份额套空驶/空闲。各托运内部取b_l_c_s=actual_source_transport_driver_l_c_s/all_source_transport_driver_l_c，原来源部分在相同实际约束容量单位下互斥实测，完整覆盖来源/包装/未用预留；all_source_transport_driver_l_c=sum_all_s(actual_source_transport_driver_l_c_s)>0。未知部分不重新归一。q_transport_j_s_h=sum_l_c(Z_l_j*a_l_c*b_l_c_s*owner_fraction_s_h)。owner_fraction为失败原件入场I_F的实际剩余F_i、首次使用/使用前损失物资的G_s_h/m0_s，或延续的具名来源/责任人/池/版本；成功S原件入场排除于增量RETAIL。供应方原量已归托运时仅跳a_l_c；已归原来源时仅跳有证据的先前a/b层；仅精确最终责任人/池/版本归属才能跳owner_fraction。记录attribution_level及实际覆盖层ID。资产制造/维修/退役运输先作为q_transport_j_asset停于已标识资产来源，在该来源步骤owner_fraction=1；把互斥原运量加到资产向量，再仅一次应用全历史寿命f_h并替换每个历史版本。供应方已归精确历史责任人/池/版本时不再乘f_h。即使完整处理U=0，仍保留实际退回/拒收/部分处理/质控运输和搬运；这些均不产生另一个原W或导入S制造。 | vehicle_ID; trip_ID; leg_ID; consignment_ID; attempt_ID; return_ID; actual_gross_payload_kg_l_c; actual_loaded_km_l; actual_empty_km_l; actual_powered_idle_h_l; mode_provider_source_ID; V_mode_j; D_mode; mode_activity_unit; provider_vector_is_raw_stage; provider_stage_coverage; capacity_binding_mode; capacity_eligibility_evidence; actual_matching_capacity_l_c; predeparture_frozen_causal_reserved_capacity_l_c; actual_causal_reserved_capacity_l_c; d_l_c; d_l_all; a_l_c; actual_source_transport_driver_l_c_s; all_source_transport_driver_l_c; b_l_c_s; owner_fraction_s_h; attribution_level; covered_layer_IDs; original_owner; pool_ID; version; asset_source_ID; asset_transport_stage; freight_already_final_owner; F_i; G_s_h; m0_s; cp_completion | 实际模式活动、原阶段向量及仅一次托运/来源/责任运输分子 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| scope_evidence | retail | 以批次/来源和有日期场址证据核实物种/原干态及实际柜台路线；当前网上缺货状态不是实际现场库存。处理或服务设备未知则不适用。 | 原供应商页及批次/物料清单；现场/交易与全期不存在矩阵 |
| measurement | all inventory rows | 每个原字段有实际单位/状态/时间/校准和完整来源ID；范围、名义尺寸、价格和品级不替代质量、含水、流量或能量。未知不是0，示例值不是限值。 | 仪器核查、原事件台账和不确定性预算 |
| balance | custody; residues | 分别核对货品数、最终保管库存、湿载体kg、原W/I责任及服务Q。观测减预测的正残差为多出，负为短少；调查全部残差，不任意置零、抵扣或自动宣告失踪。确认失踪与实际样品独立记录。 | 分类型平衡公式、状态/事件关联及更正原池版本 |
| biology | air; custody; residues | 验证实际原干皮/毛/盐/油基质、独立破坏采样、微生物/虫害/氧化筛查、水测定、来源可辨识和实际外界路径。门店气味/目视干燥不能定量气体；不预设物种速率、盐百分比、干质量或通用保质期。 | 实际基质/空白/回收/挑战记录、完整路径带符号通量及独立闭合 |
| completion | all inventory rows | 在cp_completion以原子身份、实测来源单位及精确阶段去重展开实际模块之前，部分核心保持不完整。来源不存在的实际观察须全期范围证据，不能依据缺发票。物资责任、完整容器数和资产寿命须与完整载体发运分开。 | 完整来源阶段矩阵、供应方合同/物料清单及全部受益者/历史台账 |
| identity_translation | all inventory rows | 每个未绑定行在绑定前须有官方公开原记录、回执/哈希、观测状态、双语名、流类型、属性/单位和实际区室/供应方状态匹配。近名搜索或其他作者结论不足。审计每个英中对象/方向/条件/义务及实际解析字段；科学审查仍待完成。 | 逐行身份回执与双语语义/解析审计 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_basis | all inventory rows | 每卡须一个最终Q、相同reference_flow基准、正确原量→归属→Q顺序、有效数量/质量/能量单位及完整协议关联。Q=0、过时原责任版本、重复原件服务或漏迟到退回均不完整。 |  |
| validate_route | retail; custody; residues; air | 拒绝应用于鞣制革、成品毛皮、生皮宠物咬胶、其他物种/保存路线、批发或纯网络交易。不得由子类标题扩大范围。核实实际批次/方法/场址与约定质量，不作通用法律/安全声称。 | un-cpc62215; un-cpc622; moscow-coyote-lot |
| validate_fates | all inventory rows | 须完整实际来源/载体/责任阶段与去向闭合，含失败/零销售期间、样品、确认失踪、湿态变化、残差、外部留存产品、D/R及唯一完整U。不得整皮加内含毛重复制造、废物kg再加内含物、外界通量再加捕集载体或重复E/W_F。 |  |
| validate_completeness | all inventory rows | 未绑定候选稿或部分核心不是经核实完整零售数据集。完整使用前须执行complete_retail与completion_sum，使每个实际模块/卡/供应方边界和双语投影一致；科学与柜台现场证据仍为独立审查。不把S列为增量服务补全要求。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 增量专门店干燥郊狼原皮柜台服务核心的候选方法；完成结果须补全来源阶段。 |
| downstream_use | 实际适用性、完整原子来源模块及独立审查完成后的secondary_dataset或background_dataset。 |
| allowed_use | 声明共用Q与等同完整RETAIL范围的相同物种/保存/批次路线比较。 |
| excluded_use | 全62215覆盖、鞣制品生产、批发/网络服务、无支持含水/生理默认值，或由部分核心作完整门店声称。 |
| required_metadata | 全部参考限定信息；原来源/责任/池/版本及实际原事件/状态单位；阶段矩阵、模块/供应方边界及退回/寿命修订。 |
| required_quality_disclosure | 未绑定身份及历史支持证据、缺失的实际现场/清单/物料/基质/空气数据、完整/部分范围、不确定性、零Q池及待科学审查。 |
| update_trigger | 不同批次/处理/状态/物种/路线；实际新增来源或废物/排放；迟到验收/去向更正；供应方/寿命/范围或来源证据变化。 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc62215 | official_guidance | United Nations Statistics Division, CPC Version3.0, subclass62215, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62215 | 仅分类范围：相关货品为0295原皮/原毛皮；不扩至鞣制革。 |
| un-cpc622 | official_guidance | United Nations Statistics Division, CPC Version3.0, group622, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/622 | 专门店相关商品窄范围经营；人员协助属常见情况，不是普遍强制。 |
| moscow-coyote-lot | literature | Moscow Hide and Fur, Raw Fur: COYOTE lot3375-0425, retailer product specification, https://www.hideandfur.com/inventory/33750425.html | 仅实际原皮/筒剥/干燥郊狼实例、卖方尺寸/来源/毛被缺陷及缺货状态。不是实际柜台场址证据、定量生命周期清单、含水率、处理物料清单或现场验收。 |
| buck-cr5-humidity-2009 | handbook | Buck Research Instruments, CR-5 Operating Manual, Appendix1 Humidity Conversion Equations revised7/96, https://www.hygrometers.com/wp-content/uploads/CR-5-users-manual-2009-12.pdf | 仅固定湿空气露点/霜点饱和及增强公式；不证明实际毛皮来源气体速率、现场设备或基质验证。 |
| fao-hides-2009 | handbook | FAO, Higher value addition through hides and skins, Diversification booklet8, 2009, preservation and marketing sections pp13–15 and22–23, https://www.fao.org/4/i0523e/i0523e.pdf | 仅保存状态、生物损害和分级/可追溯定性背景。不采用牛/绵羊/山羊含水数值、保质期或排放因子用于郊狼零售。本文前景公式是所著计量要求，不是FAO强制完整方法。 |
