---
pcr_id: pcr.business-and-production-services.support-services.other-intermediation-service-for-personal-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 独立供应商家庭洗烘折叠服务的在线平台预订中介

## 1. 范围与适用性

适用于美国境内通过网页或应用平台达成的单笔预订。家庭用户与独立洗衣供应商直接订约，购买普通家庭衣物的洗涤、烘干和折叠服务。供应商接单、履约并归还洗好的衣物。家庭用户实际收讫衣物，平台取得可单独识别的中介费，家庭付款和供应商收款均完成核对。应核查订单适用的合同及各方实际职责。平台负责撮合和交易支持，供应商对家庭用户承担洗衣履约责任。以自身名义销售洗衣服务并分包履约的经营者不适用本规则。

Poplin 平台条款说明了上述直接订约结构，并由独立供应商承担履约责任。其条款将按衣物重量计价的客户洗衣款称为 Platform Service Fee。仅凭这一名称不能认定平台的中介报酬。条款和收费指南另列一项由客户支付、用于平台运营的信任与安全费。客户收据指南列出了分项洗衣款和附加费用，供应商结算指南说明了 Stripe 转账状态。平台公布的一份具名供应商档案记载了已接订单和归还的衣物。Reviewed 的第一手订购记录描述了供应商发出的取件和送回通知，并记录了客户收到洗净折叠后的自家衣物。公开资料证实这一路径实际发生，也说明现行收费与结算机制。2024 年的订购记录未证明后来的收费与结算条款适用于该订单。前景订单应依据交易时适用的条款，通过匹配的收讫、费用、履约与到账凭证判定是否合格。

CPC 3.0 小类 85790 涵盖为客户与独立个人服务供应商提供的收费中介服务，包括洗衣和干洗中介。本规则的范围限于上述普通家庭洗烘折叠在线预订。供应商提供的洗衣归入 CPC 971，其中家庭纺织品洗涤见 97130。干洗、自助洗衣、商业或机构洗衣、单独熨烫、不可拆分的组合服务、其他个人服务和广告均不可计为本规则的产出。可归属的失败及更正工作按第 7 节核算。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.other-intermediation-service-for-personal-services |
| classification_refs | CPC 3.0 85790 其他个人服务中介服务，范围较窄 |
| covered_products | 美国境内普通家庭洗烘折叠的收费在线中介服务，单笔预订已履约并完成财务核对，洗衣服务由单独订约的独立供应商提供 |
| excluded_products | 自营或直接供应洗衣服务、实际洗衣及运输、干洗、自助洗衣、商业洗衣、其他个人服务及不可拆分的组合服务 |
| representative_product | 一笔已完成并核对的应用预订，独立订约的供应商向家庭用户交还已洗涤、烘干和折叠的普通衣物 |
| production_route | 核验供应商资质 → 接收家庭请求 → 撮合并记录供应商接单 → 确认衣物送回和用户收讫 → 核对客户付款、平台收费、供应商收款及关联更正 |
| market_state | 供应商已履行接受的订单，有家庭用户收讫凭证，已核对独立取得的平台中介费及供应商结算款 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 撮合并结算一笔独立供应商普通家庭洗烘折叠平台预订，家庭用户已实际收到履约服务 |
| How much | 1 笔已完成且产生中介费的平台预订 |
| How well | 将家庭请求与独立供应商接单、履约、家庭用户收讫、独立取得的中介费，以及已核对的付款和到账记录关联 |
| How long or cycle | 自可归属的账户预核验及预订活动起，直至履约确认及财务结清，含声明的观察截止日前的相关更正及争议 |
| reference_flow_link | completed_booking |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成并结算的独立供应商家庭洗烘折叠预订中介服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 平台法人主体、网页或应用渠道及美国市场; 家庭收讫方及独立订约供应商角色和适用版本条款; 脱敏原始订单键及收讫凭证; 普通家庭洗烘折叠服务范围及接单、归还和收讫日期; 独立取得的中介费、付款方、币种及更正; 核对后的独立供应商到账款及最终订单状态; 报告批组、观察截止日及未结事项披露; 资源场址、供应商覆盖、分配驱动因素和证据缺口 |

原生参考单位 Item(s) 的换算系数为 1。每笔合格的原始订单计一项，洗衣批次、衣物件数、重量、消息次数、重试次数或转账次数均不增加产出。采用脱敏或汇总凭证，在数据集元数据、过程说明或参考流文件中记录必需限定信息。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| measure_booking | completed_booking | 物品数量 | Item(s) | 按 cp_orders 将每笔合格原始订单记作一项，核对报告批组内合格总数 N，作为共用参考流分母。 |
| preserve_numerator | 清单行 | 各交换的流属性 | 各交换的单位 | 保留外购服务事件、虚拟处理器小时或实测 kWh 的分子单位。每项可归属交换总量除以 N。记录相关换算，币值和衣物质量不作为交换量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 数字平台已运行，且在声明市场及报告批组中有可归属的供应商核验或接收家庭请求活动 |
| starting_condition_role | 可归属平台前景工作的起点，包含应分摊的可复用核验和共享资源 |
| product_classification_scope | CPC 3.0 85790 个人服务中介，限于独立供应商提供普通家庭洗烘折叠服务的在线预订 |
| recursive_input_rule | 按经核验且互不重叠的边界，递归建模可归属能源、基础设施、设备、外部数字服务及废物 |
| upstream_dataset_requirement | 匹配实际交换、供应服务定义、地区、期间、技术、单位和基础设施覆盖，并披露代理数据及分配的不确定性。 |
| disclosure | 声明平台和供应商角色、渠道、费用支付方、批组日期和截止日、失败工作、供应商覆盖范围、重要排除项、缺失的交换标识及未确定的数量。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| include_mediation | 平台经营 | 纳入可归属的供应商账户核验、预订与匹配、送回及收讫状态处理、扣款、结算协调、客服与争议处理，并计入可归属这些活动的上游供应。 | poplin-marketplace-terms, poplin-payouts, ghg-product-standard |
| separate_laundry | 底层供应商及家庭用户 | 将独立供应商的洗涤、烘干、折叠、洗涤剂、水、机器、洗衣废物、包装和取件或共享路线配送归入洗衣服务。供应商的打包配送收费或结算款不能作为平台影响的交换或分配依据。只有在平台专用活动有独立证据且无重复时才纳入。 | unsd-cpc-3, poplin-marketplace-terms, poplin-provider-operations, ghg-product-standard |
| separate_supplier_scope | 资源及服务边界 | 查明供应商记录是否已涵盖托管用电、冷却、设备、网络或支付功能。筛查重要的存储、网络流量、电子消息、运营者及可归属用户设备、办公公用设施、设备生产和报废、废物及直接排放。重要交换单列，并记录有依据的排除项及未解决的数据缺口。 | poplin-marketplace-terms, ghg-product-standard |
| close_cohort | 市场、期间和客服 | 依据履约日期定义报告期间，依据结算及更正时间的证据设定观察截止日。将报告日期以外的开户核验、重试及后续处理关联至原订单或资源池。将没有关联订单且在范围内的失败尝试归入同一服务和渠道的首次记录请求所在期间，或按有证据的因果关系分配给后续批组。对这些尝试与工作量合计核对一次。后续重要更正仅向同一批组归属或修订一次。 | poplin-receipt, poplin-payouts, ghg-product-standard |

## 6. 过程清单结构

各卡列出可能存在的前景交换。采用前应核实实际采购或运行情况及供应商覆盖范围。按 separate_supplier_scope 筛查出的其他重要交换应单独量化列示。将缺失信息记录为证据缺口。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| verify_provider | 核验供应商资质 | conditional | 适用核验有凭证并可归属批组 | 认定供应商资质 | 按每参考流分配核验活动 |
| arrange_booking | 匹配、记录并结算预订 | required | 平台接受需求并安排独立供应商履约 | 运营并交付中介服务 | 1 笔已完成并结算的预订 |
| support_booking | 处理平台支持及更正 | conditional | 报告或结算期内发生可归属的客服或更正活动 | 处理订单及支付状态并取证 | 按每参考流分配客服工作量 |

### 过程：核验供应商资质（`verify_provider`）

#### 输入

##### 产品流

###### 供应商身份核验（`identity_verification`）

纳入为确认供应商资格而单独购买的、已完成的身份核验。采用供应商实际核验事件口径，并将核验记录对应到该账户的服务期间。

- 选定流：供应商身份核验服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：可归属的已完成核验次数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_identity`
- 来源：`poplin-marketplace-terms`, `ghg-product-standard`

### 过程：匹配、记录并结算预订（`arrange_booking`）

#### 输入

##### 产品流

###### 托管计算（`hosted_compute`）

纳入平台预订流程使用、按核实的虚拟处理器使用小时计量的外购托管计算。按供应商实际用量口径将工作负载归入预订批组。如果外购算力采用不同计量口径，应按其实际口径记录并使用匹配的供应商交换建模。

- 选定流：托管虚拟计算服务
- 流属性/单位：虚拟处理器时长 / vCPU-hour
- 数量规则：可归属的托管计算 vCPU-hour 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_compute`
- 来源：`ghg-product-standard`

###### 银行卡扣款（`card_capture`）

纳入处理此类预订家庭用户银行卡实际扣款的外购服务。区分完成扣款的处理事件与重试，并根据合同覆盖范围记录其他重要支付处理步骤。

- 选定流：银行卡扣款处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：可归属的银行卡扣款处理次数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_capture`
- 来源：`poplin-marketplace-terms`, `poplin-receipt`, `ghg-product-standard`

###### 供应商结算转账（`payout_processing`）

对独立供应商的外购转账处理，仅纳入不在已单独建模的银行卡扣款服务覆盖范围内的部分。将每笔实际批量转账与其结清的合格供应商余额核对。

- 选定流：供应商结算转账处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：可归属的转账处理次数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_payout`
- 来源：`poplin-payouts`, `ghg-product-standard`

#### 输出

##### 产品流

###### 已完成的中介预订（`completed_booking`）

根据匹配的订单、供应商接单、履约及家庭用户收讫凭证、分项费用、已结更正及到账记录，计入一笔预订。

- 选定流：已完成并结算的独立供应商家庭洗烘折叠预订中介服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_orders`
- 来源：`poplin-marketplace-terms`, `poplin-receipt`, `poplin-payouts`, `reviewed-poplin-household-order`

### 过程：处理平台支持及更正（`support_booking`）

#### 输入

##### 产品流

###### 客服场址用电（`support_electricity`）

纳入可归属的客服办公设备实测用电。依据设备运行记录分配，按场址电表核对。检查外购客服服务是否已涵盖同一用电。

- 选定流：平台客服办公供电点的外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：可归属的客服办公用电 kWh 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_support_power`
- 来源：`ghg-product-standard`

###### 退款处理（`refund_processing`）

纳入与该预订批组关联、按合同单独计量的外购退款处理服务。核对重复或部分退款，明确其他支付处理服务已打包覆盖的步骤。

- 选定流：银行卡退款处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：可归属的退款处理次数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_refund`
- 来源：`poplin-marketplace-terms`, `poplin-receipt`, `ghg-product-standard`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| assign_resources | 专用及共享资源 | 按任务、场址、供应商或工作负载拆分可直接追溯的用量。共享算力采用与供应商计费口径一致的机器计数，客服用电依设备运行时间和实测功率分配。一项核验涵盖多个订单或服务时，依可比且有凭证的订单活动，或按已观察各范围用量的核实账户活跃日，在有证据的覆盖期间分配。记录驱动依据，将专用、共用、无关和未分配用量与各池总量核对。 | ghg-product-standard, poplin-marketplace-terms |
| assign_exceptions | 重试、取消、争议及批量结算 | 将重试、争议、更正及退款关联至原始预订。根据可审核的工时或工作负载记录，将范围内失败尝试及已核实的后续更正工作归入原批组。分开归集其他服务或市场的工作。按核实的可比处理活动或独立计量步骤，将供应商批量转账的一次处理分摊至其核对后的订单。依据供应商范围及实际批次键避免为每笔订单重复计一次转账。 | poplin-marketplace-terms, poplin-receipt, poplin-payouts, ghg-product-standard |
| retain_eligible | 单订单单产出 | 仅在独立供应商接单并履约、家庭用户收讫、付款、已取得费用及供应商到账均核对后，将原始订单计一次。拒单、放弃、取消、未收讫或仍未结算的订单产出为零。发生部分更正的，只有在仍有服务收讫、已核对的中介报酬及到账记录时才保留该订单。中介费全额冲销的订单不合格。仅有罚金、小费或管理费用不得作为合格依据。将替代单和冲销关联至原订单。 | poplin-marketplace-terms, poplin-receipt, poplin-payouts |
| reject_price_allocation | 收费、结算款及洗衣量 | 在适用时，将收费、结算款、税费、小费、更正及衣物质量作为订单与核对依据。采用实测资源或因果活动依据分配影响。披露重大未分配用量，缺少因果依据或 N 为零时暂停定量使用。 | poplin-marketplace-terms, poplin-receipt, ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_orders | arrange_booking | 合格参考产出 | 条款、订单状态、用户收讫凭证、分项收据及结算记录 | 脱敏原始及替代订单键、各方角色、市场及适用条款、服务类型、接单和送回或收讫证明、结算日期、费用支付方、单列已赚取平台费及币种、收款及更正状态 | 将供应商接单、履约及家庭收讫关联至分项客户付款、实际保留的费用及可追溯的供应商收款。将实际扣款与洗衣款、实际中介费、税费、小费、适用抵扣及更正逐项核对，并将供应商已清算收入单独追溯至到账款。按适用合同核实争议结清。 | Item(s) | 每笔预订及更正 | 履约报告期至声明的结算截止日 | 合格美国平台渠道及对应账户和支付商记录 | 每参考流 | 脱敏关联键、记录日期及状态、核对的账本合计及适用条款 |
| cp_identity | verify_provider | 外购身份核验 | 供应商事件导出及供应商账户历史 | 脱敏账户和核验键、事件类型、完成状态、覆盖范围、市场、合格活动及覆盖日期 | 将购买且完成的核验匹配到供应商资质记录及范围。按覆盖期间内观察到的可比订单活动或账户活跃日分配复用核验。 | Item(s) | 每项核验及报告批组 | 适用账户核验期及合格批组 | 外购服务及经核验的供应商账户 | 每参考流 | 供应服务与事件定义、去重的核验次数及分配核对 |
| cp_compute | arrange_booking | 外购算力 | 供应商用量及工作负载导出 | 工作负载、供应商账户、地区、实例类别、时间、vCPU-hour 定义及分配键 | 按一致记录口径，将供应商实测或预配置的虚拟处理器小时匹配至平台流程。将渠道工作负载和供应商合计核对。 | vCPU-hour | 每个用量区间 | 报告批组及关联重试和更正 | 实际托管区域及账户 | 每参考流 | 匹配用量记录、范围及预配置或计量口径 |
| cp_capture | arrange_booking | 客户付款处理 | 支付处理商及平台事件记录 | 脱敏订单及事件键、事件类别和状态、时间、供应商范围及打包步骤 | 将可归属银行卡扣款事件同处理商记录和原订单核对。识别需要单独建模的重要授权与重试步骤。 | Item(s) | 每次扣款 | 报告及关联结算活动 | 客户支付处理商及合格平台账户 | 每参考流 | 事件总次数核对、去重控制及供应商边界 |
| cp_payout | arrange_booking | 供应商转账处理 | 支付处理商转账及供应商结算记录 | 脱敏供应商键、原订单键及转账键、批次成员、状态、日期、订单余额、采购范围 | 将供应商已结余额与实际转账核对。每笔转账在其支持的合格和其他活动间分配一次，并检查是否与扣款服务重叠。 | Item(s) | 每笔转账及结算 | 报告批组至其声明的截止日 | 合格供应商账户及结算处理商 | 每参考流 | 订单到账关联、批次平衡及合同覆盖范围 |
| cp_support_power | support_booking | 客服场址用电 | 场址及设备电表日志、工时记录 | 电表、电压、电量 kWh、设备运行功率及时长、场址和活动范围 | 使用场址电表及设备计量并结合 cp_work 分配用电。核对其他供应服务已经涵盖的外购客服。 | kWh | 每个覆盖期间 | 可归属的报告工作及截止日前后续更正 | 实际客服场址 | 每参考流 | 电表合计、观察到的运行周期及覆盖核对 |
| cp_refund | support_booking | 外购退款处理 | 支付处理商及订单更正记录 | 脱敏事件、订单及争议键、退款状态、供应商服务、日期及重叠产品范围 | 计数可归属的不同外购退款事件并与原订单核对，排除已包含于扣款或转账服务的事件。 | Item(s) | 每次已处理退款 | 报告及结算期 | 实际处理商及匹配平台账户 | 每参考流 | 匹配的退款记录、去重及核实的采购范围 |
| cp_work | support_booking | 共享及更正工作量驱动 | 活动日志、客服个案历史及工时记录 | 场址或系统、服务范围、脱敏订单或批组键、个案状态、设备功率或工作量计数、期间及实用时间 | 按过程区分专用、共用和未分配工作量，将失败或更正工作关联到原批组，并核对工作量及资源池合计。 | min | 每个记录任务或有记录的代表性抽样 | 报告期及声明的批组后续期间 | 适用平台、办公及外购客服范围 | 每参考流 | 抽样和日志覆盖、可核实的匹配及核对 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_orders | completed_booking | 按声明截止日核对后，计数满足 retain_eligible 的不同原始订单。仅以正数作为资源池数量的除数。 | cp_orders, cp_payout | 合格数量 N | poplin-marketplace-terms, poplin-receipt, poplin-payouts |
| calc_identity | identity_verification | 汇总直接归属和经分配的已完成核验次数，除以 N。 | cp_identity, cp_orders, N | 每笔已完成预订的核验次数 | ghg-product-standard |
| calc_compute | hosted_compute | 按同一记录的供应商口径汇总可归属的直接及分摊虚拟处理器小时，除以 N。 | cp_compute, N | 每笔已完成预订的 vCPU-hour | ghg-product-standard |
| calc_capture | card_capture | 汇总已核对、去重且可归属的扣款事件，除以 N。 | cp_capture, cp_orders, N | 每笔已完成预订的扣款次数 | poplin-marketplace-terms, ghg-product-standard |
| calc_payout | payout_processing | 依核实的批次分摊汇总单独覆盖且可归属的转账事件，除以 N。 | cp_payout, cp_orders, N | 每笔已完成预订的转账次数 | poplin-payouts, ghg-product-standard |
| calc_power | support_electricity | 汇总直接归属及按因果依据分摊的客服场址 kWh，除以 N。 | cp_support_power, cp_work, N | 每笔已完成预订的 kWh | ghg-product-standard |
| calc_refund | refund_processing | 汇总单独覆盖、去重且可归属的退款事件，除以 N。 | cp_refund, cp_orders, N | 每笔已完成预订的退款次数 | poplin-receipt, ghg-product-standard |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_order | 预订及法律角色 | 逐单核实独立供应、已履约服务实际收讫及最终财务资格。将用户和供应商身份、地址、付款详情及原始标识留存于受保护记录。 | 脱敏关联键、分版本条款、有凭证的各方角色、收讫、订单、费用及到账状态和截止日期 |
| quality_resource | 可归属的重要资源 | 核对所纳入活动的期间与范围覆盖，并筛查其他重要交换。记录数据源、交换标识、地区、单位、实测或估计状态及任何不确定性和假设。未知用量保持未量化。 | 供应商导出、电表或任务记录、分配平衡和匹配的背景清单 |
| quality_cutoff | 更正期间 | 跟踪未结事项、失败尝试及后续更正，说明各项影响的分子及分母批组。 | 订单关联事件历史、结算日志及修订记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_roles | 适用性 | 确认家庭用户与独立洗衣供应商直接订约，核查普通家庭洗烘折叠服务已履约并收讫，确认平台仅承担中介职责。排除含不可拆分自营服务的组合。 | unsd-cpc-3, poplin-marketplace-terms, reviewed-poplin-household-order |
| validate_closeout | 产出计数 | 每笔计入预订须有唯一的原订单、匹配的收讫凭证、可归属已取得平台费、实际结清的供应商到账款及结清凭证。将批量结算及费用更正与原订单核对。记录失败或未解决事项的可归属工作量，且这些事项不计入分母。 | poplin-fees, poplin-receipt, poplin-payouts |
| validate_quantities | 清单 | 要求 N 大于零并具有经核实的一致分母，各分子采用对应活动单位。核实实测或供应商活动量、分配核对及覆盖无重叠，包括洗衣供应商和平台之间的活动拆分。缺失重要用量或交换标识时不得定量使用。 | ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | 经科学审查并核实实际前景清单后，可在地区、期间、渠道和服务范围相符的研究中，作为一项独立供应的平台预订交换。与单独的洗衣服务清单合用前先处理共享活动。 |
| excluded_use | 整体洗衣服务足迹、按洗衣批次或纺织品千克比较、其他个人服务、以自营方身份提供的组合服务，或默认采用未经核实的数量 |
| required_metadata | 参考流限定信息、报告及更正时间窗口、供应商和平台角色、分配和供应边界、清单标识及版本 |
| required_quality_disclosure | 收讫、费用及到账凭证的完整性、分子证据、重复覆盖核查、排除活动、代理数据不确定性及未解决缺口 |
| update_trigger | 适用合同或报酬、履约责任、技术、供应商范围、地区、观察期间变动，或资源与结算发生重大更正 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3 | official_guidance | [联合国统计司《CPC 3.0解释性说明》，2025 年 6 月 30 日，第 455–456、530–531 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=455) | 收费个人服务中介及其与 97130 家庭洗衣服务的区分 |
| poplin-marketplace-terms | standard | [Poplin 服务条款，第 2(a–c)、4(d)、5(c–f)、6(a,c–d,g,i,k)、8(a,c,i–k) 及 9(a–e) 条](https://poplin.co/terms-of-service) | 公布的平台角色、直接订约、身份核验、独立收费、代收和供应商付款及争议订单 |
| poplin-provider-operations | handbook | [Poplin《谁为我洗衣，在哪里洗？》中关于供应商职责、场所及资质的段落](https://poplin.zendesk.com/hc/en-us/articles/23107384510363-Who-Does-My-Laundry-And-Where-Is-It-Done) | 独立供应商劳务与洗衣设备，及平台核验或客服之间的区分 |
| poplin-provider-profile | literature | [Poplin 供应商 Stacee Parker 档案，简介后的订单数量和归还衣物小节](https://poplin.co/laundry-pro-profiles/stacee-parker) | 平台报告的家庭服务履约，不包含单笔订单记录或清单计量 |
| reviewed-poplin-household-order | literature | [Samantha Mangino，Reviewed《Poplin 洗衣体验》，2024 年 3 月 6 日，定制、联络及衣物送回小节](https://www.reviewed.com/laundry/content/poplin-laundry-service-review) | 用户第一手记录的家庭订单及所收到的衣物，缺少匹配财务凭证 |
| poplin-fees | handbook | [Poplin《可能的收费》，信任与安全费及运营费小节](https://poplin.zendesk.com/hc/en-us/articles/24436347827995-Potential-Fees) | 区分实际平台收费凭证与供应商收入或计费名称 |
| poplin-receipt | handbook | [Poplin《在哪里查看订单收费和收据？》的查看收据及收据内容小节](https://poplin.zendesk.com/hc/en-us/articles/53724187081883-Where-can-I-see-my-order-charges-and-receipt) | 配送完成后的最终收据及用于核对的客户分项收费 |
| poplin-payouts | handbook | [Poplin Laundry Pro《结算款如何到账》，2026 年 7 月 13 日更新，款项状态及已完成结算历史小节](https://poplin-laundry-pro.zendesk.com/hc/en-us/articles/52878739544347-How-Payouts-Work) | 完成配送后产生的应付收入，以及在途转账、实际到账及到账历史的区别 |
| ghg-product-standard | standard | [WRI/WBCSD《产品生命周期核算和报告标准》，2011 年，第 7–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 可归属过程、前景数据采集、过程细分及因果资源分配 |
