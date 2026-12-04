---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.starch-and-starch-product-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 小麦粉湿法分离制散装原淀粉粉末代加工服务

## 1. 范围与适用性

本规则适用于在固定工厂按合同收费、以客户所有且已磨制的小麦粉为原料的湿法分离代加工服务。工序包括小麦粉验收入厂、加水混合、湿法分离、淀粉精制和洗涤、脱水、干燥，以及以散装粉末形态交付一种已声明等级的未改性小麦淀粉。原料及所有有用途组分的所有权仍归客户。分别追踪湿面筋和小麦水溶物及其实际去向。以加工合同、费用记录和批次放行证明服务完成。欧盟联合研究中心的流程图及 Starch Europe 的工艺流程树为该路线提供技术依据。

模型始于已磨制的小麦粉。将谷物磨制成面粉属于独立活动，若为代加工则归 CPC 3.0 88161。排除加工方自营销售的淀粉、仅以浆料交付的服务、其他原料制淀粉、淀粉物理或化学改性、转化为甜味剂或发酵产品、面筋干燥或增溶处理，以及浓缩小麦水溶物的生产。厂门放行边界排除货物的后续运输及下游使用。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.starch-and-starch-product-manufacturing-services |
| classification_refs | CPC 3.0 88162。将客户所有的小麦粉加工成原淀粉粉末的路线属于淀粉及淀粉制品制造服务子类中的较窄范围。映射决定见权威映射记录。 |
| covered_products | 将客户所有且已磨制的小麦粉湿法分离制成已验收散装小麦原淀粉粉末的已完成代加工服务 |
| excluded_products | 谷物制粉、自营淀粉产品、仅以浆料交付、其他原料、淀粉改性和下游转化 |
| representative_product | 按合同收费的转化服务，以单一等级干态散装小麦原淀粉粉末放行为证据，成品所有权仍归客户 |
| production_route | 小麦粉加水混合、湿法分离、淀粉精制和洗涤、脱水、干燥、干态暂存及散装放行 |
| market_state | 厂门验收完成，已核对湿面筋、小麦水溶物和废物去向的代加工服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对客户所有的小麦粉完成按合同收费的湿法分离及后处理服务 |
| How much | 对应实测放行水分下 1 kg 已验收散装小麦原淀粉粉末净重的服务 |
| How well | 一种合同约定等级的散装小麦原淀粉粉末，经水分和规定的等级指标检验（如合同要求的淀粉纯度）后放行，并分别记录各组分和残余物 |
| How long or cycle | 一个可追溯工单及其对应批次或生产周期，自小麦粉验收入厂至首次验收并散装交接 |
| reference_flow_link | `toll_starch_service_out` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 散装小麦原淀粉粉末湿法分离代加工服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | customer_title; fee_scope; wheat_flour_grade; fractionation_route; native_powder_grade; release_gate; release_mass_moisture; matched_lot_period; fraction_destinations; utility_treatment_responsibility |

以 `customer_title` 声明原料及全部有用途组分的所有权，以 `fee_scope` 声明签署的工单及所含工序。以 `wheat_flour_grade` 声明入厂的已磨制小麦粉等级，以 `fractionation_route` 声明实际湿法分离及干燥过程，以 `native_powder_grade` 声明合同规格和检验结果。以 `release_gate` 声明首次签字的厂门散装放行，以 `release_mass_moisture` 声明验收净重及实测湿基水分，以 `matched_lot_period` 声明批次标识和核算期间。以 `fraction_destinations` 分别声明湿面筋、小麦水溶物和各残余物去向，以 `utility_treatment_responsibility` 声明公用工程供应及处理的核算责任。

参考流以产出的合格粉末质量（kg）计量已完成的服务。另行记录客户所有粉末的实物交接。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_release_mass` | 服务参考流和清单 | 质量 | kg | 实测放行水分下的每 1 kg 合格散装粉末净重计为 1 kg 参考流。使用经校准的秤称量，扣除车辆或容器皮重。每批验收放行仅计一次。湿浆、拒收粉末和待验库存均不计入放行量。 |
| `wet_and_dry_basis` | 小麦粉、淀粉、湿面筋、小麦水溶物及适用残余物 | 质量 | kg；湿基质量分数 | 保留同一物料流及批次实测的现状净重 W 及配对的湿基水分质量分数 w。干物质量 S = W × (1 − w)。小麦水溶物和废水可用实测总干固体质量分数直接求得 S。用实测干物质开展衡算和有依据的分配，服务分母仍采用实测放行状态下的粉末净重。 |
| `meter_units` | 水、废水、电力和热能计量 | 体积、质量或能量 | m3；kg；kWh；MJ | 保留原始量值及单位。质量衡算需要时，使用有记录的对应条件下密度换算水表体积读数。需要换算电力时使用 1 kWh = 3.6 MJ。蒸汽按质量计量时，记录供应和凝结水返回条件，采用所声明交接点有据可查的焓值计算净供热。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在代加工厂进料口验收、加水混合前的客户所有的已磨制小麦粉 |
| starting_condition_role | 实测的实物交接输入。小麦种植、制粉和厂外运输保留在客户原料链中。 |
| product_classification_scope | 代加工方按合同收费提供委托制造服务，并交付所有权仍归客户的有用途组分。淀粉粉末及其他有用途组分属于实物交接。 |
| recursive_input_rule | 相同边界内的淀粉浆、回收淀粉、循环水及有记录的返工保留为内部流。客户下游模型仅链接一次该转化服务。 |
| upstream_dataset_requirement | 外供水、电网电力、实际供热及耗材，以及服务承担的处理各核算一次。在交接界面核对由谁链接客户原料供应和第三方废物处理。 |
| disclosure | 声明所有权和收费范围、实际产线及期间、入厂和放行点、放行状态下的质量和干物质量、各组分和废物去向、公用工程归属因子、处理责任及重大数据缺口。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_ownership` | 适用性与实物交接 | 要求客户拥有小麦粉及有用途产出，且加工费单列。若服务建模格式要求将客户实物交接单列于链接的清单之外，仍须保留质量交接台账。服务模型中不得链接客户小麦粉生产或重复核算相同的转化工序。 | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |
| `boundary_stages` | 实物转化 | 纳入可归属的暂存和输送、湿法混合与分离、淀粉洗涤和精制、脱水、粉末干燥、过滤、清洗、散装装运及适用的厂内废水处理。计入可归属的启机、停机清空、拒收和返工。结清须有规定等级粉末的正值签字放行量，并记录各移出物料流的实物交接或处理去向。 | `jrc-fdm-bref-2019`; `vito-starch-pcr-2015` |
| `boundary_residuals` | 组分去向和排放 | 分别确定实物交接点及处理点。区分有实际利用证明的湿面筋及小麦水溶物、分开收集后送处理的组分，以及已进入混合废水的有机物。发生厂内处理时，核算处理的投入、排放和污泥。外送废水在接收处理方衔接，仅在实际排入环境处记录基本流。 | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `intake_fractionation` | 小麦粉验收入厂与湿法分离 | required | 每个适用批次 | 实物交接、混合、分离、精制和洗涤 | 小麦粉质量及各组分实测交接量，单位 kg |
| `drying_release` | 淀粉脱水、干燥及散装放行 | required | 每个适用批次 | 脱水、干燥、暂存、过滤和验收后散装放行 | 1 kg 参考流 |
| `site_utilities_residues` | 公用工程供应、清洗和残余物管理 | required | 各适用批次实际发生的工序及排放 | 计量归属、水量平衡及处理接口 | 每 1 kg 参考流的交换量 |

为粗淀粉浆、精制淀粉浆、洗涤水、脱水后淀粉滤饼、交接前湿面筋、分流前小麦水溶物、返工和库存变化建立分工序台账。分阶段建模时配对流出和流入工序，在合并后的清单中抵销内部转移。若下列示例之外的实际物料、化学品、处理残余物或排放跨越边界，按实际身份逐项增加交换并披露依据。声明分析指标定义，避免基本流计量范围重叠。

### 过程：小麦粉验收入厂与湿法分离 (`intake_fractionation`)

#### 输入

##### 产品流

###### 已磨制小麦粉（`wheat_flour_in`）

在加水前测量实际入厂的验收小麦粉净重及湿基水分。

- 选定流：已磨制小麦粉
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

#### 输出

##### 产品流

###### 退回的未加工小麦粉（`returned_wheat_flour`）

记录已接收入厂但其后未经加工退回的物料。核对其湿质量和水分，不计入淀粉放行量。

- 选定流：退回的未加工小麦粉
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-manufacturing-services-2025`

###### 湿小麦面筋（`wet_gluten_transfer`）

如有实际利用证明，在交接时单独记录湿质量和干物质量，并记录客户认可的接收方和规格。

- 选定流：湿小麦面筋
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

###### 小麦水溶物液（`wheat_solubles_transfer`）

仅在有据可查地单独称量并交付利用时报告该水相组分。保留有代表性的总干固体测定结果，不计已进入废水的有机物。

- 选定流：小麦水溶物液
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

##### 废物流

###### 废弃湿小麦面筋（`wet_gluten_waste`）

仅报告单独收集并交付处理的废弃湿面筋。与有用途面筋分别核对湿质量、干物质量及处理接收凭证。

- 选定流：废弃湿小麦面筋
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

###### 废弃小麦水溶物液（`wheat_solubles_waste`）

对于单独转移的液体废物，记录净重及干固体质量分数。进入排水系统的小麦水溶物纳入混合废水台账。

- 选定流：废弃小麦水溶物液
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

###### 送处理的进料小麦粉捕集粉尘（`captured_flour_dust_to_treatment`）

记录本路线进料段捕集且实际送废物处理的已识别小麦粉粉尘。复用、退回及暂存材料按实际去向分别记录。

- 选定流：送处理的捕集小麦粉粉尘
- 流属性/单位：质量 / kg
- 数量规则：归属净质量除以同批正的验收放行粉末净质量 A。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`record_flour_intake_dust`
- 来源：`jrc-fdm-bref-2019`；`hb-wheat-flour-silo-filtration`

##### 基本流

###### 小麦粉进料排入室外空气的可过滤颗粒物（`flour_intake_dust_to_air`）

纳入预磨小麦粉卸料、料仓排气或送入湿法分离时经证实排至室外的释放。匹配捕集之后的实际排口或证实的无组织源，记录测定粒级。

- 选定流：排入室外空气的可过滤颗粒物
- 流属性/单位：质量 / kg
- 数量规则：归属净质量除以同批正的验收放行粉末净质量 A。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`record_flour_intake_dust`
- 来源：`jrc-fdm-bref-2019`；`hb-wheat-flour-silo-filtration`

### 过程：淀粉脱水、干燥及散装放行 (`drying_release`)

#### 输出

##### 产品流

###### 散装小麦原淀粉粉末湿法分离代加工服务（`toll_starch_service_out`）

仅凭代加工合同中唯一的散装验收放行记录确认已完成服务。

- 选定流：散装小麦原淀粉粉末湿法分离代加工服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：通用（`generic`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-manufacturing-services-2025`

###### 散装小麦原淀粉粉末（`native_powder_custody_out`）

记录客户所有合格粉末按净重交接。该实物交接行记录粉末质量，参考流行表示加工服务。

- 选定流：散装小麦原淀粉粉末
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`vito-starch-pcr-2015`

##### 废物流

###### 废弃小麦淀粉粉末（`starch_powder_waste`）

称量单独处置的拒收粉末；混入同一废物流的捕集淀粉粉尘计入此行。分别追踪内部返工、单独处置的捕集物及排入大气的颗粒物。

- 选定流：废弃小麦淀粉粉末
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

##### 基本流

###### 排入空气的水蒸气（`dryer_water_vapour`）

仅在模型明确表示该排放时，核算干燥中散入空气的水分。将估计或实测的干燥损失纳入水量平衡，区分返回的蒸汽冷凝水、再冷凝水及尾气中的水分。

- 选定流：排入空气的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

###### 排入空气的可过滤颗粒物（`dryer_particulate_to_air`）

按源测试或其他有依据的数据核算干燥或散装装运排口的可归属排放，并记录粒径定义和环境介质。捕集粉尘保留在实物残余物或返工台账。依据 flour_intake_dust_fate 核对共用排口覆盖。

- 选定流：排入空气的可过滤颗粒物
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

### 过程：公用工程供应、清洗和残余物管理 (`site_utilities_residues`)

#### 输入

##### 产品流

###### 外供饮用水（`supplied_potable_water`）

本行表示外供饮用水。在水台账内分别记录混合、淀粉洗涤、实际发生的面筋洗涤、清洗和其他用水。若使用其他水源，按已核实身份分别记录。

- 选定流：外供饮用水
- 流属性/单位：体积 / m3
- 数量规则：每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

###### 电网电力（`grid_electricity`）

将同一生产周期有实测依据的电网电量归属至相关湿法产线、干燥、物料搬运及处理设备。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

###### 外购蒸汽（`purchased_steam`）

仅在外购蒸汽供给已声明边界时记录，并依据已记录的返回界面作调整。厂内蒸汽保留为内部转移，按 onsite_gas_supply_balance 核对实际燃气供应与单独计量的外购蒸汽。

- 选定流：外购蒸汽
- 流属性/单位：能量 / MJ
- 数量规则：每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

###### 实际厂内产热用管输天然气（`onsite_natural_gas`）

纳入合格厂内产热实际耗用的管输天然气和有凭据的可归属未燃损失。识别实际设备、燃气组成和热值基准。其他燃料按证据另列。

- 选定流：管输天然气
- 流属性/单位：能量 / MJ
- 数量规则：归属供气能量 MJ 除以同批正的验收放行粉末净质量 A。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`record_onsite_gas`
- 来源：`epa-ap42-natural-gas-combustion`

#### 输出

##### 废物流

###### 外送处理的淀粉工艺废水（`starch_plant_wastewater`）

记录约定交接点计量的外送废水，保留有代表性的有机负荷和固体含量序列。按约定责任仅衔接一次处理。直排时按实际处理后排口污染物逐项记录基本流。

- 选定流：外送处理的淀粉工艺废水
- 流属性/单位：体积 / m3
- 数量规则：每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

###### 淀粉废水处理污泥（`wastewater_sludge`）

厂内处理产生污泥且外运时，记录实称湿污泥、固体含量及处理接收方。将相关工序保留在已声明的责任边界内。

- 选定流：淀粉废水处理污泥
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

##### 基本流

###### 厂内燃气燃烧排入空气的化石二氧化碳（`onsite_gas_fossil_co2`）

依据实际燃烧排放及经核实的化石碳来源。经证实的非化石碳比例单独核算。

- 选定流：排入空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属净质量除以同批正的验收放行粉末净质量 A。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`record_onsite_gas`
- 来源：`epa-ap42-natural-gas-combustion`

###### 厂内燃气燃烧排入空气的甲烷（`onsite_gas_methane`）

采用有代表性的燃烧尾气实测值或适用因子。另行追踪有凭据的未燃损失及其去向。

- 选定流：排入空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：归属净质量除以同批正的验收放行粉末净质量 A。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`record_onsite_gas`
- 来源：`epa-ap42-natural-gas-combustion`

###### 厂内燃气燃烧排入空气的一氧化二氮（`onsite_gas_nitrous_oxide`）

依据实燃排放中的一氧化二氮实测值，或与设备、负荷和控制匹配的因子。一氧化二氮与氮氧化物分开。

- 选定流：排入空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：归属净质量除以同批正的验收放行粉末净质量 A。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`record_onsite_gas`
- 来源：`epa-ap42-natural-gas-combustion`

## 7. 分配与联产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_service_scope` | 工单与客户交接 | 将一份合并工单内的全部活动归属于该项合同服务。湿面筋和小麦水溶物交接保留在实物交接台账。不得按货物销售价格拆分该收费服务，或为退回这些组分计入替代抵扣。若某分支另有合同，分配独立份额前，应依据合同确定其范围、活动及经验证的交接。 | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |
| `allocate_subdivide` | 专用设备及多客户共用计量 | 优先使用分表、批次记录或独立运行时段直接归属淀粉干燥等分支专属负荷。其余共用公用工程或处理负荷按相应负荷有证据的因子分配，例如计量蒸汽质量、实测功率与运行时长或配对的废水污染物负荷。核对同一时段全部使用方的总量，披露未归属余额。 | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |
| `allocate_common_fractionation` | 有用途组分分开建模时的共同活动 | 若客户需要分别建立各产品清单，或合同证实存在分别签约的联产服务，优先细分过程。对不可进一步细分的负荷，使用分流点有证据的物理关系。若按有用途组分的实测干物质比例分配，应论证该比例作为该负荷的物理代理的合理性，并检验敏感性。废物和加入的水不参与比例计算。记录实际用途、实测组分、基准、分流点、份额闭合及不确定性。归属依据不足时提交复核。合并产品模型应仅使用一次整项服务并在之后实施有记录的分配，或仅使用一次已分配的服务份额。 | `vito-starch-pcr-2015`; `eu-pef-method-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

下表用于保存场址证据。只有经过验证的实际流身份具备相应计量单位支持后，方可在交换层级设置正式的采集关联。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `record_intake` | `intake_fractionation` | 客户小麦粉及退料 | 称重、交接和实验室记录 | 工单；批次；毛重；皮重；准予投入生产；小麦粉等级；湿基水分；退料 | 以经校准设备称量，在入厂及退料时取样，适用时均应在加水前进行 | kg；湿基质量分数 | 每批次或每次退料 | 配对入料及期初期末截点 | 入料称重点及面粉仓 | 每 1 kg 参考流 | 实物交接链、等级检验、称重和水分记录 |
| `record_fractions` | `intake_fractionation` | 淀粉浆、面筋及小麦水溶物 | 工序计量、称量或罐台账及接收方记录 | 批次；分流点；净重或体积及密度；干固体含量或水分结果；有用途或废弃状态；接收方及日期 | 在分流和交接时测定净转移量，取样应反映混合和沉降造成的变异，核对中间库存和接收凭证 | kg；m3；湿基质量分数 | 每一分流批次或交接 | 完整的配对生产周期 | 分流产线、缓冲罐及交接点 | 每 1 kg 参考流 | 代表性样品、经校准的量值及实际利用或处理证据 |
| `record_release` | `drying_release` | 合格粉末及加工服务 | 合同、放行凭证、检验报告、皮重记录 | 保留的所有权；加工费和范围；关联工单及批次；声明等级与限值；取样及检验结果；散装净重；水分；验收方；地点和日期；待验、拒收及返工标记 | 使用经校准的称重和有代表性的放行水分测定，确定净重及水分。将签字验收及实物交接与同一批次匹配。仅计入部分放行批次中已验收的质量，其余按记录状态保留。 | kg；湿基质量分数 | 每次唯一交接 | 从配对生产周期至放行 | 放行称重位置和粉末暂存仓 | 每 1 kg 参考流 | 检验结果、校准、签字验收及未结批次核对 |
| `record_water` | `site_utilities_residues` | 供水与洗涤水路 | 校准流量计及批次用水台账 | 仪表 ID；时段起止；进水来源；混合；淀粉和面筋洗涤；清洗；回用；其他用途；废水；凝结水返回；库存变化 | 在同一截点核对支路及外部表读数。按湿法工序的用途核对新水和循环水，并核算进出物料所含水分。 | m3 或 kg | 按批次或时段，与放行期间匹配 | 同批次或核对后的生产周期截点 | 湿法产线、就地清洗、热力循环和排口 | 每 1 kg 参考流 | 仪表准确性、加水及回用日志、平衡差及不确定性 |
| `record_utilities` | `site_utilities_residues` | 电力、热力及实际清洗投入 | 仪表、设备运行、燃料或供应及耗用记录 | 仪表层级；场址及适用产线份额；电量；供热来源及凭证；有蒸汽时的供应和返回条件；实际燃料及化学品身份与用量；生产、空转、清洗和返工时段 | 优先采用设备及支路仪表差值。否则采用实测负荷和配对运行时长，或其他有依据的物理因子，并与总供给核对。 | kWh；MJ；kg 或供应方单位 | 按批次或核算时段 | 相同批次及其可归属的停机和返工 | 湿法装置、干燥器、清洗及实际处理 | 每 1 kg 参考流 | 基准核对、负荷证据和共用分配记录 |
| `record_residues` | `site_utilities_residues` | 各残余物去向及废水 | 称量、废物转移、流量计和混合样 | 废物流；净重或体积；固体含量；采样期间；适用污染物浓度；处置和处理；最终排口或接收方；责任方 | 称量各独立废物，将废水量与排口记录核对，并配对有代表性的样品和流量。区分内部排水、混合废水、厂外转移和任何直排环境的排口。 | kg；m3；kg/m3 或样品原始单位 | 每次外运或有代表性的废水配对时段 | 同批次或周期内的生产、清洗与处理 | 容器、排水、处理及有记录的外部界面 | 每 1 kg 参考流 | 转移凭证、采样质量、仪表检查和处理依据 |
| `record_air` | `drying_release` | 大气尾气和粉末捕集 | 排放源测试、运行日志及过滤记录 | 排放源及环境介质；采样方法和粒径基准；浓度；尾气流量及时长或适用因子及活动量；固体捕集量；湿度或干燥失重 | 匹配测试和运行条件。使用经校准的观测或针对实际排放源有依据的计算，单独核对捕集量和实际排放量。 | kg；过程计量单位 | 代表性工况及工艺改变后 | 同一产线及可比运行期间 | 干燥器、粉末处理及实际排放点 | 每 1 kg 参考流 | 排放源测试、尾气记录、捕集物衡算及方法不确定性 |
| record_flour_intake_dust | intake_fractionation | 进料粉尘捕集与对外排放 | 进料、排口监测及残余物记录 | 粉料和批号、出料点、捕集控制、外排与工况、粒级及实测质量或配对浓度和流量、捕集量和去向 | 匹配进料实际对外源、时段和粒级。称量捕集物并核实去向。 | 排放及废物 kg，原始浓度及流量 | 代表性运行及每次移交 | 匹配放行批组 | 实际进料设备、捕集和对外源 | 每 1 kg 参考流 | 排口和捕集称量、粒级及去向证据 |
| record_onsite_gas | site_utilities_residues | 实际燃气供应、实燃及排放 | 供气、燃烧器计量及运行日志、排放实测或因子资料 | 实际燃气等级、组成和碳来源，设备、排口及批组，计量参比温压或热值、点火和负荷、控制设施、未燃去向及排放覆盖 | 核对供应和实燃，核查吹扫、旁路或退回，匹配排口实测或适用因子。 | MJ 或有基准的标准 m³，排放 kg | 每个运行和监测时段 | 同一放行批组及结转 | 实际产热设备和排口 | 每 1 kg 参考流 | 燃料与表计记录、工况、排放覆盖和因子匹配 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `eligible_release` | `toll_starch_service_out` | A 为各次唯一已完成放行的验收粉末按放行状态净重之和，且 A 必须为正。排除皮重、拒收、待验库存、内部转移和重复发运记录。通过可追溯的生产和库存记录将可归属的投入和工艺负荷归入放行批次组。未结作业及其负荷结转至相应报告期间。单独核算完全失败或取消的作业，并按有记录的场址分配纳入其可归属的共同运行负荷。 | `record_release`; `record_intake`; `record_fractions` | 已验收放行状态下的粉末质量 A，单位 kg，以及已结批次组 | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |
| `release_normalisation` | 所有清单行 | 将该批次组各交换的可归属总量除以以 kg 计的 A，报告每 1 kg 参考流的交换量。多个批次使用可归属量总和与合格放行量总和的比值。将实物发运量与服务参考流分列，两者使用同一份放行记录。 | 已验收放行质量 A；批次组可归属交换总量 | 每 1 kg 参考流的交换量 | `eu-pef-method-2021` |
| `mass_water_solids_closure` | 所有配对投入、转移和库存 | 核对入料加期初库存与外部转移、实测或有依据支持的工艺损失及期末库存。分别检查总质量、干物质及水分。区分外部加水和内部循环水、尾气水分、产品与废物中水分、废水和实际返回的凝结水。以相同湿基计量口径记录小麦粉、淀粉粉末、面筋、水溶物、废物和有依据的损失中的干物质。不得以推算的蒸发量冲抵干物质差额。依据计量和采样不确定性确定场址容差，报告带正负号的平衡差并调查超限。 | `record_intake`; `record_fractions`; `record_release`; `record_water`; `record_residues`; `record_air` | 批次组的湿质量、干物质及水量闭合结果，以及以消耗小麦粉干物质为基准的粉末干物质收率 | `jrc-fdm-bref-2019`; `vito-starch-pcr-2015` |
| `actual_driven_shares` | 共用负荷及分阶段核算截点 | 对每项共用负荷，以适用分支或工单的因子量除以同期全部使用方的因子总量。计算所得份额仅用于未能细分的余额。估算期间配对的废水负荷时，将实测废水体积与按流量配对的代表性污染物浓度用可相容单位相乘后汇总。单独报告采用的时长或干固体份额代理及归属结果的敏感性。 | `record_fractions`; `record_water`; `record_utilities`; `record_residues` | 已归属及剩余的能耗、用水及处理量和计算依据 | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |
| flour_intake_dust_fate | flour_intake_dust_to_air; captured_flour_dust_to_treatment | 对证实的对外源采用实测质量或将同参比状态的代表性浓度与流量、时长相乘并换算为 kg。按净质量区分捕集物的复用、退还、留存及外送。对共有排口同一粒级仅核算一次，核对干燥和散装装运覆盖，披露未解决量。以正的 A 归一化。 | record_flour_intake_dust; record_air; eligible_release | 可归属的实际对外释放和捕集废物 kg | jrc-fdm-bref-2019; hb-wheat-flour-silo-filtration |
| onsite_gas_supply_balance | onsite_natural_gas | 按燃料和设备核对期初库存、供应、实燃、其他用途、归属未燃损失、退回及期末库存。确认点火且核对计量下游吹扫、旁路及退回后，才把燃烧器读数作为实燃量。供应计入归属实燃及有凭据的归属未燃损失，另追踪其去向。厂内蒸汽为内部转移，外购蒸汽以外部交付界面计量。 | record_onsite_gas; record_utilities; eligible_release | 归属供应 MJ 和各设备及期间实燃量 | epa-ap42-natural-gas-combustion; jrc-fdm-bref-2019 |
| onsite_gas_release_load | 厂内实燃排放 | 优先采用各物种、排口与时段的代表性净实测质量，或将浓度与流量按相容温压、干湿及适用氧基积分。未覆盖的部分仅用实燃量乘匹配实际设备、燃料、负荷和控制的因子，以标准体积或相符高低位热值换算。仅当验证适用时才将锅炉因子用于干燥器。已测综合排口覆盖仅计一次，单列现场燃烧时选用仅供气的背景。另列有依据的实质物种和不确定性，按正的 A 归一化。 | record_onsite_gas; onsite_gas_supply_balance; eligible_release | 归属于各物种、设备和工况的释放 kg | epa-ap42-natural-gas-combustion; jrc-fdm-bref-2019 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_custody_release` | 适用性及代表性 | 将签署的所有权和收费条款与小麦粉验收入厂、生产时段、散装粉末检验及唯一放行配对。保留待验、拒收、返工和取消作业状态。 | 合同、放行批准、工厂和库存台账 |
| `quality_balance_meters` | 质量、水量、能源和放行归属 | 披露期间、采样方法、仪表校准、实测占比、不确定性及不能核清的截点或共用余额。区分实测值和推算值。 | 校准与测试记录、签字核对表和分配因子审计 |
| `quality_fates` | 湿面筋、小麦水溶物及各残余物 | 使用实际接收方及用途或处理证明。记录负责链接每项处理的方及实际排放点。明确标记尚未核实的事实和缺失排放数据。 | 客户交接记录、独立接收方或处理方记录、监测记录 |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_eligibility` | 适用性和放行 | 核对已磨制小麦粉、湿法分离及干燥流程、客户保留所有权及单列费用的加工服务。要求经校准测得的正值放行净重、实测水分、等级验收及唯一工单链接。浆料验收或货物发票不能作为本参考流依据。 | `unsd-cpc3-manufacturing-services-2025`; `jrc-fdm-bref-2019`; `vito-starch-pcr-2015` |
| `validate_mass_cohort` | 数量及去向 | 验证批次组与清单配对并统一采用放行状态分母。核对水分或固体分数有对应物料流的测定依据，核对实物湿质量、水分和干物质平衡，调查超容差、组分漏报及返工重复。要求湿面筋、小麦水溶物和各外运残余物分别有去向证明。 | `jrc-fdm-bref-2019`; `vito-starch-pcr-2015`; `eu-pef-method-2021` |
| `validate_shared_links` | 公用工程、处理和排放 | 验证因子份额与同一计量总量闭合，且分摊前先归属专用干燥负荷。核对链接登记，确保小麦粉供应、转化、蒸汽、废物及接收方处理不重复。区分废水交接与实际环境排放。待复核的缺测值和未核实身份应明确列出。缺失记录不能证明为零。 | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 对配对的代加工服务，证据审查通过后可用作 `secondary_dataset` 或 `background_dataset` |
| downstream_use | 以实测放行合格粉末净重 kg 将转化纳入客户清单，其小麦粉供应和已划分责任的处理仅各核算一次 |
| allowed_use | 客户所有的可比湿法分离及粉末后处理服务，等级、边界、实测放行水分、公用工程及处理范围相匹配 |
| excluded_use | 自营或从摇篮到厂门的淀粉产品、面粉磨制、淀粉浆料服务、改性淀粉、其他原料路线、葡萄糖及其他淀粉转化产品 |
| required_metadata | 参考限定信息、产线、批次、期间、验收等级、水分和皮重基准、计量及分配范围、组分去向和前景或上游链接责任 |
| required_quality_disclosure | 干湿质量基准、采样与仪表覆盖范围、平衡差、公用工程分配及敏感性、不确定性、流身份缺口和无依据数量 |
| update_trigger | 所有权或范围、原料或等级、干燥或洗涤路线、放行或计量基准、共同组分去向、处理或分配因子改变 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-manufacturing-services-2025 | official_guidance | [联合国统计司《中央产品分类》3.0 版解释说明，2025 年 6 月 30 日，PDF 第 473–474 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 部类所有权和加工费用条件、88162 子类和相邻的 88161 谷物制粉 |
| jrc-fdm-bref-2019 | official_guidance | [欧盟委员会联合研究中心《食品、饮料和乳品行业最佳可行技术参考文件》，JRC118627，2019 年，第 14.2.2 节及图 14.6、第 14.3 节](https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2020-01/JRC118627_FDM_Bref_2019_published.pdf) | 小麦粉分离、淀粉精制、独立面筋和水溶物路线，以及公用工程与排放依据要求 |
| hb-wheat-flour-silo-filtration | literature | [HB-Technik，小麦粉筒仓及空气分离过滤选项](https://www.hb-technik.at/en/products/silo-systems/indoor-silo-angular-fluidized-bed) | 说明潜在设备配置，实际安装、排放和去向须经现场核实。 |
| epa-ap42-natural-gas-combustion | official_guidance | [美国环保署 AP-42，天然气燃烧第 1.4 节](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf)，第 1.4.3 节及表 1.4-1、1.4-2 | 实际燃气燃烧物种和匹配设备、燃料、工况及控制的因子依据。 |
| vito-starch-pcr-2015 | literature | [Boonen 与 Vercalsteren 为 Starch Europe 编写的《淀粉行业产品类别规则》，2015 年，附录 A 第 20 页和第 24 页及附录 B 第 4.5.3 节](https://starch.eu/wp-content/uploads/2015/05/PCR-for-starch-industry-products-report-2015.pdf) | 区分湿法分离和原淀粉粉末后处理与改性及转化，为本服务分配提供干物质和过程细分依据 |
| eu-pef-method-2021 | official_guidance | [欧盟委员会建议 (EU) 2021/2279，附录 I 第 3.2.1–3.2.2 节及第 4.5 节](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | 参考流和系统边界原则及多功能过程处理 |
