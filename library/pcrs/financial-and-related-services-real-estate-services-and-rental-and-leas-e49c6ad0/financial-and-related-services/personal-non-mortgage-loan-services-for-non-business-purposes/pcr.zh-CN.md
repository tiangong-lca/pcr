---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.personal-non-mortgage-loan-services-for-non-business-purposes
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 英国无担保个人债务整合贷款发放服务

## 1. 范围与适用性

本 PCR 适用于英国贷款人发放一笔用于整合既有消费债务的书面固定期限无担保个人贷款，并完成放款对账。始发贷款人直接向至少一个既有消费债权人付款。如贷款记录证明款项确已入账抵偿该机构自身一个单独可识别的既有消费账户，该笔款项也属于债权人付款。同一合同下有据可查的借款人收款并入同一次发放。每份原始贷款合同经实际放款并对账后只计一次。 [来源：`unsd-cpc3-personal-nonmortgage` `fos-natwest-consolidation` `fos-halifax-consolidation`]

CPC 3.0 子类 71133 涵盖固定或灵活期限的有担保及无担保个人非抵押贷款，以及授信额度服务。本 PCR 的供给路线更窄。排除房产抵押及其他有担保信贷、经营或用途未证实的贷款、循环信用或透支、信用卡贷款和商户销售融资、款项仅付借款人的贷款、单纯转介或经纪、既有贷款的续期及转让，以及投资或资产组合运营。按期还款、放款结项后的账户管理及后续申诉办理属于独立活动。 [来源：`unsd-cpc3-personal-nonmortgage` `fos-halifax-consolidation`]

英国金融申诉专员服务机构在 DRN-4676292 记录了一笔 NatWest 固定期限个人债务整合贷款，贷款人的交易记录证实款项直接付给多个既有债权人。另一项 DRN-5698257 记录了苏格兰银行以 Halifax 名义实际发放固定金额整合贷款，贷款人直接结清该机构的既有消费信用卡余额，并把余下款项付给借款人。借款人其后向另一债权人付款是独立事项。两家机构的现行公开指南各自说明无担保整合贷款的产品机制。实际研究须以签署合同及匹配的放款、确认和对账记录认定无担保、固定期限及履行状态。公开个案不提供完整的历史研究记录或实物清单数量。 [来源：`fos-natwest-consolidation` `fos-halifax-consolidation` `natwest-unsecured-product` `halifax-unsecured-product`]

## 2. 产品类别身份

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.personal-non-mortgage-loan-services-for-non-business-purposes |
| classification_refs | CPC 3.0 71133，较窄范围 |
| covered_products | 英国实际发放并对账的固定期限无担保个人债务整合贷款，由贷款人实际直接清偿至少一项既有消费债务 |
| excluded_products | 抵押及其他有担保贷款、经营和用途不明贷款、循环信贷、信用卡贷款、商户信贷、仅向借款人付款、单纯转介、存量信贷续期或转让、独立贷后服务及投资 |
| representative_product | 以唯一原始无担保个人贷款合同为基础、实际向债权人直接付款并完成对账的一次发放 |
| production_route | 记录申请受理 → 确认已签发合同 → 执行并确认放款 → 完成结项对账及记录移交 |
| market_state | 贷款人原始发放、实际付款且已对账的个人债务整合贷款 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 发放一笔英国固定期限无担保个人债务整合贷款，由贷款人直接向既有消费债权人付款并完成放款对账 |
| How much | 每份唯一已签署合同完成的一次贷款发放 |
| How well | 核对签署的原始固定期限合同、无担保和消费用途条款、实际放款、收款人入账或同等收讫证据，以及结项对账。 |
| How long or cycle | 从有记录的受理开始，至完成放款对账和移交。纳入应归属发放环节的修正并区分独立贷后活动。 |
| reference_flow_link | `completed_origination` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 贷款人直接清偿既有消费债务并完成对账的一次英国固定期限无担保个人债务整合贷款发放 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 编码的始发机构和合同, 始发贷款人和消费者角色, 固定期限及无担保, 既有消费债务用途, 贷款人直付收款方和入账证据, 同笔发放的借款人收款如有, 结项对账及修正状态, 研究期及业务覆盖地区, 作业和供应商覆盖 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_origination` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 按 cp_origination 对每份已签署、实际付款且已对账的唯一合格合同计 1 Item(s)。指令、付款批次、收款方、冲回及再付款均不增加产出。 |
| `measure_resources` | 前景资源 | 按实际交换确认的属性 | 匹配的原生单位 | 保留原始资源单位和有据的换算。区分供应商服务小时、员工工时及电量。资金金额仅用于对账，不用于计量参考流或任何实物交换。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 贷款人对拟提供的英国固定期限无担保个人整合贷款已登记受理，并识别由贷款人直接付款的至少一项既有消费债务 |
| starting_condition_role | foreground_start |
| product_classification_scope | 始发贷款人实际提供的英国固定期限无担保个人债务整合贷款，包含至少一项贷款人直接清偿的既有消费债务，至发放对账结项 |
| recursive_input_rule | 将既有债务及信贷安排作为起始条件。追踪受理发放、实际放款及对账所耗用的资源，包括可核实的直接相关外购支持。 |
| upstream_dataset_requirement | 以实物单位、地区、期间及覆盖匹配实际能源、设备生产或报废、托管计算工作量、外购付款支持、耗材及处理。 |
| disclosure | 说明发放活动起点和结项、编码角色、收款路线、实际修正及对账状态、观察窗口、设备及外购覆盖，以及与贷后服务的划分。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `include_originator_activity` | 纳入始发贷款人实际的申请受理和合同作业、签发、执行范围内付款、收款确认、对账结项和直接相关移交。纳入可归属上述阶段的实际供应商作业。债权人收款用于认定履行。外部清算付款支持只纳入始发贷款人已采购且有据可查的相关活动，并明确供应商覆盖。 | `fos-natwest-consolidation` `fos-halifax-consolidation` `ghgp-product-standard` |
| `separate_receipt_and_servicing` | 以匹配的入账或同等证据认定债权人实际收到款项。记录同一合同下有据的借款人收款，并归入同一次发放。借款人自行付款、旧信贷账户运营、后续按期还款及贷后管理、申诉办理、资产组合转让、本金和利息均在实物边界之外。 | `fos-natwest-consolidation` `fos-halifax-consolidation` `ghgp-product-standard` |
| `trace_closeout_and_retry` | 将重试、再付款以及与发放相关的退回或修正关联至原合同。只有截至所声明的结项截止点已解决重大放款差异的案例计作完成。全部冲回、取消、未出款和存在重大未解决差异的案例不产生合格产出。将可比的已终止未完成作业耗用的资源在相关闭合批次中计入一次。截止点后知悉的重大修正须关联原合同，并披露其对修订后对账和计数的影响。 | `fos-natwest-consolidation` `fos-halifax-consolidation` `ghgp-product-standard` |

## 6. 过程清单结构

在可计量的情况下，将贷款人实际发放作业细分为申请与合同、放款及确认、对账及移交。实测公用设施、设备生产和报废、外购付款或计算支持、耗材及废物分别建立原子交换。重大作业差旅或外部服务仅在范围和实物活动因子相容且有据时纳入。使用去标识化记录以编码关联案例和作业地区。所放资金、付款金额、贷款及旧账户余额、费用、资产及借款人和债权人账户日常运营均在实物清单之外。只有实际查明且交换和环境介质均有据的前景基本流才入清单。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| personal_consolidation_origination | 发放无担保个人债务整合贷款并完成放款及对账 | required | 已匹配签署的原始固定期限合同、实际执行并确认的贷款人直接清偿及结项对账 | foreground_production | 每参考流 |

### 过程：发放无担保个人债务整合贷款并完成放款及对账（`personal_consolidation_origination`）

#### 输入

##### 产品流

###### 可归属的电网供电（`office_electricity`）

纳入可归属贷款发放各阶段的实测工作场所和终端用电，核对电表计量及供应商覆盖重叠。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：由 cp_electricity 取得每参考流可归属的实测电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-standard`

###### 可归属的笔记本电脑生产（`laptop_production`）

纳入实际用于本范围的贷款人设备生产份额。有证据时另行追踪设备报废处理。

- 选定流：笔记本电脑生产
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_devices 取得每参考流可归属的笔记本电脑生产当量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_devices`
- 来源：`ghgp-product-standard`

###### 外购托管计算工作量（`hosted_computing`）

当供应商记录相容的服务小时及电力、设备和网络覆盖时，纳入实际可归属的托管工作量。

- 选定流：托管计算服务
- 流属性/单位：时间 / h
- 数量规则：由 cp_supplier 按供应商已核实的工作量单位取得每参考流可归属的实测服务小时。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`ghgp-product-standard`

###### 可归属的办公用纸（`office_paper`）

纳入实际消耗于发放和对账合格作业的纸张质量。将实际使用与一般采购区分。

- 选定流：办公用纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流可归属的纸张质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 一次完成对账的个人债务整合贷款发放（`completed_origination`）

对实际确认有合格债权人付款、已完成放款对账的唯一签署合同计数。将相关付款和修正记录追溯至该合同。

- 选定流：贷款人直接清偿既有消费债务并完成对账的一次英国固定期限无担保个人债务整合贷款发放
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_origination`
- 来源：`unsd-cpc3-personal-nonmortgage` `fos-natwest-consolidation` `fos-halifax-consolidation`

##### 废物流

###### 单独收集的办公废纸（`office_paper_waste`）

纳入有实际移交及处理证据且可归属的单独收集废纸。另行识别其他实际废物及其处理途径。

- 选定流：单独收集的办公废纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流可归属的废纸质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghgp-product-standard`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `subdivide_originator_work` | 将直接实测的活动首先归属匹配的发放阶段。区分独立获客、贷后管理、资产组合运营及无关产品。对不可避免的共用资源池，使用与交换有因果关系的实测工作量、设备使用时间、员工工时或面积乘时间。按实测总量核对不重叠分配份额并披露未分配量。 | `ghgp-product-standard` |
| `deduplicate_counterparty_activity` | 核对办公用电、设备使用及供应商覆盖。已确认的向债权人付款、借款人收款及结项文档均归入同一产出。外部作业仅纳入始发贷款人采购的、与发放直接相关且有据的部分，排除债权人账户日常运营。不得以本金、费用、余额、利息或付款金额分配实物交换。 | `fos-natwest-consolidation` `fos-halifax-consolidation` `ghgp-product-standard` |
| `align_pool_and_outputs` | 对资源池和完成合同数采用相同发放路线和资源边界。可比的已终止未完成作业及发放修正各纳入一次。作业或阶段跨报告期时按原合同关联，在汇总前核对时间差。 | `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_origination | personal_consolidation_origination | completed_origination | 发放档案、已签署合同及关联放款和结项记录 | 编码的贷款人及合同、消费用途及担保条件、固定期限和签发状态、匹配且已执行的付款指令及标识、收款方及当事方角色、入账状态、同笔借款人收款如有、退回、修正、对账状态和截止点 | 将签署条款及付款指令与贷款人实际放款和债权人入账或同等收讫确认相匹配。核对全部应付款项和最终状态，模型不纳入个人身份及货币金额。按始发贷款人和合同去重。 | Item(s) | 每次发放及结项状态变动 | 从申请受理至放款结项对账及声明的修正截止点 | 英国贷款范围及有据的始发贷款人作业地区 | 每参考流 | 已签署合同、关联的付款指令和执行记录及收讫或入账记录、结项对账和已归档的修正证据 |
| cp_electricity | personal_consolidation_origination | office_electricity | 实测用电及作业记录 | 电网地区和电压、读数间隔、观测 kWh、专用负荷、不重叠的共用作业量、供应商覆盖 | 将电表读数链接到有记录的发放活动。以核实的资源驱动量分配剩余资源池前，按需扣除已独立计量的下级负荷。 | kWh | 每个计量或作业期 | 实际可归属贷款发放活动期 | 纳入的办公和远程作业地区 | 每参考流 | 电表读数、覆盖清单、作业日志及分配平衡 |
| cp_devices | personal_consolidation_origination | laptop_production | 设备资产及使用记录 | 设备类别、实际合格使用量及匹配总使用量、生产覆盖、有据的使用寿命及处理覆盖 | 匹配设备生产清单，按有据的生命周期使用量归属。核对已计设备份额和单独记录的处理，排查与供应商设备重复。 | Item(s) | 各资产和分配期间 | 合格发放作业期及有据的设备使用寿命 | 实际设备使用和供应地 | 每参考流 | 资产和使用台账、使用寿命证据及设备分配平衡 |
| cp_supplier | personal_consolidation_origination | hosted_computing | 供应商工作量及覆盖记录 | 实际可归属和资源池服务小时、供应商地区、工作量定义、电力、硬件及网络边界 | 将实际工作量与供应商单位和期间相匹配。其他重大外购支持按各自相容的实物活动单位计量。检查服务边界及现场资源重叠。 | h | 各供应商报告期 | 实际签约发放活动期 | 纳入的供应商和工作量所在作业地区 | 每参考流 | 供应商实际活动、工作量单位定义、边界和重叠核查 |
| cp_materials | personal_consolidation_origination | office_paper, office_paper_waste | 耗材领用及废物移交记录 | 纸张品种、领用及实际使用量、实测质量、收集及处理途径 | 将实际消耗及单独记录的废物关联至合格作业。使用实测质量或已核实单位质量，并检查处理覆盖。 | kg | 各耗材领取及废物移交 | 实际使用及废物移交期 | 纳入的作业点及处理地区 | 每参考流 | 领用台账、质量计量证据、废物移交和处理记录 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_reconciled_originations` | completed_origination | 对每个唯一始发贷款人及已签署合同组合，证实固定期限无担保消费用途、至少一项贷款人直付已收讫及合格结项时计一件。保留冲回、退回和重试关联记录。全额冲回或有重大未解决放款差异时计零。 | cp_origination | 合格发放次数，单位 Item(s) | `fos-natwest-consolidation` `fos-halifax-consolidation` |
| `attribute_physical_activity` | office_electricity, laptop_production, hosted_computing, office_paper, office_paper_waste | 将可直接追溯交换与剩余共用资源池的应归属量相加。资源池份额等于合格驱动量实测值除以匹配且为正的驱动量总值。设备生产使用符合范围的设备利用量占有据寿命内总利用量的份额，核实分配总份额不超出已记录的设备覆盖范围。 | cp_electricity, cp_devices, cp_supplier, cp_materials | 各以自身单位计量的可归属实物交换 | `ghgp-product-standard` |
| `normalize_per_origination` | 所有清单行 | 将可归属数量除以相同期间、路线及资源池边界内为正的已完成发放服务数。一次已完成发放且作业可直接追溯时采用实测总量。对范围内实际未完成作业进行核对并披露，另列重大数据缺口。 | cp_origination、可归属实物交换 | 各以自身单位计量的每参考流交换数量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_executed_origination` | completed_origination | 核实可识别的实际始发贷款人、签署条款、范围、对匹配收款方的执行付款、结项对账及修正状态。区分同一机构的旧账户清偿、其他债权人实际收款及后续借款人自行付款。未能核实条款或完成重大放款对账的案例待审。 | cp_origination、已签条款、匹配的放款台账及债权人收讫或入账、结项对账 |
| `quality_physical_dataset` | 所有清单行 | 匹配期间、地区、覆盖、实测和供应商单位定义。区分有据未发生与未计量或无法取得数据。披露重大缺口及对共用资源池驱动量的敏感性。 | cp_electricity、cp_devices、cp_supplier、cp_materials 及共用资源核对 |
| `quality_temporal_privacy` | 所有清单行 | 以编码及关联的结项和修正日期保持可追溯性。报告实际活动期及概化的地理覆盖。对受限原始资料保留追溯关系，公开数据不含借款人资料、账户标识或金融数值。 | cp_origination 和带日期的活动资源池及分配记录 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_scope` | 核实原始英国固定期限无担保贷款合同、既有消费债务用途、贷款人的始发角色及确认的贷款人直付。排除经营用途、循环或有担保贷款、转介、只向借款人付款，以及已发放贷款的还款或转让。 | `unsd-cpc3-personal-nonmortgage` `fos-natwest-consolidation` `fos-halifax-consolidation` |
| `validate_reference` | 核实 1 Item(s) 对应一份唯一合格合同已完成的发放。结合最终清算记录核对债权人和同笔借款人收款及修正。排除重复、取消、全部冲回、未放款或重大差异未解决的案例。 | `fos-natwest-consolidation` `fos-halifax-consolidation` |
| `validate_inventory` | 要求匹配且为正的分母、实据支持的可归属作业，以及发放活动、供应商和独立贷后活动无重复计量。核实相容实物单位、可说明的分配、重大缺口及零用量证据。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一次英国固定期限无担保个人债务整合贷款发放的背景服务，包含贷款人直付和完成对账 |
| downstream_use | 适用于贷款人角色、贷款和付款路线、发放期间以及运营和供应商覆盖相当的场景。 |
| allowed_use | 已实际提供的合格发放，有确认的债权人入账、签署条款及结项对账 |
| excluded_use | 抵押贷款或一般金融足迹、经纪、只付借款人的贷款、贯穿期限的贷后服务、转让及投资、货币实物代理量 |
| required_metadata | 编码贷款人和合同、消费用途及固定期限无担保范围、实际付款路线、作业阶段和地区、对账截止点和修正状态、供应商边界及分配 |
| required_quality_disclosure | 证据和缺口状态、路线和分母核对、修正及范围内资源池、原始及供应商单位定义、重叠和敏感性、实物排除项 |
| update_trigger | 贷款人角色、合同或付款路线、放款结项规则、地区、采集或供应商覆盖、重大交换驱动量变动 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-personal-nonmortgage | official_guidance | 联合国统计司，《CPC 3.0 解释性说明》，2025 年 6 月 30 日，第 382–383 页，子类 71132、71133、71134、71139 及 71151。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=382 | 较宽的个人非抵押贷款类别及相邻应排除的贷款服务。 |
| fos-natwest-consolidation | literature | 英国金融申诉专员服务机构，DRN-4676292，第 1 页，What happened 章节。 https://www.financial-ombudsman.org.uk/decision/DRN-4676292.pdf#page=1 | 记录实际固定期限个人贷款发放及 NatWest 向多个既有债权人直接付款。未包含完整的原始担保条款、对账研究档案或实物资源用量。 |
| fos-halifax-consolidation | literature | 英国金融申诉专员服务机构，DRN-5698257，第 1–2 页，What happened 章节及第 2 页的付款事项。 https://www.financial-ombudsman.org.uk/decision/DRN-5698257.pdf#page=1 | 单独记录苏格兰银行经 Halifax 实际发放固定金额贷款、直接清偿其自身既有消费账户及支付借款人，另有后续借款人自行付款。未提供完整的原始条款或实物研究记录。 |
| natwest-unsecured-product | literature | NatWest，Debt Consolidation，官方产品说明的无担保个人债务整合说明。 https://www.natwest.com/loans/debt-consolidation.html | 独立印证所提供的现行无担保个人贷款机制，不用于推断历史案件条款。 |
| halifax-unsecured-product | literature | Halifax，Debt Consolidation Loans，官方产品说明及无担保贷款问答。 https://www.halifax.co.uk/loans/what-you-can-borrow-for/debt-consolidation.html | 独立印证现行无担保个人贷款机制及贷款机构角色，不用于推断历史案件条款。 |
| ghgp-product-standard | standard | 世界资源研究所及世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 6–9 章。 https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能单位、清单边界、数据质量及基于实物关系的分配。无实际个案的前景资源数量。 |
