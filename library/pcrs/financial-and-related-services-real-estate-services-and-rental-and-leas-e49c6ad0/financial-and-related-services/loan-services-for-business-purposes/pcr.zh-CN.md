---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.loan-services-for-business-purposes
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 企业收购无担保定期贷款放款服务

## 1. 范围与适用性

适用于在一项明确用于企业收购的无担保定期贷款安排下，向企业借款人实际交付一笔贷款的服务。信贷提供方以贷款人身份出资。银团贷款可由行政代理行协调放款并将贷款人提供的资金交付借款人。同一机构可以同时承担两种职责。本范围窄于 CPC 3.0 子类 71151。该子类还涵盖向其他有经营用途的借款人发放贷款，以及备用承诺、透支、信用证和承兑等信贷服务。来源 `unsd-cpc3-71151-2025`。

The Toro Company 与兼任行政代理行和贷款人的 Bank of America, N.A. 以及分别承担贷款承诺的其他贷款人签订了定期贷款协议。协议规定在三年期和五年期两项贷款安排下，分别由各参与贷款人同时出资。Toro 披露，其于 2019 年 4 月 1 日完成对 The Charles Machine Works, Inc. 的收购，并于当日全额支用两项无担保定期贷款安排的可用额度，为部分收购价款提供资金。三年期安排放款 2 亿美元，五年期安排放款 3 亿美元。Toro 另披露在独立的循环信贷协议下支用 2 亿美元。这些金额用于识别贷款安排及支用。已签署协议确立各方职责和交付程序，4 月 1 日的 8-K 表披露实际借款与收购完成，后续 10-Q 表确认两项定期贷款均已到账。协议允许向借款人账户入账或电汇。公开文件未证实实际转款渠道，也未披露贷款人层面的实物活动数据。来源 `sec-toro-term-agreement-2019`、`sec-toro-acquisition-closing-2019` 和 `sec-toro-q3-term-funding-2019`。

边界起于贷款人针对该收购及所选贷款安排开展个案评估与准备工作，止于代理行或双边贷款的贷款人核对原始放款并确认所选安排下的款项已可供借款人使用。纳入截止点前交付所必需的纠正工作。企业收购本身及向卖方支付价款、借款人和被收购方的运营与基础设施，以及为其产品提供融资均超出服务边界。排除独立收购顾问服务、证券发行、循环贷款及其他单独支用、有担保贷款和担保物相关工作、商户结算、其他交易的后续清算，以及后续贷款管理、还款和催收。来源 `sec-toro-term-agreement-2019`、`sec-toro-acquisition-closing-2019` 和 `sec-toro-q3-term-funding-2019`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.loan-services-for-business-purposes |
| classification_refs | CPC 3.0 71151 经营用途贷款服务（较窄范围） |
| covered_products | 一项企业收购无担保定期贷款安排下贷款人提供的一笔已完成的放款 |
| excluded_products | 未放款的承诺、循环或有担保信贷、其他放款、贸易或消费融资、独立收购顾问及证券发行、商户结算、收购及借款人活动、放款后管理 |
| representative_product | 由贷款人和行政代理行参与、向企业借款人交付的一笔已放款的三年期无担保收购定期贷款 |
| production_route | 针对所选贷款安排开展资信评估和文件准备 → 核验提款及交割条件 → 放款并核对该安排下已可供借款人使用的款项 |
| market_state | 已交付且放款已核对 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 向企业借款人实际交付并核对一笔用于已识别企业收购的无担保定期贷款。 |
| How much | 一项贷款安排下对借款人完成的一笔放款。 |
| How well | 贷款安排层级的记录将贷款人职责、已授权提款、交割条件已满足或已正式豁免的状态，以及原始款项可用证明关联至同一笔放款。 |
| How long or cycle | 自最早可归属该安排的贷款人个案活动开始，至核对原始放款及确认款项可供借款人使用。 |
| reference_flow_link | `funded_acquisition_term_advance` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已交付的企业收购无担保定期贷款放款服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 研究内部贷款安排及放款索引; 企业收购用途; 无担保定期贷款方式及期限; 各纳入贷款人、代理行和供应商的职责; 首末纳入节点; 实际放款及款项可用证据; 截止点的重复及冲销筛查; 所覆盖场址和活动期间; 共享资源驱动因素及覆盖缺口 |

以脱敏节点证明确认是否符合范围。计数属性与单位组用于确定计量基准。本范围服务须单独匹配原生交换流 UUID。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_funded_advance` | funded_acquisition_term_advance | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 通过 cp_advance 核实所选安排下原始放款及款项可用后，对借款人计一项已完成的产出。合并同一笔放款的各贷款人出资及重复或修正转款记录。截止时未完成、已取消或全额冲销的放款均不计入。即使在同一次收购交割时出资，不同贷款安排仍分别计数。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 企业借款人提出明确的收购无担保定期贷款需求，贷款人开始个案工作。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 贷款人及可归属代理行工作，直至核对一笔明确的无担保收购定期贷款放款 |
| recursive_input_rule | 对有证据的受托交付活动仅计一次，使用相容的供应商清单或有记录的组成资源。组成资源仅补充未覆盖的工作。 |
| upstream_dataset_requirement | 按实际服务技术、场址、时段、供应商覆盖和相容单位，匹配实物投入、外购服务和设备清单。关联所选工作产生废弃物的适用处理过程，包括放款截止点之后发生的处理。 |
| disclosure | 声明贷款安排、借款及交付职责、收购用途、起点及放款核对截止点、排除的其他放款、参与场址和供应商、分配及覆盖缺口。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_funding` | 初始授信准备及放款交付 | 纳入贷款人个案评估和贷款安排准备、提款及交割证据核查、放款指令，以及贷款人用于核对支付和确认借款人可用款项的操作。收购交割证据用于资格判断。边界止于原始放款及可用性核对，排除后续贷款监控、利息账单、还款、逾期处理、重新定价及再融资。 | unsd-cpc3-71151-2025, sec-toro-term-agreement-2019, sec-toro-acquisition-closing-2019, sec-toro-q3-term-funding-2019 |
| `boundary_participants` | 贷款人、代理行及其他提供方 | 按职责记录划分贷款人和行政代理行活动。纳入各参与贷款人的合格交付工作及相关代理或受托工作。代理协调及各贷款人出资都是面向借款人同一项产出的一部分。单个贷款人或代理行的清单只覆盖该产出的一部分。记录所覆盖的职责，并量化或披露参与方的覆盖缺口。排除独立经纪、收购顾问和证券发行、为其他交易提供的银行间操作，以及借款人或被收购方的收购与经营活动。 | sec-toro-term-agreement-2019, sec-toro-acquisition-closing-2019 |
| `boundary_resources` | 重要环境交换 | 纳入贷款人、代理行及有据供应商执行所选工作可归属的公用工程、设备、数字基础设施、材料、废弃物及排放。贷款本金、转款、承诺、利息、对价和收费皆为财务记录。可据此核实交付方式、时间或提供方职责，并将这些数额置于实物清单及分配之外。 | sec-toro-term-agreement-2019, sec-toro-q3-term-funding-2019, ghg-protocol-product-2011 |

## 6. 过程清单结构

以下交换应结合实际记录核验是否发生。另筛查有据的燃料或热力、自有服务器、网络设备、冷却水、通信与存储服务、不同出行方式、用品、分类废弃物和排放。将每项重要交换按相应过程及方向分行记录，区分场址和供应商覆盖。缺少记录时保留覆盖缺口，省略交换前应取得证实未发生的证据。公开贷款文件不提供实物数量或范围。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| acquisition_advance_delivery | 发起、放款并核对一笔收购定期贷款 | required | 对符合范围的一项无担保定期贷款安排开展专属工作，并确认原始款项可用 | 前景生产 | 每参考流 |

### 过程：发起、放款并核对一笔收购定期贷款（`acquisition_advance_delivery`）

#### 输入

##### 产品流

###### 场址用电（`facility_electricity`）

若参与设施使用电力完成该工作，按场址及计量间隔核对实际电表覆盖，对共享电力，采用与负荷相关的驱动因素。例如，共享设备的负荷不同时，可在取得所需计量数据的情况下以功率加权运行时长作为驱动因素。区分供应商清单已涵盖的电力。

- 选定流：设施用交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的经计量或核对的电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_resources`
- 来源：ghg-protocol-product-2011

###### 笔记本电脑制造份额（`laptop_share`）

员工使用笔记本电脑进行所选安排的评估、文件审核或放款操作时，按设备使用寿命内有记录的有效使用份额，分配实际配置的制造清单。运行用电应计入覆盖该用电的电力或供应商清单。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流可归属的笔记本电脑制造份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_resources`
- 来源：ghg-protocol-product-2011

###### 托管虚拟计算（`hosted_compute`）

当供应商提供虚拟计算以完成纳入范围的文件核验或放款工作时，按服务区域与配置采集实际用量。匹配相容的算力时长，并记录服务清单是否覆盖用电、设备及冷却。

- 选定流：托管虚拟中央处理器计算服务
- 流属性/单位：虚拟中央处理器时长 / vCPU*h
- 数量规则：每参考流可归属的相容虚拟中央处理器算力时长。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_resources`
- 来源：ghg-protocol-product-2011

###### 复印纸（`copy_paper`）

参与方实际使用未涂布办公复印纸审核或保存交割记录时，将纸张用量匹配至相应工作。按张采集时，使用已核实的纸张定量及单张尺寸。

- 选定流：未涂布办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流可归属的复印纸消耗质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_resources`
- 来源：sec-toro-term-agreement-2019, ghg-protocol-product-2011

#### 输出

##### 产品流

###### 已完成的无担保收购定期贷款放款（`funded_acquisition_term_advance`）

将放款记录与同一安排下可供借款人使用的款项核对一致后，计入交付服务。

- 选定流：已交付的企业收购无担保定期贷款放款服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_advance`
- 来源：unsd-cpc3-71151-2025, sec-toro-term-agreement-2019, sec-toro-acquisition-closing-2019, sec-toro-q3-term-funding-2019

##### 废物流

###### 废弃办公复印纸（`discarded_copy_paper`）

纳入参与方在边界内工作期间废弃且可单独识别的未涂布办公复印纸质量。确认实际废弃物处理路线，并核实供应商是否已报告该处理活动。

- 选定流：废弃未涂布办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流可归属的废弃复印纸质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_resources`
- 来源：ghg-protocol-product-2011

## 7. 分配与联产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_by_activity` | 贷款人、代理行及供应商的共享资源池 | 优先直接归属实测资源。按参与实体、工作、场址、资源和时段细分剩余资源池，采用完整的对应驱动因素，如同基准的设备有效使用时长或实测计算工作负载。资源池同时服务于其他定期安排、循环贷款、其他项目或未成功放款时，将这些活动纳入相应驱动因素的分母。与各资源原始总量核对。存在重要影响时，说明另一有据且合理的驱动因素对结果的影响。披露剩余的重要归属缺口。 | sec-toro-term-agreement-2019, ghg-protocol-product-2011 |
| `allocate_single_advance` | 已放款安排的贷款人及代理行投入 | 对所选安排加总相容且互不重叠的资源份额。参与贷款人及代理行共同交付的放款只计一次。根据有据活动量分配不同定期贷款安排实际共享的工作。合同承诺比例、放款金额、利息、收费及收购金额均不作为实物资源代理指标。 | sec-toro-term-agreement-2019, sec-toro-acquisition-closing-2019, ghg-protocol-product-2011 |

## 8. 前景数据采集、计算和质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_advance | acquisition_advance_delivery | 产出资格及放款证明 | 已脱敏的贷款安排及放款节点证明 | 研究内部贷款安排及放款索引、用途、担保状态和期限、贷款人及代理行职责、起始节点、提款及交割条件状态、放款及款项可用证明、截止点、重复及冲销状态 | 核对已签署的贷款安排、交割证据以及代理行或双边贷款贷款人关于原始放款已可用的确认。就地复核受保护的底层证据，仅记录必要的脱敏证据以及场址或工作负载汇总信息。数据集排除账户标识、转款指令、签署文件、信贷评估及私有银行记录。 | Item(s) | 每笔声明的放款一次，截止时确认 | 最早可归属该安排的工作至放款及款项可用核对结束 | 负责放款与确认的贷款人及代理行 | 每参考流 | 贷款安排与款项可用证明匹配，重复及冲销情况已核对 |
| cp_resources | acquisition_advance_delivery | 实物资源及供应商覆盖 | 计量、设备使用、供应商报告、材料及废弃物记录 | 研究内部放款索引或汇总驱动因素、实体及职责、任务、场址、时段、资源、原始单位与总量、可归属驱动量和完整分母、供应商范围、重叠及缺口 | 使用计量数据和可追溯的脱敏任务、设备及供应商记录。使每项实物量与任务及供应商范围匹配。核实分配驱动总量，按张数换算纸张质量时核实单张尺寸及定量。核对有据的未发生项、覆盖缺口及重叠。 | 各交换的原始单位 | 各项任务或资源计量间隔 | 自起点至截止点对放款有实际贡献的工作 | 贷款人、代理行及实际第三方服务场所 | 每参考流 | 一致的活动日志及计量、资产、供应商或废弃物记录，完整的分母和覆盖重叠核对 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `inventory_per_advance` | 所有清单行 | 对各相容实物交换，汇总可直接归属的量及排除重复后的剩余资源池份额。各剩余资源池的分配量为实测实物总量乘以该笔放款在完整因果驱动因素中的实测份额。根据张数求质量时，乘以已核实的单张面积和单位面积质量，转换为 kg。按每参考流报告各项数量。对所选安排下符合范围的已完成放款计一次，并将未解决的重要数量或份额列为数据缺口。 | cp_advance, cp_resources | 一笔合格放款以及每参考流的可归属数量，并列明覆盖缺口 | sec-toro-term-agreement-2019, ghg-protocol-product-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_funding_proof | 产品资格与截止点 | 核查收购目的、无担保定期安排、贷款人与代理行各自职责、交割证据和已核对的原始款项可用性。仅保留核验所需的最少脱敏节点证据。公开文件证明该历史路线实际发生。前景建模须使用另行核实的活动数据。 | cp_advance 以及已脱敏、可追溯的贷款安排和放款证明 |
| dq_inventory | 资源代表性与完整性 | 核实各重要交换的单位、技术、地点、时段、驱动因素覆盖及供应商范围。区分证实未发生、未覆盖以及数量或交换流身份未确定的项目。 | cp_resources、原始总量、驱动因素核对及供应商覆盖记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_advance` | 产品资格与交付 | 要求证明无担保收购定期贷款安排、借款用途、出资贷款人、已授权提款及款项实际可供借款人使用。排除仅签署未出资的承诺、截止时未经核实或已全额冲销的放款及独立循环贷款支用。确认放款截止点使后续贷款管理和还款排除在清单外。 | unsd-cpc3-71151-2025, sec-toro-term-agreement-2019, sec-toro-acquisition-closing-2019, sec-toro-q3-term-funding-2019 |
| `validate_count_and_roles` | 参考产出与参与方归属 | 核查一项关联的参考产出及唯一贷款安排放款索引。拒绝因贷款人出资、代理转款、重试或记录副本而把同一原始放款列为多项服务产出。同时出资的不同贷款安排仍需分别记录，并证明提供方兼任的职责。 | sec-toro-term-agreement-2019, sec-toro-acquisition-closing-2019 |
| `validate_inventory_coverage` | 前景及上游投入与产出 | 核查场址、单位、重要数量、因果驱动因素分母及重叠检查。财务数额排除在实物交换之外。将重要数据缺失或归属未定视为不完整，任何声称未发生的事项均须有证据。确认数据集排除了私有个案、账户及信贷记录。 | sec-toro-term-agreement-2019, ghg-protocol-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型贷款服务单元过程，涵盖一笔已放款的企业收购无担保定期贷款的交付及可归属的代理行活动 |
| downstream_use | 评估向企业借款人交付指定放款服务产生的环境交换。 |
| allowed_use | 采用已核实的个案及实物活动记录。在贷款路线、交付截止点、参与方范围、时段、技术和分配一致时比较个案。 |
| excluded_use | 贷款全期影响、信贷或收购建议、投融资排放、收购或被收购企业的影响、其他贷款或支付服务，以及代表 CPC 71151 的完整范围 |
| required_metadata | 研究内部贷款安排及放款索引、用途、期限与担保状态、参与方及其职责、起点与放款截止点、场址、范围和数据覆盖 |
| required_quality_disclosure | 披露放款及归属证据、公开证据局限、缺失的实物数据及未确定的原生交换流标识、供应商覆盖重叠、敏感性和有依据的排除事项。 |
| update_trigger | 贷款或放款路线、代理行职责、款项可用证据、截止点、服务技术、分配或供应商覆盖改变 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71151-2025 | official_guidance | [联合国统计司，《CPC 3.0 解释说明》，2025 年 6 月 30 日，PDF 第 383 页，子类 71151](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=383) | 较宽分类范围内的经营用途贷款及其他信贷服务 |
| sec-toro-term-agreement-2019 | literature | [The Toro Company，2019 年 3 月 19 日已签署的定期贷款协议，附件 10.1，第 2.01–2.02、4.01–4.02、9.02–9.03 和 10.01 节、签字页及附表 I](https://www.sec.gov/Archives/edgar/data/737758/000156459019008652/ttc-ex101_6.htm) | 分别承担的贷款承诺、行政代理行和贷款人职责、提款与交割证据、允许的放款方式。允许方式无法确定实际转款渠道，文件要求无法证明印刷或其他资源使用。 |
| sec-toro-acquisition-closing-2019 | literature | [The Toro Company，2019 年 4 月 1 日 8-K 表，第 2.01、2.03 项](https://www.sec.gov/Archives/edgar/data/737758/000156459019010444/ttc-8k_20190401.htm) | 收购实际完成及两项无担保定期贷款全额支用，另行披露循环信贷支用。未提供贷款人层面的实物活动数据。 |
| sec-toro-q3-term-funding-2019 | literature | [The Toro Company，截至 2019 年 8 月 2 日季度的 10-Q 表，附注 6“定期贷款协议”，第 18–19 页](https://www.sec.gov/Archives/edgar/data/737758/000073775819000023/ttc0802201910q.htm) | 两项无担保定期贷款于 4 月 1 日实际到账并用于收购，后续提前还款为单独活动。未提供实物资源清单。 |
| ghg-protocol-product-2011 | standard | [世界资源研究所及世界可持续发展工商理事会，《产品生命周期核算与报告标准》，2011 年，第 7–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 边界、数据采集和质量、过程细分及因果分配。未提供定期贷款服务的资源数量或范围。 |
