---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.basic-chemicals-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 使用客户所有天然气制取工业氢气的委托转化服务

## 1. 范围与适用性

本规则适用于在一个明确场址按合同收费提供的工业转化服务。客户供应天然气原料并始终保有其所有权，也始终保有所得工业氢气的所有权。运营方按服务协议承担转化、现场核验和首次向客户交接。应用本规则时须以合同、计量记录及验收凭证证实此关系。服务输出和客户拥有的实物氢气交接分别记录。

联合国统计司制造服务说明以客户拥有实物投入和产出并支付服务费为分类依据。作为实物商品的工业氢气属于基本无机化学品。本规则涵盖基本化学品收费制造服务中将天然气转化为单独验收的气态工业氢气的子范围。排除自营销售氢气、其他原料或路线制氢、天然气开采、独立的燃气配送或储存、石油炼制和燃料制造、肥料制造以及其他化学转化服务。同一作业中单独验收的合成气流可能影响共用负荷的归属。仅交付合成气的场址超出适用范围。[unsd-cpc3-notes; unsd-cpc3-hydrogen]

空气产品公司 2024 年 4 月向美国证券交易委员会提交的函件描述了卡什卡达里亚州设施的一份单独的 15 年委托加工协议。乌兹别克斯坦国家石油天然气公司供应并拥有天然气和公用工程投入，且保有氢气和合成气所有权。空气产品公司运营设施并按月收费，即使当月客户不需要产出也如此。另一份投资协议下设施的法定所有权与原料和气体的所有权相互独立。另一宗美国炼厂交易为所有权和计量要求提供了独立实例。其 2015 年协议规定适用的炼厂业主持有原料和产出所有权，附件 F 分别规定了原料接收和氢气交付的计量。其 2017 年修正案列明埃尔多拉多的炼厂业主为 HollyFrontier El Dorado Refining LLC，运营方为 Holly Energy Partners-Operating, L.P.，并记录了客户供应天然气、产出氢气和加工费。各合同仅证实其各自交易的事实。实际交接验收、数量、共用负荷和残余物流去向以建模场址记录为依据。[air-products-ung-tolling-2024; holly-refinery-tolling-2015; holly-refinery-amendment-2017]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.basic-chemicals-manufacturing-services |
| classification_refs | CPC 3.0 88421 的较窄范围，以清单声明为准。实物工业氢气归入 CPC 3.0 34210 商品。 |
| covered_products | 按合同收费将客户拥有的天然气转化为独立验收且由同一客户拥有的气态工业氢气。 |
| excluded_products | 自营工业气体生产、其他制氢路线、仅交付合成气、肥料及其他化学品制造、石油炼制，以及独立储存、配送、液化和下游使用。 |
| representative_product | 在一个明确场址转化单一客户的天然气，有可追溯的指定等级工业氢气首次交接及验收记录。 |
| production_route | 记录天然气接收及保管、现场工业转化、可归属的辅助活动和返工，直至首次向客户交接并完成计量及质量验收。 |
| market_state | 气态工业氢气的已完成委托转化服务，单独支付服务费。客户持有实物交接氢气的所有权。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 按合同收费将客户拥有的天然气转化为约定等级的工业氢气，并完成首次向客户保管方核验交接。 |
| How much | 在约定交接点，以唯一计入的 1 千克已验收工业氢气净质量表示服务量。 |
| How well | 满足有记录的客户气态氢气规格及其版本，有可追溯的计量、质量记录和客户验收或授权放行事件。 |
| How long or cycle | 一个场址、一份合同及一个等级下对应的一组计量交接区间和验收事件。将跨计量区间或跨月结转的物料及其可归属负荷追溯到同一批组。 |
| reference_flow_link | hydrogen_conversion_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收工业氢气的委托转化服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 场址和转化路线; 合同和费用基准; 客户对投入和产出的所有权; 接收点和首次交接点; 指定等级和规格版本; 计量表标识、原单位和记录的数量基准; 对应的验收和质量记录; 批组起止时间及时区; 其他流的角色和去向; 分配证据和限制 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_hydrogen_mass | hydrogen_conversion_service; hydrogen_customer_transfer | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 使用指定等级的可追溯交接和质量记录确定已验收气流净质量。采用经核验的直接质量记录，或用同一气流、相同记录参照条件和组成基准下经核验的密度换算所报告的标准体积。声明原单位、参照条件、时间、来源和换算不确定性。基准为符合规格的已验收气流质量，包含规格允许的杂质。 |
| cohort_basis | 所有清单行 | 各行声明的流属性 | 各行单位 | 将归属于氢气的数量除以对应批组的唯一已验收氢气净质量之和，分母必须为正值且仅归一化一次。保留各分子实测单位。 |
| electrical_energy | imported_electricity | 能量 | kWh | 保留分时段计量电能和计量覆盖范围。下游格式要求兆焦时，按 1 千瓦时等于 3.6 兆焦仅换算一次。报告实际供电来源、地点和期间。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在已核验的委托转化服务订单下，于场址进料计量点接收明确由客户拥有的天然气。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | CPC 3.0 88421 中按合同将天然气转化为工业氢气的子范围。 |
| recursive_input_rule | 将内部循环和返工保存在关联存量台账中。前期物料及其负荷只结转一次。外部转化服务作为单独投入加以识别，避免递归关联同一场址和批组。 |
| upstream_dataset_requirement | 保留接收原料的质量记录。构建组合氢气产品系统时，将客户天然气的上游生产和配送与委托转化关联各一次。公用工程供应的上游负荷与该公用工程使用方关联一次，包括客户提供的公用工程。转化服务的场址直接排放计入一次。 |
| disclosure | 声明场址、计量点、所有权和收费、技术路线类别、等级、验收时间、存量及返工覆盖范围、公用工程和排放边界、共用产出的处理方式及残余物流去向。 |

### 客户保管和交接

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_title_and_gate | toll_hydrogen_conversion | 核验书面服务条款及投入和产出的所有权条款。纳入保管、场内转化、可归属的辅助活动和首次验收的氢气交接。将后续储存、配送和客户使用作为下游活动。用实际验收记录确认完成的转化量，设施产权、费用发票或产能预订仅作为背景。 | unsd-cpc3-notes; air-products-ung-tolling-2024; holly-refinery-tolling-2015 |
| b_rework_and_rejects | toll_hydrogen_conversion | 纳入可归属的检查、暂缓放行、场内循环和授权返工。首次符合要求的交接仅计一次。使用退回或冲销记录修正已撤销的验收。按实际处置跟踪不合格物料，包括已确认的客户退回、废物去向或排入环境受纳介质的记录。 | holly-refinery-tolling-2015; ec-environmental-footprint-2021 |
| b_operational_perimeter | toll_hydrogen_conversion | 根据场址记录纳入运行生产线以及服务相关待机、启停期间的实测公用工程消耗和可归属直接排放。说明从运营前景排除的独立计量客户活动或炼厂活动、不相关生产线和场址基础设施。与范围外生产线共用的重要负荷若无法核实，运营记录即不完整。 | air-products-ung-tolling-2024; epa-hydrogen-monitoring-2024; ec-environmental-footprint-2021 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| toll_hydrogen_conversion | 委托转化与已验收工业氢气交接 | required | 同一场址、合同、路线和等级，关联进料、存量、公用工程、放行及残余物流记录。 | foreground | hydrogen_conversion_service |

### 过程：委托转化与已验收工业氢气交接（`toll_hydrogen_conversion`）

以一个运营过程分别记录原料、能源、实物交接、废物和基本流排放。以下各行描述该路线的跟踪对象。其他实际物料、公用工程消耗或排放按各自实测的身份和去向单列。条件流未发生时保留未发生的证据。产品、废物、基本流及费用凭证分别记录。

#### 输入

##### 产品流

###### 客户拥有的天然气原料（`feed_natural_gas`）

识别客户所有原料以及约定接收点的实测进料。

- 选定流：原料天然气
- 流属性/单位：质量 / 千克
- 数量规则：根据核实的进料、存量及实际去向追踪用于化学转化的客户天然气计量量，含该支路已归属的进料损失。若同一上游表计覆盖进料和燃烧，则根据配对的实测支路活动分拆。每部分仅计一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：air-products-ung-tolling-2024; holly-refinery-tolling-2015

###### 可归属的天然气燃料（`fuel_natural_gas`）

只在燃料用途的天然气跨越运营边界时使用本能源投入行。

- 选定流：燃料天然气
- 流属性/单位：质量 / 千克
- 数量规则：记录用于燃料的净进入天然气，包含有证据的可归属门内损失，扣除退回、转出及未用库存。独立核对实际燃烧量与相应燃烧排放覆盖。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-hydrogen-monitoring-2024

###### 外购电力（`imported_electricity`）

本行记录从建模运营边界外输入的电力。

- 选定流：外购电力
- 流属性/单位：能量 / 千瓦时
- 数量规则：采用已声明来源和期间的归属电量计量值。区分外部输入与现场发电，核对共用计量负荷。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：ec-environmental-footprint-2021

###### 外供蒸汽（`imported_steam`）

仅当供应方向所定义的前景边界送入蒸汽时使用本行。

- 选定流：外供工艺蒸汽
- 流属性/单位：能量 / 兆焦
- 数量规则：边界存在外供蒸汽时，采用供应方或场址热量表读数并声明交付与返回基准。实际存在的冷凝液返回单独记录。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：ec-environmental-footprint-2021

###### 外供工艺用水（`process_water`）

识别跨运营边界的所供用水的水源和接收计量表。

- 选定流：外供工艺用水
- 流属性/单位：质量 / 千克
- 数量规则：外供工艺用水跨越边界时采用可归属的进水实测值，内部循环水保留在边界内。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：ec-environmental-footprint-2021

#### 输出

##### 产品流

###### 已验收的转化服务（`hydrogen_conversion_service`）

本参考表示按合同完成的转化作业，以经核验的交接点唯一计入的已验收工业氢气净质量衡量。服务输出不计入实物质量对账。

- 选定流：已验收工业氢气的委托转化服务
- 流属性/单位：质量 / 千克
- 数量规则：1 千克
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：air-products-ung-tolling-2024; unsd-cpc3-notes

###### 已验收的客户物料交接（`hydrogen_customer_transfer`）

实物产出台账记录同一符合要求的交接点上由客户拥有的气体。

- 选定流：已验收的气态工业氢气
- 流属性/单位：质量 / 千克
- 数量规则：记录同一服务批组已验收的实物气体交接净量，每参考流一千克。将其与服务分开，并在关联的物料模型中只登记一次对应的实物交接。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：air-products-ung-tolling-2024; holly-refinery-tolling-2015; unsd-cpc3-hydrogen

###### 独立验收的客户合成气（`syngas_customer_transfer`）

此项对账背景记录相互独立的合成气交付，以支持有依据的共用负荷分析。

- 选定流：已验收的客户合成气
- 流属性/单位：质量 / 千克
- 数量规则：同一前景边界内存在独立计量和验收的合成气流时，保留分配前数量及各自的交接和规格凭证。采用同一批组，并将每参考流的实测质量仅用于对账说明。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：air-products-ung-tolling-2024; ec-environmental-footprint-2021

###### 退回客户的不合格氢气流（`offspec_hydrogen_return`）

识别接收不合格氢气的客户及授权退回处置。

- 选定流：作为客户物料退回的不合格氢气
- 流属性/单位：质量 / 千克
- 数量规则：仅记录有凭证的不合格氢气向客户交接的数量，不纳入服务分母。撤销既往验收时关联原事件。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：holly-refinery-tolling-2015

##### 废物流

###### 移交处理的废水（`treatment_wastewater`）

识别有凭证的场外移交所对应的废水排出流及接收处理设施。

- 选定流：移交处理的工业工艺废水
- 流属性/单位：质量 / 千克
- 数量规则：工艺废水离开前景边界并移交处理时，采用移交实测质量并识别接收处理过程。确实直接排入环境的流量另列。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：ec-environmental-footprint-2021

##### 基本流

###### 化石二氧化碳直接排放（`fossil_co2_to_air`）

本基本流记录有凭证的前景边界内进入空气受纳介质的直接排放。

- 选定流：排入空气的化石二氧化碳
- 流属性/单位：质量 / 千克
- 数量规则：对同一烟囱覆盖的工艺及燃烧排放使用配对的化石二氧化碳实测量。仅增加其他出口、排放源或时段内独立受证且无重叠的分量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-hydrogen-monitoring-2024

###### 化石甲烷直接排放（`fossil_methane_to_air`）

相对于天然气投入台账，单独记录环境排放源及报告覆盖范围。

- 选定流：排入空气的化石甲烷
- 流属性/单位：质量 / 千克
- 数量规则：使用匹配燃烧出口的核实可归属化石甲烷量，或采用有独立证据的泄漏或放散量。每个源和时段仅计一次。上游供应损失在上游数据集中处理。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-hydrogen-monitoring-2024; ec-environmental-footprint-2021

###### 燃烧源氧化亚氮直接排放（`combustion_nitrous_oxide_to_air`）

仅对有证据的相关门内燃烧装置计入，须有核实的排放质量，或与实际燃料、设备、燃烧模式和控制兼容的因子。

- 选定流：燃烧排入空气的氧化亚氮
- 流属性/单位：质量 / 千克
- 数量规则：核实同批组的可归属排放质量后，以千克计并除以 A 一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-hydrogen-monitoring-2024; ipcc-stationary-fuel-2006; epa-ap42-natural-gas-combustion-supplement

###### 燃烧源一氧化碳直接排放（`combustion_carbon_monoxide_to_air`）

实际门内源及控制工况具备匹配的实测或因子时，计入实质性燃烧一氧化碳。

- 选定流：燃烧排入空气的一氧化碳
- 流属性/单位：质量 / 千克
- 数量规则：核实同批组的可归属排放质量后，以千克计并除以 A 一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-ap42-natural-gas-combustion-supplement

###### 氢气直接排放（`hydrogen_to_air`）

仅对场址实测或经核实的源估算所支持的门内实际大气排放报告本基本流。

- 选定流：排入空气的氢气
- 流属性/单位：质量 / 千克
- 数量规则：采用最终环境出口或泄漏的有证据氢气质量。追溯回用、火炬燃烧、处理、退回及单独验收气体的实际去向，仅在有证据时记录实际大气残余排放。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：uk-hydrogen-vent-evidence-2026; ec-environmental-footprint-2021

## 7. 分配与共产品处理

### 优先直接归属

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | toll_hydrogen_conversion | 按生产线、计量区间和表计归属，将实测的工业氢气与合成气专用作业直接归属各自的产出。各共用来源的总量须与直接归属量及共用余量相符。若氢气为范围内过程唯一的有用已验收产出，所有范围内负荷归于氢气，包括不合格物料和损失。边界与归属可证实时排除无关的气体生产线。 | ec-environmental-footprint-2021; air-products-ung-tolling-2024 |
| a_shared_driver | toll_hydrogen_conversion | 独立验收的合成气若涉及共用剩余负荷，须基于同一批组内实测且针对该项负荷的物理驱动量进行分配，并证明其与两个产出的共用负荷存在因果关系。证据可采用与共用总表核对一致、可归属的公用工程用量记录。记录驱动量单位、两路总量、共用余量、双方份额、合理变体的敏感性和任何差异。因果证据不足时，保留重要共用余量的未决状态。服务费、设施估值、预订产能或通用的产出质量或能量比例均缺乏本规则所需的因果依据。 | ec-environmental-footprint-2021; air-products-ung-tolling-2024 |
| a_single_count | toll_hydrogen_conversion | 服务和实物氢气交接是同一作业中相互关联的服务和物料描述。实物氢气交接、不合格气体、废物、日常损失和内部气体循环均不获得单独的共产品份额。只有单独记录且验收的合成气交接才符合本范围内的共产品条件。该合成气交接不得计入氢气分母，与上游数据组合前须保留两个产出的归属总量。 | ec-environmental-footprint-2021; air-products-ung-tolling-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

以下证据台账规定编制场址数据集的方法。各台账保留原单位、区间标识、修正记录和来源。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_title_gate | toll_hydrogen_conversion | 合同与验收控制 | 已签署的协议和放行授权 | 合同版本、各方、保有的所有权、收费基准、约定交接点、等级、规格版本和事件标识 | 将生效合同和场址交接授权与计量和质量事件关联 | 记录 | 合同变更及每次交接 | 批组期间有效条款 | 一个场址及一份客户合同 | 匹配生效条款，每次交接保留一条符合要求的证据链 | 协议摘录、授权记录和可追溯事件关联 |
| cp_accepted_hydrogen | toll_hydrogen_conversion | 验收质量与冲销 | 交接计量及产品验收台账 | 唯一事件和区间标识、计量表、原读数及单位、气流基准、等级、质量记录、验收状态、对应的冲销事件及时区 | 核验每次首次交接的计量和质量状态，用具有记录的相同基准将可用的标准体积换算为质量并核对修正 | 千克 | 每个区间及每次验收或冲销 | 完整批组和关联的相邻期间调整 | 场址首次向客户移交保管的交接点 | 汇总对应批组唯一计入且经修正的已验收氢气净质量 | 计量表校准、已验收的放行记录和可反查的计算过程 |
| cp_feed_stock | toll_hydrogen_conversion | 原料、存量和返工 | 接收及存量台账 | 进料仪表和计量区间、所有者、物料及用途、期初期末存量、循环或返工标识及前期关联 | 用场址交接和处置记录核对原料接收、物料角色及结转 | 千克 | 每次交付或每个区间，以及批组起止时 | 对应的批组及结转区间 | 场址进料点和明确的中间存量 | 将实测净量归属于批组，前期负荷只结转一次 | 计量表和存量摘录、差异说明及已出具的修正记录 |
| cp_utility | toll_hydrogen_conversion | 可归属的公用工程用量及物理驱动量 | 公用工程表计和来源记录 | 表计和覆盖范围、区间、载能介质、原单位、来源和电力地区、所有权、直接或共用标记及实测驱动量 | 将表计摘录与供应凭证和生产线记录核对，使专用和共用消耗与场址总量相符 | 各载能介质原单位 | 每个计量区间 | 完整批组及适用的服务相关待机区间 | 范围内设备及有凭证的共用来源 | 各载能介质按其原计量单位归属于对应批组，再除以验收氢气质量 | 校准、共用表计核对和能源来源凭证 |
| cp_firing_and_stack | toll_hydrogen_conversion | 进料、燃料、尾气和实际排放覆盖 | 流程图、计量表、燃烧记录和出口报告 | 进料及燃料支路；尾气来源和实测组成；购入量、存量和不燃去向；装置和烟囱标识；实际点火时段、燃料气质和热值基准、运行及控制状态、烟囱污染物覆盖、浓度和配对排气体积及单位 | 核对转化进料、现场供能及实际燃烧。仅在有证据的活动燃烧时段并核清支路下游的旁通、吹扫、退回及其他不燃路径后，采用燃烧器表计作为实际燃烧量。按污染物、源、出口和日期时段标注直接监测覆盖。 | 燃料及污染物 kg、参比状态 m3 或 MJ | 每个燃烧或出口时段 | 同批组的有效运行、相关启停和待机时段 | 门内转化装置、燃烧装置和终端出口 | 各流股实际燃烧量及无重叠的实测或计算排放 | 燃烧日志、气质、计量和烟囱覆盖凭证 |
| cp_syngas | toll_hydrogen_conversion | 单独验收的合成气 | 产品计量及验收记录 | 独立计量点、唯一区间、实测量及基准、规格、验收标识、客户所有权及去向 | 将单独记录的实物交接关联至合同和共用生产计量区间，区别内部流转并确认验收 | 千克 | 每一符合条件的区间及交接 | 经核验的同步共用作业 | 同一场址符合条件的合成气交接点 | 保存共用负荷分配前单独验收的产出量 | 表计和验收摘录，以及共用负荷关联凭证 |
| cp_disposition | toll_hydrogen_conversion | 不合格品、残余物流及直接排放 | 处置、处理及排放记录 | 物流身份、源事件、实测量和单位、验收或冲销状态、终端去向及受纳介质、控制状态、放散或泄漏识别、物种及组成、气体量及状态、取证方法和源及出口覆盖 | 按存量、接收处置凭证和场址排放日志核对不合格品及移交，检查表计和场址报告重叠情况 | 各流原单位 | 每个事件或场址报告区间 | 对应的批组和有凭证的残余物流交接 | 可归属的场址物流及排放源 | 按单项物流及实际处置归集，每个事件仅追踪一次 | 废物接收凭证、客户退回、核准排放记录或缺口说明 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_accepted_total | hydrogen_conversion_service, hydrogen_customer_transfer | A 为应用经过批准且可追溯的修正后，唯一计入的各次首次验收交接质量之和，以千克计。排除暂缓放行、不合格和重复量。只有 A 为正值时才可归一化。 | cp_title_gate; cp_accepted_hydrogen; cp_feed_stock | A，即批组的已验收净质量，以千克计 | air-products-ung-tolling-2024; holly-refinery-tolling-2015 |
| calc_meter_mass | hydrogen_customer_transfer, syngas_customer_transfer | 缺少已核验的质量记录时，以所记录的标准体积乘以同一气流在同等记录参照条件及组成基准下经核验的质量密度。保留原始量和所得质量。换算依据缺失时将数量保留为未决。 | cp_accepted_hydrogen; cp_syngas | 以千克计的核验质量 | holly-refinery-tolling-2015 |
| calc_shared_load | toll_hydrogen_conversion | 对各项有证据的共用余量，以氢气实测因果驱动量除以两个产出的可比驱动量之和，得到氢气份额。氢气负荷等于氢气直接归属量与按该份额分配的共用余量之和。其余份额分配给合成气，两个产出的归属总量须与原实测量相符。 | cp_utility; cp_syngas; cp_feed_stock; cp_disposition | 归一化前按流区分的直接归属量和共用量 | ec-environmental-footprint-2021; air-products-ung-tolling-2024 |
| calc_fuel_fate | 进料、现场燃料、回用尾气及外供蒸汽 | 用计量的用途支路及存量去向核对各来源。在采用参比体积时，使用同一流股匹配组成及参比状态的密度或声明的热值基准。分别计入用于转化的进料和跨界供入的燃料，后者包含可归属的不燃损失。尾气若用于现场燃烧，保留实际供应和实耗活动量，并把上游负荷追至原进料。分开识别外供蒸汽与现场制蒸汽，外供蒸汽上游负荷与现场制蒸汽的实际直接排放分别按对应供应量计入一次。 | cp_feed_stock; cp_utility; cp_firing_and_stack | 已核对的物料角色、实际燃烧活动量及供热来源 | epa-hydrogen-monitoring-2024; ipcc-stationary-fuel-2006 |
| calc_combustion_outlets | 现场燃烧及共用工艺烟囱 | 对同一出口和时段合并工艺及燃烧的二氧化碳，使用代表性实测总量一次。对不重叠的排放覆盖，可用对应实测或有证据的计算。对于排放二氧化碳的物料衡算，跟踪新鲜进料碳、外部供入燃料碳、存量变化、产出、实物捕集转移及非二氧化碳损失。只把已证明排入空气的二氧化碳态化石碳按分子质量比换算，不重复计入内回用尾气碳。对有证据的适用燃烧源独立核算氧化亚氮、甲烷和一氧化碳，采用代表性物种实测质量，或以实际燃烧活动量乘以与燃料、装置、工况及控制兼容的物种因子。仅在气质、热值和因子基准匹配时换算。天然气因子限于匹配的天然气燃烧。若属其他实质性本地污染物，核实物种或实际报告基准，禁止用二氧化碳覆盖替代其他物种覆盖。 | cp_firing_and_stack; cp_disposition; calc_fuel_fate | 按物种、出口和时段核对的排放质量 | epa-hydrogen-monitoring-2024; ipcc-stationary-fuel-2006; epa-ap42-natural-gas-combustion-supplement |
| calc_vent_species | 实际放散、泄漏及处理后残余 | 使用核实的物种排放质量，或将同一源和时段的浓度乘以匹配的净排气体积后换算为 kg。对独立核实的净外排混合气，可按其配对的物种质量分数计算。仅在有最终环境排放证据时计量送治理、回用或交接的气流的实际排放。核对直接监测与泄漏估算的重复覆盖，并保留检出限、未知量和未覆盖时段。 | cp_disposition; cp_firing_and_stack; calc_fuel_fate | 逐个源和物种的氢气及化石甲烷实际排放质量 | uk-hydrogen-vent-evidence-2026; epa-hydrogen-monitoring-2024 |
| calc_service_intensity | toll_hydrogen_conversion | 各项经匹配和归属的数量均除以 A 一次。保留各分子单位，并将所得单位千克数值关联至服务输出。保留实物交接和分配背景以供对账。 | calc_accepted_total; calc_shared_load; cp_utility; cp_disposition; calc_fuel_fate; calc_combustion_outlets; calc_vent_species | 每 1 kg 参考流对应的各项流量 | ec-environmental-footprint-2021 |
| calc_stock_reconciliation | toll_hydrogen_conversion | 在计量边界内核对各流的保管和存量记录。场址提供可比的计量记录时，用期末存量及包括残余物流在内的所有实测产出质量核对期初存量和投入质量之和。仅以能量计量的读数保留在独立的公用工程台账。内部循环物料追溯到原进料，前期存量与其负荷一并结转。按声明的平衡基准调查无法解释的重要差异。 | cp_feed_stock; cp_accepted_hydrogen; cp_syngas; cp_disposition | 可审核的存量及处置对账结果 | epa-hydrogen-monitoring-2024; ec-environmental-footprint-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_contract | toll_hydrogen_conversion | 确认同一期间的客户原料和转化产出所有权、服务费、路线及明确的交接点。 | 生效协议摘录、订单和交接点记录 |
| dq_cohort | hydrogen_conversion_service, hydrogen_customer_transfer | 查验各符合条件交接的计量覆盖范围、时区一致性、质量记录和唯一验收或冲销事件。各分子、清单和正值分母采用同一服务批组。 | 联合台账、已校准的计量记录、验收凭证及匹配的存量和修正记录 |
| dq_energy | toll_hydrogen_conversion | 披露载能介质、公用工程实际来源及时间和地理覆盖范围。对外购电力保留已计量的电网或供应区域，按研究所用方法对合同属性提供适用时间和地域的凭证。核对发电和外购边界，避免把现场自发电及其上游燃料都作为分别外购的供应重复计入。 | 计量边界、供能记录、因子来源和声明采用的研究方法 |
| dq_attribution | toll_hydrogen_conversion | 量化并披露直接量、共用量和未决量、覆盖范围及不确定性。重要数量缺乏来源、无法解释的平衡差异或共用分配无证据时，数据包不完整。 | 归属对账、容差依据和敏感性记录 |
| dq_inventory | toll_hydrogen_conversion | 每项清单交换只使用一个实物身份和去向。编制原生数据集时，将各交换匹配至相容的原生流类型、环境介质、流属性及单位。 | 各建模清单行的台账和原生交换核验 |

公开交易资料确认适用性、所有权和计量背景。该等资料未提供特定场址的实物数量、产品等级、达标率、运行范围或典型环境强度。前景数量和验收阈值采用对应的场址记录。将缺失观测单独标记，并与有凭证的零值区分。

## 9. 校验规则

### 前景数据集验收

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | toll_hydrogen_conversion | 协议、客户所有权、路线或首次保管交接点缺失或不符时，判定适用性未决。排除独立运营设施和另有分类的服务。 | unsd-cpc3-notes; air-products-ung-tolling-2024; holly-refinery-tolling-2015 |
| v_reference | hydrogen_conversion_service; hydrogen_customer_transfer | 要求唯一的 1 千克服务参考及已声明的等级、首次交接、经核验的质量基准和关联的客户验收。拒绝分母为零或负值、重复验收、原料或合成气质量替代、或者体积换算质量缺少依据的记录。验证事件冲销同步更新两个关联描述。 | holly-refinery-tolling-2015; air-products-ung-tolling-2024 |
| v_reconciliation | toll_hydrogen_conversion | 对照各自来源边界、存量和残余物流台账核验同一批组的进料、气体交接、资源和排放记录。依据计量覆盖范围和不确定性声明合理的对账容差。重要差异无法解释、残余物流去向缺失或共用量未决时，校验不完整。 | epa-hydrogen-monitoring-2024; ec-environmental-footprint-2021 |
| v_partition | toll_hydrogen_conversion | 出现共产品共用负荷时，核验合成气单独验收、驱动量合计有效且为正、份额处于零和一之间、直接量与共用量保持计量负荷守恒。与未分配实测总量核对。核验对应的客户氢气实物交接未纳入共用负荷份额计算，且没有重复承载服务负荷。 | ec-environmental-footprint-2021; air-products-ung-tolling-2024 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 单一场址基于有凭证的客户所有天然气进行工业氢气转化的前景服务清单。 |
| downstream_use | 关联至客户氢气产品系统一次，上游原料和下游阶段分别识别。 |
| allowed_use | 在有凭证的合同、路线、等级、验收边界和对应期间内作为场址特定清单。 |
| excluded_use | 商品平均值或自营销售氢气数据集、其他气体或路线、产品用途或排放认证，以及缺少等效全系统边界的比较。 |
| required_metadata | 场址和路线、协议和所有权、验收等级与质量基准、交接和时间范围、能源来源和地理覆盖、源数据集、共产品分配及废物去向。 |
| required_quality_disclosure | 计量和验收覆盖率、换算和边界不确定性、存量核对、直接与共用归属、条件流未发生及尚待解决的交换或负荷。 |
| update_trigger | 所有权或合同范围、等级、交接或计量基准、公用工程来源或边界、共用驱动量证据或废物去向发生实质变更。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes | official_guidance | [联合国统计司 CPC 3.0 解释性说明，2025 年 6 月 30 日，PDF 第 473、478 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=478) | 大类所有权和收费原则，以及基本化学品制造服务的范围。 |
| unsd-cpc3-hydrogen | official_guidance | [联合国统计司 CPC 3.0 分类结构，小类 34210](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/34210) | 明确氢气实物商品独立归入基本无机化学品。 |
| air-products-ung-tolling-2024 | literature | [空气产品公司 2024 年 4 月 8 日向美国证券交易委员会提交的函件，协议主要条款](https://www.sec.gov/Archives/edgar/data/2969/000000296924000014/filename1.htm) | 乌兹别克斯坦国家石油天然气公司持有物料和产出所有权、空气产品公司在卡什卡达里亚州委托转化及按月收费的直接凭证。 |
| holly-refinery-tolling-2015 | literature | [Holly Energy Partners–Operating 与适用炼厂业主 2015 年委托加工主协议（炼厂资产），第 2.3 条及附件 F](https://www.sec.gov/Archives/edgar/data/48039/000119312515364338/d36860dex102.htm) | 另一宗炼厂交易中保有物料所有权及独立计量进料和氢气交付的凭证。 |
| holly-refinery-amendment-2017 | literature | [Holly Energy Partners–Operating 与适用炼厂业主 2017 年修正案，附件 C-1](https://www.sec.gov/Archives/edgar/data/48039/000004803917000026/amendmenttotollingagt-refi.htm) | 该另一份协议的埃尔多拉多项目天然气原料、氢气产出和收费凭证。 |
| ec-environmental-footprint-2021 | official_guidance | [欧盟委员会建议（EU）2021/2279，附件 I 第 4.4、4.5 节](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | 能源来源、单列清单以及过程拆分或基于物理因果关系分配的取证原则。 |
| ipcc-stationary-fuel-2006 | official_guidance | [IPCC 2006 年指南，第 2 卷第 2 章《固定燃烧》](https://archive.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf)，第 2.3.1 节及公式 2.3 | 对配对燃料和装置技术采用实际燃烧活动量及匹配的温室气体因子。 |
| epa-ap42-natural-gas-combustion-supplement | official_guidance | [美国 EPA AP-42 §1.4 天然气燃烧](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf)，§§1.4.2–1.4.4 及表 1.4-1 和 1.4-2 | 仅针对适用天然气设备及工况的条件性依据。尾气及混合燃料须独立核实适用性。 |
| uk-hydrogen-vent-evidence-2026 | official_guidance | [英国低碳氢气标准，第 4 版](https://assets.publishing.service.gov.uk/media/69678bc53d6914d0c58d0d94/uk-low-carbon-hydrogen-standard-v4-january-2026.pdf#page=90)，第 10 节及印刷页 90–91 | 识别制氢净化尾气、放散和泄漏的实际终端去向及排放证据。未采用其合规阈值或通用排放量。 |
| epa-hydrogen-monitoring-2024 | official_guidance | [美国环境保护局《氢气生产》P 子部分资料表，2024 年 7 月](https://www.epa.gov/system/files/documents/2024-07/ghgrp_subpartp_infosheet.pdf) | 第 1–2 页区分工艺与燃烧合并二氧化碳监测、仅工艺监测和独立固定燃烧装置。清单范围依据实际排放。 |
