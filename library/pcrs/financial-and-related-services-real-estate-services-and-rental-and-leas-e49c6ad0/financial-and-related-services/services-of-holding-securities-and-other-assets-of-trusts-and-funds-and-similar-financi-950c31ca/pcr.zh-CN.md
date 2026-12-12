---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.services-of-holding-securities-and-other-assets-of-trusts-and-funds-and-similar-financi-950c31ca
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 被动复制指数的单位投资信托年度证券持有与报告服务

## 1. 范围与适用性

本 PCR 适用于依法独立设立的单位投资信托，其依据被动复制指定外部指数的授权，汇集并代表信托单位实益持有人持有上市权益证券。服务包括持续持有、按既定规则办理运营事项，以及交付一份经独立审计的年度财务报告。信托是服务提供主体，受托人代表信托行事，实益持有人接受集合持有服务及报告。CPC 3.0 子类 71702 覆盖为股东或受益人汇集证券或其他金融资产且不管理这些资产的实体。本方法的范围较窄，限于被动复制权益指数的单位投资信托的年度服务。仅纳入维持持有授权所需的规则性调整，包括有记录的指数变化、公司行动或信托条款所要求的调整。受托人在交易执行中作出的判断或办理的有记录例外事项，只有在适用规则将目的限定为维持或办理信托持有事项时才纳入。排除自主选券和投资组合管理、CPC 71701 所涵盖的对子公司的控股，以及作为参考产品的独立银行托管、经纪、交易所交易、承销、分销与投资咨询。来源 `unsd-cpc3-trust-holding-2025` 和 `sec-spdr-us-prospectus-2026`。

已审计实例中，State Street SPDR S&P 500 ETF Trust 在 2025 年 10 月 1 日至 2026 年 9 月 30 日的财年内持有上市权益证券。投资明细表和资产负债表列明期末持仓。经营报表和净资产变动表记录已完成财年的活动，包括实际发生的受托人费用和信托层面实益权益份额的变动。附注 6 单列以证券实物收付及证券买卖。实际交易证实信托内发生了相关活动，公开汇总金额无法将每笔买卖对应到具体触发原因。2026 年 1 月 26 日的美国招募说明书载明遵循指数变化的非自主调整以及信托实益权益的簿记登记方式。2026 财年备案文件记载 State Street Global Advisors Trust Company 是受托人，其母公司 State Street Bank and Trust Company 受委托担任托管人和过户代理人，并提供会计和行政服务，由受托人付费。PricewaterhouseCoopers LLP 于 2026 年 11 月 24 日签署独立财务审计报告，报告致受托人和信托单位持有人，审计程序包括持仓函证。该实例证实一个已完成的运营及财务报告周期。公开资料未提供实体资源用量、供应方活动数据或环境审计。来源 `sec-spdr-fy2026-audited-report` 和 `sec-spdr-us-prospectus-2026`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.services-of-holding-securities-and-other-assets-of-trusts-and-funds-and-similar-financi-950c31ca |
| classification_refs | CPC 3.0 71702，较窄关联 |
| covered_products | 独立的被动指数复制单位投资信托为实益持有人提供的上市权益证券集合持有及经审计年度报告 |
| excluded_products | 自主投资管理、以控股为目的的持有公司、作为参考产品的供应方托管和经纪、独立咨询、承销、营销和二级市场中介 |
| representative_product | 一个被动复制权益指数的单位投资信托有据可查地持有证券一个完整财年，对应独立财务审计已签署且年度报告已发出 |
| production_route | 维持隔离的信托持仓和记录 → 办理授权所要求的变动 → 执行核对、审计并发出年度报告 |
| market_state | 向信托单位实益持有人提供的一个已完成的持续持有周期，其年度报告已经发出 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在符合条件的一项信托被动授权下持有集合上市证券组合，并向实益持有人交付经审计的年度报告 |
| How much | 一个可识别信托的一个已完成完整财年持有与报告周期 |
| How well | 核实实际持仓和报告范围、无自主投资管理、期初和期末记录核对，以及同一信托同一期间的已签独立审计及已发出年度报告 |
| How long or cycle | 自完整财年开始至财年结束，将完成相应审计并发出该财年年度报告的可归属工作计入同一周期 |
| reference_flow_link | `trust_annual_holding` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经审计的被动单位投资信托年度持有与报告周期 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 信托法律及报告标识, 适用法域和授权文件版本, 指定指数及允许调整范围, 资产范围和实益权益结构, 受托人和受委托供应方职责, 财年起止及日期约定, 审计签署日期及年报发出凭证, 交付场址和供应方覆盖范围, 重要遗漏和观察截止日 |

单位别名“件”表示原生单位组中的一个 Item(s)。每个信托财年只计一次，信托单位持有人人数、实益权益份额数、交易笔数、组合账户数、报告副本数或修订次数均不改变件数。非完整财年或未经审计的期间不适用本方法。比较之前应匹配服务功能、授权、报告质量、期间和清单边界。可披露资产规模以便解释结果。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | 件 | 将一个独立信托的一个已完成完整财年计为一件，要求其财务审计已签署且年度报告已发出。财年结束后为该年度报告所做的工作归入原信托财年。 |
| `electricity_energy` | 受托人用电 | 净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 保留原始读数和供电范围。按 1 kWh = 3.6 MJ 的精确关系换算可归属电量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 正在运营的单位投资信托在一个完整财务报告年度开始时具有可识别的期初投资组合、实益权益及有效的被动持有授权 |
| starting_condition_role | 期初登记簿、上期结账核对和适用授权界定研究对象及其上期结余 |
| product_classification_scope | 为信托自身实益持有人集合持有上市权益证券，以经审计的年度报告完成一周期服务 |
| recursive_input_rule | 将结转的期初证券及账面余额用作核算背景。上期信托财年的服务及所持证券不作为清单投入。可单独归属的供应方工作通过匹配的清单或拆解的资源交换仅关联一次。 |
| upstream_dataset_requirement | 匹配实际供电交付点，以及供应方地域、期间及供应任务。纳入属于边界内运营的重要上游货物、设备使用、公用工程、服务及废物处理。 |
| disclosure | 信托和财年日期、允许调整范围、可归属的财年结束后工作、职责与场址、金融背景排除项、供应方重叠、数据缺口及观察截止日 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_trust_delivery` | 信托和受托人 | 纳入财年内可归属的持有监督、隔离账户记录维护、账目核对、信托资产事件办理及投资者报告工作。纳入当年年度报告的编制、财务审计和发出直至有据可查的交付。按所服务财年归属该财年结束后的工作。排除信托设立、清算和一般营销、分销。 | `sec-spdr-fy2026-audited-report`, `sec-spdr-us-prospectus-2026` |
| `boundary_passive_processing` | 受授权约束的信托工作 | 纳入为执行经核实的指数、公司行动或信托规则触发事项而开展的实际工作，以及必要的实物和资金划转中由信托办理的入账或核对。记录规则和相应事件，无法核实时登记范围缺口。排除自主选券、授权参与方自行取得证券和套期保值、投资者自身交易与咨询、被投资企业的生产和生命周期影响，以及为无关账户提供的银行托管或经纪。 | `unsd-cpc3-trust-holding-2025`, `sec-spdr-us-prospectus-2026`, `sec-spdr-fy2026-audited-report` |
| `boundary_financial_ledger` | 信托账务记录 | 证券、分配款、资产净值、份额及交易量、成交对价和费用用于核对持仓或证明合同背景。不得将其作为清单交换、物理数量或分摊实体工作的因子。 | `sec-spdr-fy2026-audited-report` |
| `boundary_provider_scope` | 实际交付链 | 筛查受托人和供应方工作的电力、计算和托管、设施、设备、耗材、出行及废物的重要性。每个供应方和任务时段只记录一次实际资源交换或匹配的外购服务。明确披露逐项说明依据的排除及其覆盖情况。 | `sec-spdr-fy2026-audited-report`, `ghg-protocol-product-2011` |

## 6. 过程清单结构

受托人用电行涵盖各阶段可归属的受托人运营。记录应保留阶段标识。按有证据的供应范围记录外包任务，并将完整任务登记表与受托人自身计量边界核对。新增的重要交换应依据 `cp_other_resources` 分别添加原子流行，包括实际观察到的符合授权的调整支持工作。各项供电、其他公用工程、燃料、材料、设备、运输服务、废物或直接排放，均按实际交换及单位分别记录。若同一范围内供应方的多项任务无法拆开，但有一份覆盖可归属持有工作的核实清单，则将该证据作为一项可识别的外购交付仅关联一次。若范围内工作与无关服务无法隔离，则标明未解决的覆盖缺口。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `hold` | 信托持有与账户运营 | required | 所识别财年内真实发生的隔离集合持有、持续监督、托管及会计记录 | 前景运营 | 每声明的参考流 |
| `conform` | 授权内事项处理 | conditional | 根据有记录的信托规则实际执行的合规调整工作，或信托侧对合格交易进行的处理 | 前景支持 | 每声明的参考流 |
| `report` | 年度核对、审计和报告发出 | required | 完成信托结账并发出同一财年经独立财务审计的年度报告 | 前景完成 | 每声明的参考流 |

### 过程：信托持有与账户运营（`hold`）

#### 输入

##### 产品流

###### 受托人运营用电（`trustee_electricity`）

纳入服务于本信托财年的受托人实际用电，包括财年结束后可归属的结账工作。按实际供电拆分，记录已由外部清单覆盖的任务。

- 选定流：交流电
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每个电表及供电时段的实测或按因果关系分配的电量仅换算一次。将可归属份额与实测总量核对。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_trustee_power`
- 来源：`ghg-protocol-product-2011`

###### 外购证券托管（`securities_custody`）

可按账户、任务、期间从供应方交付中拆分出信托实际持仓的托管时使用本行。检查其与银行会计、过户代理及相关服务的范围重叠。

- 选定流：信托证券托管服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 件
- 数量规则：按供应方覆盖时段计入已识别的托管交付。若对应交付为共用服务，按供应方声明的单位采用经核实的可归属资源份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_custody`
- 来源：`sec-spdr-fy2026-audited-report`, `sec-spdr-us-prospectus-2026`

###### 外购信托会计（`trust_recordkeeping`）

对可单独举证的受托会计服务使用本行。关联实际信托账簿与资源覆盖。过户代理或适用的申报工作有独立证据且会计清单未覆盖时，分别记录为独立服务。

- 选定流：信托会计服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 件
- 数量规则：按供应方覆盖时段计入已识别的会计交付。若对应交付为共用服务，按供应方声明的单位采用经核实的可归属资源份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_accounting`
- 来源：`sec-spdr-fy2026-audited-report`

### 过程：授权内事项处理（`conform`）

按 `cp_mandate_events` 记录实际符合条件的运营工作。通过实测或记录的受托人或供应方交换归属实体资源。同一计量范围只用一次。交易记录保留在核对账簿。

### 过程：年度核对、审计和报告发出（`report`）

#### 输入

##### 产品流

###### 外购年度财务报表独立审计（`financial_statement_audit`）

纳入对应声明信托财年已签署财务审计的、供应方有据可查的工作。拆分无关审计工作及受托人编制工作。

- 选定流：信托年度财务报表审计服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 件
- 数量规则：该信托财年的已签审计交付计一件。若匹配的供应方清单涵盖多项交付，按供应方单位关联该审计有证据支撑的资源份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_financial_audit`
- 来源：`sec-spdr-fy2026-audited-report`

#### 输出

##### 产品流

###### 经审计的信托年度持有与报告（`trust_annual_holding`）

核实实际完整持有期间、已签审计及对应的报告发出凭证后，记录单一服务产出。

- 选定流：经审计的被动单位投资信托年度持有与报告周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_trust_year`
- 来源：`sec-spdr-fy2026-audited-report`, `sec-spdr-us-prospectus-2026`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_then_causal` | 多个信托、过程或会计期间共用的资源 | 拆分并直接归属专用记录。剩余共用资源采用有证据的物理或运营关系，例如该设备的实测占用时长或对应基础设施的计量算力负载。分子和分母按同一供应方、设备、任务范围与期间核对。测试重要结果对驱动因子选择的敏感性。缺少因果依据时登记数据缺口。 | `ghg-protocol-product-2011` |
| `allocate_single_service` | 信托财年产出 | 年度报告完成同一项证券持有服务。账户、簿记份额、划转、费用、持仓、收益及分配款是核对记录或范围凭证。不得采用这些记录、价值或数量进行共产品分配或电力及工作量归属。 | `sec-spdr-fy2026-audited-report`, `ghg-protocol-product-2011` |
| `allocate_provider_once` | 受委托任务与供应方清单 | 明确每个供应方及转包任务的唯一清单归属。交付完全匹配时，选用供应方清单或核对后的底层资源记录。多个来源对应一项交付时，按互不重叠的任务或时段分配并明确核对覆盖范围。 | `sec-spdr-fy2026-audited-report`, `ghg-protocol-product-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_trustee_power` | hold | trustee_electricity | meter_and_workload_record | 供电标识、地域、电压、计量时段、kWh、任务和信托财年标识、可归属因果活动及总活动、剔除的供应方覆盖 | 在同一范围内采集电表及工作记录。拆分专属用电并核对共用电量。 | 记录 kWh 并报告 MJ | 每个不重叠供电时段 | 财年及财年结束后可识别的同年结账工作 | 受托人的实际场址和计量设施 | 每声明的参考流 | 电表或公用工程凭证及任务活动核对资料 |
| `cp_custody` | hold | securities_custody | provider_delivery_record | 供应方、隔离信托账户索引、托管任务、交付范围、数量、场址、转包方、可归属活动、去重排除项 | 将托管记录及服务范围与实际托管的供应方清单核对。 | 件 | 每个有证据的交付时段 | 可归属该信托财年的托管 | 提供托管的场址和范围内供应方 | 每声明的参考流 | 隔离托管账簿、供应方范围及清单覆盖核对 |
| `cp_accounting` | hold | trust_recordkeeping | provider_delivery_record | 供应方、信托账簿索引、任务范围、数量和日期、交付场址、共用工作量和转包覆盖 | 追踪实际账务服务，将供应方范围与托管、过户代理及受托人记录比较。 | 件 | 每个有证据的交付时段 | 信托财年会计至同年可归属结账 | 提供会计服务的实际场址 | 每声明的参考流 | 服务范围、交付或工作凭证及供应方覆盖 |
| `cp_mandate_events` | conform | 受授权约束的处理证据 | trigger_and_task_record | 信托财年索引、事件索引、适用触发条件、任务、责任方、时间、处理工作、重叠排除 | 将有记录的指数、公司行动或信托规则触发条件与信托记录及实际工作核对。笔数和金融结算金额保留作核对记录。 | 有计量时采用作业活动原生物理单位 | 每项有证据的合格事项 | 周期内及相应结账时可归属的工作 | 受托人和经核实的供应方 | 每声明的参考流 | 同期触发凭证、任务记录及持仓或结算核对 |
| `cp_financial_audit` | report | financial_statement_audit | audit_delivery_record | 签署事务所、报告和期间、意见范围、签署日期、完成数量、供应方任务、场址、工作量及转包覆盖 | 将已签审计匹配到信托财务报表和供应方实际资源数据。拆分受托人编制工作以及其他期间或实体的审计。 | 件 | 每项已完成且匹配的年度审计一次 | 交付前可归属的审计工作 | 审计机构及范围内供应方的实际场址 | 每声明的参考流 | 已签意见、委托或交付范围及供应方清单 |
| `cp_trust_year` | report | trust_annual_holding | fiscal_close_and_publication_record | 信托身份、授权及修订、财年起止、期初期末核对、审计签署、发出凭证和观察截止日 | 将适用授权、期间登记和核对资料匹配到已签且发出的报告。各独立信托财年只计一次。 | 件 | 每个已完成财年一次 | 完整财年及有证据的对应结账、审计和发出 | 信托、受托人、审计机构及报告发出方记录 | 每声明的参考流 | 适用授权和账务记录、已签审计及已发年度报告 |
| `cp_other_resources` | hold | 其他重要原子交换 | resource_or_supplier_record | 阶段、任务索引、供应方、地点、时间、原子交换、数量、单位、因果份额和适用的去向或介质 | 在实际发生阶段观察或采集资源及排放。匹配公用工程及货物供应方和废物去向，记录覆盖及去重处理。 | 交换的原生单位 | 每个计量或交付时段 | 可归属该信托财年的工作直至对应报告发出 | 所有交付场址和供应方 | 每声明的参考流 | 适用的计量或活动记录、供应方记录、设备使用、运输凭证或废物记录 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_trust_year` | trust_annual_holding | 核对财年、持仓、财务审计和报告发出凭证后，将一个符合条件的信托财年计为一件。报告副本和修订作为同一产出凭证。排除不完整或未经审计的周期。 | `cp_trust_year` | 每声明的参考流 | `sec-spdr-fy2026-audited-report`, `sec-spdr-us-prospectus-2026` |
| `calc_shared_resource` | 受托人或供应方资源 | 实测专用量直接归属。对剩余实测共用量 Q，按 Q × W_trust / W_total 归属，活动驱动量 W 须有依据并采用相同单位和匹配边界。要求 W_total > 0 且 0 ≤ W_trust ≤ W_total。核对各使用方份额，各时段只计一次。 | 实测资源用量、有据可查的驱动量及任务覆盖 | 每声明的参考流按资源原生单位计的可归属数量 | `ghg-protocol-product-2011` |
| `calc_trustee_electricity` | trustee_electricity | 对不重叠供电时段内经说明可归属的 kWh 求和，乘以 3.6 MJ/kWh。分别保留各供电记录并核对场址总量。 | `cp_trustee_power`、实测和分配的 kWh | 每声明的参考流的 MJ | `ghg-protocol-product-2011` |
| `calc_supplier_scope` | 外购供应方交换 | 按已核实的供应方清单单位关联各项交付。直接采用已有证据且覆盖相符的交付，或按因果资源份额调整其实体清单。记录单位换算和供应方拆分，核对纳入的子任务。 | 供应方交付凭证、覆盖单位与任务、供应方清单及重叠项 | 每声明的参考流的可归属供应方清单 | `sec-spdr-fy2026-audited-report`, `ghg-protocol-product-2011` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_reporting_match` | 参考流与范围 | 核实身份、完整财年、适用文件版本及实际执行的被动授权。区分财务审计覆盖的报表和年报的其他材料。记录报告发出及任何非无保留审计意见，并处理其对完整性的影响。 | 适用条款、持仓登记、账目核对、已签审计及已发年度报告 |
| `quality_physical_coverage` | 每个重要交换 | 保留实际期间、场址、技术、数量及单位、供应边界和来源。标明实测、因果分配和未解决的覆盖范围。区分有证据表明未发生与未观察到。 | 电表记录、活动日志、支持文件及缺口登记 |
| `quality_delivery_reconciliation` | 供应方和期间重叠 | 将每项任务与交付方、归属财年以及唯一的资源记录或清单核对。披露未解决的面向市场活动、覆盖缺口和敏感性。 | 标明任务、时间覆盖和排除决定的供应方矩阵 |
| `quality_evidence_limits` | 公开实例和前景结果 | 2026 财年公开财务披露证实信托运营与报告。实际工作、电力、材料数量及环境结果需要研究特定证据。公开比率或金额不能提供实体资源默认值或范围。 | 财务审计范围核对及研究特定支持记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_trust_year` | 参考流和适用性 | 若未证实同一个信托、一个完整财年、实际被动集合持有、对应已签独立财务审计及报告发出，不接受完整交付声明。拒绝以 ETF 单份额、申购份额组合、成交笔数、金额或持仓价值为单位。 | `unsd-cpc3-trust-holding-2025`, `sec-spdr-fy2026-audited-report`, `sec-spdr-us-prospectus-2026` |
| `validate_passive_boundary` | 前景范围 | 缺少职责区分或符合非自主授权的证明时，退回核查范围。持有服务不得纳入自主投资管理、被投资企业生产、无关银行托管、投资咨询或投资者交易。 | `unsd-cpc3-trust-holding-2025`, `sec-spdr-us-prospectus-2026` |
| `validate_resource_integrity` | 清单、分配和供应方记录 | 拒绝供应方或计量数量重复、时段重叠、无法核对的因果份额、从金融数据推得的资源用量以及无依据的默认范围。重要数量、原生流身份或供应方边界未解决时，须声明缺口。存在重要未解决缺口的覆盖视为不完整。 | `sec-spdr-fy2026-audited-report`, `ghg-protocol-product-2011` |
| `validate_audit_claim` | 数据集声明 | 分别披露财务审计范围和实体清单的证据状态。仅凭信托已审计账目作出的环境鉴证声明不予接受。 | `sec-spdr-fy2026-audited-report` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型前景服务清单，以被动单位投资信托已完成的一个财年持有与报告周期为单位 |
| downstream_use | 对等的经审计被动集合持有服务的运营生命周期建模 |
| allowed_use | 表征可归属运营，仅在服务边界、期间、授权、交付范围和质量一致时比较周期 |
| excluded_use | 投资、交易或税务建议，被投资企业产品足迹或投融资排放，单独托管或主动管理画像，以及依据费用或资产预测 |
| required_metadata | 信托、法律形式、授权、指数、财年、实益权益范围、受托人及供应方职责、审计及发出凭证、交付地域、交换与分配基准 |
| required_quality_disclosure | 财务审计范围、实体原始数据覆盖、供应方重叠及排除、未解决的流身份或数量、观察截止日及敏感性 |
| update_trigger | 授权、自主裁量权限、财年边界、受托人或供应方范围、供应系统、重要运营过程、审计证据或分配基准发生变动 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-trust-holding-2025 | official_guidance | [联合国统计司 CPC 3.0 解释性注释，2025 年 6 月 30 日，PDF 第 394 页，子类 71701 和 71702](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=394) | 区分为受益人集合持有且不管理资产的服务与以控制其他企业为目的的股权持有 |
| sec-spdr-fy2026-audited-report | dataset | [State Street SPDR S&P 500 ETF Trust 年度报告，2026 年 9 月 30 日，SEC 备案号 0001193125-26-480231](https://www.sec.gov/Archives/edgar/data/884394/000119312526480231/d149828dn30d.htm)，印刷第 1–13 页、附注 1 和 4–6、第 24 页独立审计报告 | 证明实际持仓、业务及财年结账、受托人和受委托供应方职责、已完成证券交易以及独立财务审计，仅用于财务事项佐证 |
| sec-spdr-us-prospectus-2026 | literature | [美国招募说明书，2026 年 1 月 26 日，SEC 备案号 0001193125-26-022775](https://www.sec.gov/Archives/edgar/data/884394/000119312526022775/d77353d497.htm)，摘要、纯簿记登记制度、投资组合调整、受托人及信托协议章。[State Street 基金页面](https://www.ssga.com/us/en/intermediary/etfs/state-street-spdr-sp-500-etf-trust-spy)的基金文件区提供现行文件入口，所引版本以有日期的 SEC 备案为准。 | 证明被动授权、受益人和供应方职责及信托运营限制 |
| ghg-protocol-product-2011 | standard | [WRI 和 WBCSD，《产品生命周期核算与报告标准》，2011 年](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf)，第 7–9 章 | 用于归因型边界、原始数据与供应方数据采集、过程拆分及资源因果分配原则，未提供信托专用数量或环境声明 |
