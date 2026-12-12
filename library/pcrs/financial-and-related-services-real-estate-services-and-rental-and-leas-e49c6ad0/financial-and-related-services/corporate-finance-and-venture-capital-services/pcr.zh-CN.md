---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.corporate-finance-and-venture-capital-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 企业自营风险投资认购

## 1. 范围与适用性

本 PCR 涵盖一家企业投资主体为自身账户开展的早期风险投资活动。该主体以现金全额认购一家独立持有的非上市发行人在一轮融资中新发行的优先股，为发行人提供新增资本，承担投资风险并取得股权。企业风险投资部门可以代表该主体执行相关工作。本 PCR 的范围属于 CPC 3.0 子类 71512 的一部分。该子类还涵盖企业融资安排和更广泛的自营投资及交易活动。[来源：`unsd-cpc-venture-2025`]

英特尔于 2026 年 3 月提交的委托投票说明书披露，其企业风险投资部门英特尔资本于 2026 年 1 月参与一家发行人的 A 轮优先股融资，并在投资后持有股权。此前已持股的其他投资者于 2025 年 12 月另行投资。英特尔于 2025 年 4 月的业绩电话会发言中说明，管理层决定保留英特尔资本作为内部业务。两项披露共同证明了实际发生的企业自营融资关系，并可与单独管理的风险投资基金区分。发行人融资及投资后股权支持将该交易理解为新股认购。公开披露未提供原始付款凭证、全额结算对账、股东名册记录、法定付款方身份或实际活动量。具体研究须依照第 8 节的记录核验这些事实。[来源：`intel-proxy-venture-2026`、`intel-capital-retention-2025`]

排除购买存量股份、单独管理的集合资金投资、未出资承诺、单独作为产出的部分出资或出资前咨询、券商配售或承销、贷款、可转换工具或非现金转换，以及后续持有、监测、融资和退出。发行人的经营、募集资金用途和产品、发行人独立承担的工作以及其他投资者的工作也在范围之外。结果描述认购服务交付的环境足迹。融资排放另行评估。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.corporate-finance-and-venture-capital-services |
| classification_refs | CPC 3.0 71512，范围窄于整个子类 |
| covered_products | 一家企业风险投资主体以自营现金全额认购一家非上市发行人一轮早期融资的新发行优先股，并完成对账 |
| excluded_products | 存量股份收购、单独管理的集合投资、咨询、配售、承销、债务、转换、未全额出资的承诺、投资组合管理以及发行人经营 |
| representative_product | 一项由企业投资主体全额出资并完成对账的 A 轮优先股新股认购 |
| production_route | 可归属的交易分析与尽职调查 → 认购审批与交割协调 → 核验自营资金到账及新股发行 → 核对股权并结案 |
| market_state | 新股认购已完成出资，且发行方及企业投资主体最终持股已核对 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一家企业投资主体用自营现金完成对一家独立非上市发行人一轮早期融资中新发行优先股的认购 |
| How much | 同一投资主体、发行人和融资轮次的一项已全额出资并完成对账的认购 |
| How well | 同一投资主体、发行人及轮次的获批认购条款、发行人收到已结算资金的凭证、新股发行和持股记录相符 |
| How long or cycle | 从首次记录可归属该投资机会的工作至完成付款和股份发行并留存对账记录 |
| reference_flow_link | `funded_subscription` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已全额出资的企业自营风险投资认购 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 使用代号的出资主体及自营状态; 独立非上市发行人代号; 早期融资轮次代号和工具类别; 新股发行及现金认购状态; 活动时间和地点; 已结算资金到账和股份发行的对账状态; 直接活动和供应商活动覆盖; 分配依据及缺口 |

同一投资主体、发行人和轮次的认购在完成全部核对后计为一个 `Item(s)`，即使涉及多次付款、多份文件或多次股份发行。不同投资主体及轮次应分别记录。资金额、股数、持股比例和估值用于描述交易背景，不能代替参考产出数量或实物清单。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `subscription_count` | reference product | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 用 cp_close 核验本主体按约定全额付现且认购的新股全部发行并完成对账后，方可计为一项。部分出资、未经核验或未出资的案例没有验收参考数量。 |
| `physical_numerators` | diligence_electricity, closing_electricity | 能量 | kWh | 使用有场址和时间范围的账单或仪表计量，必要时用可追溯系数换算。各交换量保留原有分子口径，并以已验收参考流为分母。 |
| `service_numerators` | legal_review, data_room_hosting, settlement_processing | 时间或物品数量 | h 或 Item(s) | 各服务实际活动、记录单位和供应商清单须相符。托管行使用供应商侧工作区托管小时，结算行使用已结算的处理笔数。分母沿用已验收参考流。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 首次可将尽职调查或交割活动归属于一项身份明确的拟开展自营优先股新股认购，且工作及当事方可关联到所声明轮次 |
| starting_condition_role | foreground_start |
| product_classification_scope | 一项经核验的企业自营风险投资认购，从首次可归属工作至已结算资金和新发行股份对账 |
| recursive_input_rule | 实际使用且可归属的第三方托管、法律及结算处理分别作为上游服务记录。某供应商清单已包含另一购买活动时，重叠部分只计一次。持有的股权及被投发行人的产品系统不递归纳入该清单。 |
| upstream_dataset_requirement | 为实际可归属的使用匹配适当地域电力、设备制造和外包服务清单。记录市场、场址、技术及时间代表性缺口及其对完整性的影响。 |
| disclosure | 活动地点及期间、直接工作及购买服务、分配份额及分母、资格证据覆盖及截点、排除的对账后活动，以及重要的供应商或清单缺口 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `boundary_principal` | 纳入投资主体实际执行且关联该机会的评估、尽调、协调、审批、付款、到账确认及新股和持有人对账。边界起于首次可归属工作，止于出资与相应股权发行完成核对。纳入期间内该案例的返工和分次付款。 | unsd-cpc-venture-2025, intel-proxy-venture-2026 |
| `boundary_ownership` | 核实实际资金来源和股权风险承担者。企业内部投资团队可代表有明确身份的企业投资主体。独立管理人单独汇集的资金、收费安排和共同投资人各自业务不计入本产出。 | unsd-cpc-venture-2025, intel-proxy-venture-2026, intel-capital-retention-2025 |
| `boundary_overlap` | 纳入可归属于投资主体交付活动的实际外部支持。共用数据室或法律服务须先核对运营方、账单或计量份额以及覆盖工作。其余份额、发行人独立生产或一般性融资以及其他投资主体活动不纳入本清单。 |  |
| `boundary_later` | 另行披露后续投资组合监测、治理、跟投及退出。发行人募集资金用途、实物运营、产品清单和融资排放各自另行评估。 |  |

## 6. 过程清单结构

筛查实际电力、设备制造和使用、网络和供应商计算资源、按实际方式的出行、场所供热或制冷、耗材、废物，以及可归属的场址排放或设施服务。每项卡片未列的重要活动应单列一个原子交换，并声明实际用量、适用单位、覆盖和来源。分别记录有证据表明不存在的活动、不完整记录及已有依据的排除。标有条件的卡片按实际情况采用。公开案例说明服务确实发生及其范围，未提供这些活动的清单。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| diligence | 可归属的认购评估和尽职调查 | required | 工作与声明的投资主体、发行人及轮次相关 | foreground_production | 每参考流 |
| close | 审批、出资并核对一项新股认购 | required | 声明投资主体的自营已结算出资及相关新股发行已核验 | foreground_production | 每参考流 |

### 过程：可归属的认购评估和尽职调查（`diligence`）

#### 输入

##### 产品流

###### 尽职调查用交流电（`diligence_electricity`）

记录归属于投资主体交易工作的实际电力，包括同一电表覆盖的办公室和设备用电。识别供电地域及电压，并记录共用办公份额。已由外部服务覆盖的电力保留在该供应商清单内。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的电表实测或账单核对电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_diligence_energy`

###### 笔记本电脑制造分配量（`laptop_share`）

实际使用企业笔记本电脑时，按实际使用量相对于实测或有据可查的设备使用寿命，记录制造负荷份额。整个活动窗口仅分配一次，并计入归属该案例的交割活动使用量。运行用电在相应阶段记录。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流分配的设备制造份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_laptop`

###### 交易数据室托管（`data_room_hosting`）

实际使用虚拟工作区且未被其他服务清单覆盖时，纳入可归属的托管活动。核对供应商所分配托管清单的期间和资源范围。另行记录用户侧已观测的用电，以及供应商覆盖之外的增量网络活动。

- 选定流：交易数据室托管服务
- 流属性/单位：时间 / h
- 数量规则：每参考流可归属的供应商工作区托管小时。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_hosting`

### 过程：审批、出资并核对一项新股认购（`close`）

#### 输入

##### 产品流

###### 交割用交流电（`closing_electricity`）

纳入投资主体内部审批、到账确认和股权对账的实际可归属用电。与尽调共用同一电表时，两阶段份额须与同一计量总量核对。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的电表实测或账单核对电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_closing_energy`

###### 外部法律审核（`legal_review`）

纳入明确可归属于本投资主体认购的外部法律审核工时。同一项委托所涵盖的尽调时间在此计一次。分配前核对与其他方的法律工作或供应商综合服务边界的重叠范围。

- 选定流：股权认购法律审核
- 流属性/单位：时间 / h
- 数量规则：每参考流可归属的已交付法律审核工时。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_legal`

###### 电子资金划转处理（`settlement_processing`）

实际采用可归属的支付处理服务时，将已结算的划转交易与对应供应商清单关联，并纳入有独立证据的返工处理负荷。划转笔数描述处理服务，现金用于确认认购资格。

- 选定流：电子资金划转处理服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流可归属的已结算资金划转处理笔数。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_settlement`

#### 输出

##### 产品流

###### 已全额出资的企业自营风险投资认购（`funded_subscription`）

所声明认购的企业自营资金全部到账，且由该认购产生的新发行优先股已全部发行并与该投资主体的持股核对后，方可确认产出。

- 选定流：已全额出资的企业自营风险投资认购
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_close`
- 来源：`intel-proxy-venture-2026`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `allocation_direct` | 优先将可直接归属的实测量分配给该项认购。其余共享资源按分表计量或可追溯的因果使用量细分。设备实际使用时长、办公资源实际占用时长或工作区实测用量能够表征资源消耗时，可用作分配驱动量。核对分子和驱动量期间，记录驱动量总额、缺失覆盖和代理量不确定性。 | ghg-protocol-product-2011 |
| `allocation_supplier` | 只分配供应商共用工作的已核验可归属份额，与其他成本中心、相关方及已有供应商清单核对。供应商工作包跨尽调和交割时，使用统一的纳入活动台账。分别追踪后续投资组合工作和无关或未成功的投资机会。 | ghg-protocol-product-2011 |
| `allocation_no_financial_split` | 认购资金额、股数、股权比例、费用和估值用于资格核验或商业背景。不得用于分配实物环境负荷。一项验收交付为参考产出。有证据表明存在独立实物联产品时，保留其独立流及记录完备的分配。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_diligence_energy` | diligence | diligence_electricity | 电表或电费记录及分配台账 | 场址、电表、期间、kWh、案例驱动量及总驱动量、所涵盖用途 | 读取分表或以可审计的案例使用量核对电费记录 | kWh | 每个纳入的计量或计费期 | 可归属尽调期间 | 投资主体场址及有文件记录的范围 | 每参考流 | 电表记录或电费单、驱动量和供电记录 |
| `cp_laptop` | diligence | laptop_share | 设备登记册和使用记录 | 设备类型及配置、认购活动实际用量、寿命使用量依据、覆盖活动 | 将有记录的使用量与同一设备有依据的寿命使用总量核对 | Item(s) | 每个可归属设备与案例 | 声明的案例窗口 | 用于尽调或交割的投资主体设备 | 每参考流 | 资产来源、使用日志、寿命证据及匹配的制造数据集 |
| `cp_hosting` | diligence | data_room_hosting | 供应商活动和服务记录 | 托管空间代号、实际范围内时长、地域、可归属用量及总用量、供应商清单覆盖 | 核对实际范围内托管用量，消除与捆绑服务重叠 | h | 每个可归属托管期 | 限于声明的案例窗口 | 供应商托管地域 | 每参考流 | 资源计量或供应商报告及服务边界 |
| `cp_closing_energy` | close | closing_electricity | 电表或电费记录及分配台账 | 场址、电表、期间、kWh、案例驱动量及总驱动量、已分配份额 | 读取分表或以可追溯交割使用量及其他阶段份额核对电费记录 | kWh | 每个纳入的计量或计费期 | 审批至对账 | 投资主体场址及有文件记录的范围 | 每参考流 | 电表记录或电费单、匹配的使用记录和供电详情 |
| `cp_legal` | close | legal_review | 已交付法律工作日志 | 委托范围、按任务和阶段归属的审核工时、供应商覆盖及地点 | 将完成的工作与该认购对应，以实际工作核对共用服务包 | h | 每项可归属且已完成的任务 | 限于声明的案例窗口 | 受委托供应商工作场址 | 每参考流 | 脱敏工作记录和相容供应商清单 |
| `cp_settlement` | close | settlement_processing | 供应商结算确认 | 划转代号、完成状态、供应商路径、已复用或捆绑的覆盖范围、关联认购 | 将已结算的处理事件与付款凭证及供应商服务范围对应 | Item(s) | 每笔已结算划转 | 声明认购的付款 | 身份已知的供应商和适用路径 | 每参考流 | 脱敏结算确认及相容的供应商服务清单 |
| `cp_close` | close | funded_subscription | 相匹配的已执行认购、资金结算和股权发行记录 | 案例、出资主体、发行人及轮次代号、资金来源及持有人、新股工具、获批义务、已结算到账及发行状态和日期 | 比对已获批条款、发行人已结算资金到账凭证、股份发行和持有人记录。核对同一投资主体、发行人及轮次的资金和股权。 | Item(s) | 每项申报符合资格的认购一次 | 首次可归属工作至确认完成对账 | 企业投资主体及独立发行人的记录范围 | 每参考流 | 已执行条款、审批、付款及到账凭证引用、新股发行和持股对账证据，均须脱敏 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `close_count` | funded_subscription | 满足 cp_close 后，声明的投资主体、发行人及轮次组合计一个验收单位。合计同一认购的已结算款项及新发行股份，不增加参考流单位。 | cp_close | 单位为 Item(s) 的已验收认购数量 |  |
| `allocated_use` | diligence_electricity, laptop_share, data_room_hosting, closing_electricity, legal_review, settlement_processing | 汇总直接实测量及无重叠的可归属份额。针对共用记录，实测量乘以已核验案例驱动量再除以同期对应驱动量总额。制造负荷使用实际案例设备使用量占有据可查的寿命使用量的份额。用结果除以所声明案例的认购验收数量。 | cp_diligence_energy, cp_laptop, cp_hosting, cp_closing_energy, cp_legal, cp_settlement, cp_close | 每参考流下以各自单位计量的实物或服务交换量 | ghg-protocol-product-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_eligibility` | funded_subscription | 独立核对同一自营投资主体、发行人、轮次、约定全额现金及新发行优先股。公开元数据须移除姓名、账户、确切商业金额和私密记录，同时保存有访问控制的可审计证据。 | 获准使用的脱敏对账及受访问控制的稳定私有引用 |
| `quality_coverage` | 所有清单行 | 评估实际场址、时间、计量资源及第三方工作。记录每项不存在或未计量的重要活动及其局限。公开披露和费用不能提供实物用量。 | 场址记录、供应商覆盖及重叠核对、实测量或有依据的估计及其不确定性 |
| `quality_upstream` | 所有清单行 | 核验供应商服务计量基准及相容的电力、设备清单。标出上游覆盖不完整处，并保留供应商、技术和时间代表性局限。 | 来源身份、单位换算和数据集覆盖记录 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_completed` | 要求同一获批自营企业投资主体、独立非上市发行人、早期融资轮次和优先股工具具备全额已结算出资与确认新股发行的证据。仅有签字、存量股份、集合基金认缴、待付款或缺少发行证据的活动不能作为可计量产出。 | unsd-cpc-venture-2025, intel-proxy-venture-2026 |
| `validate_reference` | 确认唯一参考产品产出为一项 `Item(s)`。分别界定并披露分子单位，将共享计量、设备寿命分配、捆绑服务和已结算处理笔数核对到已验收参考分母。 |  |
| `validate_scope` | 确认服务交付边界止于对账。排除后续持股管理及发行人自身经营。区分有记录证实不存在和证据缺失。重要活动或相容上游清单尚未明确时，不声称足迹完整。 |  |
| `validate_confidentiality` | 核验公开代号和来源可支持资格审计，并且未泄露私密条款、交易对手、银行记录或其他投资人的信息。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项全额出资且在核验阶段完成对账的企业自营优先股新股认购单元过程或关联前景模型 |
| downstream_use | 对投资主体自身交付活动及可归属的外购投入开展清单建模 |
| allowed_use | 适用于同类工具、阶段、现金出资和对账边界以及可比的技术与地域条件 |
| excluded_use | 投资组合、二级交易、中介交付、发行人或融资排放研究、用金额代理排放，以及投资决策 |
| required_metadata | 参考流限定信息、允许披露的汇总日期及地域、过程覆盖范围、实际分配依据、新股出资和发行状态 |
| required_quality_disclosure | 披露来源代表性、供应商边界及排除项、尚未解决的清单覆盖、保密要求，以及重要缺口是否妨碍完整覆盖。 |
| update_trigger | 投资工具、出资主体角色、流程边界、供应商或地域发生变化，或有新的重要资源使用或范围差错证据 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-venture-2025 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日版](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=389)，第 388–389 页，子类 71512 | 界定覆盖更广泛的企业融资和自营投资的分类范围 |
| intel-proxy-venture-2026 | literature | [英特尔公司提交美国证券交易委员会的 2026 年修订委托投票说明书，2026 年 3 月 23 日](https://www.sec.gov/Archives/edgar/data/50863/000005086326000066/intc-20260323.htm)，第 31 页，关联方交易，Item 404(a)，2026 年 1 月 A 轮优先股融资条目 | 历史企业风险投资、其他投资者先前出资与投资后持股的区分，未提供实际活动率或原始交割记录 |
| intel-capital-retention-2025 | literature | [英特尔 2025 年第一季度业绩电话会发言稿，2025 年 4 月 24 日](https://download.intel.com/newsroom/2025/corporate/67s2p/Intel-Q12025-Earnings-Call-Comments.pdf#page=3)，第 3 页，首席执行官关于资产负债表的发言 | 企业风险投资部门继续保留在英特尔内部，取代此前拟分拆方案 |
| ghg-protocol-product-2011 | standard | [世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算与报告标准》，2011 年](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=65)，第 9 章，表 9.1–9.2 | 拆分共享过程、优先采用物理关系分配，并保持分配记录一致 |
