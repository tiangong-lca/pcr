---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.battery-and-accumulator-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客户自有固定式备用电池包委托组装服务

## 1. 范围与适用性

适用于在工厂付费完成首次商业组装的全新可充电电池包。电池包须可逐件识别，属于一个申报型号，并供常规民用固定式备用电源使用。客户提供已制成且保持密封的商业电芯，并在领用时拥有电芯及该工单的其他主要部件。客户对在制品和成品电池包的所有权须连续。组装方可依有记录的约定供给少量辅料。同一工单须将所有权和领用凭证、可单独识别的组装费用、以及在工厂边界对完整电池包的首次验收记录关联起来。

符合条件的放行对象是依组装工单交付、可独立识别和验收为成品电池的完整电池包。散装电芯、尚待加工成包的半成品、完整备用电源设备或储能柜以及单独销售的货物属于不同交付物。排除制芯或拆开电芯、既有电池包维修及翻修、电芯转售、组装方自有货物销售、样件开发、独立设计或检测、安装、分销、使用及寿命终止。排除便携、车辆和国防用途。记录工单的获授权放行决定及其所依据的约定验收要求。清单无需电池设定、操作程序或性能建模。

Prime Energy Contract Services 说明可使用客户供给的密封电芯提供电池包委托组装，并接受不间断电源组装业务咨询。台松科技的电池包制造业务列举了已有的工业备用电源应用，也接受客户供给电芯。这些业务说明支持所申报产品的委托组装路线。通润装备提交的问询回复记载了采用委托方供给电芯的固定式储能 PACK 单独计费加工，并将 PACK 加工与电池舱集成分开。通润文件将付费交付物描述为电池模组，故其仅作为商业计费和实物保管接口的可比凭证。建模工单须另具其自身的完整电池包、所有权、费用和验收凭证。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.battery-and-accumulator-manufacturing-services |
| classification_refs | CPC 3.0 子类 88752，电池和蓄电池制造服务。第 88 部门要求在其他单位拥有的实物投入上加工，产出由服务提供者以外的单位拥有，并按服务费用计价。ISIC Rev. 4 类别 2720 提供电池制造活动的分类背景。本路线的范围窄于 88752 子类。 |
| covered_products | 使用客户自有的密封商业电芯和其他自有主要部件，在工厂付费首次商业组装一件完整的新制民用固定式备用电池包。 |
| excluded_products | 独立销售的完整可充电电池包对应 CPC 46420 蓄电池的货物背景；零部件按其适用的货物类别归类，包括 46430；原电池及原电池组另列于 46410。未完工的电池包硬件、独立电池检测或设计、既有电池包维修及整柜或电源系统作业均超出本路线。 |
| representative_product | 对申报型号的一件新制民用固定式备用电池包完成组装并在工厂首次验收放行的服务。 |
| production_route | 关联实物保管和领用，厂内委托加工，记录物料去向，并取得首次工厂验收。 |
| market_state | 单独计费的组装服务已完成。验收合格的电池包交给客户或按授权为客户保管。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为申报的民用固定式备用电源应用付费首次商业组装完整新电池包。 |
| How much | 1 item 验收合格的组装服务，对应一件可唯一识别且在工厂边界首次验收合格的完整电池包。 |
| How well | 将订单电池包型号和预定用途与工单授权的首次放行决定核对，并核实交付的是完整的新电池包。 |
| How long or cycle | 从有凭证的领用至工厂首次验收放行的一个工单周期。计入可归属的放行前各次作业，并结清相关在制品及余料。 |
| reference_flow_link | `accepted_pack_assembly_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一件验收合格的固定式备用电池包付费组装服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 场址和报告期间;匹配工单批组及最终电池包标识;订购型号及民用固定式备用用途;新包及预制密封电芯状态;主要物料批号和所有权凭证;独立组装费用凭证;首次获授权的完整电池包工厂放行;库存、余料及外购资源凭证;分配与覆盖披露。 |

在数据集元数据及所关联的源记录中填写上述限定信息。客户自有的成品电池包另按净质量登记实物保管交接。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `meas_pack_count` | 服务产出 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 统计具有首次合格验收的不同成品电池包标识。将替代件和变更的标识关联原始谱系。排除待定或不合格电池包、重复批准、包装记录及随后发运。 |
| `meas_material_mass` | 实物投入、产出及余料 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 保留毛重、皮重、净重、原始单位以及核验后的秤具或可追溯的批次凭证。单独计量电池包净质量与服务件数。以件数乘以经核验的同批单件净质量时，记录批次同质性、抽样方法和不确定性。合格电池包的净质量排除搬运及发运包装。 |
| `meas_factory_electricity` | 工单可归属外购电力 | 净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 保留计量时段和原电力单位，按 1 kWh = 3.6 MJ 换算。只计入可归属该工单的工厂用电，并与电表记录对账。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 客户自有的全新密封电芯和其他自有主要部件按批次和实物状态识别，并有领入符合条件的工厂工单的凭证。 |
| starting_condition_role | 工厂门到门服务的实物物料接口。尚未领用的库存不进入工单分子。 |
| product_classification_scope | 在客户持续拥有所有权的前提下，为一个完整固定式民用备用电池包型号单独计费开展首次组装，至工厂首次授权验收。 |
| recursive_input_rule | 服务清单的上游展开止于实物领用及外购投入接口。厂内移动和多次作业仅保留在原谱系内。建立扩大模型时，经各自可追溯的接口纳入厂外上游和余料处理。 |
| upstream_dataset_requirement | 采用与实际供给的部件及组装方用品的来源、时期和地域相符的数据。扩大到电池包模型时，实际耗用或损失的客户投入原始上游负荷、组装方投入及实际处置各计一次；采用互不重叠的边界或提供对账说明。 |
| disclosure | 说明费用和所有权凭证、场址、批组、起始和首次放行记录、库存与废物结清情况、归属资源、交换流筛查、缺失测量，以及单独关联的上下游负荷。 |

### 工厂领用与放行

匹配的工单批组使用同一申报电池包型号和同一场址。自领用起纳入可归属作业至完整电池包首次获授权验收，并结清该工单对应的库存和余料。保留合同授权且带日期的放行决定，并利用批次和件号将验收合格的实物关联至领用凭证。

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `bound_same_order` | 适用性 | 匹配签署的订单、可单独识别的已付组装费用、保管与所有权记录、订购的完整电池包型号及首次授权的工厂验收。核验客户对领用电芯和其他主要部件的所有权，以及对在制品和成品电池包的连续所有权。明确各类物料处置的交接权利。 | `unsd-cpc3-division88`, `prime-customer-cells`, `prime-backup-offer`, `taimatsu-backup-pack`, `tongrun-pack-pricing`, `tongrun-pack-contract` |
| `bound_job_gate` | 组装与验收 | 纳入已领用投入、有凭证的可归属工厂活动和配套放行检查、厂内保管、符合条件的放行前返工及余料分类；以接收凭证结清余料去向。厂外物流、制芯、独立工程设计、系统集成、安装、使用和寿命终止均在边界之外。 | `prime-customer-cells`, `taimatsu-backup-pack` |
| `bound_physical_interfaces` | 交接与上下游处理 | 将客户物料、验收电池包、退回物和实际废物按不同接口及所有者识别。扩大模型中，记录的批次负荷各计一次。根据实际获授权接收方及其处理路线关联单独建模的余料处理。 | `unsd-cpc3-division88`, `ghg-inventory-method` |
| `bound_inventory_coverage` | 场址完整性 | 筛查有凭证的额外材料、外购公用资源、按接收介质区分的直接排放及余料去向。区分确认未发生、实际测得和未知。对每种实际发生的流增加有实物计量基础及来源的独立交换。 | `ghg-inventory-method` |

## 6. 过程清单结构

付费工厂服务使用一个前景过程。每个清单条目是独立交换；按确定的实物身份和去向分别增加实际使用的其他物料。逐批记录及对账。服务参考流固定为一件，其他交换量依第 8 节归一化。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `contract_stationary_pack_assembly` | 固定式备用电池包工厂委托组装 | required | 同一申报型号、同一组装场址且符合条件的商业工单或匹配批组 | 有凭证的领用至完整电池包首次工厂验收放行 | 1 item 验收合格的组装服务 |

### 过程：固定式备用电池包工厂委托组装（`contract_stationary_pack_assembly`）

#### 输入

##### 产品流

###### 已领用的全新密封商业电芯（`issued_sealed_cells`）

核验有凭证的客户所有权，并将领用与未领用的保管库存区分。

- 选定流：客户自有的预制密封商业电芯
- 流属性/单位：质量 / kg
- 数量规则：按核验批次记录实际领用净质量，纳入有凭证的替代物领用，并另记可用退回物。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`prime-customer-cells`

###### 已领用的电池包外壳（`issued_pack_enclosure`）

将外壳关联获批型号及其独立库存批号。

- 选定流：客户自有的申报型号电池包外壳
- 流属性/单位：质量 / kg
- 数量规则：计量同一工单领用净质量。其他主要部件各按独立的已识别产品交换记录。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`taimatsu-backup-pack`

###### 单独领用的电池包级电池管理系统总成（`issued_pack_bms`）

记录声明型号实际单独领用的客户自有电池包级 BMS 硬件总成。按实际零件、修订版和批次与电池包物料清单及安装或其他去向匹配。已计入其他来料总成的内置硬件保留在其所属物品内。单独供应的外部控制器在电池包清单外管理。

- 选定流：单独领用的电池包级电池管理系统总成
- 流属性/单位：质量 / kg
- 数量规则：每 1 item 参考流的可归属记录质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_pack_electronics_and_busbar`
- 来源：prime-backup-architecture, ul-pack-test

###### 单独领用的裸 Cu-ETP 铜制电池包母排（`issued_bare_cu_etp_busbar`）

适用于由图纸和实收批次确认为裸 Cu-ETP 铜、且实际作为独立物品领用的客户自有电池包互连母排。记录实际导体牌号及表面状态。不同材料或镀层的母排按实际物品身份分别记录。内置互连件保留在其来源总成的核算内。

- 选定流：单独领用的裸 Cu-ETP 铜制电池包母排
- 流属性/单位：质量 / kg
- 数量规则：每 1 item 参考流的可归属记录质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_pack_electronics_and_busbar`
- 来源：prime-backup-architecture, ems-battery-busbars

###### 外购工厂电力（`purchased_electricity`）

采用申报表计边界的净外购工厂电量，避免重复计入厂内用电。

- 选定流：归属于工厂组装的外购电力
- 流属性/单位：净热值 / MJ
- 数量规则：实测工单可归属电力，含可归属的加工尝试及放行检查。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ghg-inventory-method`

#### 输出

##### 产品流

###### 验收合格的电池包组装服务（`accepted_pack_assembly_service`）

以工厂首次获批准的放行及工单记录证明服务产出。

- 选定流：一件验收合格的固定式备用电池包付费组装服务
- 流属性/单位：物品数量 / item
- 数量规则：1 item
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-division88`

###### 合格电池包保管交接（`accepted_pack_transfer`）

将客户保管凭证关联首次验收时识别的同一完整电池包。

- 选定流：客户自有的合格固定式备用电池包
- 流属性/单位：质量 / kg
- 数量规则：首次验收后已交接或为客户保管的完整成品净质量。服务件数另计。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-division88`

###### 退回客户库存的未用密封电芯（`returned_sealed_cells`）

退回时保留原领用批号及可用库存分类。

- 选定流：作为可用库存退回的未用密封商业电芯
- 流属性/单位：质量 / kg
- 数量规则：有接收确认且退回核验客户库存的净质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`taimatsu-backup-pack`

###### 退回客户库存的未用电池包外壳（`returned_pack_enclosure`）

关联原始领用、物料状态及退回接收凭证。

- 选定流：作为可用库存退回的未用电池包外壳
- 流属性/单位：质量 / kg
- 数量规则：结清为客户可用退回库存的外壳净质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`taimatsu-backup-pack`

###### 单独退回的可用电池包级 BMS 总成（`returned_pack_bms`）

适用于作为可用库存实际交给客户授权接收方的可识别 BMS 总成。关联领用和退回序列号或批号、状态及所有权人。在厂内暂存的物品仍列库存，随电池包一并退回的 BMS 仍计入该电池包保管记录。

- 选定流：单独退回的可用电池包级 BMS 总成
- 流属性/单位：质量 / kg
- 数量规则：每 1 item 参考流的可归属记录质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_pack_electronics_and_busbar`
- 来源：prime-backup-architecture, ghg-inventory-method

###### 单独退回的可用裸 Cu-ETP 铜母排（`returned_bare_cu_etp_busbar`）

适用于实际作为可用库存退回的已领用裸 Cu-ETP 铜母排质量，须记录材料及表面状态、物品状态和已签交接凭证。该次交接独立于整包移交，仅计一次。

- 选定流：单独退回的可用裸 Cu-ETP 铜母排
- 流属性/单位：质量 / kg
- 数量规则：每 1 item 参考流的可归属记录质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_pack_electronics_and_busbar`
- 来源：ems-battery-busbars, ghg-inventory-method

###### 作为客户留存物料交接的未通过验收电池包（`returned_rejected_pack`）

这是非参考流保管交接。其后任何作业均不属于已验收服务个案。

- 选定流：未通过验收且作为物料退回客户保管的已组装固定式备用电池包
- 流属性/单位：质量 / kg
- 数量规则：以物料交接凭证和唯一最终结果确认净质量。按废物交接的，计入废物流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-division88`

##### 废物流

###### 废弃的密封电芯批次（`discarded_sealed_cells`）

将各余料批次关联经核验的接收凭证。

- 选定流：组装工单产生的废弃密封电芯
- 流属性/单位：质量 / kg
- 数量规则：按去向汇总有凭证的废弃电芯净质量，独立于废弃整包计量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`taimatsu-backup-pack`

###### 废弃的电池包外壳（`discarded_pack_enclosure`）

废弃外壳作为独立物料穿越废物接口时单独记录。

- 选定流：组装工单产生的废弃电池包外壳
- 流属性/单位：质量 / kg
- 数量规则：独立交接的废弃外壳的实测净质量。废弃整包所含外壳计入整包质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`taimatsu-backup-pack`

###### 单独废弃的电池包级 BMS 总成（`discarded_pack_bms`）

适用于实际单独移交为已识别废物的电池包 BMS 硬件，记录有据的接收方及路径、状态、净质量及暂存量。仍在完整电池包内的板卡或总成计入该拒收包最终废物或保管移交。

- 选定流：单独废弃的电池包级 BMS 总成
- 流属性/单位：质量 / kg
- 数量规则：每 1 item 参考流的可归属记录质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_pack_electronics_and_busbar`
- 来源：prime-backup-architecture, ghg-inventory-method

###### 分流收集的裸 Cu-ETP 铜母排废物（`discarded_bare_cu_etp_busbar`）

适用于可识别且实际分流移交为废物的裸 Cu-ETP 铜母排拒收件或可归属边角料。核实导体牌号、状态、净质量和接收凭证。污染或混合物料按实际识别的废物流记录，内置物料质量保留在完整电池包核算内。

- 选定流：分流收集的裸 Cu-ETP 铜母排废物
- 流属性/单位：质量 / kg
- 数量规则：每 1 item 参考流的可归属记录质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_pack_electronics_and_busbar`
- 来源：ems-battery-busbars, ghg-inventory-method

###### 已组装电池包的废弃不合格品（`discarded_rejected_pack`）

以经核验的去向凭证结清批次，部件质量计入废弃整包总质量。

- 选定流：废弃的不合格已组装固定式备用电池包
- 流属性/单位：质量 / kg
- 数量规则：按有凭证的最终废物去向汇总净质量。各已结清不合格品及其质量只计一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ghg-inventory-method`

## 7. 分配与共产品处理

### 验收服务批组的负荷归属

每个组装场址和电池包型号须采用已闭合的匹配工单或批组。首次合格验收件数为零的服务工单保留实测总量及失败状态；不生成每件数据集，也不把未披露的负荷转入其他工单。

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `alloc_direct` | 工单共用资源 | 优先采用直接工单记录或分项计量。对剩余各类共用资源分别采用有支持依据的实物驱动因素。共用电力采用时间匹配的分表占比；仅在能够证实工单负荷可比时才用记录的持续时间。分母为使用共用表计的全部工单的驱动因素之和。已分配与未分配用量须和总表对账。收费金额或电池包件数不能作为默认分配依据。 | `ghg-inventory-method` |
| `alloc_attempts` | 返工和结转 | 将有记录的新包各次作业、配套验收检查、失败检查及放行前返工归于原工单和同一谱系。耗用替换物料作为新的领用事件；厂内再用记作内部转移。在制品及已归属负荷跨期只结转一次。部分未结工单须能独立分离和核对其已完结部分及全部归属量，才可进入归一化批组。 | `taimatsu-backup-pack`, `ghg-inventory-method` |
| `alloc_single_reference` | 实物交接和已结清余料 | 组装负荷归于验收合格的服务，退回库存、验收电池包及有凭证的废物分别记录。登记实际保管权和处理去向。仅凭出售、收集或回收余料，不计抵扣。若有独立共产品或适用范围冲突，采用单一服务规则前须专项审查。 | `unsd-cpc3-division88`, `ghg-inventory-method` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

使用已结清且相互关联的工单、库存、放行、公用资源及处置记录。每次计量和文件决定均保留源标识；共享数据集中的保密商业信息做匿名化处理。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_title` | `contract_stationary_pack_assembly` | 费用与适用性 | 签署订单、费用和所有权凭证 | 工单、客户、组装场址、电池包型号、用途、费用凭证、领用及加工期间主要实物所有者、产出所有者、保管条款 | 查阅签署订单、对应费用和库存凭证，追溯所有权连续性并核查型号和用途是否符合范围。 | 记录 | 每个工单及所有权或保管交接事件 | 首次领用至首次放行及结清 | 客户、组装方及获授权接收方 | 按工单及批号或件号关联，保留每份凭证链接。 | 相互匹配的协议、费用和保管凭证。 |
| `cp_first_release` | `contract_stationary_pack_assembly` | 分母及谱系 | 验收登记 | 工单、批次、电池包件号、母号或替代件号、完工状态、检查记录标识、决定、时间、授权批准人、重复或待定状态 | 将首次合格放行与完整电池包及对应工单匹配，保留验收要求引用和最终决定，分别跟踪不合格件和替代件。 | item | 每次放行或处置事件 | 各次尝试直至工单结清 | 组装方及工厂边界 | 在经核验的谱系内，每件不同的验收合格成品只计一次。 | 授权放行、库存匹配、完整状态凭证及时间追溯。 |
| `cp_material_closure` | `contract_stationary_pack_assembly` | 库存、交接及余料 | 库存、称重及去向记录 | 工单、批号、所有者、物料、状态、事件、毛重、皮重、净重、原单位、秤具或同批质量依据、去向、获授权接收方 | 将实际物料领用、件重、期初期末库存、可用退回料及已结清不合格品关联至实物交接或签署的处理凭证。按物料身份和实际结果区分净量。 | kg | 每次领用、库存检查、称重和交接 | 匹配工单自领用至有凭证的处置 | 库房、工厂边界及获授权接收方 | 按物料及去向汇总且每个不同事件计一次，共同质量边界对账时区分完整电池包净质量及部件账目。 | 秤具核验或含不确定性的同批质量数据、期初期末记录、处置及接收凭证。 |
| `cp_meter_balance` | `contract_stationary_pack_assembly` | 外购公用资源 | 表计及活动记录 | 表计、供应方、场址、工单、时段、读数、原始单位、共同用表工单、驱动因素和方法 | 将可归属表计读数与工厂总量对账；纳入相关作业及放行检查使用且有记录的资源。其他外购公用资源按各自实测基础识别。 | 电力用 MJ；其他已识别公用资源使用实际单位 | 每个表计时段和匹配作业窗口 | 匹配批组及共用时段内全部共同用表工单 | 组装方及相关表计 | 分项计量或分配各实测资源，将已分配量和未归属量对账，保留原单位。 | 表计校准或核验、时段覆盖和实物归属依据。 |
| cp_pack_electronics_and_busbar | contract_stationary_pack_assembly | 独立领用的电池包级 BMS 与导电互连件 | 经批准物料清单、库存、称量、放行及去向台账 | 工单和电池包编号、批准型号和修订版、零件及批次、牌号及表面状态、所有权人、所属总成、实际领用及可用退回、库存及在制品、已安装或拆下物品、拒收状态和接收凭证 | 将实际领料及安装与批准的电池包物料清单匹配。使用去皮称量或用经核实的同批单重换算件数。核实实物独立退回及废弃。对适用的受损锂离子电池包，在实际包件记录中保留有据的状态和经授权的去向。 | kg | 每次实物领用、安装或移除、库存截点、退还和废物移交 | 匹配的工厂批组及首个已核实的去向 | 加工方库房、组装及验收区、客户或废物接收方 | 每 1 item 参考流 | 获批物料清单及放行文件、零件标签或材质凭证、来源及质量依据、所有权和实际接收方 |
| `cp_inventory_screen` | `contract_stationary_pack_assembly` | 覆盖 | 场址物料清单及环境凭证 | 活跃投入、排放介质、余料分类、凭证标识、数量、存在状态、代理、排除项、不确定性 | 比对实际工单、公用资源总量、处置凭证和环境证据，分别记录各交换有凭证的发生、证实未发生或未知。 | 记录及适用实物单位 | 每个批组及路线或来源变更时 | 匹配服务及余料结清窗口 | 组装方及获授权接口 | 逐一核查不同交换，保留未核实范围的可追溯记录。 | 来源登记、对账及核查记录。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_count` | 分母 | N 为具有首次合格验收的不同完整电池包件号数。将重复及替代件号关联工单谱系，最终验收件只计一次。归一化要求 N > 0。 | `cp_order_title`, `cp_first_release` | N，以 item 计 | `unsd-cpc3-division88`, `taimatsu-backup-pack` |
| `calc_net_and_balance` | 有凭证的固体物料 | 净质量等于毛重减去皮重，或等于同批实测单件质量乘以有记录的件数。将期初实物库存及工单新增外部领用与合格品质量、客户退回、已结束的废弃、独立量化的损失和期末实物库存对账。每项最终去向只计一次。说明对账差额并与已记录的测量不确定性比较，不能用假设填补缺口。 | `cp_material_closure`, `cp_first_release`, `cp_inventory_screen` | 各物料及去向的 kg 数与批组质量对账差额 | `taimatsu-backup-pack`, `ghg-inventory-method` |
| calc_pack_electronics_and_busbar | 独立识别的 BMS 和母排接口 | 对匹配闭合批组，按零件和所有权人，将期初库存及外部领用与期末库存、验收包或完整拒收包的安装质量、有据的独立退回及废物和其他有据去向核对。采用毛重减皮重，或经核实的同批单重乘件数。实物退还在同一领用总量基准下作为单独产出记录。厂内重复领用及所属总成的子件保留在明细台账。各可归属交换量除以正数 N。 | cp_pack_electronics_and_busbar, cp_first_release, calc_accepted_count | 按已识别交换及实际去向计量的 kg 每件 | prime-backup-architecture, ems-battery-busbars, ghg-inventory-method |
| `calc_assigned_electricity` | 电力 | 按 1 kWh = 3.6 MJ 换算实测 kWh。汇总工单直接计量及每一共用读数中按实物依据分配的匹配份额，每个计量值只计一次。 | `cp_meter_balance` | 可归属工厂用电，单位 MJ | `ghg-inventory-method` |
| `calc_normalized_inventory` | 每件清单 | 将各可归属实物质量或公用资源量除以同一已结清批组的 N。分别保留各交换和原始凭证。分子涵盖实际计量且可归属的失败作业和结清流量。 | `cp_first_release`, `cp_material_closure`, `cp_meter_balance`, `cp_inventory_screen` | 每 item 的 kg、MJ 或已识别交换的实际单位量 | `unsd-cpc3-division88`, `ghg-inventory-method` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `qa_evidence_chain` | 费用、所有权和验收产物 | 核验同一付费工单、客户对主要物料至放行电池包的所有权、产物的完整状态、申报用途以及验收来源。 | 协议、费用和放行记录交叉关联领用批号及完整电池包件号。 |
| `qa_cohort_closure` | 物料及公用资源数据 | 分子和分母使用同一领用、作业及放行批组。披露秤具及表计质量、可追溯的同批数据、分配不确定性和任何未匹配库存。声明完整前须查明重大的物料对账差额。 | 匹配的原始事件记录、期初与期末余额、表计对账、接收凭证及不确定性评估。 |
| `qa_missing_and_ranges` | 适用性与完整性 | 为每种已发生或已证实未发生的交换提供测量或证据。明确保留未知用量及造成的不完整。公开资料支持路线和商业核算背景，但无本服务每件场址清单的代表性范围。 | 场址数据、完整性筛查记录及未计量量或代理的披露。 |

## 9. 校验规则

### 资格和凭证核查

核查各项申报结果所依赖的已签署商业凭证、库存、放行和环境证据。

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `val_paid_complete_pack` | 范围 | 费用、所有权、全新密封商业投入、固定式民用备用用途、完整电池包状态或工厂首次授权放行凭证缺失或冲突时，不合格。仅有发运记录、货物发票、目录说明或独立委托检测，不能证明适用。 | `unsd-cpc3-division88`, `unsd-cpc3-service-88752`, `unsd-cpc3-accumulator-goods`, `unsd-isic-2720`, `prime-customer-cells`, `taimatsu-backup-pack`, `tongrun-pack-pricing` |
| `val_count_and_basis` | 服务分母及范围匹配 | 首次合格且不重复的件数须为正，item、kg、MJ 基础须一致。排除后续放行、不合格件或未完工件。核对全部归一化分子来自同一批组。仅根据库存或发票推算的件数不合格。 | `taimatsu-backup-pack`, `ghg-inventory-method` |
| `val_material_fate` | 实物保管及完整性 | 核查实测净质量和批组平衡，追溯库存、退回和获授权废物去向，审查未结待定物、申报缺失量及不确定性。最终去向不可相互重叠，成品电池包及其部件不得重复计入。重大且未解释的对账差额或未知去向使结果不完整。 | `taimatsu-backup-pack`, `ghg-inventory-method` |
| val_pack_electronics_and_busbar | 包级 BMS、规定材质母排及实际去向 | 核实型号、部件在包内的归属、材质凭证或标签、所有权、零件领用及匹配验收记录。部件单独实物移交时，核查有据的状态和保管交接或废物接收凭证。防止重复申报已计入所属来料或完整拒收包的 BMS 和母排。声明的作业保持电芯密封完好，废物情形按实际电池包状态及获准接收方记录。 | prime-backup-architecture, ems-battery-busbars, ul-pack-test, us-epa-li-ion-recycling-faq |
| `val_resources_and_interfaces` | 分配和扩大模型 | 将已分配公用资源用量与表计及实物驱动因素总量对账。分别核验实物保管、服务和废物接口，防止上游或处理负荷重复。未发生的交换须经凭证确认后才能报告为零。 | `unsd-cpc3-division88`, `ghg-inventory-method` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 单独核查实际工厂服务数据集后，可作为 secondary_dataset 或 background_dataset |
| downstream_use | 将首次合格工厂验收的已核验服务与同类的一件新完工民用固定式备用电池包关联。扩大模型中，各项实际物料上游负荷和补充阶段各计一次。 |
| allowed_use | 比较完整电池包型号及验收状态等效的付费服务，并匹配场址、期间、责任、公用资源分配和实物边界。 |
| excluded_use | 独立代表整包或电源系统足迹、组装方自有货物制造、设计指导、电池包运行行为或使用阶段性能，以及未经适用性审查迁移至其他用途。 |
| required_metadata | 场址、数据期间、型号及用途、工单和批次编号、连续所有权及单独收费凭证、首次验收件凭证、实际数量及单位、余料去向、资源归属和完整性状态。 |
| required_quality_disclosure | 说明分配及不确定性、缺失及未发生的交换、余料结清、返工处理、场址覆盖、代理，以及单独关联的上下游接口。 |
| update_trigger | 当主要物料所有权或费用、放行产物完整性、用途、型号、工厂边界、表计用量归属或实际余料去向发生变化时重新评估。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-division88` | official_guidance | 联合国统计司，《产品总分类》3.0 解释性说明，2025 年 6 月 30 日，PDF 第 473 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473 | 在其他单位自有实物投入上加工，产出不归组装方所有，以及按服务费计价。 |
| `unsd-cpc3-service-88752` | official_guidance | 联合国统计司，《产品总分类》3.0 解释性说明，PDF 第 482 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=482 | 88752 子类名称及第 88 部门一般说明的适用性。 |
| `unsd-cpc3-accumulator-goods` | official_guidance | 联合国统计司，《产品总分类》3.0 解释性说明，PDF 第 252 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=252 | 蓄电池、原电池和原电池组以及电池零部件的货物分类背景。 |
| `unsd-isic-2720` | official_guidance | 联合国统计司，《国际标准行业分类》第四版 2720 类。https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2720 | 为新电池和蓄电池制造活动提供独立分类背景，并区别于本建模服务及其范围。 |
| `prime-customer-cells` | literature | Prime Energy Contract Services，关于我们。https://primeenergycs.com/about/ | 制造商提供采用客户供给密封电芯的电池包委托组装。 |
| `prime-backup-offer` | literature | Prime Energy Contract Services，业务洽谈。https://primeenergycs.com/contact/ | 该供应商的电池包及组装服务包含不间断电源应用。 |
| `taimatsu-backup-pack` | literature | 台松科技，锂电池封装方案、案例和常见问题。https://www.taimatsu.com.tw/en/lbp.html | 制造商的备用电池包实例、客户供给电芯的选项、批次溯源和电池包出厂质量记录。 |
| `tongrun-pack-pricing` | literature | 江苏通润装备科技股份有限公司，发行审核问询函回复，2024 年 6 月 27 日，印刷页 1-178 和 1-184。https://static.cninfo.com.cn/finalpage/2024-06-27/1220483857.PDF | 具名的固定式储能 PACK 委外加工使用委托方供给电芯，且按件计费不含电芯成本。文件区分整柜集成，不能证明完整备用电池包工单适用。 |
| `tongrun-pack-contract` | literature | 江苏通润装备科技股份有限公司，募集说明书，2024 年 7 月 31 日，印刷页 1-1-70。https://static.cninfo.com.cn/finalpage/2024-07-31/1220755507.PDF | 独立附证具名 PACK 加工合同及加工款主张，不足以证明已验收批组或所有权。 |
| prime-backup-architecture | literature | [Prime Energy Contract Services，电池架构与电池包设计，BMS 与系统集成及配电与母排](https://primeenergycs.com/engineering/battery-architecture-pack-design/) | 制造服务商介绍以密封电芯为基础的电池包架构，其中包括 BMS 与导电互连件。 |
| ems-battery-busbars | literature | [EMS，蓄电池组用母排及导体材料与绝缘](https://ems-power.com/en/battery-busbars) | 制造商列明裸 Cu-ETP、不同镀层及替代材料的母排均为实际互连产品类型。 |
| ul-pack-test | literature | [UL Solutions，面向制造商的电池模块和电池包测试，BMS 功能安全与固定应用](https://www.ul.com/services/battery-module-and-pack-testing-manufacturers) | 固定应用电池包级 BMS 的功能和安全核查背景，实际核查以本工单放行文件为准。 |
| us-epa-li-ion-recycling-faq | official_guidance | [美国环保署，锂离子电池回收常见问题，受损、有缺陷或召回的电池](https://www.epa.gov/hw/lithium-ion-battery-recycling-frequently-asked-questions) | 区分完好及破损电芯，为适用锂离子电池包的废弃管理提供状态记录依据。采用工单实际适用的当地文件及接收方。 |
| `ghg-inventory-method` | standard | 世界资源研究所和世界可持续发展工商理事会，《温室气体议定书产品生命周期核算与报告标准》，第 8 和第 9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 场址一手活动数据、实物分配及数据质量披露的一般原则。 |
