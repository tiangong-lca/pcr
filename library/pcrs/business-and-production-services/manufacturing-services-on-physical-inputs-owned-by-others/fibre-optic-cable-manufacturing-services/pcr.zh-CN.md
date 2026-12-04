---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fibre-optic-cable-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客户自有光缆缆芯外护套委托加工服务

## 1. 范围与适用性

本规则适用于单独收取加工费的外护套加工服务。加工方对客户自有、由单独护套光纤组成的预制缆芯加覆最终的低密度聚乙烯（LDPE）外护套，形成一种声明等级的常规未端接通信光缆。加工结果须达到订单规定的成品光缆状态。对照约定结构和首次验收记录，确认各光纤护套、最终共用外护套和光缆功能。单独的光纤制造、着色、缓冲层包覆、分支护管加工、裁切、复绕、连接器装配、光缆安装，以及电子或电气导体的绕制、绝缘和成缆均超出本工艺范围。

适用时须有签署的工单或等效协议规定单列的加工费，由商务记录将收费与该工单关联，并由协议条款和保管交接记录证明客户在各阶段均拥有预制缆芯、在制品和成品光缆。加工方可提供耗材和护套料，但协议须明确其何时成为客户光缆的一部分，且加工方在加工和验收期间均不得拥有相关光缆。说明每项余料和退回未用物料的所有者和处置方。加工方拥有并销售其制造光缆的业务超出本范围，即使按单生产亦然。仅凭收货、重复使用客户线盘或承诺尽力返工，无法确认所有权。

Fiber Optic Center 公布了使用自有或客户提供光纤来制造成品光缆的定制业务，把 LDPE 列为外护套材料之一，并说明可承接委托制造、客户补供光纤时可免收额外返工费。该说明支持工艺存在以及可能发生损耗和返工，但未提供已执行工单、具体加工价格或所有权条款。该企业的一般销售条款面向货物，无法据此确认某一订单属于此类服务。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fibre-optic-cable-manufacturing-services |
| classification_refs | CPC 3.0 子类 88753，光缆制造服务。第 88 部门涵盖使用其他单位拥有的实物投入开展的制造，产出由加工方以外的单位拥有，服务价值按加工费计量。本工艺范围窄于该子类。 |
| covered_products | 对由单独护套光纤组成的客户自有预制缆芯，单独收费加覆最终 LDPE 外护套。范围截止于一种等级的未端接通信光缆首次有记录地通过验收，且客户全程拥有光缆。 |
| excluded_products | 单独销售的光缆属于货物，包括由单独护套光纤组成的光缆（46360）。48311 区分光纤、光纤束和非由单独护套光纤组成的光缆。光纤连接器列在 46215。电子或电气用线缆加工属于另一工艺范围（88754），包括绝缘绕组线（货物子类 46310）。单独装配连接器、其他光纤或光缆结构、单独设计及安装均超出本工艺范围。 |
| representative_product | 相当于 1 m 声明等级的合格成品光缆的外护套加工服务。 |
| production_route | 客户预制缆芯实物领用、最终外护套加工、收卷、检验及加工场址计量验收。 |
| market_state | 加工场址完成收费制造服务，光缆实物放行交回客户或按记录为客户继续保管。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对客户自有预制光学缆芯加覆最终 LDPE 外护套的服务，产出一种声明等级且验收合格的未端接通信光缆。 |
| How much | 该工单计量后首次验收合格的成品光缆长度 1 m。 |
| How well | 符合订单约定的结构和放行准则，包括净长度计量、护套符合性和约定的光学验收结果。 |
| How long or cycle | 从领用至首次授权放行的一次加工周期，涵盖所有可归属的加工尝试和复测。退回线盘或随后发运均不产生新的验收长度。 |
| reference_flow_link | `accepted_jacketing_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 客户自有光缆缆芯的最终外护套收费加工服务 |
| 参考流属性 | 长度 `838aaa23-0117-11db-92e3-0800200c9a66` |
| 参考单位组 | 长度单位组 `838aaa22-0117-11db-92e3-0800200c9a66` |
| 参考单位 | m |
| 必需限定信息 | 加工费记录及计费范围; 领用缆芯及在制品及成品光缆的所有者; 加工方及场址; 工单和母盘及最终线盘标识; 报告期及界定的批组; 成品光缆等级及光纤类型和根数; 单纤护套结构及 LDPE 护套等级; 验收准则和首次验收记录; 长度计量方法; 余料所有权及处置; 上游预制缆芯接口及公用工程分配 |

须在数据集元数据、参考流备注、产品说明或关联的制造验收记录中声明各项限定信息。服务产出以验收长度表征。客户自有光缆仍作为单独的实物交接记录，按净质量计量并关联实测验收区段。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `meas_accept_length` | 首次验收的成品光缆长度 | 长度 `838aaa23-0117-11db-92e3-0800200c9a66` | m | 使用经校准或核验的计长器沿成品光缆轴向计量。保留线盘、区段、原始单位、读数和校准记录。每个首次验收的合格区段只计一次。排除引线、开车切段、检测切段、不合格或隔离区段，以及复绕或复测重复读数。km 按 1000 m/km 换算，ft 按 0.3048 m/ft 换算。 |
| `meas_core_lengths` | 单独追踪的投入缆芯 | 长度 `838aaa23-0117-11db-92e3-0800200c9a66` | m | 在缆芯长度坐标中按母盘区段追踪已领用、已并入光缆、退回、报废及留存的缆芯。缆芯或单根光纤与光缆的长度对应须有记录。不得用各根光纤的合计长度代替光缆轴向长度，或推定两个坐标之间长度守恒。 |
| `meas_net_solids` | 领用和退回固体、验收光缆和余料 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 在一致的调节状态下采用可追溯的净重，使用实际线盘或容器皮重。某区段无法直接称重时，采用同物料批、同结构和同物态实测的 kg/m，记录抽样方法及已知不确定度。质量闭合独立于光缆长度闭合。 |
| `meas_electricity` | 可归属的购入电力 | 净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 保留电表读数和原始单位。在有记录的过程细分或分配后，按 1 kWh = 3.6 MJ 换算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 有记录地领用客户自有、规定的由单独护套光纤组成的预制缆芯，且经批准的护套料和辅助投入已在加工场址分别登记可用。 |
| starting_condition_role | 门到门加工服务的实物投入。缆芯收货仅证明保管关系，未领用库存不计入生产投入。 |
| product_classification_scope | 具有加工费及所有权凭证的一种合格等级的最终 LDPE 外护套加工，涵盖加工场址的收卷、检验和首次放行。 |
| recursive_input_rule | 上游扩展止于已领用缆芯和外购投入接口。在整根成品光缆模型中保留原物料批和交付状态。加工方内部在制品循环只计一次并保留事件溯源关系。 |
| upstream_dataset_requirement | 构建完整光缆模型时，一次性关联已领用缆芯的完整上游清单（包括损耗份额），并按等级、地点、时间和交付状态关联实际护套料、能源、辅助投入和余料处理。保留可衔接的系统边界，并披露有依据的代理及取舍。 |
| disclosure | 声明加工服务和完整光缆清单接口、所有权凭证、计量和分配基准、排除的服务、余料实际去向、未知数量及未闭合的质量或长度。 |

### 加工与放行

纳入规则适用于同一加工方场址、工艺路线和声明的光缆等级。验收采用客户或合同授权的质量职能部门签字或批准的独立放行记录。产线计长读数、发货标签或发票单独均不能证明验收。

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `bound_fee_title` | 工单资格 | 将协议和加工费条目与领用、工单及首次放行匹配。核实客户拥有预制缆芯、在制品及成品光缆，并单独核实未用投入和余料的处置权限。所有权或收费证据缺失或矛盾，均无法形成符合本规则的服务数据集。 | `unsd-cpc3-division88`, `foc-optical-contract-jacketing`, `foc-sale-terms` |
| `bound_gate` | 前景工单 | 纳入领用及可归属的开车、最终外护套加工、收卷、场内搬运、放行时的几何与光学检查、返工、场址公用工程，以及分类余料处理至场址交接用于实际处置。排除领用前制备、单独采购的物流、验收后运输包装、下游连接器装配、分销、安装、使用和寿命终止。加工中耗用并废弃的周转载体或包装，如存在则单独核算。 | `foc-optical-contract-jacketing`, `commscope-fibre-cable-epd-2026`, `superior-essex-plenum-cable-epd` |
| `bound_transfer` | 与物料所有者和废物处置方的接口 | 分别报告外部实物投入、验收光缆、不合格退回物和实际废物交接数量，不相互冲减。保留来源和所有权凭证。加工方投入和实际废物处理数据集仅链接一次。服务模型将客户自有缆芯列作实物接口，其上游生产不重复计入。完整光缆模型由客户关联缆芯上游并连接加工服务，避免重复计入已共享的负荷。 | `unsd-cpc3-division88`, `commscope-fibre-cable-epd-2026` |
| `bound_actual_exchanges` | 清单完整性 | 筛查实际投入、公用工程用量、各受纳介质的排放及每项余料去向。有日志或实测支持时，对物料、包装、燃料、直接排放、处理排放和其他流分别增加可识别的独立交换。分别记录实测值、有依据的未发生或未知；对重要未知项开展调查后方可声明完整。 | `foc-optical-contract-jacketing`, `commscope-fibre-cable-epd-2026` |

## 6. 过程清单结构

以下交换量依据匹配工单的场址台账及第 8 节归一化规则，按每参考米计算。服务交换本身固定为一参考米。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `contract_final_jacketing` | 光缆最终外护套委托加工 | required | 一个场址内有凭证、符合规则的一个工单或匹配批组 | 缆芯领用至首次放行及实际余料分类的加工 | 每 1 m 验收合格光缆的外护套加工服务 |

### 过程：光缆最终外护套委托加工（`contract_final_jacketing`）

#### 输入

##### 产品流

###### 领用的客户自有预制缆芯（`issued_optical_core`）

记录外护套加工前已领用的单独护套光纤预制缆芯，将其所有者、领用净量及母盘与工单关联。

- 选定流：由单独护套光纤组成的预制缆芯
- 流属性/单位：质量 / kg
- 数量规则：工单领用的净质量，退回缆芯另行记录。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`foc-optical-contract-jacketing`

###### LDPE 护套料（`issued_ldpe_compound`）

注明获准使用的具体护套料和批次，在原始记录中分别注明加工方及客户发料数量的所有权。

- 选定流：低密度聚乙烯光缆护套料
- 流属性/单位：质量 / kg
- 数量规则：匹配工单的发料净重，未用且已退回的物料另记。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`foc-optical-contract-jacketing`

###### 领用的光缆木质收线盘（`issued_wooden_takeup_reel`）

适用于已识别且实际在首次独立验收前领用于收线或搬运，或按工单实际随验收关口移交的木质盘。记录盘具所有权、结构及经核实的空盘质量。只有记录证明来料缆芯盘在边界内也用作收线盘时，才计入本行。重复使用和场内移动不构成再次供应。仅用于验收后发运而增加的包装在服务范围外。

- 选定流：领用的光缆木质收线盘
- 流属性/单位：质量 / kg
- 数量规则：每 1 m 参考流的可归属记录质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_wooden_takeup_reel`
- 来源：prysmian-optical-sheath-qcp, commscope-fibre-cable-epd-2026

###### 购入电力（`purchased_electricity`）

计入护套加工线、收卷、检验和可归属公用工程的实际电力，并将读数和分配量与场址同一期间的总读数核对。

- 选定流：购入交流电
- 流属性/单位：净热值 / MJ
- 数量规则：按匹配的电表读数及有记录的过程细分或分配确定的可归属购入电量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`commscope-fibre-cable-epd-2026`

###### 公用供水补充冷却用淡水（`cooling_freshwater`）

使用公用供水时，计入加工线计量后的补水量。内部循环水保留于过程记录，不跨越系统边界。

- 选定流：公用供水系统供应的淡水
- 流属性/单位：体积 / m3
- 数量规则：实测并归属于匹配工单的实际补水体积。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`superior-essex-plenum-cable-epd`

#### 输出

##### 产品流

###### 验收合格的外护套加工服务（`accepted_jacketing_service`）

每段合格成品光缆仅在首次授权验收时计入服务。

- 选定流：客户自有光缆缆芯的最终外护套收费加工服务
- 流属性/单位：长度 / m
- 数量规则：1 m
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-division88`, `foc-optical-contract-jacketing`

###### 验收光缆的实物交接（`accepted_cable_transfer`）

记录向客户或其指定库存放行的验收光缆实物。净质量须与首次验收区段匹配，并只以加工服务作为定量参考。

- 选定流：验收合格的客户自有 LDPE 护套通信光缆
- 流属性/单位：质量 / kg
- 数量规则：首次验收时的实际光缆净重，不含线盘、检测切段及运输包装。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-division88`, `commscope-fibre-cable-epd-2026`

###### 未用预制缆芯退回客户库存（`returned_optical_core`）

仅在已领用、未加覆外护套的预制缆芯放回客户可用库存时记录此交接。同一线盘在加工中的搬运仍在物料批台账内。

- 选定流：未用的由单独护套光纤组成的预制缆芯
- 流属性/单位：质量 / kg
- 数量规则：已领用且经核实退回客户可用库存的缆芯净重。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`foc-optical-contract-jacketing`

###### 未用护套料退库（`returned_ldpe_compound`）

记录已获准使用且退回至其所有者可用库存的护套料。将退库与废弃护套料分开。

- 选定流：未用低密度聚乙烯光缆护套料
- 流属性/单位：质量 / kg
- 数量规则：已领用且经核实退回可用库存的护套料净重。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`foc-optical-contract-jacketing`

###### 随验收光缆在关口移交的木质盘（`accepted_wooden_reel_transfer`）

仅在实际首次验收的关口保管凭证证明木质盘随光缆交接时适用。将等效空盘质量、所有权人和接收方作为独立实物移交记录。盘具质量不计入光缆质量，盘具数量不计入已验收轴向米数。仅在验收后为发运而增加的载缆盘不纳入服务。

- 选定流：随验收光缆在关口移交的木质盘
- 流属性/单位：质量 / kg
- 数量规则：每 1 m 参考流的可归属记录质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_wooden_takeup_reel`
- 来源：prysmian-optical-sheath-qcp, commscope-fibre-cable-epd-2026

###### 单独退回的可用木质收线盘（`returned_empty_wooden_takeup_reel`）

适用于实际作为可用库存空盘归还给所有权人或授权接收方的界内木质收线盘。记录其唯一编号、状态、经核实的质量和接收凭证。仍可在同一工厂重复使用的盘具留在库存台账。已随验收光缆于同一关口记录移交的盘具只有一次保管交接。

- 选定流：单独退回的可用木质收线盘
- 流属性/单位：质量 / kg
- 数量规则：每 1 m 参考流的可归属记录质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_wooden_takeup_reel`
- 来源：prysmian-optical-sheath-qcp, commscope-fibre-cable-epd-2026

###### 客户保留作物料的退回不合格光缆（`returned_rejected_cable`）

根据约定，保留客户收到未验收区段作进一步有记录的检验或加工的证明。被指定为废物时应用对应废物交换并单独记录交接。

- 选定流：客户保留作物料的不合格 LDPE 外护套光缆
- 流属性/单位：质量 / kg
- 数量规则：作为物料放行且具有状态及签收记录的未验收光缆净质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-division88`, `foc-optical-contract-jacketing`

##### 废物流

###### 废弃光学缆芯（`optical_core_scrap`）

报告可识别的废弃未加外护套缆芯，并记录来源批次、实际去向及相应的原缆芯区段。

- 选定流：废弃的单独护套光纤缆芯
- 流属性/单位：质量 / kg
- 数量规则：按去向记录实测废弃缆芯净重。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`foc-optical-contract-jacketing`, `commscope-fibre-cable-epd-2026`

###### 废弃护套料（`ldpe_jacket_scrap`）

记录开车、停车或清理时单独收集的不含缆芯的 LDPE 护套料余料。含光学缆芯的余料计入废弃光缆交换。

- 选定流：废弃的不含缆芯的 LDPE 护套料
- 流属性/单位：质量 / kg
- 数量规则：按去向记录实测的不含缆芯的护套料废弃净重。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`commscope-fibre-cable-epd-2026`

###### 废弃 LDPE 外护套光缆（`jacketed_cable_scrap`）

将可识别的废弃不合格护套光缆作为复合废物流。将同一成分的废弃试样、切边料纳入该流，保留各独立事件记录。

- 选定流：废弃 LDPE 外护套光缆
- 流属性/单位：质量 / kg
- 数量规则：按去向记录实测废弃护套光缆净重。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`foc-optical-contract-jacketing`, `commscope-fibre-cable-epd-2026`

###### 废弃木质收线盘（`discarded_wooden_takeup_reel`）

适用于实际退出可用库存并作为废物单独转出的已识别界内木质收线盘。核实盘具本身的称量质量、状态、废物暂存、接收方及处理或回收路径。完整混合废物流或继续使用的盘具按有据的实际去向记录。

- 选定流：废弃木质收线盘
- 流属性/单位：质量 / kg
- 数量规则：每 1 m 参考流的可归属记录质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_wooden_takeup_reel`
- 来源：prysmian-optical-sheath-qcp, commscope-fibre-cable-epd-2026

###### 送往处理的用后冷却水（`spent_cooling_water`）

用后冷却水作为废水交接处理时使用此交换。另行识别实际去向及可能的直接排放。

- 选定流：送往废水处理的护套加工用后冷却水
- 流属性/单位：体积 / m3
- 数量规则：归属于匹配工单且交接至废水处理的实测体积。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`superior-essex-plenum-cable-epd`

## 7. 分配与共产品处理

### 服务产出的负荷归属

纳入匹配工单的所有可归属加工尝试，包括开车、返工、失败批次和客户补供的替换缆芯。该服务仅有一个定量参考。实物退回和余料所有权作为独立属性记录。

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `alloc_job_first` | 直接与共用消耗 | 优先采用工单直接观察或分项计量。确有共用消耗时，为该资源选用有依据、可记录的物理驱动因素。例如共用生产线负荷具有代表性时，可用记录的设备运行时间分配电量。分母涵盖使用该驱动因素的全部工单，并将分摊份额与总表对账。不得默认按加工费、订单名义长度、光缆价值或仅凭产出分配。标明无法分配的共用量并披露不完整。 | `unsd-cpc3-division88`, `superior-essex-plenum-cable-epd` |
| `alloc_rework` | 重做、分盘和不合格长度 | 将有记录且可归属的各次加工和返工归于原工单。连接复测和复绕中的母盘和子盘区段，仅一次计入保留下来的验收区段。期初在制品须有带入负荷凭证，期末在制品只结转一次。单独披露完全失败的工单。首次验收长度为零时，披露该工单总量，不能归一至其他工单或等级。 | `foc-optical-contract-jacketing` |
| `alloc_custody_and_residual` | 客户物料和废物 | 将验收光缆、退回的未用物料及退回的不合格物料分别登记为实物交接，服务负荷不在其间分摊。保留余料所有权及实际去向。废物销售或获准回收均不能支持通用抵扣。若有证据表明独立生产了共产品，先将其分离再使用本单一产出工艺规则，或提交专门分配审查。 | `unsd-cpc3-division88`, `commscope-fibre-cable-epd-2026` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

以下场址台账记录清单所依据的证据。保管转移、首次验收和物料出库须分别记作独立事件，即使使用同一表单。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_fee_title` | `contract_final_jacketing` | 适用资格及保管关系 | 合同、收费、领用和处置记录 | 客户、场址、工单、批准等级、费用条目、缆芯和在制品及成品所有权、护套料移交条款、余料所有者、接收方、事件时间 | 将已签署工单和单列加工费相对于工单执行和保管交接记录复核，并保留来源链接。 | 记录 | 每个工单及保管或所有权变动事件 | 从领用到验收放行及余料结清 | 加工方、客户和有记录的接收方 | 以工单和物料批关联记录，避免累计重复单据。 | 已匹配的签署工单及收费项目、领用放行签字和处置凭证。 |
| `cp_length_events` | `contract_final_jacketing` | 长度溯源及验收 | 计长读数和独立放行记录 | 工单、母盘和子盘、等级、区段起止、独立缆芯及光缆坐标、原始单位、计长器及核验、留存状态、检测及放行编号和时间 | 使用经核验的计长器实测护套光缆轴向总长和拆分段，记录分盘、返工和最终状态并保留订单验收准则及结果。单录原始缆芯长度。 | m | 每次领用、加工、分盘、切段、退回、首次放行或不合格事件 | 自领用至工单结清的全部关联加工尝试 | 加工线和授权放行点 | 按区段溯源去重并累计首次验收长度。分别在缆芯和光缆各自坐标内核对状态。 | 计长器校准及读数、线盘溯源关系、与质量判定关联的计量放行记录。 |
| `cp_solids` | `contract_final_jacketing` | 物料领用、留存及处置 | 称量和库存记录 | 工单、物料及等级、批次、事件、所有者、毛重、皮重、净重、调节状态、接收签名、处置及适用时 kg/m 抽样 | 称量领用、验收、退回、留存和废弃物料，不含周转载体。各交接与工单按时间排列的台账关联，并分别称量或抽样各物料状态。 | kg | 每次领用、转移、库存盘点和各余料批 | 匹配批组并记录期初及期末库存 | 库房、产线、验收和余料交接点 | 按状态、物料及处置分别加总不重叠的净质量，再核算平衡与归一化。 | 经核验的秤和皮重、批次关联抽样及不确定度、接收方或处理凭证。 |
| `cp_resources` | `contract_final_jacketing` | 电力及用水 | 公用工程表计及活动记录 | 工单和表计、原始单位及读数、时间、生产线运行及检验时间、分配依据、供应方及废水接收方 | 读取产线分表和水表；有依据时在匹配区间内核对共用表，并用有记录的物理驱动因素归属废水处理交接数量。 | MJ, m3 | 每次加工或匹配计量区间及废水转移 | 同一场址和完整工单批组，覆盖返工 | 加工线、放行检验及直接支持的公用工程 | 每 1 m 参考流 | 表计对账、原始读数、驱动因素总量、流向和分配复核。 |
| cp_wooden_takeup_reel | contract_final_jacketing | 木质收线盘使用、库存及关口去向 | 盘具编号及领用台账、秤或皮重依据、首次验收及交接和废物记录 | 工单及光缆区段、盘具编号、木质及实际结构、状态、空盘质量及依据、供应所有权人、领用和使用时间、首次独立验收与交接、期初及期末库存、退回、实际再用、废弃质量及接收方 | 查验实际盘具，并按时序匹配符合条件的收线或验收移交。采用空盘称量或经核实的同一盘具皮重。核对供应及所有权文件，并区分验收后发运材料、内部再用及外部保管交接。 | kg、件、时间戳 | 每次领用、界内使用、库存及实际移交事件 | 同一首次验收的闭合批组及有据的最终去向 | 加工方收线与验收区、独立盘具库存及有据的接收方 | 每 1 m 参考流 | 盘具身份、经校准重量或经核实皮重、使用及关口凭证、库存平衡及接收方依据 |
| `cp_completeness` | `contract_final_jacketing` | 适用性和清单筛查 | 组成、运行及环境记录 | 物料清单、实际活动、余料类别、排放介质、测值、未发生或未知状态、证据编号、排除项及代理 | 将实际工单和场址记录与规定路线核对，筛查辅助投入、废物和排放交换，并使用记录的控制措施或现场观察证明未发生。 | 记录 | 每个工单和报告时段 | 匹配批组及余料的实际处理 | 加工场址以及有记录的处置接口 | 逐一筛查独立交换并记录各结果的来源及处置。 | 签署的审查记录、清单核对、实测或未发生的书面依据，以及未知项记录。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_axial_length` | 定量参考及匹配批组 | 验收长度等于匹配批组内不重叠、首次验收合格的轴向光缆区段长度之和，单位 m。将子盘长度与原线盘区段关联，仅计入其保留的验收部分。归一化要求验收长度为正数。 | `cp_length_events`, `cp_fee_title` | 验收轴向长度，单位 m | `foc-optical-contract-jacketing`, `superior-essex-plenum-cable-epd` |
| `calc_reconcile_length` | 光缆与缆芯的长度闭合 | 按母盘及子盘溯源关系，在统一光缆坐标中将唯一实测的护套光缆长度（含期初在制品）划分为验收、不合格退回、废弃或取样及期末留存区段。在缆芯坐标中独立核对领用及期初缆芯与并入光缆、退回、废弃或取样及期末留存的缆芯长度。结合测量不确定度及单独实测的损失核对各项加总，调查缺口、重叠及无法关联的区段。 | `cp_length_events` | 光缆和缆芯长度平衡及声明的差额 | `foc-optical-contract-jacketing`, `superior-essex-plenum-cable-epd` |
| `calc_reconcile_solids` | 固体净质量闭合 | 在有依据的不确定度范围内，期初固体在制品与新领用的外部固体之和等于验收光缆、未用退回物、不合格退回物、各项实测固体废物和试样、期末留存固体和所有单独量化的物料损失之和。在可行时分别追踪可归属的缆芯和护套料质量，并对净总质量核对，避免重复计入组分质量。调查差额，禁止将其归于虚构流。公用工程用水平衡独立处理。 | `cp_solids`, `cp_length_events`, `cp_completeness` | kg 净质量平衡及未解决差额 | `foc-optical-contract-jacketing`, `commscope-fibre-cable-epd-2026` |
| calc_wooden_reel_closure | 木质盘具投入、关口移交、退回和独立废物 | 以已识别盘具及其空盘质量核对期初库存加实际收料，与期末库存、实际关口移交、外部可用退回、已记录的单独废物及其他有据去向。厂内再次领用仅在使用台账计一次。车间可重复使用盘具服务多个批组时，按有据的实际服务使用和预计或实际使用寿命归属盘具供应负担，实物保管质量单独保留。寿命不明或保管关系不清时保留未决。各可归属交换除以同一正数的首次验收轴向长度。 | cp_wooden_takeup_reel, cp_length_events, cp_solids, calc_accepted_axial_length | 每验收米按实际接口记录盘具质量 kg | prysmian-optical-sheath-qcp, commscope-fibre-cable-epd-2026 |
| `calc_normalize_metered` | 工单清单 | 在匹配批组内对各可归属交换加总，分别除以同一批组的正数首次验收轴向长度（m）。kWh 乘以 3.6 换算为 MJ。不得将产线毛长、线盘数、投入光纤长度或计费量作为废弃物或消耗的分母。 | `cp_length_events`, `cp_solids`, `cp_resources`, `cp_completeness` | 每 1 m 参考流的交换数量 | `unsd-cpc3-division88`, `commscope-fibre-cable-epd-2026` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `qa_transaction_and_grade` | 工艺适用性 | 要求有证据证明单独的收费加工、客户全程所有权、一种声明等级及满足约定验收准则的成品光缆。适用时说明加工方自有耗材的作用。 | 已匹配的合同及费用、物料批和放行记录，具体等级的规格与验收结果。 |
| `qa_cohort_and_closure` | 分母和平衡 | 将所有分子和首次验收区段匹配至同一场址、等级和事件批组。披露经校准的仪表、独立的质量与长度不确定度预算、任何抽样、损耗、未结工单在制品及差额。无法解释且超出记录不确定度的差额会阻止数据集完整性判定。 | 匹配的原始和计算台账、物理驱动因素核对以及可供审查的不确定度和处置记录。 |
| `qa_unknown_and_ranges` | 场址代表性 | 为未发生的交换项提供证据并明示未知。公开案例无法为本服务或等级提供可迁移的适用范围。采集场址实测量及其不确定度，包含损耗和返工。 | 场址读数、排除项及未满足的数据需求；披露任何二手数据或代理的时间及适用情境。 |

## 9. 校验规则

### 工单与物料证据

将以下规则应用于按声明服务边界建模的候选数据集。判定符合要求须有与适用性及各计量平衡关联的证据。

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `val_applicability` | 分类与工艺 | 缺少合同、单列加工费、连续所有权、已领用预制缆芯状态或成品光缆等级，或者相应证据矛盾时，阻止选用。对照验收规范核实最终护套和单独护套光纤。区分加工服务与货物销售、单独光纤或连接器及电导体加工。 | `unsd-cpc3-division88`, `unsd-cpc3-service-88753`, `unsd-cpc3-optical-goods`, `foc-optical-contract-jacketing` |
| `val_denominator` | 首次验收及归一化 | 要求正数实测轴向长度、独立放行和唯一区段。禁止重复计量，以及以线盘数量、货物价值、投入缆芯长度、各根光纤长度或产线毛长充当分母。核对所有归一化数据采用同一匹配批组。 | `foc-optical-contract-jacketing`, `superior-essex-plenum-cable-epd` |
| `val_balance` | 缆芯、光缆和固体台账 | 核对所有独立的母盘和子盘区段，并单独核对净质量。追溯退回、留存的在制品、已知损失、余料状态和处理。存在重要且无法解释的差额、容差缺少证据，或将未知写成零时，阻止完整性判定。 | `foc-optical-contract-jacketing`, `commscope-fibre-cable-epd-2026` |
| val_wooden_reel_gate | 木质盘具收线和实际关口保管 | 以独立验收核对盘具材质、空盘质量、所有权及领用或移交事件。按同一工单批组核对再用、库存及各项实际去向。排除仅在验收后为发运增加的盘具。盘具不计入光缆净质量，服务长度仅按验收轴向区段计算。其他标记材料或释放须有工单身份及实测或有据数据支持。 | prysmian-optical-sheath-qcp, commscope-fibre-cable-epd-2026, foc-optical-contract-jacketing |
| `val_interfaces` | 清单及下游模型组装 | 确认服务为唯一参考，实物交接与废物分别记录，并且整个产品研究中只关联一次客户自有缆芯和余料处置。对照证据核实范围、公用工程分配和声明排除项，明确保留不完整或未经核验的事项。 | `unsd-cpc3-division88`, `commscope-fibre-cable-epd-2026` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 二级数据集 `secondary_dataset` 或背景数据集 `background_dataset`，须对适用的数据集进行独立审查后确定。 |
| downstream_use | 将每 1 m 经核实的加工服务连接至客户光缆模型中相同的等级及产出状态。上游缆芯和互补阶段在声明的接口各纳入一次。 |
| allowed_use | 在系统边界一致、采用首次验收光缆长度且所有权、收费和实物证据完整的条件下，对同一场址及单一等级的等效加工服务进行比较。 |
| excluded_use | 单独用作整根光缆足迹、加工方拥有并销售光缆，或未经调整及书面审查就跨光纤根数、结构、验收状态、清单边界或部署阶段比较。 |
| required_metadata | 场址、日期和数据期、工单及匹配批次、投入和成品等级、收费和所有权核验、参考长度及首次验收、交接及废物记录、计量与分配、背景数据集标识。 |
| required_quality_disclosure | 实测长度和质量不确定度、未解决差额、缺失或未发生的交换、未核验身份、分配、排除阶段、处理及返工覆盖。 |
| update_trigger | 合同所有权或收费条款、交付等级或结构、工艺、场址、交接节点、验收规则、计量批组、分配基准或余料去向发生实质变化时重新评估。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-division88` | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，PDF 第 473 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473 | 基于其他单位所有投入的制造、产出所有权和按加工费计值的原则。 |
| `unsd-cpc3-service-88753` | official_guidance | 联合国统计司，CPC 3.0 解释性说明，PDF 第 482 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=482 | 正式服务名称、对第 88 部门的引用和相邻的电子和电气线缆加工服务。 |
| `unsd-cpc3-optical-goods` | official_guidance | 联合国统计司，CPC 3.0 解释性说明，PDF 第 251–252 及 268 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=251 | 连接器、绕组线、由单独护套光纤组成的光缆、光纤和光纤束及其他类型光缆各自独立的货物分类。 |
| `foc-optical-contract-jacketing` | literature | Fiber Optic Center，光纤挤出与加护套服务。https://focenter.com/fiber-optic-extrusion-upjacketing-services | 对客户提供的光纤开展委托光缆制造的业务、外护套选项、开车损耗、返工及补供光纤条件。 |
| `foc-sale-terms` | literature | Fiber Optic Center，销售条款及条件。https://focenter.com/tc | 一般货物销售条款的适用范围，以及与符合本规则的交易证据的区别。 |
| `prysmian-optical-sheath-qcp` | literature | [普睿司曼，光缆质量控制计划示例，第 9 页，护套挤出，第 9.3 项](https://ro.prysmian.com/sites/ro.prysmian.com/files/media/documents/Quality%20control%20plan%20TC09376%20-%2060114658.pdf#page=9) | 制造商一手示例记录光缆护套挤出时检查木质收线盘，支持盘具类型及工序。具体符合条件的工单材料和关口须核实。 |
| `commscope-fibre-cable-epd-2026` | literature | CommScope Technologies，L-LN 光缆环境产品声明，ASTM EPD 1197，第 9 页。https://www.astm.org/v3/assets/blt5eb0a2cb04534832/blt07609c5e5ea0e771/6a072530b79a65f10f281f6e/EPD_1197_CommScope_Fiber_optic_cable_L-LN.pdf#page=9 | 提供光缆制造、标记和检验实例。所述实例中的木盘是在检验后增加的包装。符合界内收线或随验收关口移交与否，应以实际工单证据核实。 |
| `superior-essex-plenum-cable-epd` | literature | Superior Essex Communications，室内通风空间用光缆环境产品声明，制造过程与分配。https://sustainability.superioressexcommunications.com/wp-content/uploads/2019/08/Superior-Essex-EPD-Plenum-Optical-Fiber.pdf | 成品光缆长度、收卷、冷却及记录分配基准必要性的独立证据。产品数据和分配因子仅适用于该声明。 |
