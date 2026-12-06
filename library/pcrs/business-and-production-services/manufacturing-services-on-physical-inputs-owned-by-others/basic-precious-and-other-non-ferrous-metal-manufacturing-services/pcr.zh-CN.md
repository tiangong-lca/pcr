---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.basic-precious-and-other-non-ferrous-metal-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 铜精矿制合格阴极铜委托加工服务

## 1. 范围与适用性

本规则适用于在具名、已运行且获许可的一体化工业冶炼和精炼厂，将已声明的常规硫化铜精矿加工为合格电解阴极铜的收费服务。应核实实际加工费结算，并确认铜精矿及其产出始终归委托方所有。服务始于有记录的铜精矿到厂交接，止于约定场址交接点首次验收合格并可交付的阴极铜净质量。参考产品为收费加工服务。进厂铜精矿与验收阴极铜分别作为委托方物料的实物交接记录。[unsd-cpc3-copper-service, fcx-10k-2023]

CPC 3.0 PDF 第 480 页子类 88602 引用第 473 页第 88 部的一般注释。该注释依据实物投入及产出货物的所有权和加工费识别外包制造服务。ISIC 第 4 版 2420 类包括从矿石生产铜，也涵盖其他有色金属生产。本规则覆盖 88602 下更窄的服务范围。排除加工方购入铜精矿或自营销售阴极铜、采矿与选矿、单独冶炼至铜锍或阳极铜、使用外购或另行加工的阳极铜进行单独精炼、仅使用废铜的再生路线、氧化矿浸出—电积路线、以其他有色金属为主产品的路线，以及下游贵金属精炼、铜材及制品生产和交接点以外的运输。即使单独委托的工段属于同一 CPC 子类，也应分别界定其边界。[unsd-cpc3-copper-service, unsd-isic4-2420]

自由港麦克莫兰公司的 10-K 年报说明，自 2023 年 1 月 1 日起，印尼自由港公司由出售铜精矿改为向 PT Smelting 支付冶炼和精炼加工费，并保留全部产出产品的所有权。印度尼西亚能源与矿产资源部确认，既有的格雷西克 PT Smelting 工厂将铜精矿加工为阴极铜，并区分该厂与印尼自由港公司另建的 Manyar 区 JIIPE 场址。印尼总统府记录了 PT Smelting 扩建工程于 2023 年 12 月 14 日启用。环境审批登记列明格雷西克 Manyar 区 Roomo 村的铜冶炼和精炼场址及其 2022 年环境可行性补充审批。上述资料证明该路线和商业安排曾实际存在。建模时应取得对应核算批次组的适用许可及注明日期的合同、结算、批次、平衡和验收证据。[fcx-10k-2023, id-esdm-gresik-2024, id-presidency-pt-smelting-2023, id-klh-pt-smelting-2022]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.basic-precious-and-other-non-ferrous-metal-manufacturing-services |
| classification_refs | 涵盖 CPC 3.0 88602 的较窄范围，以正式分类映射中的接受关系为准。 |
| covered_products | 在同一场址将委托方所有的常规硫化铜精矿一体化加工为首次验收合格且仍归委托方所有的阴极铜的收费服务。 |
| excluded_products | 加工方自有金属、贸易、上游矿石和铜精矿生产、独立冶炼或精炼、纯再生料或氧化矿浸出路线、伴生金属精炼产品和下游铜制品。 |
| representative_product | 有明确委托方、场址、产品牌号及验收点，并有记录的铜精矿至电解阴极铜一体化委托加工服务。 |
| production_route | 铜精矿交接及库存核算、一体化冶炼和电解精炼、可归属的环境控制和返工、阴极铜检验及首次验收。 |
| market_state | 在约定的首次合格阴极铜交接点完成计费加工，尚未运出场址。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 按合同将委托方所有的常规硫化铜精矿加工为合格电解阴极铜。 |
| How much | 场址首次合格交接时，形成 1 千克所声明牌号的验收阴极铜净质量所需的服务。 |
| How well | 符合合同的阴极铜牌号、标准及版本、实物形态和适用的杂质及化验限值。将纳入的每一部分与实测结果和授权验收关联。声明达到 LME A 级时应核实适用的允许成分标准，声明可在交易所交割时还应核实牌号资格。 |
| How long or cycle | 从收料至验收的匹配生产批组，或有可追溯期初和期末结转且已对账的运行区间。 |
| reference_flow_link | copper_toll_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 合格阴极铜委托加工服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 订单及实际加工费结算记录; 原料和产出所有人及实物交接点; 场址及适用许可; 铜精矿来源、批号、水分以及铜、硫化验基准; 加工路线及允许的配料核算依据; 匹配核算批次和库存截止时间; 阴极铜牌号及版本; 检测方法、限值及结果; 首次验收编号、日期与经校准称量的净质量; 共产品和残余物权属、去向及分配 |

PT Smelting 将 Gresik 阴极铜标识为 LME A 级。LME 实物合约列明认可的成分标准，包括 BS EN 1978:2022 Cu-CATH-1。单凭化验结果或品牌声明无法确认某一批次已验收。应采用合同指定版本及批次放行证据。在数据集或可审计关联记录中声明所需限定信息，并报告缺失字段及未确认的流身份。[ptsmelting-quality, lme-copper-physical]

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_net_mass` | copper_toll_service; accepted_cathode_return | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Q 为首次交接时验收合格且未重复计数的各部分正净质量之和。采用经校准的净重记录，或毛重减去对应实测皮重。排除捆扎材料、承载物、游离水、拒收或扣留物和重复放行。Q 采用阴极铜实物净质量，其实测铜质量分数仅用于元素平衡。 |
| `concentrate_bases` | copper_concentrate_in; concentrate_return; 库存 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 分别保存到货状态下的实物质量、干固体质量和含铜量。记录水分是否为湿基、化验是否为干基。逐批换算至一致基准，并保留混合及跨期库存的基准和不确定性。 |
| `purchased_energy` | grid_electricity; natural_gas | 已声明能量或气体物理属性 | kWh, MJ, m3 | 保留表计原始单位及测量时段。需要时按 1 kWh 等于 3.6 MJ 换算一次。将气体体积换算为能量时，应采用对应供应商热值，并说明高位或低位热值及标准状态。 |
| `observed_release` | 逐排口的大气或水污染物 | 质量及实测浓度与体积基准 | kg, mg/Nm3, mg/L | 对同一排口、同一时段且基准一致的浓度和体积进行汇总。保留检出限、标准状态、干湿基和适用的参考氧含量基准，并区分缺测和实测零值。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已声明的常规硫化铜精矿经记录从委托方交由加工方保管，具有明确所有人、批号、产地、实测到货净质量、水分和化验结果。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | CPC 3.0 88602 下，由委托方拥有铜精矿和验收阴极铜的一体化有色金属收费加工服务。 |
| recursive_input_rule | 在前景库存台账中记录场内回用的阳极物料、不合格阴极铜、烟尘、炉渣及其他回流。期初库存的可归属历史负荷仅结转一次，期末库存的相关负荷结转至其后续核算批组。排除来源不可追溯的外部替代含铜物料。 |
| upstream_dataset_requirement | 在委托方货物模型中仅一次关联铜精矿生产和上游运输。单独识别与加工有关的实际外购投入和场外废物处理数据集和交换，且各关联一次。排除已包括同一加工过程的阴极铜数据集。 |
| disclosure | 记录场址、适用审批及许可或排口限值、收料及交接点、加工费和所有权证据、原料路线、牌号、日期与库存截止时间、共用设施及归属、共产品及残余物去向、监测覆盖、不确定性和未解决的流关联。 |

### 保管、运行和排放

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_custody | 委托加工合同及核算批组 | 将签署的订单及委托方所有权条款与实际结算、收料、内部流转和首次交接记录核对。分别记录加工费、实物交接和委托方后续货物销售。排除所有权不可证实、混料无据可查或由加工方购买投料的时段或物料。 | unsd-cpc3-copper-service; fcx-10k-2023 |
| b_integrated | 纳入边界的场址 | 纳入属于核算批组的精矿收料、放行前仓储及搬运、冶炼和精炼、检测及交接准备、内部返工、共用公用工程、污染控制和残余物现场处理。纳入可归属的启停、停机和异常事件负荷，采用实际许可和监测点。阴极铜作业止于首次验收交接，并追踪残余物责任至有记录的排口或移交。 | id-klh-pt-smelting-2022; id-esdm-gresik-2024; ptsmelting-process; jrc-nfm-bref-2017 |
| b_stock_cohort | 铜精矿及中间体库存 | 优先使用可追溯批次或隔离且可审计的生产批组。合同允许同类物料混合时，应保留各合格批次的干质量与化验匹配关系、委托方份额及权属登记、交货权利和按物料状态核对的期初期末库存。只有符合条件的服务及其负荷可独立拆分时，才能从与自营料、纯再生料或不可追溯外部原料混合的工况中提取适用的核算批组。 | fcx-10k-2023; unsd-cpc3-copper-service; jrc-ilcd-lci |
| b_residual_gate | 共产品、残余物和排放 | 以实际批次状态和接收记录为准，将捕集物流追踪至厂内回用、合格转移、外部处理或最终排放。仅将实际进入环境并有受纳介质和证据的部分归为基本流。处理责任只计一次，保留去向或损失不明确的数据缺口。 | ptsmelting-products; jrc-nfm-bref-2017; eu-nfm-bat-2016 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| copper_conversion | 铜精矿至阴极铜一体化委托加工服务 | required | 一个符合条件的运行场址及可归属订单批组，具有第 5 节和第 8 节要求的收料、许可、库存、验收与排口证据。 | foreground | copper_toll_service |

### 过程：铜精矿至阴极铜一体化委托加工服务（`copper_conversion`）

在同一前景单元过程中保留可归属的收料、库存、冶炼、精炼、验收和污染控制记录。内部回用和中间体转移留在辅助台账，并在场址边界内抵销。下列条件性条目分别表示独立物质和去向。其他实测采购投入、包装、废物或污染物应分别记录其身份、单位、数量和去向。第 8 节规定了独立的现场活动数据台账。即使已有实测数量，未经确认的流身份也应保留为未解决项。

#### 输入

##### 产品流

###### 委托方所有的硫化铜精矿（`copper_concentrate_in`）

按到货状态净质量记录每笔交接收料。将单列的干质量、铜硫化验结果和合格库存纳入平衡。此物料交接须与委托方台账对应。

- 选定流：委托方所有的硫化铜精矿
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-copper-service; fcx-10k-2023; ptsmelting-process

###### 电网电力（`grid_electricity`）

以场址购电表和匹配分表时段记录冶炼、精炼、环保设施及可归属待机用电。记录电网地区及电压等级。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-nfm-bref-2017

###### 外购天然气（`natural_gas`）

在可归属天然气跨过边界时记录净外供量，包含核实的门内不燃损失，扣除退回、外转和未耗库存。将实际燃烧与净供量分开核对，保留实测气量、参比条件和热值基准。

- 选定流：外购天然气
- 流属性/单位：能量 / MJ
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-nfm-bref-2017

###### 外购工业氧（`industrial_oxygen`）

按计量或供货及库存记录核算该批组从外购氧中实际领用的质量。现场制氧时核算该供给实际消耗的外部投入。

- 选定流：外购工业氧
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-nfm-bref-2017

###### 管道工业用水（`piped_industrial_water`）

采用可归属于该批组的实测外部工业用水量。回用体积记入场内台账，其他实际用水来源另行记录。

- 选定流：管道工业用水
- 流属性/单位：体积 / m3
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-nfm-bref-2017; eu-nfm-bat-2016

###### 外购硫酸溶液（`refining_acid_purchase`）

当现场耗用外购硫酸溶液时使用。记录实领溶液质量及浓度，场内循环硫酸仅记入内部台账。

- 选定流：外购硫酸溶液
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-nfm-bref-2017

###### 二氧化硅熔剂（`silica_flux`）

若场址使用外购二氧化硅熔剂，记录实际领用批号和质量，并声明化验基准及库存调整。

- 选定流：二氧化硅熔剂
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-nfm-bref-2017

###### 氢氧化钙（`lime_purchase`）

若场址水处理使用氢氧化钙，记录实际领用量。若为浆液，保留供货形态和固体质量分数。

- 选定流：氢氧化钙
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-nfm-bref-2017

###### 钢制捆扎带（`steel_strapping`）

若加工方在验收前使用钢制捆扎带，另计其实际耗用质量，并从阴极铜净质量中扣除。

- 选定流：钢制捆扎带
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：lme-copper-physical

#### 输出

##### 产品流

###### 合格阴极铜委托加工服务（`copper_toll_service`）

以首次验收合格阴极铜净质量表示已交付的收费加工服务，并核对与该批合格放行对应的结算。本参考交换无实物量计入元素平衡。

- 选定流：合格阴极铜委托加工服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-copper-service; fcx-10k-2023; ptsmelting-quality

###### 验收合格的委托方所有电解阴极铜（`accepted_cathode_return`）

按首次授权验收及与服务相同的正值 Q，记录交还委托方的实体阴极铜。核对质量、化验、牌号和放行编号。

- 选定流：验收合格的委托方所有电解阴极铜
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：fcx-10k-2023; ptsmelting-quality; lme-copper-physical

###### 退回的未加工委托方硫化铜精矿（`concentrate_return`）

将未加工可用精矿退回委托方保管时记录其净质量、水分及化验结果。关联进厂批号，排除在 Q 之外。

- 选定流：退回的未加工委托方硫化铜精矿
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-copper-service; fcx-10k-2023

###### 合格硫酸溶液（`acid_transfer`）

仅将已验收合格的外运溶液列为产品，记录溶液质量及化验结果，并追踪权属、去向及委托方或接收方的验收。

- 选定流：合格硫酸溶液
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ptsmelting-products; eu-nfm-bat-2016

###### 合格石膏（`gypsum_transfer`）

仅在有规格、化验、合法状态和接收验收记录时将外运石膏列为产品。记录水分及硫含量的计量基准。

- 选定流：合格石膏
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ptsmelting-products; jrc-nfm-bref-2017

###### 合格铜冶炼炉渣（`slag_product`）

仅对合法状态、指定用途和接收凭证均已证实的合格炉渣批次记录产品转移。逐批记录净质量、化验及所有人。

- 选定流：合格铜冶炼炉渣
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ptsmelting-products; jrc-nfm-bref-2017

###### 合格铜精炼阳极泥（`anode_slime_transfer`）

在实际接收交接点记录已验收的外运含金属阳极泥。核实权属、物态及铜和其他有关元素的化验结果。后续贵金属精炼单列在本服务边界之外。

- 选定流：合格铜精炼阳极泥
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：fcx-10k-2023; ptsmelting-products

###### 合格碲化铜（`copper_telluride_transfer`）

实际移交合格碲化铜时单列，保留实测质量、化验结果、权属和去向。

- 选定流：合格碲化铜
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ptsmelting-products

##### 废物流

###### 送处理的铜冶炼炉渣（`slag_waste`）

采用实际称量的废渣批次，记录水分基准、组成、废物状态凭证和接收处理方式。与销售或内部回用炉渣核对，每部分仅对应一个去向。

- 选定流：送处理的铜冶炼炉渣
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ptsmelting-products; jrc-nfm-bref-2017

###### 送处理的铜冶炼捕集烟尘（`filter_dust_waste`）

按实测质量、化验及接收处理记录核算运出场址的捕集废烟尘。内部返回的烟尘留在库存台账，排放颗粒物另计。

- 选定流：送处理的铜冶炼捕集烟尘
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-nfm-bref-2017; eu-nfm-bat-2016

###### 铜冶炼精炼场址废水处理污泥（`wwtp_sludge`）

采用外运污泥质量、水分、实测成分和经核实的去向。仍留在场内的污泥纳入库存。

- 选定流：铜冶炼精炼场址废水处理污泥
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-nfm-bref-2017; eu-nfm-bat-2016

###### 移交场外处理的工业废水（`industrial_wastewater`）

采用实测转移体积和接收凭证，并追踪污染负荷以关联处理过程，同时与直接排放核对。

- 选定流：移交场外处理的工业废水
- 流属性/单位：体积 / m3
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-nfm-bref-2017; eu-nfm-bat-2016

###### 送处理的不合格阴极铜废物（`rejected_cathode_waste`）

不合格阴极铜批次实际作为废物出厂时使用。保留实测质量、化验及处理证据。厂内返工记内部流转，未验收量排除在 Q 之外。

- 选定流：送处理的不合格阴极铜废物
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-nfm-bref-2017; ptsmelting-quality

##### 基本流

###### 排入室外大气的二氧化硫（`so2_air`）

汇总有证据的各排气筒和另行直接逸散的排放。被捕集的硫及移交共产品所含的硫保留在物料台账。

- 选定流：排入室外大气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-nfm-bref-2017; eu-nfm-bat-2016

###### 以二氧化氮计排入室外大气的氮氧化物（`nox_air`）

采用已声明的二氧化氮当量质量基准核算排口实测记录，并保留原始报告基准。

- 选定流：以二氧化氮计排入室外大气的氮氧化物
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：eu-nfm-bat-2016

###### 排入室外大气的总悬浮颗粒物（`particulate_air`）

按实测类别报告总颗粒物，保留粒径及组分口径。避免将重叠的粒径级分或组分另加至总量。

- 选定流：排入室外大气的总悬浮颗粒物
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-nfm-bref-2017; eu-nfm-bat-2016

###### 排入室外大气的铜（`copper_air`）

按铜组分实测及配对气量核算排放，保留与适用的总颗粒物实测序列的关联。

- 选定流：排入室外大气的铜
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-nfm-bref-2017; eu-nfm-bat-2016

###### 排入室外大气的砷（`arsenic_air`）

按实际排口砷组分的实测值以及基准一致的体积和检出限记录核算。

- 选定流：排入室外大气的砷
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-nfm-bref-2017; eu-nfm-bat-2016

###### 排入室外大气的硫酸雾（`acid_mist_air`）

适用时采用实际硫酸雾排放观测，与二氧化硫数据分开，并记录声明的浓度基准。

- 选定流：排入室外大气的硫酸雾
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：eu-nfm-bat-2016

###### 排入室外大气的化石源二氧化碳（`fossil_co2_air`）

采用实际有证据的化石源二氧化碳排放量。按证据标记燃烧、工艺或两者共用排口，并仅计该排口在匹配时段核实的化石源二氧化碳排放一次。

- 选定流：排入室外大气的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-nfm-bref-2017

###### 排入室外大气的化石源甲烷（`combustion_methane_air`）

采用来自门内实际燃烧源经核实的化石源甲烷质量。有独立证据的未燃气甲烷按源和最终大气出口单独量化，并核对重叠。

- 选定流：排入室外大气的化石源甲烷
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属排放质量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-ap42-natural-gas-combustion-supplement; ipcc-stationary-fuel-2006

###### 燃烧产生且排入室外大气的氧化亚氮（`combustion_nitrous_oxide_air`）

仅对有证据的门内实际燃烧装置计入，须具有适用的物种实测或因子及匹配的工况和控制凭证。

- 选定流：燃烧产生且排入室外大气的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属排放质量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-ap42-natural-gas-combustion-supplement; ipcc-stationary-fuel-2006

###### 排入室外大气的一氧化碳（`combustion_carbon_monoxide_air`）

用实际源记录计入门内已证实燃烧源的实质性一氧化碳。混合排口的覆盖物种实测质量只计一次，具有独立证据时才归属源份额。

- 选定流：排入室外大气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属排放质量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-ap42-natural-gas-combustion-supplement; jrc-nfm-bref-2017

###### 排入地表水的铜（`copper_water`）

采用声明的总铜或溶解铜基准，与最终直接排放的实测体积及实际受纳水体保持一致。

- 选定流：排入地表水的铜
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：eu-nfm-bat-2016

###### 排入地表水的砷（`arsenic_water`）

采用基准一致的砷检测结果及最终直接排放实测体积，保留实际受纳水体及定量限。

- 选定流：排入地表水的砷
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：eu-nfm-bat-2016

###### 排入地表水的硫酸盐（`sulfate_water`）

采用同一排口、同一时段的硫酸盐基准与最终直接排放体积。仅在单独的硫元素平衡中换算为硫质量。

- 选定流：排入地表水的硫酸盐
- 流属性/单位：质量 / kg
- 数量规则：匹配核算批组的归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：eu-nfm-bat-2016

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | 共用场址和公用工程 | 优先依据计量或可审计记录拆分过程。将可识别的验收、搬运、污染控制和回收负荷归于产生这些负荷的作业，包括边界内针对共产品的另行整理。对共用流采用具有因果依据的实测驱动量，如分表作业负荷、处理负荷或经核实的有效运行区间。与场址总量核对分摊结果，并纳入停机和待机时段。 | jrc-ilcd-lci; jrc-nfm-bref-2017 |
| a_material_fates | 硫酸、石膏、炉渣、阳极泥和碲化铜 | 仅在权属、规格、合法状态、数量及实际验收去向有证据时，分别认定委托方物料交接或其他共产品。经营者产品目录用于识别候选产出，逐批定性需另有证据。每一部分仅记录一个去向。返回场内的炉渣和捕集固体属于内部流，合格并被接收的部分按产品转移，送处理的部分按受控废物核算。废物处理负荷归于相关作业及合同约定的责任系统，仅计一次。 | fcx-10k-2023; ptsmelting-products; jrc-nfm-bref-2017; jrc-ilcd-lci |
| a_residual_joint | 剩余联合负荷 | 声明已交付服务的功能和经核实的共功能。未能拆分的负荷应采用有实证的定量物理关系进行分配。仅在研究方法允许且缺乏可支持的物理关系时，采用有记录的替代依据。将加工费和货物价值分别保存。采用经济依据时，应证实其适用性，并以可比基准记录加工费调整、计价点及期间，开展敏感性分析。仅凭全厂销售额、含金属量或硫酸溶液总质量不足以证明因果关系。所有建模功能的分配份额合计为一，并保留未分配的分子值和服务分配份额。 | unsd-cpc3-copper-service; jrc-ilcd-lci |
| a_no_double_count | 委托方货物模型及处理 | 分别保留阴极铜实物交接台账与服务交换记录。在关联的委托方货物模型中仅计入一次加工负荷。归因型清单不计避免生产抵扣。另行进行后果型分析时应披露有关声明，并避免共功能分配、替代及回收或处理抵扣之间的重叠。 | unsd-cpc3-copper-service; fcx-10k-2023; jrc-ilcd-lci |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_toll_title | copper_conversion | 加工费、所有权及交接点 | 合同、结算及保管台账 | 加工方、委托方、所有人、场址、订单、计费依据及结算编号、生效日期、产品所有权、混料与交还条款、收料及交接编号 | 将签署的合同及脱敏付款凭证、加工发票加结算分录或等效的已结清对账凭证与流转台账复核 | 记录 | 每个订单、每次结算及变更 | 收料、在库期间及验收时适用的条款 | 具名场址及委托订单 | 关联订单、批次、放行及结算编号。将自营业务的时段或物流单列。 | 合同条款、入账发票及结算记录、交接签章和可审计委托方台账 |
| cp_concentrate_stock | copper_conversion | 原料、中间库存、配料及返工 | 地磅、化验及库存台账 | 批次、所有人、产地、时间戳、毛重和皮重或净重、水分及化验方法、基准和结果、混料组成、铜和硫及有关金属化验、移动类型、库存状态、来源和去向编号 | 按批次或有记录的均一分组匹配经校准的称量与代表性样品化验，并核实实物盘点或有依据的估算 | kg 和质量分数 | 每次收料、转移和检测序列，并在期初期末盘点 | 同一批组，包括结转和期末库存截止时间 | 委托方库存及一体化场址库存、在制品和返工 | 按物料状态核对批次和不同所有人的干质量及元素质量。抵销成对的内部流转，并保留历史可归属负荷。 | 称量校准、样品交接链、实验室及平行样记录、盘点、交货权利和库存对账 |
| cp_first_acceptance | copper_conversion | 首次验收合格阴极铜净质量 Q | 称量、检验和放行台账 | 放行及分件编号、母子批号关联、采样方法及结果、牌号及版本、物态、授权、时间、净质量或毛重和皮重、扣留及复验 | 在发运前将校准的称量记录及相应皮重与分析证明或等效检验及经授权的首次场址交接相匹配 | kg | 每一部分、每次复验和交接 | 匹配批次的首次合格放行，含可追溯的先期作业 | 声明的一体化场址、牌号及交接点 | 每一合格实物部分计入一次，排除扣留、未获验收的拒收部分和重复放行。 | 称量证据、化验单或等效检验、签署的放行记录及委托方收货或验收凭证 |
| cp_supplies | copper_conversion | 外购能源、水和其他投入 | 供货、表计和用量台账 | 仪表或物料编号、来源和电压等级或燃料基准、时段、期初期末读数或库存、领用量、校准、使用对象及驱动量、缺测和停机 | 用分表数据、实际耗用和库存调整核对边界账单及收据。以实测驱动量和运行状态台账核实共用表计归属。 | 按物料记录 kWh、MJ、m3 或 kg | 每个表计时段、每次交付、领用和库存截止时点 | 匹配批组的所有适用运行状态，包括污染控制和可归属返工 | 一体化场址计量支路及外部供应点 | 分供应品种汇总直接及可核实的分摊数量，并与总表或总供货量对账。 | 仪表校准、分组表计对账、交货凭证、领用记录及不确定性估计 |
| cp_coproducts_fates | copper_conversion | 附带产出、废物及不明去向 | 残余物、化验和交接台账 | 分件编号、来源批次、物态、实测净质量或体积及其基准、组成、合法状态、权属、接收人、日期、去向及处理 | 将称量的外运物流与验收凭证或废物联单及处理回执对应。将回用量关联至库存流转，记录异常事件。 | kg 或 m3 以及质量分数 | 每批次、每次转移和库存截止时点 | 同一归属期间，包括先前残余物处理的后续证明 | 场址回收设施、废物库存及首次有证据的去向 | 按统一元素基准对每部分仅认定一个去向，并记录尚未解决的问题。 | 化验、销售或移交及有资质的废物记录、接收凭证、事件记录和库存对账 |
| cp_air | copper_conversion | 有组织及逸散大气直接排放 | 监测时段及异常台账 | 排口及源、污染物、浓度或质量速率、气体体积或流量、采样时长、干湿基和标准状态、氧含量基准、检出限、覆盖、运行时间、逸散及旁路状态 | 对各时段匹配浓度与有效气量或经核实的直接质量速率。分别记录启停、异常排放以及针对缺测的有依据时段加权估计。 | mg/Nm3、Nm3、kg/h 或 kg | 有效计量时段、代表性检测或事件 | 匹配运行区间，包括停机、污染控制及旁路时段 | 实际纳入的烟囱及逸散源，包括制酸与精炼环保设施 | 对各污染物按基准兼容的测量值和相互独立的源积分，排除重复的排气筒、捕集量及逸散记录。 | 适用监测方案、仪器与实验室质量保证、缺测记录及支持性估算出处 |
| cp_device_firing | copper_conversion | 实际耗燃料设备及大气排放覆盖 | 校准供气及支路表计、流程图、设备运行和排放记录 | 冶炼、精炼或辅助设备及排口标识、实际技术和物料或供热作用、燃料气质、参比状态和热值、燃烧时段及负荷、启停、退回、旁通和吹扫、未燃去向、回收热流、污染物监测及控制覆盖 | 根据实际装置、供应和运行证据对照配对的燃烧量与外部供量。分开记录工艺尾气、内部回流、回收或外供热，以及有证据的混合排口。核对共享设施及接收方。 | 参比状态 m3、kg、MJ 及 kg 污染物 | 每个实际燃烧及出口时段或状态变化 | 同批组及可归属启停、待机和处理时段 | 现场实际有燃料设备和连接的大气出口 | 各设备及出口的净供量、实耗燃料、不燃流和未重复污染物量 | 仪表、燃料规格、运行与控制、覆盖和分摊凭证 |
| cp_water | copper_conversion | 直接排放废水及转移处理废水 | 排放、采样及去向台账 | 进水、排口编号、受纳方、时间和实测体积、污染物及分析级分、浓度、检出限、独立转移、循环或蓄存变化 | 按排口和时段将监测浓度与最终出水实测体积匹配。场外处理移交单独与接收记录核对。 | m3、mg/L 或 kg | 计量时段、采样及每次单独移交 | 同一核算批组，包括因作业产生的径流或异常排放 | 场址水边界及实际环境受纳方或外部处理入口 | 核对覆盖后，分开汇总各直接排放污染物质量及受控转移废水量。 | 样品交接记录、排放测量、质保及校准仪表、事件或转移凭证 |
| cp_shared_load | copper_conversion | 拆分、归属及联合负荷 | 作业及评估台账 | 直接及共用仪表、作业、使用对象和工况、驱动量观测和份额、产品或服务功能、所用价值和不确定性 | 将各时段驱动量与实测平衡和有证据的共功能相匹配，按实际去向复核剩余分配。 | 原计量单位、份额或有依据的货币基准 | 各归属时段及共产品事件 | 同一核算批组，使用价值时采用相同市场期间 | 对应表组或单元作业及所分配功能 | 核对所有使用对象的份额和总量，保留未经分配的原始清单。 | 仪表及分母证据、计算复核和敏感性证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_first_acceptance | copper_toll_service; accepted_cathode_return | 按第 4 节汇总不重复的首次验收净质量，得 Q，单位 kg。Q 必须大于零。服务参考量为 1 千克参考流，配套实物交还量为 Q / Q，且不进行分配。分别保留两项记录，实物质量仅计一次。 | cp_toll_title; cp_first_acceptance | Q、参考服务量及对应阴极铜实物转移量 | fcx-10k-2023; ptsmelting-quality; lme-copper-physical |
| c_dry_assay | 投料、退料、库存及共产品化验 | 对各采用湿基含水率的批次，干质量为到货状态净质量乘以（1 减湿基水分质量分数）。铜、硫或其他元素的含量为与化验基准相同的实物质量乘以相应元素质量分数。计算前将化验百分数转换为分数。保留各库存状态或获准混料独立测得的水分及不确定性。 | cp_concentrate_stock; cp_coproducts_fates; cp_first_acceptance | 分列实物质量、干固体质量和元素含量 | ptsmelting-process; jrc-ilcd-lci |
| c_balance | 批组的铜、硫平衡 | 分别对铜、硫元素质量核对外部投入加期初库存与验收阴极铜、未用退料、出厂共产品、受控废物、已观测排放及期末库存之和。按有证据的组成及相应因子，将实测化合物浓度或化验结果换算为相应元素。抵销内部流转，排除服务量。保留不明差异和测量不确定性，不将不明差异归入大气或水体。 | cp_concentrate_stock; cp_first_acceptance; cp_coproducts_fates; cp_supplies; cp_air; cp_water | 各元素的核算差额及相对于声明的测量和库存不确定性的核对结果 | jrc-nfm-bref-2017; eu-nfm-bat-2016; jrc-ilcd-lci |
| c_fuel_burn | 实际门内冶炼、精炼或配套装置 | 按装置及有效点火时段核对净供量和实际耗燃量。仅在有证据的活动燃烧时段并核清表后旁通、吹扫、退回、泄漏及存量或其他非燃路径后，将设备燃料读数用于实际燃烧量。将未燃损失按其实际终端去向核算。使用匹配终端排放实测，或以真实燃烧量乘与燃料、装置、运行及控制状态兼容的物种因子。确认参比状态、热值及因子基准。仅以实际配对的燃料或工艺碳与去向证据核算已释放的化石二氧化碳。硫化物放热、工艺硫和金属烟尘按工艺流追溯，回收热按实际来源追溯。外供燃料与外购热上游各计一次。 | cp_device_firing; cp_supplies; cp_air; cp_shared_load | 各装置实际燃烧、非燃去向和直排核对结果 | jrc-nfm-bref-2017; epa-ap42-natural-gas-combustion-supplement; ipcc-stationary-fuel-2006 |
| c_outlet_mass | 大气和水体直接排放 | 对已观测时段汇总匹配的浓度与累计体积的乘积。以 mg/Nm3 乘以 Nm3 后除以 10^6 得 kg，以 mg/L 乘以 m3 后除以 10^3 得 kg。流量和浓度采用同一条件和兼容的氧含量基准，或对直接质量速率按实测时长积分。保留估算及未测量部分的覆盖。对同一物种、出口和时段的工艺与燃烧联合实测量仅计一次，或使用有证据且互不重叠的分项。对混合碳源仅以核实的化石分量计入化石二氧化碳。单独追踪制酸分流、旁通和颗粒物或金属捕集的终端，核对其他实测或计算排放。 | cp_air; cp_water; c_fuel_burn | 分排放源、介质及覆盖时段的污染物质量 | jrc-nfm-bref-2017; eu-nfm-bat-2016 |
| c_shared_assignment | 投入、排放与共功能 | 优先归属直接测得的数量。将各剩余共用时段的数量乘以有依据的使用对象份额后，加到直接测得的数量。对须分配至共功能的清单，将有依据的功能份额一次性作用于剩余联合负荷。保留未分配的实物交接和各去向数量用于物料对账。 | cp_supplies; cp_shared_load; cp_air; cp_water; cp_coproducts_fates | 各交换的可归属分子值 A_i 及经核对的总量 | jrc-ilcd-lci; jrc-nfm-bref-2017 |
| c_exchange_basis | 所有清单行 | 每项可归属量 A_i 除以同一正值验收量 Q，Q 以 kg 计。可追溯期初库存负荷只结转一次，期末库存归入其后续批组。将每千克未分配的实物交接和去向记录与已分配加工负荷一并保存。 | cp_first_acceptance; cp_concentrate_stock; cp_supplies; cp_coproducts_fates; cp_air; cp_water; cp_shared_load; cp_device_firing; c_fuel_burn | 每 1 千克参考流的交换量及可审计的交接、库存和去向对账 | unsd-cpc3-copper-service; fcx-10k-2023; jrc-ilcd-lci |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_site_title | 路线、场址及订单 | 核实建模期的实际服务结算、持续所有权、一体化场址范围及适用许可。将同期物料和订单证据与放行记录匹配。 | 合同及结算、许可文件、交接和放行记录 |
| dq_cathode_release | 参考质量及牌号 | 核对牌号要求、实测化验值、验收物态及其他适用合同限值。关联每次首次验收、经校准的净重和对应皮重。对重复、拆分、合并及复验的各部分完成核对后再汇总 Q。 | 标准和版本、质量证明或检验、签署的验收、称量和交叉核对记录 |
| dq_stock_metals | 核算批组连续性及平衡 | 按一致的湿、干和元素基准比较实测结果，含跨库存截止点的硫、铜。记录库存及化验不确定性，解释显著残差，保留不明项及其性质和潜在重要性供审查。 | 核对后的库存和化验台账、不确定性及签署的库存交接记录 |
| dq_monitoring | 计量与场址排放 | 核对供应、用量、表计和排放覆盖。报告观测完整度并分列估算或未覆盖时段、检出限、气体标准化方式、逸散源以及直接排放和受控转移的水去向。 | 监测和接收记录、校准、数量对账及缺口处理记录 |
| dq_fate_and_links | 附带产出、废物、分配和原生数据 | 核对相互排斥的实际去向与有依据的分配。对每个原生数据包清单行和参考流使用经核实的独立交换身份及兼容单位支持。明确缺失的场址数据或原生身份。公开来源不提供可移用的清单范围或默认加工费和产率。 | 验收证明、废物和排放记录、分配敏感性、经核实的身份和数据缺口台账 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | 投料、所有权及加工费 | 要求合格精矿和获许可的一体化场址、符合要求的订单、实际加工费及持续的委托方所有权。标记无据混料、加工方自营流及边界外上下游或单独加工。 | unsd-cpc3-copper-service; unsd-isic4-2420; fcx-10k-2023; id-klh-pt-smelting-2022 |
| v_reference | copper_toll_service; accepted_cathode_return | 核对一个正值的匹配 Q、1 千克服务参考量及匹配的实际实物验收。核对放行及检测证据、扣除皮重并排除扣留及重复数量。服务与实物交接分别具备相应建模角色，声明原生身份时分别核实。 | fcx-10k-2023; ptsmelting-quality; lme-copper-physical |
| v_stock_balance | 库存、残余物及直接排放 | 依相容的元素质量和有记录的不确定性，对照收料与期初结转，以及产出、排放及期末结存。标记不可能的数量、重复记入的退回量或库存负荷，以及不明确的去向。观测无法证实去向的差额须报告为未解决。 | jrc-nfm-bref-2017; eu-nfm-bat-2016; ptsmelting-products |
| v_coverage | 数量、监测及分配 | 检查分子和 Q 是否对应同一时段及库存批组，并核查仪表及采样覆盖、实际去向、缺口处理、分配和数据及流关联的有效性。区分已完成与跳过的检查，报告发现及剩余不确定性。有实质记录缺失、计量不兼容或共产品抵扣重复时，判定完整数据集声明不成立。 | jrc-nfm-bref-2017; eu-nfm-bat-2016; jrc-ilcd-lci |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 场址特定的门到门单元过程，按每千克首次验收的阴极铜计量收费转换服务。相关证据及身份经核实后可作为二级数据使用。 |
| downstream_use | 在匹配的委托方铜精矿至阴极铜货物模型中计入一次加工服务。分别保留实物交接核算、附带产出和废物去向，且仅一次关联委托方上游铜精矿链。 |
| allowed_use | 声明的加工方、场址、加工费和权属条款、投料路线、牌号、验收点、报告期、归属方式及监测覆盖。 |
| excluded_use | 自营阴极铜、上游采矿或选矿、纯再生料加工、独立冶炼或精炼、下游货物、用工厂平均数作为默认值，或超出证据范围的牌号、环保许可或 LCA 核证声明。 |
| required_metadata | 场址和许可时段、委托方所有权和结算证据、批次身份及实测质量基准、混配及库存方法、等级和放行、Q、关联交换、实际去向、记录及分配方法。 |
| required_quality_disclosure | 采样、仪表及地磅覆盖，缺口及估算比重，不确定性和平衡差额，数据及流身份缺口，残余物合法状态和有记录的终点，以及可核实记录的保密条件。 |
| update_trigger | 商业权属、场址或许可范围、投料路线或混料资格、牌号或验收方法、来源或去向、计量边界、共用负荷计量方法或原生映射变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-copper-service | official_guidance | [联合国统计司，CPC 3.0 解释性注释，2025 年 6 月 30 日，PDF 第 473 页和第 480 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 部的实物投入所有权及加工费判据，以及子类 88602。 |
| unsd-isic4-2420 | official_guidance | [联合国统计司，ISIC 第 4 版第 2420 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2420) | 范围较广的基本有色金属制造活动包含从矿石生产铜。 |
| fcx-10k-2023 | literature | [自由港麦克莫兰，2023 年 SEC 10-K 年报，冶炼设施章节及附注 3](https://www.sec.gov/Archives/edgar/data/831259/000083125924000011/fcx-20231231.htm) | 2023 年 1 月 1 日实际改由 PT Smelting 提供收费的一体化加工服务，印尼自由港保留所有权，以及历史厂址和阴极铜产出背景。 |
| id-esdm-gresik-2024 | official_guidance | [印尼能源和矿产资源部，2024 年 5 月冶炼厂访问](https://www.esdm.go.id/id/media-center/arsip-berita/mei-2024-wapres-ri-optimis-smelter-pt-freeport-mulai-beroperasi) | 独立证实格雷西克既有 PT Smelting 场址的精矿至阴极铜路线、另建的 Manyar 区 JIIPE 场址及当时阳极泥的去向。 |
| id-presidency-pt-smelting-2023 | official_guidance | [印尼总统府秘书处，2023 年 12 月 14 日 PT Smelting 扩建](https://presidenri.go.id/siaran-pers/resmikan-ekspansi-pt-smelting-presiden-jokowi-tingkatkan-kapasitas-produksi-dan-nilai-tambah/amp/) | 既有场址扩建启用的日期及地点。 |
| id-klh-pt-smelting-2022 | official_guidance | [印尼环境主管机关审批登记，第 445 项，SK.792/MENLHK/SETJEN/PLA.4/7/2022，2022 年 7 月 28 日](https://statistik.kemenlh.go.id/dataset/eyJpdiI6ImxIV1RRdVhDb3YwMWRPKzhuZGpDSmc9PSIsInZhbHVlIjoiTHRCL21TVVJKL0daUmxSb0VsWUdOcFkrajdWZlk1TThITVNNZkQyc29Zbz0iLCJtYWMiOiJkMDdiMTFhNjIxOTMzMDM0ZWZlMDQxMWJlZjBhNmQ5ZjY2ZTJhMDViOGI0OTBmNGU4M2YzZjAyZTQyMjVkMWE3IiwidGFnIjoiIn0%3D?type=priority) | 格雷西克 Manyar 区 Roomo 村铜冶炼和精炼一体化场址历史环境可行性补充审批。 |
| ptsmelting-process | literature | [PT Smelting，格雷西克冶炼及精炼厂流程概况](https://www.ptsmelting.com/process) | 经营方对一体化场址范围及污染控制接口的证据。 |
| ptsmelting-products | literature | [PT Smelting，产品目录](https://www.ptsmelting.com/daftar-produk) | 场址产品和附带产出实例，用于识别及核查去向。 |
| ptsmelting-quality | literature | [PT Smelting，质量保证](https://www.ptsmelting.com/quality-assurance) | Gresik 阴极铜 A 级背景及经营方质量证据。 |
| lme-copper-physical | standard | [伦敦金属交易所，铜合约规格的实物部分](https://www.lme.com/en/metals/non-ferrous/lme-copper/contract-specifications) | 适用的 A 级铜声明所依据的阴极形态及成分标准。 |
| epa-ap42-natural-gas-combustion-supplement | official_guidance | [美国 EPA AP-42 §1.4 天然气燃烧](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf)，§§1.4.2–1.4.4 及表 1.4-1 和 1.4-2 | 仅支持与实际燃料、设备及工况匹配的条件性燃烧物种及控制证据，工艺烟气单独核实。 |
| ipcc-stationary-fuel-2006 | official_guidance | [IPCC 2006 年指南第 2 卷第 2 章固定燃烧](https://archive.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf)，第 2.3.1 节及公式 2.3 | 实际燃烧量与匹配技术的温室气体核算。 |
| jrc-nfm-bref-2017 | official_guidance | [欧盟委员会联合研究中心，有色金属工业最佳可行技术参考文件，2017 年，第 3.1.1.1.1、3.2 节和第 11 章](https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2020-01/JRC107041_NFM_bref2017.pdf#page=247) | 铜行业公用工程、大气排放、废水和残余物的环境计量参考。 |
| eu-nfm-bat-2016 | official_guidance | [欧盟委员会实施决定（EU）2016/1032，BAT 10、12、16 及铜行业章节](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32016D1032) | 大气水体监测、硫捕集与实际排放的环境参考，以建模场址许可和实测为准。 |
| jrc-ilcd-lci | method_factor | [欧盟委员会联合研究中心，ILCD 生命周期评价一般指南，2010 年，第 6.5 节和第 7.9 节](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | 归因型清单、过程拆分、分配、数据质量和对账的一般原则。 |
