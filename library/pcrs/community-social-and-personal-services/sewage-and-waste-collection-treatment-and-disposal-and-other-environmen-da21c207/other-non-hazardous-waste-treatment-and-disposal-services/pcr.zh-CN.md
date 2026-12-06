---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.other-non-hazardous-waste-treatment-and-disposal-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 源头分类园林绿废委托好氧堆肥处理服务

## 1. 范围与适用性

本规则适用于持证设施提供的可单独识别的有偿服务。设施接收在源头分类的普通非危险园林植物废物，完成好氧堆肥处理，并记录处理物首次获接收的去向。合格来料包括上述来源的剪草、落叶、绿篱修剪物和树木修剪枝。用合同、发票或进场收费记录及交接凭证确定合格来源、纯植物废物流、场址、许可工艺和服务范围。核验设施在相应期间和活动适用的许可证。本规则用于已证实完工处理的事后环境核算。

排除收集与进场运输、独立中转、单独分选或堆放、园林现场养护、家庭堆肥、厌氧消化、混合残余废物生物处理、焚烧、主要去向为填埋的处置服务，以及无法识别委托废物处理服务的商品堆肥生产。参考来料排除食物废物、畜禽粪便、污水污泥、处理过的木材和危险废物。开放式或封闭式好氧路线须能分别追溯分类植物废物流及其清单。排放、控制设施或资源使用存在实质差异时，分别报告各路线的结果。

联合国统计司 CPC 3.0《解释性说明》第 516 页将农业废物的生物减量及类似处理服务纳入 94339。对单独收集的园林植物废物进行好氧转化属于其中的类似处理，范围小于整个剩余子类。塞夫顿内阁报告记载 2019 年将服务授予 SED Services，并按送去堆肥的吨数收取进场费。兰开夏郡订单授予公告明确列出剪草和修剪枝，英国登记册载明向 Resource Recycling Solutions 支付接收和堆肥服务费用。两家运营商的 Hightown 和 Iron House Farm 许可证均授权对 20 02 01 中的纯植物废物开展开放式堆肥。这些资料证实商业服务及获许可工艺的实例。具体数据集须用自身凭证关联实际载荷、设施及许可证。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.other-non-hazardous-waste-treatment-and-disposal-services |
| classification_refs | CPC 3.0：94339；作为类似生物处理服务的较窄范围；接受决定见正式映射。 |
| covered_products | 源头分类普通非危险园林植物废物的有偿处理服务，须核实好氧处理完成及处理物首次获接收的去向。 |
| excluded_products | 独立收集运输、单独分选或中转、独立处置、其他来料或生物处理路线，以及无可追责处理服务的商品堆肥生产。 |
| representative_product | 设施根据园林绿废处理合同，对分别交付的剪草、落叶、绿篱修剪物和修剪枝完成好氧堆肥。 |
| production_route | 每个数据集选定单一获许可好氧堆肥路线，并标明开放式或封闭式。 |
| market_state | 已完成的委托或进场收费服务；独立记录来料管控责任和物质产出的法律状态、权属及去向。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付委托好氧堆肥处理服务。 |
| How much | 为可归属于已闭合处理批组的 1 千克按接收状态计量的合格园林绿废净来料提供服务。 |
| How well | 证实收料、纯植物来料合格及好氧处理完成，并提供处理物首次在授权去向获接收的凭证。 |
| How long or cycle | 从持证设施接收合格废物到处理、熟化和处理物首次在去向获接收；披露入场期间及闭合日期。 |
| reference_flow_link | `completed_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的合格园林绿废委托好氧堆肥处理服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 服务合同或收费; 纯植物来料的合格来源与废物分类; 设施及适用许可证; 开放式或封闭式好氧路线; 按接收状态计量的合格净质量; 批组及闭合期间; 处理完成及首次去向获接收凭证; 各产出的权属和法律状态; 监测、排除和不确定性覆盖范围。 |

在数据集元数据、过程文件或关联的参考流备注中声明这些限定信息。采用可追溯至已完成服务的合格植物废物接收状态质量。堆肥产率随含水量和处理损失而变化，须独立称量出场物料。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_mass` | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 参考数量为 1 千克按接收状态计量且已有完工证据的原始纯植物来料。使用校准的毛重与皮重记录，每笔可识别的不合格质量只扣除一次，通过收料与去向台账将余下的验收质量关联至闭合凭证。 |
| `mass_basis` | 来料、库存、残余物和已放行物料 | 质量 | kg | 记录每次称重的基准。参考分母维持接收状态质量。仅为核查平衡而将样品湿重换算成干物质，使用同一可识别物料流、日期和基准的实测含水率。 |
| `energy_basis` | 外购电力 | 能量 | kWh | 保留以 kWh 计量的电力；交换以 MJ 记录时，使用 1 kWh = 3.6 MJ。柴油单独以 kg 记录，原始量为体积时使用有凭证的供应商密度及温度基准。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 源头分类的合格非危险园林植物废物到达委托设施入口，设施持有覆盖相应好氧路线的有效许可证。 |
| starting_condition_role | 已产生的废物作为实物投入跨越设施入口；验收入场并纳入设施管理时开始承担处理责任。 |
| product_classification_scope | 设施接收、场内符合范围的好氧处理、熟化、产出核验及处理物首次在去向获接收。 |
| recursive_input_rule | 在场址台账中明确记录来料和内部循环。内部核对回流，避免把处理服务产出连回自身投入；仅当独立接收方实际另行处理时才连接外部处理。 |
| upstream_dataset_requirement | 记录废物来源和进场交接。研究纳入收集、运输或上游产生时，单独链接并检查重叠。依据范围明确的记录链接可归属的燃料、电力、物料及单独开展的残余物处理。 |
| disclosure | 报告场址及许可证、收费及责任边界、路线与控制类型、期间、识别后的湿重批组及库存、首次获接收的去向、残余物流向及监测覆盖缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_entry` | 进场接收 | 纳入设施内称重、验收检查、合格物料预处理和接收后可归属的暂存。记录入口处责任主体；排除独立收集、进场运输和上游场址活动。 | `ea-biowaste-acceptance`, `sefton-composting-award`, `lancashire-composting-award` |
| `boundary_treatment` | 处理及储存 | 纳入可归属的堆肥处理、熟化、筛分、搬运和储存，直至处理物首次在去向获接收，同时记录场内排放、水管理及实测控制设施。完全独立的处理路线和该节点之后的商品精加工位于前景边界之外。 | `ea-hightown-permit`, `ea-iron-house-permit`, `ea-biowaste-treatment`, `ea-biowaste-efficiency` |
| `boundary_closure` | 终点 | 要求完工与放行记录，并提供首个接收方的验收凭证，或记录日期、管控责任和去向的授权内部使用交接凭证。以首次获接收为终点，排除后续产品分销和使用，单独识别后续处理和第三方运输。无接收凭证的发运以及未完工或未放行库存维持开放状态。 | `ea-biowaste-outputs`, `ea-compost-resource-framework` |
| `boundary_exits` | 不合格产出及杂质 | 有授权接收方的回收去向凭证时，按适用的法律废物状态记载不合规格堆肥。对残余物和被拒收数量附授权转移记录。未经处理的来料或将主要物料送独立处置的批组均不能作为合格批组闭合。 | `ea-biowaste-outputs`, `ea-biowaste-acceptance` |
| `boundary_controls_and_releases` | 实际设备、排放控制与液体路径 | 各项清单仅适用于声明的开放或封闭处理路线。识别实际搬运、废气处理及排水条件，并保持原批组归属直至首次获接收处置。排除无关场址活动、场外运输及后续使用。设备全使用数据集若已涵盖相容的供应燃料与尾气区段，则替代相应数量。按实际运行分别记录各截留、转交及环境直接排放路径。 | `ea-biowaste-emissions`, `ea-biowaste-efficiency`, `sepa-composting-bat` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `garden_compost_service` | 设施接收、好氧处理和首次去向获接收 | required | 单一获许可设施的收费处理服务，完工批次及去向可追溯 | 在单一前景过程中纳入进场接收、预处理、处理、熟化、库存核对与放行 | `completed_service` |

### 过程：设施接收、好氧处理和首次去向获接收（`garden_compost_service`）

流卡列出可能发生的实物交换。依据场址清单确定实际发生的各项独立交换；其他实际水源、排放受体、耗材和废物出口也按具体单项记录。在场址台账内跟踪内部返工、液体回流和库存，并核算其资源消耗及排放。

#### 输入

##### 产品流

###### 外购电网电力（`grid_electricity`）

依据计量或经核对的设备记录，计入处理、搬运、储存和控制设施可归属的外购电网电力。

- 选定流：外购电网电力
- 流属性/单位：能量 / 千瓦时
- 数量规则：归属的实测千瓦时除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-biowaste-efficiency`, `andersen-2010-garden-inventory`

###### 场内设备用柴油（`site_diesel`）

记录归属合格设备实际燃烧及有证据非燃烧损失的仅上游供应柴油。排除未用结转和退回、场址其他作业及单独运输。升换算千克时采用相容的经核实密度，并与设备全使用数据集对账。

- 选定流：场内设备用柴油
- 流属性/单位：质量 / 千克
- 数量规则：归属的仅上游柴油供应千克数除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_engine_activity`
- 来源：`ea-biowaste-efficiency`, `andersen-2010-garden-inventory`, `ipcc-mobile-combustion-2006`, `epa-mobile-ghg`

###### 外购自来水（`mains_water`）

堆肥处理、清洁或有记录的控制设施使用自来水时，记录归属的计量供水，包括实际洗涤或加湿。各用途用水仅计一次。分开内部回用液体、收集降水和不同新增水源。

- 选定流：外购自来水
- 流属性/单位：体积 / 立方米
- 数量规则：归属的实测体积除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_water_exits`
- 来源：`ea-biowaste-efficiency`, `ea-hightown-permit`

###### 堆肥废气控制用新树皮滤料（`fresh_bark_biofilter_media`）

仅用于处理合格路线废气的生物滤池实际新供的树皮滤料。记录滤料类型、含水及相容供应。其他滤料或实际使用的洗涤剂按品级和组成另计。在有证据的滤料使用期内，按处理气量或相当的已核实工况进行因果分摊。排除未用退回和内部调拨。

- 选定流：堆肥通风生物滤池用树皮滤料
- 流属性/单位：质量 / kg
- 数量规则：归属的新供树皮滤料千克数除以合格来料批组千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_control_media_and_air`
- 来源：`ea-biowaste-emissions`；`sepa-composting-bat`

##### 废物流

###### 源头分类非危险园林绿废（`eligible_green_feed`）

将合格植物物料追溯至原始校准的收料票据及已闭合的处理和去向批组。

- 选定流：源头分类非危险园林绿废
- 流属性/单位：质量 / 千克
- 数量规则：原始合格来料质量除以同一批组质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-biowaste-acceptance`, `ea-hightown-permit`, `ea-iron-house-permit`

###### 已接收园林绿废夹带的聚乙烯薄膜杂质（`incoming_pe_film`）

确认在合格交付中实物接收聚乙烯薄膜杂质且能追踪至剔除与转移时，单独记录该质量。服务分母排除该杂质。

- 选定流：已接收园林绿废夹带的聚乙烯薄膜杂质
- 流属性/单位：质量 / 千克
- 数量规则：归属的已识别进场薄膜千克数除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-hightown-permit`, `ea-biowaste-acceptance`

#### 输出

##### 产品流

###### 已完成的合格园林绿废委托好氧堆肥处理服务（`completed_service`）

服务产出对应已完成处理且首次在去向获接收的原始合格废物质量。实物产出的权属与状态另记在转移凭证中。

- 选定流：已完成的合格园林绿废委托好氧堆肥处理服务
- 流属性/单位：质量 / 千克
- 数量规则：1 千克
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc-3-0-notes`, `sefton-composting-award`, `lancashire-composting-award`, `lancashire-composting-payment`

###### 已核实产品状态的园林绿废堆肥（`released_compost_product`）

有放行状态、合法产品资格及实际首次获接收凭证时，单独记录经称重的成品堆肥。

- 选定流：已核实产品状态的园林绿废堆肥
- 流属性/单位：质量 / 千克
- 数量规则：获接收的湿态堆肥产品质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-biowaste-outputs`, `ea-compost-resource-framework`

##### 废物流

###### 不合规格的园林绿废堆肥（`off_spec_compost`）

对完成周期、仍归类为废物且有首次在获授权回收去向接收凭证的堆肥单独记录；内部返工留在库存台账。

- 选定流：不合规格的园林绿废堆肥
- 流属性/单位：质量 / 千克
- 数量规则：获接收的不合规格废物堆肥质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-biowaste-outputs`, `ea-compost-resource-framework`

###### 设施剔除的聚乙烯薄膜（`separated_pe_film`）

当从合格载荷中剔除的已识别薄膜转出时记录，分别取得质量和废物接收路线凭证。

- 选定流：设施剔除的聚乙烯薄膜
- 流属性/单位：质量 / 千克
- 数量规则：转出的薄膜净质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-biowaste-acceptance`, `ea-hightown-permit`

###### 槽车运出外部处理的堆肥渗滤液（`exported_leachate`）

计入可追溯且实际交付获授权接收方的渗滤液。单列内部回用、获许可的管网转交及实际直排。合流批次按核实的废物身份只计一次，排除单独转交的洗涤液。

- 选定流：槽车运出外部处理的堆肥渗滤液
- 流属性/单位：体积 / 立方米
- 数量规则：获接收的外运渗滤液体积除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_water_exits`
- 来源：`ea-hightown-permit`, `ea-biowaste-emissions`

###### 转入下水道处理的堆肥工艺废水（`sewered_process_effluent`）

仅在场址有下水道去向凭证时记录实际体积、接收许可及处理方，在场址记录中保留实际成分。完整管网交付与直接入淡水排放分开。已单独转交的分量不再加入，管网所含组分不作为场址直排重复报告。

- 选定流：转入下水道处理的堆肥工艺废水
- 流属性/单位：体积 / 立方米
- 数量规则：转移的废水体积除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_water_exits`
- 来源：`ea-biowaste-emissions`, `ea-biowaste-efficiency`

###### 单独作为废物转交的废树皮滤料（`spent_bark_biofilter_media`）

仅用于在边界内生物滤池中用过、实际移出且经接收方单独接收的树皮滤料废物。采用接收时净湿质量和实际管理路线。回用、留存及内部返回物料留在库存台账。混合滤料采用实证废物身份，合并批次不得重复计量。

- 选定流：堆肥通风生物滤池废树皮滤料
- 流属性/单位：质量 / kg
- 数量规则：归属的单独接收净湿千克数除以合格来料批组千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_control_media_and_air`
- 来源：`ea-biowaste-emissions`；`sepa-composting-bat`

###### 单独转交的水基废气洗涤废液（`exported_spent_air_scrubber_liquor`）

仅在实际废气处理产生的水基洗涤废液被场外交付且由接收方作为独立废物流接收时采用。记录实际液体身份、接收方及所用药剂和成分证据。单独转交量排除已经在实际管网出口计量的下水道转移，及已计入任一合并液体批次的洗涤液。内部回用或处理后气样不能证明液体交付。

- 选定流：单独转交的堆肥废气洗涤水基洗涤废液
- 流属性/单位：体积 / m3
- 数量规则：归属的单独接收废洗涤液立方米数除以合格来料批组千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_water_exits`
- 来源：`ea-biowaste-emissions`；`sepa-composting-bat`

##### 基本流

###### 排向空气的生物源甲烷（`biogenic_methane_air`）

依据场址证据记录处理、熟化和储存最终向空气排放的生物源甲烷，涵盖实际控制出口、任何旁通及单独的无组织途径。发动机甲烷及内部截留气体不纳入该交换，估算覆盖互不重叠。

- 选定流：排向空气的生物源甲烷
- 流属性/单位：质量 / 千克
- 数量规则：归属的生物源甲烷净质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_control_media_and_air`
- 来源：`fredenslund-2026-garden-emissions`, `ea-biowaste-emissions`

###### 堆肥处理排向空气的氧化亚氮（`nitrous_oxide_air`）

报告生物工艺源或有证据的废气处理出口的化合物质量。将实测或建模与实际处理和储存阶段匹配，发动机氧化亚氮另计。

- 选定流：堆肥处理排向空气的氧化亚氮
- 流属性/单位：质量 / 千克
- 数量规则：归属的氧化亚氮净质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_control_media_and_air`
- 来源：`fredenslund-2026-garden-emissions`, `andersen-2010-garden-inventory`

###### 排向空气的生物源二氧化碳（`biogenic_carbon_dioxide_air`）

采用有依据的生物工艺场址排放或经验证的碳核算证据。记录生物来源及不确定性。柴油燃烧生物源碳排放单列。实物交换独立于研究的表征方法保留。

- 选定流：排向空气的生物源二氧化碳
- 流属性/单位：质量 / 千克
- 数量规则：归属的生物源二氧化碳净质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_control_media_and_air`
- 来源：`andersen-2010-garden-inventory`, `ea-biowaste-emissions`

###### 排向空气的氨（`ammonia_air`）

记录从过程边界排出的实测或经证实的场址氨排放，考虑适用控制设施及有关未覆盖无组织来源。

- 选定流：排向空气的氨
- 流属性/单位：质量 / 千克
- 数量规则：归属的氨净质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_control_media_and_air`
- 来源：`ea-biowaste-emissions`, `andersen-2010-garden-inventory`

###### 场内柴油燃烧排向空气的化石二氧化碳（`fossil_carbon_dioxide_air`）

按相容的实测尾气或实际燃烧的油量及其有证据的化石碳基准，核算可归属的场内柴油燃烧。与生物源碳和全使用设备覆盖对账，保持时段相同。

- 选定流：场内柴油燃烧排向空气的化石二氧化碳
- 流属性/单位：质量 / 千克
- 数量规则：可归属的化石二氧化碳净质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_engine_activity`
- 来源：`ea-biowaste-efficiency`, `ea-biowaste-emissions`, `andersen-2010-garden-inventory`, `ipcc-mobile-combustion-2006`, `epa-mobile-ghg`

###### 直接排放至淡水的硝酸根（`nitrate_surface_water`）

仅用于已核实的淡水直排口及单独识别的硝酸根。将有代表性的浓度与实际排放体积配对。必要时按硝酸根与氮的摩尔质量比换算硝酸态氮。硝酸盐加亚硝酸盐合计或总氮不得当作硝酸根，也不得重复已列覆盖。

- 选定流：直接排放至淡水的硝酸根
- 流属性/单位：质量 / 千克
- 数量规则：直接排放的硝酸根离子净质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_water_exits`
- 来源：`ea-biowaste-emissions`, `andersen-2010-garden-inventory`, `epa-method-3000`

###### 场内柴油设备排放的生物源二氧化碳（`diesel_biogenic_co2_air`）

仅用于有证据的生物源尾气部分。核实实际燃料混合比例及生物源碳基准。采用互不重叠的碳量，将化石源与生物源部分同一总二氧化碳量核对。 仅用于有记录且可归属合格处理路线的发动机与区段。

- 选定流：场内柴油设备排向空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气生物源二氧化碳千克数除以合格来料批组千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_engine_activity`
- 来源：`epa-mobile-ghg`；`ipcc-mobile-combustion-2006`

###### 场内柴油设备排放的甲烷（`diesel_ch4_air`）

采用源项专项甲烷测量数据，或采用与实际发动机、燃料和工况匹配的活动量及因子。尾气与非燃烧释放分开。 仅用于有记录且可归属合格处理路线的发动机与区段。

- 选定流：场内柴油设备排向空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气甲烷千克数除以合格来料批组千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_engine_activity`
- 来源：`epa-mobile-ghg`；`ipcc-mobile-combustion-2006`

###### 场内柴油设备排放的氧化亚氮（`diesel_n2o_air`）

采用源项专项氧化亚氮测量数据，或采用明确覆盖该发动机和工况的相容因子及活动量。MOVES 非道路结果不包含氧化亚氮。未覆盖的量保持待核。 仅用于有记录且可归属合格处理路线的发动机与区段。

- 选定流：场内柴油设备排向空气的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气氧化亚氮千克数除以合格来料批组千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_engine_activity`
- 来源：`epa-mobile-ghg`；`ipcc-mobile-combustion-2006`；`epa-moves6-overview-2026`

###### 场内柴油设备排放的一氧化碳（`diesel_co_air`）

采用涵盖实际发动机控制装置、冷态或暖态及负载的物种专项尾气证据。其他一氧化碳来源另计。 仅用于有记录且可归属合格处理路线的发动机与区段。

- 选定流：场内柴油设备排向空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气一氧化碳千克数除以合格来料批组千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_engine_activity`
- 来源：`epa-moves6-overview-2026`；`epa-nonroad-ci-exhaust`

###### 场内柴油设备排放的以二氧化氮计的氮氧化物（`diesel_nox_air`）

仅用于有明确相容的二氧化氮当量质量基准的尾气氮氧化物合计值。不得据此代替单独的二氧化氮排放，也不得与同一尾气覆盖范围内的一氧化氮或二氧化氮相加。采用组分报告时，按实测或经核实的单独物种及互不重叠的范围列示。 仅用于有记录且可归属合格处理路线的发动机与区段。

- 选定流：场内柴油设备排向空气的以二氧化氮计的氮氧化物
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气以二氧化氮计的氮氧化物千克数除以合格来料批组千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_engine_activity`
- 来源：`epa-moves6-overview-2026`；`epa-nonroad-ci-exhaust`

###### 场内柴油设备排放的二氧化硫（`diesel_so2_air`）

采用二氧化硫实测值，或采用实际燃料硫含量及具有证据的硫转化和控制覆盖相匹配的方法。燃料购入量或限值不能确定二氧化硫排放量。 仅用于有记录且可归属合格处理路线的发动机与区段。

- 选定流：场内柴油设备排向空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气二氧化硫千克数除以合格来料批组千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_engine_activity`
- 来源：`epa-moves6-overview-2026`；`epa-nonroad-ci-exhaust`

###### 场内柴油设备排放的粒径不大于 2.5 微米的尾气颗粒物（`diesel_pm25_air`）

仅采用具有相容空气动力学粒径截点及可过滤或可凝结基准的实测或建模尾气 PM2.5。记录相关的后处理与再生，排除磨损和再悬浮。粒径重叠部分及已经分列的组分不得重计。 仅用于有记录且可归属合格处理路线的发动机与区段。

- 选定流：场内柴油设备排向空气的粒径不大于 2.5 微米的尾气颗粒物
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气粒径不大于 2.5 微米的尾气颗粒物千克数除以合格来料批组千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_engine_activity`
- 来源：`epa-moves6-overview-2026`；`epa-nonroad-ci-exhaust`

###### 堆肥物料搬运排入室外空气的可过滤 PM10（`compost_handling_filterable_pm10`）

使用适用破碎、翻堆或筛分在实际控制后排入室外的非尾气可过滤 PM10 实测或有证据的质量。报告前核对重叠的生物工艺、无组织、有组织和尾气监测。分开截留粉尘与实际废物转交；仅有作业人员暴露、臭气或环境生物气溶胶计数时保留排放量缺口。总颗粒物不得代替，不得叠加包含关系的粒径范围。

- 选定流：堆肥物料搬运排入室外空气的非尾气可过滤 PM10
- 流属性/单位：质量 / kg
- 数量规则：归属的搬运室外可过滤 PM10 千克数除以合格来料批组千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_control_media_and_air`
- 来源：`ea-biowaste-emissions`；`sepa-composting-bat`；`epa-method-201a`

###### 堆肥处理或废气控制排放的硫化氢（`compost_process_hydrogen_sulfide_air`）

仅在已查明实际工艺出口或有单独证据的无组织排放时报告物种质量。覆盖最终控制后排气、量化的旁通及不重叠的无组织源。控制设施入口样、臭气读数或总硫测量不能确定硫化氢排放量。

- 选定流：堆肥处理和废气控制排向空气的硫化氢
- 流属性/单位：质量 / kg
- 数量规则：归属的实际排向空气硫化氢千克数除以合格来料批组千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_control_media_and_air`
- 来源：`ea-biowaste-emissions`；`sepa-composting-bat`

###### 直接排放至淡水的溶解性铵离子（`ammonium_surface_water`）

仅用于已核实的可归属淡水直排口、代表性样品及相匹配水量。仅按实验室支持的离子专项分析基准报告溶解性 NH4+。若确认为铵态氮，以氮基换算为离子质量。合计的氨氮或总氨态氮可能同时含有 NH3 与 NH4+，不能确定铵离子质量。 排除转交管网接收方和槽车转交的液体。

- 选定流：排入淡水的溶解性铵离子
- 流属性/单位：质量 / kg
- 数量规则：已核实的直接排入淡水的溶解性铵离子千克数除以合格来料批组千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_water_exits`
- 来源：`ea-biowaste-emissions`；`iso-14911-dissolved-cations`

###### 直接排放至淡水的亚硝酸根（`nitrite_surface_water`）

仅用于已核实的可归属淡水直排口、代表性样品及相匹配水量。采用实验室分辨出的亚硝酸根及其化合物或亚硝态氮基准。硝酸盐加亚硝酸盐合计及总氮本身不能确定亚硝酸根。任何重叠的合计交换不得再列已单独核算的溶解态氮覆盖。 排除转交管网接收方和槽车转交的液体。

- 选定流：排入淡水的亚硝酸根
- 流属性/单位：质量 / kg
- 数量规则：已核实的直接排入淡水的亚硝酸根千克数除以合格来料批组千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_water_exits`
- 来源：`ea-biowaste-emissions`；`epa-method-3000`

###### 直接排放至淡水的以 PO4 计的溶解性正磷酸盐（`orthophosphate_surface_water`）

仅用于已核实的可归属淡水直排口、代表性样品及相匹配水量。采用相容分析方法识别的溶解性正磷酸盐，保留过滤及测定基准。仅将已识别的该部分由 P 换算为 PO4 当量质量。不得以总磷或不匹配的溶解反应性磷数据等同处理。PO4 是分析报告基准，并不设定水中离子形态。 排除转交管网接收方和槽车转交的液体。

- 选定流：排入淡水的以 PO4 计的溶解性正磷酸盐
- 流属性/单位：质量 / kg
- 数量规则：已核实的直接排入淡水的以 PO4 计的溶解性正磷酸盐千克数除以合格来料批组千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_compost_water_exits`
- 来源：`ea-biowaste-emissions`；`epa-method-3000`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_direct` | 共用资产及作业 | 优先按场址原始记录直接归属。共用设备采用分表能耗或经验证的活动量与强度。确属共用的区域或水系统采用相应期间有记录的因果驱动因素，并与总量核对。区分期初或期末库存所属批组、其他处理合同或路线消耗的资源。拒绝无法说明的剩余量或对不同路线按湿重拆分。 | `ea-biowaste-efficiency`, `andersen-2010-garden-inventory` |
| `allocation_outputs` | 已验收堆肥、废物和服务 | 基准情景把可归属的前景负担分配给委托处理服务。单独跟踪实物堆肥的责任主体、验收和法律状态。外部残余物管理仅归属一次，并注明责任主体及模型链接。将证实可销售的堆肥作为联合产品的研究，须说明选定的分配约定和敏感性，并将所有份额与同一基础清单核对。 | `ea-biowaste-outputs`, `ea-compost-resource-framework`, `andersen-2010-garden-inventory` |
| `allocation_no_credit` | 比较或系统扩展研究 | 基准服务清单排除避免填埋、肥料或其他商品替代以及碳储存抵扣。另行报告的情景须有匹配功能、经证实的物料去向、适用规则和唯一的抵扣归属，并排查共产品分配或下游抵扣的重叠。 | `ea-compost-resource-framework`, `andersen-2010-garden-inventory` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | garden_compost_service | 合同、责任和分母 | 进场地磅及验收记录 | 载荷及批组编号；来源；废物类别；毛重与皮重；衡器编号；拒收载荷或剔除量；责任归属；收费或合同条目；日期及授权路线 | 用唯一载荷编号关联经校准的称重票据及验收或拒收凭证；分别保留净质量和例外记录。 | kg | 每次进场载荷及例外 | 已闭合批组的进场记录，包括可追溯的结转载荷 | 单一持证设施及授权处理路线 | 接收状态的合格验收净质量仅计一次，并限于可归属于已凭证闭合批组的原始来料。 | 有效的衡器校准与皮重复核；废物鉴别及责任记录；合同与发票核对。 |
| cp_cohort | garden_compost_service | 完成性、库存和返工 | 处理阶段、库存和水分台账 | 批组谱系；批次及拆分份额；日期；阶段和场址；湿重；有代表性的含水量结果；期初和期末状态；返工及结转标识 | 将操作方处理、筛分及熟化完工记录与来料编号和库存快照关联；记录拆分或混合数量的归属依据。 | kg；水分质量分数；日期 | 每次阶段转移、返工、报告边界及闭合时 | 同一批组的完整实物服务周期 | 可识别的处理周期、储存和处理区域 | 保持内部回流谱系一致；区分未完工及开放库存；仅使用同一物料流的含水率核查干物质平衡。 | 衡器及库存盘点方法；采样日期与覆盖范围；核对后的批次台账及例外签核。 |
| cp_disposition | garden_compost_service | 堆肥验收及所有受管理产出 | 称重放行、实际使用或交接记录 | 谱系；物料身份；质量或体积及基准；完工凭证；产品或废物决定；首个接收方、去向、验收日期和证据；获授权主体；权属 | 将每笔放行发运或经授权的内部使用交接与接收确认、合法资格凭证及废物转移记录核对。 | 按交换记录 kg 或 m3 | 每次去向确认、拒收或退回 | 同一批组截至首次去向获接收和残余物转移 | 设施发运边界或实际经授权的内部使用交接 | 分别按法律状态、数量和去向跟踪已验收堆肥产品、放行的废物堆肥、拒收物及废水。闭合证据变化且验收被撤回时恢复开放状态。 | 签署的放行和接收凭证；许可或产品状态文件；库存及数量对账。 |
| cp_resources | garden_compost_service | 可归属资源和共用作业 | 仪表、库存、供应商及设备使用记录 | 仪表编号及读数；账单周期；购入量；燃油用量或退回量；库存变化；设备活动；驱动因素及份额 | 通过处理、搬运、储存和控制设施日志核对实测量及账单量；分开记录外购、内部循环和排出水流路径。 | 按交换记录 kWh、kg、m3 | 每次计量区间、加油或可追责的转移 | 同一批组的全周期，记录共用期间的日期和归属 | 适用资产，包括共用设备与控制设施 | 优先拆分可直接归属用途，经审计的分摊仅用于剩余总量。 | 计量与发票核对；换算时保留柴油等级和密度记录；驱动因素和剩余量凭证。 |
| cp_emissions | garden_compost_service | 直接排放及测量覆盖 | 场址排放清单和监测记录 | 物质及来源；点源或无组织源；阶段；有效时间和面积或气液载流量；背景；浓度或通量；边界排放路径；检出限和定量限；覆盖范围及不确定性 | 将过程、储存及控制监测与实际出口核对；使用有代表性的实测活动量，记录外推方法、覆盖范围与不确定性。区分直接排放、排入下水道、槽车运出液体与内部循环。 | 各物质以 kg 计；载流量以 m3 计 | 每次监测期间、排放、重要事件或代表性监测活动 | 所有相关阶段及期间，包括已测及未测时段 | 识别的源、空气受体或液体出口 | 来源统计窗口不得重叠；求和前核对点源和无组织源或全场估计；区分无该项、低于检出、估计和未测。 | 校准与空白；背景对照；检出限；积分方法、采样范围及偏差记录。 |
| cp_compost_engine_activity | garden_compost_service | 发动机工况、供油和尾气 | 设备运行记录、库存和领用记录、燃料与控制规格、源项测试或模型证据 | 源项及发动机类别、功率及型号年份、运行做功或时间、启动和怠速或负载工况、适用的控制及再生、品级掺混及硫含量、收货及可用库存、储罐或发动机表计、非燃烧损失及实际去向、批组和任务、采用的因子及全使用覆盖 | 将实际运行归属合格处理。记录表计边界，核对库存与发动机实际燃烧。使实际发动机类别及工况与源项模型相符，包括控制及燃料影响。核对共用设备池并分开其他工况。 | L、kg、h、kWh | 每个工况、燃料交付及库存区间 | 闭合批组的全部有关周期 | 前景设施及有记录的共用设备 | 每 1 kg 参考流 | 发动机及控制装置标识、经校准的表计、注明版本的因子或源项测试、损失或退回证据、共用池归属 |
| cp_control_media_and_air | garden_compost_service | 废气控制物料、工艺和非尾气排放 | 控制工单及滤料记录、采样及全场监测记录、废物接收凭证 | 路线、阶段、批组、滤料和药剂身份、等级及计量或领用净量、使用寿命及更换、授权接收方、设备及控制装置、运行或旁通状态、气体流量及参比状态、源项和物种基准、相容质量或浓度及通量、暴露面积与时期、不确定性 | 追踪实际正常及异常控制工况。核对新增供给及更换，区分截留或经过处理的内部流、最终控制后出口和旁通排放，并按实测覆盖份额归属共用设备。 | kg、mg/m3、m3、h 和相容通量单位 | 每次物料领用或移交及代表性排放区间 | 覆盖闭合处理批组相关阶段的可比源项 | 工艺区、废气处理出口及有证据的实际室外路径 | 每 1 kg 参考流 | 有记录的滤料及实际去向、同期控制及源项测量、适用的示踪或其他有效扩散方法、方法适用限度及已识别共存源覆盖 |
| cp_compost_water_exits | garden_compost_service | 水资源和液体控制、移交及直接排放 | 水源表计、工艺与雨水流向图、库存计量、储水池及控制日志、转交及排口凭证 | 新增水源数量、已测来料及堆肥含水、污染雨水径流收集或清洁雨水、液体库存、内部回用、加药和冷凝液或渗滤液路径、接收方及批次、确认的排口及环境介质、实际排放体积、分析基准及采样区间 | 按水源、实际路径、批组与阶段核对用水。区分控制液、渗滤液、单独清洁雨水及设施其他废水。代表性样品与同期的实际排放量配对。按实际需要核查校准、采样覆盖和密度。 | m3、kg、mg/L | 各流向及库存区间、实际交付、排放或采样期 | 覆盖闭合批组并记录水量与分析监测重叠区间 | 设施控制与排水路径、接收或排放界面，按实物流归属覆盖路线 | 每 1 kg 参考流 | 表计与数量核验、有效接收方或环境介质证明、源项隔离及含检出限和不确定性的分析质控 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| eligible_closed_mass | garden_compost_service | 对每次载荷以毛重减去经核验的皮重，排除拒收载荷。实测不合格投入每笔只扣减一次。汇总已闭合批组对应的剩余原始接收状态质量。使用有凭证的拆分称重或经验证的可追溯份额；分母排除未解决的拆分及未完工或未获接收的库存。 | cp_intake; cp_cohort; cp_disposition | 已闭合批组中以 kg 计的正值原始合格来料质量 | `ea-biowaste-acceptance`, `ea-biowaste-outputs` |
| compost_fuel_supply_exhaust_basis | garden_compost_service | 按期初可用库存、收货和转入核对期末库存、未用退回和转出、实际燃烧及有独立证据的未燃烧损失。体积换算质量时采用与品级相容的实测或核实密度。只有在排除未燃烧排液、内部退回、旁通或回流后证实与该基准相同，才可用计量供给或领用量表征实际燃烧量。仅上游供应量为可归属燃烧量加有证据的可归属未燃烧损失，损失仅计一次。分列损失去向，分开其他批组及未解释差额。各物种采用归属实测尾气质量，或将换算后的相容活动量乘匹配因子。按燃料因子采用实际燃烧量，按时间因子采用所覆盖工时，按功因子采用有证据的发动机做功。匹配实际设备、源项类别、燃料与控制，以及适用启动、负载与怠速工况。记录密度或热值换算，按同一尾气碳基准核对化石源及生物源二氧化碳，排除设备全使用数据集已计的供油及尾气。 | 已核对燃料量、阶段与设备台账、排放实测或适用的发动机和物种因子、品级和控制及所链接数据集范围 | 归属上游燃料原始千克数，单列实际已燃烧量或相容活动量，及按物种或相容合计项划分的直接尾气千克数 | `ipcc-mobile-combustion-2006`, `epa-mobile-ghg`, `epa-moves6-overview-2026`, `epa-nonroad-ci-exhaust` |
| resolve_compost_air_and_control_material | garden_compost_service | 追踪实际装填或使用物料，排除库存、内部调拨及未用退回。将有记录的新料供应及接收方实测废料质量按有日期的滤料使用期和可证实的处理工况分配。记录已装填或留存等候换料的库存。购买或废物交付只记一次，仅计入实际计量并获接收的输出。工艺甲烷、氧化亚氮、生物源二氧化碳、氨及有证据的硫化氢按匹配净通量乘排放面积及时长，或最终排口实测浓度乘同一基准的排出气体体积，换算成千克。计入控制设施实际生成或转化的组分及实测旁通。仅加总独立验证且不重叠的无组织排放。全场结果可以替代其完整覆盖的路径一次，或有证据时按源分解。分开发动机尾气、截留和生物工艺排放。搬运 PM10 使用控制后相容的空气动力学粒径与可过滤基准及同况排放量，或经单独验证的无组织方法。方法 201A 不用于含水滴气体。记录实测及估算窗口、删失结果及未解决的源项归属。 | 运行阶段及捕集与控制矩阵、代表性源试验与校准体积或验证后净通量、相容分析及粒径基准、滤料药剂和废物交付记录 | 按物种、路径及覆盖分列的归属空气排放原始千克数，另列新料与获接收废物质量 | `ea-biowaste-emissions`, `sepa-composting-bat`, `fredenslund-2026-garden-emissions`, `epa-method-201a` |
| reconcile_compost_liquid_paths | garden_compost_service | 按相匹配的时期及存水分区，将期初游离水加新增供水、收集接触径流与来料或控制过程净析出液体，与期末库存、施用、转交及有证据的蒸发、截留水分或直接排放核对。合并各分区时抵消内部流动。将分隔的清洁雨水径流及与合格路线无关的水单列。排水或控制系统共用时，采用实测或有依据的可归属份额。将有接收凭证的槽车转交、管网交付及直排列为互不重叠的实际去向。混合批次按核实的废物身份计一次。对最终实际直接排入淡水的情况，用代表性的流量加权浓度或验证过的事件浓度乘相匹配的实际排放体积 m3。以 mg/L 表示的浓度换算为千克时再除以 1,000。仅在已分辨的物种采用 N 或 P 基准报告时采用相容的质量比换算。保留报告基准，不以合计氮、总氨、总磷或许可限值推定物种。对存在重叠的分析合计与其组成物种采用一种计量表征，已单列组分时保留合计量作为证据。保留删失数据和未测覆盖。 | 实物排水及留存路径图、计量水量及储罐库存、批组与控制工况、已核实的转交量、实际接收介质与同一时段的物种分析 | 按管理液体路径划分的归属原始立方米数，按相容直接排放组分及接收介质分列的原始千克数，以及库存与未解释差额台账 | `ea-biowaste-emissions`, `ea-biowaste-efficiency`, `sepa-composting-bat`, `epa-method-3000`, `iso-14911-dissolved-cations` |
| align_exchange_amounts | garden_compost_service | 将各项匹配且可归属的交换量除以同一已闭合批组的正值合格来料质量，保留分子交换单位。计入可归属于合格批组的范围内搬运和拒收处理负担，分母排除不合格物料。 | cp_intake; cp_cohort; cp_disposition; cp_resources; cp_emissions 及各源项专项计算的归属原始数量 | 每 1 kg 参考流的归一化清单 | `ea-biowaste-efficiency`, `andersen-2010-garden-inventory` |
| reconcile_stock_and_water | garden_compost_service | 按批组及状态关联期初库存、收料、处理转移、放行和期末实测库存。对于成对测量，湿重乘以一减去实测湿基含水率，得到干物质。分别记录补充水、内部循环、蒸发证据及运出或排放液体。披露未解决的质量或元素平衡残差及其不确定性；不得将残差计入排放或储存抵扣。 | cp_cohort; cp_disposition; cp_resources; cp_emissions | 湿重台账、可取得的干物质或元素平衡、闭合残差及不确定性 | `ea-biowaste-efficiency`, `andersen-2010-garden-inventory` |
| integrate_direct_emissions | garden_compost_service | 将实测物质净通量按对应面积及观测时段积分，或将浓度与同一期间相容的实测载流量结合。传播采样、覆盖和外推的不确定性。估算未覆盖时段时使用经验证且相容的方法，另行披露输入。若结果按碳质量或氮质量列示，使用记录的化学计量关系换算为化合物质量。 | cp_cohort; cp_emissions | 按排放路径划分的各物质质量及覆盖范围和不确定性 | `ea-biowaste-emissions`, `fredenslund-2026-garden-emissions`, `andersen-2010-garden-inventory` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_linkage | 合格性及完工 | 证明已闭合批组质量为正，每次载荷有唯一进场凭证并可追溯至实际获接受的去向。单凭许可证、付款、设计产能或送货单均不足以证明。 | 对应的合同与许可证；进场称重；批次完工和签收凭证。 |
| dq_matched_coverage | 清单代表性 | 按整个批组窗口匹配分子和分母，包括可归属的期初库存和返工。分别归属前序或后序批组的负担。 | 批组日期、跨期库存、活动归属、监测日历和期间偏差记录。 |
| dq_environment | 环境代表性 | 按场址、状态和季节记录气候相关空气排放及每条重要排放路径的观测部分和建模部分。记录仪器、不确定性和缺测源；依据有凭证的现场设计或其他证据说明所声明的无该项。 | 监测与排放记录，估计值的验证与适用性，控制状态和例外台账。 |
| dq_denomination | 测量不确定性 | 记录经校准的质量测量精度、实测杂质或有依据的拆分归属、适用时的水分不确定性及归一化清单继承的不确定性。对照现场记录核对跨边界和内部回流量。 | 校准及水分采样记录；库存与拆分差额；计量或发票核对。 |

现场研究观察到开放式园林绿废堆肥产生甲烷和氧化亚氮，并表明结果对采样和场址覆盖敏感，因而需要采用实测证据或证实与批组匹配的证据。使用这些研究前须核查全场边界、库存、分母及控制条件与声明的闭合批组是否一致。所引资料未提供适用于本参考流的可直接移用默认量或跨路线定量范围。

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validation_scope` | 适用性与身份 | 来料或路线不合格时拒用本规则。要求记录许可活动、来料分类、实际场址与参与方、服务收费、独立责任归属及已完成的授权去向。分别识别服务产出、废物来料与实物堆肥产出。 | `unsd-cpc-3-0-notes`, `ea-biowaste-acceptance`, `ea-biowaste-outputs` |
| `validation_cohort` | 分母与归属 | 拒绝零质量或负质量、重复票据、无法核实的混合来料份额、使用堆肥产率或开票总量或不匹配吞吐量的归一化。对照同一正值闭合批组分母核对每笔分子，并验证去向和库存平衡。 | `ea-biowaste-acceptance`, `ea-biowaste-efficiency`, `andersen-2010-garden-inventory` |
| `validation_fate` | 废物、产品和液体 | 核实独立产品状态证据或授权废物去向及实际接收。检查单独管理的物料和废水仅计一次；在研究范围内将实物交接链接至接收过程，将实际环境排放列为排放流。 | `ea-biowaste-outputs`, `ea-compost-resource-framework`, `ea-biowaste-emissions` |
| `validation_coverage` | 模型局限 | 标明身份与测量缺口。重大排放、控制、数量或其代表性证据缺失时，标记校验不完整。要求数据资料完整、分配因果依据可核验、情景边界明确。拒绝将未知默认为零、重复核算场内用能或排放，以及基准情景使用避免负担抵扣。 | `ea-biowaste-emissions`, `ea-biowaste-efficiency`, `fredenslund-2026-garden-emissions` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 通过资格核验后，此已完成处理服务可作为 `secondary_dataset` 或 `background_dataset`。 |
| downstream_use | 在设施验收边界仅链接一次处理服务；通过相应独立交换连接另行建模的收集、运输、残余物处置及下游堆肥使用。 |
| allowed_use | 日期和地理具有代表性，且来料、好氧处理路线、环境控制及首次获接收去向基准相同并有证据。 |
| excluded_use | 不明或混合来料处理、仅收料或分选、厌氧与填埋路线、商品堆肥产品、堆肥使用以及其他场址的通用排放因子。 |
| required_metadata | 场址、期间、许可证及活动、地区、收费服务及责任、合格废物代码或等效记录、开放或封闭路线、采集基准和库存台账、完工及去向、产品状态决定、分配和独立运输或处置链接。 |
| required_quality_disclosure | 按物质和路径区分的监测完整度、身份缺口、校准及实测和估算数量、对应批组及结转、库存和平衡不确定性、水能耗及排放的覆盖范围，以及排除的下游情景。 |
| update_trigger | 来料合格条件、许可活动、控制或监测或季节覆盖、吞吐归属、物料去向、分配依据或数据集身份发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-notes | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=516 | CPC 3.0《解释性说明》第 516 页；同类生物废物处理的较窄范围。 |
| sefton-composting-award | official_guidance | https://modgov.sefton.gov.uk/documents/s124914/Green%2BWaste%2BComposting%2BContract%2BExtension%2B202627.pdf | 塞夫顿内阁报告第 1 至 2 节；2019 年授予 SED、独立园林绿废堆肥处理及按吨收取进场费。 |
| lancashire-composting-award | official_guidance | https://www.sell2wales.gov.wales/search/show/search_view.aspx?ID=JUN628558&catID= | 兰开夏郡议会 UK6 订单授予公告，采购编号 ocds-h6vhtk-06b787；有偿服务范围及分类绿废来料。 |
| lancashire-composting-payment | official_guidance | https://payments-transparency-register.supplier-information.find-tender.service.gov.uk/Home/Details/30ce249e-3686-468c-95b4-9b0ae8a37b8a | 英国付款登记册，兰开夏郡第 6 号合同；向 Resource Recycling Solutions 支付接收与堆肥服务费用。 |
| ea-hightown-permit | standard | https://assets.publishing.service.gov.uk/media/5a82d183ed915d74e3403b9b/Application_Bespoke_-_Issue_Notice.pdf | 英国环境署许可证 EPR/MP3135DF 附表 1 与表 S2.2；SED 场址许可、纯植物类别及处理范围。 |
| ea-iron-house-permit | standard | https://assets.publishing.service.gov.uk/media/68aedc8fbceafd8d0d96a205/Application_Variation_V005_-_Notice_Issued_-_19.08.2025.pdf | 英国环境署许可证 EPR/QB3036RB/V005 表 S2.2；Resource Recycling Solutions 的开放式路线及纯植物类别。 |
| ea-biowaste-acceptance | official_guidance | https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/6-waste-pre-acceptance-acceptance-and-tracking | 英国环境署关于持证生物处理设施验收、称重及物料追踪凭证的指导。 |
| ea-biowaste-treatment | official_guidance | https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/8-waste-treatment | 英国环境署关于识别获许可好氧处理工艺及证明完工的指导。 |
| ea-biowaste-outputs | official_guidance | https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/9-outputs | 英国环境署关于产出追踪、产品状态和不合规格物料的指导。 |
| ea-compost-resource-framework | official_guidance | https://www.gov.uk/guidance/compost-from-waste-resource-framework | 英国环境署关于核实分类废物制堆肥何时可在英格兰取得产品状态的框架。 |
| ea-biowaste-emissions | official_guidance | https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/11-emissions-control | 英国环境署第 11.1–11.2、11.6–11.8 及 11.12 节，涉及路径清单、生物滤池、控制材料及有组织、无组织、转交和环境直排监测。 |
| ea-biowaste-efficiency | official_guidance | https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/12-process-efficiency | 英国环境署关于水、能源、物料及残余物实测量与平衡的指导。 |
| andersen-2010-garden-inventory | literature | https://journals.sagepub.com/doi/10.1177/0734242X09360216 | 奥胡斯园林绿废设施前景生命周期清单；支持柴油、电力与质量及物质平衡计量，仅对应案例场址。 |
| fredenslund-2026-garden-emissions | literature | https://orbit.dtu.dk/en/publications/methane-and-nitrous-oxide-emission-factors-from-full-scale-garden/ | DOI 10.1177/0734242X261424609 的研究摘要。说明采用示踪法得到全场甲烷量，并利用实测通量罩比值推导氧化亚氮。用于方法覆盖核查，排放量须有场址证据。 |
| ipcc-mobile-combustion-2006 | official_guidance | [IPCC《2006 年国家温室气体清单指南》第 2 卷第 3 章第 3.2.1 和 3.3.1 节](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | 按实际源项及活动基准给出道路和非道路温室气体方法。本 PCR 不选用默认因子。 |
| epa-mobile-ghg | official_guidance | [美国环保署，《移动燃烧源直接排放》，第 2.1–2.4 节及第 4 节](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | 道路及非道路二氧化碳、甲烷和氧化亚氮方法、生物源碳与实测活动，以及燃料购入与燃烧量对账。 |
| epa-moves6-overview-2026 | method_factor | [美国环保署，《MOVES6 概述》，EPA-420-R-26-005，表 1-1、第 3.1–3.3 和 4.1 节](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | 说明各模型的污染物与排放源覆盖，区分行驶、启动和怠速。非道路氧化亚氮须采用其他相容证据。不移用示例地区或车队的排放率。 |
| epa-nonroad-ci-exhaust | method_factor | [美国环保署，《MOVES3.0.2 非道路压燃式发动机尾气和曲轴箱排放因子》，第 2 节及第 4–6 节](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | 说明非道路发动机功率、年份、控制装置、适用污染物及活动基准。须证实因子适用性及版本方可使用。 |
| sepa-composting-bat | official_guidance | [苏格兰环保署《堆肥最佳可行技术指南》，第 3.6.1–3.6.2、4.7–4.8 节](https://www.sepa.gov.uk/media/163328/bat_for_composting.pdf) | 说明堆肥设施使用包括树皮在内的生物滤料、废气调理、抑尘、维护及排水。不提供合格场址数量或预设设施配置。 |
| epa-method-201a | method_factor | [美国环保署《方法 201A：固定源 PM10 和 PM2.5 排放测定》，第 1–3 节](https://www.epa.gov/sites/default/files/2019-08/documents/method_201a_0.pdf) | 定义可过滤颗粒粒级及源测试限用条件，包括含水滴排气。该方法不量化无组织源。 |
| epa-method-3000 | method_factor | [美国环保署方法 300.0 第 2.1 版《离子色谱法测定无机阴离子》，第 1 节及第 7 节](https://www.epa.gov/sites/production/files/2015-08/documents/method_300-0_rev_2-1_1993.pdf) | 区分硝酸根、亚硝酸根和正磷酸盐，明确 N 或 P 报告基准。核查实际方法与基质适用性，不据此推定排放。 |
| iso-14911-dissolved-cations | standard | [ISO 14911:1998《水质 离子色谱法测定溶解性阳离子》，公开范围](https://www.iso.org/standard/25591.html) | 公开说明将溶解性 NH4+ 列为水及废水的分析物。依据场址记录核实所用方法及覆盖。 |
