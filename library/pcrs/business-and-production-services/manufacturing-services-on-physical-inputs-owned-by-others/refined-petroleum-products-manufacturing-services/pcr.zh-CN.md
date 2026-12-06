---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.refined-petroleum-products-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客户所有炼油渣油的减压蒸馏与延迟焦化一体化委托加工服务

## 1. 范围与适用性

本 PCR 适用于单一既有减压蒸馏与延迟焦化一体化厂界内的收费工业加工服务。客户提供来源于重质高硫原油、采用单一声明等级的常压蒸馏渣油。加工方接收保管，客户继续持有来料和所得产品的所有权。合格服务批组须关联实际加工进料计量、加工费，以及客户在各自首次约定保管交接点对逐项识别并实测的烃类物流和燃料级石油焦的验收。产出可在验收后进入同一场址的其他单元。功能单位描述转换加工服务，并以进料质量量化服务规模。[unsd-cpc3-notes-2025; sweeny-signed-toll-2017; jrc-ref-bref-2015]

2017 年 10 月美国证券交易委员会披露文件记载了 Merey Sweeny 既有收费加工服务，已签署协议区分了保管和所有权。2019 年度 Form 10-K 披露该设施的历史加工收入。康菲石油 2002 年度 Form 10-K 另有早期焦化运行及关联方加工费的记录。这些资料支持一体化服务的存在与商业边界。所建模批组的实际进料等级、计量、验收和可归属交换，须以场址记录独立证明。[sweeny-filing-2017; sweeny-signed-toll-2017; psxp-10k-2019; conocophillips-10k-2002]

所选范围窄于 CPC 3.0 子类 88412。排除加工方自有石油商品的生产及销售、88411 项下煤焦炉产品制造服务、独立减压蒸馏或焦化服务、作为独立来料的外来污油或油浆、流化焦化、石油焦煅烧、上游原油开采和常压蒸馏、独立仓储和运输，以及后续加氢处理、调合或燃烧。本方法用于回顾性环境清单和实物保管核算。[unsd-cpc3-notes-2025; jrc-ref-bref-2015]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.refined-petroleum-products-manufacturing-services |
| classification_refs | CPC 3.0 88412 子类，范围较窄 |
| covered_products | 对客户所有、来源于重质高硫原油的单一等级常压渣油收费实施一体化减压蒸馏与延迟焦化。 |
| excluded_products | 自营石油商品、煤焦炉加工服务、其他独立边界的炼油服务及后续物流或使用。 |
| representative_product | 已完成的委托加工服务，按完成保管交接验收的匹配批组中实际加工的净进料质量计量。 |
| production_route | 接收保管、减压蒸馏与延迟焦化一体化加工、可归属的环境控制和客户首次验收。 |
| market_state | 加工方就转换服务开具账单。实物联产品归客户所有，计入客户保管台账。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 按合同完成对客户所有的单一声明等级常压炼油渣油的一体化加工，并由客户验收实物产出交接。 |
| How much | 以已核算闭合且验收的匹配批组中按实际仪表计量基准完成加工的净渣油 1 千克计量服务。 |
| How well | 用可追溯的化验和保管记录确认合同约定的进料等级，以及逐项烃类物流和石油焦的验收规格。 |
| How long or cycle | 一个匹配报告批组，从进料接收保管至批组产出的首次验收交接，必要时跨报告期间核对。 |
| reference_flow_link | integrated_toll_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 炼油渣油一体化委托加工服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 场址和一体化边界; 匹配批组和报告期间; 委托订单和结算; 持续的客户所有权与保管点; 声明的重质高硫原油来源常压渣油等级; 实测净加工进料质量及实际仪表计量基准; 进料水分、密度及硫含量计量基准; 逐项烃类物流及燃料级石油焦规格与首次验收保管交接; 期初和期末库存与返工; 公用工程及处理边界; 排放和残余物去向; 任何下游负荷分配的范围 |

在数据集元数据或等效可关联记录中声明各项限定信息。保留各流的实际质量及水分基准。声明的服务数量在实物物料平衡中不另计商品质量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| processed_feed_mass | integrated_toll_service, customer_atmospheric_residue | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 在进料进入一体化边界内的转换工序处累加经校准的净进料计量。核对接收、加工前存货变动和未加工退料，排除内部回流和重复计量事件。仅计入与已验收批组匹配的进料。按实际仪表计量基准保留实际水分，服务分母不作干基修正。 |
| product_mass_basis | 实物产出、库存和交接记录 | 质量 | kg | 使用经校准的保管交接净量及可追溯皮重，或采用条件一致的配对密度与体积。适用时保留产品水分、温度和密度基准。分别保留交接实测质量和推算干质量，用匹配的实测水分质量分数换算。 |
| energy_water_basis | 场址及共用公用工程 | 能量、质量或体积 | kWh、MJ、kg 或 m3 | 分别记录交付电量、燃料低位热值、净蒸汽热能及水量。汇报需换算时按 3.6 MJ/kWh 将电量转换为 MJ。边界包含冷凝水返还时，用实测供汽与回水状态及质量计算净热量。 |
| pollutant_mass_basis | 排放及水处理表征 | 污染物质量 | kg | 按相同时段和声明的干湿基及参考条件对一致的流量与浓度进行积分。明确物种、受纳环境介质、采样覆盖及检出状态。分别保留实测、推算和替代数据时段。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在一体化减压蒸馏及延迟焦化服务边界接收的、已识别且属于客户的单一声明等级常压渣油。 |
| starting_condition_role | 实物台账中经计量的客户所有物料输入，其上游生产负荷另行纳入关联商品研究。 |
| product_classification_scope | 范围窄于 CPC 3.0 88412，与煤焦炉加工服务及炼油商品相区分。CPC 333 和 335 组涵盖相关石油油品及石油焦等商品。 |
| recursive_input_rule | 在一体化边界内追踪期初期末库存、厂界内减压渣油、回流、返工及回收能量。在构建下游商品模型时仅连接一次客户进料的上游生产，并识别公用工程或处理供应方已计入的交换。 |
| upstream_dataset_requirement | 将交付电力、蒸汽、燃料、水和应归属处理连接代表性供应数据。客户进料生产和前序运输与服务分开并可追溯。 |
| disclosure | 声明保管点和计量位置、库存计量基准、计入的作业和控制接口、共用设施、分配、处理和受纳去向、报告期及未解决缺口。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| integrated_gate | 客户来料至实物首次验收交接 | 纳入接收保管、界内储存、一体化转换、界内搬运及环境控制、首次实测验收交接。纳入应归属的搬运和污染控制，包括由共用设施或客户运营设施提供的活动。只有计量和物流边界可证实时才细分台账进行直接归属。服务参考仍以一体化边界为准。 | unsd-cpc3-notes-2025, sweeny-signed-toll-2017, jrc-ref-bref-2015 |
| title_and_close | 匹配的保管和计费批组 | 关联已付费的服务、来料客户账户、实测加工质量及逐项产出验收。区隔加工方自有物料、不相关客户和等级。核对期初期末库存，并将未完工物料及负荷仅结转一次。按合同视作已交付的商业数量可用于核实结算。各项放行质量以实际计量为准。 | unsd-cpc3-notes-2025, sweeny-signed-toll-2017 |
| water_and_control | 共用或受托环境控制、废水及废弃物 | 纳入界内控制及储存负荷。将移交独立处理方的含硫污水及废物运输或处理作为可归属的技术系统间连接。计入边界内的最终排口记录实际排放。处理方拥有排口时，通过其处理清单计入排放。按计量和事件覆盖范围对共用公用工程、火炬、处理及供应商清单去重。 | jrc-ref-bref-2015 |
| subsequent_chain | 首次验收交接之后 | 排除前序原油生产及常压蒸馏、后续加氢处理和调合、产品外运及使用和独立商业活动。为下游模型保留可追溯的实物产出和进料接口，独立服务清单排除这些范围外负荷。 | unsd-cpc3-notes-2025, sweeny-signed-toll-2017, jrc-ref-bref-2015 |

## 6. 过程清单结构

在一个一体化服务过程中保留各工段和共用系统台账。所有交换均采用同一个批组分母。下列各行均表示独立的原子交换。其他有记录且具有实质相关性的物流或污染物应逐项列为独立交换。以边界登记、监测或交接记录证明条件性项目未发生。证据缺失的项目仍为数据缺口。公开来源提供环境背景，未提供可直接用于本范围的场址清单数据区间。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| integrated_residue_tolling | 炼油渣油一体化委托加工服务 | required | 已核实单一声明等级和批组的费用、持续所有权、实物进料计量和验收产出 | foreground | integrated_toll_service |

### 过程：炼油渣油一体化委托加工服务（`integrated_residue_tolling`）

#### 输入

##### 产品流

###### 客户所有常压石油渣油（`customer_atmospheric_residue`）

计量声明等级的进料净量，核对接收、库存及转换计量。

- 选定流：客户所有常压石油渣油
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：sweeny-signed-toll-2017, jrc-ref-bref-2015

###### 外购电网电力（`imported_electricity`）

将电网实测输入归属于批组，外购量不重复计入厂界内发电。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 外供工艺蒸汽（`imported_steam`）

按计量的回水边界记录实际交付蒸汽能量，单独核对厂界内产生的蒸汽。

- 选定流：外供工艺蒸汽
- 流属性/单位：能量 / MJ
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 外供天然气（`imported_natural_gas`）

记录可归属的外供天然气净量，包括有证据的门内不燃损失，扣除退回、外转和未耗库存。使用匹配的低位热值，独立核对实际燃烧量。

- 选定流：外供天然气
- 流属性/单位：能量 / MJ
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 外供炼厂燃料气（`imported_refinery_fuel_gas`）

按匹配低位热值记录可归属厂界外燃料气净输入，含有证据的门内不燃损失并扣除退回、外转及未耗库存。界内产气、回收及耗用沿原物流追溯。

- 选定流：外供炼厂燃料气
- 流属性/单位：能量 / MJ
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 外供工业工艺水（`supplied_process_water`）

外供补充水只计量一次，内部循环水记入公用工程台账，如有直接环境取水则单列。

- 选定流：外供工业工艺水
- 流属性/单位：体积 / m3
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

#### 输出

##### 产品流

###### 炼油渣油一体化委托加工服务（`integrated_toll_service`）

以已验收匹配批组中计量的实际加工渣油净量表示已完成的收费服务。

- 选定流：炼油渣油一体化委托加工服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：通用（`generic`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-notes-2025, sweeny-signed-toll-2017

###### 已验收减压瓦斯油（`released_vacuum_gas_oil`）

按后续处理前独立验收时指定等级的实测净质量计量。不同验收等级须分行。

- 选定流：已验收减压瓦斯油
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 已验收焦化石脑油（`released_coker_naphtha`）

采用客户账户验收的独立实测净质量，保留实际质量及去向。

- 选定流：已验收焦化石脑油
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 已验收轻焦化瓦斯油（`released_light_coker_gas_oil`）

仅在轻质物流于交接点获单独验收时记录其净质量。

- 选定流：已验收轻焦化瓦斯油
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 已验收重焦化瓦斯油（`released_heavy_coker_gas_oil`）

重质物流获单独验收时记录净质量。独立验收的混合等级另列实测交换。

- 选定流：已验收重焦化瓦斯油
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 已验收燃料级石油焦（`released_fuel_grade_petroleum_coke`）

采用首次验收时的实际称量净质量，明确接收方。保留验收质量和水分基准，干基换算另报。

- 选定流：已验收燃料级石油焦
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-notes-2025, sweeny-filing-2017, jrc-ref-bref-2015

###### 已验收外供炼厂燃料气（`released_refinery_fuel_gas`）

记录厂界外接收方接受用于有效用途的气体实测量，台账保留组成并单列净能量。区分界内利用、放空和火炬。

- 选定流：已验收外供炼厂燃料气
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 外供回收蒸汽（`exported_recovered_steam`）

记录向界外有证据的有效用途接收方交付的独立计量净蒸汽能量。关联的冷凝水返还只计一次。

- 选定流：外供回收蒸汽
- 流属性/单位：能量 / MJ
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 退回未加工常压石油渣油（`returned_unprocessed_residue`）

记录转换前退回的客户所有渣油称量值。归属批组中相应搬运负荷，退回量不计入加工分母。

- 选定流：退回未加工常压石油渣油
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：sweeny-signed-toll-2017, jrc-ref-bref-2015

##### 废物流

###### 移交处理的炼厂含硫污水（`sour_water_to_treatment`）

记录独立处理接口的实测流量。保留污水表征和处理接收记录，避免与直接入水排放重复。

- 选定流：移交处理的炼厂含硫污水
- 流属性/单位：体积 / m3
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 送处理的含油排污污泥（`oily_blowdown_sludge`）

记录称量移交量和实际联单，在内部追踪有证据的界内回用。

- 选定流：送处理的含油排污污泥
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 送处置的已收集石油焦细粉（`captured_coke_fines_waste`）

记录运往处置的已收集细粉实测量，区分已验收石油焦及空气中的颗粒物。

- 选定流：送处置的已收集石油焦细粉
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

##### 基本流

###### 排入大气的化石二氧化碳（`emitted_fossil_co2_air`）

使用实测质量或独立核实的场址碳核算，核对共用排放源报告与厂界报告的重叠。

- 选定流：排入大气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 排入大气的化石甲烷（`emitted_fossil_ch4_air`）

对可归属源使用甲烷专项监测或匹配场址估算。区分燃烧后的甲烷残余与未点燃放散或泄漏，核对覆盖。气体回收、移交和火炬入口气量另行追踪。

- 选定流：排入大气的化石甲烷
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 排入大气的燃烧源氧化亚氮（`emitted_combustion_nitrous_oxide_air`）

仅对门内有证据的炉或火炬燃烧采用适用的物种实测或因子。核实源类别、实际气质和燃烧状态。

- 选定流：排入大气的燃烧源氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算排放质量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-ap42-natural-gas-combustion-supplement, epa-refinery-flare-ghg

###### 排入大气的燃烧源一氧化碳（`emitted_combustion_carbon_monoxide_air`）

若炉或火炬尾气的排放物种基准、实际出口及工况有证据，计入实质性一氧化碳排放。

- 选定流：排入大气的燃烧源一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算排放质量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-ap42-natural-gas-combustion-supplement, epa-ap42-industrial-flares

###### 排入大气的二氧化硫（`emitted_sulfur_dioxide_air`）

用物种专项监测或有场址证据的核算记录控制后排放。

- 选定流：排入大气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 排入大气、以二氧化氮计的氮氧化物（`emitted_nitrogen_oxides_as_no2_air`）

记录独立计量且以二氧化氮计的氮氧化物指标，核对重复覆盖的物种报告。

- 选定流：排入大气、以二氧化氮计的氮氧化物
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 排入大气的硫化氢（`emitted_hydrogen_sulfide_air`）

记录可归属控制后的实际排放质量，区分已捕集硫化物和废水负荷。

- 选定流：排入大气的硫化氢
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 排入大气的可过滤颗粒物（`emitted_filterable_particulate_air`）

采用所含排口实测量或有分级依据的源特定估算，核对重叠粒级。

- 选定流：排入大气的可过滤颗粒物
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

###### 排入大气的苯（`emitted_benzene_air`）

记录有场址证据的苯质量，核对有机物总量指标以避免重叠计入组成成分。

- 选定流：排入大气的苯
- 流属性/单位：质量 / kg
- 数量规则：以可归属的实测或计算交换量除以同批组的净加工进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ref-bref-2015

## 7. 分配与联产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| assign_service_first | 整个批组的清单 | 将专用实测交换直接归属。共用炼厂公用工程和控制设施按实测消耗或有证据的因果物理驱动指标向批组归属，记录总池、分母、剩余量和核对。独立服务清单保留全部应归属的加工负荷及实物交接。 | eu-pef-2021-2279, jrc-ref-bref-2015 |
| classify_each_output | 烃类物流、石油焦、回收能量、返工及废物 | 为各联产品证明验收、实测量、所有权、接收方和预定有效用途。核实加工所得烃类物流及石油焦归客户所有。已独立交付计量的有用蒸汽或气体只计一次。界内利用属于内部流动，火炬燃烧、未捕集排放、处理交接及处置各属不同残余物或排放去向。将可归属的全部加工尝试记入匹配批组台账，包括返工和拒收物料，直至验收、退回或处置。分别记录拒收物料及移交废物的实际去向。分开不相关或无法追溯的批组并标明剩余缺口。加工进料质量和首次验收交接分别只计一次。 | sweeny-signed-toll-2017, jrc-ref-bref-2015 |
| partition_goods_view | 由服务衔接的独立下游商品清单 | 优先细分，并将直接负荷归于有证据的接收对象。对不可分割的联合负荷，采用有充分理由、可量化并关联负荷和功能的物理关系，各有证据的共同功能分配因子之和为 1。使用能量基准须有能量用途关系，配对相关燃料的低位热值及外供热量的净有用能量。使用质量基准须统一相关物料流的实测基准并证明因果关系。缺少必要功能基准的物流可能需要单独处理负荷，或标记为待解决的分配问题。披露并检验影响重大的选择。费用、视同交付条款或单项指定产出本身均不能提供物理分配基准。 | eu-pef-2021-2279, jrc-refinery-allocation-2017 |
| no_duplicate_burden | 组合的加工服务和下游商品清单 | 加工服务清单仅一次纳入炼油商品。对同一负荷总池，选用已经分配的商品结果或未分配的完整服务模型。记录所用表达、供应方边界，以及单独评估的任何系统扩展及其替代功能证据。基础服务清单不计产品替代收益。 | eu-pef-2021-2279, jrc-refinery-allocation-2017 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody_cohort | integrated_residue_tolling | 费用、所有权及验收 | 订单、结算和保管台账 | 订单与客户账户、计费期、接收和交接编号、等级、验收及退回、日期和交接点 | 将签署的委托订单、已结算服务账与厂界记录及实物验收计量相互核对 | 事件及记录编号 | 每次接收和交接，各期间结算 | 直至验收的完整批组 | 声明的保管交接点 | 按事件去重并关联实物保管和计费至批组 | 签署文件及可追溯关联日志 |
| cp_feed_stocks | integrated_residue_tolling | 进料实测质量与库存 | 校准仪表记录及储罐台账 | 仪表编号、累计量、密度、温度、水分和硫分、期初期末库存、未加工退料、回流及结转标记 | 读取校准后的净进料计量并与保管接收和库存核对 | kg、m3、kg/m3、kg/kg | 连续计量和每个库存期点 | 匹配报告批组 | 进料、库存和一体化转换接口 | 按进料计量间隔和等级累加一次，排除内部回流 | 校准资料、化验报告和签署的库存核对 |
| cp_output_fates | integrated_residue_tolling | 验收联产品、返工料和残余物 | 放行、称量及去向记录 | 唯一出口和物流、毛重和皮重或密度与体积、质量、水分基准、所有人、去向、接收方、库存和返工凭证 | 每次交接配对实测净量与接收方验收或废物联单 | kg、m3、有证据时为 MJ | 每次交接或计量积分区间 | 含结转库存的匹配批组 | 首次移交客户或处理保管边界 | 按个别物流及去向归集，核对当期及结转量 | 仪表验证、化验证书、验收和联单 |
| cp_utilities | integrated_residue_tolling | 公用工程和供应商边界 | 仪表、供应来源和账单台账 | 仪表及供应方、交付量和单位、期间、低位热值或蒸汽及回水状态、负荷总池、接收对象和覆盖范围 | 关联专用和共用计量与供应记录并追踪排除的用途 | kWh、MJ、kg、m3 | 各计量间隔及账单期间 | 批组所含全部活动 | 专用、共用及供应接口 | 直接归属专用消耗，核对共用份额和损失 | 仪表校准、注明日期的账单和归属工作表 |
| cp_furnace_flare | integrated_residue_tolling | 炉、火炬及煤气去向 | 校准支路表计、流程图、炉和火炬事件日志 | 装置及出口、负荷或启停、燃烧状态、事件时段、气质及组成、参比状态和热值、供应及去向、回收、放散、火炬长明灯及补燃气、吹扫及助燃介质、控制和监测覆盖 | 分列减压炉、延迟焦化炉、火炬及其他实际源。用活动燃烧证据和下游分流核验计量。将火炬前回收、未点燃放散、真实燃烧和各助燃支路分开。共享事件以有证据的来源或因果用量归属。 | kg、参比状态 m3、MJ 和污染物 kg | 每个实测计量区间、工况或事件 | 相同批组，含可归属启停和异常事件 | 门内炉、火炬及气体终端出口 | 分流股、用途和源核对供应、实际燃烧与不燃去向 | 校准、气质及热值基准、点火和控制记录、源分配及监测覆盖 |
| cp_environment | integrated_residue_tolling | 排放、处理和移交 | 监测及事件登记 | 来源或事件编号、控制设施、排气或排口、物种、流量、浓度、参考条件、检出和覆盖情况、与供应方的匹配 | 将排放监测和可归属事件估算与气体、废水和处理接口核对 | kg、m3，浓度按声明基准 | 监测区间、采样或事件 | 匹配批组，含可归属异常事件 | 点源、无组织排放源组、共用控制和受纳排口 | 按物种和环境介质归集，消除同源时段重复 | 监测质控、事件核算依据和供应方边界审核 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_reference_mass | integrated_toll_service | 将已验收批组实际进入转换工序的校准净进料质量累加一次。与接收量加期初加工前库存、减期末加工前库存和未加工退料核对，列出实测库存修正及明确归属的损失。仅以正值的加工总量作分母。 | cp_feed_stocks, cp_custody_cohort | 经核实的加工进料质量，单位 kg | sweeny-signed-toll-2017, jrc-ref-bref-2015 |
| calc_service_intensity | 所有清单行 | 将应归属批组交换量以其原始单位除以同批组的正值加工进料质量，后者以千克计。每参考流的服务交换量为一。保留归一化前实测批组总量和因子。 | cp_feed_stocks, cp_output_fates, cp_utilities, cp_environment | 每 1 kg 参考流的原始单位交换量 | eu-pef-2021-2279 |
| calc_reconcile | 实物质量、碳、硫及排口去向 | 在一致基准上，将投入量加期初库存与实测验收产出、已核算残余物、期末库存及可归属排放核对。适用时分别编制进料物料、公用工程供水、碳和硫台账。总边界核算有必要时纳入其他物料投入及氧气或空气。不得以总烟气质量或含水废液量代替进料衍生质量。分别报告无法解释的差异及测量不确定度。 | cp_feed_stocks, cp_output_fates, cp_utilities, cp_environment | 各批组台账的核对结果和不确定度 | sweeny-signed-toll-2017, jrc-ref-bref-2015 |
| calc_fuel_and_flare | 炉及火炬燃料和工艺气体 | 将外供燃料净投入与真正进入燃烧的量分列。燃烧器或火炬读数须匹配活动燃烧时段和实际气质，并核对下游旁通、未燃吹扫、回收及退回。分开跟踪长明灯、补燃气、进火炬工艺气及助燃介质。记录长明灯状态，并核实同批气体和时段在火炬头处实际燃烧。内部回收及验收外供仍按原物流去向核算。实测各污染物排出量，或将实际燃烧活动量乘与燃料、装置、工况、控制和单位兼容的因子。天然气炉因子仅用于匹配的天然气工况。火炬须用与其设计、气体组成和实际事件相符的依据，验证因子基于入口或实际燃烧量。若排放因子已包含不完全燃烧，避免再作效率修正。未点燃放散、泄漏和未燃残余按实际终端去向核算。 | cp_furnace_flare, cp_utilities, cp_environment, calc_reconcile | 按装置及事件核实实际燃烧和不燃去向并计算直排 | jrc-ref-bref-2015, epa-ap42-natural-gas-combustion-supplement, epa-ap42-industrial-flares, epa-refinery-flare-ghg |
| calc_release_mass | 直接排放及处理表征 | 将匹配的体积和浓度在一致条件下相乘，或使用可核实的质量流率积分。明确实测物种和受纳环境介质。分别保留移交负荷和实测排放，并区分估算时段。按物种、源、出口和时段核对汇总烟囱或共用火炬的覆盖，仅补入无重叠的归属量。对独立核实的净排空气体用匹配物种质量分数计算未燃气体排放。保持未证实质量及未覆盖时段为未决。 | cp_environment, cp_furnace_flare | 各排放物种或移交污染物的质量，单位 kg | jrc-ref-bref-2015 |
| calc_joint_burdens | 共用设施负荷总池及下游商品视图 | 先将专用交换直接归属，再将剩余总池乘以有证据的物理份额。验证应归属及其他接收方份额与实际总池相符。建立下游商品视图时保留完整的已归属服务负荷，并记录单独的共同功能分配。 | cp_feed_stocks, cp_output_fates, cp_utilities, cp_environment | 可归属服务负荷、可选商品分配和敏感性结果 | eu-pef-2021-2279, jrc-refinery-allocation-2017 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_service_cohort | 批组总体与参考流 | 保留整个等级特定批组的观察记录，纳入可归属的常规、启停和中断负荷。说明任何覆盖排除及影响范围。 | 保管关联、计量覆盖和事件登记 |
| dq_physical_balance | 计量和库存 | 以校准不确定度和记录分辨率确定容差。调查无法解释的差异，分别报告实测、估算、缺失和低于检出限的数据。不得用合同视同数量强行闭合。 | 签署的实物平衡、校准和化验报告 |
| dq_boundary_overlap | 公用工程、火炬和处理 | 汇总前，将各供应方交换、覆盖期间和实物边界与直接清单逐一核对。将共用总池与应归属负荷及其他客户负荷核对。 | 来源登记、供应方范围声明及重叠核查 |
| dq_native_identity | 发布原生格式数据集 | 核实专用服务流的标识及每个独立关联原生流的方向、属性、单位及适用的环境介质。直接确认前保留缺口。 | 原生标识记录及冲突日志 |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| val_service_scope | 适用性及合格批组 | 无法验证收费、客户所有权、声明等级、一体化加工边界或实际首次验收交接时，否决适用性。仅有声明产能、合同视同产量、费用门槛或库存平衡，证据不充分。 | unsd-cpc3-notes-2025, sweeny-signed-toll-2017 |
| val_reference | 定量清单 | 核实单一产品输出参考流及其单位，并确认各项交换均采用同一验收批组的实测净加工进料分母。标明重复交接、误入分母的内部回流、缺失的放行或库存关联。 | sweeny-signed-toll-2017, eu-pef-2021-2279 |
| val_reconciliation | 批组核算及环境覆盖 | 核对逐项物流实物记录、平衡不确定度、未加工退料和拒收物流、排放源监测、处理去向和供应方边界。存在未解决的重大差异、缺失区间或重复负荷时，禁止将其作为完整可转用数据集。 | jrc-ref-bref-2015, eu-pef-2021-2279 |
| val_output_allocation | 联产品去向和商品分配视图 | 确认各共同功能的接收方和已验收有效去向。核实直接归属、共用总池闭合及可选商品分配均保持负荷总量。当物理分配选择对结果有重大影响时，须记录敏感性结果。 | jrc-ref-bref-2015, eu-pef-2021-2279, jrc-refinery-allocation-2017 |
| val_data_gaps | 数据集声明及原生数据发布 | 记录已核查要求、缺口、跳过的检查、受影响物流及预期用途。明确缺失数据和原生标识及其对用途的限制。语义或结构检查不能证明场址数据集已通过资格审查或获得科学批准。 | jrc-ref-bref-2015, eu-pef-2021-2279 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 具有单一定量参考的门到门前景服务数据集。数据集通过单独审查后，可作为匹配服务的二级数据集。 |
| downstream_use | 分别关联客户进料和后续商品过程。保留商品实物交接量、场址公用工程和处理边界，以及任何面向具体商品的分配解释。 |
| allowed_use | 有可核实批组证据、进料等级、边界、产出验收和场址条件可比的所述收费服务回顾性环境研究。 |
| excluded_use | 自营石油商品足迹、独立焦化或蒸馏、煤焦加工服务、其他进料组合、炼厂平均清单、排放合规判定及运行指导。 |
| required_metadata | 第 3 节全部限定信息、实际时空覆盖、来源及原生标识状态、控制及供应方边界、逐项产品及残余物的去向和分配视图。 |
| required_quality_disclosure | 计量覆盖和不确定度、平衡差额及其去向、供应方覆盖重叠、独立列示的替代和缺失观察值、原生标识缺口及分配敏感性。 |
| update_trigger | 客户所有权或交接边界、声明进料等级、已验收产品或接收方、公用工程和处理供应方、监测覆盖、分配或报告期代表性发生改变。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [联合国统计司《CPC 3.0 解释性说明》](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)，印刷页第 473、478 页及 333–335 组 | 确定第 88 大类、88412 子类范围，区分石油油品和石油焦的商品分类。 |
| sweeny-signed-toll-2017 | literature | [Merey Sweeny 与 Phillips 66 Company，美国证券交易委员会附件 10.3](https://www.sec.gov/Archives/edgar/data/1572910/000110465917061401/a17-23040_1ex10d3.htm)，2017 年 10 月 1 日生效，序言及第 3.2、3.4、3.6、6.1–6.3 条 | 已签署的一体化服务、实物保管与保留所有权、视同数量与实物核对及加工收费。 |
| sweeny-filing-2017 | literature | [Phillips 66 Partners 2017 年 10 月 Form 8-K](https://www.sec.gov/Archives/edgar/data/1572910/000110465917061401/a17-23040_18k.htm)，第 1.01 项 | 披露将重质高硫原油渣油加工为液体产品及燃料级石油焦并收费的既有安排。 |
| psxp-10k-2019 | literature | [Phillips 66 Partners 2019 年度 Form 10-K](https://www.sec.gov/Archives/edgar/data/1572910/000157291020000007/mlp-2019123110xk.htm)，2018 与 2017 年对比及附注 4 | 历史加工收入及其与委托加工协议的关系。 |
| conocophillips-10k-2002 | literature | [康菲石油 2002 年度 Form 10-K](https://www.sec.gov/Archives/edgar/data/1163165/000095012903001563/h03367e10vk.txt)，Sweeny 炼厂、投资及附注 25 | 较早的运行及关联方加工费证据。 |
| jrc-ref-bref-2015 | official_guidance | [欧盟委员会联合研究中心《矿物油和天然气炼制最佳可行技术参考文件》](https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2019-11/REF_BREF_2015.pdf#page=357)，第 2.7、3.7、3.19、3.23–3.24 和 4.7 节 | 环境清单接口及能量、大气排放、废水和固体物料去向。 |
| epa-ap42-natural-gas-combustion-supplement | official_guidance | [美国 EPA AP-42 §1.4 天然气燃烧](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf)，表 1.4-1、1.4-2 | 仅支持与装置、工况和气质相符的天然气燃烧中的一氧化碳和氧化亚氮。 |
| epa-ap42-industrial-flares | official_guidance | [美国 EPA AP-42 §13.5 工业火炬](https://www.epa.gov/sites/default/files/2020-10/documents/13.5_industrial_flares.pdf)，§§13.5.1–13.5.3 | 火炬装置构成、实际燃烧条件和不完全燃烧产物。仅采用适用的火炬证据。 |
| epa-refinery-flare-ghg | official_guidance | [美国 40 CFR §98.253(b) 炼厂火炬温室气体量化](https://www.govinfo.gov/content/pkg/CFR-2025-title40-vol23/pdf/CFR-2025-title40-vol23-sec98-253.pdf#page=1) | 区分火炬燃烧量、气热值或组成及分物种核算，须核验实际事件和因子。 |
| eu-pef-2021-2279 | official_guidance | [欧盟委员会建议 (EU) 2021/2279](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng)，附录 I 第 4.5 节 | 多功能处理层级、物理分配和模型披露。 |
| jrc-refinery-allocation-2017 | literature | [Moretti 等，炼厂分配方法分析，JRC105041](https://publications.jrc.ec.europa.eu/repository/handle/JRC105041) | 证明炼厂产品分配受炼制产品、物理关系及建模选择影响。 |
