---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-property-insurance-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 现金赔付型住宅建筑漏水损失保险服务

## 1. 范围与适用性

本 PCR 适用于直接承保一栋申报住宅建筑因承保漏水事故而发生实物损坏的第一方保险。直接保险人承担风险，在合同有效期内为受保家庭或具有相关财产利益的一方维持保障。本方法覆盖符合条件的建筑损坏现金赔付，以及无索赔、索赔被拒或撤回的已交付保障期间。即使保险人未付款，整个有效期间仍然交付保障。询价、投保申请和尚未生效的承保要约不构成交付。

必须从实际保险明细表、条款和批单识别适用风险、建筑权益及保险人的责任。多风险建筑保险仅在可以把活动和资源归属到本范围的服务时适用。外部洪水、其他风险、室内动产、第三方责任、机动车、商业运输、货物运输、由保险人安排的实物修复、分入或分出再保险，以及灾害累计风险或组合保障均超出本方法范围。单独供应的经纪、公估、应急出勤和建筑维修属于独立产品。供应商受托且实际完成的理赔处理工作可以作为保险服务的可归属投入。

英国金融申诉专员服务决定 DRN-5882499 记载，2023 年 10 月 L 先生和 L 女士的住宅因漏水受损，当时的直接保险人为 Aviva Insurance Limited。文件记载 Aviva 已就地板损坏部分支付约 14,000 英镑，受保人另行委托的承包商实际修复了地板，其费用低于 Aviva 已付金额。决定要求另付 750 英镑的困扰和不便补偿，无需再支付修复赔款，并要求受保人在 2025 年 11 月 14 日前决定是否接受该决定 [fos-drn-5882499]。36,000 至 38,000 英镑另加增值税的报价与可能由保险人安排的维修均是备选方案，无法衡量实际实施的维修。该记录证明了现金赔付路径和各方角色，完整赔案账簿、保单日期与批单、实物维修数量、管理活动量及追加补偿是否支付仍未得到证实。Aviva 于 2024 年 4 月发布的 Online 和 Premium 条款独立说明了合同各方、以明细表为准的建筑保障、漏水条款及赔付方式。该版本晚于 2023 年 10 月事故，其对本案的适用性未得到证实 [aviva-home-wording-2024]。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-property-insurance-services |
| classification_refs | 范围窄于 CPC 3.0 71334 其他财产保险服务。该子类承保机动车、商业运输及货运子类以外的财产损失或损坏，也包括非商用船舶与航空器以及规定的锅炉和机械风险。本 PCR 限定财产、风险、直接保险人的角色和交付路径。 |
| covered_products | 住宅建筑漏水损失第一方直接保险，对符合条件的损坏按现金方式赔付，并涵盖相应的无索赔或未赔付业务。 |
| excluded_products | 外部洪水和其他风险、室内动产、第三方责任、机动车及海运航空和货运保险、保险人安排的实物修复、另行签约的维修及专业服务、再保险及灾害累计风险产品。 |
| representative_product | 已交付的一个有效住宅建筑漏水损失保障期间，适用现金赔付路径。 |
| production_route | 签订并管理保险，维护有效承保记录，处理保障期内符合范围的损失，追踪理赔至声明的截止时点。 |
| market_state | 有明细表、条款和变更记录证实的住宅权益与风险的实际有效保险。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对一栋申报住宅因承保漏水而发生实物损坏提供第一方直接保障，对符合条件的损坏按现金方式赔付。 |
| How much | 1 个已交付且符合条件的建筑保障期间。期间内变更或分期缴费不产生额外保险期间。 |
| How well | 保险人按有记录证明的条款、限额、免赔额和除外事项承担规定风险并管理保障和索赔。 |
| How long or cycle | 从投保或续保生效到期满或提前终止的实际有效区间，按实际保单相关活动归属理赔处理和必要的留档工作，并声明后续跟踪截止时点。 |
| reference_flow_link | delivered_cover |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已交付的现金赔付型住宅建筑漏水损失保障期间 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | insurer_and_insured_interest; jurisdiction_and_building_scope; wording_schedule_and_endorsement_versions; insured_peril_limits_excess_and_exclusions; effective_start_end_and_cancellation; settlement_route; comparable_term_cohort_and_N; claims_follow_up_cutoff_and_open_claims; allocation_keys; supplier_coverage_and_gaps |

前景数据包必须声明所需限定信息。按建筑、保险合同及有效区间的唯一组合，最多计入一个符合条件的保险期间。保留实际期间长度；短期、提前解除或其他非典型保险期间在功能有实质差异时分组。仅在新保障实际生效时将续保计为新的保险期间。计数包括有证据的无索赔期间。保障从未生效的合同不计入分母。为队列确定统一理赔追踪截止时点，记录期满或提前终止后的观察时长，并单列未决结果。比较队列前应匹配追踪成熟度，或检验其影响。如果保险人安排了修复，依据可核实责任与工作量将该路径单独分出；服务无法分离时，不形成该混合队列的结果。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_delivered_term | delivered_cover | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 参考单位为一栋申报建筑的一个有证据的有效保险期间。分别保留实际保障天数、索赔数、付款额、保险金额及实物活动量。 |
| match_native_numerators | insurance_delivery | 实际流对应的属性 | 兼容的原生单位 | 分别按各自的采集单位保留计量用电、计算用量和已完成评估次数。除以同一队列计数前记录所用换算。货币和经过天数不能换算成实物流。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 保险人为一栋已申报住宅建筑承保有记录的风险，并依照指定的明细表与条款提供保险。 |
| starting_condition_role | 合同划定风险与服务边界。归属支撑已交付保障的实际询报价、核保和承保工作，并计入活动池中有证据支持的未成功承保工作份额。 |
| product_classification_scope | 对承保漏水导致的住宅建筑实物损坏提供第一方直接保障，在应赔情况下支付现金。 |
| recursive_input_rule | 采购的理赔服务只对应其有记录的阶段或任务。供应商服务若已涵盖相同负荷，以其替代重复建模的项目。 |
| upstream_dataset_requirement | 匹配供应方责任、实际服务或实物流、单位、地理范围、技术、期间、用途和生命周期覆盖。采用有依据的数据补足重要遗漏阶段，或披露不完整性。 |
| disclosure | 记录保险期间与索赔队列、追踪及未决案件、供应商覆盖、共同资源分配，以及独立的资金和维修台账。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| match_in_force_scope | insurance_delivery | 用实际生效的合同核实承担责任的直接保险人、受保建筑和风险。多风险或组合保单若无法凭可追溯合同和资源证据分离，不出具狭义服务结果。 | unsd-cpc3-71334, aviva-home-wording-2024 |
| complete_term_and_tail | insurance_delivery | 纳入所有已交付范围内保险期间有证据的管理、服务和记录保留。将报案、评估、认定、赔付处理、拒赔、撤回、投诉及重启义务追溯至原保险期间，并采用有依据的跟踪截止时点。核对未结案件，并披露重要的未观测后续活动。核实无索赔的期间仍承担保单管理及分配的共享支持。 | aviva-home-wording-2024, fos-drn-5882499, ghg-product-2011 |
| distinguish_settlement_from_repair | insurance_delivery | 在独立的资金审计台账记录保费、免赔额、保险赔款、准备金、追偿及补偿。纳入实际的付款处理和采购的理赔活动。现金赔款本身不代表资金用途对应的材料或能源交换。受保人单独委托的实物修复为维修服务。保险人自行委托实物修复时，另行记录为本 PCR 之外的交付路径。 | fos-drn-5882499, aviva-home-wording-2024 |
| track_suppliers_once | insurance_delivery | 按职责识别实际保险人、理赔处理方、评估方及信息技术或场所供应商。仅按可归属范围纳入重要的供应商活动和内部活动。补充独立清单前核实供应商对电力、设备、差旅和废物的覆盖。 | ghg-product-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| insurance_delivery | 核保、有效保单服务及理赔处理 | required | 有记录的直接保险人为符合条件的期间队列履行保险服务。实际发生理赔活动时纳入。 | 前景服务及可归属的供应商工作 | delivered_cover |

### 过程：核保、有效保单服务及理赔处理（`insurance_delivery`）

#### 输入

##### 产品流

###### 保险人办公场所计量购电（`office_electricity`）

记录交付至已核实办公场所计量点并划归本范围工作的用电，包括以后期间实际分配的理赔用电。单独链接清单行之前，核对出租方或其他供应商数据集已涵盖的用电。

- 选定流：保险人办公场所计量购电
- 流属性/单位：能源 / kWh
- 数量规则：汇总可归属计量用电并除以 N，匹配办公地点及供电地理范围、电压与报告期。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_resource`
- 来源：ghg-product-2011

###### 供应商提供的虚拟计算实例用时（`hosted_compute`）

记录为保单或理赔工作实际采购的特定虚拟计算实例类别的计量时数。具有实质差异的实例类别应分别建立清单交换。记录区域、配置、计量方式和供应商覆盖。

- 选定流：供应商提供的虚拟计算实例用时
- 流属性/单位：时间 / h
- 数量规则：以已核实实例类别的可归属计量时数除以 N。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_resource`
- 来源：ghg-product-2011

###### 保险人委托的建筑损坏评估（`purchased_assessment`）

在供应商依保险人或其委托理赔方的委托实际完成建筑损坏评估时纳入。应查证评估成果交接及其对理赔工作的作用。未被接受的维修要约本身不能证明评估已完成。

- 选定流：保险人委托的建筑损坏评估
- 流属性/单位：物品数量 / Item(s)
- 数量规则：将可归属该队列的已验收评估次数除以 N。核对是否已涵盖供应商差旅及其他资源。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_claim`
- 来源：fos-drn-5882499, aviva-home-wording-2024, ghg-product-2011

###### 交付给保险人的办公笔记本电脑（`business_laptop`）

以全寿命使用证据，将有记录的保险人笔记本电脑制造份额归属至符合条件的活动。使用独立计量的办公用电，设备实际发生且尚未涵盖的维修或报废处理各计一次。

- 选定流：交付给保险人的办公笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：将有证据设备的可归属寿命使用份额除以 N。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_resource`
- 来源：ghg-product-2011

#### 输出

##### 产品流

###### 已交付的保障期间（`delivered_cover`）

输出是保险人针对一个合格的有效建筑保险期间实际承担的、有证据的保障承诺和服务，包括可归属的后续职责。多次索赔或无索赔均计为一个输出。

- 选定流：已交付的现金赔付型住宅建筑漏水损失保障期间
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_term`
- 来源：aviva-home-wording-2024, fos-drn-5882499

对上述卡片以外的每项实际重要交换，增加一条已核实的原子流。核实邮寄、纸质函件、电信、理赔差旅、办公场所供热、用水、托管存储、自有服务器及网络基础设施、设备维护更换及报废处理、办公废物处理和场所直接排放等是否有实际活动记录。分别记录实际废物流和基本流物种，关联相应处理或排放记录。根据计量或存量数据及供应商覆盖判断交换是否适用及其责任归属。公开赔付金额不提供实物前景默认值。

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| direct_before_shared | insurance_delivery | 先把可追溯数量直接归属至活动、建筑保险期间和风险。按同一期间、场址和完整使用方集合的因果驱动量计算共享活动池份额。共享管理工作用有据的处理时间或可归属交易数，计算资源用工作负载，资本品用匹配的设备全寿命使用量。对敏感分配依据进行测试并核对池内各项服务。 | ghg-product-2011 |
| retain_nonpaying_work | insurance_delivery | 保留拒赔或撤回案件发生的可归属评估、管理及投诉工作，其合格保险期间仍计入 N。按资金记录范围内的赔款和追偿，并将实际处理工作归属至相应期间。付款金额、保险金额和受保资产价值不作为实物数量或共产品。 | fos-drn-5882499, ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_term | insurance_delivery | 参考输出与队列 | 保单登记册、保险明细表、带版本的批单 | 受保建筑键、期间编号、受保权益、生效日期与状态、限额、免赔额、风险、保险人、续保或解除 | 将已承保合同与有效保单登记册核对，并筛选建筑、风险、交付范围。保留实际日期和去重后符合条件的保险期间。 | 件 | 订约或变更时及队列结束时 | 一个声明的有效保险期间队列和理赔追踪截止时点 | 保险人账簿及所声明建筑群的司法辖区 | 将符合条件且已交付的唯一保险期间数计为 N。 | 脱敏明细表、条款、状态历史、队列核对及有效区间。 |
| cp_claim | insurance_delivery | 理赔工作量和供应商评估 | 理赔及投诉日志、服务工单、验收报告及赔付台账 | 期间与赔案键、损失日期、原因、通知、处理结果、处理时间、未决或重启日期、服务完成、维修责任方，另列赔款和追回款 | 将赔案关联至有效保险期间，追踪各状态至截止时点。用验收证据计数已完成的采购评估，确定另行委托维修的一方。归一化前对已完成评估去重，并将各数量与索赔状态归属至原保险期间。 | 评估为件，处理为小时，资金核对用货币单位 | 每赔案、交易或状态变更 | 关联保险期间的事件，直至统一截止时点 | 原保险人及实际受托理赔方或供应商 | 每参考流 | 工单与报告链接、保险人日志、资金核对、维修责任及未决案件清单。 |
| cp_resource | insurance_delivery | 支撑业务的资源及资产 | 仪表、使用、资产及工作记录 | 场所或供应商、活动日期、仪表或实例编号、配置、数量、池及全体用户工作量、设备用量及生命周期阶段、供应商未含项目 | 按账单、遥测记录、验收过的供应商证据和资产用量核对数量。直接归属或按同期全体用户的驱动量分配。识别已经纳入的上游覆盖。保留分子单位，将可直接追溯的数量归属队列，并核对共享分配。 | 用电为 kWh、计算为小时、笔记本电脑供给为件 | 计量或使用周期，按资产及供给期间 | 与保险期间队列相关的实际活动期间，直至截止时点 | 保险人场所及供应商实际地点 | 每参考流 | 仪表数据、遥测记录或供应商报告、池总量、分配追踪以及交叉覆盖核对。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| term_count | delivered_cover | 按合同、建筑和有效区间匹配后，N 为已交付且符合条件的去重建筑保险期间数。N 为零时不形成每保险期间结果。 | cp_term, cp_claim | 以件计的 N | aviva-home-wording-2024 |
| shared_quantity | office_electricity, hosted_compute, purchased_assessment, business_laptop | 可归属量为直接追踪量与各无重叠池分配量之和，单位相同。池的分配份额由符合范围的工作量除以该池的计量总工作量得到。制造采用有证据的使用寿命总工作量的可归属份额。 | cp_resource, cp_claim, 完整池总量与匹配工作量 | 各流按原生单位计的队列分子 | ghg-product-2011 |
| term_intensity | office_electricity, hosted_compute, purchased_assessment, business_laptop | 每项已核对的队列分子只除以一次正数 N。所有实物数量和供应商活动采用同一队列与截止时点。 | shared_quantity, term_count | 每参考流的清单数量 | ghg-product-2011 |
| claim_cutoff | insurance_delivery | 记录各已报案索赔在统一截止时点的状态，识别未决或重启案件并报告追踪完整性。检验后续活动发生实质变化时的归属差异，并披露缺乏支持的剩余负荷。 | cp_claim, cp_term | 理赔状态核对及追踪局限 | fos-drn-5882499, ghg-product-2011 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| in_force_evidence | delivered_cover | 使用证实风险和有效区间的已核实合同及状态记录。不得把历史案例外推为实际现行条款。 | 脱敏保单、保险明细表及匹配的批单。 |
| cohort_completeness | insurance_delivery | 保留无索赔期间，并列出未决、拒赔和撤回的赔案。比较结果前报告截止时点及后续追踪局限。 | 保单与理赔核对以及带时点的队列提取记录。 |
| no_overlap | insurance_delivery | 记录供应商的实际范围，区分资金过账与维修责任，直接或共享工作量各归属一次。 | 责任及供应商覆盖记录、仪表基准和分配核对。 |
| unresolved_material_quantity | insurance_delivery | 披露缺失的重要活动、数量或已核实的流绑定。主要职责或分子缺乏依据时，不出具完整结果。 | 活动登记、缺口与不确定性说明，以及与实际资源的核对。 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_term_basis | delivered_cover | 要求 N 为正、建筑期间去重、有据的有效日期及条款、明确的承保风险和直接保险人，并披露期间长度、分类边界与截止时点。拒绝由报价、货币、索赔次数或分期缴费折算已交付保险期间。 | unsd-cpc3-71334, aviva-home-wording-2024 |
| validate_claim_and_route | insurance_delivery | 核对保险期间与赔案键，区分无索赔、未赔付索赔、未结案件和现金赔付。要求实际保险人或供应商活动有证据。区分资金转移、独立委托维修和保险人服务实物投入。 | fos-drn-5882499, aviva-home-wording-2024 |
| validate_coverage | insurance_delivery | 声明完整覆盖前检查责任、工作量期间、全使用方的共享池、供应商重叠、来源代表性及实际数量。披露数量缺失或实际流端点未解决等缺口。仅对评估范围内已核实不存在的项目使用零。 | ghg-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 现金赔付路径下一个已交付且符合条件的建筑保险期间的归因型前景产品清单 |
| downstream_use | 在风险、保障可靠性与保障条件、时长、地区、理赔成熟度和方法匹配时，比较或连接等效的直接保险服务。 |
| allowed_use | 声明条款和交换量有依据的保险人运营与匹配的上游支持。 |
| excluded_use | 财产修复足迹、外部洪水保障、融资或保险关联排放核算、组合或整张保单的通用因子。 |
| required_metadata | 产品范围、保险人与司法辖区、有效日期和队列大小、承保条款与主要限额、交付路径、追踪截止时点、供应商与驱动量边界。 |
| required_quality_disclosure | 缺失或未决案件及其重要性、分配与敏感性、流身份或资源缺口、资金及维修边界、供应商及时间范围。 |
| update_trigger | 条款、风险、期间、路径、队列成熟度、供应商范围、活动证据或原生流绑定发生实质变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71334 | official_guidance | 联合国统计司，《CPC 3.0 版解释说明》，2025 年 6 月 30 日，第 386 页，子类 71334。[官方 PDF](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 官方较宽的保险承保范围及相邻子类。 |
| fos-drn-5882499 | official_guidance | 英国金融申诉专员服务，DRN-5882499，第 1–3 页。损失发生于 2023 年 10 月，回应截止日为 2025 年 11 月 14 日。[最终决定](https://www.financial-ombudsman.org.uk/decision/DRN-5882499.pdf) | 实际有效承保的保险人与受保人、地板损失现金赔付、另行实施的维修、决定及证据局限。 |
| aviva-home-wording-2024 | standard | Aviva Insurance Limited，Aviva Online 和 Aviva Premium 住宅保险条款 NHDHG15498 04.2024，印刷页码第 3–5、8–9、11、13–14、28–31 页。[保单条款](https://www.online.aviva.co.uk/StaticDocsAV/Home_wording_default_v6.pdf) | 另一版本的保险人条款，说明合同期间和明细表、承保风险和赔付功能、索赔与无索赔服务及解约。 |
| ghg-product-2011 | standard | 世界资源研究所和世界可持续发展工商理事会，《产品生命周期核算与报告标准》，2011 年 10 月，第 6–9、13 章。[产品标准](https://ghgprotocol.org/product-standard) | 可归属过程边界、原始数据及质量、共享分配和报告。 |
