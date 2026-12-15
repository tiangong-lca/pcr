---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-manufacturing-services-n-e-c
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 手动直杆雨伞整伞来料加工服务

## 1. 范围与适用性

客户提供已整理的机织涤纶伞布和全新直杆伞架，委托工坊加工并支付加工费时，采用本门到门核算规则。两项主要投入、在制品及全部成品伞始终归客户所有。工坊裁剪并缝制伞面，装到伞架上，最终向客户交还可正常使用的整伞。每次核算一个已结清、型号和版本一致的订单批次。

单独交付的裁片或已缝制的伞面不满足完工条件。即使伞面与伞架同时发运，未装配成整伞并通过功能检查也不符合要求。标称 OEM 的合同可能是成品采购，须独立核实权属和结算方式。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | `pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-manufacturing-services-n-e-c` |
| classification_refs | 适用范围窄于未另分类的其他制造服务。按完整雨伞产出判断一体化委托的活动归属。单独委托的纺织加工另行判断。 |
| covered_products | 将客户来料加工成全新手动开启、单层涤纶伞面的直杆雨伞并收取加工费。 |
| excluded_products | 成品采购、分体伞面、仅加工伞架、单独印花、修理、更换伞面、折叠伞或自动伞、庭院遮阳伞和玩具。 |
| representative_product | 为一把采用钢骨伞架、缝制伞面、塑料珠尾和旋接式塑料伞柄的手动伞提供的工坊加工服务。 |
| production_route | 接收伞布与预装伞架，裁片、缝合并整理伞面，缝装珠尾，装配伞面，固定伞柄，检查并放行整伞。 |
| market_state | 全新整伞首次验收通过并在工坊大门实物交还。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 使用客户自有伞布和伞架制造并交还完整手动雨伞。 |
| How much | 每把独立验收通过且已交还的整伞对应一件服务。 |
| How well | 核对订单约定的面料与伞架版本、裁片贴合、缝线完整性、伞面张力及珠尾与伞柄牢固性。按约定验收方案记录手动开启、保持撑开和收拢检查通过的结果。 |
| How long or cycle | 一个结清生产批次，从收料到首次交还、废物移交并核清库存和不合格品。包括放行前返工及复检。 |
| reference_flow_link | `umbrella_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一把验收合格的完整手动雨伞来料加工服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 委托方和工坊、订单及批次、场址及日期、权属条款和工费结算、型号版本、伞布规格及整理方式、伞架结构及伞骨数量、珠尾和伞柄、验收标准及结果、交还去重计数、库存核对、计量及分配、包装与废物去向 |

在前景数据包或可追溯的受控附件中保留必需限定信息。缺少限定信息时参考流定义不完整。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_count` | 服务 | 物品数量 | item | 对已首次验收并交还的整伞去重计数得到 N。N 须为正整数。复检、分期付款及包装件数均不得增加 N。 |
| `weighed_mass` | 物料和交还实物 | 质量 | kg | 使用经校准的秤，只扣一次皮重并记录含湿条件。发料和退料分别称重。合格整批称重时排除运输包装。不得从目录或裁片数推算质量。 |
| `meter_basis` | 电力 | 能量 | MJ | 归属本批次的输入电量从 kWh 按每 kWh 等于 3.6 MJ 换算一次。指定电网流的原生能量属性名称不要求套用燃料热值或效率换算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 同一订单的已整理伞布和全新裸伞架经确认后交由工坊保管。伞架含直杆、下巢、撑骨、主骨和伞顶固定装置。 |
| starting_condition_role | 分别记录权属、收料和期初库存，与工坊采购分开。场内不再整理伞布或制造伞架。 |
| product_classification_scope | 工费涵盖制造并交还可正常使用的整伞。已缝伞面属于内部中间品。 |
| recursive_input_rule | 配对抵销内部转移。不得回购同一服务、在伞布之外再计已缝伞面，或重复计入来料伞架中已有的部件。 |
| upstream_dataset_requirement | 保留客户含损耗的净物料需求，在客户模型中关联一次上游供应。工坊采购、能源及处理按实际边界各关联一次。避免与整伞生产重复。 |
| disclosure | 声明批次边界、权属核查、来料总成、纳入活动、仪表范围、待确认身份、排除项和场外关联。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `contract` | 资格 | 按同一订单核对权属条款、收发料台账、在制品、验收、发运及可单独识别的实付加工费。服务商拥有主要投入或产出时排除。历史加工费记录不能证明某一批次合格。 | `cpc3`, `susino` |
| `whole_article` | 服务归类 | 要求同一项综合委托最终交付装配完成且功能合格的整伞。制造活动按制伞类别判断。分立的纺织加工需另行评估。货物品目能够区分整伞与分体伞面，无法证明服务合同成立。 | `cpc3`, `isic3290`, `isic1392`, `hs66` |
| `workshop` | 前景 | 纳入收料、准备、搬运、划样、裁剪、缝合、固定珠尾和伞面、装柄、检验、应归属的待机、不合格作业、补裁、实际包装及截至移交时的废物管理。排除外部运输、上游生产、场外处理、使用和售后作业。逐项补列额外投入、包装材料、不合格品流（含非废物退回）、资源取用及直接排放，注明属性、数量、来源或去向及凭证。各行按批次数量归一化一次。未发生须有依据，缺测项保持未决。 | `etin`, `classic`, `ilcd` |
| `profile` | 配置 | 选取无印花的单层伞面、自带伞顶固定装置的来料伞架、缝装塑料珠尾和螺纹连接的伞柄。排除场内印花、涂层和胶粘。附加辅料逐项记录。这些均为本 PCR 的范围限定。 | `etin`, `classic` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `umbrella_job` | 手动雨伞制造与交还 | `required` | 每个合格批次 | 工坊综合加工服务 | 1 件 |

### 过程：手动雨伞制造与交还（`umbrella_job`）

裁剪、缝制和最终装配在同一账目内追踪。客户存货与实物交还记入保管账，与服务购销分开。其他实际投入、包装材料、不合格品流（含非废物退回）及直接排放均须逐项补列，记录属性、数量、去向和依据。所有补充行均按相同批次口径归一化。记录不适用的依据，缺测项保持待核实。

#### 输入

##### 产品流

###### 客户来料伞布（`cloth`）

称量交付裁剪的指定成品卷布。补裁计入净领用，可复用余料退库。

- 选定流：已整理的机织涤纶伞布
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：伞布净领用质量（kg）/ N
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_stock`
- 来源：`classic`, `etin`, `ilcd`

###### 客户来料伞架（`frame`）

称量扣除退料的预装伞架。按整伞核对架数，损坏伞架单列。

- 选定流：手动直杆钢骨伞架
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：伞架净领用质量（kg）/ N
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_stock`
- 来源：`classic`, `ilcd`

###### 缝纫用线（`thread`）

称量缝制前后的线筒，修正筒芯和退线影响。包括缝线返工及手工绑缚。

- 选定流：涤纶缝纫线
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：缝纫线净领用质量（kg）/ N
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_stock`
- 来源：`etin`, `ilcd`

###### 伞骨端部配件（`tips`）

称量缝在伞面上的塑料珠尾。按伞骨位置核对安装数量，损坏珠尾另记。

- 选定流：缝装式塑料伞珠尾
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：珠尾净领用质量（kg）/ N
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_stock`
- 来源：`etin`, `ilcd`

###### 握柄（`handle`）

使用旋接式伞柄的净领用质量。核实来料伞杆未装此部件。

- 选定流：旋接式塑料伞柄
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：伞柄净领用质量（kg）/ N
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_stock`
- 来源：`etin`, `ilcd`

###### 外购电力（`grid_power`）

该流身份仅适用于中国电网平均供电、低于 1 kV、交付用户的交流电消费组合。其他电力供应按匹配的地区及电压另列。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：归属电量（kWh）乘以 3.6 / N
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`ilcd`, `nist`

###### 发运用纸箱（`carton`）

如在放行时提供包装，称量本批所用空纸箱。隔板、胶带及未用退料分别记录。

- 选定流：瓦楞纸板运输箱
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：纸箱净领用质量（kg）/ N
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_stock`
- 来源：`etin`, `classic`

#### 输出

##### 产品流

###### 收费加工（`umbrella_service`）

验收合格并实际放行的每把整伞仅计一次。定量参考仅为此项服务。

- 选定流：一把验收合格的完整手动雨伞来料加工服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_accept`
- 来源：`cpc3`, `susino`

###### 实物交还（`handback`）

称量合格整伞以核对保管账。不得将该质量再次关联产品供应、抵扣或销售。

- 选定流：完整的手动直杆雨伞
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：不含包装的合格整伞质量（kg）/ N
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_accept`
- 来源：`classic`, `ilcd`

##### 废物流

###### 单独收集的涤纶裁剪废料（`offcuts`）

本流仅适用于工厂收集的单一聚合物热塑性涤纶织物裁剪废料。核查整理方式及接收方凭证，确认适于物理熔融造粒、化学解聚或焚烧热能回收。不相容或未核实的废料另列，不得套用本流。

- 选定流：废弃合成化学纤维织物与无纺布 `ad17cdd6-4610-557e-a63e-fb2f853a7702`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：已移交的适用裁剪废料质量（kg）/ N
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residues`
- 来源：`etin`, `ilcd`

###### 废弃线头（`thread_ends`）

移交时称量分开的线头，不得在裁剪废料中重复计入。如混合弃置，则按实际混合物流记录一次并停用两条分列记录。

- 选定流：废涤纶缝纫线
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：已移交的废线质量（kg）/ N
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residues`
- 来源：`etin`, `ilcd`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sole_output` | 客户财产 | 交还客户财产即履行服务。交还实物不分配共产品份额。全部范围内损耗及放行前失败作业均归入合格产出。不得自动抵扣回收收益。另有可独立销售的共产品时不适用本方法。 | `cpc3`, `ilcd` |
| `shared_power` | 工坊用能 | 先按工单和设备细分。共用余量采用经计量的物理驱动量，例如经用电需求验证、等效负荷下的实测运行时间。负荷不同及待机状态分别处理。覆盖共用余量的全部使用者。拒绝按工费或营业额无依据分配。 | `ilcd` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_accept | umbrella_job | 服务及交还 | 订单与放行台账 | 权属、工费、批次、版本、验收、去重放行、交还净质量、发运 | 将验收与首次实物放行关联，核对结算，计数并去包装称重 | item 与 kg 分记 | 每次放行及结账 | 全批次 | 工坊大门 | 每参考流 | 签署的验收记录及核清的发运记录 |
| cp_stock | umbrella_job | 单项投入 | 库存及领料凭单 | 所有人、物料、批次、期初、收料、未用退料、期末、皮重、数量、不合格品 | 逐种物料称量及计数，核对补裁、内部转移及装入量 | kg，辅以计数 | 每次流转 | 全批次 | 仓库及工位 | 每参考流 | 校准秤及签署的盘点单 |
| cp_energy | umbrella_job | 电力 | 仪表记录 | 输入读数、复位、倍率、专用负荷、共用计量范围、驱动量、使用方 | 核对修正后的分时读数和账单，核实驱动量并区分各供电来源 | kWh | 每个计量时段 | 收料至批次结清的全部可归属时段，含准备、检验、交还及废物移交 | 工坊及共用负荷 | 每参考流 | 仪表核对及负荷研究 |
| cp_residues | umbrella_job | 单项废物 | 移交台账 | 批次、物流、净质量、整理方式、接收方、去向、日期 | 分开可复用退料，移交时逐项称量废物并核对接收范围 | kg | 每次移交 | 至批次结清 | 废物交接点 | 每参考流 | 移交单及称重单 |
| cp_balance | umbrella_job | 实物核对 | 批次平衡表 | 物料身份、净投入、合格品内含量、包装、退回、不合格品、废物、排放、不确定性 | 追踪装入部件，核对整伞净重，按方向及去向核实其他交换 | 质量用 kg，其他交换用各自原生单位 | 每个子批及结账 | 全批次 | 工坊全部边界 | 每参考流 | 签署的平衡表和例外核对记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| denominator | umbrella_service | N 仅计结清批次中首次验收并交还的整伞，须去重。不得有未完工作、去向未决的不合格品或未确认的放行。N 为零时暂不出具结果。 | cp_accept, cp_balance | 整批去重且已验收交还的正数 N（件） | cpc3, classic |
| net_issue | 每种投入物料 i | Q_i = 期初可用库存 + 收料 − 退出本批的未用退料 − 期末可用库存。可复用余料只在一处扣减。将 Q_i 与含补裁的净领用量核对。已处置的损耗保留在 Q_i 中。 | cp_stock, cp_accept | 每参考流 Q_i / N，单位 kg | ilcd |
| power_share | 各电网供电 | 每个时段内 R = 输入电量 − 该表已含的全部专用电量。消耗量与 R 均须非负。R 为正时，本工单专用量另加 R × 本工单驱动量 / 驱动量总和。仅在 R > 0 时要求各驱动量非负、总和为正、份额之和为一。R = 0 时只用专用量，无需相除。对互不重叠的时段汇总归属电量（kWh），乘以 3.6 一次，再除以 N。 | cp_energy, cp_accept | 每参考流 MJ | ilcd, nist |
| custody | 交还实物和废物 | 各项独立称量的总量分别除以 N 一次。补充交换按各自归属的批次总量除以 N 逐项记录。失败和返工沿用同一分母。 | cp_accept, cp_residues, cp_balance | 每参考流各项交换量 | ilcd |
| mass_check | 实物净投入 | 批次内汇总各质量投入 Q_i，减去合格整伞净质量、外送包装、按非废物退回的不合格品、废物及质量排放。各项流出互斥。逐种物料并按总量核对。不得再次扣除未用退料。核对验收合格并交还的整伞中装入的伞架、伞柄数各为 N，珠尾数为 N 乘以核准的每把伞主骨数。不合格件和返工更换件另记。 | cp_stock, cp_accept, cp_residues, cp_balance | 带符号的质量差额（kg）及计数核对 | etin, classic, ilcd |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `cohort` | 订单 | 限同一型号、物料清单版本、场址和批次。无关工单分开。记录实际量和局限。不得从公开示例套用默认成品率、质量或工费。 | 订单及生产档案 |
| `trace` | 清单 | 在同一批次内核对裁剪记录、库存流转、交还和计量时段。解释测量不确定性范围内的差异。更大差异须在使用前查明。不得虚构废料配平。 | 校准、盘点及接收记录 |
| `binding` | 流身份 | 关联交换前核实各项适用的原生流身份、流类型、交付条件、地域、属性及单位。区分实测为零、经核实未发生和数据不可得。 | 流记录及覆盖声明 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `eligibility` | 订单 | 缺少权属连续、单独工费、完整且功能合格的整伞、首次验收或交还证据时拒绝。排除货物采购以及分体或未装配的产出。 | `cpc3`, `susino`, `hs66`, `isic3290`, `isic1392` |
| `lot_integrity` | 计数与质量 | 拒绝重复放行、混批、未核清库存、重复扣减、漏项、无法解释的不平衡或将保管账记录作为另一项功能产品。 | `classic`, `etin`, `ilcd` |
| `attribution` | 缩放及关联 | 拒绝负荷重叠、无依据的份额、不匹配的流替代、重复换算能量或重复除以批次合格数量。 | `ilcd`, `nist` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 每把验收合格的完整手动雨伞对应的归因型工坊服务。仅限对应订单和客户作为 secondary_dataset 使用。禁止作为通用 background_dataset。 |
| downstream_use | 在对应客户的产品系统中关联一次。按声明的接口分别计入一次来料供应、运输和处理。 |
| allowed_use | 经核实符合全部配置、权属及交还条件的来料加工。 |
| excluded_use | 单独作为雨伞足迹、分体伞面合同、修理、按工费估算和外推至无关制造服务。 |
| required_metadata | 全部参考流限定信息、物料及权属台账、实物平衡、计量归属、流绑定及支撑记录。 |
| required_quality_disclosure | 说明覆盖范围、不确定性、排除项、待确认身份、分配局限及证据访问限制。 |
| update_trigger | 权属、工费口径、型号、伞架或伞布、加工范围、能源来源、包装、验收或废物去向变更时重新评估。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| cpc3 | official_guidance | [联合国统计司，《产品总分类》第 3.0 版，2026 年 10 月白皮预编辑版，印刷第 452、803–804、807、818–819 页](https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf)，获取于 2026-12-10 | 第 88 大类、活动对应关系、纺织及其他未另分类服务子类和货物对照。窄范围服务由本 PCR 界定。 |
| isic3290 | official_guidance | [联合国统计司，ISIC 第四版 3290 类，解释性说明及对应关系](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/en/27/3290)，获取于 2026-12-14 | 制伞活动。CPC 2.1 对应关系仅作历史旁证。 |
| isic1392 | official_guidance | [联合国统计司，ISIC 第四版 1392 类，解释性说明及对应关系](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/en/27/1392)，获取于 2026-12-14 | 制成纺织品活动对照。未裁定特定分体伞面。 |
| hs66 | official_guidance | [世界海关组织，HS 2022 第 66 章注 2 及品目 66.01、66.03](https://www.wcoomd.org/-/media/wco/public/global/pdf/topics/nomenclature/instruments-and-tools/hs-nomenclature-2022/2022/1266_2022e.pdf?la=en)，获取于 2026-12-02 | 仅区分完整货物与分体伞面。 |
| susino | literature | [梅花伞业股份有限公司首次公开发行股票招股意向书，2007 年 9 月 7 日，第 5-1-86 至 87 页，外包方式和定价](https://static.cninfo.com.cn/finalpage/2007-09-07/31444980.PDF)，获取于 2026-12-14 | 历史手动伞供料加工费和直接采购的对照。权属、配置与验收仍需批次记录。 |
| etin | handbook | [香港倚天，制伞工序，裁剪至包装](https://www.etin.com.hk/store/index.php/etin-knowledge/manufacturing-process)，获取于 2026-12-14 | 缝制、珠尾、与伞骨固定、装柄、检查及包装选项。 |
| classic | handbook | [Classic Umbrellas，雨伞制造工艺、手动伞示例及检验](https://www.classicumbrellas.com/blogs/news/how-umbrellas-are-made)，获取于 2026-12-14 | 手动钢骨涤纶伞示例、裁片、装配、检查和按需印花。未规定通用伞骨数。 |
| ilcd | handbook | [欧盟委员会联合研究中心，《ILCD 手册》生命周期评价通用指南详版，2010 年 3 月，第 7.4.2.6、7.4.2.9、7.4.2.11、7.9.2–3 节](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf)，获取于 2026-11-20 | 参考量、缩放、质量核查、细分和物理归属。批次公式由本 PCR 规定。 |
| nist | official_guidance | [美国国家标准与技术研究院，SP 811 附录 B.9，能量，千瓦时到兆焦](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9)，获取于 2026-12-03 | 仅用于单位换算。 |
