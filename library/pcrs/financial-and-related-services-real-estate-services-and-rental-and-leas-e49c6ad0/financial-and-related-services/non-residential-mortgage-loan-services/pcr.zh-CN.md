---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.non-residential-mortgage-loan-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 工业冷库收购抵押贷款发放服务

## 1. 范围与适用性

适用于直接贷款方为收购既有非住宅工业冷库建筑发放的一笔第一顺位抵押贷款，由所收购的不动产提供可执行的抵押担保。参考服务要求贷款交割生效，并核实用于收购的首笔资金已实际划付。该范围窄于 CPC 3.0 的 71132，后者涵盖由所收购非住宅土地或建筑物担保的收购贷款，房地产估价服务另属 72240。参考服务由实际授信并出资的贷款方提供。来源 `unsd-cpc3-71132-2025`、`rmrm-londonderry-close-2021`。

2021 年 4 月 6 日，RMR Mortgage Trust 为收购美国新罕布什尔州伦敦德里的两座工业冷库建筑发放了一笔第一顺位抵押贷款。该机构于 4 月发布的交割公告披露，交割时实际初始放款约 3,420 万美元。向美国证券交易委员会提交的 7 月招股书将 3,924 万美元的承诺本金分为 3,420 万美元初始放款和另行保留的 504 万美元后续额度。其截至 6 月 30 日的 10-Q 报告列明了同一工业贷款的 4 月 6 日发放日期，并披露 6 月 30 日本金余额为 3,425.1 万美元。两座建筑属同一笔贷款。交割公告另列明贷款方的管理机构为 Tremont Realty Capital，Cushman & Wakefield 则为借款方发起人 KPR 的顾问，二者职责不同。来源 `rmrm-londonderry-close-2021`、`sec-rmrm-prospectus-2021`、`sec-rmrm-q2-2021`。

公开记录可证明历史案例的贷款方、用途、抵押物类别、发放和初始拨款。建立前景数据集还需要实际抵押凭证、脱敏后的收购结算及贷款划款核对记录、贷款发放作业的日期和责任分工，以及相应的实物清单。6 月余额、承诺金额及后续额度对应不同时间点的财务状态，不能据此给出实物交换数量或其他研究的默认值。

排除住宅抵押贷款、再融资、仅用于施工的融资、一般商业信贷、股权担保或无担保贷款，即使这些活动涉及相同借款方或地点。排除独立经纪、财务咨询、估价和结算协助作为参考输出。若贷款方实际采购了支持本笔发放的估价、法律或其他服务，其可归属资源作为投入仅计一次。排除所收购物业的建设、运营、制冷及租户活动，以及后续贷款管理与划款、贷款转让或证券化、融资来源方运营、发放后资金用途所涉及的活动。来源 `unsd-cpc3-71132-2025`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.non-residential-mortgage-loan-services |
| classification_refs | CPC 3.0 71132 非住宅抵押贷款服务（范围更窄） |
| covered_products | 直接贷款方为收购既有工业冷库不动产发放并实际初始拨款的一笔第一顺位抵押贷款，以所收购不动产提供担保 |
| excluded_products | 住宅贷款、再融资、仅用于施工的融资、一般商业信贷、股权担保或无担保信贷、独立的经纪、财务咨询、估价和结算服务、后续管理及拨款、贷款转让、证券及物业运营 |
| representative_product | 一笔有据可查、已初始拨款的第一顺位抵押贷款，用于在同一贷款交易中收购两座既有工业冷库建筑 |
| production_route | 受理指定贷款案件 → 授信审查与抵押物核查 → 编制文件并完成建档 → 抵押贷款交割生效并核对初始拨款 |
| market_state | 已交割并实际初始拨款的收购抵押贷款发放服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 直接贷款方向收购方提供一项贷款发放服务，以其收购的既有工业冷库不动产设立第一顺位抵押 |
| How much | 一笔已完成发放且已实际初始拨款的合格抵押贷款，包括该贷款抵押的全部建筑 |
| How well | 证据须证明收购用途、可执行的第一顺位抵押、放贷与借款方职责、交割生效及初始拨款均对应同一贷款 |
| How long or cycle | 自有记录的贷款受理起，直至交割生效、核对首笔资金划付并有记录地完成交割移交。按适用完成节点中最后一个节点截止。 |
| reference_flow_link | `funded_origination` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已初始拨款的工业冷库收购抵押贷款发放服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 脱敏案件标识; 责任贷款机构及出资角色; 借款方的收购角色; 可证实的收购用途; 工业冷库抵押物类别与范围; 第一顺位抵押的可执行状态; 受理与交割生效日期; 初始拨款凭证与日期; 交割移交与截止节点; 纳入的地点和供应商; 排除的后续拨款和贷款管理; 重要覆盖缺口 |

以职责和可核对的证据索引关联同一案件。数据集不得包含账户号码、借款方个人识别信息或未经脱敏的贷款文件。同一笔合格贷款只计一次，无论涉及多少文件、产权地块、抵押建筑或初始拨款的分笔划付。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `funded_origination_count` | funded_origination | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 按 cp_completion 核对同一笔贷款的收购、抵押、交割生效与初始拨款后记录一个输出。属于同一首笔拨款的有据划付合为一个拨款节点。承诺、未拨款交割、后续拨款或单独报告均不另计输出。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 直接贷款方就已明确的既有工业冷库不动产及具有收购身份的借款方建立有据可查的收购贷款案件 |
| starting_condition_role | foreground_start |
| product_classification_scope | 直接发放收购抵押贷款，至交割生效、核对初始拨款并完成交割移交为止 |
| recursive_input_rule | 符合范围的供应商清单或有证据的组成活动仅计一次。组成活动用于填补供应商清单未覆盖的部分。 |
| upstream_dataset_requirement | 将贷款方与受托服务的实际用电、设备制造、托管资源、出行、物料及处理过程与服务地区、技术和时段匹配。披露未经核实的关联。 |
| disclosure | 说明放贷执行与资金责任主体、抵押与收购证据、阶段和供应商边界、投入地点与时间覆盖、分配驱动因素、排除项及未解决的交换。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_origination` | 贷款方服务 | 纳入受理、案件准备、授信和抵押物核查、贷款专属文件准备及建档、协调交割、核对首次拨款与移交交割文件。纳入同一已拨款案件的有据返工。单独记录不相关的业务拓展及未成功的申请，其无合格输出。 | unsd-cpc3-71132-2025, rmrm-londonderry-close-2021, ghg-protocol-product-2011 |
| `boundary_roles` | 贷款方及其他服务方 | 归集责任贷款机构及代表该机构的管理方实际完成的作业。贷款方采购的估价与法律支持须有实际用途证据且范围相符，方可计为投入。借款方独立委托、物业交易本身及物业运营不在本服务范围内。将后续贷款管理、追加拨款、证券发行或配售及融资来源方活动分开。 | unsd-cpc3-71132-2025, rmrm-londonderry-close-2021, sec-rmrm-prospectus-2021 |
| `boundary_physical` | 资源交换 | 筛查重要公用设施消耗、设备制造与使用、托管、通信、可归属出行、耗材、废物及直接排放。对实际存在的其他交换逐项记录身份、范围、实物数量或明确的数据缺口。承诺额、实拨金额、本金、利息、费用及物业价值仅为财务背景。 | ghg-protocol-product-2011, sec-rmrm-prospectus-2021, sec-rmrm-q2-2021 |

## 6. 过程清单结构

将实测服务清单归入实际承担放贷作业的地点。抵押建筑的位置用来界定服务范围，相关用电地点应按实际作业确认。对于实证记录中发现的其他重要活动，逐项新增单一交换。披露尚缺数量或身份的交换，并以证据说明任何确认未发生的活动。历史公开案例未提供资源用量或默认范围。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| origination | 发放符合范围的收购抵押贷款并完成初始拨款 | required | 实际开展该笔贷款的授信审核和处理，直至交割生效、核对初始拨款并有据完成交割移交 | 前景生产 | 每参考流 |

### 过程：发放符合范围的收购抵押贷款并完成初始拨款（`origination`）

#### 输入

##### 产品流

###### 办公用电（`office_electricity`）

记录实际从事贷款方作业的办公场所获得的交流电。核定计量时段、地点、电压与供电区域。量化共用电力的可归属份额，并与设备用电和供应商覆盖范围核对。

- 选定流：办公交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的实测或核对电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_resources`
- 来源：ghg-protocol-product-2011

###### 笔记本电脑制造份额（`laptop_share`）

贷款方作业实际使用笔记本电脑时，按有据的使用份额归集实际配置对应的制造清单。核查设备清单是否已纳入运行用电，以免重复。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流可归属的实际设备制造份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_resources`
- 来源：ghg-protocol-product-2011

###### 外购文件托管存储（`hosted_storage`）

贷款方为该笔贷款采购文档托管存储时，使用截至边界节点的可归属容量时间。查明服务地区，以及供应商清单是否包含数据中心的能源与设备。

- 选定流：数字文件托管存储服务
- 流属性/单位：存储容量时间 / GB*h
- 数量规则：每参考流可归属的托管容量时间。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_resources`
- 来源：ghg-protocol-product-2011

###### 乘用车现场出行（`site_travel`）

记录贷款方为该笔贷款实际发生且有据的乘用车出行，核对行程距离、车型和是否共用。实际使用其他交通方式时，单列交换。去除与受托供应商记录重复的行程。

- 选定流：乘用车运输
- 流属性/单位：车辆行驶距离 / vehicle*km
- 数量规则：每参考流可归属且有据的乘用车车辆行驶距离。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_resources`
- 来源：ghg-protocol-product-2011

###### 外购抵押物估价（`collateral_appraisal`）

贷款方实际委托并用于本笔发放的不动产估价，须以实际交付项目匹配供应商清单或有据的资源用量。逐项说明服务范围，避免重复计算供应商的出行和办公资源。

- 选定流：商业不动产估价服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流可归属且已交付的估价项目数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_resources`
- 来源：unsd-cpc3-71132-2025, ghg-protocol-product-2011

###### 外购贷款方交割法律支持（`closing_legal`）

贷款方实际为该笔交割委托法律支持时，将受托服务匹配供应商清单或有据的资源用量，分离同一委托中的非本案服务。

- 选定流：抵押贷款交割法律支持服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流可归属且已交付的法律支持委托数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_resources`
- 来源：ghg-protocol-product-2011

#### 输出

##### 产品流

###### 已初始拨款的收购抵押贷款发放服务（`funded_origination`）

以证据确认合格收购、抵押贷款交割生效、初始拨款且已完成交割移交后，记录一个合格的服务输出。

- 选定流：已初始拨款的工业冷库收购抵押贷款发放服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_completion`
- 来源：unsd-cpc3-71132-2025, rmrm-londonderry-close-2021, sec-rmrm-prospectus-2021

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_case` | 贷款方与供应商的共享资源 | 先直接归集专属资源，再按地点、活动及时段细分共用作业。仍需分摊实测的共享资源时，使用有据的因果驱动因素，例如设备可归属的运行时间占该资源全部运行时间的比例。核对包括范围外活动在内的各份额与原始总量。披露剩余缺口，重要驱动因素有不确定性时开展敏感性分析。 | ghg-protocol-product-2011 |
| `allocate_outputs` | 计数与有关的财务活动 | 同一笔合格贷款涉及的各物业和文件合计只计一次发放服务。信贷金额、后续拨款、费用和抵押物不得作为附加服务输出或实物分配驱动因素。后续贷款管理和其他独立委托另有清单。 | sec-rmrm-prospectus-2021, ghg-protocol-product-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_completion | origination | 服务适用性与交割完成 | 脱敏的收购、抵押、交割和拨款记录 | 案件标识、各方职责、用途、抵押物、第一顺位抵押状态、交割生效日期、核对的实际拨款及日期、交割移交 | 按案件标识将贷款方台账或实际拨款凭证与结算记录、抵押证据和交割文件逐项核对。对同一笔贷款的合格案件去重。 | Item(s) | 每案一次，交割时更新 | 自有据受理至交割移交及有资金拨付的交割完成 | 责任贷款机构及负责交割记录的参与方 | 每参考流 | 脱敏抵押凭证索引、收购结算、首笔实际资金划付凭证与案件审计记录 |
| cp_resources | origination | 资源覆盖与归属 | 计量、工时和设备记录、供应商活动陈述、出行和物料记录 | 案件标识、阶段、地点、时段、活动、单位、范围、共享总量、归属驱动因素与分母、供应商及缺失项 | 按时段和供应商核对实际计量及活动记录。为每项有据交换附上供应商范围与源记录。保留实测量的原实物单位，逐项核对共享总量与重叠范围。 | 各个交换的源单位 | 每个实际记录间隔或事件 | 各纳入阶段直至截止 | 实际负责服务的贷款方地点和供应商 | 每参考流 | 计量及资产记录、对账记录、供应商覆盖范围、驱动因素及数据缺口记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_case_inventory` | 所有清单行 | 对实际发生的每项活动，将直接归属量及相容资源池去重后的分配份额归入已完成参考流。保留各数量的分子单位和原记录时段。无法匹配的数量和不完整的驱动依据继续列为缺口。 | cp_completion, cp_resources | 每参考流的案件清单与明确的资源覆盖范围 | ghg-protocol-product-2011 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_case | 输出和截止节点 | 以可追溯证据落实同一收购、抵押、交割、首笔拨款和移交。后续拨款及结算应分列。 | cp_completion 和已核对的脱敏案件记录 |
| dq_resources | 前景与上游资源 | 声明资源地点、技术、时段、单位、供应商覆盖范围、排除项和代表性。对共享资源进行核对，逐项披露重要缺口。 | cp_resources、供应商服务范围、原始实物记录及重叠检查 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_qualification` | 贷款与参考服务 | 缺少收购用途、所收购物业的抵押担保、直接贷款方职责、交割生效、初始拨款或可证实的截止节点时，或证据相互矛盾时，不确认参考服务声明。交割公告与财务余额可佐证案例。构建前景清单须核查与同一案件相符的底层记录。 | unsd-cpc3-71132-2025, rmrm-londonderry-close-2021, sec-rmrm-prospectus-2021, sec-rmrm-q2-2021 |
| `validate_count` | 参考输出 | 确认一个具备声明限定信息的合格输出。将该贷款初始拨款的每笔转账和各交割文件核对归入同一案件，并核验截止点与最后一个纳入的交割节点一致。 | sec-rmrm-prospectus-2021 |
| `validate_resources` | 清单与披露 | 核查相联的实物单位、实际活动证据和上游边界。核对租户、物业、后续贷款管理和融资来源方的排除范围。查重共享资源和供应商覆盖。将未解决的身份、数量及覆盖缺口标为不完整，并保留确认未发生项的证据。 | ghg-protocol-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 对一项有据、符合范围且已初始拨款的收购抵押贷款发放服务建立归因型单元过程 |
| downstream_use | 在声明的研究范围内评估交付特定贷款方服务的环境清单 |
| allowed_use | 使用个案资源记录与核实后的上游链接。对比案例前，核查服务范围、截止节点、地点、供应商覆盖和数据质量。 |
| excluded_use | 物业或租户足迹、贷款方企业排放或投融资排放、信贷或投资建议、全贷款期限的融资或管理、代表 71132 全部服务 |
| required_metadata | 脱敏案件索引、各方职责、收购用途与抵押物范围、交割及拨款记录、截止节点、地点、投入、供应商及分配覆盖 |
| required_quality_disclosure | 报告实际证据的代表性、缺失的身份和数量、上游覆盖、分配敏感性，以及财务金额与清单的分离。披露现有公开证据及支撑个案声明所需的前景记录。 |
| update_trigger | 抵押物、贷款目的或服务范围改变，获得新的活动或供应商证据，上游匹配得到改进，或修订分配驱动因素 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71132-2025 | official_guidance | [联合国统计司 CPC 3.0 解释性说明，2025 年 6 月 30 日，第 382 页，类别 7113 与子类 71132](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=382) | 收购用途、以所收购的非住宅不动产作担保及独立的房地产估价子类 |
| rmrm-londonderry-close-2021 | literature | [RMR Mortgage Trust 的交割公告，2021 年 4 月 7 日，正文前两段](https://www.businesswire.com/news/home/20210407005893/en/RMR-Mortgage-Trust-Closes-%2439.2-Million-First-Mortgage-Bridge-Loan-for-the-Acquisition-of-Two-Cold-Storage-Facilities-in-New-Hampshire) | 收购两座工业冷库的第一顺位抵押贷款、交割时初始实拨及贷款方、管理方和借款方发起人顾问的各自职责 |
| sec-rmrm-prospectus-2021 | literature | [RMR Mortgage Trust 向美国证券交易委员会提交的联合委托书与招股书，2021 年 7 月，RMRM Separate Material Transactions 的 Londonderry 行及第 208 页 2021 年 4 月冷库贷款发放段落](https://www.sec.gov/Archives/edgar/data/1452477/000110465921095929/tm2118433-8_424b3.htm) | 特定贷款的实际发放，以及承诺本金、初始拨款和后续额度的区别 |
| sec-rmrm-q2-2021 | literature | [RMR Mortgage Trust 截至 2021 年 6 月 30 日的 10-Q，第一部分第 2 项 Loan Portfolio Details 第 24 页第一顺位抵押贷款表 Londonderry 行](https://www.sec.gov/Archives/edgar/data/1452477/000145247721000040/rmrm-20210630.htm) | 贷款方定期报告中同一已拨款贷款的 4 月 6 日发放日期和另一个时点的 6 月 30 日贷款余额 |
| ghg-protocol-product-2011 | standard | [世界资源研究所与世界可持续发展工商理事会《产品生命周期核算和报告标准》，2011 年，第 7 至 9 章](https://ghgprotocol.org/product-standard) | 归因性边界、活动数据、数据质量、过程细分及因果分配。该资料未给出收购抵押贷款服务的用量或默认范围。 |
