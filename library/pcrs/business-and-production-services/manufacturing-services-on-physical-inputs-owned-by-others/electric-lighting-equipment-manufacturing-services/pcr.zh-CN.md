---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.electric-lighting-equipment-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 客供玻璃瓶有线台灯委托制造

## 1. 范围与适用性

本规则适用于在固定工坊内单独收费制造全新独立式常规有线家用台灯。委托方原先已拥有并提供可识别、洁净、已清空且未经电气改装的玻璃酒瓶或其他玻璃饮料瓶，作为灯具的主要实体。自加工开始至完成，玻璃瓶及制成灯具的所有权始终归同一委托方。服务从工坊有记录地接收玻璃瓶开始，至记录约定的符合性与安全性证据后，由委托方或授权接收方首次实际接收并验收为止。仅交给承运人不足以证明验收。工坊场外的进出运输在前景清单边界之外，交付证据用于完结订单时亦如此。

CPC 3.0 第 88 部门规定加工费用、实体投入和产出所有权的条件，电气照明设备子类援引该说明。ISIC 第 4 版 2740 类包括台式照明灯具制造，并区分玻璃部件和载流布线器件制造。Wax / Wine 的商品页面说明须另行下单并提供委托方自有酒瓶，介绍了不随灯提供可更换光源的有线灯具。Shannon Lamp Service 区分在工坊用客供瓶制灯与销售库存成品。Stage Left Lux 说明由客户提供物件、独立收取改制费用及检验后交还的流程，并展示已完成的委托方威士忌瓶台灯案例。公开服务说明及案例支持该路径的存在。具体工单的适用性取决于实际订单、所有权及验收记录。参见 `unsd-cpc3-notes-2025`、`unsd-isic4-lighting`、`wax-wine-custom-bottle`、`shannon-bottle-lamps`、`stage-left-conversion` 和 `stage-left-whisky-bottle`。

排除工坊自有玻璃瓶、成品销售、单独设计、既有灯具维修或重新布线、独立销售的配件或灯罩、单独出售的布线器件或灯泡、电池供电灯具、联网灯具、嵌入式灯具、现场安装、进出运输、使用及寿命终结。验收配置中未随灯具供应的可更换灯泡在实体交还范围之外。纳入可归属的工坊检验和实际使用的检验耗材；按验收配置建模，若约定配置包含灯罩，则纳入灯罩。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.electric-lighting-equipment-manufacturing-services |
| classification_refs | 清单中的 CPC 3.0 对应关系为较窄映射，仅涵盖电气照明设备制造服务中的一条路径。验收决定参见正式映射。 |
| covered_products | 单独收费、以客供原非电气玻璃饮料瓶为主要实体，首次制造独立式有线家用台灯的服务。 |
| excluded_products | 使用自有库存生产并销售的成品、其他家居物品、单独销售的替换灯罩和布线器件或灯泡、单独设计、重新布线、维修、安装及其他照明路径。 |
| representative_product | 交付一盏首次验收合格的有线玻璃瓶台灯的付费服务。 |
| production_route | 接收客供瓶、准备、首次装配、记录约定的符合性和安全性证据、按需包装、交还并验收。 |
| market_state | 首次实际交还并验收时完成的制造服务，与委托方所有灯具的实体交接关联。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 以合格的客供玻璃饮料瓶首次委托制造完整的独立式有线家用台灯。 |
| How much | 一盏已验收台灯。 |
| How well | 同一玻璃瓶仍为灯具主要实体，放行配置符合订单验收条件，符合性、安全判定及实际客户验收可追溯至同一灯具。 |
| How long or cycle | 自接收到首次交还并验收的一个完整周期。以结案工单组核算，纳入可归属的失败工单及返工。 |
| reference_flow_link | reference_product |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的客供玻璃瓶台灯制造服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 服务订单与单列的制造费用; 可识别、洁净、已清空且原非电气的客供玻璃饮料瓶及其制成灯具的连续所有权; 玻璃瓶、工单与灯具标识; 场址、报告期及相容的放行配置; 灯罩是否随附及可更换灯泡状态; 约定的验收证据、授权及首次实际交还; 能源、库存、包装及剩余物的覆盖情况 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| first_accepted_count | reference_product | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每个适用的灯具标识于首次交还并验收后计数一次。保留取消、拒收、暂存及返工事件。此前的检验、复检、包装与发运事件不计数。 |
| physical_transfer_mass | accepted_fixture | How well | kg | 以核验后的皮重称量验收配置下交还灯具的净质量，排除包装及另行提供的灯泡或配件。接收时玻璃瓶质量与放行时灯具质量分别计量。 |
| workshop_energy | site_electricity | 能量 | kWh | 使用工坊作业、检验及可归属辅助活动的实测有功电量。保留原始读数、时段和归属记录。若数据集使用 MJ，则按每 kWh 计 3.6 MJ 换算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 工坊接收已标识、洁净、已清空且原非电气的客供玻璃瓶，核对并记录所有权、瓶体状态及拟加工范围。 |
| starting_condition_role | 将客供玻璃瓶记录为付费服务的实体投入转移。 |
| product_classification_scope | 以可识别的客供玻璃瓶作为主要实体，首次制造全新有线家用台灯的订单。 |
| recursive_input_rule | 按实际标识追踪领用部件和构成材料。车间台账独立追踪在制品、更换件及内部退库，每项最终向外流转只记录一次。 |
| upstream_dataset_requirement | 识别可归属的新部件、耗材、交付包装、电力及处理服务的供应方。按使用该清单的研究所披露的前一生命周期处理约定关联客供瓶清单一次。 |
| disclosure | 披露工坊、工单组、所有权和验收节点证据、实际配置、排除项、计量和库存对账、材料最终去向。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| boundary_owner_acceptance | 订单、主要实体及放行 | 核验单列制造费用、连续客户所有权、指定瓶体为主要实体，以及记录符合性和安全判定后的实际交还与验收。实体移交与计费服务分别记录。 | `unsd-cpc3-notes-2025`; `wax-wine-custom-bottle`; `stage-left-conversion` |
| boundary_workshop | 工坊前景系统 | 纳入实际接收、内部搬运、准备、制造、首次检验、验收前返工、可归属辅助活动及交付包装。区分另行销售的货品、纯设计订单、维修、其他制造及单独建模的运输或现场活动。 工单应识别实际采取的完整瓶体装配、干式作业或湿式玻璃作业，依据工坊凭证区分。不能因灯具销售推定进行切削、使用冷却水或发生环境排放。 | `unsd-isic4-lighting`; `shannon-bottle-lamps`; `stage-left-conversion`; `eu-ilcd-general-lca` |
| boundary_residuals | 剩余物与排放途径 | 依据实际保管或交接记录追溯未用及拒收的客有返还物，并与处置分开。按材料和实际去向记录移交给接收方的废物。适用时，将外送处理废水及有证据的各项直接排放分别列为原子流，并记录直接排放的受纳环境介质。 | `unsd-cpc3-notes-2025`; `eu-ilcd-general-lca` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| bottle_luminaire_manufacture | 客供玻璃瓶台灯制造与首次交还 | required | 一个固定工坊内采用相容放行配置、符合收费服务条件的一组已结案订单。 | 门到门的制造、检验及交还验收。 | reference_product |

本规则使用一个前景过程，分别保存订单、工坊活动、库存、检验、交还及废物台账。示例零件和包装清单卡仅适用于确有记录的相应物品。其他实际消耗或排出的材料与流应逐项设原子交换行，包括实际耗材、包装及各类废物。有证据的未发生情形应与数据缺失区分。公开资料未提供可代表此服务的部件耗用、作业和检验用电、成品率或废物数量及范围。

### 过程：客供玻璃瓶台灯制造与首次交还（`bottle_luminaire_manufacture`）

#### 输入

##### 产品流

###### 委托方所有的空玻璃饮料瓶（`owner_bottle`）

进场时追溯并称量分配至已结案工单组的每个客供瓶，排除运输包装。同一瓶体返工时仅计一次。

- 选定流：委托方所有的空玻璃饮料瓶
- 流属性/单位：质量 / kg
- 数量规则：接收瓶体的净质量除以 N.
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 件参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`wax-wine-custom-bottle`；`shannon-bottle-lamps`

###### 随灯具交付的外购电源线组件（`corded_set`）

仅用于有凭证并作为单一库存件外购的电源线组件。若不同零件分列库存，则按实际领用分别建行。计入失败工单已消耗零件，扣除未用退库件。

- 选定流：随灯具交付的外购电源线组件
- 流属性/单位：质量 / kg
- 数量规则：电源线组件记录领用的净质量除以 N.
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 件参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`wax-wine-custom-bottle`；`eu-ilcd-general-lca`

###### 灯座用橡胶瓶颈转接件（`rubber_bottle_neck_adapter`）

有料号且实际单独领用橡胶转接件装配瓶颈灯座时纳入。已随灯座组件计入的套件部件不另设产品交换。

- 选定流：灯座用橡胶瓶颈转接件
- 流属性/单位：质量 / kg
- 数量规则：经核实的可归属净量 kg 除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 件参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`westinghouse-bottle-adapter`

###### 瓶玻璃湿作业用市政供水（`wet_glass_municipal_water`）

仅在有凭证的湿式玻璃作业实际补充市政水时纳入。只计新增供水，内部循环在作业台账核对。

- 选定流：瓶玻璃湿作业用市政供水
- 流属性/单位：体积 / m3
- 数量规则：经核实的可归属净量 m3 除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 件参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`doe-glass-wet-work`

###### 外购可换灯泡灯座（`lamp_holder`）

用于单独领用的灯座。区分装入成品、失败耗用及未用退库的数量。已纳入核验组件的灯座保留在组件库存项内。

- 选定流：外购可换灯泡灯座
- 流属性/单位：质量 / kg
- 数量规则：单独领用灯座的净质量除以 N.
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 件参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`wax-wine-custom-bottle`；`stage-left-conversion`

###### 外购台灯灯罩（`lamp_shade`）

用于订单包含且可识别的外购灯罩。追踪实际型号和库存。场内制作且可归属的灯罩应采用相应生产清单，与无关或单独出售的灯罩区分。

- 选定流：外购台灯灯罩
- 流属性/单位：质量 / kg
- 数量规则：可归属外购灯罩领用的净质量除以 N.
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 件参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`shannon-bottle-lamps`；`eu-ilcd-general-lca`

###### 一次性交付用瓦楞纸箱（`packing_carton`）

用于交还时实际领用的一次性瓦楞纸箱。其他包装按实际材料和证据分别记录。可重复使用的包装按有凭证的使用与更换量分摊，所有包装与灯具净质量分列。

- 选定流：一次性交付用瓦楞纸箱
- 流属性/单位：质量 / kg
- 数量规则：耗用的一次性瓦楞纸箱质量除以 N.
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 件参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eu-ilcd-general-lca`

###### 供固定工坊使用的外购电网电力（`site_electricity`）

适用于实际电网供电。按匹配计量时间窗覆盖实际准备、装配、检验和可归属共用负荷，含重复作业。

- 选定流：供固定工坊使用的外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：经对账可归属的实测 kWh 除以 N.
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 件参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eu-ilcd-general-lca`

#### 输出

##### 产品流

###### 已验收的客供玻璃瓶台灯制造服务（`reference_product`）

每首次实际交还并验收一盏符合范围的新台灯记一个付费服务单位。同一工单关联外转的灯具实体。

- 选定流：已验收的客供玻璃瓶台灯制造服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 件参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes-2025`；`stage-left-conversion`

###### 已验收并交还委托方的玻璃瓶台灯（`accepted_fixture`）

以同一工单和灯具标识记录验收净配置与委托方接收情况。包装及另行提供的灯泡和配件分别记录。该交换用于下游关联的灯具实体转移。

- 选定流：已验收并交还委托方的玻璃瓶台灯
- 流属性/单位：质量 / kg
- 数量规则：实际验收灯具净质量之和除以 N.
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 件参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes-2025`；`stage-left-conversion`

###### 退回委托方的可用未改制玻璃瓶（`unconverted_return`）

适用于符合路径但失败或取消并已经结案工单中实际退还的可用瓶体。退还有改动或被拒收的物件时，按实际状态与去向另行记录。

- 选定流：退回委托方的可用未改制玻璃瓶
- 流属性/单位：质量 / kg
- 数量规则：实际退还的可用未改制瓶体净质量除以 N.
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 件参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes-2025`；`eu-ilcd-general-lca`

##### 废物流

###### 送处理的单独分离玻璃钻孔污泥（`glass_drilling_sludge`）

有单独废物接收凭证并实测湿净质量时，计入从湿钻孔液中单独分离的污泥。已计入混合玻璃废物或随废液移交的残余物不再计。

- 选定流：送处理的单独分离玻璃钻孔污泥
- 流属性/单位：质量 / kg
- 数量规则：经核实的可归属净量 kg 除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 件参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`doe-glass-wet-work`

###### 送处理的玻璃湿钻孔废水（`glass_wet_work_wastewater`）

仅计实测且实际移交处理的作业废水，含随该股废水转移的悬浮物。与内部循环留存量、已单独转移的固体和经核实的直接排放分开。

- 选定流：送处理的玻璃湿钻孔废水
- 流属性/单位：体积 / m3
- 数量规则：经核实的可归属净量 m3 除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 件参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`doe-glass-wet-work`

###### 移交废物接收方的分类玻璃残余物（`glass_waste`）

用于实际分类并作为废物移交的玻璃碎片、切余及破损瓶。适用时记录委托方处置授权，并记录接收方和处理路径。

- 选定流：移交废物接收方的分类玻璃残余物
- 流属性/单位：质量 / kg
- 数量规则：转出的分类废玻璃净质量除以 N.
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 件参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eu-ilcd-general-lca`

###### 分类报废的电气部件（`electrical_waste`）

记录实际移交有凭证接收方的损坏或更换下来的电气部件。按证据和要求区分材料或危险类别。

- 选定流：分类报废的电气部件
- 流属性/单位：质量 / kg
- 数量规则：单独移交的报废电气部件净质量除以 N.
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 件参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eu-ilcd-general-lca`

###### 送废物处理的报废装配灯具（`mixed_fixture_waste`）

适用于作为整件废物移交的失败装配灯具。若移交前已拆分部件，则逐项记录实际废物流，不再按整件登记。业主退还物或暂存件不计作外送废物。

- 选定流：送废物处理的报废装配灯具
- 流属性/单位：质量 / kg
- 数量规则：移交废物接收方的报废装配灯具净质量除以 N.
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 件参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eu-ilcd-general-lca`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| allocate_closed_cohort | 可直接归属的活动 | 将实际准备、装配、初次检验、拒收、返工与复检归入对应工单。未结案工单留作在制品，继转活动记录在所属工单组结案时纳入一次。将合格路径下未交付工单的资源消耗和剩余物归入路线和配置相同的工单组。无正验收计数的工单组不能生成归一化数据集。 | `eu-ilcd-general-lca` |
| allocate_shared_support | 共用电力及设备 | 优先采用分项实测。必须归属共用负荷时，使用与计量时段匹配且有记录的物理驱动量，例如实测设备电量，或结合实测负荷的作业时长。各适用工单、未结案工单与其他作业的归属量应与该时段实测量对账。披露未能归属的负荷，若驱动量显著影响结果，则报告敏感性。 | `eu-ilcd-general-lca` |
| allocate_transfers | 返还产权材料和剩余物 | 客供瓶接收与制成灯具交还构成同一付费服务中的实体链。可用材料返还和有记录的废料转出不增加服务单位，也不自动产生回收抵扣。若实际存在可销售共产品，应记录其功能和数量，按下游研究所声明的多功能处理方法建模。 | `unsd-cpc3-notes-2025`; `eu-ilcd-general-lca` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_release | bottle_luminaire_manufacture | 参考服务和委托方产权保管 | 服务订单及交还台账 | 订单、单列费用及付款或结算记录；所有权条款；瓶体及灯具标识；瓶体状态；验收配置；检验引用及判定；授权验收、时间及首次交还；拒收、取消、暂存和返工标识 | 将客供物件接收和单列费用对应到同一灯具与批准的符合性记录。用签收验收记录，或匹配的送达记录与有日期的客户验收，核实实际首次验收。 | item | 每次接收、状态变更和交还 | 每个适用工单从接收到首次验收交还或其他有据的结案 | 指定固定工坊及对应交还活动 | 每组已结案订单按唯一灯具记录首次验收数量，其他状态分列 | 订单条款、费用凭证或结算记录、接收记录、检验记录及验收凭证按工单和灯具标识对账 |
| cp_stock_mass | bottle_luminaire_manufacture | 实物投入、库存及灯具转移 | 库存和皮重台账 | 批次或物件标识；实际包装及部件；期初、收货、领用、退库及期末记录；净重和皮重；对应灯具及配置 | 依据批次记录核对部件领用和未用部件退库。分别称量瓶体和放行灯具并核验皮重。包装单独称量，保留实际供应方标识及实测或有凭证的批次质量。 | kg | 每次接收、库存移动、包装或放行 | 已结案工单的全部匹配活动，含有记录的继转量 | 指定工坊、分配库位及交付包装点 | 按工单和材料匹配交易及净质量，区分客户所有物与采购库存 | 出入库凭证、供应记录、核验后的称量结果及对账报告 |
| cp_meter | bottle_luminaire_manufacture | 工坊电力 | 用电分表与作业日志 | 电表标识及范围；供应方；起止读数或分时 kWh；时间；活动及工单；共用驱动量及其他负荷 | 用经核验的分表或便携式电能表计量实际作业，含初次符合性检查和返工重检。使不重叠的计量时段与活动对应，并按实测总量核对共用负荷分配。 | kWh | 每个适用的计量活动或共用计量时段 | 已结案工单组的记录作业，含有据继转部分 | 工坊供电及单独识别的设备或线路 | 汇总直接量与按有据物理驱动量分配的共用实测量 | 电表核验、原始读数、作业日志及归属对账 |
| cp_fates | bottle_luminaire_manufacture | 返还、废物和观测到的排放 | 剩余物及排放台账 | 工单和剩余物标识；形态及组成；净质量；保管、暂存或再利用状态；接收方和去向；如有排放则记物质和介质；日期及数量；实际安装件和玻璃作业方式、计量及复位、补水及库存、含水污泥实测皮重及适用的水分、出流量、独立接收方及已证实的排口 | 将玻璃瓶、灯具、剩余物标识与实际业主签收记录和分类废物凭证核对。使用现场记录追溯接收方、去向及有证据的直接排放。分别记录有据的零与证据缺失。 | kg 或流的实测单位、m3 | 每次移动或有记录的排放时段 | 已结案工单组的全部归属活动及去向记录 | 工坊暂存、向委托方交还以及持证或另有凭证的接收方 | 按标识、目的地及去向汇总不同外部流；内部库存单独对账 | 皮重记录、保管台账、废物凭证、排放证据和差异登记表 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_first_accepted | reference_product | 汇总已结案工单组中符合条件、首次实际交还并验收的唯一灯具计数为 N。去除重复放行；单列失败工单且不增加服务计数。 | cp_order_release | N，验收件数 | `unsd-cpc3-notes-2025`; `stage-left-conversion` |
| calc_material_balance | 材料投入、转移与剩余物 | 按各材料及客有物料或工坊库存台账，以期初加流入对账期末库存、验收灯具中的材料、退还的客有物、废物及有据排放。抵消内部移动。以各组成质量核对不含包装的成品净质量。分别记录未解释差异和计量不确定性。 | cp_stock_mass, cp_order_release, cp_fates | 各类物料质量总量和差异 | `eu-ilcd-general-lca` |
| calc_mount_and_wet_glass | rubber_bottle_neck_adapter; wet_glass_municipal_water; glass_drilling_sludge; glass_wet_work_wastewater | 单独领用的安装件独立计量，核对装配、未用及废弃量。湿作业按计量新增水及期初水量与期末量、移交和有凭证损失核对。分离污泥按实测毛重扣除皮重，保留湿质量和含水率。只有接收记录证明物料去向不重叠时才分别计量液相和固相。污泥混入废液一并移交时只计一次废液。直接排放按实际介质另行核实。各归属原始量统一交由 N 归一化。 | cp_stock_mass; cp_fates; calc_first_accepted | 匹配工单的可归属原始 kg 与 m3 | `westinghouse-bottle-adapter`; `doe-glass-wet-work` |
| calc_meter_total | site_electricity | 按计量时段汇总互不重叠的直接电量与可归属共用电量。按照时段对全部活动对账，未归属量分列。 | cp_meter, cp_order_release | 可归属 kWh 及对账结果 | `eu-ilcd-general-lca` |
| calc_per_accepted_item | 所有前景清单行 | 每项经对账的交换总量除以正数 N 一次并保留分子单位。纳入可归属失败工单及返工的实测负荷，未结案数量待纳入结案工单组时计入。 | N; cp_stock_mass; cp_meter; cp_fates | 每 1 件参考流的各项交换量 | `eu-ilcd-general-lca` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_title_and_gate | 范围和验收数量 | 对计数的每盏灯具核查主要实体、连续所有权、单列制造费、首次实际交还验收及适用的符合性与安全判定。 | 合同、发票、带标识的接收记录、灯具记录及验收凭证 |
| dq_matched_workshop | 库存、资源及拒收 | 使用活动与放行相匹配的工单组、已核验的电表和皮重、可追溯的物料及实际剩余物去向。分列未覆盖、有据未发生、在制品、估计份额及未解释差异。 | 时段记录、秤具、工单日志、库存对账及交接或废物凭证 |
| dq_native_links | 可移植清单 | 发布可互操作的数据前，核验相容的原生服务和实际各项原子交换标识，以及相关供应方或受纳环境介质。保留客有实体链，防止重复计入服务或客供瓶上游负荷。 | 原生参考流和交换记录、披露的前一生命周期处理约定、保管凭证及覆盖范围台账 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_eligibility | 每个归属工单 | 核对接收标识、订单、单列服务费和连续所有权。确认原非电气玻璃饮料瓶构成首次制成的完整有线台灯的主要实体。对所有权、主要实体或费用拆分不清的工单待审。 | `unsd-cpc3-notes-2025`; `unsd-isic4-lighting`; `wax-wine-custom-bottle` |
| validate_acceptance | 服务分母和实体转移 | 依据各唯一灯具首次交还、符合性判定和实际验收独立复算正数 N，核对可拆配件配置与灯具净质量。失败、暂存及重复事件不得计入 N。 | `stage-left-conversion`; `eu-ilcd-general-lca` |
| validate_reconciliation | 资源、剩余物和归一化 | 复算匹配结案工单组的电力、库存、交接、废物流总量及归一化结果。验证活动无重叠、去向有实测或凭证、缺失证据单列，并审查未解释的显著物料差异。 | `eu-ilcd-general-lca` |
| validate_interoperable_release | 发布清单 | 要求核验交换标识和基准、应有的供应方及受纳环境介质、边界覆盖和业主转移链。关键前景证据缺失或仍有重大未解决问题而无法复算时，暂停发布。 | `unsd-cpc3-notes-2025`; `eu-ilcd-general-lca` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 以每盏验收的客供玻璃瓶台灯为基准的工坊制造清单，与独立追溯的委托方资产关联。 |
| allowed_use | 用于相近固定工坊、客有玻璃瓶路径、服务范围与灯具配置且数据覆盖匹配的门到门建模。 |
| excluded_use | 交易灯具清单、维修、安装、安全认证、寿命表现、照明提供、避免制造新产品或避免废物的主张。 |
| required_metadata | 订单及费用适用性、连续所有权、灯具配置、检验及实际验收证据、工坊和工单组、净量、共用驱动量、数据覆盖和处置去向。 |
| required_quality_disclosure | 库存、电量、称量、验收和去向覆盖；不确定性；缺失的实测数据或相容原生流；前一生命周期处理约定与代表性限制。 |
| update_trigger | 所有权或收费条款、主要实体、工坊路径、灯具系列、验收节点、相关计量或供应覆盖或剩余物处理发生变更。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [联合国统计司，CPC 3.0 版解释性说明，2025 年 6 月 30 日，PDF 第 473、482 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=482) | 第 88 部门服务费用和所有权条件及该子类的交叉引用。 |
| unsd-isic4-lighting | official_guidance | [联合国统计司，ISIC 第 4 版 2740 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2740) | 台式灯具制造及其与玻璃部件和载流布线器件制造的区别。 |
| wax-wine-custom-bottle | literature | [Wax / Wine，定制酒瓶台灯订单](https://waxwine.co.uk/products/custom-order-wine-bottle-lamp) | 另行下单并要求客供自有酒瓶的服务形式，以及不含可更换灯泡的有线配置。 |
| shannon-bottle-lamps | literature | [Shannon Lamp Service，定制肯塔基波本威士忌瓶台灯](https://www.shannonlamp.com/ky-bourbon-lamps) | 以客供玻璃瓶在工坊制灯，与销售库存灯具区分；支持部件与灯罩选项。 |
| stage-left-conversion | literature | [Stage Left Lux，旧物改制照明服务](https://www.stageleftlux.co.uk/lighting-conversion-upcycling-service) | 独立收费的业主物品改制、首次检验与交还。其其他技术超出本规则范围。 |
| stage-left-whisky-bottle | literature | [Stage Left Lux，尊尼获加威士忌瓶定制台灯](https://www.stageleftlux.co.uk/recent-projects/jonnie-walker-bottle-lamp) | 具名工坊完成的客委托瓶体台灯案例。案例含支撑框架，每单仍应另核实瓶体是否为主要实体。 |
| westinghouse-bottle-adapter | literature | [Westinghouse 7002500](https://westinghouse.com/products/lighting-accessories-light-fixture-accessories-lamp-accessories-and-hardware-make-a-lamp-kit-7002500-aspx) | 说明可独立识别的橡胶转接件选项，不能证明实际贸易订单。 |
| doe-glass-wet-work | official_guidance | [U.S. DOE, Energy and Environmental Profile of the U.S. Glass Industry, p. 92 of PDF](https://www.energy.gov/sites/prod/files/2013/11/f4/glass2002profile.pdf#page=92) | 说明用水进行玻璃湿钻孔及其颗粒物，不提供工坊用量。 |
| eu-ilcd-general-lca | official_guidance | [欧盟委员会联合研究中心，ILCD 手册，生命周期评价通用详细指南，JRC48157，2010 年](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | 通用前景边界、过程拆分、数据采集、清单质量及分配。 |
