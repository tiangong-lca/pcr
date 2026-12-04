---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.textile-apparel-and-leather-production-machinery-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 电子提花机快接式滑轮总成来料制造服务

## 1. 范围与适用性

本规则适用于按单独加工费结算的工厂订单，订单对应同一图纸版本、专用于电子提花织机的全新带轴承快接式通丝滑轮总成。委托方实物交付成型树脂，并持续拥有该材料及制成的总成。订单涵盖总成零件的干式成型、总装、检验以及在工厂交付点向委托方或其授权收货方首次合格交回。完整总成应包含规定的带轴承轮体和支架，以及已装妥的通丝绳、挂钩和快接件。按实际订单、物料发放、加工费用及验收记录确认适用性。 [unsd-cpc3-machinery-2025; sunny-m5-pulley; sino-jacquard-parts; wenzhou-pulley-patent]

龙口阳光模塑发布的 M5 系列全新带轴承滑轮商品资料展示已装配总成，并列有来料加工选项。该商品资料也列有其他配置。Sino Textile 图册分别列出织机专用的装配总成与散装轮体。温州企业的专利公开文本说明完整滑轮体由轮体、支架、挂钩、接头等部分组成。联合国欧洲经济委员会将来料加工描述为由委托方保留所有权、按费加工并交回完成品。上述来源用于识别商业选项、产品和生产活动。每笔实际业务须具备可对应的所有权、加工费用和实物验收证据，方可纳入。 [sunny-m5-pulley; sino-jacquard-parts; wenzhou-pulley-patent; unece-global-production-2015]

CPC 3.0 对纺织机械制造服务设有子类，并适用第 88 部门的所有权和费用规则。ISIC Rev. 4 第 2826 类另将提花机等纺机辅助设备制造纳入相关行业。自行购料生产并销售的专用成品零件属于纺织机械零件货物。通用轮体或轴承、无法按用途识别的成型坯件、整套提花组件、修理、单独委托的清洗或涂装、上机安装及纺织品织造均不适用本规则。 [unsd-cpc3-machinery-2025; unsd-cpc3-textile-parts; unsd-isic4-textile-machinery]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.textile-apparel-and-leather-production-machinery-manufacturing-services |
| classification_refs | CPC 3.0 纺织、服装和皮革生产机械制造服务，范围更窄。分类决定见清单和规范映射。 |
| covered_products | 委托方保留原料和制成品所有权的有偿干式成型及总装服务。限定为同一申报配置的全新带轴承快接式电子提花机通丝滑轮总成，并完成首次合格交回。 |
| excluded_products | 加工方自有零件销售、单独供应的通用滑轮或轴承、无法识别最终用途的成型中间件、整套提花组件或整机、维修、安装、湿处理及纺织品生产。 |
| representative_product | 为所声明电子提花织机系列交付一件已完工的带轴承快接式通丝滑轮总成的服务。 |
| production_route | 工厂接收委托方物料、干式成型、总装、按订单验收并交回完整专用零件。 |
| market_state | 已完成且单独收费的服务。完整总成在有记录的交付点交回给原所有权人。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成一件带轴承快接式电子提花机通丝滑轮总成的受托干式制造，直至首次合格交回。 |
| How much | 一件首次验收合格的完整总成对应的服务。装有规定的轮体、支架、通丝绳、挂钩和快接件的完整总成计一件。 |
| How well | 核对声明的设备接口、零件版本、完整配置及订单规定的检验和功能验收。验收签认与实物交接记录一并保留。 [sunny-m5-pulley; sino-jacquard-parts; wenzhou-pulley-patent] |
| How long or cycle | 同一已结清订单批次，从工厂接收委托方所拥有的实物投入至首次合格交回，含可归属的准备、试作、返工和残余物处置。 |
| reference_flow_link | pulley_service_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 首次验收合格的电子提花机快接式滑轮总成来料制造服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 工厂及生产单元; 订单及已结清批次起止日期; 图纸版本及电子提花织机接口; 带轴承快接式配置; 委托方实物投入及明确的树脂牌号; 单独费用及连续所有权; 收货与物料批号; 首验合格单件标识或互不重叠的子批及实点数量; 验收标准及交回证据; 不合格、待判及返工去向; 公用工程覆盖及残余物流向 |

机器读取标记 `item` 对应原生 Item(s) 中的一件。原生计数属性与单位组的确认独立于服务产品流。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | 参考产品 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 只对已完成首次合格实物交回的不同总成计数。核对清单中的验收数量与实物交回数量。单个轮体、接头、注塑模次、上级组件、包装件和检验事件均不计作总成。 |
| measured_material | 物料及残余物核算 | 质量 | kg | 使用扣皮后的净质量记录库存、退料、总成及残余物。需将件数换算为物料净质量时，使用同一规格实测并记录的单件质量。保留实测质量、称量状态和衡器不确定度。服务仍按件计量。 |
| cohort_basis | 所有清单行 | 各行声明的流属性 | 各行声明的单位 | N 为声明批次中首次验收合格的完整总成去重件数，且须大于零。各项可归属实物交换量仅除以 N 一次，保留分子单位。电表原始证据以 kWh 单独记录，仅在报告 MJ 时乘以 3.6 换算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在工厂开始成型和总装前，按有偿订单实物接收可追溯且由委托方持有所有权的成型树脂及已明确的装配投入。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | 范围窄于纺织机械制造服务，仅包括专用带轴承快接式提花机滑轮总成的干式完整制造和验收交回。 |
| recursive_input_rule | 场内在制品、获准返工和同一订单内再利用的聚合物留在前景边界内。外购轴承、通丝绳及其他独立识别的投入保留各自上游身份。 |
| upstream_dataset_requirement | 在关联的委托方产品模型中，计入已核实的实物投入如树脂、轴承、通丝绳等的生产负荷及进厂运输和适用的外部废物处理，各计一次。按实测流关联公用工程和耗材供应。避免在服务与委托方产品清单间重复关联同一供应。 |
| disclosure | 声明权属与收费证据、实物起点和交回点、纳入的生产单元与公用工程、期初期末存量、验收与处置、物料去向、未知数量及分配基准。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_title | 服务订单及交回实物 | 核实与制造直接关联的独立加工费和委托方实物发出的成型树脂，确认该树脂和制成总成在交回前后持续由委托方所有。委托方拥有的零件作为单独的实物交接交换。目录报价或图纸单独使用均不能证明实际订单。 | unsd-cpc3-machinery-2025; unece-global-production-2015; sunny-m5-pulley |
| boundary_cell | 适用的场内作业 | 纳入从接收、准备、成型、干式修边、装配、订单相关厂内搬运、检验、包装至交接前暂存的作业，以及实际关联的公用工程、辅料、收集残余物和直接排放。使用干燥、非接触冷却、抽排及共用辅助系统时核实覆盖情况。 | sunny-m5-pulley; wenzhou-pulley-patent; nist-mould-energy-2010 |
| boundary_gate | 检验及首次交回 | 每件计入的总成在首次记录为合格并实物交回时完成核算。纳入截至该时点可归属的生产和返工负荷，以及在同一已结清批次内处理的不合格品负荷。待判在制品及其负荷保留至最终处置，或凭可核实记录作工序细分。排除后续运输、安装、使用及修理。 | sunny-m5-pulley; jrc-ilcd-2010 |
| boundary_outlet | 保留存量、废物及排放 | 可继续使用的退料记为实物交接，弃置物料记为废物流，直接排放按物质及环境受纳介质记录。区分实际外送去向和非接触公用工程排水。产品采用干式路线不能单独证明零排水或零排放。 | jrc-ilcd-2010 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| jacquard_pulley_cell | 工厂制造与合格交回 | required | 同一指定车间生产单元的专用订单，实物交接、成型、总装、检验和合格交回记录可关联。 | foreground | pulley_service_out |

### 过程：工厂制造与合格交回（`jacquard_pulley_cell`）

#### 输入

##### 产品流

###### 委托方所有的成型级热塑性树脂颗粒（`owner_resin_in`）

使用原生流前，按实际发料批次及供应商凭证核实适用成型件的聚合物名称、实际牌号和供应形态。滑轮品牌或未指明类型的塑料描述不能证明聚合物身份。按批次核对委托方自有材料的收货及使用量。其他不同牌号如实际使用，须单独记录并核查路线可比性。

- 选定流：委托方所有的成型级热塑性树脂颗粒
- 流属性/单位：质量 / kg
- 数量规则：本批可归属实测或推导数量 / N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：sunny-m5-pulley; unece-global-production-2015

###### 声明轮体所用轴承（`pulley_bearing_in`）

从发料和装配记录识别实际独立轴承的规格与件数。轴承随外购一体件到货时，记录实际外购件，不再重复记录该轴承投入。

- 选定流：声明轮体所用轴承
- 流属性/单位：件数 / item
- 数量规则：本批可归属实测或推导数量 / N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：sunny-m5-pulley; wenzhou-pulley-patent

###### 电子提花机用通丝绳料（`harness_cord_in`）

按实际规格与扣皮净质量记录单独收货的通丝绳。已包含在收货预装组件中的绳料随该组件记录。物料台账区分退回和弃置的通丝绳。

- 选定流：电子提花机用通丝绳料
- 流属性/单位：质量 / kg
- 数量规则：本批可归属实测或推导数量 / N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：sino-jacquard-parts; wenzhou-pulley-patent

###### 单独收货的提花机通丝绳挂钩（`harness_hook_in`）

用于本订单实际单独收货并发放装配的成品通丝绳挂钩。核实制品规格、材质、供应批次和所有权人。本单元内成形的挂钩以实际树脂等投入及内部台账核算。

- 选定流：提花机通丝绳挂钩
- 流属性/单位：件数 / item
- 数量规则：将已结批组的实际归属外部收货件数除以 N，单列未用退料。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_harness_fittings`
- 来源：`wenzhou-pulley-patent`；`sunny-m5-pulley`

###### 单独收货的提花机通丝绳快接件（`harness_quick_connector_in`）

用于实际单独收货并发放给本订单的成品快接件。核对其接口、经核实的制品材质及供应批次。生产单元内成型的快接件为内部中间件。

- 选定流：提花机通丝绳快接件
- 流属性/单位：件数 / item
- 数量规则：将已结批组的实际归属外部收货件数除以 N，单列未用退料。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_harness_fittings`
- 来源：`wenzhou-pulley-patent`；`sunny-m5-pulley`

###### 外部收货的已装配提花机通丝绳组件（`prefitted_harness_subassembly_in`）

适用于收货时挂钩或快接件已装好的实际组件，且订单仍符合成型与装配范围。记录确切的供应配置和材料。外部组件只计一次。其他散件仅在独立收货和发放时另计。

- 选定流：已装配提花机通丝绳组件
- 流属性/单位：件数 / item
- 数量规则：可归属的预装组件实际收货件数除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_harness_fittings`
- 来源：`wenzhou-pulley-patent`；`jrc-ilcd-2010`

###### 外购电网电力（`grid_electricity_in`）

采用计量后可归属的用电量及有证据的共用负荷，必要时包含生产单元仪表上游的共用量。其他实际供电来源单列，核对仪表覆盖重叠。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：本批可归属实测或推导数量 / N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：nist-mould-energy-2010

###### 非接触冷却补充用自来水（`cooling_makeup_in`）

生产单元采用自来水供给的非接触冷却系统时，记录计量的外部补水量。内部循环量和其他实际供水分别记录。

- 选定流：非接触冷却补充用自来水
- 流属性/单位：体积 / m3
- 数量规则：本批可归属实测或推导数量 / N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ilcd-2010

###### 瓦楞纸交付箱（`corrugated_box_in`）

首次交回使用瓦楞纸箱时，计入实际可归属的箱体质量。纸箱不纳入零件净质量。

- 选定流：瓦楞纸交付箱
- 流属性/单位：质量 / kg
- 数量规则：本批可归属实测或推导数量 / N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ilcd-2010

#### 输出

##### 产品流

###### 首次验收合格的电子提花机快接式滑轮总成来料制造服务（`pulley_service_out`）

固定参考流对应一件具有关联交接签收记录的首次验收合格完整总成的有偿制造服务。

- 选定流：首次验收合格的电子提花机快接式滑轮总成来料制造服务
- 流属性/单位：件数 / item
- 数量规则：1 item
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：sunny-m5-pulley; unece-global-production-2015

###### 合格交回的委托方所有电子提花机快接式滑轮总成（`pulley_custody_out`）

将合格实物交回件数与 N 对账，保留单独的实物交接记录和实测净质量。

- 选定流：合格交回的委托方所有电子提花机快接式滑轮总成
- 流属性/单位：件数 / item
- 数量规则：本批可归属实测或推导数量 / N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：sunny-m5-pulley; sino-jacquard-parts

###### 退还委托方的未用成型级热塑性树脂颗粒（`unused_resin_out`）

将保持原物料状态且仍可用的委托方退料称量并关联批次。实际发生的零部件退料按具体规格分别记录。

- 选定流：退还委托方的未用成型级热塑性树脂颗粒
- 流属性/单位：质量 / kg
- 数量规则：本批可归属实测或推导数量 / N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：unece-global-production-2015; jrc-ilcd-2010

###### 以委托方财产退回的不合格电子提花机快接式滑轮总成（`reject_custody_out`）

只记录实际以非废物身份退回的委托方财产。这些件数不计入 N，并确认与报废件的实际去向不重叠。

- 选定流：以委托方财产退回的不合格电子提花机快接式滑轮总成
- 流属性/单位：件数 / item
- 数量规则：本批可归属实测或推导数量 / N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：unece-global-production-2015; jrc-ilcd-2010

###### 退还所有权人的未用通丝绳挂钩（`unused_hook_return_out`）

用于实际退还所有权人的可用独立散件。场内退库记入期末库存。退回组件或完整滑轮总成内的零件随整件记录。

- 选定流：退回的可用通丝绳挂钩
- 流属性/单位：件数 / item
- 数量规则：匹配的单独可用退料实际交回件数除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_harness_fittings`
- 来源：`wenzhou-pulley-patent`；`jrc-ilcd-2010`

###### 退还所有权人的未用通丝绳快接件（`unused_connector_return_out`）

用于实际退还所有权人的可用独立散件。场内退库记入期末库存。退回组件或完整滑轮总成内的零件随整件记录。

- 选定流：退回的可用通丝绳快接件
- 流属性/单位：件数 / item
- 数量规则：匹配的单独可用退料实际交回件数除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_harness_fittings`
- 来源：`wenzhou-pulley-patent`；`jrc-ilcd-2010`

##### 废物流

###### 弃置的热塑性树脂成型流道料（`runner_waste_out`）

按申报牌号和实际去向称量弃置流道料。内部回磨料保存在受控批次内。实际模具没有产生独立流道废料时，记录观测条件。

- 选定流：弃置的热塑性树脂成型流道料
- 流属性/单位：质量 / kg
- 数量规则：本批可归属实测或推导数量 / N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：nist-mould-energy-2010; jrc-ilcd-2010

###### 弃置的未装配电子提花机成型滑轮支架（`moulded_reject_waste_out`）

称量总装前作为废物弃置的不合格成型支架。实际发生的其他成型废件、清机料和总装后废件须区分。

- 选定流：弃置的未装配电子提花机成型滑轮支架
- 流属性/单位：质量 / kg
- 数量规则：本批可归属实测或推导数量 / N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：wenzhou-pulley-patent; jrc-ilcd-2010

###### 弃置的电子提花机快接式滑轮总成（`assembly_waste_out`）

记录弃置总成的净质量及实际去向。拆件按其独立实物身份记录，拆后单独称重的物料从本行质量中排除。

- 选定流：弃置的电子提花机快接式滑轮总成
- 流属性/单位：质量 / kg
- 数量规则：本批可归属实测或推导数量 / N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：wenzhou-pulley-patent; jrc-ilcd-2010

###### 单独弃置的通丝绳挂钩（`discarded_hook_waste_out`）

用于确已单独弃置的可识别部件，包括可独立核实的场内成型或装配废件。记录材质、状态及已核实的接收方。完整总成、混合流、单独移交流道料和留用物料按各自实际去向记录。

- 选定流：弃置的通丝绳挂钩
- 流属性/单位：质量 / kg
- 数量规则：实际单独转出处理且归属该批组的称量净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_harness_fittings`
- 来源：`wenzhou-pulley-patent`；`jrc-ilcd-2010`

###### 单独弃置的通丝绳快接件（`discarded_connector_waste_out`）

用于确已单独弃置的可识别部件，包括可独立核实的场内成型或装配废件。记录材质、状态及已核实的接收方。完整总成、混合流、单独移交流道料和留用物料按各自实际去向记录。

- 选定流：弃置的通丝绳快接件
- 流属性/单位：质量 / kg
- 数量规则：实际单独转出处理且归属该批组的称量净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_harness_fittings`
- 来源：`wenzhou-pulley-patent`；`jrc-ilcd-2010`

###### 送往废水处理的非接触冷却排水（`cooling_water_waste_out`）

只计入有证据送往废水处理的排水。直接排放如实际发生，按已核实的受纳介质和物质成分记录。

- 选定流：送往废水处理的非接触冷却排水
- 流属性/单位：体积 / m3
- 数量规则：本批可归属实测或推导数量 / N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ilcd-2010

##### 基本流

如有实际直接排放，按物质和受纳介质增列独立交换，采用本场址监测或经论证的估算。未核查的途径保留为未知。

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_direct | 直接投入、公用工程及生产作业 | 按订单归集有记录的直接交换及可归属的重复作业。先对可识别的其他生产和未结工单做细分，再分配共用量。与上级仪表和库存记录对账。 | nist-mould-energy-2010; jrc-ilcd-2010 |
| allocation_shared | 实测共用公用工程总量 | 多个订单共用的公用工程量，按有记录的因果负荷分配，或采用功率状态可比时的实测开机时间。将同一时段内全部被覆盖的订单及其他负荷纳入同一分母。披露未覆盖的重要负荷及其不确定度。 | nist-mould-energy-2010; jrc-ilcd-2010 |
| allocation_residual | 委托方财产、内部回磨料及外部处理 | 将退还存量、验收合格总成和以非废物身份退回的不合格件记入实物交接台账，不增加第二个收费产出。整合时抵消可核实的同批次内回磨料循环。依据实际证据记录外部再使用、回收和处理，另行说明任何需要独立论证的建模处理。 | unsd-cpc3-machinery-2025; jrc-ilcd-2010 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_and_gate | jacquard_pulley_cell | 适用性、验收及移交 | 生效订单、费用、检验与签收记录 | 订单和版本、所有权人及收货方、保留权属、界定专用性的接口、要求的总成部件、物料批号、单件或互斥子批标识、实点数量、验收、返工关联记录、交回及费用条目 | 把收费、实物发料和验收签认与交回签收关联。根据唯一记录核对完整总成的首次合格交回。 | item 及事件 | 每个订单、放行及交接事件 | 接收实物投入至首次合格交回并结清批次 | 指定工厂、生产单元及交接点 | 每一件符合条件且首次通过验收交回的完整总成只计一次。待判、报废和不合格退回分别记录。 | 生效订单、费用记录、验收签认、件数对账和交回签收 |
| cp_material | jacquard_pulley_cell | 树脂及零部件存量、验收成品留存及退料 | 物流、称量及清点记录 | 批次及零件规格、实际树脂牌号、期初与期末存量、投入归属和发料、未用退料、成品留存量、存量状态、毛重、皮重、回收量及单位 | 按实物种类清点或称量，关联现场记录、批次及校准后扣皮净重。换算质量时核对声明的版本及称量状态。 | 按物料使用 kg 或 item | 每次物料移动及批次盘点 | 从接收到退料及残余物结清 | 指定工厂库位和生产单元 | 按树脂牌号及零部件规格核对期初、外部收货、期末、合格品留存、非废物退料、废物及其他实测损失。抵消内部流转。 | 物料流转台账、供应物身份、衡器及皮重、实点数与关联交接 |
| cp_harness_fittings | jacquard_pulley_cell | 独立挂钩、独立快接件及收货的预装组件 | 零件、批次、保管及去向台账 | 工单和总成标识、物料清单位置、部件版本、材质及供应商、所有权人、收货配置、收货及发放件数、期初期末库存、装入、拆除、回用、不合格、单独弃置和皮重、实际交回或接收方 | 将原供货与生产单元记录关联至声明结构和同一批组。区分外部收货与单元内自产件。拆除件和退料对应实际去向，已包含在组件内的投入不重复计量。 | item 和 kg | 每次盘点、收货、装配拆除及外部处置 | 已结批组及其实际返工和留存 | 指定单元、库位及有记录的交回或处理点 | 每参考流 | 物料清单版本、材质及供应凭证、批次件数对账、库存验收记录及签收移交 |
| cp_utilities | jacquard_pulley_cell | 电力和实际公用工程 | 仪表时段、班次日志及分配台账 | 供给来源、读数及单位、时间戳、供给设备和仪表层级、校准、生产状态及共用驱动量 | 对齐直接读数和实际辅助用量与订单时序，纳入准备、返工和各仪表覆盖的用量。记录分配依据。 | kWh 及实际辅助消耗量单位 | 每个仪表时段及批次结清时 | 从准备至最后交接工序，按记录的覆盖范围 | 指定生产单元及能追溯的共用公用工程 | 对不重叠的可归属读数求和。共用量采用对齐时段和有因果关联的驱动量。 | 校准仪表、时间戳、仪表关系图、公用工程共用总量及完整驱动量记录 |
| cp_residual | jacquard_pulley_cell | 聚合物废件、报废总成、实际外送流和直接排放 | 残余物流转和接收记录或直接排放评估 | 流名称及批号、毛重及皮重、单位、物料状态、处置方、所有权人或接收人、处理或实测排放、物质与受纳介质、监测方法 | 分类测量实际物流。核对外送及接收处理，或以源项实测或有依据的估算确定直接排放。说明已评估途径及确认不存在、缺测的证据。 | kg、m3 或排放物质质量 | 每次流转或代表性监测时段 | 从可归属作业至有记录的批次处置 | 生产单元、处理设施及实际排口 | 同一分离量只赋予一个实际去向。分别记录可用退料、内部循环、外送废物及直接排放。 | 扣皮记录、接收凭证、排口证据和不确定度说明 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calculate_accepted_count | pulley_service_out 与 pulley_custody_out | N 为通过首次合格交回验证的完整总成唯一件数。无逐件编号时，对互不重叠的子批合格件数求和。排除待判、不合格、报废及重复件，后续复检不增加件数。 | cp_order_and_gate | 作为服务分母并与实物交回件数相同的大于零的 N，单位 item | sunny-m5-pulley; sino-jacquard-parts |
| calculate_material_balance | 树脂及逐项核算的各规格零部件 | 期初物料加外部收货，应等于期末物料、合格件留存量、非废物退料、报废量及其他有记录损失之和。按合成计量不确定度报告差额，并用清点或实测质量分别核对各零部件，在同一批次结算时点核对存量。 | cp_material; cp_order_and_gate; cp_residual | 已闭合的物料台账或已披露的数量缺口 | jrc-ilcd-2010; wenzhou-pulley-patent |
| calculate_harness_fittings | 单独供应挂钩、快接件、预装组件及相应去向 | 按批号和制品形态，以期初库存加外部收货和可识别内部产出，对账期末库存、装入量、可用退料、弃置及有凭证损失。装配、拆除及再发放在内部跟踪状态间抵消。每件实际外部收货只计一次，预装组件已包含的部件不重复作为投入。单独转出不可用部件以实际净废物质量核算，服务件数维持原基准。已清点或称重的批组总量按通用规则归一化。 | cp_harness_fittings; cp_order_and_gate; cp_residual | 独立收退料件数 item、废物净质量 kg、未闭合差额 | wenzhou-pulley-patent; sunny-m5-pulley; jrc-ilcd-2010 |
| calculate_shared_utility | 电力及实测共用公用工程 | 直接用量加上各不重叠共用量乘以订单实测驱动量与同覆盖时段内大于零的共用系统总驱动量之比。保留上级仪表对账和原始单位。 | cp_utilities | 按原实测单位表示的时段和批次可归属用量 | nist-mould-energy-2010; jrc-ilcd-2010 |
| calculate_per_service | 可归属的清单行 | 各适用批次数量只除以 N 一次，保留分子单位。合格交回、未用存量、不合格退回和废物各用独立行。纳入可归属的失败尝试、准备和返工。N 无法取得或重要物料平衡、公用工程归属未解决时，不出具完整结果。 | cp_order_and_gate; cp_material; cp_utilities; cp_residual; cp_harness_fittings | 每一参考服务对应的可归属交换量 | jrc-ilcd-2010 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_job | 适用性 | 确认专用零件版本、客供实物、保留所有权、应付加工费及实际首次合格交回。使用所分析订单的签署记录。 | 订单、树脂发料与收货、费用证据、实物配置、验收及交回凭证 |
| quality_balance | 件数及物料核算结清 | 核对关联件数、不合格或返工件、待判存量、物料及残余物实际去向。报告仪器不确定度及未解释差额。 | 清点、物料、返工及盘点记录、校准后称量结果和接收凭证 |
| quality_coverage | 资源和残余物实测覆盖 | 区分实测、分配、估算、经证实不存在以及缺失值。披露重大缺口和不确定度。供应商商品描述和通用能耗研究不得用于推导可迁移的数量范围。 | 仪表层级、实际时段与路径覆盖、现场证据及审计索引 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_route | 服务及配置 | 核实完整带轴承快接式总成专用于所声明的电子提花织机，且与订单版本相符。排除通用轮体、未完工坯件、整套提花组件、修复、加工方自有成品及仅对附随工序收费的证据。要求关联客供实物、连续所有权及单独费用的记录。 | unsd-cpc3-machinery-2025; unsd-cpc3-textile-parts; unsd-isic4-textile-machinery; sunny-m5-pulley; sino-jacquard-parts |
| validate_gate_and_count | 正参考数量及合格交回 | 要求首次合格交回凭证以及可关联、已去重的正件数。核对子批重叠、返工、待判件、不合格件及订单、收货与验收数量。确认固定参考数量为一件，另核对合格实物交回数量。 | sunny-m5-pulley; jrc-ilcd-2010 |
| validate_material_and_load | 物料流转、仪表和残余物 | 核对非负数量、一致的单位、库存与残余物对账及实际去向。核对仪表覆盖互不重叠，并确保共用驱动量为正且时段匹配。要求零值有证据，实测量说明不确定度，缺失值明确标记。重要数据缺口导致结果不完整。 | nist-mould-energy-2010; jrc-ilcd-2010 |
| validate_profile | 数据集证据和用途 | 报告已执行和跳过的检查、发现、覆盖范围及尚未解决的流身份。采用原生模型前，核实与件数兼容的原生服务流。将前景模块链接至委托方产品模型时保留保管交接和所有权限定信息。 | unsd-cpc3-machinery-2025; jrc-ilcd-2010 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 核实权属、配置及交回后，在委托方对应的提花机通丝滑轮总成模型中作为一项工厂制造服务模块使用。 |
| allowed_use | 对有机器接口、零件版本、工厂和批次证据的指定有偿干式制造路线建模。 |
| excluded_use | 自行购料生产零件、通用塑料加工、整套提花组件或织机、安装、维修、纺织品生产、职工或产品安全，以及用未经筛选的场址开展采购比较。 |
| required_metadata | 声明零件及接口、版本、实物库存及权属、单独收费服务、交回点、场址及时间、唯一件数、验收协议、流属性、公用工程及残余物。 |
| required_quality_disclosure | 仪表及库存覆盖、失败和待判件数量、因果分配、流向、不确定度和未解决的交换流身份。 |
| update_trigger | 权属、收费基准、零件或接口、实际投入、交付点、场址、公用工程或废物流向变化，或取得重要新证据。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-machinery-2025 | official_guidance | [联合国统计司 CPC 3.0 解释性说明，第 473、483 和 487 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473) | 服务权属、加工费和活动边界，区分专用机械制造与不明最终用途的中间件成型。 |
| unsd-cpc3-textile-parts | official_guidance | [联合国统计司 CPC 3.0 第 44640 子类](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/44640) | 专用纺织机械成品部件的货物分类。[CPC 3.0 第 43320 子类](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/43320) 单列通用滑轮。 |
| unsd-isic4-textile-machinery | official_guidance | [联合国统计司 ISIC Rev. 4 第 2826 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2826) | 织机、提花机及辅助纺织机械制造的独立行业边界。 |
| sunny-m5-pulley | extension_guidance | [龙口阳光模塑 M5.2 带轴承滑轮商品资料及实物图](https://sunnymoulding.en.made-in-china.com/product/PJrRUzLkqgVs/China-M5-Jacquard-Module-Pulley-with-Bearing-Type.html) | 指定类型全新总成、配置、来料加工选项、工厂成型与装配能力及成品检验背景。 |
| sino-jacquard-parts | handbook | [Sino Textile 提花机备件图册，第 9 至 11 页](https://www.sinotextilemachinery.com/uploads/file/weaving-loom-parts-catalogue-jacquard-spare.pdf) | 独立确认 AXH028 型装配总成及其与散装滑轮和单独供应接头的区别。 |
| wenzhou-pulley-patent | literature | [温州设备制造商专利公开 CN115122662A，摘要及图 4](https://patents.google.com/patent/CN115122662A/zh) | 提花机滑轮体完整配置，区分零件加工与总装。 |
| unece-global-production-2015 | official_guidance | [联合国欧洲经济委员会《全球生产计量指南》，国家案例 5.2](https://unece.org/DAM/stats/publications/2015/Guide_to_Measuring_Global_Production__2015_.pdf) | 区分保留权属的加工费业务与购料制造业务。 |
| nist-mould-energy-2010 | literature | [Weissman 等《注塑件能耗的设计阶段估算》，ASME DETC2010-28889](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=905587) | 分别量测准备和成型负荷、考虑周期变化并按实际场址归集能耗的物理依据。 |
| jrc-ilcd-2010 | official_guidance | [欧盟联合研究中心 ILCD《生命周期评价通用指南》](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | 系统边界、工序细分、前景清单质量、分配和去向记录。 |
