---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.residential-mortgage-loan-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 住宅抵押贷款服务

## 1. 范围与适用性

本规则适用于美国贷款机构发放的封闭式、第一顺位住房购置抵押贷款。借款人购买现有住宅并拟将其作为主要住所。贷款机构授信并发放贷款，借款人接受约定条款、完成交割，并将所购住宅作为抵押物。声明贷款产品计划、办理渠道和司法辖区。每次应用本规则时，应限定在实质可比的单一贷款产品及运营范围内。［来源：`unsd-cpc3-71131-2025`、`cfpb-reg-x-origination`、`cfpb-purchase-closing-2024`］

CPC 3.0 的 71131 还涵盖以其他住宅用地或建筑物作抵押的购置贷款，并包括房屋净值贷款。本规则仅涵盖较窄的住房购置贷款发放服务。排除再融资、房屋净值贷款和授信额度、其他次顺位抵押贷款、建造或空地融资、非自住住宅贷款、以非住宅资产为抵押的贷款以及非抵押消费信贷。独立贷款经纪和单独提供的房地产估价属于独立服务。CPC 解释性说明明确将房地产估价排除在 71131 之外。［来源：`unsd-cpc3-71131-2025`、`cfpb-reg-x-origination`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.residential-mortgage-loan-services |
| classification_refs | CPC 3.0 71131，住宅抵押贷款服务，narrower |
| covered_products | 美国贷款机构发放的封闭式、第一顺位住房购置抵押贷款，抵押物为拟供借款人作为主要住所自住的所购现有住宅 |
| excluded_products | 其他抵押贷款和信贷产品、独立贷款经纪、单独提供的房地产估价、持续贷款管理、贷款交易及证券化 |
| representative_product | 由授信机构发放的一笔符合条件且已交割、已放款的住房购置抵押贷款 |
| production_route | 贷款机构受理申请、核验档案、作出核贷决定、办理本方交割事项，以及确认交割和放款 |
| market_state | 借款人已接受、依法完成交割并已实际放款，且贷款机构的相关记录可相互核对 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 贷款机构发放一笔符合条件的住宅购置抵押贷款 |
| How much | 一笔独立且符合条件的贷款，贷款机构留存其交割和实际放款记录 |
| How well | 以签署完毕的交割文件证明借款人已接受贷款，有据可查的购置用途、主要住所自住意向、第一顺位抵押和贷款机构放款 |
| How long or cycle | 从贷款机构收到可识别的贷款申请起，至完成交割和放款止，以两者记录中较晚的有效事件为完成节点 |
| reference_flow_link | `funded_mortgage_output` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已放款的第一顺位住宅购置抵押贷款发放服务 |
| 参考流属性 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 贷款机构角色和放款责任；美国房产所属司法辖区及贷款办理场址或服务区域；购置贷款产品计划及渠道；封闭式贷款条款及第一顺位抵押凭证；现有住宅及作为主要住所的自住意向；申请和完成事件的定义；交割和放款凭证；贷款机构与供应商职责；报告期及申请最终办理结果；各环节的工作量及资源归属范围 |

在数据集元数据、过程说明、参考流备注或等效数据包字段中声明必需限定信息。仅提交申请、获得批准、已签署但尚未放款、买入他人发放的贷款或登记费用，均无参考产出。［来源：`cfpb-purchase-closing-2024`、`cfpb-hmda-dispositions`］

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| funded_count | 参考产品 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 按 `cp_cases` 在完成交割并实际放款后，每笔符合条件的贷款计一次。对重复档案、返工记录及多笔放款记账去重。未放款申请仅计入工作量。 |
| physical_inventory | 清单交换 | 交换专用属性 | 交换专用单位 | 能源、材料、废物流和采购服务分别保留自身单位。贷款本金、利息、费用、资金划转额、托管余额、估值和贷款价值比均不得作为物理交换数量或分配因子。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 贷款机构收到属于所声明购置贷款产品计划的可识别申请。已放款贷款在贷款机构确认交割和放款时结束，未放款申请在记录最终办理结果时结束。 |
| starting_condition_role | foreground_start |
| product_classification_scope | CPC 3.0 71131 范围内，由美国贷款机构发放的封闭式、第一顺位住宅购置抵押贷款，所购现有住宅拟作为借款人主要住所 |
| recursive_input_rule | 在贷款机构采购服务的实际范围内，将可识别的发放支持服务计入一次。链接范围一致的供应商清单，并扣除与自营工作或其他采购项目重叠的覆盖范围。排除从其他发放机构买入的贷款。 |
| upstream_dataset_requirement | 根据一致的地域、时段、单位及供应商边界，链接可归属的电力、耗材、设备、废物处理和重要外购服务的代表性供给数据。 |
| disclosure | 声明申请和完成节点、场址和渠道、办理结果、供应商与贷款机构的分工、分配因子、跨期未结案调整、排除范围和未解决的数据缺口。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_lender | 纳入贷款机构可归属的申请受理、档案处理、核验、核贷、贷款机构本方的交割准备、放款确认和办理过程中返工。将这些环节归于一项贷款发放产出。完成需要已签署的交割凭证及经核对的放款记录。 | cfpb-reg-x-origination; cfpb-purchase-closing-2024 |
| boundary_unfunded | 纳入符合条件但最终被拒绝、撤回、获批但未完成或因资料不完整而结案的申请所耗用的贷款机构资源。按申请记录的产品计划、拟购置用途、自住意向及拟设抵押顺位识别未放款申请。披露无法判断产品适用性的申请，并另行评估其工作量。逐项保留结果及各环节工作量。待办申请的工作量归入最终结案所属的队列。排除可识别申请进入所声明产品计划前的一般咨询。 | cfpb-hmda-dispositions; ghg-product-standard-2011 |
| boundary_provider | 排除独立贷款经纪和购房者采购的服务，也不以估价或交割服务本身为参考产出。纳入贷款机构对服务结果的审阅和处理。若贷款机构委托并在发放环节使用某项服务，按供应商该项服务的实际可归属范围，作为独立投入链接一次。分开处理借款人采购的服务及已由其他投入覆盖的供应商活动。 | unsd-cpc3-71131-2025; cfpb-reg-x-origination; cfpb-purchase-closing-2024; ghg-product-standard-2011 |
| boundary_downstream | 在交割和放款节点结束所选服务。排除后续账单、还款管理、托管管理、催收、违约处理、贷款出售、证券化和其他资产组合活动。排除作为资产交易的住房购置，以及房屋建造、维护、居住、能源使用和单独报告的融资排放。 | cfpb-mortgage-servicing; pcaf-financed-emissions-2025; ghg-product-standard-2011 |
| boundary_resources | 追踪截至完成节点可归属的场址、工作站、贷款发放系统、实际纸耗、废物和采购服务。筛查其他重要耗用、设备、设施负荷、直接排放和供应商活动。逐项记录适用的交换及自身单位和来源。采用研究披露的重要性准则，并记录省略项和数据缺口。 | ghg-product-standard-2011 |

## 6. 过程清单结构

采用一个贷款机构过程，按申请受理、档案核验与核贷、交割及放款等环节追踪资源。保留已放款和未放款申请各环节的工作量。工作记录用于资源归属，无需作为交换流登记。按凭证识别实际适用的条件流，并依据 `boundary_resources` 筛查其他重要流。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| mortgage_origination | 贷款机构发放符合条件的住宅购置抵押贷款 | required | 声明符合条件的购置贷款产品计划且有交割和放款记录 | foreground_production | 每参考流 |

### 过程：贷款机构发放符合条件的住宅购置抵押贷款（`mortgage_origination`）

#### 输入

##### 产品流

###### 办公用电（`office_electricity`）

采集贷款机构相关场址购买的电网电力。有分表时优先采用分表数据。按电力供应地域拆分，对在其他场址办理的符合条件的工作另行记录供电覆盖范围。

- 选定流：贷款机构办公场址的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的实际供电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`ghg-product-standard-2011`

###### 云端虚拟机计算（`vm_compute`）

适用于贷款机构为贷款发放业务采购的虚拟机计算。按资源类型记录工作负载，并要求供应商清单的服务区域、算力单位和工作负载相匹配。对计算清单未涵盖且重要的存储、网络及其他独立服务另行筛查。供应商场址的用电排除在贷款机构办公用电小计之外。

- 选定流：云端虚拟机计算服务
- 流属性/单位：分配的虚拟处理器时间 / vCPU-h
- 数量规则：每参考流可归属的虚拟处理器用量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_compute`
- 来源：`ghg-product-standard-2011`

###### 办公打印纸（`office_paper`）

适用于贷款机构发放活动耗用的未涂布办公打印纸。记录实际纸种和采购或领用记录。若使用其他纸种，应单独记录。按张采集时，采用有据可查的单张面积和定量，或采用实测单张质量。

- 选定流：未涂布办公打印纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流可归属的耗纸量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_paper`
- 来源：`ghg-product-standard-2011`

###### 贷款机构采购的估价（`purchased_appraisal`）

适用于贷款机构委托并在发放过程中使用的房地产估价。记录实际估价类型、供应商和已验收的交付物。估价服务单独标为采购投入，贷款机构对结果的核查计为内部活动。对其他可归属的委托服务另行建模。

- 选定流：独立住宅房地产估价服务
- 流属性/单位：件数 / Item(s)
- 数量规则：每参考流可归属的已完成合同估价服务件数。
- 数值来源模式：`calculated_value`
- 适用范围：`route_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_appraisal`
- 来源：`unsd-cpc3-71131-2025`; `ghg-product-standard-2011`

#### 输出

##### 产品流

###### 贷款机构已完成的发放服务（`funded_mortgage_output`）

从申请档案识别唯一一笔符合条件的贷款。确认交割和放款后方可计入该项服务。

- 选定流：已放款的第一顺位住宅购置抵押贷款发放服务
- 流属性/单位：件数 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`product_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_cases`
- 来源：`cfpb-purchase-closing-2024`; `cfpb-hmda-dispositions`

##### 废物流

###### 废办公用纸（`waste_paper`）

适用于贷款机构过程弃置的办公用纸。计量交给实际废物接收方的纸量。留档或交付其他接收方的纸张应和产生的废纸分别核算。记录实际处理路径。

- 选定流：废办公用纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流可归属的送处理废纸量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste_paper`
- 来源：`ghg-product-standard-2011`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| allocation_direct_first | 按记录可支持的场址、系统和环节划分过程，将专用资源量直接归到对应活动。未放款申请已完成的工作计入该产品计划实现放款产出的资源消耗。申请办理结果及行政记录不产生共产品抵扣。 | ghg-product-standard-2011; cfpb-hmda-dispositions |
| allocation_shared_work | 每个共享资源池和计量区间，应采用具有因果联系、范围和单位一致的活动指标，覆盖资源池的全部使用职能。优先采用资源计量或带标签的系统消耗记录。仅当实测负荷随活动变化，或选定的占用指标能代表常态负荷时，才能将工作站或现场作业的记录时间用于剩余的共用办公资源池。记录因子、覆盖范围、资源池位置、经核对的份额，以及重要代理因子的敏感性。贷款管理、其他贷款产品等职能排除在分子之外，但其占用同一资源池的用量须计入分配因子总量。 | ghg-product-standard-2011 |
| allocation_period | 将报告期内有最终办理结果的符合条件申请归为同一队列。归集队列内申请各环节的可归属资源，包括有记录支持的前期工作。未结案申请的已做工作结转至该申请最终结案的报告期。共享资源量及分配因子须取自同一场址、资源及计量区间，并核对转入、转出量。对于重要资源，若无法充分关联申请或核对跨期归属，视为清单不完整。 | ghg-product-standard-2011; cfpb-hmda-dispositions |
| allocation_capital | 办公和信息技术设备负荷重要时，按有记录的寿命期总服务工作量及符合条件的用量份额进行分配。如果采购服务已覆盖适用的设备，则该设备及其关联生命周期清单仅计一次。 | ghg-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_cases | mortgage_origination | 已放款产出和队列 | 贷款发放系统、交割和放款登记 | 假名化的申请及贷款标识；产品计划；购置用途和自住意向；房产所在州及抵押顺位凭证；渠道；受理、决定、签署交割和放款时间；最终办理结果；冲销 | 关联申请档案、已签署的交割文件和经核实的贷款机构放款记录。按有效交割与放款两者中较晚的时间确认产出。计数前处理重复、冲销及相互矛盾的记录。未放款申请按记录的最终办理结果日期归属。 | Item(s) | 每次事件；期末核对 | 报告期内核对前期工作、转入量和转出量 | 声明的贷款机构、产品及运营范围 | 每参考流 | 已脱敏的匹配和异常记录、经授权的核对及最终办理结果汇总 |
| cp_work | mortgage_origination | 资源归属 | 环节与资源工作量日志 | 假名化申请标识；日期和场址；作业环节；活动或分配因子测量值；资源或供应商；产品计划和最终办理结果；资源池使用者 | 将自营及供应商的工作追溯至申请档案。按资源、场址及计量区间分层。分配前核对符合条件的队列、未结案申请和其他资源池使用者。 | 各资源分配因子自身的单位 | 每次作业事件记录并按计量区间核对 | 报告期内有最终办理结果的申请所涉服务区间，包括可关联的前期工作 | 声明的申请所用全部服务场址及供应商 | 每参考流 | 分配因子测量值、与申请的关联、覆盖范围和资源池核对 |
| cp_electricity | mortgage_origination | 电网电力 | 电表和用电账单 | 供电场址和地域；电表标识；计量区间；kWh；专用或共用范围；覆盖的使用者及因子 | 直接追踪专用电表用量。仅将共用电力按 `cp_work` 中相同范围的工作量或占用记录分配。 | kWh | 每个计量或结算区间 | 与 `cp_work` 对应的服务实际发生区间 | 声明的可识别供电的贷款办理办公场址 | 每参考流 | 电表记录、供电地域及覆盖范围一致性 |
| cp_compute | mortgage_origination | 云计算 | 供应商计量及带标签的工作负载记录 | 租户和工作负载标识；区域；资源配置；实际运行 vCPU-h；计量区间；供应商清单边界 | 提取按配置和区域标记的发放业务计算用量。用工作负载记录和供应商范围核对共用服务。 | vCPU-h | 每个用量窗口及结算区间 | 与 `cp_work` 对应的服务实际发生区间 | 为声明的申请提供服务的签约云计算场址 | 每参考流 | 用量计量、工作负载标签和匹配的供应商地域及边界 |
| cp_paper | mortgage_origination | 打印纸 | 库存领用及打印记录 | 场址及区间；纸种；领用或耗用质量；换算时的张数、单张面积和定量；环节标识 | 优先采用实测耗用质量。根据出库或打印记录核对库存变动和耗用量。 | kg | 每次领用或打印记录区间 | 与 `cp_work` 对应的服务实际发生区间 | 声明的贷款机构场址 | 每参考流 | 库存核对记录、纸张规格或称重记录 |
| cp_appraisal | mortgage_origination | 采购估价 | 服务订单和已验收报告 | 假名化申请标识；供应商；估价类型；委托和完成日期；验收及供应商边界 | 将由贷款机构委托且实际使用的估价与队列内申请关联。统计交付份数，并核对取消及重复记录。 | Item(s) | 每份验收报告 | 与 `cp_work` 对应的服务实际发生区间 | 仅限贷款机构委托的供应商 | 每参考流 | 服务订单追溯、报告验收记录和供应商清单范围 |
| cp_waste_paper | mortgage_origination | 废办公用纸 | 废物转移及称重记录 | 场址及区间；材料及收集质量；处理范围；接收方及处理路径；对应的作业 | 将有记录的废纸与贷款机构发放活动匹配。用废纸专项凭证核对共用收集量，记录重要的库存废纸结转。 | kg | 每次收集或转移 | 服务实际发生区间，披露处理时间和库存结转 | 声明场址和实际接收方 | 每参考流 | 废物质量记录、覆盖范围和处理凭证 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_funded | funded_mortgage_output | 在声明的队列内，统计完成有效交割且已确认放款的各笔符合条件的贷款。核对作废及重复记录后，以两项有效事件中较晚者确定所属报告期。仅在计数 N 为正时归一化。报告期内没有放款时，保留工作记录，不出具每笔贷款结果。产品和运营范围可比时，可将这些申请纳入有据可查的连续报告期。 | cp_cases | N，即符合条件的已放款贷款笔数 | cfpb-purchase-closing-2024; cfpb-hmda-dispositions |
| attributable_resource | 除参考产出之外的所有清单行 | 对每项交换 X，合计可直接追溯到队列内申请的数量和可归属的共享资源量。对每组匹配的场址、资源及计量区间，将共享资源量乘以队列内工作量因子除以同一资源池所有使用者的工作量因子。合计分配量时不得重复计入已直接归属的数量。核对资源池因子分母为正且分配份额守恒。将 X 的总量除以 N，得到每参考流的数量。 | cp_work; cp_electricity; cp_compute; cp_paper; cp_appraisal; cp_waste_paper; N; 适用的供应商或资产记录 | 每项交换按自身单位表示的每次发放服务可归属数量 | ghg-product-standard-2011 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_case_cohort | 产出及工作量记录 | 核对产品适用性、贷款机构角色、最终办理结果、去重和分期。保留申请各阶段工作量，包括未放款和结转申请，并以汇总形式对外报告以保护借款人标识。 | cp_cases; cp_work |
| quality_allocation | 共享资源池 | 核查重要资源池的范围匹配、因果因子、正分母及份额核对。保留实测数量记录，并评估重要代理因子选择的敏感性。 | cp_work; 计量、供应商和工作量凭证 |
| quality_inventory | 物理及服务交换 | 区分有据可查的不适用项和缺失数据。确认供应商及废物接收方的覆盖范围、各用流身份、地理及时间代表性和原始计量单位。本规则不提供缺省消耗量、排放因子或融资排放乘数。 | 各资源采集协议、验收的上游数据集及披露的缺口 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validate_completion | 要求唯一参考产品产出为 1 Item(s)，表示一笔为购置现有主要住所而发放的、符合条件的封闭式第一顺位抵押贷款。核验贷款机构授信和放款、交割及放款凭证、贷款计数的唯一性，以及声明报告期内的正放款笔数。 | cfpb-reg-x-origination; cfpb-purchase-closing-2024; cfpb-hmda-dispositions |
| validate_dispositions | 将已放款和未放款的办理结果与载有日期的申请和工作记录核对。纳入被拒绝、撤回、获批但未完成、或因资料不完整而结案的可归属工作。确认前期工作和仍未结案申请的跨期归属。 | cfpb-hmda-dispositions; ghg-product-standard-2011 |
| validate_attribution | 核对队列匹配、直接与共享资源的分离、因子与资源所属区间的匹配、分配守恒、明确的供应商边界及原始单位。重要资源缺失或无法解决的归属使清单不完整。 | ghg-product-standard-2011 |
| validate_exclusions | 核对经纪、单独估价、放款后的贷款管理、贷款交易及证券化均已分开。核验贷款机构采购的可归属服务输入仅计一次。确认货币、房产使用和资产组合融资排放均排除在发放服务物理清单之外。 | unsd-cpc3-71131-2025; cfpb-reg-x-origination; cfpb-mortgage-servicing; pcaf-financed-emissions-2025 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | lender_residential_purchase_mortgage_origination |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 一个相容的贷款机构发放服务组成部分，产品计划、适用渠道、队列、运营地域和经核验范围均匹配 |
| excluded_use | 通用抵押贷款基准、贷款机构资产组合足迹、信贷决定或贷款合规声明、房产足迹、贷款管理或证券全生命周期 |
| required_metadata | 参考流限定信息、报告期及场址、最终办理结果及放款笔数、供应商职责、资源覆盖范围及分配 |
| required_quality_disclosure | 适用性及放款凭证、未结案申请核对、供应商清单范围及质量、重要缺口和分配因子，以及排除项 |
| update_trigger | 信贷产品、贷款机构或供应商职责、发放渠道、场址或服务区域、完成凭证、数据覆盖或共享资源因子变更 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71131-2025 | official_guidance | 联合国统计司《中央产品分类》第 3.0 版解释性说明，2025 年 6 月 30 日，第 382 页，类别 7113、子类 71131。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 71131 涵盖居民用地或建筑的抵押购置贷款和房屋净值贷款，明确排除另行归类的单独估价服务。 |
| cfpb-reg-x-origination | official_guidance | 美国消费者金融保护局，Regulation X § 1024.2 定义，访问于 2026-12-02。https://www.consumerfinance.gov/rules-policy/regulations/1024/2/ | 将申请、贷款处理、核贷及放款列为发放环节，并区分贷款机构和中介角色。用作美国业务流程证据。 |
| cfpb-purchase-closing-2024 | official_guidance | 美国消费者金融保护局，房地产购置抵押贷款交割流程，更新于 2024-05-22，访问于 2026-12-02。https://www.consumerfinance.gov/ask-cfpb/im-about-to-close-on-a-real-estate-purchase-transaction-with-a-mortgage-what-can-expect-in-the-mortgage-closing-process-en-1905/ | 已签署的本票和担保文件、与交割代理的接口及贷款机构在住房购置交割时的放款。 |
| cfpb-hmda-dispositions | official_guidance | 美国消费者金融保护局，Regulation C § 1003.4 官方解释，第 4(a) 和 4(a)(8)(i) 段，访问于 2026-12-02。https://www.consumerfinance.gov/rules-policy/regulations/1003/interp-4/ | 区分发放、买入及未放款申请的各类结果。资源队列和放款节点是本规则的建模约定。 |
| cfpb-mortgage-servicing | official_guidance | 美国消费者金融保护局，《抵押贷款机构和贷款管理机构有何区别？》，访问于 2026-12-02。https://www.consumerfinance.gov/ask-cfpb/whats-the-difference-between-a-mortgage-lender-and-a-mortgage-servicer-en-198/ | 还款管理、托管管理及持续贷款管理的服务提供方及生命周期角色。 |
| ghg-product-standard-2011 | standard | 世界资源研究所与世界可持续发展工商理事会，温室气体核算体系《产品生命周期核算与报告标准》，2011 年，第 7 至 9 章，访问于 2026-12-02。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 可归属过程边界、代表性数据、过程细分和因果分配原则。贷款业务分期方法和分配因子需由前景数据支持。 |
| pcaf-financed-emissions-2025 | standard | 碳核算金融伙伴关系，《全球温室气体核算与报告标准》A 部分：融资排放，第三版，2025 年，第 5.5 节，访问于 2026-12-02。https://carbonaccountingfinancials.com/files/standard-launch-2025/PCAF-PartA-2025-V3.pdf | 住宅融资相关排放的独立资产组合层级核算。 |
