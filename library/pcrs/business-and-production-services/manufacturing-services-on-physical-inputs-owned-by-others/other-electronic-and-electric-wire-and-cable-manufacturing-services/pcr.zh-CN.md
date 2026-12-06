---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-electronic-and-electric-wire-and-cable-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 客供铜导线绝缘代加工

## 1. 范围与适用性

本规则适用于单独收取加工费的工厂服务。加工方使用委托方所有的已拉制裸铜导体和主要绝缘混配料，制成一个申报牌号的全新民用低压单芯绝缘电线。电线以卷盘形式放行，无连接器，也未进一步组装。委托方保有两类主要投入和绝缘成品的所有权。服务自加工场址收料并分配至对应批次开始，至合格电线首次经文件确认在厂内放行并移交委托方或转入其指定的待提货库存为止。

联合国 CPC 第 88 部门按投入和产出的所有权及加工收费界定交易，电线制造服务子类援引该部门总注。ISIC 第 4 修订版 2732 类包括铜绝缘电线制造，并区分拉丝和成套线缆装配。New England Wire Technologies 公开说明可为客户的裸导体提供绝缘代加工，也另行讨论客户自供绝缘料或树脂的情形。该公司常规按单制造业务也使用库存原料。案例或定制订单均不足以证明某个批次符合本规则。应根据该批合同和交接记录核实加工费及铜导体、绝缘料和产出的所有权。美国环保署研究支持将绝缘、检验和卷盘操作从综合电缆制造中单独核算。其电缆清单和用于比较的假设不提供本服务的场址默认量。参见 `unsd-cpc3-notes-2025`、`unsd-isic4-insulated-wire`、`new-england-wire-toll`、`new-england-wire-custom-orders` 和 `us-epa-wire-lci-2008`。

范围排除使用加工方所有的主要原料进行的生产、成品电线销售、铜冶炼和拉丝、聚合物生产及上游混配、光纤、绕组线、另加护套或经过装配的电缆、带端子的引线、线束和布线器件、设备装配、维修和旧线重新包覆绝缘，以及现场安装。出厂后的运输、使用寿命和报废另按研究阶段处理。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-electronic-and-electric-wire-and-cable-manufacturing-services |
| classification_refs | 清单文件中的 CPC 3.0 引用所对应的本规则范围窄于所列制造服务子类。采纳决定见规范映射。 |
| covered_products | 使用委托方发料的已拉制裸铜导体和即用型主要绝缘混配料，制成一个申报牌号的新民用低压绝缘电线，并以单芯绝缘电线卷盘形式放行的有偿加工服务。 |
| excluded_products | 使用加工方自有主要投入制造待售成品电线、上游导体和混配料生产、光纤、绕组线、电缆或线束装配、布线器件或最终设备制造、现场作业及维修。 |
| representative_product | 按所申报主绝缘材料包覆的单根铜导体的合格长度计量的出厂代加工服务。 |
| production_route | 客供批次收料、领料上线、主绝缘层包覆、冷却、留有记录的检验、收卷和工厂放行。 |
| market_state | 在工厂门口验收的有偿制造服务，绝缘电线是由委托方保有所有权并单独追踪的实物交接。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为一个申报牌号的客供铜导线完成有偿主绝缘层加工。 |
| How much | 工厂首次放行时验收且去重的 1 米绝缘电线。 |
| How well | 批次满足申报的导体尺寸、额定电压、绝缘与尺寸要求以及规定的电气验收条件，并有放行证据。 |
| How long or cycle | 一个已结清的生产和放行批组，包含首次验收放行前可归属的准备、返工和厂内搬运。 |
| reference_flow_link | reference_product |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的客供铜导线绝缘代加工服务 |
| 参考流属性 | 长度 `838aaa23-0117-11db-92e3-0800200c9a66` |
| 参考单位组 | 长度 `838aaa22-0117-11db-92e3-0800200c9a66` |
| 参考单位 | m |
| 必需限定信息 | 按订单确认的委托方所有权和单列加工费；客供收料及导体与混配料批号；单一电线牌号和适用验收规范；导体结构与标称截面积；绝缘混配料牌号与成品外径；申报低压额定值和无端子卷盘形态；场址、生产线和报告期；唯一验收卷盘与线段标识、放行日期和授权人；毛重、皮重和电线净质量证据；公用工程与残余物边界及数据覆盖 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_wire_length` | reference_product | 长度 `838aaa23-0117-11db-92e3-0800200c9a66` | m | 对同牌号、同批组首次放行的不重叠线段长度求和。核对复卷和返工前后的卷盘与线段标识。以经校准和核验的计长记录与授权放行记录对账，并根据实测排除取样、切头和判废或暂扣长度。保留原始单位、换算和测量不确定性。 |
| `net_wire_mass` | accepted_wire_transfer | 质量 | kg | 用实测卷盘组合毛重减去匹配的卷盘与可分离包装皮重，确定电线净质量。记录适用测量条件和衡器控制。仅用同结构、同批组的验收净质量和实测验收长度求取线密度。商业标称长度、铭牌质量或导线直径本身不足以支持换算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在场址接收委托方所有的已拉制裸铜导体和已配制的主要绝缘混配料，明确牌号和客供批次。 |
| starting_condition_role | 有偿加工的实物投入。数量和保管交接与加工费分别记录。 |
| product_classification_scope | 依据单独收费的制造订单，为全新、未装配的单芯铜导线首次加工主绝缘层。 |
| recursive_input_rule | 将已拉制导体和已配制混配料记为外来实物投入，可追溯的半成品线段、返工和循环记为内部流转。 |
| upstream_dataset_requirement | 识别研究范围内适用的材料生产、能源、用水供应和处理路径。委托方模型已包含同一铜材或混配料批次的上游负荷时，关联实物数量并将上游清单只纳入一次。 |
| disclosure | 申报与其他工序的划界、收料与放行时的所有权、场址和报告期、放行状态和验收线段、包装和公用工程覆盖，以及每种残余物的去向或暂存状态。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_title_and_gate` | 适用性与放行 | 将书面加工条款和单列费用与客供主要投入及委托方保有产出所有权的记录相互核对。加工清单止于合格卷盘首次获得授权放行。以订单、批次和放行编号关联电线实物交接与服务产出。 | `unsd-cpc3-notes-2025`；`new-england-wire-toll`；`new-england-wire-custom-orders` |
| `boundary_conversion` | 场址作业 | 纳入可归属的厂内搬运、准备和开机、绝缘加工和冷却、常规批次检验测试、范围内实际返工和收卷，以及实际发生的标识和放行包装。共用设备时分开拉丝、混配、成缆或护套加工和其他产品。 | `unsd-isic4-insulated-wire`；`us-epa-wire-lci-2008` |
| `boundary_residuals` | 残余物与排放 | 废物以实际移交处理或回收为记录点，附所有权及接收方证据。分别核对暂存和内部再用。通过管道或运输送往处理方的工艺废水属于技术系统转移。直接排放按单独物质和受纳介质记录，采用适用的场址证据。直接空气排放须有申报生产线和报告期的证据。 | `us-epa-wire-lci-2008`；`eu-ilcd-general-lca-2010` |
| `boundary_line_air` | PVC 包覆与标识 | 识别工单期间实际使用的工艺及建筑排口，并单独记录有证据的无组织排放。将绝缘挤出同标印、干燥和相关清洗区分，排除范围外的拉丝、混配、压延、护套加工、燃烧和其他生产。室内空气中记录的物料、捕集残余和留存物料分别记录去向。 | `epa-ap42-pvc-wire-faq`；`tceq-encore-wire-emissions` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `toll_wire_insulation` | 导线绝缘代加工与工厂卷盘放行 | required | 单一场址、一个申报牌号的已结清批组，具有所有权、费用和合格批次放行证据。 | 含实物交接和车间公用工程记录的前景加工。 | `reference_product` |

本规则设一个前景过程，并保留收料、批次作业、检验、收卷和去向的独立台账。PVC 混配料和胶合板卷盘卡仅适用于实有对应材料的情形。其他牌号和包装应建立实际材料的原子交换，并逐项记录额外投入、废物和物质排放。根据证据判断特定时段确无某项交换。公开电缆研究不提供适用于本服务的材料收率、用水、能耗、排放或废料数量范围。

### 过程：导线绝缘代加工与工厂卷盘放行（`toll_wire_insulation`）

#### 输入

##### 产品流

###### 已拉制裸铜导体（`bare_copper`）

记录客供来料或期初客供库存分配给本批组的裸铜总量，并只计一次。分别记录未用外退、场内库存和实际使用的铜。

- 选定流：已拉制裸铜导体
- 流属性/单位：质量 / kg
- 数量规则：可追溯且只计一次的本批组裸铜领用总量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`new-england-wire-toll`；`us-epa-wire-lci-2008`

###### 即用型 PVC 电线绝缘混配料（`pvc_insulation`）

仅用于申报为 PVC 的牌号。记录客供来料或期初客供库存分配给本批组的已配制混配料总量，并只计一次。分别追踪未用外退和内部回用粉碎料。

- 选定流：即用型 PVC 电线绝缘混配料
- 流属性/单位：质量 / kg
- 数量规则：可追溯且只计一次的本批组即用型 PVC 混配料领用总量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`new-england-wire-toll`；`us-epa-wire-lci-2008`

###### 电线绝缘加工场址外购电网电力（`grid_electricity`）

计入有偿加工、开机、可归属搬运和检验及经计量的共用辅助用电，注明实际供电和计量基准。

- 选定流：电线绝缘加工场址外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：本批组所归属且不重复的电表用量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`us-epa-wire-lci-2008`；`eu-ilcd-general-lca-2010`

###### 供应绝缘线冷却的管网水（`mains_water`）

管网水确为补水来源时适用。仅计新补给水，循环水另记以核对水量。

- 选定流：供应绝缘线冷却的管网水
- 流属性/单位：体积 / m3
- 数量规则：可归属的管网计量补水量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`us-epa-wire-lci-2008`；`eu-ilcd-general-lca-2010`

###### 胶合板电线发运卷盘（`plywood_spool`）

放行时使用此类卷盘方可采用。完整记录实际皮重。复用卷盘供应份额采用有证据的周转或更新记录。

- 选定流：胶合板电线发运卷盘
- 流属性/单位：质量 / kg
- 数量规则：一次性卷盘质量或有证据的复用卷盘份额除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`us-epa-wire-lci-2008`；`eu-ilcd-general-lca-2010`

###### 2-丁酮型 PVC 电线标识油墨（`mek_wire_marking_ink`）

仅用于范围内采用经证实的 2-丁酮型电线油墨的打印设备。按打印设备和工单匹配油墨产品和批号。单独购入的补充液或清洗液另列。采用其他油墨时使用实际产品标识。

- 选定流：2-丁酮型 PVC 电线标识油墨
- 流属性/单位：质量 / kg
- 数量规则：经库存调节、可归属批组的油墨质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_marking_fluids`
- 来源：`videojet-v4202-wire-ink`

###### 2-丁酮型电线标识设备清洗液（`mek_marking_cleaner`）

仅用于范围内电线标识作业单独领用、且经核实为 2-丁酮型配方的清洗液。记录实际产品和浓度。采用其他清洗剂时按已识别的实际产品列示。油墨或补充液中已计入的物料不得再计。

- 选定流：2-丁酮型电线标识设备清洗液
- 流属性/单位：质量 / kg
- 数量规则：经库存调节、可归属批组的清洗液质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_marking_fluids`
- 来源：`videojet-v4202-wire-ink`；`tceq-encore-wire-emissions`

###### 2-丁酮型电线标识补充液（`mek_marking_makeup`）

仅用于与实际打印设备及配方匹配且单独领用的 2-丁酮型补充液。供入的实物产品只计一次。设备内部循环油墨不新增输入。

- 选定流：2-丁酮型电线标识补充液
- 流属性/单位：质量 / kg
- 数量规则：经库存调节、可归属批组的补充液质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_marking_fluids`
- 来源：`videojet-v4202-wire-ink`

#### 输出

##### 产品流

###### 已验收的客供铜导线绝缘代加工服务（`reference_product`）

符合范围的电线长度首次经授权放行时确认有偿制造服务。下列客供电线实物交接行记录与该服务关联的实物产出。

- 选定流：已验收的客供铜导线绝缘代加工服务
- 流属性/单位：长度 / m
- 数量规则：1 m
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes-2025`；`new-england-wire-toll`；`us-epa-wire-lci-2008`

###### 移交委托方的合格单芯绝缘铜电线（`accepted_wire_transfer`）

在委托方保有所有权的情况下，记录同一已交付服务的实物产出。按卷盘和放行编号单独识别并关联委托方物料清单。用作实物转移平衡且避免重复计入加工清单。

- 选定流：移交委托方的合格单芯绝缘铜电线
- 流属性/单位：质量 / kg
- 数量规则：验收卷盘线段的实测电线净质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes-2025`；`us-epa-wire-lci-2008`

###### 退回委托方的未用已拉制裸铜导体（`unused_copper_return`）

仅计有证据仍可用且已实际移出前景过程退回的铜材，内部库存和铜废料另记。

- 选定流：退回委托方的未用已拉制裸铜导体
- 流属性/单位：质量 / kg
- 数量规则：可用裸铜导体匹配的退料称重除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes-2025`；`new-england-wire-toll`

###### 退回委托方的未用即用型 PVC 电线绝缘混配料（`unused_pvc_return`）

申报为 PVC 牌号、且有证据表明保持可用并实际退料时适用。作为残余物的清机排出料另记。

- 选定流：退回委托方的未用即用型 PVC 电线绝缘混配料
- 流属性/单位：质量 / kg
- 数量规则：可用 PVC 绝缘混配料匹配的退料称重除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes-2025`；`new-england-wire-toll`

##### 废物流

###### 绝缘加工产生的无包覆铜导体废料（`bare_copper_scrap`）

按来源批次和实际去向识别加工产生的裸铜切头。仅在有文件的实际交接时记为跨越废物边界。

- 选定流：绝缘加工产生的无包覆铜导体废料
- 流属性/单位：质量 / kg
- 数量规则：经核实的已移交无包覆铜废料质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`us-epa-wire-lci-2008`；`eu-ilcd-general-lca-2010`

###### PVC 绝缘混配料清机废料（`pvc_purge_scrap`）

区分纯混配料开机或清机废料与带绝缘切头。仅在实际移交时计为外运废物，内部再用与未结清库存留在处置台账中。

- 选定流：PVC 绝缘混配料清机废料
- 流属性/单位：质量 / kg
- 数量规则：有对应移交记录支持的质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`us-epa-wire-lci-2008`；`eu-ilcd-general-lca-2010`

###### 判废的带绝缘铜电线（`insulated_wire_scrap`）

在同一交接点只记录一次此类混合废物，并拆分铜和聚合物含量供平衡核算。同一废物交换量不再叠加组分质量。

- 选定流：判废的带绝缘铜电线
- 流属性/单位：质量 / kg
- 数量规则：移交带绝缘废线的实测质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`us-epa-wire-lci-2008`；`eu-ilcd-general-lca-2010`

###### 电线加工产线送处理的冷却废水（`cooling_wastewater`）

仅用于已使用的冷却水越过边界送处理方的情形，记录接收路径及计量覆盖缺口。

- 选定流：电线加工产线送处理的冷却废水
- 流属性/单位：体积 / m3
- 数量规则：以流量计量或有记录的体积确定的可归属处理转移量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`us-epa-wire-lci-2008`；`eu-ilcd-general-lca-2010`

###### 废 2-丁酮型 PVC 电线标识油墨（`spent_mek_marking_ink`）

用于实际单独移交的废油墨。记录每个容器及接收处理去向。若移交时与清洗废液混合，则将已识别的混合废物仅建模一次，各组分量仅保留在台账中。

- 选定流：废 2-丁酮型 PVC 电线标识油墨
- 流属性/单位：质量 / kg
- 数量规则：批组内已核实移交的单独收集废油墨质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_marking_fluids`
- 来源：`tceq-encore-wire-emissions`

###### 电线标识产生的废 2-丁酮清洗液（`spent_mek_marking_cleaner`）

仅用于已识别的 2-丁酮清洗作业产生并单独管理的废液。称量实物移交量并记录组成。暂存或回收液另立记录，混合废物移交只计一次。

- 选定流：电线标识产生的废 2-丁酮清洗液
- 流属性/单位：质量 / kg
- 数量规则：批组内已核实移交的单独收集清洗废液质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_marking_fluids`
- 来源：`tceq-encore-wire-emissions`

##### 基本流

###### PVC 电线绝缘挤出排入空气的非甲烷挥发性有机物（`pvc_extrusion_nmvoc_air`）

仅用于实际电线包覆产线和所加工 PVC 混配料牌号经测量或核实得到的非甲烷挥发性有机物质量，测量基准须与本基本流一致。受热助剂可能有贡献。采用有单独证据的物种时逐项记录，与总量不得重计。单凭 PVC 标识不能认定存在氯乙烯或热分解产物排放。

- 选定流：非甲烷挥发性有机物，排入空气
- 流属性/单位：质量 / kg
- 数量规则：基准相容的 PVC 绝缘挤出可归属非甲烷挥发性有机物实际排放质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_line_air`
- 来源：`epa-ap42-pvc-wire-faq`；`tceq-encore-wire-emissions`；`epa-method-18`；`epa-voc-test-bases`

###### 电线标识排入空气的 2-丁酮（`marking_mek_air`）

仅用于可追溯到实际含 2-丁酮产品和环境排口，且经测量或证实的范围内标印、干燥或相关清洗排放。投入品配方仅证明其存在于物料中。其他有证据的排放物质采用各自的基本流。共用排口须将标识作业与挤出及无关作业区分或按物理依据分摊。

- 选定流：2-丁酮，排入空气
- 流属性/单位：质量 / kg
- 数量规则：标识作业可归属的 2-丁酮实际排入空气的质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_line_air`
- 来源：`videojet-v4202-wire-ink`；`tceq-encore-wire-emissions`；`epa-method-18`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocation_direct_then_driver` | 共用设备与场址资源 | 可细分时按计量、称重或追踪记录直接归入加工批组。其余共用负荷按同期记录支持的因果依据分配，例如分运行状态计量的代表性产线负荷和作业时长。以同一计量时段核对各份额，覆盖其他作业与无法归属负荷。缺乏证据时，单独的产量、面积或价格不足以作为分摊依据。 | `us-epa-wire-lci-2008`；`eu-ilcd-general-lca-2010` |
| `allocation_rework` | 准备、废料和返工 | 已结清批组的分子保留可归属的开机、试样、不合格物料和返工投入，分母只计每段合格电线首次放行的长度。未放行的在制品结转时，从转出批组扣除可单独追溯的材料和作业，并在后续批组中仅计一次。无法分离的共用负荷保留在原批组并披露局限。完全失败的运行没有服务产出。可归属时并入有记录的同一生产批组，否则单独保留并说明原因。 | `us-epa-wire-lci-2008`；`eu-ilcd-general-lca-2010` |
| `allocation_custody_and_recovery` | 电线与残余物交接 | 将合格电线记为服务的实物载体。避免把同一加工负荷在服务长度和实物交接之间分摊，或在关联的委托方模型中重复计入。分别记录可用客供库存和废物退回。外部回收方签收本身不足以确立有用共产品或替代收益。如证明有独立用途的共产品，明确其功能和接收方，先评估细分，并披露另行论证的分配。 | `unsd-cpc3-notes-2025`；`us-epa-wire-lci-2008`；`eu-ilcd-general-lca-2010` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_title_release` | toll_wire_insulation | 有偿订单、实物交接与合格长度 | 合同、领料单、计长记录、尺寸与电气检查及放行授权 | 加工费与订单号、所有权人、导体与混配料批次、牌号、生产线、卷盘号、线段谱系、计长器读数与单位、检验结果、放行日期、状态及批准人 | 以合同及发料或退料记录核对实测并检验的线段和最终授权放行。核对复卷、部分放行、后续作废和重复记录。 | m 与带日期的标识 | 每订单、批次和卷盘放行 | 自收料至首次放行及处置结案 | 加工场址、放行点及指定待提货库存 | 对符合范围且去重的合格长度求和，另记未验收长度和暂扣卷盘 | 匹配的订单与交接文件、计长器校准和核验、质检与签署放行 |
| `cp_material_balance` | toll_wire_insulation | 物耗与电线净质量 | 库存、发料、称量和批次记录 | 按所有权、批次与地点的期初期末库存、来料、投入混配料、退料、卷盘毛重及皮重、可分离包装皮重、合格电线净质量、实测组成质量或核验过的代表性测量、在制品和残余物质量 | 称量或使用经控制并相互匹配的称重与领料记录。分别追踪铜和混配料。仅用可追溯的实测组成或同批代表性证据拆分混合废料或绝缘成品。 | 按材料计 kg | 收料、发料、班次或批次结案、废料产生和放行 | 同一已结清的验收批组，含有证据的结转 | 库房、产线、在制品区和放行点 | 分别核对材料平衡，保留无法归属的差额 | 衡器与皮重控制、数量和组成来源、库存结清及所有权 |
| `cp_utilities` | toll_wire_insulation | 电力、用水及其他实际公用工程 | 计量表、账单和运行时长记录 | 场址、产线表号和时段、单位、购入电量、供水量和排水量、分运行状态及对应时长、并行用量、其他实测能源载体 | 将分表增量与作业匹配，并与总供应量核对。共用负荷采用有实证的物理依据，区分循环水、计量补水、排水和蒸发或滞留。 | 逐载体计 kWh、m3 或已核验单位 | 计量间隔和运行班次 | 同一批组及所分配的共用计量时段 | 产线、检验与放行设备和可归属的场址辅助设施 | 按各项公用工程汇总可归属且不重叠的总量，报告证据不足的数量 | 计量覆盖及校准、总表核对、水量平衡和分摊份额 |
| `cp_residual_release` | toll_wire_insulation | 残余物去向与直接排放 | 分类记录、磅单、转移联单和排放监测 | 残余物批次及数量、分离材料和混合废料的成分拆分、再用与暂存、接收方和回执、去向、分类、监测物质、受纳介质、时间与数量 | 用带标识的残余物匹配再用、库存、退回或实际接收方。追踪送处置水量至交接点。以实测记录或有文件支持的计算识别各项直接排放。 | 按材料或物质计 kg，转移水量计 m3 | 每一来源批次、处置和排放观测 | 本批组产生，后续处置关联原始日期和数量 | 产线、残余物暂存区和场址实际边界点 | 每种去向只分类一次，保留不确定性与覆盖缺口 | 去向签收、可追溯的暂存、计量或计算依据 |
| `cp_spool_packaging` | toll_wire_insulation | 卷盘和放行包装 | 卷盘退回、采购、皮重及放行记录 | 卷盘标识和类型、材质与皮重、放行及退回日期、实际周转次数、各包装组件用量和材质 | 将卷盘与放行记录匹配，采集实际组件皮重与包装用量，核实退回或再用。 | 按材料计 kg 和可追溯卷盘周转次数 | 每次可归属的放行和退回 | 同一批组，复用卷盘另纳入有证据的使用周期 | 放行点与卷盘交接记录 | 分材料加总一次性包装及可归属复用卷盘份额 | 衡器、包装记录、经核实的再用或退回履历 |
| `cp_marking_fluids` | toll_wire_insulation | 标识液料和废物 | 批次用量、库存和移交记录 | 打印设备和工单、供应商产品和批次、组成证据、期初期末库存和设备滞留、领料、未用退回、油墨及补充液和清洗液各自领用量、电线留存量、回收和废物标识及净质量 | 将实际配方和库存计量与打印作业和工单匹配。从可归属期初存量及领用量中扣除可用退料和期末滞留。循环流转记为内部移动。分别记录单独接收的液料与实际单独或混合移交的废物，并关联处理凭证。核对经库存调节的投入与留存、回收、已证实空气排放、废物和待核差额。 | 按实际配方和废物计 kg | 每次领料、工况变化、清洗、盘点或废物交接 | 验收批组内可归属的开机及纠正作业，含可追溯结转 | 标识与清洗工位、库存、回收和首个废物接收方 | 每 1 m 参考流 | 批次、组成、皮重、校准及废物移交证据 |
| `cp_line_air` | toll_wire_insulation | 电线挤出与标识排放 | 排放源测试、作业日志或相容的因子和活动记录 | 牌号与批号、具体排放源、排口和受纳空气介质、产品与配方、控制装置与工况、浓度或因子基准、采样方法、检出限、气量与干湿基和温压基准、运行时间或加工质量、同期作业与无组织路径的覆盖 | 将牌号、排放源、工单和生产状态与场址实测或适用因子依据的匹配测试关联。对共用排气分别计量，或以完整排口数据核验物理分摊。记录目标物种和相态的采样回收与不足。分开挤出和标识排放、进口或捕集量和环境排放、共用和排除份额。 | 按物质或相容总量计 kg，保留原始单位 | 每个测量或应用因子的工况、控制状态变化及相关批次 | 批组内可归属时段，包括适用的开机、返工和清洗 | 实际最终空气排口、有证据的无组织路径和相应设备 | 每 1 m 参考流 | 排放源测试和因子出处、控制与归属覆盖、限值和不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_unique_length` | reference_product | 将申报批组内已放行且互不重叠的线段按记录单位换算后用米求和为 Q，每段只计一次。要求 Q 大于零。排除暂扣与判废线段、切取试样、重复复卷和交接前已作废的放行。 | cp_title_release、可追溯线段台账和验收状态 | 正的验收长度 Q，单位 m | `us-epa-wire-lci-2008` |
| `calc_wire_and_stock` | 铜与混配料平衡及合格电线 | 电线净质量等于卷盘组合毛重减去实测卷盘和可分离包装皮重。以同批组净质量除以可匹配的验收长度，求得实测线密度。分别对铜与混配料，以期初库存加来料，再扣除期末库存、未用外退、合格电线所含质量及已分类外移的废品、试样和损失。在期初或期末库存中纳入并标明可用、暂扣和在制数量。内部再用在边界平衡中抵消。每次物料流转只计一次，无法归属的差额作为平衡缺口保留。 | cp_material_balance、cp_title_release、cp_residual_release 及可匹配的组成证据 | 电线净质量、线密度、独立的组分平衡及以 kg 计的差额 | `us-epa-wire-lci-2008`；`eu-ilcd-general-lca-2010` |
| `calc_utility_and_fate` | 场址资源与残余物 | 汇总已对账计量时段的可归属购电及补水，再加入有证据的共用份额。以供水、库存变化和已记录的损失核对各用水去向。废物量采用实际移交量，暂存、再用或退回另立台账。根据适用清单证据按受纳介质划分各物质排放。 | cp_utilities、cp_residual_release、经核实的供应和接收记录 | 以 kWh 计的购电、以 m3 计的补水和移交处置水量、废物质量与实际物质排放 | `us-epa-wire-lci-2008`；`eu-ilcd-general-lca-2010` |
| `calc_marking_fluid_balance` | 标识液料及残余物 | 将可归属期初量和领用量与未用退回、期末库存、电线上留存量、回收量、实测移交废物及有证据的排放核对。内部循环仅作流转记录。对挥发性组分采用物种质量基准。如组分平衡有证据且闭合，仅将经核实的挥发份额计入空气排放，并排除留存、捕集及移交部分。记录其他损失并列明未解释差额。 | cp_marking_fluids、cp_line_air、已核实的组成和排口证据 | 按实际投入、移交废物或释放物质计 kg | `tceq-encore-wire-emissions`；`videojet-v4202-wire-ink` |
| `calc_air_source_mass` | 实际挤出及标识空气排放 | 对每个匹配运行时段，将有代表性的控制后质量浓度乘以相同温压和干湿基的气体体积。必要时以气体流量乘相应运行时间求体积。也可将实际活动量乘经核实匹配牌号或配方、作业、控制装置和工况的排放因子。按加工质量计的因子采用实际加工量，包含可归属开机及返工，并将重复加工与运行记录核对。采用产生量因子时须证实捕集、回收或去除以及未覆盖份额。最终排口和有证据的无组织释放各计一次。在 `calc_normalized_inventory` 前将实际排放质量归入验收批组。 | cp_line_air、cp_marking_fluids、cp_title_release | 按空气排放流计的归属量 kg，保留源别及时段出处 | `epa-ap42-pvc-wire-faq`；`tceq-encore-wire-emissions`；`epa-method-18` |
| `calc_air_speciation` | 总量与组分报告 | 同一排放源和时段采用相容的非甲烷挥发性有机物总质量或已识别组分，避免重计。仅当总量和组分采用相同排口、时段、分析范围及质量基准，且其非负差值在不确定性下有证据支持时，才计入总量扣除组分后的余量。仪器信号以碳或标气表示时，换算实际质量须有组成覆盖和响应校正证据。未混配 PVC 管材、混配或压延试验及聚合物总失重不能量化本产线排放。将未匹配的组成、源项覆盖和测量限列为待解决项。 | cp_line_air、排放源测试方法、配方及经核对的基准换算 | 各源各时段不重叠的排放量或证据缺口 | `epa-ap42-pvc-wire-faq`；`epa-method-18`；`epa-voc-test-bases` |
| `calc_normalized_inventory` | 所有前景清单行 | 每个非参考交换的可归属总量仅除以 Q 一次。保留各分子单位以及公用工程和残余物的分别记录。计入结清批组可归属的准备、失败尝试、检验和返工，以及按分配规则留有记录的净结转。 | Q 大于零；已对账的批组作业、材料、残余物和包装 | 每 1 m 参考流的各项交换量 | `us-epa-wire-lci-2008`；`eu-ilcd-general-lca-2010` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope_acceptance` | 合同、牌号和分母 | 保留加工费、两类客供主要投入及委托方保有产出所有权之间可审计的关联。分子和分母使用同一规范及批组。保留导体身份、成品尺寸、电气验收和授权放行检查。 | 加工订单及单列费用、委托方实物交接台账、规范编号、计长器校准、检验结果与放行编号 |
| `dq_balances_and_fates` | 材料、公用工程和残余物的完整性 | 分别核对铜和混配料，区分材料损失与衡器或库存不确定性。跟踪判废、退回、暂存和在制物料，分别记录废物实际去向、废水转移和物质排放覆盖。存在未解决的重大差异时，相关量须待审。 | 校准后的称量与皮重、仪表核验、库存对账、退料记录、处理方签收与缺口记录 |
| `dq_native_and_transfer` | 清单与下游使用 | 互操作交付前，核实与长度属性兼容的原生服务流、每个实际原子交换以及所需的供应方或受纳介质。标明证据不足的范围，明确实物交接关联以防重复计入负荷。 | 原生流及其支持记录、接收或供应方证据、批组记录与覆盖矩阵 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_transaction` | 加工服务适用性 | 核实单列制造加工费、委托方保有导体、主要绝缘料及产出的所有权，以及一个全新、未装配的民用电线牌号的证据。所有权、牌号或另行分类作业的边界有疑问时暂缓确认适用性。 | `unsd-cpc3-notes-2025`；`unsd-isic4-insulated-wire`；`new-england-wire-toll` |
| `validate_length_and_tare` | 归一化 | 按唯一卷盘与线段放行证据重算正的 Q。比对计长和放行记录，核对返工谱系及试样、判废和暂扣线段的排除。按匹配的毛重、皮重和验收长度重算验收千克数及使用到的线密度。未核实的卷盘标称长度或理论质量不能替代实测。 | `us-epa-wire-lci-2008`；`eu-ilcd-general-lca-2010` |
| `validate_activity_and_fates` | 分子覆盖 | 核实一致的报告期、互不重叠的分配份额、独立的铜和绝缘料平衡、包装及各废物实际去向。按留有记录的测量不确定性评估无法解释的差异。实质性的数据缺失仍为待解决项，经证实为零的量和省略的流分别说明。 | `us-epa-wire-lci-2008`；`eu-ilcd-general-lca-2010` |
| `validate_dataset_release` | 互操作清单 | 要求匹配的原生交换身份及适用性、质量和供应方证据。核实委托方发料及接收成品电线与服务之间的关联，使同一制造或上游清单只计一次。重大物料投入、产出、残余物去向或排放覆盖未解决时暂缓交付。 | `unsd-cpc3-notes-2025`；`eu-ilcd-general-lca-2010` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 按一个特定民用铜电线牌号的验收米数归一化的加工服务清单，关联分别记录的客供实物流转。 |
| allowed_use | 当场址、牌号、客供方式、加工路线、验收、边界、计量和去向证据适合所用研究时，作为有代表性的工厂门到门清单。 |
| excluded_use | 交易成品电线清单、综合电缆或线束制造、导体或混配料生产、维修、安装、产品认证和寿命主张。 |
| required_metadata | 订单和费用范围、投入与产出所有权、批次与场址、牌号与尺寸、放行链条、验收长度与净质量、检验标准、分配和背景供应方关联。 |
| required_quality_disclosure | 长度、皮重、组分平衡与公用工程的覆盖及不确定性，其他作业和未归属量，暂存、去向与直接排放证据，未解决的原生流身份和代表性局限。 |
| update_trigger | 所有权或加工协议、电线牌号或验收方法、生产或计量范围、卷盘政策、供应方、残余物去向或有记录的环境覆盖发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [联合国统计司，《CPC 3.0 解释性说明》，2025 年 6 月 30 日，PDF 第 473、482 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 部门的所有权、加工收费和子类边界。 |
| unsd-isic4-insulated-wire | official_guidance | [联合国统计司，ISIC 第 4 修订版 2732 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2732) | 区分绝缘铜电线制造、拉丝和线缆组件。 |
| new-england-wire-toll | literature | [New England Wire Technologies，客户供应材料与代加工订单](https://newenglandwire.com/products/customer-supplied-materials-and-toll-orders/) | 加工方说明可为客供裸导体提供绝缘代加工，并讨论客户供应绝缘料的可能性。 |
| new-england-wire-custom-orders | literature | [New England Wire Technologies，常见问题的通用问题部分](https://newenglandwire.com/faqs/) | 普通定制订单及加工方原材料库存，因此每批仍须独立核验所有权。 |
| us-epa-wire-lci-2008 | literature | [美国环保署环境设计项目，《电线和电缆绝缘与护套》，EPA 744-R-08-001，2008 年，第 1.3.2 和 2.2 节](https://www.epa.gov/sites/default/files/2014-01/documents/wire_lca_full.pdf) | 绝缘加工、公用工程、卷盘检验与残余物去向的清单结构。其综合电缆结果和被省略的铜上游阶段不适用于本服务边界或数量范围。 |
| eu-ilcd-general-lca-2010 | official_guidance | [欧盟委员会联合研究中心，《ILCD 手册：生命周期评价通用指南》，JRC48157，2010 年](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | 通用前景采集和边界，以及细分与分配原则。 |
| epa-ap42-pvc-wire-faq | official_guidance | [美国环保署，《AP-42》第 4 章蒸发损失常见问题“PVC 挤出包覆电线”](https://www.epa.gov/air-emissions-factors-and-quantification/ap-42-chapter-4-evaporation-loss-sources-frequent) | 用于判断电线包覆的配方和测试适用性。未混配 PVC 管材的测试不适用。实验室失重不能单独确定各物质或实际环境排放。 |
| tceq-encore-wire-emissions | literature | [Encore Wire，附件 5A，第 F 节“挤出机”与第 G 节“印刷油墨和溶剂”，PDF 第 59–60 页](https://records.tceq.texas.gov/cs/idcplg?IdcService=TCEQ_EXTERNAL_SEARCH_GET_FILE&Rendition=Web&dID=1218561#page=59) | 企业场址核算说明 PVC 增塑剂受热及油墨和清洗释放路径。其作业覆盖范围和估算假设属于该场址，不移用数值参数。 |
| videojet-v4202-wire-ink | handbook | [Videojet V4202 技术资料，第 1–2 页应用与规格](https://global.videojet.com/wp-content/uploads/dam/pdf/NA%20-%20English/Specification-Sheet/ss-ink-v4202-us.pdf#page=2) | 说明 PVC 电线应用的 2-丁酮型油墨、补充液及多种清洗选择中的一种。单独核实场址实际产品、组成和排放。 |
| epa-method-18 | official_guidance | [美国环保署方法 18，《气相色谱测量气态有机化合物》，第 1–2 节](https://www.epa.gov/emc/method-18-volatile-organic-compounds-gas-chromatography) | 在目标物和采样条件符合方法时对各物种进行测量，场址还须确定气量和覆盖范围。 |
| epa-voc-test-bases | official_guidance | [美国环保署，《关于挥发性有机物问题的答复》，第 3–4 页方法 18、25 和 25A](https://www.epa.gov/sites/default/files/2015-07/documents/20001221.pdf#page=4) | 区分物种质量与按碳或标气折算的响应。换算挥发性有机物质量须有组成和仪器响应依据。 |
