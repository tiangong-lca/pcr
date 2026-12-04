---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.general-waste-collection-services-other
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 商店和办公场所混合剩余废物定期收集服务

## 1. 范围与适用性

本规则适用于有偿定期收集普通非住宅零售和办公场所已按约定摆放在垃圾桶中的一种申报非危险混合一般剩余废物流。收运方在登记的垃圾桶处接管废物，以柴油收集车运至首个有权接收该类废物的设施。接收方核对进场称重记录并确认接管后，方可认定服务完成。合同可以包含其他服务，但须分别取得适用的收运计划、交接和截至该交接点的资源用量证据。

CPC 3.0 将非住宅场所定期或灵活开展的一般废物收集归入 94239。本规则覆盖其中具有明确场所范围的定期桶装收运路线。克劳利的授标记录证实商业场所垃圾桶和容器的合同收运。苏伊士在克劳利提供商业收运服务，其超市案例也表明一般废物有既定服务计划，且与厨余垃圾和干式可回收物分开收集。唐卡斯特报告苏伊士按商业协议收集议会楼宇的一般废物，住宅、街道和厨余废物收集为不同服务。萨里在原苏伊士收运合同期内记录了办公室的一般废物垃圾桶。这些案例证实该类服务存在。研究须确认本路线实际纳入的场所、废物流、车辆和接收方。当地名称如苏伊士指南中的“混合城市废物”（20 03 01）描述的是废物流。产废场所的用途须以合同和收集名册确认。

排除住户及其他住宅场所的一般废物收集（94231）、非住宅专门可回收物收集（94229）、单独收集的厨余垃圾、危险或医疗废物收集、街道清扫和散落垃圾收集、大件废物临时收运、工业生产残余物以及混合用途场所中的住宅份额。排除垃圾桶摆放前的废物产生及场内贮存，以及首次接收后的废物预处理、贮存、归集、分拣、后续运输、回收和处置。混合用途地址只有在零售或办公用垃圾桶能够单独识别、且称重能够支持非住宅份额时，才可纳入对应份额。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.general-waste-collection-services-other |
| classification_refs | CPC 3.0 94239，其他一般废物收集服务。本规则覆盖其中较窄的定期商业收运范围。 |
| covered_products | 普通非住宅商店和办公场所混合剩余废物的有偿定期桶装收集服务，至首个有权接收的设施完成称重接收。 |
| excluded_products | 住宅、街道、专门可回收物、单独厨余、危险和医疗废物收集，以及接收后贮存、分拣、处理和处置。 |
| representative_product | 以首个接收方实际接收的合格客户废物净质量计量的一项服务产出。 |
| production_route | 定期垃圾桶提升和车载压实、路线运输，以及称重和接收凭证相互匹配的交接。 |
| market_state | 按收运合同开展，具备可识别的客户、收运方和有权首次接收的设施。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对一种申报的一般商业混合剩余废物完成定期收运服务。 |
| How much | 在首个有权接收的设施称重并接收的合格客户废物净质量为 1 千克。 |
| How well | 定期收集记录须关联适用商店或办公场所的垃圾桶、车辆载荷、范围内废物描述，以及接收方确认接收和接管的记录。 |
| How long or cycle | 一次从收集到接收的完整周期，以申报期间内相互匹配的路线、进场验收和资源记录归一化。 |
| reference_flow_link | `collection_service` |

| 字段 | 值 |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | 商店和办公场所混合剩余废物定期收集服务 |
| Reference flow property | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | 辖区和报告日期, 纳入的场所类型和商业收运计划, 垃圾桶及车辆配置, 申报废物描述及适用的当地代码, 收集时和首次接收时的保管责任, 验收及皮重测定方法, 路线资源归属和异常情况 |

千克衡量已完成的收集功能。客户废物应独立记录为废物交接，即使收运方和接收方属于同一企业亦如此。质量属性及以千克为参考单位的单位组支持本计量基准。适用的天工服务流须独立核实身份。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | 参考服务产出 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 采用按接收时状态计量的验收净质量。总重和实测皮重须匹配同一载荷及设备配置，也可采用可追溯的直接净重称量。核对总重及皮重记录之间人员、设备、燃料或其他非废物质量的任何变化。 |
| `stream_mass` | 接收称重票据的合格份额 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 仅在票据净重仍包含不合格、拒收及收运方添加物时，分别扣除已单独确认的质量。保留已属于合格废物流的客户垃圾袋质量。净废物质量须排除周转容器及车辆内非废物物品。 |
| `source_mass_units` | 称重记录及质量清单 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 1 吨换算为 1,000 千克。保留原始计量单位、仪器分辨率及时间戳，以收到时的含水状态为基准。额定桶容、装填度、假定密度和计划提桶次数不能代替验收称重。 |
| `route_fuel_mass` | 按升记录的柴油消耗 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 采用与体积计量基准相适应的、有凭证的密度，保留供应方或仪表已进行的温度修正。保存原始升数、油品规格及密度证据。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 合格混合剩余废物已按约定摆放在签约商店和办公场所收集点的已识别周转垃圾桶中。 |
| starting_condition_role | 客户废物，按计划装车时由收运方接管。 |
| product_classification_scope | 一种申报非危险商业剩余废物的定期有偿收集。 |
| recursive_input_rule | 将客户废物作为独立实物交接记录。同一收集、载荷或运输路段不再连接一项同类上游收集服务。 |
| upstream_dataset_requirement | 对实测燃料及收运方物料投入连接相匹配的上游供应数据。分包收运路段独立计量时，采用同一边界的前景数据。 |
| disclosure | 说明客户、收运方和接收方的角色，发车和收尾路线，垃圾桶和耗材由谁提供，称重交接点，后续设施作业的排除，以及未解决输入和异常。 |

### 收运边界规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `dispatch_and_pickup` | 范围内服务周期 | 纳入可归属的发车调位、计划站点作业、提升、压实、站间行驶和载货运输。同一车辆能源边界内纳入怠速、等待、提升和压实负荷。将实际未收集站点及重访关联至原计划路线。 | `unsd-cpc-2025`, `suez-retail-schedule`, `uk-cma-ci-collection-2022` |
| `first_accepted_gate` | 接收交接 | 纳入为接收检查及向接收方交付所需的作业。计量首个有权接收设施确认接收的载荷，如卸料后配对称重确定皮重，则纳入该次称重。交接后设施用电、堆存、分拣、重新装载、处理和处置均排除。拒收或隔离待验不构成接收。 | `ea-waste-intake-2023`, `defra-waste-duty` |
| `return_and_exceptions` | 收运路段及异常 | 若有记录的空车收尾路段由该收运周期导致，则将其归入该周期。分开记录为其他服务或后续接收设施作业执行的行程。拒收载荷如随后完成首次有权接收并可追溯至同一批次，只计一次。保留所有可归属尝试实际发生的行驶、怠速燃料和返程，包括未成功的尝试。 | `defra-waste-duty`, `ea-waste-intake-2023` |
| `operator_inputs` | 收运方提供的耗材和资产 | 核算收集及现场即时清理所实际消耗的耗材，并记录有凭证的去向。已到位的客户垃圾桶是场所原有资产。若研究的资本品口径纳入收运方专用垃圾桶或车辆资本品，则记录所有权、实际资产数量、使用寿命和分配方式，并披露任何实质性漏项。 | `belfast-commercial-waste`, `suez-general-waste-2025` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `collection_delivery` | 定期桶装废物收集并送达首次接收点 | required | 有签约非住宅场所名册、一种申报剩余废物流、可归属柴油车活动记录和经核对的进场接收凭证。 | 收集、接管和交付 | `collection_service` |

### 过程：定期桶装废物收集并送达首次接收点（`collection_delivery`）

#### 输入

##### 产品流

###### 道路车辆用柴油（`road_diesel`）

纳入直接建模的车辆行驶、怠速及发动机驱动提升和压实的可归属相符牌号柴油供应。分列实际燃烧和有记录的可归属未燃烧损失，背景采用相容且仅覆盖供应的燃料数据。

- 选定流：道路车辆用柴油
- 流属性/单位：质量 / 千克
- 数量规则：将通过匹配平衡及工况记录核对得到的可归属柴油供应量除以合格验收净千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ipcc-mobile-combustion-2006`

###### 聚乙烯垃圾袋（`polyethylene_sacks`）

仅纳入在收集或即时清理中实际使用的收运方聚乙烯袋。记录未使用的退库数量并核实废袋去向。

- 选定流：聚乙烯垃圾袋
- 流属性/单位：质量 / 千克
- 数量规则：将经领用及退库记录核对的实际可归属袋重除以合格验收净千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`suez-general-waste-2025`

##### 废物流

###### 非危险混合商业剩余废物（`collected_customer_waste`）

按收到时状态记录实际接管的合格客户剩余废物，包括随后在接收点拒收且已计量的合格废物。采用收集点直接称重，或对可追溯去向进行等效实测质量平衡。不得以垃圾桶容量补填缺失质量。

- 选定流：非危险混合商业剩余废物
- 流属性/单位：质量 / 千克
- 数量规则：将收集称重或经核对的实测交接接管量除以合格验收净千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`defra-waste-duty`

#### 输出

##### 产品流

###### 商店和办公场所混合剩余废物定期收集服务（`collection_service`）

本作业产品为完成的收集服务，以首个有权接收设施实际接收的合格客户废物计量。

- 选定流：商店和办公场所混合剩余废物定期收集服务
- 流属性/单位：质量 / 千克
- 数量规则：1 千克
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc-2025`

##### 废物流

###### 非危险混合商业剩余废物（`accepted_customer_waste`）

将已经接收的客户废物流与收集服务产品及废弃入同一载荷的收运方塑料袋分开记录。首个有权接收方在交接点接管。

- 选定流：非危险混合商业剩余废物
- 流属性/单位：质量 / 千克
- 数量规则：将匹配批次已验收的合格客户废物净重除以相同的合格验收净千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-waste-intake-2023`

###### 非危险混合商业剩余废物（`nonaccepted_customer_waste`）

纳入已接管但实际退回或分流至合格首次接收范围之外的非危险客户废物，并登记实际去向。另列证实属于不同废物流的物料，并在异常台账记录未查明的损失。

- 选定流：非危险混合商业剩余废物
- 流属性/单位：质量 / 千克
- 数量规则：将异常后转交或退回的受影响客户废物实测净重除以合格验收净千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-waste-intake-2023`

###### 废弃聚乙烯垃圾袋（`discarded_sacks`）

仅记录实际废弃的收运方塑料袋并列明有记录的去向。废弃入验收载荷时，仅在本行计一次其物理质量，并从接收净重的合格客户份额中扣除。

- 选定流：废弃聚乙烯垃圾袋
- 流属性/单位：质量 / 千克
- 数量规则：将按有凭证去向计量的可归属废弃袋重除以合格验收净千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`defra-waste-duty`

##### 基本流

###### 排入空气的化石源二氧化碳（`fossil_carbon_dioxide`）

记录边界内车辆排入空气的化石源二氧化碳并核算实际燃料中的化石份额。

- 选定流：排入空气的化石源二氧化碳
- 流属性/单位：质量 / 千克
- 数量规则：用匹配活动和因子计算，或直接核实的可归属化石源二氧化碳排放量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ipcc-mobile-combustion-2006`

###### 排入空气的生物源二氧化碳（`biogenic_carbon_dioxide`）

当有凭证的混合燃料含生物源碳时，另行记录其贡献。核实供应商油品规格及碳基准。

- 选定流：排入空气的生物源二氧化碳
- 流属性/单位：质量 / 千克
- 数量规则：用匹配活动和因子计算，或直接核实的可归属生物源二氧化碳排放量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ipcc-mobile-combustion-2006`

###### 排入空气的甲烷（`combustion_methane`）

记录可归属车辆工况的甲烷排放。若要求区分来源，应在建立独立原生身份之前确认。

- 选定流：排入空气的甲烷
- 流属性/单位：质量 / 千克
- 数量规则：用匹配活动和因子计算，或直接核实的可归属甲烷排放量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ipcc-mobile-combustion-2006`

###### 排入空气的一氧化二氮（`nitrous_oxide`）

记录可归属车辆工况的一氧化二氮排放，并考虑实际发动机与尾气控制技术。

- 选定流：排入空气的一氧化二氮
- 流属性/单位：质量 / 千克
- 数量规则：用匹配活动和因子计算，或直接核实的可归属一氧化二氮排放量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ipcc-mobile-combustion-2006`

按接收时状态记录参考服务的前景清单。其他实质性的场址特定投入、直接排放或剩余物应分别记录为经过核实的交换。现有资料无法提供可移用的燃料和耗材用量、收集密度、拒收率或排放量范围。

###### 收运车辆尾气排入空气的一氧化碳（`collection_exhaust_co`）

采用涵盖实际发动机控制装置、冷态或暖态及负载的物种专项尾气证据。其他一氧化碳来源另计。

- 选定流：一氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：可归属排放质量除以合格验收净千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_emissions`
- 来源：`epa-moves6-overview-2026`；`epa-refuse-vehicle-duty`

###### 收运车辆尾气排入空气的以二氧化氮计的氮氧化物（`collection_exhaust_nox`）

仅用于有明确相容的二氧化氮当量质量基准的尾气氮氧化物合计值。不得据此代替单独的二氧化氮排放，也不得与同一尾气覆盖范围内的一氧化氮或二氧化氮相加。采用组分报告时，按实测或经核实的单独物种及互不重叠的范围列示。

- 选定流：以二氧化氮计的氮氧化物，排入空气
- 流属性/单位：质量 / kg
- 数量规则：可归属排放质量除以合格验收净千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_emissions`
- 来源：`epa-moves6-overview-2026`；`epa-refuse-vehicle-duty`

###### 收运车辆尾气排入空气的二氧化硫（`collection_exhaust_so2`）

采用二氧化硫实测值，或采用实际燃料硫含量及具有证据的硫转化和控制覆盖相匹配的方法。燃料购入量或限值不能确定二氧化硫排放量。

- 选定流：二氧化硫，排入空气
- 流属性/单位：质量 / kg
- 数量规则：可归属排放质量除以合格验收净千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_emissions`
- 来源：`epa-moves6-overview-2026`；`epa-mobile-ghg`

###### 收运车辆尾气排入空气的粒径不大于 2.5 微米的尾气颗粒物（`collection_exhaust_pm25`）

仅采用具有相容空气动力学粒径截点及可过滤或可凝结基准的实测或建模尾气 PM2.5。记录相关的后处理与再生，排除磨损和再悬浮。粒径重叠部分及已经分列的组分不得重计。

- 选定流：粒径不大于 2.5 微米的尾气颗粒物，排入空气
- 流属性/单位：质量 / kg
- 数量规则：可归属排放质量除以合格验收净千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_emissions`
- 来源：`epa-moves6-overview-2026`；`epa-refuse-vehicle-duty`

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_first` | 多客户路线及打包收运合同 | 依据派车事件、实测作业活动和库存记录直接归属专用路段、提升作业和耗材。其余共用路线或站点作业采用与该活动有关的实测因果驱动量。共用站点作业可使用作业时长或提升时长。共用运输可使用实测载荷距离或可归属运转时长，但须能代表实际资源使用。每项共用活动以实测总量乘以合格服务的驱动量占全部共用服务驱动量的比例，核对全部分配份额的总量与活动总量相符。披露不确定性，并对实质性份额检验一种合理备选方法。 | `uk-cma-ci-collection-2022`, `suez-retail-schedule` |
| `weighed_stream_split` | 共用接收票据 | 使用有记录的校准桶秤或车厢秤重量、分次称重卸载或其他等效实测质量拆分，并与接收净重核对。完整列出合格、排除、添加和拒收份额，在有证据的秤分辨率范围内说明差异。资源分配驱动量不能用于证明合格质量份额。实质份额未经核实则暂缓出具结果。 | `defra-waste-duty`, `ea-waste-intake-2023` |
| `shared_failure_burdens` | 未服务或拒收的计划作业 | 即使未产出任何合格质量，仍在计划批次内保留可归属的未服务及拒收作业资源消耗。共用失败路段按实际资源驱动量分配至相关收运计划。不相关的绕行和单独签约的补救服务应排除并另立资源记录。 | `ea-waste-intake-2023`, `uk-cma-ci-collection-2022` |
| `no_transfer_credit` | 转交废物和后续处理 | 服务为唯一参考产出。将接管的废物和收运方剩余物单独记录为废物流，并登记去向。客户废物以及后续能源回收、再生利用或处置结果不得分配共产品份额或抵扣。 | `unsd-cpc-2025`, `defra-waste-duty` |
| `no_duplicate_transport` | 车辆作业和分包路段 | 同一路段采用前景耗油、燃料上游生产与直接排放模型，或采用经单独核对并涵盖同等资源的分包过程。明确路段边界和各因子范围。同一实测路段的使用阶段排放、提桶燃料及吨公里运输不能重复核算。 | `uk-cma-ci-collection-2022`, `ipcc-mobile-combustion-2006` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_roster` | `collection_delivery` | 合格收集和尝试台账 | 合同、垃圾桶名册及派车记录 | 合同及服务计划、编码场所类型与垃圾桶编号、剩余废物流、计划与实际事件编号、日期、状态、车辆、载荷及保管责任凭证 | 用签署的服务计划核对司机的收集、未收集、重访和变更记录。保留非住宅成员属性并识别混合用途地址中须排除的垃圾桶。 | 事件 | 每一计划及实际事件 | 整个报告期，核对延迟的接收闭环 | 纳入的商店和办公场所，以及共用路线的排除记录 | 将每次尝试关联计划事件及实际载荷，去除重试重复记录。 | 合同、名册、派车记录及签署的废物交接资料 |
| `cp_gate` | `collection_delivery` | 接收和排除废物的质量 | 接收票据和验收台账 | 接收方及授权、票据编号、车辆与载荷编号、总重及皮重或直接净重、原始单位、秤编号与校准、时间、废物流、保管状态、拒收及实测分项份额 | 将每次签署接收和校准称重记录与载荷及路线名册匹配。对部分接收或混合载荷，记录独立实测拆分，并将全部份额与接收净重核对。 | 千克 | 每一载荷及每份修订或拒收票据 | 同一报告期及可追溯的待接收记录 | 首个有权接收的设施以及使用的经校准提桶秤或车厢秤 | 按独立的已接收载荷累计合格接收净千克数，并记录拆分。 | 秤检验与容差证据、接收记录、实测拆分与拒收日志 |
| `cp_vehicle` | `collection_delivery` | 柴油和作业活动 | 车辆遥测、油箱和仪表平衡记录 | 车辆及发动机和车型年份、路段和路线编号、载荷和有效载荷质量、里程和速度、停靠及工作时刻、启动、怠速和发动机负载、提升压实循环和取力状态、有证据的独立驱动、期初期末燃料、领用退回、实测燃烧和损失去向、牌号、硫及配比和适用密度 | 以车队燃料平衡核对路线遥测或净燃油计量。标识共用停靠和未成功收运、至首次交接点的运输及可归属收尾路段。区分行驶、发动机停机、普通怠速及提升压实带载。明确车辆表计和路线工况已覆盖的部分后，再判断是否另计独立辅助用能。 | 千克、千米、分钟 | 每次发车及每一路段，按车辆与报告期核对 | 与验收台账相同的路线、车辆和服务期间 | 车队、适用的分包路段和出车场站 | 每 1 kg 参考流 | 燃料凭证、库存或油箱日志、仪表校准或遥测覆盖证据和分配工作表 |
| `cp_consumables` | `collection_delivery` | 收运方聚乙烯袋及有记录的去向 | 领用及剩余物转移记录 | 材料和批号、领用及退回重量、路线编号、未用库存、废弃质量、纳入接收的载荷或其他接收地点和转移编号 | 称量或用核实的实际件数及批次单件质量推算。核对领用扣除退回后的实际耗用，包括加入接收载荷和单独移出的收运方材料。 | 千克 | 每次领用或废弃并进行期内汇总 | 同一收运路线和关联处置记录 | 发车场站、路线及记录的接收点 | 按每 1 kg 参考流分配实际耗用和去向。 | 库存证据、批次重量、废物交接记录及接收方确认 |
| `cp_emissions` | `collection_delivery` | 各物种的路线尾气排放 | 直接测量或基于作业记录的计算 | 匹配的燃烧量或活动、燃料等级及生物源份额和硫含量基准、车辆及发动机和年份、实际控制及相关再生状态、工况及负载、因子版本单位和范围、物种及粒径基准、控制后实测尾气及匹配气量、检出限和受纳介质 | 将每类纳入工况与实际已核实尾气测值或相容因子匹配。记录控制设施下游的采样路径和覆盖。区分已证实未发生、低于检出限及无测量，按每个物种或允许合计流记录实际排口和基准。 | 千克 | 每个工况及车辆类型一致的批次 | 与燃料相同的批次及合格资源分配范围 | 收集、运输、抵达验收点及可归属的收尾作业 | 每 1 kg 参考流 | 因子表及版本、工况数据、换算工作表或校准监测 |
| `cp_exceptions` | `collection_delivery` | 漏收、改道、物料损失和拒收 | 运输交接核对记录及事件记录 | 关联的事件、载荷和票据，异常及日期、实测涉及质量或未决数量、额外路段及能耗、保管责任及实际去向 | 将未匹配尝试、拒收、重复及修订票据、经确认的改道、结转、洒漏和卸后留存物与其实际计量结果核对。 | 事件、千克 | 每次异常及闭环记录 | 同一批次及可追溯的迟后结果 | 收运站点、收集车辆和首次接收点或异常去向 | 识别首次合格交接接收的质量，单独核对退回、分流或未决数量，保留相关资源消耗。 | 派车及作业日志、接收方异常记录及去向凭证 |


### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `gate_net` | 接收设施计量的客户废物 | 接收净重等于同一载荷总重减实测皮重，也可采用可追溯的直接净重。若票据仍计入拒收、不合格或收运方添加物，按分别称量且互不重叠的份额各扣除一次。 | `cp_roster`, `cp_gate`, `cp_consumables`, `cp_exceptions` | 唯一接收凭证及匹配批次的合格验收净千克数 | `ea-waste-intake-2023`, `defra-waste-duty` |
| `route_normalization` | 资源交换、废物转移及直接排放 | 先分别汇总可归属的资源量、物料转移量和直接排放量，再将各汇总值除以同一批次正值合格验收净千克数之和。包括失败事件可归属消耗。分母为零或未经核实时，暂缓出具结果。 | `cp_gate`, `cp_vehicle`, `cp_consumables`, `cp_emissions`, `cp_exceptions` | 每 1 kg 参考流的交换量 | `uk-cma-ci-collection-2022`, `ea-waste-intake-2023` |
| `material_reconciliation` | 收集的客户废物和收运方消耗的塑料袋 | 核对称量的载荷或份额及其接收、退回、分流、洒漏、滞留或仍未查明状态。根据仪表和秤证据执行预先规定的平衡容差。记录收运方塑料袋实际去向，实物总量仅计一次袋重。捕集的撒漏固体、收集的渗滤液或清洗废液仅在实际移交且单独识别时记录。仅实际释放物质、质量及受纳介质均有独立依据时列基本流。撒漏总质量或收运废物质量不能表征排放。接收场所和填埋排放留在收运边界外。 | `cp_roster`, `cp_gate`, `cp_consumables`, `cp_exceptions` | 相互匹配的物料台账、差异及按状态列示的实际去向 | `ea-waste-intake-2023`, `defra-waste-duty` |
| `route_fuel_supply_and_burn` | road_diesel 和车辆燃料平衡 | 按每辆车、牌号及匹配路线时段核对期初库存和实物接收，与期末可用库存、退回及其他外拨、实际燃烧、单独记录的可归属未燃烧损失和待解释差额对应。内部转移在汇总台账中抵消。供应量仅计可归属燃烧量加有证据的可归属未燃烧损失，排除退回或结转的未用存量。单独记录未燃烧损失的实际去向，保留待核去向，并将损失排除在尾气活动量外。只有表计排除未燃烧回油、循环和旁路时才以其确定净耗用。以核实工况为依据，在合格与其他作业间划分总量；供油量、账单金额或装载废物质量均不能单独证明。 | `cp_vehicle`, `cp_emissions`, `cp_exceptions` | 可归属燃料供应质量 kg、按牌号及工况列示实际燃烧量和单独记录损失去向，归一化前 | `epa-mobile-ghg`, `ipcc-mobile-combustion-2006` |
| `direct_exhaust` | 路线尾气 | 按发动机、工况、时段及物种采用实测排放质量、代表性浓度乘以相容排气体积，或采用有依据的相容因子乘匹配活动量。采用因子规定单位；需要时仅按已记录低位发热量换算实际燃烧量。匹配车辆类别和年份、燃料、载荷、工况及实际控制装置。行驶或怠速估算未覆盖提升或压实时，采用有证据的车辆发动机带载取力或相容带载工况。已覆盖附件的估算不得叠加附件增量。提升或压实实际采用电动或独立动力时，须使用单独相容数据和归属依据。不得用住宅收运或滚装车辆测试直接代表商业停走循环。区分化石与生物源二氧化碳比例，核对氮氧化物和颗粒物报告基准。轮胎、制动及路尘不计入尾气估算。归一化前各项只归入同一合格批组一次。 | `cp_vehicle`, `cp_emissions`, `route_fuel_supply_and_burn` | 归一化前按物种及路线的直接尾气质量和可复核来源 | `ipcc-mobile-combustion-2006`, `epa-mobile-ghg`, `epa-moves6-overview-2026`, `epa-refuse-vehicle-duty`, `epa-refuse-field-pto`, `sandhu-refuse-emissions-2015` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `qualifying_route` | 收运计划、废物及接收授权 | 识别实际有偿定期收集的合格商业垃圾桶和一种匹配的申报废物流。采用适用于所记录接收方和期间的许可或当地等效授权。 | 服务订单、场所名册、废物交接记录、接收方许可及验收确认 |
| `same_cohort` | 称重、活动和汇总量 | 以计划事件日期划定统计范围，同一批次按接收日期闭环核对，包括跨期交付和重试。计算前核对重复、待办、行程信息缺口以及重量、车辆活动和合同打包服务的拆分。 | 匹配编号、时钟对齐、校准记录、仪表边界及分配工作文件 |
| `mass_and_fate` | 异常及物料台账 | 报告已记录质量、接收或拒收状态和保管责任。标明无法解释的实质不平衡或尚未明确去向，包括在合格载荷之外处置的塑料袋。量化实际测量分辨率并解释余差。 | 称重票据、异常台账、领用记录和交接凭证 |
| `protect_site_records` | 可复用的前景证据 | 发布汇总或去标识记录，并保留足够的路线及进场状态用于复算。管控原始合同、派车证据、接收和校准记录的访问权限。 | 编码场所与受控原件对应表及可复现审计汇总 |
| `coverage_and_factors` | 排放、分配、遗漏及范围 | 披露来源、地理范围、日期、车辆技术、污染物覆盖及不确定性。披露实质交换使用的因子和链接。缺失数量、因子适用性存疑或分配未解决均属于未完成事项，须明确标示。 | 因子版本和计算文件、物料与资源平衡及数据缺口登记 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_service_scope` | 合同、名册和废物 | 要求证据匹配有偿定期商业服务、非住宅零售或办公场所的垃圾桶、一种申报剩余废物流，以及首个有权接收的设施。单独报告超出范围或归属不明的场所和载荷。 | `unsd-cpc-2025`, `crawley-commercial-award-2025`, `doncaster-council-buildings-2025`, `surrey-office-waste-2018`, `suez-retail-schedule`, `defra-waste-duty` |
| `validate_reference_mass` | 参考服务和接收质量 | 要求单一产品产出以 1 kg 参考流计量，合格验收净重去重后的总量严格大于零。核实单位换算、实际配对皮重及票据正负号、秤的适用性、称量排除项及接收授权。收集凭证、垃圾桶数量、零重量票据或拒收票据均不能确认完成。 | `ea-waste-intake-2023`, `defra-waste-duty` |
| `validate_exception_balance` | 漏收、拒收、重复行程及物料 | 对照计划、载荷、票据和活动台账逐项检查异常。要求质量与资源拆分清楚且互不重叠，结转可追溯，并记录实际保管责任及去向。接收状态、拆分或未计入活动资源存在实质未决事项时，暂缓出具结果。 | `ea-waste-intake-2023`, `defra-waste-duty` |
| `validate_exchange_and_coverage` | 清单边界和原生流身份 | 确认拟形成的数据包中每项必需交换的身份、方向、流属性、单位、阶段边界和证据。检查直接排放及上游燃料相关排放的范围，尤其在有分包运输时。记录已做及跳过的校验、未核实身份、排除项及不确定性。缺失信息不得按零计算，也不得推定后续环境绩效。 | `ipcc-mobile-combustion-2006`, `uk-cma-ci-collection-2022` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 普通零售和办公场所一种申报非危险混合剩余废物流合同收集服务的场址和报告期特定前景单元过程。 |
| downstream_use | 用于建模至首次称重验收和接管为止的收运过程。根据研究边界，将实际后续废物管理另行建模并连接。 |
| allowed_use | 在已记录的场所组合、车辆技术和接收点内使用。应用于其他合格路线时，应替换为与该路线匹配的证据并论证可比性。 |
| excluded_use | 住宅或分类废物收集、后续处理和处置、废物产生量估算，以及全生命周期末端覆盖或法律合规认证声明。 |
| required_metadata | 合同收运计划、报告期、辖区、场所类型、申报废物流及当地代码、收运方和接收方角色、接收授权、交接点和称重方法，以及路线活动、资源计量和分配基准。 |
| required_quality_disclosure | 去标识批次和接收汇总、分配敏感性、异常和待解决数据缺口、排放与物料证据、选用的资本品口径，以及损失或未知去向。 |
| update_trigger | 范围、场所构成、分类收集的废物流、车辆技术、燃料或附属设备仪表、接收方、保管条件、皮重方法，或路线分配与证据覆盖发生实质变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-2025` | official_guidance | [联合国统计司 CPC 3.0 解释性说明，2025 年 6 月 30 日，第 514–515 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 区分住宅与非住宅、一般废物与专门可回收物收集，以及另行分类的废物预处理与贮存。 |
| `crawley-commercial-award-2025` | official_guidance | [克劳利区议会商业废物合同，英国内阁办公室开放缔约数据授标记录，2025 年 10 月 31 日](https://www.contractsfinder.service.gov.uk/Published/Notice/releases/12afc43e-0b4e-485d-ac3a-c45602215bca.json) | 证实苏伊士获授商业场所垃圾桶及容器收运合同。载明初始合同期为 2025 年 9 月 10 日至 2026 年 9 月 9 日。延期选项是否行使尚未确认。 |
| `doncaster-commercial-2025` | official_guidance | [唐卡斯特市议会负责人决定 PLACE25 0123，第 3 栏](https://doncaster.moderngov.co.uk/documents/s49308/PLACE25%200123%20Muncipal%20Waste%20Disposal%20Contract%20Redacted%20for%20publishing_Redacted_Redacted.pdf) | 证实 2025 年 8 月议会通过现有苏伊士合同开展商业废物收集，并与街道作业和后续处置区分。 |
| `doncaster-council-buildings-2025` | official_guidance | [唐卡斯特市议会废物管理信息公开答复，2025 年 7 月 30 日，问题 1–2](https://www.doncaster.gov.uk/Documents/DocumentView/Stream/Media/Default/Council%20and%20Democracy/Governance%20Services/Waste%20management%2C%20disposal%20and%20treatment.pdf) | 证实苏伊士按商业协议在议会楼宇实施一般废物收集。公布的收运合同期为 2018 年 3 月 5 日至 2028 年 3 月 4 日。住宅废物、内部团队负责的街道垃圾桶及单独签约的厨余收集是不同服务。 |
| `surrey-office-waste-2018` | official_guidance | [萨里郡议会一次性塑料政策，2018 年 10 月，附件 2](https://mycouncil.surreycc.gov.uk/documents/s51651/Item%2007%20-%20SUP%20policy-%20annexes%20attached-%20OCT%202018_Final%2018.10.18.pdf) | 供应商更换前的办公室一般废物垃圾桶、并行可回收物收集及当时苏伊士收运合同的历史证据。 |
| `suez-crawley-offering` | handbook | [苏伊士英国，克劳利商业废物管理](https://www.suez.co.uk/en-gb/in-your-area/south-east/crawley) | 收运方向当地企业提供商业废物收运服务的资料，可用于说明服务类型，无法确认特定合同的延期。 |
| `suez-retail-schedule` | handbook | [苏伊士英国，超市连锁减少废物和成本的案例](https://www.suez.co.uk/en-gb/our-offering/success-stories/our-references/supermarket-chain-cuts-waste-and-costs) | 收运方报告现有服务计划，以及签约零售商的一般废物、厨余废物和干式可回收物独立服务。 |
| `suez-general-waste-2025` | handbook | [苏伊士英国准收物料指南，25-04-2 版，第 6 页](https://www.suez.co.uk/-/media/suez-uk/files/publication-docs/suez-recyclingandrecoveryuk-permittedmaterialsguide-2504-2.pdf) | 一般废物描述与排除物料实例。适用性以所建模的合同和接收方为准。 |
| `belfast-commercial-waste` | official_guidance | [贝尔法斯特市议会废物基础设施，第 4.11 节](https://www.belfastcity.gov.uk/documents/waste-infrastructure) | 商业收运频次及容器、剩余废物与可回收物分流，以及商业与住宅混合用途物业的独立设置要求。 |
| `uk-cma-ci-collection-2022` | official_guidance | [英国竞争与市场管理局威立雅与苏伊士案最终报告，第 12 章](https://assets.publishing.service.gov.uk/media/6308ea72e90e0729e5d5bd77/Veolia_Suez_final_report_2.pdf) | 调查所见的非危险商业废物收运业务、合同和首个设施边界以及独立处理安排。 |
| `defra-waste-duty` | official_guidance | [英格兰和威尔士废物照管责任操作守则，第 3.4–3.6 节](https://www.gov.uk/government/publications/waste-duty-of-care-code-of-practice/waste-duty-of-care-code-of-practice) | 承运方和接收方授权、废物描述、计划和交接的证据示例。采用研究辖区的等效要求。 |
| `ea-waste-intake-2023` | official_guidance | [英国环境署非危险及惰性废物设施指南，第 3 节](https://www.gov.uk/guidance/non-hazardous-and-inert-waste-appropriate-measures-for-permitted-facilities/3-waste-pre-acceptance-acceptance-and-tracking) | 接收称重、接收前检查及接收、废物追踪和拒收凭证。 |
| `ipcc-mobile-combustion-2006` | method_factor | [IPCC 2006 年指南，第 2 卷第 3 章第 3.2 节](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | 移动燃烧核算方法和排放因子选择。本规则未采用指南中的任何具体数值。 |
| epa-mobile-ghg | official_guidance | [美国环保署，《移动燃烧源直接排放》，第 2.1–2.4 节及第 4 节](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | 道路及非道路二氧化碳、甲烷和氧化亚氮方法、生物源碳与实测活动，以及燃料购入与燃烧量对账。 |
| epa-moves6-overview-2026 | method_factor | [美国环保署，《MOVES6 概述》，EPA-420-R-26-005，表 1-1、第 3.1–3.3 和 4.1 节](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | 说明各模型的污染物与排放源覆盖，区分行驶、启动和怠速。非道路氧化亚氮须采用其他相容证据。不移用示例地区或车队的排放率。 |
| epa-refuse-vehicle-duty | method_factor | [美国环保署，《MOVES6 道路车辆数量和活动》，EPA-420-R-26-010，垃圾车驾驶循环，PDF 第 87 页](https://www.epa.gov/system/files/documents/2026-09/420r26010.pdf#page=87) | 说明垃圾车停走、低速爬行和道路运输的不同工况及模型源项覆盖限制。当地商业收运的停靠及负载须独立核实适用性，不移用美国默认量。 |
| epa-refuse-field-pto | dataset | [美国环保署和国家公路交通安全管理局，《重型车辆温室气体及燃料效率监管影响分析草案》，表 3-14 前说明](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1008V2A.TXT) | 草案记录的一辆实测垃圾车显示提升和压实存在单独液压负载轨迹。不移用拟议测试循环、工况比例或法律规定。 |
| sandhu-refuse-emissions-2015 | literature | [Sandhu 等，《重型柴油滚装垃圾车的实际活动、燃耗和排放》，2015 年，工况及载荷的方法与结果](https://www.tandfonline.com/doi/full/10.1080/10962247.2014.990587) | 随车实测研究区分载荷和后处理作用。滚装车结果不得作为商户垃圾压实车的因子。 |
