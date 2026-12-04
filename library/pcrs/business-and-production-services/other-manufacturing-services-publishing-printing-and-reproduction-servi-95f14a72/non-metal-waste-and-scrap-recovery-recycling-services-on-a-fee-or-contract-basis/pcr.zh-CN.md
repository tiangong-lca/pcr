---
pcr_id: pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.non-metal-waste-and-scrap-recovery-recycling-services-on-a-fee-or-contract-basis
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 废 PET 瓶委托机械再生制非食品接触用粒料

## 1. 范围与适用性

本 PCR 适用于按费用或合同提供的机械再生加工服务。加工方接收由客户提供的、已分选但不适合直接用于工业转化的消费后聚对苯二甲酸乙二醇酯（PET）瓶废料。在声明的场址内，按需分选，进行破碎、清洗和除杂、脱水干燥，以及熔体过滤、挤出和造粒。加工方放行符合约定规格、用于声明的非食品接触工业转化的再生 PET 粒料，并交还客户或其指定接收方。加工方收取加工费用。须有文件证明客户保有进料及合格粒料的经济所有权。逐股记录残余物所有权和处置责任。[unsd-cpc3-2025; primus-rpet-gate-2025]

CPC 89420 涵盖将非金属废料经工业加工转化为适合进一步加工的二次原料的服务，包括塑料分选与造粒。本 PCR 适用范围限于上述 PET 路线。源头收集和独立运输、为后续再生而进行的 94313 类集并压包、不进行工业转化的 61195 类批发交易，以及自营生产和销售粒料，均在本服务边界之外。初步筛选或拆包若服务于合同约定的转化，可作为路线内辅助环节。排除仅放行片料、化学解聚、食品接触用途的净化或资质认定、添加其他树脂的混配，以及下游成型或其他方式制造制品。[unsd-cpc3-2025; uslci-pet-flake-reclaimer; primus-rpet-gate-2025]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.non-metal-waste-and-scrap-recovery-recycling-services-on-a-fee-or-contract-basis |
| classification_refs | CPC 3.0 按费用或合同提供的非金属废料及废品回收（再生）服务，较窄范围（89420）。参见清单及 unsd-cpc3-2025。 |
| covered_products | 将客户提供的已分选消费后 PET 瓶废料委托机械再生为合格的非食品接触再生 PET 粒料，供明确的工业转化用途。 |
| excluded_products | 收集和外部运输、为进一步再生而进行的转运和预处理、不含转化的贸易、自营粒料生产、仅放行片料、化学再生、食品接触资质认定、添加其他树脂的混配及下游制品制造。 |
| representative_product | 在已声明场址提供的单项再生加工服务，具有规定的已分选 PET 瓶进料和粒料等级，并按批次证明验收与保管。 |
| production_route | 接收、拆包和筛选；破碎、清洗和分离；脱水和干燥；挤出、过滤和造粒；检验和放行。 |
| market_state | 再生加工厂关口首次有记录地合格放行非食品接触再生 PET 粒料，外运前服务已完成。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 按合同将客户提供的已分选 PET 瓶废料经机械加工转化为合格的非食品接触再生 PET 粒料。 |
| How much | 按放行时实测含水状态称量，提供对应 1 kg 合格无包装粒料净量的服务。 |
| How well | 满足合同声明的非食品接触转化用途、粒料等级和验收规格。记录含水率、特性黏度、杂质含量、粒径及任何声明的色泽指标的限值、方法和结果。本 PCR 不规定通用等级限值。 |
| How long or cycle | 从合格来料接收到首次合格放行，包括可归属的调机、工艺清洗和返工。无指定使用寿命。 |
| reference_flow_link | pet_reprocessing_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 按合格再生 PET 粒料计量的 PET 瓶废料委托再生加工服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 服务订单和计费依据; 客户所有权和加工方保管; 场址和期间; 进料与放行批次关联; 来料类型和不适于直接工业转化的证明; 进料 PET 含量与含水率及其方法; 机械加工路线与放行关口; 粒料等级与拟用于的非食品接触转化; 验收限值和方法及放行实测含水率; 首次放行批群与库存变动; 拒收物责任及去向; 适用司法辖区和进出场时废物或物料的法律状态 |

用合格加工物料的千克数表征服务量。实际粒料移交采用同一称量数量，作为独立流保留客户物料的可追溯关系。服务模型不为该交接增加商品销售功能或额外的物料质量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_release | pet_reprocessing_service; accepted_pet_transfer | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 首次合格放行时，用经校准的秤称量粒料，扣除包装和容器皮重。汇总匹配批群中不重复的合格批次实际放行净质量，得到 Q。保存放行含水率读数、时间及方法。街区收集重量、进场压包量、干质量和发票吨位均不能确定 Q。 |
| m_moisture | 含 PET 的固体及残余物 | 质量和含水率 | kg; % | 保留湿净质量，并记录有代表性的含水率测量方法、抽样状态及湿基或干基口径。干质量等于湿净质量乘以（1 − 湿基含水分数），或湿净质量除以（1 + 干基含水分数）。百分数须先化为分数。用独立实测的干固体中 PET 分数计算干 PET 质量。PET 平衡两侧采用一致的含水和组成口径。 |
| m_energy | 生产线公用工程 | 能量 `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh; MJ | 使用实测积分电量。需要换算时，仅应用一次 1 kWh = 3.6 MJ。单独跟踪购入热量并保存计量口径。如需将燃气体积换算为能量，记录参比温度、压力及相匹配的低位热值。 |
| m_water | 补充水与各排口水流 | 体积 `93a60a56-a3c8-22da-a746-0800200c9a66` | m3 | 按实际排口核对实测取水和废水。总体水量平衡需将水体积换算为质量时，记录密度依据。按匹配的排放体积和实测浓度计算污染物负荷，并明确单位换算。 |
| m_cohort | 所有清单行 | 清单行声明的属性 | 清单行单位 | 将各交换分子 A_i 归属至同一场址、路线及匹配放行批群，再分别除以正值 Q，仅除一次。保留分配前的实物、水量及 PET 平衡。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 客户提供的已分选消费后 PET 瓶废料，不适合直接工业转化，并在再生加工厂接收关口记录验收、净质量、杂质、含水率及保管交接。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | CPC 3.0 89420 的较窄范围，限于委托机械再生为已验收的非食品接触再生 PET 粒料。 |
| recursive_input_rule | 厂内片料、回磨料和循环水按内部数量追踪。返工及附加负担保留在原订单或可追溯的放行批群中。新进外部批次和首次放行事件仅计一次。 |
| upstream_dataset_requirement | 将加工方实际使用的资源供应及有凭证的残余物处理链接至适用产品系统。前一产品生命周期、外部提供的分选和进厂运输按声明的回收约定留在关联的废物或物料系统。各项负担只链接一次。 |
| disclosure | 声明场址、期间、路线与关口、费用和保管条款、进料适用性、粒料用途与验收、返工及库存核对、公用工程边界、排口和残余物去向、许可范围及适用辖区的废物或物料状态，并记录日期与凭证。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_transform | pet_reprocessing | 纳入收货检查与暂存、可归属的线内分选、破碎、清洗及密度分离、脱水和干燥、带熔体过滤的挤出加工、造粒及合格检验。纳入可归属至本批群的厂内公用工程使用、污染控制、启动、计划工艺清洗及有记录的返工。 | unsd-cpc3-2025; primus-rpet-gate-2025; uslci-pet-flake-reclaimer |
| b_release | pet_reprocessing_service; accepted_pet_transfer | 生产结束于加工厂关口首次合格放行。将保管交接与客户物料台账关联。排除外运和后续成型。暂缓放行及验收不合格的产出和失败运行，根据实际情况计入库存、返工或有凭证的残余物台账。 | unsd-cpc3-2025; primus-rpet-gate-2025 |
| b_outlets | 清洗废水与残余物 | 纳入边界内废水处理及捕集设备。追踪实际排口，各残余物流分别记录，并链接有凭证的处理或回收。排入污水管网和罐车外运是交给接收方的废物流；直接排向环境的污染负荷按物质和受纳环境记录为基本流。在选定边界内，各移交或排放负荷仅计一次。 | primus-rpet-gate-2025; uslci-pet-flake-reclaimer |
| b_status | 进料、粒料及各排口 | 记录进料、合格粒料及各分流物的法律状态、适用辖区，以及有日期的场址许可和排放或交付路径依据。核实各接收方实际接收和获准接收的物料。技术验收与废物法律状态须分别举证。如有状态或许可条件不明，保留缺口并审查后方可声明路线符合相应规定。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| pet_reprocessing | PET 瓶废料委托再生加工 | required | 同一场址和路线，自来料合格接收至粒料首次合格放行。分别保留进料、清洗干燥、挤出、质量放行及排口台账。 | foreground | pet_reprocessing_service |

### 过程：PET 瓶废料委托再生加工（`pet_reprocessing`）

有证据时记录以下跨界交换。中间片料、循环水、线内返回的回磨料均在过程内部。将其他实际输入、分离的残余物、回收材料及基本流排放按各自明确的身份和单位逐项记录。实际混合物流须记录来源、组成和去向。仅当实物已分离，或实测基本流负荷支持独立交换时，才将各组分分别计入相应交换。

#### 输入

##### 产品流

###### 电网电力（`grid_electricity`）

使用服务于本过程及可归属辅助设施的实际积分电量。将生产线分表及共用线路与供电总表核对。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### 外购工艺蒸汽（`purchased_steam`）

外购蒸汽跨场址边界时记录。采用供应商热量计量，或记录供汽和回收冷凝水并证明焓差口径。厂内产生的蒸汽为内部物流。

- 选定流：外购工艺蒸汽
- 流属性/单位：能量 / MJ
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025

###### 以热水交付的外购工业热量（`purchased_hot_water_heat`）

存在外购热水供热时记录交接点计量的净热量。分别记录该供热、外购蒸汽和厂内燃烧。

- 选定流：以热水交付的外购工业热量
- 流属性/单位：能量 / MJ
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025

###### 管输天然气（`boiler_natural_gas`）

记录实际厂内燃气供应，计入实燃及有记录的可归属未燃损失。按 c_fuel_supply_vs_burn 单列退回、结存及损失去向，并保留气量参比条件。

- 选定流：管输天然气
- 流属性/单位：体积 / m3
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### 柴油（`handling_diesel`）

厂内柴油搬运实际发生时计入实燃及有记录的可归属未燃损失。按 c_fuel_supply_vs_burn 核对该设备的归属量及损失去向，按有凭证的密度与温度换算体积和质量。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### 外供自来水（`supplied_water`）

使用外供自来水作为清洗、设备清洁或冷却的补水时，记录其用量。按来源单独计量其他供水或取水。循环水留在过程内部。

- 选定流：外供自来水
- 流属性/单位：体积 / m3
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### 氢氧化钠溶液（`sodium_hydroxide_solution`）

若使用该清洗剂，记录实际领用，保存产品浓度、净质量及库存变动。溶液质量和有效组分含量是同一交换的两个描述量。

- 选定流：氢氧化钠溶液
- 流属性/单位：质量 / kg
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### 氯化铁（三价）溶液（`iron_chloride_solution`）

厂内废水处理使用该混凝剂时记录。保留供货浓度及经库存调整的净领用量。

- 选定流：氯化铁（三价）溶液
- 流属性/单位：质量 / kg
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025

###### 聚合氯化铝溶液（`polyaluminium_chloride_solution`）

厂内 PET 洗涤废水混凝实际使用经确认的聚合氯化铝溶液，并有单独领用记录时纳入。记录供应等级、浓度及任何单独领用的氯化铁。

- 选定流：聚合氯化铝溶液
- 流属性/单位：质量 / kg
- 数量规则：匹配批组的可归属供货形态净质量除以同批正的首次放行净粒料质量 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_stage_chemical_issue`
- 来源：`primus-rpet-gate-2025`；`faerber-schmid-pet-wash-treatment`

###### 聚丙烯酰胺絮凝剂（`polyacrylamide_flocculant`）

实际领用且单独证实聚丙烯酰胺用于可归属厂内洗涤废水絮凝时纳入。注明实际等级、商品形态和供货配方的有效组分比例。

- 选定流：聚丙烯酰胺絮凝剂
- 流属性/单位：质量 / kg
- 数量规则：匹配批组的可归属供货形态净质量除以同批正的首次放行净粒料质量 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_stage_chemical_issue`
- 来源：`primus-rpet-gate-2025`；`faerber-schmid-pet-wash-treatment`

###### 盐酸溶液（`hydrochloric_acid_solution`）

厂内合格的洗涤废水预处理确实单独领用已识别盐酸溶液时纳入。保留实际供货浓度与投加工序。

- 选定流：盐酸溶液
- 流属性/单位：质量 / kg
- 数量规则：匹配批组的可归属供货形态净质量除以同批正的首次放行净粒料质量 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_stage_chemical_issue`
- 来源：`primus-rpet-gate-2025`；`faerber-schmid-pet-wash-treatment`

##### 废物流

###### 已分选消费后 PET 瓶废料（`pet_bottle_feed`）

按客户所有、加工方保管的口径记录实际接收的进料净质量，分别记录抽样获得的 PET 分数和进料含水率。隔离暂收和拒收的来料不计入已接收进料。

- 选定流：已分选消费后 PET 瓶废料
- 流属性/单位：质量 / kg
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; primus-rpet-gate-2025

#### 输出

##### 产品流

###### 按合格再生 PET 粒料计量的 PET 瓶废料委托再生加工服务（`pet_reprocessing_service`）

以与费用订单关联的粒料首次合格验收量计量唯一服务参考流。

- 选定流：按合格再生 PET 粒料计量的 PET 瓶废料委托再生加工服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; primus-rpet-gate-2025

###### 合格非食品接触再生 PET 粒料（`accepted_pet_transfer`）

按关口实际放行净质量记录同一合格量 Q 的实物保管移交。作为客户物料保存，关联模型时将其与同一份服务清单关联。

- 选定流：合格非食品接触再生 PET 粒料
- 流属性/单位：质量 / kg
- 数量规则：同一首次放行对应的粒料净实物 1 千克
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; primus-rpet-gate-2025

###### 回收的高密度聚乙烯瓶盖分离料（`recovered_hdpe_caps`）

仅在有证据支持接收去向及产品状态、且已经单独识别和计量时记录高密度聚乙烯瓶盖料。核实聚合物身份，避免重复计入废物分离料中的该部分。

- 选定流：回收的高密度聚乙烯瓶盖分离料
- 流属性/单位：质量 / kg
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025; franklin-recycled-resin-2011

##### 废物流

###### 退回客户的未加工已分选 PET 瓶废料（`unused_pet_return`）

记录已接收后未经加工而退回的进料，与来料拒收和送处理废物分开。

- 选定流：退回客户的未加工已分选 PET 瓶废料
- 流属性/单位：质量 / kg
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; primus-rpet-gate-2025

###### 弃置的高密度聚乙烯瓶盖分离料（`discarded_hdpe_caps`）

根据实际交付条件，记录仍以废物身份移交的实测高密度聚乙烯瓶盖分离料。同一数量不得同时计作回收瓶盖产品。

- 选定流：弃置的高密度聚乙烯瓶盖分离料
- 流属性/单位：质量 / kg
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025; franklin-recycled-resin-2011

###### PET 清洗浮选残余物（`wash_float_reject`）

瓶盖和标签材料仍为单股实际混合浮选残余物时记录，并保留组成凭证。排除已实体分离并独立入账的瓶盖料或其他材料。

- 选定流：PET 清洗浮选残余物
- 流属性/单位：质量 / kg
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025; franklin-recycled-resin-2011

###### 瓶料破碎捕集的 PET 细屑（`captured_pet_fines`）

PET 细屑作为单股固体捕集后弃置时单独记录。留在清洗污泥中的固体计入污泥记录。

- 选定流：瓶料破碎捕集的 PET 细屑
- 流属性/单位：质量 / kg
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### PET 清洗废水处理污泥（`wash_sludge`）

称量交付时单独收集的污泥。记录干固体、相关时的实测 PET 含量、接收方和处理去向。排除已记在其他独立物流中的固体。

- 选定流：PET 清洗废水处理污泥
- 流属性/单位：质量 / kg
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### 废弃 PET 熔体过滤残渣（`extrusion_filter_cake`）

将熔体过滤器取出的残渣与废弃过滤器部件及粒料废品分开，记录净质量、PET 含量及处置路径。

- 选定流：废弃 PET 熔体过滤残渣
- 流属性/单位：质量 / kg
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025

###### 弃置的不合格 PET 粒料（`discarded_pet_pellets`）

将离开本过程作废物处理的最终不合格粒料计入。暂扣或返回返工的粒料留在批次台账中，直至去向明确。

- 选定流：弃置的不合格 PET 粒料
- 流属性/单位：质量 / kg
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025

###### 送污水管网处理的 PET 清洗废水（`sewer_washwater`）

使用排至有凭证的污水管网接收方的可归属体积。罐车转运的废水按对应接收方及所需浓度记录单独入账。入管网不代表直接排入地表水。

- 选定流：送污水管网处理的 PET 清洗废水
- 流属性/单位：体积 / m3
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### 罐车外运处理的 PET 清洗废水（`tanker_washwater`）

采用该路线时，记录指定处理场址实际接收的实测数量。与储罐移动核对，将污水管网移交量与此数量分开。

- 选定流：罐车外运处理的 PET 清洗废水
- 流属性/单位：体积 / m3
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025; uslci-pet-flake-reclaimer

##### 基本流

###### 排入淡水的磷酸盐（`phosphate_to_freshwater`）

厂内废水实际直接排入淡水，且磷酸盐实测浓度及匹配的排口体积支持负荷时记录。单独记录许可与合规状态。保存分析报告口径。仅在结果明确为磷酸盐以 P 计时按对应化学计量基准换算。

- 选定流：排入淡水的磷酸盐
- 流属性/单位：质量 / kg
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025; uslci-pet-flake-reclaimer

###### 排入淡水的总悬浮固体（`tss_to_freshwater`）

实际排口直接排入淡水且有总悬浮固体实测时纳入。保留固体测定口径；捕集固体和移交外部处理的流股另记。

- 选定流：排入淡水的总悬浮固体
- 流属性/单位：质量 / kg
- 数量规则：以兼容报告基准计算实际直接排放的负荷，再除以同批正的首次放行净粒料质量 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_direct_freshwater_indicators`
- 来源：`franklin-recycled-resin-2011`

###### 排入淡水的生化需氧量（`bod_to_freshwater`）

在确认直接排入淡水的排口按 kg O2 记录生化需氧量实测负荷，保留培养时长及分析方法，并仅绑定相应口径的原生指标。

- 选定流：排入淡水的生化需氧量
- 流属性/单位：质量 / kg
- 数量规则：以兼容报告基准计算实际直接排放的负荷，再除以同批正的首次放行净粒料质量 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_direct_freshwater_indicators`
- 来源：`franklin-recycled-resin-2011`

###### 排入淡水的化学需氧量（`cod_to_freshwater`）

在确认直接排入淡水的排口按 kg O2 记录化学需氧量实测负荷，保留分析方法，并与实测生化需氧量分别使用。

- 选定流：排入淡水的化学需氧量
- 流属性/单位：质量 / kg
- 数量规则：以兼容报告基准计算实际直接排放的负荷，再除以同批正的首次放行净粒料质量 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_direct_freshwater_indicators`
- 来源：`franklin-recycled-resin-2011`

###### 厂内燃气锅炉排入室外空气的甲烷（`boiler_methane_to_air`）

锅炉实际燃气且具有该锅炉甲烷实测值，或有符合其工况的适用因子时纳入。经证实的未燃气体损失另记去向。

- 选定流：排入室外空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：匹配批组中可归属的实测或有证据的物种释放负荷除以同批正的首次放行净粒料质量 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_stationary_and_mobile_fuels`
- 来源：`epa-ap42-natural-gas-combustion`

###### 厂内燃气锅炉排入室外空气的一氧化二氮（`boiler_nitrous_oxide_to_air`）

实际燃气且有代表性的一氧化二氮实测值，或有匹配锅炉类型、运行负荷和控制的因子时纳入。与以 NO2 计的氮氧化物分开。

- 选定流：排入室外空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：匹配批组中可归属的实测或有证据的物种释放负荷除以同批正的首次放行净粒料质量 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_stationary_and_mobile_fuels`
- 来源：`epa-ap42-natural-gas-combustion`

###### 厂内柴油搬运设备排入室外空气的甲烷（`handling_methane_to_air`）

可归属边界内柴油搬运实际排气到室外，且具有代表性物种实测或适用非道路设备基准时纳入。与进出厂运输分开。

- 选定流：排入室外空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：匹配批组中可归属的实测或有证据的物种释放负荷除以同批正的首次放行净粒料质量 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_stationary_and_mobile_fuels`
- 来源：`ipcc-2006-off-road-combustion`

###### 厂内柴油搬运设备排入室外空气的一氧化二氮（`handling_nitrous_oxide_to_air`）

实际排气到室外，且证据与设备发动机、燃料、运行负荷及后处理匹配时纳入。保留一氧化二氮质量基准。

- 选定流：排入室外空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：匹配批组中可归属的实测或有证据的物种释放负荷除以同批正的首次放行净粒料质量 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_stationary_and_mobile_fuels`
- 来源：`ipcc-2006-off-road-combustion`

###### 破碎工序排入室外空气的可过滤颗粒物（`filterable_grinding_pm_to_air`）

实际破碎排放在所装控制设施之后进入室外且有代表性质量实测值和粒径或过滤粒级时纳入。仅当独立确认组成时才采用 PET 专属标识。

- 选定流：排入室外空气的可过滤颗粒物
- 流属性/单位：质量 / kg
- 数量规则：匹配批组中可归属的实测或有证据的物种释放负荷除以同批正的首次放行净粒料质量 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_grinding_air_release`
- 来源：`pet-shredding-airborne-particles-2024`；`franklin-recycled-resin-2011`

###### 排入室外空气的化石二氧化碳（`co2_fossil_to_air`）

按 c_combustion_species 用实测排放负荷或适用因子核算厂内实际燃烧中可归属的化石二氧化碳，分别识别固定和移动源及燃料碳来源。上游燃料供应不重复计入现场燃烧。

- 选定流：排入室外空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：匹配批群的可归属台账总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：primus-rpet-gate-2025; uslci-pet-flake-reclaimer

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_assign | pet_reprocessing | 在可行情况下按实测工段拆分，将资源归属至订单或可追溯批次。将边界内清洗、挤出、启动、清洁、暂扣、运行失败及返工负担归入其原批群。按库存台账将负担随期初和期末在制品结转。 | primus-rpet-gate-2025; franklin-recycled-resin-2011 |
| a_shared | 共用公用工程及排口处理 | 只分配无法拆分的部分。使用有凭证的因果指标，例如各清洗线路的计量水量，或共用干燥设备相关运行状态下的实测积分电量。纳入所有使用方，与同期总表核对分配结果并披露覆盖率及敏感性。 |  |
| a_custody | pet_reprocessing_service; accepted_pet_transfer | 服务负担只核算一次。进料和合格粒料作为客户物料的保管变动保存，粒料质量在实物平衡中只计一次。关联的所有人模型须声明上游废物及物料责任和回收约定。不自动记入避免原生材料生产、废物处理或下游转化的抵扣。 | unsd-cpc3-2025; franklin-recycled-resin-2011 |
| a_recovery | 回收材料和废物 | 按实际记录各去向、所有权、验收、法律状态和负担责任。服务保留可归属废物的处理负担。有独立功能的真实回收材料若承担共用负担，先拆分，随后按研究方法记录实物因果关系或有论证的其他依据，并测试敏感性。保留未分配的平衡及单独链接的处理负担。 | primus-rpet-gate-2025; franklin-recycled-resin-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

以下为采集和核对证据的现场台账。具体交换仅在核实兼容的原生流身份后方可正式关联采集协议。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | pet_reprocessing | 进料、保管和库存 | 订单、接收、批次移动和库存台账 | 费用和所有权条款、批次、压包类型、来源、上游预处理、不适于直接转化的证据、状态、净质量及皮重、含水率、组成、接收和拒收、期初和期末库存及在制品与其结转负担 | 将有凭证的保管交接及接收筛选与经校准的净重称量关联。按有代表性的进料分层抽样测定含水率和干 PET 分数，保存方法、时间和抽样框。 | kg; % | 每次接收及库存移动，期末核对 | 匹配批群，包括可追溯的期初结转 | 已声明的场址收货和暂存 | 按批次和状态汇总实际接收进料一次，分开记录退回、拒收和库存变动 | 合同、收货和保管记录、秤的校准、检验结果及已核对的库存台账 |
| cp_release | pet_reprocessing | 验收与实物移交 | 质量、生产及放行台账 | 进料批次及工单关联、粒料批次、等级、最终用途、检验方法和限值及结果、含水率、净量及皮重、暂扣、返工、放行事件及接收方 | 按声明条件对每个放行批次称量和抽样，将唯一首次合格处置与保管交接关联，排除发货重复。将此前加工与同一订单关联。 | kg; %; 规格单位 | 各批次和各处置事件 | 全部放行批群及关联在制品 | 粒料生产线至首次放行关口 | 汇总不重复合格批次的实际放行净质量得到 Q，并分开保留暂扣、返工和残余物产出 | 经校准的秤、放行凭证、原始检验、批次谱系及保管交接凭证 |
| cp_utilities | pet_reprocessing | 公用工程和消耗品 | 计量、供应及运行台账 | 设备和工段、运行和时段标识、电量读数、实际热量和蒸汽供应、燃气条件、按具体燃料和化学品记录库存领退、浓度、共用设备和工况、待机和启动 | 使用同期表计及发票，称量净领用并记录共用设施各使用方的工况。保存原单位和测量口径。 | kWh; MJ; m3; kg; h; % | 每次运行、计量时段或领用 | 匹配的加工和返工时段，包括结转负担 | 服务于本路线的接收、清洗、干燥、挤出、辅助及处理设备 | 按交换汇总直接可归属量和有证据的共用份额，与供应和库存变动核对 | 校准、计量边界图、需求日志、供应和物料记录、量化的覆盖缺口 |
| cp_water | pet_reprocessing | 水输入、处理及排口 | 水和废水监测台账 | 来源、取水和循环、进水组成、库存、夹带水、干燥损失、排口标识及去向、直接或间接排放路线、体积、浓度及报告口径 | 读取经校准的进水和排口计量值，核对储罐，使用同期代表性样本并记录分析方法和检出限。记录干燥和夹带水的观察值或估算依据。 | m3; kg; mg/L | 各相关补水或排放及匹配抽样时段 | 同一运行范围以及匹配的废水停留或库存时间窗 | 由进水口经末端厂内处理至各实际接收排口 | 按实际路线汇总新水投入及各排口量，在平衡中保留内部循环和库存净水量及夹带水 | 供水、许可、污水管网或罐车记录、排口图、计量校准、采样时间和化验结果 |
| cp_residues | pet_reprocessing | 分离固体产出与空气排放 | 残余物、回收与排放台账 | 批次、成因、组成与含水率、净质量与皮重、法律状态、库存、接收方及去向；排放源、物质、受纳环境和实测或估算负荷 | 按物流称量交接和库存并向接收方确认去向，识别单独销售材料。将排放监测或燃料核算与实际排放源和运行期关联。 | kg; %; 适用方法单位 | 各交接或库存事件，及有代表性的监测或量化运行时段 | 匹配批群、库存及实际排放时段 | 废物管理、处理、捕集和直接排放点 | 核对各去向和净量，将捕集保留量与向环境排放量分开 | 称重单、接收方单据、表征、许可及监测或排放因子证据 |
| cp_stage_chemical_issue | pet_reprocessing | 分工序材料识别和净领用 | 供货规格、配料和库存记录 | 配方及批号、供货形态和有效含量、工序标识与投加记录、期初及期末库存、接收和退回、其他用途及归属损失 | 核对单独领用和实际厂内投加。分辨药剂、配方组分、稀释水与场外服务。 | 供货形态 kg，原始浓度或纯度基准 | 每次领用、投加、退回及库存变化 | 与首次合格放行匹配的生产、废水处理及库存结转 | 实际清洗、预处理及厂内废水处理作业 | 每 1 kg 参考流 | 产品规格或成分记录、称量记录、投加和退回凭证 |
| cp_stationary_and_mobile_fuels | pet_reprocessing | 厂内固定燃气和移动柴油供应、实燃及排放 | 采购及计量记录、燃烧器或设备运行记录、排放监测或因子文件 | 燃料等级及碳来源、储量及进出、气体温压、液体温度及密度或热值基准、设备与批组标识、锅炉点火、非道路发动机及后处理、运行工况与排放覆盖、未燃去向、实测或因子 | 按设备和时段把计量与运行、损失和退回相核对。分别匹配固定和非道路移动源的测量或适用因子。 | 有基准的标准 m³、kg、MJ 或因子要求的实测活动量，排放量 kg | 每个可归属运行及监测时段 | 含返工和结转的匹配生产期 | 场内实际设备及排口或排气点 | 每 1 kg 参考流 | 设备和计量记录、实燃及损失依据、代表性物种监测或可追溯因子 |
| cp_direct_freshwater_indicators | pet_reprocessing | 直接淡水排放的实测指标 | 排口记录、实验室分析、流量计及流股去向记录 | 最终排口、受纳水体、实际路径、时间匹配的出水量及样本、温度或分析条件、检出限、TSS 测定法、BOD 培养时长、COD 方法及氧当量报告基准 | 将代表性样本与实际最终排放时段及经校准流量配对，核对排入下水道、槽车外运及捕集残余物的独立去向。 | 样本浓度 mg/L、排放体积 m³、TSS kg 及需氧量 kg O2 | 每个代表性排口监测和流量时段 | 与放行批组相匹配的有代表性排放周期 | 现场处理之后直接排入淡水的最终排放点 | 每 1 kg 参考流 | 受纳水体与实际去向、采样和校准、分析方法和覆盖证据 |
| cp_grinding_air_release | pet_reprocessing | 破碎实际对外颗粒物排放 | 设备、捕集与监测记录 | 破碎工序与排口、运行及控制状态、采样粒级、代表性证据、适用干湿及参比状态、匹配流量或体积、颗粒物浓度或实测质量、捕集量和其他来源覆盖 | 将实际对外源监测与破碎活动及控制状态对应，核对共同排口和已捕集去向。 | 有基准的浓度和排气量，或排放 kg | 每个有代表性的排放时段和粒级 | 匹配放行批组及其运行时段 | 实际破碎设备与对外排放点或已验证的无组织源 | 每 1 kg 参考流 | 代表性排放证据、质量和粒级口径、捕集与排放区分 |

### 计算规则

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_acceptance | pet_reprocessing_service; accepted_pet_transfer | Q 为放行时实测含水状态下，各不重复的首次合格粒料净质量之和。按批次匹配合格收货、检验、交接和在制品负担。订单或批群无正值 Q 时，在对应台账中保留可归属的投入和损失并单独披露；只有具备因果凭证才可归属至有关联且 Q 为正值的批群。Q 为零时不单独报告每千克结果。 | cp_intake; cp_release; cp_residues | Q，单位 kg，并关联放行标识 | primus-rpet-gate-2025 |
| c_pet_balance | PET 实物 | 各含 PET 物流的干 PET 质量等于净质量乘以干固体分数，再乘以干固体中 PET 分数。将期初 PET 库存加新接收进料，与期末 PET 库存、合格粒料、未用退回、各股废物及回收物和量化损失核对。在制品和内部返工保持可追溯，进出量不得重复计入。以合格干 PET 除以期初库存加进料再减期末库存及未加工退回中的干 PET，计算干 PET 回收率，前提是已净加工的分母为正值。披露并依照场址测量不确定性调查差额。 | cp_intake; cp_release; cp_residues; cp_water | 干 PET 质量（kg）、干 PET 回收率及平衡差额 | primus-rpet-gate-2025; franklin-recycled-resin-2011 |
| c_water_balance | 水投入与产出 | 对齐期初和期末水量库存。考虑库存变化，将外部水源和进料及其他投入的附带水，与厂内各外排水、随粒料和固体离开边界的夹带水、蒸发和有证据的其他损失核对。循环水留在内部。对于直接排放的物质或综合指标，浓度 C 的单位为 mg/L，匹配体积 V 的单位为 m3，按各自报告基准的每时段负荷（kg）为 C × V / 1000，再按时段求和。保留报告口径，说明低于检出限的结果。不能仅凭平衡差额认定蒸发或污染物直接排放。 | cp_intake; cp_release; cp_water; cp_residues | 水量平衡、各排口体积和满足条件的实测负荷 | primus-rpet-gate-2025; uslci-pet-flake-reclaimer |
| c_attribute | 公用工程及可归属废物 | 在匹配时段汇总直接实测量和有证据可归属的共用量份额。以本批群实测的分配指标除以该时段所有使用方指标总量，求得各共用份额。分配指标为零的时段按有证据的因果关系归属，或披露未解决的共用用量。将全部使用方的用量与总供应量核对，单独披露调整及敏感性。 | cp_intake; cp_release; cp_utilities; cp_water; cp_residues | 各原交换单位的 A_i 及归属记录 |  |
| c_normalize | 所有清单行 | 核对后，各可归属交换分子 A_i 除以正值 Q，仅除一次。保留 A_i、Q、原单位、覆盖范围和不确定性。合格 PET 实物移交数值为每参考流 1 kg，作为关联同一首次验收的客户物料，不重复计入服务负担。 | cp_intake; cp_release; cp_utilities; cp_water; cp_residues | 每 1 kg 参考流的清单 |  |
| c_stage_chemical_issue | 单独供应的洗涤及处理药剂 | 按具体批次在同一供货形态基准上核对期初库存、接收、实际投加、可归属且有凭据的损失、其他用途、退回及期末库存。只将可归属的实际投加和损失计入供应量；追踪损失的实际去向。保留有效组分比例或经核实的换算，仅绑定一项质量基准。区分共用设施或场外处理剂和重复的预配混合物。按 c_attribute 归属并按 c_normalize 归一化。 | cp_stage_chemical_issue; cp_release | 归属的单列药剂供货形态 kg | primus-rpet-gate-2025; faerber-schmid-pet-wash-treatment |
| c_fuel_supply_vs_burn | boiler_natural_gas; handling_diesel | 按燃料和设备将期初库存及供应，与实燃、其他用途、可归属且有凭据的未燃损失、退回和期末库存同基准核对。只有确认点火或发动机实际运行且核对计量下游的吹扫、旁路、退回或其他非燃去向后，才把设备计量作为实燃量。归属供应计入实燃和记录的可归属损失并追踪后者去向。 | cp_stationary_and_mobile_fuels; cp_utilities | 供货基准的归属燃料量以及分设备及工况的实际燃烧量 | epa-ap42-natural-gas-combustion; ipcc-2006-off-road-combustion |
| c_combustion_species | 厂内固定式和移动式燃烧释放 | 按物种、设备及工况优先采用有代表性的对外实测负荷。未覆盖时段仅以实际可归属燃烧量或与因子相容的实测发动机活动量，乘以符合燃料、设备、负荷与控制状态的因子。核对标准气体体积、高位或低位热值，或发动机功输出的单位。有共同排口或购入热力、蒸汽或运输数据时核查覆盖，按物种及期间只计一次。现场实燃单列时采用仅供应的背景。留存不确定性，按 c_normalize 归一化。 | cp_stationary_and_mobile_fuels; cp_residues; c_fuel_supply_vs_burn | 分燃料、装置、工况及物种的排放 kg | epa-ap42-natural-gas-combustion; ipcc-2006-off-road-combustion |
| c_direct_water_indicators | 直接淡水排放的悬浮固体和需氧量 | 仅对实证直接排入淡水的最终排口，按 c_water_balance 用实测浓度乘同基准匹配的排放体积并换算。TSS 单列 kg，生化与化学需氧量按各自测定法分别记 kg O2。不得加总两种需氧指标或归为化合物，不为下水道或槽车移交重复建直接排放。单列低于检出限和覆盖缺口，按 c_normalize 归一化。 | cp_direct_freshwater_indicators; cp_water; c_water_balance | 实测 TSS kg 及分别报告的 BOD 和 COD kg O2 | franklin-recycled-resin-2011 |
| c_grinding_air_release | filterable_grinding_pm_to_air | 按粒级采用实测净对外释放质量，或用参比状态一致的代表性质量浓度乘同期间对外排气量并换算为 kg。仅纳入实际未捕集且排至环境的质量。扣除已在同一总量中计入的其他重叠记录，不把捕集废物、室内浓度、粒子数或研究数据作对外质量。按 c_normalize 归一化。 | cp_grinding_air_release; cp_residues | 不重叠的破碎颗粒物对外排放 kg | pet-shredding-airborne-particles-2024; franklin-recycled-resin-2011 |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_match | 所有清单行 | 匹配场址、实际运行、路线、期间、所有人订单或有凭证的兼容批群及首次放行规格。核对库存和结转负担，涵盖与批群相关的调机、待机和返工。 | 已签署订单、批次谱系、库存核对、拆分后的运行日历及匹配计量记录 |
| dq_uncertainty | 质量、水量及排放 | 披露含水率、PET 分数和杂质的抽样及分析不确定性，秤和计量表及排口覆盖率，估算方法、平衡差额、分配敏感性和缺报时段。零值须有证据支持实际没有发生。低于检出限及无读数的情形须分别明确处理。 | 校准记录、抽样方案、实验室报告口径、检出限及量化数据覆盖率 |
| dq_evidence | 场址参数和下游利用 | 使用实际进料、放行、公用工程、得率、残余物和排口数据，或记录缺口。PRIMUS 报告基于欧洲产品样本。摇篮到工厂大门版本纳入收集和分选 [primus-rpet-cradle-2025]，工厂大门到大门版本仍是平均粒料产品数据，并采用其自身的实物分配 [primus-rpet-gate-2025]。USLCI 再生加工记录使用与收集关联的输入并以片料结束，委托方报告将粒料转化单独处理。上述证据均不能确定本委托场址的定量范围、默认量、得率、等级或排放因子。 | 场址证据；拟使用外部实测量前，核查边界和代表性 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_scope | 数据集 | 核实费用、所有权和保管条款、进料不适合直接转化、实际机械转化和非食品接触粒料放行。拒绝用于仅收集、仅前处理分选压包、贸易、自营商品生产或将粒料转化为制品。 | unsd-cpc3-2025; primus-rpet-gate-2025 |
| v_reference | pet_reprocessing_service; accepted_pet_transfer | 要求唯一 1 kg 服务参考量，以及基于不重复的首次合格批次实际放行净质量且具有放行实测含水率的正值 Q。检查接收与放行关联、检验、等级、拟定用途和标识。核实实物移交关联同一数量，首次放行、实物质量及服务负担均不重复计入。 | primus-rpet-gate-2025 |
| v_balance | 质量、水量、公用工程与残余物 | 核实干 PET 回收率分母、进料至放行的批次连续性、返工、期初和期末库存以及分配份额的现场证据。适用时核对食品接触用途物料隔离情况，核对各固体产出、清洗废水去向及实测直接排放负荷。调查超出合理测量不确定性的平衡差额。检查供应方与处理链接，以及有效组分、含水率、能量和水量换算。 | primus-rpet-gate-2025; uslci-pet-flake-reclaimer; franklin-recycled-resin-2011 |
| v_fate | 残余物与直接排放 | 按实际场址条件和当时适用的法律状态核实每个接收方与去向。核对并分别记录进入污水管网的移交和直接排放负荷。缺乏去向或计量证据、覆盖遗漏或状态不明均须复核。 |  |
| v_native | 清单和参考流 | 原生服务流与粒料实物流须分别核实，并确认服务流支持声明的质量口径。逐项核实关联交换的 UUID、流属性、单位和流类型。原生应用前披露身份、归属和数量缺口。结构或单位检查不能替代现场校验或科学审查。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 将经独立确认适用的工厂大门到大门服务贡献链接至所有人的再生 PET 供应模型，进料来源及后续转化的负担分别核算一次。 |
| allowed_use | 相同的保管及合同范围、适用的瓶废料进料、可比机械路线、质量等级、用途、场址或有证据的地域，以及有记录的放行和排口边界。 |
| excluded_use | 独立粒料商品生产、仅加工为片料、获批准的食品接触树脂、环境效益或替代声明，以及未经阶段建模的收集至转化全链条研究。 |
| required_metadata | 全部参考限定信息、批次关联、实测验收口径、已建模的排口及接收方、上游链接及适用许可或状态证明。 |
| required_quality_disclosure | 数据覆盖、含水率和干 PET 的不确定性、库存及在制品核对、共用公用工程分配指标、处置、数据替代、未决身份或状态以及未经核实的检查。 |
| update_trigger | 进料状态、所有权或场址，水或能源供应，残余物去向或法律状态、技术路线、验收规格或预期转化、参考测量或证据代表性变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)，第 488–489、515 页，以及 [CPC 3.0 子类 89420](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/89420) | 按费用或合同将非金属废料工业转化为可用二次原料，塑料造粒示例，以及与贸易和 94313 为运输而准备可回收物的区别。 |
| primus-rpet-gate-2025 | literature | [Hoffmann、Bringmann 和 Ciroth，PRIMUS《再生 PET 粒料生态画像》，EU27+3，工厂大门到大门，消费后来源，2025 年 5 月](https://nexus.openlca.org/ws/files/38601)，第 1–3 节及图 1 | 行业初级调查支持机械加工路线和粒料关口，以及实测清洗、能源和不同排口的背景。采用汇总的欧洲产品数据，使用其自身的实物分配。 |
| primus-rpet-cradle-2025 | literature | [Hoffmann、Bringmann 和 Ciroth，PRIMUS《再生 PET 粒料生态画像》，EU27+3，摇篮到工厂大门，消费后来源，2025 年 5 月](https://nexus.openlca.org/ws/files/38600)，第 1–3 节及图 1 | 比较纳入收集和分选的较宽粒料产品边界。 |
| uslci-pet-flake-reclaimer | dataset | [USLCI，消费后再生 PET 片料，版本 00.01.000](https://lcacommons.gov/lca-collaboration/National_Renewable_Energy_Laboratory/USLCI_Database_Public/dataset/PROCESS/f7b7280d-f372-3a4b-86cf-caa588ca67ea?commitId=7d7143983462ce7c48bf8d64bccbe5cafda11c45)，过程范围及说明 | 与收集关联的各物流、再生加工、清洗与夹带水、废物和运输边界。参考产品为片料，造粒属独立过程。 |
| faerber-schmid-pet-wash-treatment | literature | [Faerber & Schmid，PET 瓶回收工艺废水处理案例](https://www.faerber-schmid.ch/en/unternehmen/news/wastewater-treatment-from-pet-bottles-recycling-processes/) | 常规工序的聚合氯化铝或氯化铁及高分子絮凝剂，以及预处理可采用或取消的盐酸。品种与工序以实际现场为准。 |
| epa-ap42-natural-gas-combustion | official_guidance | [美国环保署 AP-42，天然气燃烧第 1.4 节](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf)，第 1.4.3 节及表 1.4-2 | 固定式燃气设备的燃烧物种和因素。采用因子前核实设备、燃料及工况。 |
| ipcc-2006-off-road-combustion | official_guidance | [IPCC 2006 指南，第 2 卷第 3 章](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf#page=36)，第 3.3.1 节及表 3.3.1 | 非道路工业柴油和实燃活动及匹配的排放因子。 |
| pet-shredding-airborne-particles-2024 | literature | [PET 等塑料机械破碎产生的空气颗粒研究，2024](https://stacks.cdc.gov/view/cdc/208573/cdc_208573_DS1.pdf)，破碎机开口采样及废 PET 结果 | 实验支持识别破碎颗粒物机制，不提供厂外排放质量或逸散比例。 |
| franklin-recycled-resin-2011 | literature | [Franklin Associates，《消费后容器和包装制备 100% 消费后再生 HDPE 和 PET 树脂的生命周期清单》，2011 年 1 月 19 日修订版](https://petresin.org/wp-content/uploads/2023/03/Franklin-LCI-Recycled-HDPE-and-PET-Resin-2010-rev-2011.pdf)，第 2 章再生工厂操作和第 3 章回收模型比较 | 初级调查区分收集、分选、加工为片料及粒料转化，支持区分回收物流去向责任和不同回收建模约定。该报告也是 USLCI 再生加工记录的依据。 |
