---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.hazardous-waste-preparation-consolidation-and-storage-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 废旧车用铅酸蓄电池的场站暂存与集并服务

## 1. 范围与适用性

适用于有明确付费范围的场站暂存与集并服务。接收对象为已闭合、完整的常规报废车用铅酸蓄电池，且场址适用制度下的记录确认该批次属于危险废物流。运营方在申报的场站关口签收合格电池，对其保管的完整电池逐批核账，直至同一批废物在场站首次经核实交给获授权的接收方或承运人。集并指合并可追溯的完整合格批次以待发运。整个服务期间电池保持闭合，物料状态不变。

联合国统计司的解释性说明涵盖危险废物集并、暂存及转运站服务。美国俄勒冈州哥伦比亚县的收费表列出车用铅酸蓄电池接收费，其电池项目公告描述了回收前的暂存，转运站招标材料描述了场站运营、称量和收费。上述材料证明实际存在收费接收及场站运营，但未披露单独定价的暂存环节、已交接的车用电池批次或该批次的实测资源。英国环境署格兰奇磨坊巷场站许可独立证明该场址具有接收至转出的危险废物业务，不含处理和重新包装，并列明准入的含铅电池废物流。该许可未证明收费或实际处理量。俄勒冈州相关规定区分回收前的接收或暂存与处置，以及废物去向与零售回收。每项研究须采用自身的费用归属、场址和批次凭据。适用家庭来源豁免或电池回收制度时，只有记录仍按场址适用制度明确认定具体危险废物流，才可纳入。县收费凭据不确立危险废物分类，英国许可适用于其自身获授权的业务。

排除产生者现场贮存、上游收集和运输、发运后道路运输、独立中介、电池以旧换新或收购、可再用或新电池、非危险废物流、混合化学体系、进场时已破损或开封的电池、整车拆解、电池开启或破拆、处理、材料回收及处置。废物法律所有权与实际保管责任可以在不同环节转移。分别按合同和签收证据记录。场站交付的是服务，出场电池仍为废物。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.hazardous-waste-preparation-consolidation-and-storage-services |
| classification_refs | 见清单中唯一的危险废物准备、集并和暂存服务较窄范围分类引用。 |
| covered_products | 范围明确且付费的场站暂存与集并服务，接收已闭合完整、属于危险废物的常规报废车用铅酸蓄电池，并完成经核实的首次出场交接 |
| excluded_products | 收集、发运后运输、产生者现场贮存、电池交易、非危险废物流、拆解、处理、回收及处置 |
| representative_product | 每一 kg 经核实净装载并完成交接的合格电池所对应的暂存与集并服务 |
| production_route | 关口签收、可追溯的完整电池暂存、不改变电池状态的集并，以及有凭据的出场保管责任交接 |
| market_state | 在申报场址已交付的已对账批次内的完成部分，且付费范围有独立凭据 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完整废旧车用铅酸蓄电池完成场站暂存与集并的服务 |
| How much | 经直接称量净重且装载用于首次经核实出场交接的合格废物 1 kg |
| How well | 完成批次的废物身份、验收和存量溯源、称量净重、发运与保管责任交接记录一致 |
| How long or cycle | 自场站关口签收至首次经核实的出场交接，报告期首尾库存已对账 |
| reference_flow_link | `completed_holding_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经核实完成的车用铅酸蓄电池暂存与集并服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 场站和管辖地; 运营方、付款方和付费范围; 申报批次及报告期; 合格化学体系、废物认定及完整报废状态; 进场和期初、期末库存标识; 匹配的实测净重及皮重记录; 签署的出场交接及首位获授权保管方; 废物所有权及下游责任; 排除事项、重复作业和未解决差异 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_mass` | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 在已对账批次内，加总与同一经核实出场交接匹配的合格电池直接称量装载净重。使用可追溯的秤上净重，或用实测毛重减实测皮重，匹配同一装载并扣除非电池物。共载时须具备合格部分的独立直接称重。电池件数、收费、容器容量和假设单重均不能构成参考量。 |
| `stock_mass` | 进场与库存 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 在两个截止点按可追溯批次分别盘点完整电池和留存异常库存，使用同一质量状态的称重记录或同期实测证明其净重。进场亦以此基础采用实测净重。保留原始单位、换算、衡器标识、皮重、修约及不确定性。 |
| `meter_basis` | 场站电量 | 能量 | kWh | 保留匹配的计量区间、场址、仪表覆盖范围、单位和实测读数。共享使用量须有独立活动记录支撑归属。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在申报设施签收关口，可独立识别的一批已废弃、已闭合且完整的常规车用铅酸蓄电池，场址记录表明其符合危险废物流条件，并已签收进入设施保管。 |
| starting_condition_role | 进入的是废物实物流。此前电池生产、使用、废弃、收集及进场运输在本服务边界之外。 |
| product_classification_scope | 范围明确的付费场站暂存与集并，至凭据齐全的首次获授权出场交接，含可归属的场内移动和装载。 |
| recursive_input_rule | 若场站关口或暂存任务分包，明确任务与合同范围。使用相容的外购服务清单，或在本清单中分解其资源，同一任务只计一次。 |
| upstream_dataset_requirement | 将实际外购物品或服务与身份、单位、地理、时期及任务范围相容的上游清单关联。在首次交接时明确下游责任，将后续运输或处理关联到前景之外。 |
| disclosure | 申报场址、付费范围、签收状态、进场和存量溯源、出场关口及保管方、法律所有权与实际保管的区别、实际或未核实的下游去向。记录异常、排除和计量范围。 |

### 边界规则

| rule_id | 适用对象 | 规则 | 来源 |
| --- | --- | --- | --- |
| `eligible_paid_stage` | battery_holding_transfer | 用合同、运营费表、工单或发票证明付费的暂存与集并环节。捆绑服务须有互不重叠的付费范围分配凭据和独立场址活动记录。仅凭捆绑进场收费或场站受监管的事实，无法证明该环节的费用归属或批次属于危险废物。 | unsd-cpc-30-notes; columbia-transfer-fees; columbia-transfer-rfp-2025; oregon-ors-459; oregon-deq-waste-batteries |
| `gate_cutoffs` | battery_holding_transfer | 纳入签收关口、可归属的保管、完整批次集并、场内移动和装载、记录核对及首次获授权出场交接。排除签收前的收集和产生者贮存、下游运输与加工，以及电池收购或分选处理交易。 | unsd-cpc-30-notes; columbia-battery-program-2026; ea-grange-mill-ar8-2026; oregon-ors-459 |
| `failed_and_residual_scope` | battery_holding_transfer | 将可归属的尝试、被拒绝的发运和重复场内移动记入资源台账。拒收物不计入已收库存。签收后变为不合格的电池及有实测依据的残余物在台账中单独区分，跟踪其实际去向。未解释的库存差异不得作为废物输出或直接排放。 | ea-grange-mill-ar8-2026; jrc-ilcd-inventory-2010 |
| `in_custody_electrolyte_exception` | 完好电池入场后意外泄漏 | 将保管中破损、受控泄漏或已核实的环境逸出与原合格批号关联。异常路径仅涵盖有记录的围护、留存废物及实际首次移交。主动排液、开启电池、以中和为目的的处理和发运后加工作业都不属于本服务。只有保持封闭且未经改变的电池构成合格发运。 | ea-grange-mill-ar8-2026; ea-battery-damage-exceptions; ea-battery-storage; ea-battery-chemistry |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| battery_holding_transfer | 场站暂存、集并及首次出场交接 | required | 完整合格批次有已核实付费范围和从签收到交接的记录 | 核算从进场签收至首次匹配交接的场站资源与存量 | 净装载并交接的合格废物 1 kg |

### 过程：场站暂存、集并及首次出场交接（`battery_holding_transfer`）

采用一个前景过程，分别保留进场、暂存、集并、发运和异常环节的标识。每张流卡对应一个可独立识别的交换。其他有证据且可归属的投入、废物和基本流输出逐项建卡。按实际场址及范围采集用量。有凭据显示未发生时才可填零或不适用，并披露缺失观察值。

#### 输入

##### 产品流

###### 外购电网电力（`facility_grid_electricity`）

记录可归属于所申报的实际活动及重复作业的电网电量。归一化前核对共用仪表的覆盖范围。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总直接归属和有凭据分配的实测电量，再除以同一批次经核实的出场净重 kg。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`jrc-ilcd-inventory-2010`

###### 聚丙烯化学品泄漏吸附垫（`polypropylene_electrolyte_sorbent`）

仅记录合格电池保管中电解液异常事件实际单独领用，且有证据核实聚丙烯材质及所用产品的垫材。核实批次、干基净质量和实际用量；排除未用库存及其他处置材料。其他产品按实际标识建模。

- 选定流：聚丙烯化学品泄漏吸附垫
- 流属性/单位：质量 / kg
- 数量规则：经证实的可归属千克数除以 D。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_electrolyte_exception`
- 来源：`brady-polypropylene-chemical-pad`；`ea-battery-storage`

###### 新领用木托盘（`wooden_pallet_input`）

纳入存货凭据支持的本环节外购消耗。木托盘属共用周转库存时，按有记录的实际使用分配并核对周转总账。

- 选定流：木托盘
- 流属性/单位：件数 / item
- 数量规则：扣除有记录的未使用退库，按实际使用分配可重复使用托盘的有凭据份额，再除以同一批次经核实的出场净重 kg。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`jrc-ilcd-inventory-2010`

##### 废物流

###### 已接收的废旧车用蓄电池（`received_vehicle_battery_waste`）

只记录实际签收进入场站保管的完整合格废物。期初留存量为库存状态，不重复计作进场交换。

- 选定流：完整废旧车用铅酸蓄电池废物
- 流属性/单位：质量 / kg
- 数量规则：采用归属于完成批次的实际合格进场废物实测净重 kg。若纳入批次于报告期前进场，从期初存量历史追溯原进场事件一次，不另增进场交换。另保留报告期存量台账。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`columbia-transfer-fees`, `ea-grange-mill-ar8-2026`

#### 输出

##### 产品流

###### 完成的暂存与集并（`completed_holding_service`）

按经核实的交接净质量计量服务产出。每净装载并交接 1 kg 合格废物，对应申报质量基准的 1 kg 完成服务。电池的同一物理质量另记为废物输出。

- 选定流：经核实完成的车用铅酸蓄电池暂存与集并服务
- 流属性/单位：质量 / kg
- 数量规则：1 kg
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`unsd-cpc-30-notes`, `ea-grange-mill-ar8-2026`

##### 废物流

###### 合格出场的废旧车用蓄电池（`dispatched_vehicle_battery_waste`）

每个直接称量的批次在有凭据的首次出场保管交接时仅计一次。保留废物身份及下游责任方。

- 选定流：完整废旧车用铅酸蓄电池废物
- 流属性/单位：质量 / kg
- 数量规则：已匹配的合格批次经核实的装载净重只加总一次。按服务参考基准，同一物理交接相当于每参考流输出 1 kg 废物。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`ea-grange-mill-ar8-2026`, `oregon-ors-459`

###### 暂存期间破损且单独交接的废旧车用蓄电池（`damaged_vehicle_battery_waste`）

初始合格电池后续破损且经独立异常路径出场时，保留单独交接证据及电池实物剩余净质量。电池、捕集电解液和应急材料不可分离地移交时，实际混合废物仅计量一次。仅有场内状态变化不构成出场交换。

- 选定流：破损废旧车用铅酸蓄电池废物
- 流属性/单位：质量 / kg
- 数量规则：采用有凭据的异常路径实测交接净重 kg，并从合格完成量中排除。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`jrc-ilcd-inventory-2010`

###### 单独移交的铅酸蓄电池泄漏废电解液（`leaked_battery_electrolyte_waste`）

适用于合格完好电池入场后意外泄漏而单独收集并实际移交给有记录接收方的液体。记录实测净液量、组成和去向，不将其直接当作纯酸质量。区分暂存、已收集液体及实际外部释放。捕集物流实际混合时，经核实的混合废物只计一次，后续处理排除在本阶段外。

- 选定流：单独移交的铅酸蓄电池泄漏废电解液
- 流属性/单位：质量 / kg
- 数量规则：经证实的可归属千克数除以 D。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_electrolyte_exception`
- 来源：`ea-battery-chemistry`；`ea-battery-storage`

###### 受铅酸蓄电池电解液污染的废聚丙烯吸附垫（`spent_electrolyte_sorbent_pad`）

仅用于实际分开称量且首个接收方已核实的废吸附垫。采用湿基净质量，排除容器皮重和单独排出的液体。与破损电池或游离电解液混装且不可分离时，按已识别的混合废物实际净质量只计一次。经独立核实的组分量仅纳入物料台账。

- 选定流：受铅酸蓄电池电解液污染的废聚丙烯吸附垫
- 流属性/单位：质量 / kg
- 数量规则：经证实的可归属千克数除以 D。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_electrolyte_exception`
- 来源：`brady-polypropylene-chemical-pad`；`ea-battery-storage`

##### 基本流

###### 蓄电池保管异常进入淡水的铅（`battery_exception_lead_to_freshwater`）

仅用于保管异常中经独立证实、由设施导致且经有记录路径越过围护进入淡水的排放。采用有凭证且相容的元素铅质量基准。保留实测溶解态或可回收态范围，重叠部分不相加。废物质量或单独的受纳介质浓度均不能确定释放的铅质量。

- 选定流：铅，排入淡水
- 流属性/单位：质量 / kg
- 数量规则：经证实的可归属千克数除以 D。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_electrolyte_exception`
- 来源：`ea-battery-chemistry`；`ea-battery-storage`；`epa-method-200-8`

###### 蓄电池保管异常进入土壤的铅（`battery_exception_lead_to_soil`）

仅用于保管异常中经独立证实、由设施导致且经有记录路径越过围护进入土壤的排放。采用有凭证且相容的元素铅质量基准。保留实测溶解态或可回收态范围，重叠部分不相加。废物质量或单独的受纳介质浓度均不能确定释放的铅质量。

- 选定流：铅，排入土壤
- 流属性/单位：质量 / kg
- 数量规则：经证实的可归属千克数除以 D。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_electrolyte_exception`
- 来源：`ea-battery-chemistry`；`ea-battery-storage`；`epa-method-200-8`

###### 蓄电池保管异常进入淡水的硫酸（`battery_exception_sulfuric_acid_to_freshwater`）

仅用于保管异常中经独立证实、由设施导致且经有记录路径越过围护进入淡水的排放。须证实硫酸在实际外排物流中的质量和环境路径，考虑其到达受纳介质前的围护截留或化学变化。单凭 pH、硫酸根或电解液总质量均不能确定该量。

- 选定流：硫酸，排入淡水
- 流属性/单位：质量 / kg
- 数量规则：经证实的可归属千克数除以 D。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_electrolyte_exception`
- 来源：`ea-battery-chemistry`；`ea-battery-storage`

###### 蓄电池保管异常进入土壤的硫酸（`battery_exception_sulfuric_acid_to_soil`）

仅用于保管异常中经独立证实、由设施导致且经有记录路径越过围护进入土壤的排放。须证实硫酸在实际外排物流中的质量和环境路径，考虑其到达受纳介质前的围护截留或化学变化。单凭 pH、硫酸根或电解液总质量均不能确定该量。

- 选定流：硫酸，排入土壤
- 流属性/单位：质量 / kg
- 数量规则：经证实的可归属千克数除以 D。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_electrolyte_exception`
- 来源：`ea-battery-chemistry`；`ea-battery-storage`

## 7. 分配与联产品处理

| rule_id | 适用对象 | 规则 | 来源 |
| --- | --- | --- | --- |
| `direct_then_shared` | battery_holding_transfer | 优先直接归属实测资源，再分配共用量。空间有关共用量采用可归属的实际占用面积乘时间；移动和装载共用量在有实测依据时采用设备实测工作量或可归属的有效作业时间。各池边界互不重叠并覆盖全部用户及时间段，与实测总量核对。费用比例不能代替实物归属。 | jrc-ilcd-inventory-2010 |
| `matched_numerators` | battery_holding_transfer | 将归属于完成批次的失败及重复活动计入分子，不增加完成质量。单独识别的未完任务另行记录，其实测负荷在日后完成的批次中只归属一次。实际放弃的已收库存及可归属工作留有已对账的异常及资源记录。无合格完成重量时，无每 kg 结果。 | jrc-ilcd-inventory-2010 |
| `no_recycling_credit` | completed_holding_service | 出场电池为废物移交，已记录的所有权转换另列。后续运输和回收归于申报的下游清单，本服务不计避免原生电池生产或回收材料抵扣。 | unsd-cpc-30-notes; oregon-ors-459; jrc-ilcd-inventory-2010 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_paid_scope` | `battery_holding_transfer` | 场站付费环节及批次适用性 | 商业范围与进场台账 | 场址和管辖地；运营方和付款方；合同或发票项目；纳入及排除环节；捆绑分配凭据；批次号；来源及废物认定；完整报废状态；进场日期；拒收或异常；所有权和保管条款 | 将商业凭证和授权与场址和实际批次匹配。记录不重叠的环节归属并采用该批次的危险废物认定。 | 合同项目和批次记录 | 每次合同变更和进场事件 | 合同有效期及申报进出场事件 | 一个明确的场址和付费环节 | 按适用付费环节归集唯一的批次事件，并拒绝无法明确批次和活动的通用项目记录。 | 获批准的范围、单列或拆分费用、进场签收、适用授权范围及废物认定 |
| `cp_stock` | `battery_holding_transfer` | 期初、期末存量和实际进场 | 存量及衡器台账 | 母批及子批标识；事件类别及时点；实盘件数；毛重、皮重和净重；称量单和单位；电池状态和化学体系；滞留、重复作业或异常状态；交换标识 | 两个截止点均将有日期的实盘记录与可识别的净重凭据核对。每次进场采用独立记录的毛重和皮重或可追溯净重。批次集并时保留溯源。 | kg 及件数 | 每次进场、状态变更及两个截止点 | 申报批次期间，涵盖相联的期初库存历史 | 所申报场站的实际存量与签收关口 | 按批次及互斥去向对账。进行中、异常库存和差异分别记载，与真实交换量区分。 | 衡器校准和皮重凭据、有日期的实盘记录、批次溯源、相同质量状态及不确定性 |
| `cp_handoff` | `battery_holding_transfer` | 合格装载净重及独立出场异常 | 出场称重及签署交接记录 | 唯一发运号、各组成批次及承运方；毛重、皮重、净重和合格部分的实测；时点；保管签收及授权；退回、拒收或回转标识；法律所有权人；拟定或随后确认去向 | 将衡器和保管交接凭据与进场及期初库存溯源匹配。拒收和退回与原发运记录关联。后续去向确认作为关口外的追踪凭据。 | kg 和交接记录 | 每次出场尝试和实际交接 | 至首次经核实的场站交接及后续凭证复核 | 申报场站的交接关口及首个获授权接收方 | 去重并对每笔完成的合格发运只计一次。已测异常量单独汇总，并核对边界修正。 | 衡器及皮重记录、唯一签收凭据、授权及可追溯的更正和退回记录 |
| `cp_site_resources` | `battery_holding_transfer` | 场站资源、重复作业及共用量 | 仪表、活动和存货台账 | 仪表及单位；范围和时间戳；起止读数；采购、使用和退回；设备工作量和面积时间记录；重复事件号；投入共享池的全部使用及无关作业；缺失量证据 | 采集实际计量和可追踪的采购领用记录。将可归属活动与批次、环节和报告期匹配；重复作业计量一次并保留共用量的实物分配驱动量。 | 原交换单位及实测活动单位 | 每一计量区间、存货变化及可归属事件 | 同一批次及环节范围，追溯期初存量相关历史用量并核查有无此前归属 | 专用场址资源及共用场址资源的实测部分 | 归一化前按资源身份及匹配批次区分已归属量和未明确量。 | 经校准仪表或供应方读数、活动覆盖范围、采购及退回核对和共享池对账 |
| `cp_exception_evidence` | `battery_holding_transfer` | 残余物及排放 | 异常、签收与计量台账 | 事件及时间；受影响批次；识别的物料或物质及受纳介质；实测质量或有凭据的计算及因子；实际获授权接收方或留存状态；不确定性和源记录 | 将独立证实的异常物料量或排放量与存量和交接台账核对。外加量、实际移交量和未解决差异各自记录。 | 按所识别物料或所排物质计 kg | 每个异常及后续核对 | 自签收入场至受影响物料的首次交接，含截止点有日期的存量 | 申报设施边界及有凭据的最终交接界面 | 按可归属的物料和受纳介质分别汇总一次，要求实测或其他有据用量。未知量分列。 | 可观察事件、衡器或可追溯的测量依据、受纳介质或保管凭据及缺失状态 |
| `cp_electrolyte_exception` | `battery_holding_transfer` | 实际电解液异常及独立残余物 | 事件、批次、衡器、库存与监测台账 | 完好入场证据及受影响批号、时间、破损和围护路径、吸附材料规格及干基领用和退回、泄漏液净量、电池或吸附垫内留存物、混合库存、皮重和实际接收方、离开围护液量和化学基准、采样组分、控制措施、检出限及实际土壤或水体受纳证据 | 保留同期批号、围护及实际接收凭证。单独称量破损电池净质量及分存物流，或取得混装包件中经核实的净重分项。将实测排放与实际环境界面、采样条件和释放量配对。再次回收或留存部分须有独立实物去向记录以防重计。 | 按物料或经核实物种计 kg，配对液量采用 L 或 m3 | 每次保管异常、计量时段、库存截止及实际移交 | 首次入场至互不重叠的出口，含可追溯的后续凭证 | 实际贮存、围护、设施大门及观测受体 | 每参考流 | 授权和接收记录、校准计量、组成与路径证明、分析基准、不确定性与缺口日志 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `net_qualified_dispatch` | completed_holding_service | 每笔匹配的首次获授权交接使用衡器净重，或以同一装载的实测毛重 G 减实测皮重 T 得到 N。扣除独立称量的不合格质量，混载时要求直接称量合格部分。D 为符合条件的唯一事件净重 N 的 kg 加总，并按凭据冲回过早登记的交接。要求 D 有限且大于零。 | cp_paid_scope; cp_stock; cp_handoff | 合格装载净重 D，单位 kg | unsd-cpc-30-notes; columbia-transfer-rfp-2025; ea-grange-mill-ar8-2026 |
| `close_mass_ledger` | battery_holding_transfer | U = O + I − D − E − C。O 和 C 为经盘点并有 kg 净重记录的期初、期末存量，I 为已收进场净重，E 为独立证实的不合格出场质量或来自同一原电池存量且独立证实的实际损失。期初及期末库存都含单独标识的留存异常品。发运失败且截至期末仍在场的留在库存，剔除出 D。根据原事件关联更正重复票据。传递计量不确定性并明确保留未解释差异 U。 | cp_stock; cp_handoff; cp_exception_evidence; D | kg 对账结果、可追溯异常和带符号差异 U | columbia-transfer-rfp-2025; jrc-ilcd-inventory-2010 |
| `allocate_metered_pools` | facility_grid_electricity; wooden_pallet_input | 对各已独立对账的共用池，用实测数量乘以本批次实物驱动量占所有用户同一驱动量之比例。直接实测量只加一次。记录期间、归属依据及不确定性，并核对分配量等于共用池实测总量。 | cp_site_resources; cp_paid_scope | 各独立交换按原单位计的可归属量 | jrc-ilcd-inventory-2010 |
| `exception_mass_and_release` | 单独处置的电解液异常及受纳介质 | 按事件和批号关联受影响物料及干基应急材料。在原电池平衡项 E 中，剩余电池净质量及各独立移交或损失物流中有单独证据的电池来源部分，各计一次。实际移交按扣除皮重后的物流实测质量记录。原电池来源量排除添加的吸附垫、稀释液及包装，留存物料在 C 中计量。混合物不能独立确定组分时，保留实际混合废物，并注明仅电池组分无法拆分。对于有证据的环境出口，采用实测污染物质量、代表性物质浓度乘以实际外排体积，或有依据的实际到达该介质的等效物料盘点。区分捕集废物、直接释放及送处理方的转移；已核实的环境释放后若又有收集，单独追踪物料返入及后续废物，原电池质量不在 E 中重复计入。本服务之外的回收仅作为后续去向证据。末端处理、未解释的电池平衡差额、pH 或单独的环境浓度不能量化释放。将各项未归一化的独立数量传给 normalize_completed_cohort。 | cp_handoff; cp_stock; cp_exception_evidence; cp_electrolyte_exception | 互不重叠的库存和移交数量及按物种和介质列示的实际环境释放质量，归一化前 | ea-battery-storage; ea-battery-chemistry; epa-method-200-8; jrc-ilcd-inventory-2010 |
| `normalize_completed_cohort` | battery_holding_transfer | 每项实际交换用 Q / D，其中 Q 是匹配至同一已闭合批次、范围及原单位的可归属交换量。单独核对报告期实物移动。已完成的期初存量仅纳入其此前尚未归属的有据用量，未完成的期末存量用量结转。在完成批次中纳入归属于该批次的重复作业。合并相容且独立的批次时，先分别汇总其用量和合格净重再相除。披露缺失或无法对账的用量，不按收费或件数推估。 | D; cp_stock; cp_handoff; cp_site_resources; cp_exception_evidence; exception_mass_and_release | 每净装载并交接 1 kg 经核实合格废物的可归属交换量 | jrc-ilcd-inventory-2010 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `paid_and_hazardous` | battery_holding_transfer | 要求可独立追溯的付费归属、废物分类及签收时的完整状态。将场站法律地位与各纳入批次的废物认定分别核实。 | 合同或发票及实测环节拆分、授权、签收和分类记录 |
| `weighing_and_closure` | completed_holding_service | 要求可追溯经校准的称量，记录方法、皮重、单位转换、不确定性及实盘期初和期末存量。超出有凭据不确定性范围的重大差异或未解决的批次适用性视为不完整。 | 校准记录、衡器票据、实盘记录、实际交接凭据、申报的不确定性及差异复核 |
| `resource_and_exception_coverage` | battery_holding_transfer | 评估可归属和共用资源的覆盖范围以及各废物和排放是否实际发生。无凭据的用量记为缺失，只保留有证据的零值。 | 仪表及存货凭据、实测驱动量平衡、库存和异常对账、获授权交接、直接证据或已披露缺口 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | 来源 |
| --- | --- | --- | --- |
| `validate_scope_custody` | battery_holding_transfer | 若付费环节未核实、废物分类不明、进场时电池混杂或破损、首位获授权出场保管方不明，或将收集、处理或下游运输混入，判为不符合。核对关口时序、签署的交接编号及废物所有权，不假定所有权与保管责任同步转移。 | unsd-cpc-30-notes; columbia-transfer-fees; ea-grange-mill-ar8-2026; oregon-ors-459 |
| `validate_denominator` | completed_holding_service | 要求采用原生质量基准 1 kg，已核实的 D 大于零，且进场、存量、皮重、异常和交接等记录完成对账。核查重复、负净重、无交接凭据的出场和超出已有计量不确定性的未解释差异。尚未解决即将结果判为不完整。 | columbia-transfer-rfp-2025; jrc-ilcd-inventory-2010 |
| `validate_attribution` | battery_holding_transfer | 核查边界内活动可比、资源和服务覆盖充分，且共用量和不同运营方之间归属互不重叠。核查所有申报值及排除的依据。保留服务输出及实际废物输出的各自溯源，消除下游负荷或回收抵扣的重复计算。 | jrc-ilcd-inventory-2010 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 以净交接 1 kg 合格物料计的付费场站暂存与集并服务门到门前景清单 |
| downstream_use | 在申报的废物服务链中作为限定的服务组件，或用于关口与证据相容的场站级比较 |
| allowed_use | 申报场站和完整合格批次中的实际独立付费环节，要求计量、保管交接和场址资源凭据完整 |
| excluded_use | 电池制造、全场废物平均、替代识别废物属性、整个收集物流或回收链、危险废物处理与处置 |
| required_metadata | 场址、管辖地、运营方及付款方、日期、收费范围、适用性及完整状态、环节归属、质量状态及计量覆盖范围、保管及所有权交接、实际或未核实的下游去向 |
| required_quality_disclosure | 实测 D、库存件数和 kg、皮重及衡器不确定性、实物分配及共用量、异常、偏离、排除项、未解释质量差异和缺失证据。公开案例不提供代表性吞吐量、能耗、废物量或排放量范围。 |
| update_trigger | 场站、付费或获授权范围、电池状态或制度、交接关口、计量范围、分配基准或重大不确定性变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-30-notes | official_guidance | [联合国统计司，CPC 3.0 解释性说明，第 514–515 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=514) | 支持较窄的危险废物集并、暂存和转运范围，以及与拆解、非危险废物、处理和处置的区分。 |
| columbia-transfer-fees | official_guidance | [美国俄勒冈州哥伦比亚县转运站资料](https://www.columbiacountyor.gov/departments/solidwaste/transfer-station-information) | 实际场站收费表包含车用铅酸蓄电池。费用或按件收费不能提供每 kg 清单、费用拆分或交接记录。 |
| columbia-battery-program-2026 | official_guidance | [哥伦比亚县 2026 年 5 月 15 日电池项目公告](https://www.columbiacountyor.gov/news/post/22695/) | 电池项目的回收前暂存及车用铅酸蓄电池单列付费接收。未提供车用批次发运或环节专用资源量。 |
| columbia-transfer-rfp-2025 | official_guidance | [哥伦比亚县转运站运营招标 S-C00055-00015489，第 III 节](https://www.columbiacountyor.gov/media/Public%20Works/Procurement/RFPTransferStationOperations2025Packet.pdf) | 招标要求的运营方职能划分、称量、收费及场站公用资源，未给出车用电池实测结果。 |
| oregon-ors-459 | standard | [俄勒冈州修订法典 459.247、459.420 及 459.422 条](https://www.oregonlegislature.gov/bills_laws/ors/ors459.html) | 区分以回收为目的的接收或暂存与处置，并区分废旧电池交付及零售或批发回收规定。 |
| oregon-deq-waste-batteries | official_guidance | [俄勒冈州环境质量部《通用废物规则下的废电池管理》](https://www.oregon.gov/deq/FilterDocs/UWBatteryManagement.pdf) | 区分废物状态、铅酸蓄电池回收制度和其他豁免，说明通用废物规则并非一体适用。 |
| ea-grange-mill-ar8-2026 | standard | [英国环境署许可修订 EPR/KB3902KR/V003，AR8 及表 S2.6](https://assets.publishing.service.gov.uk/media/6a86d5fab0504df9f2c89859/Permit_Review_-_Variation_Notice_-_14082026.pdf) | 多业务场址独立获授权的接收、暂存及出场转运环节，准入危险废物包括铅蓄电池。AR8 不含处理和重新包装。许可未给出商务条款或实测清单。 |
| jrc-ilcd-inventory-2010 | handbook | [欧盟委员会联合研究中心 ILCD 生命周期评价通用指南，2010 年](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | 实测清单采集、前景划界及实际投入、废物和排放的独立归属。 |
| ea-battery-chemistry | official_guidance | [英格兰环境署，《许可设施废电池适当措施》，第 1 节铅酸蓄电池化学组成](https://www.gov.uk/guidance/waste-batteries-appropriate-measures-for-permitted-facilities/1-when-appropriate-measures-apply) | 说明稀硫酸电解液及电池中的不同铅形态，不能据此确定泄漏液成分或设施数量。 |
| ea-battery-storage | official_guidance | [英格兰环境署，《许可设施废电池适当措施》，第 4 节贮存与搬运的液体围护段落](https://www.gov.uk/guidance/waste-batteries-appropriate-measures-for-permitted-facilities/4-waste-storage-and-handling-appropriate-measures) | 区分贮存或搬运中捕集的电解液与其他留存液体。不扩大本路径至电池处理，也不证明当地许可。 |
| brady-polypropylene-chemical-pad | handbook | [Brady SPC BASIC 系列化学品吸附垫，材质及产品性质](https://www.bradyid.com/absorbents/chemical-spill-pads/basic-chemical-absorbent-pad-cps-brus-10844) | 第一方产品说明识别了聚丙烯化学品吸附垫材。须另行核实实际产品与投用。 |
| ea-battery-damage-exceptions | official_guidance | [英格兰环境署，《许可设施废电池适当措施》，第 3 节预接收、验收与追踪，第 16 段](https://www.gov.uk/guidance/waste-batteries-appropriate-measures-for-permitted-facilities/3-waste-pre-acceptance-acceptance-and-tracking) | 支持在贮存中发现破损电池时的独立保管，不能证明实际泄漏或破损电池进场资格。 |
| epa-method-200-8 | official_guidance | [美国环保署方法 200.8，第 5.4 版，第 1.1 节及元素表](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1017DGY.txt) | 列出按方法定义的铅计量，并按样品基质区分溶解态和总可回收元素基准。事件来源及实际转移量须另有证据。 |
