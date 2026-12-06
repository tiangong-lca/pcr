---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.imitation-jewellery-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 使用客户自有木珠制作全新仿首饰项链的收费服务

## 1. 范围与适用性

本规则适用于单独收费的车间工单。车间使用委托客户自有并提供的原先散放的成品木珠，配以非贵重的串珠载体与扣件，首次制成一条完整、供人日常佩戴的仿首饰项链。客户在作业期间持续拥有木珠及完整项链的所有权。服务负荷涵盖可归属的车间作业，止于首次签字验收并实际移交给客户或其授权接收方。须声明各其他部件的来源及所有权。Simple Graces 公布的使用客户散装木珠制成项链的案例支持该实物路线。独立的 JewelryAssembly 服务资料说明了客户实物供料、逐件收费、返还及客户检验。每个建模工单均须用本工单的证据核实权属、工费、材料和交还关口。[unsd-cpc3-2025, simple-graces-wood, jewelryassembly-services, coaoco-assembly]

CPC 3.0 子类 88903 和第 88 部规定该制造服务的分类。ISIC 第四次修订版 3212 类提供行业活动背景，CPC 3.0 子类 38997 描述仿首饰实物货物。联合国统计司的 HS 711790 列示由非贱金属材料制成的仿首饰，为用木材作装饰性材料的仿首饰提供货物分类背景。贵金属、贵重或半贵重宝石及珍珠首饰制造均在本路线之外。还排除重新串珠、维修、已完成物品的改款、仅为已完成项链安装吊饰、制造珠子或其他部件、未完成珠串、车间自营成品或零件销售、无可识别的独立制造工费的捆绑交易、纯设计、教学及自制套件。单独销售货物、保养和维修属于不同活动。出场后的运输、项链佩戴及其寿命终点在服务关口之外。[unsd-cpc3-2025, unsd-isic4-3212, unsd-cpc3-38997, unsd-hs-711790, simple-graces-wood, pearls-direct-stringing]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.imitation-jewellery-manufacturing-services |
| classification_refs | CPC 3.0 子类 88903，仿首饰制造服务，较窄范围。清单记录分类引用。 |
| covered_products | 使用客户自有的散装成品木珠及非贵重串珠载体和扣件，在车间首次完整制作普通仿首饰项链的收费服务。 |
| excluded_products | 贵重首饰、已完成物品的保养或改款、未完成珠串、珠子或其他部件的单独制造、自营货物销售、货物和服务不可分割的销售、纯设计、教学及自制套件。 |
| representative_product | 供人佩戴的完整木珠仿首饰项链，依据有据的客户规格首次验收，并在客户持续拥有所有权时交还。 |
| production_route | 接收并登记原先散放的木珠以及其他部件，完成首次车间组装及可归属的修正，核验成品，取得首次签字验收并实际移交给客户或其授权接收方。 |
| market_state | 普通仿首饰项链为全新且完整，委托客户拥有所有权，实物制造服务已交付并单独付费。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 使用原先散放的客户自有木珠及非贵重的串珠载体和扣件，在车间首次制作全新的普通木珠仿首饰项链的收费服务。 |
| How much | 一次已交付的车间制造服务，对应一条具有唯一标识、首次验收并实际交还给客户或其授权接收方的完整项链。 |
| How well | 按约定规格记录木珠标识及排列、成品长度及外观、扣件功能和约定检查中的珠子固定情况。关闭所有暂停事项，取得注明日期的首次签字验收和实际移交记录。 |
| How long or cycle | 从车间有据接收散装客户部件起，至首次签字验收并交还。包括较早的可归属作业及修正。核实同一工单的独立工费已结清，并保留原合格关口日期。 |
| reference_flow_link | necklace_manufacturing_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一条首次验收的全新木珠仿首饰项链的收费制造服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 工单和项链标识, 车间和报告期间, 原先散放的木珠入料与首次制造, 主要投入及完工项链的权属, 单列且已结清的制造工费, 申报的木珠及载体和扣件标识, 约定规格及已完成检查, 首次签字验收及交还, 实测清单覆盖, 残余物去向及排除项 |

完工实物项链作为独立的保管移交登记。实测净质量用于对账和关联下游模型。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| accepted_count | necklace_manufacturing_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每条在符合条件的单独付费工单下完成首次签字验收并实际交还的唯一完整项链记一次服务。重复检验、部件收料、批次数、失败件和维修均不得增加计数。 |
| custody_mass | 实物收料、移交、物料及残余物 | 质量 | kg | 使用经核实的皮重得出实测净质量。项链净质量排除包装。适用时核对部件件数，并分别保留实测质量和计数账户。 |
| energy_basis | grid_electricity_in | 能量 | kWh, MJ | 保留实测的原始 kWh 和计量时段。需要转换时，仅应用一次 1 kWh = 3.6 MJ。 |
| matching_basis | 可归属的交换 | 各行声明的流属性 | 清单行单位 | 分别以各自实测单位汇总同一验收批组的分子，再除以正值合格服务数。批量、工时、工费和项链净质量分别记录。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 车间依符合条件的收费工单接收已标识、原先散放、客户自有的成品木珠，以制作一条或多条全新项链。记录其他部件及其所有权。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | 对另一方实物投入实施的较窄首次制造服务。制成的普通非贵重仿首饰项链仍归委托客户所有。 |
| recursive_input_rule | 内部再次发料、在制品及返工归入实际工单。报告期末尚未完成时，实测负荷只结转一次。既有成品不能投入本路线。 |
| upstream_dataset_requirement | 将客户物料收料及成品实物交还保留在保管台账中。对服务方实际用料关联其上游数据集，完整项链模型只计入一次匹配的客户供料负荷及损耗。匹配的废物处理负荷在关联模型中只计入一次。 |
| disclosure | 声明车间及报告期间、材料规格、权属及保管链、工费与实际关口、可归属的供应及作业覆盖、实际检查和修正，以及首个经核实的实物去向或未决数量。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_eligible_intake | necklace_manufacture | 将已签工单及单列制造工费与客户自有散装成品木珠和其他部件的实际收料相匹配。核实原先为散装入料、部件的实际供应和所有权，以及客户对制成的项链持续拥有所有权。纳入可归属的收料、检查、暂存及搬运。排除权属不明、缺少独立工费或因其他原因不符合条件的入料。 | unsd-cpc3-2025, simple-graces-wood, jewelryassembly-services |
| b_work_and_gate | necklace_manufacture | 纳入首次实物组装、已记录的实际车间消耗、约定的完工检查及可归属的放行前修正。关闭检验暂停事项，要求客户或其授权接收方首次无条件签字验收并实际接收。一件待发包裹、初步检查或设计认可均不能证明已达到完工关口。 | simple-graces-wood, jewelryassembly-services, coaoco-assembly |
| b_gate_limits | necklace_manufacture | 上游珠子及部件生产、车间关口之外的来料和出场运输、客户使用及项链寿命终点均在收费服务前景边界之外。记录实际用料、边界内实际使用的包装及可单独观察的首次移交。以同一工单后续的结清凭据核实原合格关口。 | unsd-cpc3-2025, jewelryassembly-services, pearls-direct-stringing, ghg-protocol-product-2011 |
| b_fates | necklace_manufacture | 将可用退还物、未完工及期末库存、不合格件、有据的再次使用、所产生的废物及实测直接释放分账登记。追踪实物保管及首个核实的接收方或实际释放。纳入可归属的车间废物处理作业，在关联模型间只分配一次有据的处理负荷。未核实的状态、去向或处理应标为覆盖不完整。 | unsd-cpc3-2025, ghg-protocol-product-2011 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| necklace_manufacture | 木珠仿首饰项链收费制造及首次交还 | required | 符合条件的客户供料工单，至首次签字验收并实际交还 | manufacturing_service | 1 item 的 necklace_manufacturing_service |

### 过程：木珠仿首饰项链收费制造及首次交还（`necklace_manufacture`）

逐项单列实际构成材料、包装件、服务方耗用物料、公共设施供应、受管理废物和实测直接释放等适用交换。各卡片提供本路线的起始流标识。例如，只有具备相应材料证据时才使用金属丝和扣件卡片，否则应为实际替代材料另建流，并将所有权及成分记录关联实际工单及批次。对退还的不合格件，或经受管理废物路线处置的不合格材料，按实际单件物品或单独分拣的材料建行并关联接收证据。仅将有证据的直接环境交换列为基本流，与移交的废物分开。公开商业资料支持服务情境，但没有可移用于车间的数量、收率、能源、废物或排放范围。

#### 输入

##### 产品流

###### 散装成品木珠（`owner_wood_beads_in`）

按可识别的批次、收料状态、可核实的件数及实测净质量记录客户实际提供的木珠。纳入实际收到的备件并追踪其后续去向。

- 选定流：散装成品木珠
- 流属性/单位：质量 / kg
- 数量规则：匹配交还批组的可归属交换量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：simple-graces-wood, jewelryassembly-services

###### 不锈钢串珠丝（`stainless_wire_in`）

仅在工单证明为不锈钢丝时采用本候选流。记录实际丝材构成、来源、权属以及收料或发料质量，分别核对装入工件的丝材、可用余料及剪切废料。

- 选定流：不锈钢串珠丝
- 流属性/单位：质量 / kg
- 数量规则：匹配交还批组的可归属交换量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：simple-graces-wood, jewelryassembly-services

###### 黄铜项链扣（`brass_clasp_in`）

仅在配置记录证明使用黄铜项链扣时采用本候选流。识别实际收料或库存发料、权属、件数，并追踪实测净质量。其他独立供应的配件单独记录。

- 选定流：黄铜项链扣
- 流属性/单位：质量 / kg
- 数量规则：匹配交还批组的可归属交换量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jewelryassembly-services, coaoco-assembly

###### 瓦楞纸板盒（`corrugated_box_in`）

记录随客户批次实际收到或为防护性交还另行发料的瓦楞纸板盒。在包装台账中区分入场、再使用及服务方供应的纸盒。每次实际跨边界收料或外部发料只计一次。

- 选定流：瓦楞纸板盒
- 流属性/单位：质量 / kg
- 数量规则：匹配交还批组的可归属交换量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jewelryassembly-services, ghg-protocol-product-2011

###### 电网电力（`grid_electricity_in`）

记录工位作业、相关照明、检验及可归属返工的计量用电或有明确归属依据的用电。缺少工单直接读数时，采用实测共用负荷及时间资料。区分未能拆分的电量与有据证实的无相关用电。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：匹配交还批组的可归属交换量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-protocol-product-2011

#### 输出

##### 产品流

###### 一条首次验收的全新木珠仿首饰项链的收费制造服务（`necklace_manufacturing_service`）

每条完整项链首次经客户签字验收且实际交还，并已关联单独付费的制造工费时，登记一次交付服务。

- 选定流：一条首次验收的全新木珠仿首饰项链的收费制造服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025, simple-graces-wood, jewelryassembly-services

###### 已验收的完整木珠仿首饰项链（`necklace_custody_out`）

将实际验收的成品及接收方关联同一工单和移交时间。称量无包装完整成品，计入已装入的载体、扣件及其他已记录装入部件。

- 选定流：已验收的完整木珠仿首饰项链
- 流属性/单位：质量 / kg
- 数量规则：匹配交还批组的可归属交换量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025, unsd-cpc3-38997, simple-graces-wood

###### 退还的未用木珠（`owner_unused_wood_beads_out`）

记录实际退还客户的未用可用木珠，包括可核实的件数、实测质量、接收方及批次关联。仍留存的物料计入期末库存直至实际移动。

- 选定流：退还的未用木珠
- 流属性/单位：质量 / kg
- 数量规则：匹配交还批组的可归属交换量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jewelryassembly-services, coaoco-assembly, ghg-protocol-product-2011

###### 退还客户的不合格已组装木珠项链（`owner_rejected_necklace_out`）

仅在不合格件以可识别的客户退还物实际出场时使用。记录状态、质量及接收方。随后获验收或仍为在制品的物件，其未通过检查的记录应独立保留。

- 选定流：退还客户的不合格已组装木珠项链
- 流属性/单位：质量 / kg
- 数量规则：匹配交还批组的可归属交换量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：coaoco-assembly, ghg-protocol-product-2011

###### 随成品移交的瓦楞纸板盒（`corrugated_box_out`）

记录随验收成品出场或以其他方式退还客户的实际包装纸盒。识别接收方，注明纸盒为再次使用的来料包装或服务方供应的包装。

- 选定流：随成品移交的瓦楞纸板盒
- 流属性/单位：质量 / kg
- 数量规则：匹配交还批组的可归属交换量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jewelryassembly-services, ghg-protocol-product-2011

##### 废物流

###### 废弃木珠（`discarded_wood_beads`）

仅在不合格木珠实际进入废物路线时登记。记录实际分拣净质量、已识别的材料或表面处理、适用的客户授权及首个核实的接收或处理路线。

- 选定流：废弃木珠
- 流属性/单位：质量 / kg
- 数量规则：匹配交还批组的可归属交换量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-protocol-product-2011

###### 废弃不锈钢丝边角料（`discarded_stainless_wire`）

记录实测且实际废弃的丝材边角料，纳入可归属的放行前返工。将其与退回库存或客户的可用丝材区分，并记录经核实的接收路线。

- 选定流：废弃不锈钢丝边角料
- 流属性/单位：质量 / kg
- 数量规则：匹配交还批组的可归属交换量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-protocol-product-2011

###### 废弃瓦楞纸板盒（`discarded_corrugated_box`）

记录边界内废弃的实测瓦楞纸板包装物。将其与再次使用的包装分开，并记录首个接收路线及经核实的处理方式。

- 选定流：废弃瓦楞纸板盒
- 流属性/单位：质量 / kg
- 数量规则：匹配交还批组的可归属交换量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-protocol-product-2011

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | 直接和共用资源 | 将直接计量的材料、物料和电量分配至实际工单。优先细分共用计量及作业。对实测共用余额，仅采用同一时段的实测负荷及工位占用时间等物理驱动量分配有依据的份额。使已分配、无关及未分配的数量与总量一致。记录驱动量、不确定性以及结果对重要备选分配方法的敏感性。 | ghg-protocol-product-2011 |
| a_title | 服务、保管移交和废物 | 将可归属的转换负荷分配给收费服务。客户自有的成品及可用物料退还作为实物保管移交登记，无共产品分配或假定替代抵扣。实际处理负荷只计一次，并记录去向。若工单产生独立销售的产出，应细分该作业，并将其剩余联合负荷与本服务数据集分开评估。 | unsd-cpc3-2025, ghg-protocol-product-2011 |
| a_rework | 已验收工单、失败件和在制品 | 各可归属的尝试及放行前检查均计入原工单。不可回收的损耗归入有因果联系的符合条件的工单，或有记录且有因果驱动量的同质共用损耗组。追踪未完工作，其实际负荷仅结转一次，直至后来出场或有据的其他去向。无关、取消或不能归属的负荷分开建账并披露重要遗漏。失败尝试及不可用项链均不增加服务计数。 | jewelryassembly-services, coaoco-assembly, ghg-protocol-product-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_custody | necklace_manufacture | 独立付费工单和实物收料 | 签署工单、结清记录和保管台账 | 工单及项链标识、所有权人及保管方、材料及批次标识、原先散装状态、供应方及权属、数量和质量、皮重、收费行及结清情况 | 将签署工单和单独结清的制造工费关联至实际可识别收料及其权属链。使用可追溯秤具及可核实的计数记录收料、库存领料和退回。 | item, kg | 每次工单开启、收料、移动及结清 | 匹配的收料、关联的较早库存或在制品、工单结清 | 车间收料点、库存及生产区 | 按工单核对各项不同的材料、供应和保管批次。披露实际权属证据并避免库存总量交叠。 | 签署条款或同等权属依据、单列收费及结清凭据、收料记录、可追溯的皮重及秤记录 |
| cp_gate | necklace_manufacture | 完整成品、检查、签字验收及实际交还 | 规格、检查及放行登记 | 工单和项链标识、规格修订版、木珠规格、长度、外观、扣件功能、固定情况的检查结果、检验时间、完整物件净质量及皮重、暂停及修正、客户或授权身份、注明日期的验收及交还 | 对照约定规格检查完工项链，记录每次检验并核实暂停事项关闭。称量未包装的完整成品，并将首次签字验收和实际交还匹配至同一物件和工单。 | item, kg, cm | 每次检查、暂停、修正、签字验收或实际交还 | 从全部可归属的放行前作业至首次合格交还 | 车间检查点及申报的保管移交处 | 依据项链标识对首次合格交还去重。长度、实物质量、失败检查和暂停工单与验收服务计数分开记录。 | 有据规格、实际检查结果、核实秤具、签署的交还、接收方授权和关联的暂停记录 |
| cp_resources | necklace_manufacture | 车间物料、包装及能源 | 电表、占用时间及库存记录 | 场址、时段、仪表及其层级、观测负荷和读数、工单占用、材料标识、包装及供应方、库存发料及可用退料、可追溯净质量、实测覆盖或不存在的证据 | 条件允许时直接计量用电，以与工单时段关联的实测物理需求分配共用供应。按材料和净用量记录实际用料及包装，依据可追溯计量或已对账的库存移动。 | kWh, h, kg | 各相关计量时段、发料、退料和库存结账 | 匹配的加工、检查、修正和包装，包括较早的关联作业 | 申报生产及包装工位、场址供电以及供料仓储点 | 汇总实测直接用量及有依据的共用用量。重叠读数只核对一次，并识别无关和未识别负荷。按物品和工单平衡用料。 | 电表及时间证据、归属计算、实际材料及库存记录和有据覆盖情况 |
| cp_fates | necklace_manufacture | 未用物件、保留材料、不合格件、废物及直接释放 | 工单物料及去向台账 | 材料、批次和项链标识、所有权人及保管方、净质量和皮重、可用退还或再次使用、不合格件、返工、期初和期末库存、处理或接收方、实测释放及环境介质 | 逐项按实际移动及状态追踪构成材料净量。将退还或废物关联至首个核实的接收方并追踪授权处置，或记录保留库存。对实际观察到的重要直接释放进行测量，同时单独记录环境介质。 | kg, item | 每次移动、事件或处置及批组结账 | 匹配的产生、记录保留及首个核实去向 | 车间库房、工位、分类废物收集点及有据的首个去向 | 按材料及各去向对账。保留不确定性，并将接收方或处理未核实情况标为覆盖缺口。 | 接收方记录、适用时的授权、接收处理或释放测量及可追溯的保管平衡 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_release | necklace_manufacturing_service | Q 为具有唯一标识、首次无条件签字验收并实际交还且同一工单有合格权属证据和单列已结清工费的完整项链数。验收与交还日期不同时，以较晚日期为关口日期。后续工费结清用于核实原关口日期。Q 等于零时，保留绝对数量和异常记录，且无归一化结果。 | cp_order_custody, cp_gate | 以 item 表示的 Q 及匹配的合格交还标识 | unsd-cpc3-2025, jewelryassembly-services, coaoco-assembly |
| reconcile_material | 实物材料账户 | 对每项材料，将期初库存或在制品与实际收料或外部投入之和，与交还成品中所含数量、可用材料及不合格件退还、经核实的废物或直接释放、期末库存及在制品核对。内部移动只计一次。将实测无包装成品总质量与对账所得的各成分质量比较，并披露差额和计量不确定性。包装单独建账。 | cp_order_custody, cp_gate, cp_resources, cp_fates | 按材料及去向计的净质量 kg、保管数据及对账差额 | ghg-protocol-product-2011 |
| assign_electricity | grid_electricity_in | 在匹配的作业时段汇总直接计量且可归属的供电和实测共用余额中归属有据的份额。将直接、共用、无关和未归属的电量同电源电表总读数核对，排除不同层级仪表的重叠计量。 | cp_resources, cp_gate | 可归属的 kWh 及共用供电对账 | ghg-protocol-product-2011 |
| normalize_inventory | 所有非参考交换 | 在相同场址、路线及交还批组内，分别按实测分子单位确定各项原子交换的 A_i，纳入可归属的较早作业、修正及有据损耗。Q 为正时仅计算一次 A_i / Q。单独保留未结或未匹配工单和未分配的重要不确定性。 | count_release, reconcile_material, assign_electricity, cp_resources, cp_fates | 每个已验收服务单位的各项交换数量 | unsd-cpc3-2025, ghg-protocol-product-2011 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_job | 工单、权属、状态及工费 | 证明原先散放的客户木珠实际收料、客户对完工项链的所有权、首次实物制造及同一工单独立工费结清。识别并排除范围或权属不明的工单。 | 签署工单及权属证明、单列收费及结清依据以及实际入场记录 |
| dq_gate | 完成的项链、首次验收及交还 | 对每件计数的完工物件保留可追溯的约定成品检验、首次签字验收和实际移交证据。解决重复标识、日期不一致及未解除的暂停事项。 | 约定规格、已记录的检验、修正历史、签署的验收及实际接收方凭证 |
| dq_balance | 材料、能源及去向 | 维持时间、材料与边界一致，核实电表和秤具，保留可追溯分配及实物去向覆盖。区分经核实的不存在与未测量或未分配的数量，量化或描述重要不确定性。 | 电表及称量日志、库存记录、分配和平衡计算、记录的移交及接收方或环境证据 |
| dq_linkage | 原生交换支持和关联模型 | 在机器关联报告前，按实际材料、公共设施供应及服务核实原生流标识和属性。披露未核实的身份、重要遗漏及分配限制，并只关联一次各项负荷。 | 原生流及属性核实、保管台账及关联模型对账 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_eligible | 工单、范围和权属 | 核查原先散放的木珠、木珠和成品项链的持续客户权属、适用的非贵重配置、实际首次实物制造及单独结清工费的匹配证据。排除无法证明资格的物料或工单。 | unsd-cpc3-2025, unsd-isic4-3212, simple-graces-wood, jewelryassembly-services |
| v_release | necklace_manufacturing_service | 按唯一项链标识、有据的规格符合情况、客户或授权接收方首次无条件签字验收、实际交还及工费关联复算 Q。核实 Q 为正且服务参考量为 1 item。与独立实物保管记录核对，排除重复、暂停及失败件。 | unsd-cpc3-2025, jewelryassembly-services, coaoco-assembly |
| v_quantities | 匹配核算 | 对匹配批组复算归一化清单行并追踪木珠及部件的实际使用、物料、能源、释放和库存。按源头总量核对公共设施供应一次，区分不合格及未用退还物和废物，并确认首个核实去向。重要的计量、归属或去向未决时，结果为不完整。 | ghg-protocol-product-2011 |
| v_use | 预期数据集用途 | 只允许对实测的门到门服务进行解释。核查关联项链模型对客户投入及损失负荷与车间负荷各计一次。禁止只凭本服务作出整件产品比较或认证声明。 | unsd-cpc3-2025, unsd-cpc3-38997, ghg-protocol-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 对客户持续拥有所有权的木珠仿首饰项链独立收费首次制造服务的门到门环境清单。 |
| downstream_use | 使用匹配的客户投入、保管及去向凭证，将一次合格服务关联到对应的实物项链模型。 |
| allowed_use | 在申报车间及报告期间内，与客户供料安排、全新木珠配置和验收关口相匹配的服务。 |
| excluded_use | 自营货物、维修或改款、单独零售或教学、部件制造、出场后运输、消费者使用、完整项链生命周期评价及产品认证。 |
| required_metadata | 工单和项链标识、场址和期间、规格和实际材料、属性和单位、持续所有权及已结清工费、检验及签字验收与实际交还凭证、分母、能源及物料覆盖和残余物去向。 |
| required_quality_disclosure | 场址数据覆盖、清单及电表差异、未核实的原生流标识或定量缺口、在制品及失败工单、分配依据和未知去向或处理。 |
| update_trigger | 客户权属或收费模式、散装木珠来料、非贵重配置、生产场址或方法、验收关口、归属或去向假设发生重大变化。再次使用前重新核查适用性及前景覆盖。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | 联合国统计司，CPC 3.0 解释性说明，第 473、485 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 客户供料制造服务分类、成品权属与单独收费服务。 |
| unsd-isic4-3212 | official_guidance | 联合国统计司，ISIC 第四次修订版 3212 类。https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3212 | 仿首饰制造活动类别及与贵重首饰制造的界限。 |
| unsd-cpc3-38997 | official_guidance | 联合国统计司，CPC 3.0 子类 38997。https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/38997 | 仿首饰实物的货物分类背景。 |
| unsd-hs-711790 | official_guidance | 联合国统计司，HS 2012 子目 711790。https://unstats.un.org/unsd/classifications/Econ/Detail/EN/32/711790 | 使用贱金属以外材料作装饰的仿首饰货物分类背景。 |
| simple-graces-wood | literature | Simple Graces Jewelry，串珠项链定制作品集中的木珠项链案例。https://simplegracesjewelry.com/custom-jewelry/custom-beaded-necklace-design/ | 使用客户木珠新制仿首饰项链的第一方实际案例，与作品集中修复案例分开。 |
| jewelryassembly-services | literature | JewelryAssembly，按客户规格组装首饰的工序及收费说明。https://jewelryassembly.com/services/ | 客户提供实物部件、完工组装、按件收费、返还安排及检验后付款。 |
| coaoco-assembly | literature | COAOCO，使用部件组装首饰的服务。https://coaoco.com/services/jewelry-assembly/ | 单独供料、实际组装项链及完工件验收定义。 |
| pearls-direct-stringing | literature | Pearls Direct，珍珠和宝石重串价目表，自带物料服务和返还。https://pearlsdirect.co.uk/stringing-prices/ | 佐证使用客户散装材料的单独收费及返还安排，珍珠和维修案例在本路线之外。 |
| ghg-protocol-product-2011 | standard | 世界资源研究所及世界可持续发展工商理事会，产品生命周期核算和报告标准，2011 年，第 7–9 章。https://ghgprotocol.org/product-standard | 车间前景边界、原始活动数据、分配及数据质量原则。 |
