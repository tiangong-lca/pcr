---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-non-life-insurance-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 针对单一已知民事争议的事后法律费用保险服务

## 1. 范围与适用性

本 PCR 适用于直接保险人向投保人签发并实际提供的事后法律费用保险（ATE），承保对象为保障生效时已经知悉并明确识别的一项民事争议。保单在有证据支持的有效期间内转移约定的法律费用风险，例如承保的代垫费用或应承担的对方诉讼费用。保障生效时，基础争议可以仍处于诉前阶段。参考单位纳入确已生效且无索赔、索赔被拒绝或撤回、以及实际获赔的保单。以实际保单条款、承保费用项目及其变更为准。估价、未获承保的申请及尚未接受的要约均不计入已交付保单。本 PCR 核算保险服务及其可归属供应商投入的清单。

英国金融申诉专员服务机构（FOS）的 DRN4560389 决定记载，一名已接受投保人委托的事务律师为一项特定民事请求安排了 Bastion Insurance Co. Ltd 提供的 ATE 保障。保障涉及符合条件的代垫费用和应向对方支付的诉讼费用。投保人自己的律师费另有附条件收费协议。Bastion 起初设置紧急保障限制，随后解除该限制，支付了一项专家报告的费用，并起初拒付对方的诉讼费用。申诉专员的最终决定要求 Bastion 按保单处理赔付。决定区分了律师在设立保险时承担的职责及其后作为投保人独立代理人的职责。该决定未核实完整的实际保障期间、报告款项的金额和收款人、最终决定的实际履行或前景资源用量。报告费用的支付可作为保险赔款的证据，认定保险人采购的服务则须有委托记录 [fos-drn4560389]。FOS 产品指引另述针对个案的事后承保风险筛查及风险变化时的信息更新 [fos-legal-expenses]。

CPC 3.0 子类 71339 还涵盖其他法律费用承保和其他险种。本 PCR 限于针对单一争议的直接 ATE 保障。事前保障、多争议保障或无法拆分的组合产品、承保损害赔偿责任的一般责任险、抵押贷款保险、忠诚保险、产权保险、其他财务损失保险和再保险均在模型之外。独立民事代理、经纪和单独提供的理赔公估是独立产品。为交付本保险实际采购且有证据支持的投保安排、风险评估和委托管理可以作为可归属的供应商投入 [unsd-cpc3-71339, fos-legal-expenses]。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-non-life-insurance-services |
| classification_refs | 窄于 CPC 3.0 的 71339 其他非寿险服务。该子类除法律费用承保外，还包括抵押贷款、忠诚、产权等保险及其他非寿险风险。本 PCR 限于针对单一已知民事争议的直接 ATE 承保。 |
| covered_products | 为追究或抗辩一项已经存在且明确识别的民事争议所生约定代垫费用或对方诉讼费用提供的已生效直接 ATE 保障。 |
| excluded_products | 事前保障、无法拆分的组合产品、其他非寿险承保、一般责任险、再保险，以及独立供应的民事代理、经纪或理赔公估。 |
| representative_product | 一份针对单一已知民事争议、在有证据的保障期间实际交付的直接 ATE 法律费用保单，另行披露理赔追踪。 |
| production_route | 筛查并承保已明确的风险，管理生效保障及有记录的变更，并追踪处理保单相关索赔至披露的观察截止日。 |
| market_state | 有据可核的保单明细及条款已使保险人对有记录的投保人及明确争议承担生效的保障承诺。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 由承担风险的直接保险人向投保人提供的个案 ATE 保险，保障与一项已知民事争议相关的约定法律费用。 |
| How much | 1 份已交付、符合条件且对应一项已识别争议的保单。同一合同的批单、诉讼阶段变化、分期缴费及索赔均不增加保单数。 |
| How well | 由已识别的保险人按照有证据的承保费用项目、条件、限额、免赔额和除外责任承担费用风险。 |
| How long or cycle | 从保障开始至经核实的期满或提前终止的实际有效期间，并另行披露可归属的投保安排及追踪至共同截止日的理赔工作。 |
| reference_flow_link | delivered_ate_policy |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已交付的单一已知民事争议直接 ATE 法律费用保单 |
| 参考流属性 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | direct_insurer_and_policyholder_role; jurisdiction_and_dispute_class; known_dispute_key_and_policy_key; wording_schedule_and_endorsements; covered_cost_heads_limits_excess_and_exclusions; effective_start_and_end; claim_cutoff_and_open_cases; cohort_definition_and_N; distribution_and_handling_responsibility; allocation_and_supplier_gaps |

保留实际保障时长和生效时的争议阶段。仅在有效期间经证实的情况下纳入提前终止的保单。分别报告存在实质差异的保单或期限。分别记录保障结束日与理赔追踪截止日，并将未核实的保障日期或理赔情况列为缺口。案件、保单及索赔使用假名化关联键，证据记录实行访问控制。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_effective_policy | delivered_ate_policy | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 按保险人、保单及案件去重。针对该争议的合同具备有据可核的有效期间时计一次。保单天数、索赔数、保费和保障限额分别记录。 |
| retain_physical_units | ate_delivery, ate_claim_handling | 每项可归属交换的原生流属性 | 兼容的原生单位 | 分别保留计量用电、设备供应、合同存储用量和已交付意见的记录单位。记录兼容换算后，采用同一合格保单数量归一化。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 直接保险人的个案 ATE 保障生效时，一项民事争议已经知悉并明确识别。 |
| starting_condition_role | 已知争议界定风险及初始保障范围。计入生效前可归属的受理、风险筛查及承保工作量。 |
| product_classification_scope | 直接承保并交付所申报民事争议约定法律费用的 ATE 保障。 |
| recursive_input_rule | 按实际可归属的阶段或职能链接采购的服务及资源投入。重叠负担只通过一项记录计入。 |
| upstream_dataset_requirement | 匹配实际供应商职责、交付边界、地理范围、期间、技术和交换单位。查明设备、能源、差旅和处置的实际覆盖范围，披露实质性供应商数据缺口。 |
| disclosure | 申报适用范围、有效日期和阶段、追踪截止日、未结索赔、共享资源分配驱动因子、供应商边界以及分立的赔款和活动台账。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_direct_ate_scope | ate_delivery | 核实承担风险的一方、投保人、明确识别的已知争议，并依据实际保单明细、条款及批单核实已生效保障。纳入保险人可归属的受理、筛查、承保、变更、保单维护、到期及档案工作。既有争议作为风险背景，排除其前因及形成法律争议的费用。 | unsd-cpc3-71339, fos-legal-expenses, fos-drn4560389 |
| track_linked_claim_work | ate_claim_handling | 存在实际工作时，把报案、审查、决策、资金划转、追偿、拒绝、撤回、投诉、重开及结案工作追溯至原保单，并追踪至申报的截止日。比较时匹配追踪成熟度，并披露截止后预期的实质工作。保单生效后无索赔的仍计入保单分母，后续观测到的工作另行记录。 | fos-drn4560389, fos-legal-expenses, ghg-product-2011 |
| separate_procurement_and_indemnity | ate_claim_handling | 分别记录保费、准备金、赔款（含代被保险人直接支付）、对方诉讼费用、追回款项及补偿。归属实际处理活动。仅纳入保险人或其受托理赔方为评估承保风险或保障范围、有证据委托并验收的供应商意见。支付被保险人或其代理人所委托的工作费用，不能证明保险人作出了此类委托。排除被保险人的独立诉讼服务、医疗服务及对方的法律服务。 | fos-drn4560389, fos-legal-expenses |
| account_supplier_functions_once | ate_delivery, ate_claim_handling | 编制清单前将各方职责与记录相匹配。律师代表保险人开展投保安排及其后提交保单相关材料的工作，须有职能和资源份额证据才可归属。即使是同一律师承担两类工作，民事代理工作也应单独核算。核对外购评估、托管和办公场所服务中的用电、基础设施及差旅，避免重复计入。 | unsd-cpc3-71339, fos-drn4560389, ghg-product-2011 |

## 6. 过程清单结构

按照下述采集协议整理支撑记录。确认相符的原生交换后再填写流 UUID 并将采集协议绑定至相应清单行。其余实质性可归属投入和产出均须分列为已核实的单一交换行。根据实际活动和供应商边界，检查投保安排供应商、单独供应的公估、办公供热、案件通信及邮寄、理赔人员差旅、信息技术基础设施及替换、设备报废、办公废物处理和直接排放。对产生的废物或现场排放，分别确认实际废物流或排放物种，并使用匹配的单位及处理或排放情境。只有确认不存在时才可填零。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| ate_delivery | 个案 ATE 保障的筛查、承保及管理 | required | 由承担风险的保险人或在有记录的委托范围内行事的供应商实际交付。 | 从投保安排至保障管理和可归属的档案保留的前景保险服务 | delivered_ate_policy |
| ate_claim_handling | 个案 ATE 保障实际索赔的处理 | conditional | 追踪截止日前有实际的保单相关报案、保障审查、交易或持续理赔职责的记录。 | 包含有记录的供应商处理工作的可归属条件活动 | delivered_ate_policy |

### 过程：个案 ATE 保障的筛查、承保及管理（`ate_delivery`）

#### 输入

##### 产品流

###### 交付至办公场所计量点的电力（`office_electricity`）

将用电按相关计量点归属于实际办公工作。分配共享用电时使用同一计量范围的全体使用者数据，并扣除办公场所服务数据集已计入的部分。

- 选定流：办公场所计量点的交付电力
- 流属性/单位：能源 / kWh
- 数量规则：以可归属的计量用电量除以符合条件的保单数量。使用实际供电地理范围和电压。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：ghg-product-2011

###### 电子案件档案托管对象存储（`hosted_storage`）

供应商记录能够识别容量时长、地理范围、配置和运行边界时，对单独采购的对象存储服务建模。实质不同的服务类型使用不同交换行。供应商运行和资本品覆盖各链接一次。

- 选定流：电子案件档案托管对象存储
- 流属性/单位：存储容量时长 / GB-month
- 数量规则：将有据可核服务配置的可归属计量存储容量时长除以符合条件的保单数量。披露采用 GB 或 GiB 以及供应商的时间计量约定。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：ghg-product-2011

###### 向保险人交付的笔记本电脑（`office_laptop`）

核算有记录的笔记本电脑生产及交付的可归属份额。按设备实际工作量分配寿命使用份额，分别核算设备供应、运行及报废边界。

- 选定流：向保险人交付的笔记本电脑
- 流属性/单位：件数 / Item(s)
- 数量规则：将已交付笔记本电脑的可归属寿命使用份额之和除以符合条件的保单数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：ghg-product-2011

#### 输出

##### 产品流

###### 已交付的单一已知民事争议 ATE 保单（`delivered_ate_policy`）

有记录的争议获得已生效保障时，保险人即交付一份计数服务。以有效保单登记记录该保单，实际活动量及相关后续理赔工作均归属于该保单。

- 选定流：已交付的单一已知民事争议直接 ATE 法律费用保单
- 流属性/单位：件数 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：fos-drn4560389, fos-legal-expenses, ghg-product-2011

### 过程：个案 ATE 保障实际索赔的处理（`ate_claim_handling`）

#### 输入

##### 产品流

###### 委托用于保障评估的独立法律意见（`insurer_risk_opinion`）

记录保险人或其受托理赔方为自身保障评估所委托并交付的每项独立法律意见。核实委托权限和实际交付。历史实例中依保单支付的报告费用说明赔款路径，不能据此认定存在本清单交换。

- 选定流：保险人委托的保障评估独立法律意见
- 流属性/单位：件数 / Item(s)
- 数量规则：将归属于该队列且经核实已交付的委托意见数量除以同一符合条件的保单数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：fos-legal-expenses, ghg-product-2011

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| trace_direct_then_allocate | ate_delivery, ate_claim_handling | 优先将工作量和资源用量追溯至具体保单及责任方。每个共享资源池采用可归属的筛查或理赔工时、实测供应商用量，或设备寿命内相应的工作份额分配，驱动因子的期间及完整使用者总体须与资源量匹配。将有记录的未获承保申请纳入共享筛查工作量，并在该资源池所服务的已交付保单中分摊可归属部分。与整个资源池核对各份额并开展实质性驱动因子的敏感性检验。 | ghg-product-2011 |
| preserve_nonpaying_work | ate_claim_handling | 保留遭拒绝、已撤回及未结索赔的可归属工作。仅在范围可比时合并无索赔保单和有索赔保单，或明确披露其构成。保额、保费和赔款为金额字段，均不构成实物分配权重或服务的共产品。 | fos-drn4560389, ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_policy | ate_delivery | 已生效保障与保单队列的筛选 | 已承保保单登记、保单明细和批改记录 | 假名化保单和案件键、争议已知证据、司法辖区、保险人、承保费用项目、条件、有效日期、阶段和状态 | 将保单登记与有效合同证据核对，并将纳入的每份唯一保单与其已知争议匹配。 | Item(s)、日历日期 | 承保、变更、终止及提取队列时 | 明确的保单生效日队列，含已核实的保障期间 | 承担风险的保险人及有委托证据的签发机构 | 将符合条件的唯一保单计为 N。变更及保费分别记录。 | 脱敏保单明细和条款、状态历史及去重记录。 |
| cp_resources | ate_delivery | 运营投入记录 | 计量账单、供应商用量记录、工作日志和资产登记 | 供应商及场所、计量点或对象存储标识、活动时间、用量、共享总量、人员工时、设备寿命使用及服务边界 | 将计量用量及设备供应与记录核对。按有记录的职能直接归属或分配同期资源，并核对供应商范围以避免重叠。 | kWh、GB-month 或兼容的容量时长、h、Item(s) | 账单、工作或使用周期及各资产事件 | 可归属的承保前、保险管理和档案保留期间 | 保险人实际场所和采购供应商 | 每参考流 | 计量账单、供应商用量及服务边界说明、资产及工作使用记录、共享资源池核对。 |
| cp_claim | ate_claim_handling | 保单相关管理及委托 | 理赔台账、工作日志、供应商订单和已验收交付物、财务入账记录 | 关联保单和索赔键、报案和状态历史、工时、决定、任务委托人及目的、验收、供应商边界、付款和追偿字段、未结或重开日期 | 将事件匹配至原保单并记录实际工作。分别核实直接委托和已验收交付及赔款。采用资源采集方法记录内部理赔用电和其他支持资源，并按职能计一次。 | 工作量用 h，意见件数用 Item(s)，货币仅用于财务核对 | 报案、状态变更、委托、交付和观察截止时 | 实际发生并追踪至所申报截止日的理赔事件 | 责任保险人、受托理赔方和受托供应商 | 每参考流 | 脱敏委托及验收记录、关联工时、未结清单及单列的已核实财务入账记录。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calculate_cohort | delivered_ate_policy | N 为保障期间有证据支持、针对单一已识别争议且符合条件的唯一保单数。仅在 N 大于零时对清单总量进行归一化。 | 经去重的符合条件保单登记及有记录的有效保障期间 | 以 Item(s) 表示的 N | fos-legal-expenses, ghg-product-2011 |
| normalize_activity | ate_delivery, ate_claim_handling | 每项实际交换先汇总直接追溯量及无重叠的共享资源池分配量，再除以 N。每个共享资源池的分配量为资源池总量乘以队列驱动因子与同期驱动因子总量之比。每项分子采用各自兼容单位。 | 已追溯的观测、共享池总量、合格份额的驱动因子、供应商覆盖及 N | 每份已交付保单对应的各项交换数量 | ghg-product-2011 |
| normalize_opinions | insurer_risk_opinion | 按订单和已验收交付物将符合要求的委托意见计一次。将匹配后的数量除以 N。 | 委托记录、交付证据、保单关联及 N | 每份已交付保单对应的已验收意见数量 | fos-legal-expenses, ghg-product-2011 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| assure_scope_and_tail | ate_delivery, ate_claim_handling | 保存有效期间、已知争议、合同范围及保险人责任的证据。核对无索赔、未结、被拒绝和撤回的情况，并披露追踪成熟度。 | 脱敏保单登记、案件键、保单明细和带截止日的状态历史。 |
| assure_roles_and_quantities | ate_delivery, ate_claim_handling | 区分采购目的、赔款入账和实际活动数据。记录资料来源、所涉场所和期间、共享资源池及供应商边界。存在实质性数量或交换身份缺口时，不得声明清单完整。 | 经许可或脱敏的服务记录、用量计量、资产使用、供应商证据、单列财务台账和未解决缺口登记。 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_effective_policy | delivered_ate_policy | 要求 N 为正，每份计数保单只对应一项已知争议，并有明确的直接保险人、经核实的有效期间以及实质性承保费用项目。报价、对方费用裁定、付款及案件阶段变化均不得计入保单数。 | unsd-cpc3-71339, fos-legal-expenses |
| validate_claim_role_and_cutoff | ate_claim_handling | 将工作量追溯至相关保单及申报截止日。每项已链接意见须有保险人或其受托理赔方委托且验收的证据。分别核实实际付款、赔付决定及费用偿付记录。披露仍在变化的、被拒绝的或未结的结果及任何未观察到的后续工作。 | fos-drn4560389, fos-legal-expenses |
| validate_inventory_coverage | ate_delivery, ate_claim_handling | 核对实际分母与资源单位、地理范围、供应商重叠、工作量分配、未结阶段、实质性交换身份及数量缺口。经核实的缺失活动与未知值分别处理。 | ghg-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一份已交付的个案直接 ATE 法律费用保单的归因型清单。 |
| downstream_use | 对司法辖区、争议构成、保障范围、有效时长、追踪成熟度、交付方式和供应商覆盖均可比的保险服务建模。 |
| allowed_use | 所申报队列的可归属保险运营及相应有证据支持的上游投入。 |
| excluded_use | 完整法律程序或医疗活动、一般责任险和其他保险、将货币保额作为清单因子、保险组合的保险关联排放，以及法律或保险资格认定。 |
| required_metadata | 保险人角色、司法辖区、争议阶段和类型、承保费用项目、条件、有效日期、队列大小、追踪截止日、供应商责任及分配驱动因子。 |
| required_quality_disclosure | 理赔构成和未结后续工作、付款与采购边界、场所和供应商覆盖、分配敏感性以及未解决的流身份或实质性数量。 |
| update_trigger | 保单条款、有效时长、争议或交付构成、工作流程或供应商边界、追踪证据或原生流绑定发生实质变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71339 | official_guidance | 联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日 PDF 第 387 页，子类 71339；另见 71335、第 714 组、71610、71620 和 82120。[官方说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=387) | 较广泛的承保子类及相邻保险、公估、经纪和民事代理服务。 |
| fos-drn4560389 | official_guidance | 英国 FOS 决定 DRN4560389，第 1–2 页关于已签发保障、已支付报告费用和起初拒付的对方费用，第 3 页关于律师职责，第 6–7 页的最终认定及决定，答复截止日为 2017 年 8 月 18 日。[最终决定](https://www.financial-ombudsman.org.uk/decision/DRN4560389.pdf) | 实际保障、投保人与保险人角色、实际支付报告费用、保险安排与独立法律代理的区分，以及决定和证据的边界。 |
| fos-legal-expenses | official_guidance | 英国 FOS《法律费用保险》，参见事后保单、既有事件、合理胜诉可能性和索赔处理不当各节。[官方指引](https://www.financial-ombudsman.org.uk/businesses/resolving-complaint/complaints-deal/insurance/legal-expenses-insurance) | 个案风险筛查、告知责任、与事前保障的区别，以及理赔和采购意见中保险人与律师的角色。 |
| ghg-product-2011 | standard | 世界资源研究所和世界可持续发展工商理事会《产品生命周期核算与报告标准》，2011 年 10 月，第 6–9 章和第 13 章。[产品标准](https://ghgprotocol.org/product-standard) | 可归属过程的边界、一手数据、分配和质量披露。 |
