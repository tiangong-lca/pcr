---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.electric-motor-generator-transformer-and-electricity-distribution-and-control-apparatus-42e81c72
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 使用客户自有物料的新制工业感应电动机定子代加工服务

## 1. 范围与适用性

本规则规定对一项单独付费的代加工服务开展回顾性前景环境清单核算。受托方使用客户自有的全新叠片电工钢铁芯和全新漆包铜绕组线，交付一个可单独识别的完整新定子。定子专用于民用固定式工业感应电动机。客户在物料接收前已拥有这两种主要投入，在加工期间和完整定子交还时持续保有所有权。订单、保管交接台账及发票和付款记录必须证明上述事实。工厂交付边界是将首次验收合格、未包装的定子交还客户或其指定代理人，并保留交接记录。

联合国统计司对此 CPC 子类的注释指向第 88 部。第 88 部涵盖使用他方拥有的实体投入开展的外包制造，产出由服务提供方以外的主体拥有，服务价值按加工费计。ISIC 第 4 修订版 2710 类提供行业活动依据。专用于电动机的完整定子在 CPC 46131 和 HTS 品目 8503 的货物分类中属于电动机零部件。本规则计量的是代加工服务。CPI 介绍了面向工业电动机原厂的合同制造，包括定子加工和使用客户提供物料的选项。独立来源 Windtech 说明其在工厂制造、检验完整定制件，且可接收客户提供的叠片。这些工厂业务说明该加工路线具备现实依据。具体交易是否适用，需由场址记录证明两项主要物料、产出所有权和单列加工费。

排除旧铁芯、在役设备的重绕或修理、受托方自有货物销售、单独生产导线、钢叠片、裸铁芯或松散线圈，以及整台电动机、发电机和变压器、配电与控制装置、驱动装置、编程、安装、调试和运行。排除移动式、航空航天、军事及其他非民用或非固定式用途。清单只使用环境和验收记录。以可追溯但不披露技术内容的规格编号、物料类别及合格和放行状态进行匹配，禁止录入设计或几何信息、装配说明、设备或性能设定与运行参数。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.electric-motor-generator-transformer-and-electricity-distribution-and-control-apparatus-42e81c72 |
| classification_refs | CPC 3.0 88751，限于已声明的新定子代加工路线的较窄范围 |
| covered_products | 使用客户自有的全新主要铁芯和导线物料、所有权持续归客户、单独付费且完成工厂验收与交还的一项新定子代加工 |
| excluded_products | 旧件维修或重绕、受托方自有货物、仅对铁芯、导线或松散线圈的加工、整台电动机及其他电气装置、驱动装置、编程、安装、使用、移动式、航空航天或军事设备 |
| representative_product | 一项已完成的代加工服务，有记录表明对应一个首次验收合格的民用固定式工业感应电动机完整定子 |
| production_route | 单场址承接客户全新自有物料的代加工，记录覆盖接收、放行和工厂交还 |
| market_state | 全新制造，单列加工费有证据，客户自有的未包装定子在工厂验收并交还 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为一种声明的定子类别完成的付费定子代加工服务 |
| How much | 对应一个首次验收合格的完整定子的 1 项服务 |
| How well | 按合同签署工厂放行记录，并关联到客户验收、已记录的交还、新件编号和客户自有主要物料批次 |
| How long or cycle | 从物料接收至首次验收合格并交还的一个工厂作业周期，包含交还前纳入边界的作业尝试 |
| reference_flow_link | `completed_stator_service` |

| 字段 | 值 |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | 对应一个首次验收合格的完整新定子的代加工服务 |
| Reference flow property | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | 制造场址与地区; 报告期间与核算批次编号; 订单及加工费证据编号; 铁芯和导线及完整定子的客户库存和权属记录编号; 不披露技术内容的定子规格编号和修订版; 全新状态及专用于民用固定式工业感应电动机; 单件编号; 首次验收及放行和交还的记录编号和日期; 清单与共享工厂公用设施的计量期间及边界; 排除项和未解决的数据缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_service` | `completed_stator_service` | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 一个满足条件、首次验收合格并完成工厂交还的唯一可追溯定子计一项服务。关联场址、订单和单件编号，将放行修订、加工尝试、发票和批号与服务件数分开。使用同一核算批次中的正数计数。 |
| `physical_transfer_mass` | 客户保管交接和废物记录 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 使用经校准的净重计量或可追溯的批次称重记录。扣除容器皮重和包装质量，分别记录实体交接总量、各成分质量和残余物去向，与服务计数独立。 |
| `amount_electricity` | 归属于同一核算批次的外购电力 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 保留实际 kWh 表计示值和时间戳。采用 MJ 时，将核对后的电量按 1 kWh = 3.6 MJ 换算一次。核算批次和工厂控制总量采用同一能量基准。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 针对独立核算的付费订单，接收客户自有的全新叠片电工钢定子铁芯与全新漆包铜绕组线，有可追溯的接收称重与库存记录 |
| starting_condition_role | 开始场内代加工及保管交接核算，接收物料的原始生产属于上游 |
| product_classification_scope | 一个完整的新定子，专用于声明的固定式民用感应电动机，主要物料和定子产出始终归客户所有 |
| recursive_input_rule | 对每项交接投入在接收时记账，在客户的合并研究中仅关联一次其上游数据集。受托方采购物料、公用设施和实际处理数据集分别在适用边界关联一次。客户物料生产留在独立服务清单之外，供下游模型计入一次。 |
| upstream_dataset_requirement | 供应商或背景数据集须匹配交付物料的状态和产地、实际所用电力和有据可查的残余物去向。披露缺失链接或采用二手数据及其影响。 |
| disclosure | 声明工厂、日期、核算批次定义、新件状态、权属和费用证据、公用设施边界、处理去向、场外过程、数据缺口及分配假设。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `sb_title_gate` | 接收和工厂交付 | 从受托方接收客户自有物料开始。纳入应归属的场内接收、加工、搬运、检验、待处置、验收前返工、放行和交还。止于首次验收合格的未包装件在工厂交还。场外运输、为后续发运所做的包装、客户物料上游生产及使用阶段在前景边界之外。 | `un-cpc-3-0-notes-2025`, `cpi-contract-manufacturing`, `windtech-custom-stators` |
| `sb_route_limits` | 独立新定子加工订单 | 核实两项主要投入和产出均归客户，收费对应代加工。将旧件作业、受托方自有货物、其他制品制造及声明场址以外的外包加工与此路线分开。若某订单需要不可缺少的场外加工，不得跳过该作业环节以使订单看似满足单场址边界。 | `un-cpc-3-0-notes-2025`, `un-isic4-2710`, `un-cpc-3-0-46131`, `usitc-hts-8503-2026`, `eriks-actual-rewind-case` |
| `sb_direct_exchanges` | 工厂边界交换 | 纳入归属于同一核算批次的公用设施消耗、实际耗材、残余物和直接排放。每项应另列的实际物料、公用设施、废物和实测或有依据的估算排放分别建立原子清单行。记录接收方或环境介质。缺少记录列为缺口，确认未发生须有场址证据。 | `ghgp-product-standard-2011` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `contract_stator_conversion` | 新定子代加工与工厂交还 | required | 有证据证明符合单场址加工、收费、物料权属和验收要求 | 核算代加工环境负荷并分别记录客户自有物料的保管交接 | 1 项已完成的服务 |

### 过程：新定子代加工与工厂交还（`contract_stator_conversion`）

以下各行规定已完成作业中的清单角色和数量。记录发现其他交换时分别添加原子清单行。第 8 节的场址台账方法单独规定证据要求，与原生流匹配无关。

#### 输入

##### 产品流

###### 接收铁芯（`customer_core_in`）

客户在物料接收时移交全新定子铁芯的保管责任。

- 选定流：客户自有的全新叠片电工钢定子铁芯
- 流属性/单位：质量 / kg
- 数量规则：使用可归属于核算批次的接收净质量，核对批次量、未使用退回量、库存变动及所有处置记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`un-cpc-3-0-notes-2025`

###### 接收导线（`customer_conductor_in`）

客户自有的全新绕组线按可追溯批次跨越接收边界。

- 选定流：客户自有的全新漆包铜绕组线
- 流属性/单位：质量 / kg
- 数量规则：使用扣除线盘后的接收净质量，核对接收、退回、库存变动、实装用量及线材残余量。漆包层计入导线接收质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`un-cpc-3-0-notes-2025`

###### 受托方提供的绝缘树脂（`epoxy_insulation_in`）

记录实际领用并用于电气绝缘的确切树脂或即用配方。获批双组分系统分别计量领用时，本行记录经核实的树脂组分，单独识别的固化剂另列。实物供应为单一配方时，按其供应商身份与实测净量记录一次。

- 选定流：电气绝缘环氧树脂
- 流属性/单位：质量 / kg
- 数量规则：双组分分别领用时采用单独实测的树脂质量，实供为单一物料时采用实际配方的净耗用量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### Epoxylite C 234 电气绝缘环氧固化剂（`epoxylite_c234_hardener_in`）

适用于合格新制定子规格采用 Epoxylite E 234 树脂及可独立识别的 C 234 固化剂，且实际固化剂标签、供应商记录、批号和车间领用能予以确认的作业。对单独领用的固化剂扣皮称量，并核对库存及可用退料。在 epoxy_insulation_in 中按核实身份记录 E 234 树脂。两组分分别称量后，整套质量可作为核对量。以单一预混配方供货时，仅按实际供应产品记录。

- 选定流：Epoxylite C 234 电气绝缘环氧固化剂
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属记录质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_epoxy_component_issue`
- 来源：elantas-epoxylite-e234-c234, elantas-industrial-motor-epoxy

###### 外购电力（`grid_power_in`）

本行核算分配给所报告核算批次的外购电量。

- 选定流：外购电网电力
- 流属性/单位：净热值 / MJ
- 数量规则：使用实际场址电源的可归属表计电量，纳入相应的实际辅助作业和放行用电份额，并与表计控制总量核对。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

#### 输出

##### 产品流

###### 已完成的代加工服务（`completed_stator_service`）

已识别定子首次验收合格并完成工厂交还时，付费服务完成并确认唯一的参考产出。

- 选定流：对应一个首次验收合格的完整新定子的代加工服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`un-cpc-3-0-notes-2025`

###### 交还验收合格的客户定子（`accepted_stator_transfer`）

工厂交还将整件定子的保管责任移交客户或其指定代理人。

- 选定流：全新固定式工业感应电动机完整定子
- 流属性/单位：质量 / kg
- 数量规则：用与服务计数相同的单件编号记录交还净质量，扣除包装。独立于服务计数，对照成分台账核对质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`un-cpc-3-0-notes-2025`

###### 退回未使用铁芯（`unused_core_return`）

客户未使用铁芯跨越工厂交付边界退回时，依据交接记录核算。

- 选定流：未使用的叠片电工钢定子铁芯
- 流属性/单位：质量 / kg
- 数量规则：使用签收退回客户保管的净质量记录。将未使用铁芯退回与定子合格交付、不合格品交接区分开。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 退回未使用导线（`unused_conductor_return`）

核算通过工厂交付边界实际交还客户的未使用导线。

- 选定流：未使用的漆包铜绕组线
- 流属性/单位：质量 / kg
- 数量规则：使用实际退回的未使用物料净质量，扣除线盘。将退回库存与已加工残余物分别核对。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

##### 废物流

###### 送处理的线材边角料（`wire_offcut_waste`）

纳入作为单独废物流转出的废弃线材边角料。

- 选定流：废弃漆包铜绕组线边角料
- 流属性/单位：质量 / kg
- 数量规则：采用废物称重质量并记录保管责任、承运方、去向和处理方式。有证据证明属于废物时方可作为废物记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 送处理的电工钢残余物（`steel_core_waste`）

纳入分类后转交有据可查的接收方的废弃电工钢铁芯材料。

- 选定流：废弃叠片电工钢铁芯废料
- 流属性/单位：质量 / kg
- 数量规则：使用铁芯废料称重记录和有据可查的处置或回收路线。完整的不合格定子单列，不并入本行。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 送处理的完整不合格品（`discarded_stator_waste`）

追踪离场且有废物处理证据的完整不合格定子。

- 选定流：废弃的不合格完整感应电动机定子
- 流属性/单位：质量 / kg
- 数量规则：使用作为废物转出的完整不合格品净质量。若拆分并分别转出，对各去向称重，原整件仅保留为内部台账记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 送处理的环氧残余物（`epoxy_residual_waste`）

适用于实际分开收集并已移交的未固化电气绝缘环氧废物。记录来源配方，并确认残余物为未混合树脂或已混合但未固化配方。不同废物流分别追踪。可识别的未混合 C 234 固化剂及已固化环氧各有独立废物流。

- 选定流：废弃未固化的电气绝缘环氧树脂
- 流属性/单位：质量 / kg
- 数量规则：采用已识别的实际未固化废物配方的称量质量，记录有据的分类和首个接收方。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 单独废弃的未混合 Epoxylite C 234 固化剂（`discarded_unmixed_c234_hardener`）

适用于仍可识别为未混合 C 234、且实际作为独立废物移交的固化剂。记录实测质量、废物分类、暂存量、实际接收方及路径。组分已混合时，采用实际已混合的未固化废物流。

- 选定流：单独废弃的未混合 Epoxylite C 234 固化剂
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属记录质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_epoxy_component_issue`
- 来源：elantas-epoxylite-e234-c234, ghgp-product-standard-2011

###### 分流收集的已固化电气绝缘环氧残余物（`discarded_cured_epoxy_drips`）

适用于称量后实际分流并按有据路径移交的已固化滴落物或其他独立固态固化环氧。识别来源配方、批号和接收方。完整验收或拒收定子中留存的环氧计入该实物账户，混合废物仍按实际废物流记录。

- 选定流：分流收集的已固化电气绝缘环氧残余物
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属记录质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_epoxy_component_issue`
- 来源：ghgp-product-standard-2011

## 7. 分配与联产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `alloc_plant_load` | 直接计量和共享消耗 | 优先按作业拆分，采用直接计量。对剩余共享负荷，每个实测池采用有记录且具因果依据的物理驱动量，例如稳定共享负荷下实际占用设备的时长。采用同一期间负荷池所有作业的驱动总量，纳入可归属的空载消耗，并使各分配量与实测池总量闭合。披露驱动量、未分配差额、不确定性和可行替代方法的敏感性。 | `ghgp-product-standard-2011` |
| `alloc_custody` | 分别闭合的服务及客户交接量 | 将代加工负荷归入已完成的服务，包括符合范围的失败尝试。已验收实体及未使用库存退回作为非参考的保管交接，客户物料生产仅在关联的客户模型中核算一次。不得按定子售价或实体交接合计质量拆分负荷。 | `un-cpc-3-0-notes-2025`, `ghgp-product-standard-2011` |
| `alloc_residue` | 废物、残余物交接和联产品 | 以实际获准用途或去向证据区分经验证可用的产出、废物和未使用库存。联产品有证据时单独列出，保留称重和接收方证据，先拆分后验证所选因果分配。计算单位服务强度前将有记录的废物处理归属于其路线。避免自动给予废料抵扣、与物料投入相抵或按质量分配负荷给废物。 | `ghgp-product-standard-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_cohort` | `contract_stator_conversion` | 适用性判定与服务完成 | 订单、收费及签署的工厂交接台账 | 场址、作业和单件编号，规格修订版，权属条款和物料所有权，单列加工费及已付发票编号，新件或使用状态，作业尝试，合格放行、验收与交还的编号和日期，不合格或扣留状态 | 将订单、客户物料台账、已支付的单列加工费、签署的放行和交还记录匹配到同一可追溯的完整定子。报告截止前处理重复项和待处置事项。 | item | 每次接收、处置和首次交还 | 声明的交还期间与所有有关作业尝试，包括更早的库存和作业记录 | 一个声明场址与一个定子类别和修订版 | 每参考流 | 订单及权属文件、单列费用证据、客户或其授权代表签署记录、唯一作业和定子核对表 |
| `cp_materials` | `contract_stator_conversion` | 物料和保管交接核对 | 净重和库存台账 | 身份和所有者、物料与单件编号、期初和期末库存及在制品、接收及发出质量、皮重、退回及验收质量、内部回用、废弃量、测量不确定性 | 将经校准的净重及库存变化匹配到同一作业批次。通过可追溯实装记录追踪合格或不合格件所含物料质量，内部回用与跨边界交换分开。 | kg | 每次移动和库存结账 | 核算批次的全部匹配活动及相邻库存截点 | 声明场址内单独记账的作业台账 | 每参考流 | 校准和皮重记录、物料批次与定子核对表、闭合和未解释差额记录 |
| `cp_energy` | `contract_stator_conversion` | 电力和可归属共享负荷 | 供电表与分项作业表计台账 | 时间戳、起止示值、表计编号及单位、场址供电方和地区、作业时段关联、共享池及完整驱动总量、排除的负荷 | 读取经核实的作业表计和按时间连续记录的共享表计，与工厂主表或购电量核对，解释未分配电量、计量时段及换算。 | kWh | 每个测量期间或作业时段及账期结束 | 同一核算批次内的全部加工时段，具同期工厂控制总量 | 实际声明场址及纳入的设备负荷池 | 每参考流 | 表计校准、账单或工厂总表对账、重叠时段核对和分配记录 |
| cp_epoxy_component_issue | contract_stator_conversion | 实际树脂、独立供应的固化剂及实物去向 | 已批准绕组绝缘规格、供应商及批次记录、领用称量与废物台账 | 工单及零件编号、树脂与固化剂标签和批次、匹配规格、现行安全数据表及收料、所有权、去皮领用和可用退库、未混合及已混合的期初期末库存、涂用及固化批次、留存在制品及拒收件、分流废物状态和实际接收方 | 采用实际组分领用重量，并记录采用即用供货配方的情况。厂内追踪配制物至使用、保留库存或首次单独废物移交。分别识别未固化和已固化状态，并保留实际接收方证据。 | kg | 每次收料、领用、退回、固化、库存截点及相关实际移交 | 匹配的已验收及可归属批组作业，包括有记录的返工 | 声明的材料库房、加工工位及经核实的首个废物接收方 | 每参考流 | 供应商标签、匹配规格及安全数据表、经核实的称量或同批数量记录、库存和接收方追溯 |
| `cp_disposition` | `contract_stator_conversion` | 待处置、返工、不合格件、残余物和排放 | 不合格记录、残余物联单及直接排放台账 | 作业或批次编号、日期、处置方式和状态、分流净质量、物料或化合物身份、废物类别和接收方、排放介质和计量基准、待处理数量 | 将重复作业关联至原作业，将转出量与接收方证据匹配，记录待处置和重新开启事件。适用时对直接排放采用实测或经许可的来源记录。 | kg | 每次事件或计量时段 | 所匹配的作业、处置记录及截止日对账 | 声明场址及经核实的转出去向 | 每参考流 | 签署的处置及接收方证据、适用时的许可或实测记录、库存核对及截止说明 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_cohort_count` | `completed_stator_service` | 按场址、订单和单件编号对期间内首次验收合格并交还的符合项去重计数。未解决的待处置件暂不计入分母，保留其作业和负荷，待结案时仅计入一次。重复检验、放行、交还记录和返工不增加计数。 | `cp_cohort`, `cp_disposition` | 核算批次内已完成服务的正数计数 | `un-cpc-3-0-notes-2025` |
| `calc_quantity_intensity` | 所有清单行 | 完成适用的因果分配后，对同一核算批次的每一原子交换求和，再除以已完成服务的正数计数。分子仅计入一次可归属于同一已结案生产批次的早期尝试和最终报废件，包括自身未形成合格件的作业。未匹配及未结案作业单列并与场址总量核对。若没有符合条件的交付结案，保留该批次分子，并报告服务强度不可得。 | `cp_cohort`, `cp_materials`, `cp_energy`, `cp_disposition` | 经核对的每项服务原子交换量 | `ghgp-product-standard-2011` |
| `calc_stock_closure` | 实体物料和定子交接 | 对每种物料，期初库存加接收量应与期末库存、未使用退回、验收件中的物料净量、按客户自有物料交还并有非废物去向记录的不合格件中的物料净量、其他经核实交接、分类废物及有单独证据的损失或排放闭合。在制品计入库存，内部回用只计一次。每项转出只对应一种处置方式，包括作为废物转出的不合格件。以有记录的物料组成核对合格件总净质量，与服务计数分开。调查超出有记录的合并测量不确定性的差额，不使用任意容差。 | `cp_materials`, `cp_disposition`, 验收件记录 | 各物料平衡及剩余差异原因 | `ghgp-product-standard-2011` |
| calc_epoxy_component_balance | 电气绝缘环氧、固化剂及独立残余物 | 将每种实供组分的实测收料及期初库存，与期末库存、可用退料和可归属净耗用量核对。核实各配制批次并追踪验收件或拒收件留存量、暂存配制物、有据的各项处置及独立定量的释放。整套数量或厂内配制批次不重复计入供应。实供产品为单一物料时，按其实际归属实物流核算，不推算组分。各适用交换按 calc_cohort_count 中的正计数归一化。 | cp_epoxy_component_issue, cp_materials, cp_disposition, calc_cohort_count | 各可归属材料或废物的 kg 每完成服务件 | elantas-epoxylite-e234-c234, ghgp-product-standard-2011 |
| `calc_power_control` | `grid_power_in` | 将作业表计和共享份额统一至同一电量基准。直接及分配后纳入的作业、其他作业和已披露差额的合计，应与各时段的场址实测池闭合。核对后的 kWh 按 3.6 MJ 每 kWh 换算一次。 | `cp_energy`, 同期场址记录 | 核验后的电量分子及披露的未分配电量 | `ghgp-product-standard-2011` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_eligibility` | 交易和首次验收 | 两项客户自有物料、交还时仍归客户所有、单列加工费以及声明工厂交付边界上的一个全新合格定子均须有原始记录。 | 订单及所有权条款、分开入库记录、已付发票项目、签署的首次放行、验收和交还记录 |
| `dq_matched_records` | 时间、地理、技术及计量 | 匹配场址、修订版、作业身份、产品类别、交付期间和实际作业时段。保留控制总量、经校准的净重和表计证据、连续的保管交接记录及处理去向。 | 匹配后的来源登记、校准记录、分配分子与分母、不确定性及闭合记录 |
| `dq_missing` | 数量缺口和比较 | 服务计量的分子与分母均须来自场址记录。公开实例未提供适用于本路线的有效数量范围。识别每项缺失或估算的流，说明所用二手背景因子的理由，并记录观测不确定性及影响。数值为零须有未发生的证据。 | 完整性登记、采集值与来源、模型敏感性和未解决缺口 |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `val_gate_proof` | 分类和参考流 | 无法证实全新完整专用定子、客户主要物料、连续权属、单列代加工费或首次验收并工厂交还的，判定不适用。按声明用途及排除条件核验批次范围。 | `un-cpc-3-0-notes-2025`, `un-isic4-2710`, `un-cpc-3-0-46131`, `usitc-hts-8503-2026` |
| `val_count_burden` | 归一化 | 独立从符合条件的交还记录重建唯一的正服务计数，并将分子与同一已结案批次匹配，含可归属的返工和不合格件。确认只有 `completed_stator_service` 是定量参考，实体交接质量另列。 | |
| `val_closure` | 物料及场址电力 | 核查期初和期末库存、称重证据、待处置件及处置记录。核对场址负荷池实测量，在判定完整前披露并调查未解释的库存或电量差额。分别验证实际发生交换、未发生的依据及去向。 | `ghgp-product-standard-2011` |
| val_epoxy_component_fates | 电气绝缘投入、实际去向及有据排放 | 核实实际产品及适用时经批准的配套组分、实物独立领用、库存、固化状态及首个有据接收方。套件、组分及混合物核查只计一次，完整定子或混合废物内的成分不重复作为单独废物。实质性固化释放须依据相容的独立定量数据及实际物种、排口、时段和治理证据识别。 | elantas-epoxylite-e234-c234, ghgp-product-standard-2011 |
| `val_readiness` | 原生交换绑定和下游用途 | 进行 TIDAS 绑定时验证原生流身份、类型及属性与单位的兼容性。物料流身份未解决、必要数量缺失，或权属和分母证据未解决时，将交付物标记为不完整。前景检查本身无法得出完整电动机清单、产品性能、合规或比较结论。 | |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 面向声明的新制工业感应电动机定子的场址特定、工厂门到门代加工服务数据集 |
| downstream_use | 将限定边界的加工纳入客户物料及下游电动机部件模型，保留可追溯的实体保管交接 |
| allowed_use | 对一类有证据、口径一致的定子及一致的服务门槛开展回顾性报告，按首次验收合格并交还的定子计一项服务 |
| excluded_use | 整台电动机、运行能耗、采购受托方自有定子、维修、设计、安全或性能声明、市场平均和不匹配批次的比较 |
| required_metadata | 声明的场址和地理范围、交还日期和批次、权属与收费证据、可追溯身份与规格修订版、物料与能量平衡、计量方法和残余物去向 |
| required_quality_disclosure | 覆盖范围、测量和分配不确定性、返工及不合格件和待处置件处理、容差依据、未发生或缺失的流、背景数据来源和待确认原生身份 |
| update_trigger | 所有权模式、验收交付边界、定子类别、责任场址、电力基准、系统边界或主要残余物处置方式变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc-3-0-notes-2025` | `official_guidance` | 联合国统计司，《产品总分类》第 3.0 版解释性注释，2025 年 6 月 30 日，第 473、482 页，https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 服务子类及第 88 部的外包制造、服务费和所有权条件 |
| `un-isic4-2710` | `official_guidance` | 联合国统计司，《国际标准行业分类》第 4 修订版 2710 类，https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2710 | 电动机制造所属行业活动，本规则限于全新专用定子 |
| `un-cpc-3-0-46131` | `official_guidance` | 联合国统计司，《产品总分类》第 3.0 版 46131 子类，https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/46131 | 专用电动机部件的货物分类依据 |
| `usitc-hts-8503-2026` | `official_guidance` | 美国国际贸易委员会，《美国协调关税表》2026 年第 2 次修订，第 85 章品目 8503，https://learning.usitc.gov/hts-docs/documents/Chapter%2085.pdf | 官方明确列出电动机定子属于电动机部件，仅用于货物范围识别，无服务适用性或税率推断 |
| `cpi-contract-manufacturing` | `extension_guidance` | CPI Manufacturing，合同制造服务，https://consultingpoint-tx.com/services/contract-manufacturing/ | 工业电动机合同制造、定子加工和接受客户供料选项的一手证据 |
| `windtech-custom-stators` | `extension_guidance` | Windtech Inc. 服务介绍中的定制完整定子和定制叠片铁芯，https://www.windtech.com/index.php/services-2/ | 独立一手证据，说明工厂制造和检验完整定制定子，以及允许客户提供叠片 |
| `eriks-actual-rewind-case` | `extension_guidance` | ERIKS，ERIKS Chesterfield 定子重绕案例，https://eriks.co.uk/en/know-how-hub/blogs/engineering-repair-replace/record-rewind-for-ERIKS-Chesterfield/ | 设备在役后实施定子维修的已记录案例，属于排除项 |
| `elantas-industrial-motor-epoxy` | `literature` | [ELANTAS PDG，工业电机，Epoxylite 树脂，第 2–3 页](https://www.elantas.com/fileadmin/elantas/companies/elantas_pgd/products/sales_brochures/elantas_pdg_industrial_motors_brochure__8-12___2_.pdf#page=2) | 制造商确认定子浸渍工艺及不同的电气绝缘产品。实际新制定子适用性依据声明规格。 |
| `elantas-epoxylite-e234-c234` | `literature` | [ELANTAS PDG，Epoxylite E 234 技术数据表 R02，第 2 页，供货材料](https://res.cloudinary.com/eisinc/image/upload/product/elantas-pdg-inc/E234APAIL_Brochure.pdf#page=2) | 制造商编写的数据表将 E 234 树脂及 C 234 固化剂识别为用于电机绕组浸渍的独立供货组分。实际工单应采用匹配的现行供应文件及车间实测。 |
| `ghgp-product-standard-2011` | `standard` | 世界资源研究所及世界可持续发展工商理事会，《温室气体核算体系产品生命周期核算与报告标准》第 6 至 10 章，https://ghgprotocol.org/product-standard | 方法背景，涉及边界证据、前景清单原始记录、一致性及分配优先顺序 |
