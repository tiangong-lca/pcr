---
pcr_id: pcr.business-and-production-services.support-services.intermediation-service-for-passenger-transportation
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 大不列颠境内单张铁路电子客票的独立在线预订中介服务

## 1. 范围与适用性

本 PCR 适用于持证第三方零售商为一名旅客安排大不列颠境内一段无需换乘的定班铁路行程，并签发一张标准座席等级的 PDF 电子客票。旅客的承运合同相对方为独立的铁路运营商。可采用绑定指定列车并具备所需预订记录的预售单程票（Advance Single），也可采用有证据表明针对同等单人、单车次、单区段行程购买的灵活单程票（Anytime Single）。对灵活单程票，应根据行程单核实拟乘定班车次及其运营商，并另行核实可能适用于其他车次的客票有效性。记录拟乘列车要求的预订。零售商须签发 PDF 客票并向客户提供，完成交易对账，并取得可单独识别的客户订票费或在承运商或行业结算安排下可归属于该订单的零售佣金。

英国铁路与公路办公室（ORR）在与 Trainline 的函件中记录了实际购买低价灵活单程票的测试。函件区分了实际购票与长途模拟购买，并指出 Trainline 测试的网页和应用结账流程收取强制订票费。Trainline 2025 财年英国消费者业务业绩分别披露了实际票务净销售额和零售商收入。其公开条款明确零售交易主体为 Trainline.com Limited，并说明了代理角色、PDF 电子客票交付及独立铁路运营商的适用条款。上述资料证明收费购票渠道确实在运营。公开资料未能将某一测试订单与已签发的 PDF 客票、座位预订、具体承运商及最终结算相联系。前景研究应使用相互匹配的个别订单记录核实相关事实。

CPC 3.0 85610 涵盖不同客运方式和渠道的中介与预订业务，本 PCR 的铁路途径范围较窄。产出不包括承运商直售、未成交的询价、多程和拆票组合、往返票、团体票及定期票、非接触式乘车、非 PDF 客票、铁路以外的交通方式、铁路加酒店等捆绑服务及单独销售的保险。失败或放弃的工作可按分配规则纳入资源分子。旅客周转量和实际承运归铁路运输提供方。验票、后续承运、车站和铁路基础设施运营均在零售中介边界之外。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-service-for-passenger-transportation |
| classification_refs | CPC 3.0 85610 客运中介服务（Intermediation service for passenger transportation），更窄范围 |
| covered_products | 为一名旅客有偿在线安排独立铁路运营商提供的大不列颠境内单段直达行程，具备已交付 PDF 电子客票和已核对零售报酬的凭据 |
| excluded_products | 承运商直售及实际承运、验票及车站或基础设施运营、复杂行程、非 PDF 客票、后续服务、平台广告及独立供应的附加服务 |
| representative_product | 为一名旅客独立安排大不列颠境内一趟定班直达列车的标准座席等级预售单程票，已签发 PDF 电子客票、记录所需预订并对账 |
| production_route | 将旅客需求与独立铁路运营商的票价和所需预订余量匹配 → 确认付款及预订 → 签发并传送 PDF 电子客票 → 核对票务交易、报酬及关联调整 |
| market_state | 已签发 PDF 并向客户提供，已核实订单适用条款和所需预订，并已对照适用调整核对独立零售报酬 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为一名旅客安排、签发并核对由独立铁路运营商提供的单段合格行程的一张 PDF 客票预订 |
| How much | 1 笔已签发并对账的独立铁路订票服务 |
| How well | 订单确认拟乘合格区段和客票有效性，具备所需列车预订，证明 PDF 已签发并送达或可在账户中取得，并有经核对的合格报酬凭证 |
| How long or cycle | 从可归属的搜索与需求处理到签发客票和财务对账，包含所声明观察截止点前零售商发生的相关更正及支持 |
| reference_flow_link | issued_booking |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已签发并对账的独立铁路电子客票预订中介服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 零售商法人、许可和订票渠道; 旅客及付款方与独立铁路运营商的角色和生效条款; 脱敏原订单键及替换关系; 单一旅客、大不列颠境内起讫站、拟乘定班车次、出行日期、座席等级及票种; 所需预订记录及 PDF 签发与交付凭证; 订票费或佣金的付款方和结算依据; 更正、退款及最终资格状态; 批组起讫期、观察截止点及未结案件; 资源使用地点与供应商覆盖; 分配依据和数据缺口 |

一件对应一笔合格预订服务。原生参考单位 Item(s) 的换算因子为 1。订票确认邮件、PDF 副本或重新发送 PDF 均不增加产出计数。旅客是否检票上车或实际乘车不构成零售中介交付条件。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_issued | issued_booking | 物品数量 | 件 | 使用 cp_orders 核对每个符合条件的原始订单键，按每笔已签发且已对账的合格订单计一件，所有归一化清单行使用同一参考计数 N。票价、旅客公里及支付处理事件次数均不能作为产出分母。 |
| preserve_units | 所有清单行 | 各交换相应属性 | 各交换的记录单位 | 保留供应商活动口径，记录所用单位换算。区分配置容量、实测使用量及计费用量，并将资源用量与资金金额分别核算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售商受理可能符合单段数字订票范围的票价搜索或订单请求。 |
| starting_condition_role | 商务与技术撮合的前景起点。有记录可归属时，将失败搜索或结账纳入合格工作量池。 |
| product_classification_scope | 在 CPC 3.0 85610 较广的客运购买和预订活动中，独立有偿安排一笔大不列颠铁路客运数字预订。 |
| recursive_input_rule | 仅在能独立确认其任务、提供方及不重叠的上游边界时，记录外购同类铁路零售中介。不可分离的组合服务提交范围审查。 |
| upstream_dataset_requirement | 按实际技术、地区、期间、功能及用量单位匹配归属电力、外购数字与支持服务。核对供应商清单已覆盖的范围。 |
| disclosure | 披露合同及各方法律主体、产品和渠道、签发与结案凭证、报酬依据、资源使用地点、供应商边界和重要缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| independent_parties | 适用性与服务角色 | 核实持证零售商的代理角色以及独立铁路运营商的承运合同角色。留存购票时适用的零售、票价和承运条款，以及变更或退款时适用的不同条款。排除承运商自有销售渠道，包括由外部系统服务商提供技术、但由承运商作为登记零售方的白标渠道。 | unsd-cpc-85610, trainline-service-role, nrcot-2026-july, rdg-retail-licences |
| retail_endpoint | 签发及服务结案 | 纳入零售商控制的搜索、可用性查询及预订调用、所需预订处理、结账、PDF 生成与向客户交付、订单结算以及所披露截止点前的关联更正或支持。普通购买确认邮件本身不足以证明 PDF 已签发。列车调度、车上履约、查验客票、车站及轨道运营、替代交通和旅客乘车归交通或基础设施系统。若有凭证，零售商自行处理的中断咨询或退款工作应纳入。 | trainline-terms-2026, trainline-pdf-ticket, nrcot-2026-july, national-rail-advance |
| financial_separation | 收入及资金往来 | 核对逐项列明的票价、客户支付的订票费、承运商或行业结算向零售商支付且可归属到订单的佣金、退款或拒付。将承运票价、旅客赔偿及票价退款作为资金往来，纳入可归属的处理工作及外购服务。用合格订票费或已取得的佣金证明商业产出，不能作为清单用量或其替代值。 | orr-trainline-2023, trainline-receipts, rdg-retail-commercial, rdg-retail-settlement, trainline-fy2025 |
| physical_coverage | 前景及外购服务 | 纳入可归属的零售商办公用电和实际发生的托管计算、内容分发及支付处理。筛查重要的办公供暖、存储、网络、IT 设备生产与退役、废物及适用的直接排放。每项纳入交换分别记录其数量、单位及背景匹配，或记录直接排放实测量。在另行纳入云电力、数据中心冷却、基础设施以及打包的支付或网络服务前核对覆盖重叠。 | trainline-fy2026-resources, aws-trainline-cdn, ghg-product-standard |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| arrange_rail_booking | 安排并核对独立铁路 PDF 订票 | required | 单笔合格原订单满足客票签发、财务对账和结案条件 | 零售撮合、核验、交付及关联管理 | 1 件 |

### 过程：安排并核对独立铁路 PDF 订票（`arrange_rail_booking`）

#### 输入

##### 产品流

###### 零售商办公用电（`office_electricity`）

采用归属于订票及订单处理的办公室和设备低压电力计量。以实测用量或经验证的物理驱动依据分配共享负荷。不得重复计入已包含在所购云服务内的电力。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：可归属的零售商办公 kWh 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_office_power`
- 来源：`trainline-fy2026-resources`、`ghg-product-standard`

###### 托管订票算力（`hosted_compute`）

用量记录支持 vCPU-hour 口径时，纳入托管虚拟处理器服务。明确记录口径为配置容量还是处理器实际用量，并匹配同一口径的背景服务。

- 选定流：托管虚拟处理器服务
- 流属性/单位：虚拟处理器时间 / vCPU-hour
- 数量规则：可归属的托管虚拟处理器小时除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_compute`
- 来源：`trainline-fy2026-resources`、`ghg-product-standard`

###### 内容分发网络传输（`cdn_delivery`）

在有用量记录且未被算力投入覆盖时，纳入零售渠道单独购买的内容分发网络出站传输。按供应商的传输方向、地区和字节口径匹配。

- 选定流：内容分发网络出站数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：供应商记录的可归属出站 GB 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_cdn`
- 来源：`aws-trainline-cdn`、`ghg-product-standard`

###### 外购银行卡扣款处理（`card_sale_processing`）

使用外购处理服务时，纳入外部机构对银行卡购买扣款的处理。将处理机构的扣款记录与零售商事件关联。对重要且未被扣款服务覆盖的失败授权或拒付，另行评估。

- 选定流：银行卡购买扣款处理服务
- 流属性/单位：处理事件数量 / item
- 数量规则：可归属的银行卡购买扣款处理事件次数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_card_capture`
- 来源：`trainline-terms-2026`、`ghg-product-standard`

###### 外购银行卡退款处理（`card_refund_processing`）

供应商按可匹配的口径报告实际事件时，纳入单独可归属的银行卡退款处理。如核实所购扣款服务已经覆盖退款处理，记录打包范围并避免重复计入。

- 选定流：银行卡退款处理服务
- 流属性/单位：处理事件数量 / item
- 数量规则：可归属并单独记录的银行卡退款处理事件次数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_card_refund`
- 来源：`trainline-terms-2026`、`ghg-product-standard`

#### 输出

##### 产品流

###### 已签发并对账的订票中介（`issued_booking`）

从已关联的原订单、客票签发凭证和报酬记录确认一笔合格的有偿安排。该预订代表零售商提供的中介服务，交付无需旅客上车或核实实际乘车。

- 选定流：已签发并对账的独立铁路电子客票预订中介服务
- 流属性/单位：物品数量 / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_orders`
- 来源：`trainline-service-role`、`trainline-pdf-ticket`、`trainline-receipts`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| assign_resources | 直接及共用工作 | 按任务、工作负载或供应商服务分出直接计量资源。用实测设备在各运行状态下的功率和时长分配共享办公负荷，或对经证明用电负荷可比的任务采用已观测工时。用与供应商记录同口径的可比工作负载指标分配共享算力和 CDN 用量。将专用、已分配共用、待机或未归属量与各资源池总量核对。 | ghg-product-standard, aws-trainline-cdn |
| include_unsuccessful_work | 失败及未完成活动 | 将同一订单的重试、变更及签发后处理资源归入原订单。使用有证据的资源驱动依据，将合格范围内可比的搜索失败、放弃结账及签发失败活动纳入同一渠道和批组的资源池，这些尝试产出为零。其他渠道、不同的产品及无关工作应另行归集。 | ghg-product-standard, trainline-terms-2026 |
| reconcile_output_state | 变更和取消的销售 | 每个原始订单至多计一次。排除未能签发、已作废销售及合格报酬全部冲销的订单。若行程随后取消或票价已退还，仅在有原始签发凭证、可证明已完成零售服务且订票费或佣金仍为已取得的报酬、并完成对账时计入。单独披露此组。单纯的退款手续费或罚金不得确立产出。关联的冲销及重新签发留在原订单，仅对具有独立对账报酬的新合格预订另计一件。 | trainline-terms-2026, nrcot-2026-july, rdg-retail-commercial |
| no_monetary_driver | 共享覆盖及归一化 | 使用可证明因果关系的活动驱动依据，或报告分配未解决。各资源池采用一致且可比的物理或服务活动口径。披露重要剩余量及代理量敏感性未解决的情况。N 为零的批组不能产生归一化清单。 | ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_orders | arrange_rail_booking | 参考产出和适用性 | 客票签发、订单与结算记录 | 零售商、许可证、客户与付款方及承运方角色、条款生效日期、脱敏订单键、起讫站、拟乘车次、出行日期、座席等级、票种、预订、订单和签发时刻、PDF 可取得的凭证、票价与零售报酬及付款人、退款状态和变更键 | 将订单、所需预订、电子客票签发元数据及交付证据与收据或承运商或行业佣金结算相联系。按原订单关联核对销售、变更及退款。 | 件 | 每个订单及后续每项事件 | 报告批组及声明的结案截止点 | 合格网站或应用渠道及关联结算系统 | 每参考流 | 已关联脱敏键、签发和交付记录、金额对账及带版本的条款 |
| cp_work | arrange_rail_booking | 共用工作量和失败活动 | 任务计时及事件日志 | 渠道和范围、任务、场址或系统、时长或工作量计数、待机用量、订单键及事件状态 | 将任务记录关联到对应资源池和批组，将合格、其他、失败及待机工作无重叠地分配。 | min | 每项任务或有记录的代表性抽样 | 匹配报告及结案期间 | 可归属的办公室、外包支持及数字渠道 | 每参考流 | 日志覆盖、工作量总计及共用负荷测量 |
| cp_office_power | arrange_rail_booking | 零售办公用电 | 账单、电表及设备使用记录 | 场址、电表边界、供电电压、时段、kWh、各工况的实测功率及持续时段 | 运用 cp_work 及物理驱动依据，将办公专用和分配的共享用量与对应计量或账单核对。 | kWh | 各计量间隔及账单期 | 对应为批组提供服务的工作期间 | 相关零售商办公室及受控设备 | 每参考流 | 计量或供应商记录及设备作业时间凭证 |
| cp_compute | arrange_rail_booking | 外购托管算力 | 供应商导出的用量及工作负载日志 | 区域、账户、工作负载、时段、实例类型及实测用量或配置 vCPU 口径 | 按区域、账户及活动关联可归属零售工作负载。以相同口径对照供应商记录，核对已分配、失败及共用用量。 | vCPU-hour | 各供应商计量期间 | 对应为批组提供服务的工作期间 | 实际参与的供应商账户和区域 | 每参考流 | 匹配的用量导出记录、资源身份及计量口径 |
| cp_cdn | arrange_rail_booking | 外购出站数据传输 | CDN 计费及传输日志 | 供应商、区域、服务、时段、目的地类别、出站字节定义、合格资源或请求路由键 | 关联供应商传输量及相关请求路由或资源。保留供应商单位，核对已分配量和排除量。 | GB | 各供应商计量期间 | 对应为批组提供服务的工作期间 | 实际 CDN 分发配置和区域 | 每参考流 | 供应商传输量导出记录及共用分发配置覆盖 |
| cp_card_capture | arrange_rail_booking | 外购银行卡扣款处理 | 支付处理机构及商户事件日志 | 机构服务、脱敏扣款及订单键、事件类型、状态、期间、重复或重试 | 将核实的扣款次数匹配可归属订单活动，排除重复或服务边界不同的事件。 | item | 各扣款事件 | 对应扣款及结算账期 | 实际支付处理机构及签约零售商 | 每参考流 | 已核对的机构计数、商户事件及活动单位 |
| cp_card_refund | arrange_rail_booking | 外购银行卡退款处理 | 支付处理机构及退款事件 | 机构服务、脱敏退款及扣款与订单键、事件状态、独立或打包覆盖及期间 | 将单独覆盖的退款处理事件与原订单和供应商记录匹配。核对重试和打包服务范围。 | item | 各已处理退款事件 | 对应期间含声明的结案期限 | 实际支付处理机构及签约零售商 | 每参考流 | 供应商退款事件计数、原扣款关联及无重叠的证明 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_orders | issued_booking | 核对签发、报酬和最终状态后，对不同的合格原订单计数。执行 reconcile_output_state 并记录批组及结案截止点。 | cp_orders | 合格计数 N | trainline-pdf-ticket, trainline-receipts, nrcot-2026-july |
| calc_power | office_electricity | 汇总直接归属和按物理依据分配给批组工作的一切办公 kWh，再除以 N。 | cp_office_power, cp_work, N | 每笔已签发订票的 kWh | ghg-product-standard |
| calc_compute | hosted_compute | 按同一经核实用量口径汇总可归属托管 vCPU-hour，含合格的失败及重处理工作，再除以 N。 | cp_compute, cp_work, N | 每笔已签发订票的 vCPU-hour | ghg-product-standard |
| calc_cdn | cdn_delivery | 按经核对的供应商口径及分配依据汇总可归属的出站 GB，再除以 N。 | cp_cdn, cp_work, N | 每笔已签发订票的 GB | aws-trainline-cdn, ghg-product-standard |
| calc_capture | card_sale_processing | 汇总可归属且已去重的扣款处理事件次数，含范围内已冲销或更正交易的合格工作，再除以 N。 | cp_card_capture, cp_orders, N | 每笔已签发订票的扣款事件次数 | trainline-terms-2026, ghg-product-standard |
| calc_refund | card_refund_processing | 汇总独立供应商服务边界内可归属且已去重的退款处理事件次数，再除以 N。 | cp_card_refund, cp_orders, N | 每笔已签发订票的退款处理事件次数 | trainline-terms-2026, ghg-product-standard |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_join | 范围及产出 | 保留零售商供应一笔已签发的 PDF 预订、独立铁路运营商承运以及订票费或佣金已取得并完成对账的匹配证据。公开材料只用去标识化且无法兑换或使用的记录。 | 订票及签发元数据、条款、脱敏结算与事件记录 |
| dq_cutoff | 订单和期间 | 按首次合格签发划分批组，并根据有记录的处理和对账周期设定观察截止点。跟踪跨期工作，披露未结案件和后续调整，与已确认订单区分。 | 批组日志、签发和调整键、截止点依据和结案状态 |
| dq_coverage | 资源池 | 核对直接归属、共用、待机和剩余用量。区分有凭证的未使用及数据缺失。记录背景数据的地区、技术、期间及单位匹配，并记录敏感假设。公司汇总报表不能确立订票级用量或范围。 | 计量及供应商导出记录、活动和分配记录、覆盖说明及敏感性检查 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | 预订及提供方角色 | 确认持证独立零售商、独立铁路运营商和一名旅客在大不列颠境内的一段直达标准座席等级铁路行程，并具备针对该行程签发的单张有效 PDF 电子客票。预售单程票须核实所需列车预订及拟乘列车的客票有效性。灵活单程票须核实拟乘车次及其运营商、客票有效性和该列车要求的预订。 | unsd-cpc-85610, trainline-service-role, nrcot-2026-july, rdg-retail-licences, national-rail-advance, national-rail-anytime, trainline-pdf-ticket |
| validate_reconciliation | 产出计数及资金 | 分别核实 PDF 签发、客户可取得以及已取得订票费或佣金的证据。核对客户和行业结算款项，每个原订单最多计一件合格产出。标明未结状态、重复签发及证据不足。 | orr-trainline-2023, trainline-pdf-ticket, trainline-receipts, rdg-retail-commercial, rdg-retail-settlement |
| validate_inventory | 资源和可比性 | 要求 N 为正，资源单位及批组范围一致，披露失败及调整交易的处理，匹配上游清单，并排查铁路运营或供应商范围的重复计入。重要用量缺失、交换身份未核实或共用资源池无依据均属于定量使用缺口。 | ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 在匹配的前景和上游记录以及审查支持时，可用作 secondary_dataset 或 background_dataset |
| downstream_use | 将独立铁路零售中介服务作为符合条件的客运行程或采购系统中的单列投入 |
| allowed_use | 技术、期间、渠道和分配依据可比且使用相同单位和状态规则的一笔已签发并完成对账的合格预订 |
| excluded_use | 承运商排放强度或旅客周转量、全程或车站排放、退款资金、外购保险，或 CPC 85610 整类平均 |
| required_metadata | 服务角色、适用条款、票价及客票范围、报酬依据、签发批组及截止点、资源位置、供应方边界、单位及 N 的计数依据和共享资源驱动因素 |
| required_quality_disclosure | 订单和资源覆盖、失败及调整交易和签发后取消的数量、未解决的身份或用量缺口、背景数据集及不确定性 |
| update_trigger | 许可证或零售角色、客票提供方式或状态逻辑、退款和佣金规则、办公或云资源、支付处理或分配依据发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-85610 | official_guidance | [联合国统计司 CPC 3.0 注释，2025 年 6 月 30 日，第 452 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=452) | 多种客运方式的购买与预订中介范围 |
| orr-trainline-2023 | official_guidance | [英国铁路与公路办公室与 Trainline 的函件，2023 年 12 月 11 日，PDF 第 3 页，Our review 和 Consumer principle A](https://www.orr.gov.uk/sites/default/files/2024-03/online-rail-ticket-fees-correspondence-trainline.pdf#page=3) | 实际测试购买灵活单程票，与长途模拟购买的区别，及测试结账时观察到的强制订票费 |
| trainline-fy2025 | literature | [Trainline plc 2025 财年业绩，2025 年 5 月 7 日，第 4–5 页英国消费者业务及第 14 页注 16](https://www.trainlinegroup.com/media/kqrjtquy/trainline_plc_fy25_earnings_release_final.pdf#page=4) | 英国消费者业务实际零售活动、区别于票务净销售额的收入及佣金机制 |
| trainline-service-role | standard | [Trainline 服务及搜索排序说明，第 2 节](https://www.thetrainline.com/terms/information-about-services-and-search-ranking) | 零售代理和独立运营商条款 |
| trainline-terms-2026 | standard | [Trainline 消费者条款，2026 年 4 月 15 日，第 1、4.3、6、7.2 节](https://www.thetrainline.com/terms) | 预订、银行卡付款及费用、PDF 交付和英国变更及退款 |
| trainline-pdf-ticket | standard | [Trainline 数字客票说明，2025 年 12 月 1 日，etickets (PDF)](https://support.thetrainline.com/hc/en-gb/articles/5178631890719-What-are-digital-tickets) | PDF 客票单独于订票确认发送及乘车时的出示 |
| trainline-receipts | handbook | [Trainline 报销收据指南，2026 年 9 月 8 日，Expense receipts 和 VAT on Trainline booking fees](https://support.thetrainline.com/hc/en-gb/articles/5171106568863-How-do-I-get-an-expense-receipt-or-VAT-invoice) | 预订与支付凭证及独立客户订票费 |
| nrcot-2026-july | standard | [英国全国铁路出行条件，2026 年 7 月 30 日起生效，B 部分及第 3–4、28、30–31 条](https://assets.nationalrail.co.uk/e8xgegruud3g/7iflSDtwN50mQZMP6SKWH0/3bded7549df32c2f5eeadefac8bcb5d9/National_Rail_Conditions_of_Travel_July_2026.pdf) | 承运合同、客票与预订规则、中断处理、零售商退款与承运商赔偿 |
| national-rail-advance | standard | [英国全国铁路预售票条款，第 4、7–8 节](https://www.nationalrail.co.uk/tickets-railcards-and-offers/ticket-types/advance-tickets/advance-tickets-terms-and-conditions/) | 预订车次有效性、所需预订、变更和退款 |
| national-rail-anytime | standard | [英国全国铁路灵活客票条款，第 1、5–6、10 节](https://www.nationalrail.co.uk/tickets-railcards-and-offers/ticket-types/anytime-tickets/anytime-tickets-terms-and-conditions/) | 灵活单程票的有效性、预订及退款条件 |
| rdg-retail-licences | standard | [英国铁路运输集团第三方许可证，Third Party Investor Licence](https://www.raildeliverygroup.com/our-services/retail-commercial/how-to-become-a-retailer/third-party-licences.html) | 全国铁路产品第三方零售许可途径 |
| rdg-retail-commercial | standard | [英国铁路运输集团商业条款，Rail Industry Commission](https://www.raildeliverygroup.com/our-services/retail-commercial/how-to-become-a-retailer/commercial-provisions.html) | 持证零售商的佣金条款区别于逐项列明的订票费，需按订单核对 |
| rdg-retail-settlement | official_guidance | [英国铁路运输集团结算及担保指引，Settlement – Direct Debit Mandate](https://www.raildeliverygroup.com/our-services/retail-commercial/how-to-become-a-retailer/settlement-and-bonding.html) | 零售商票务收入的单独行业结算 |
| trainline-fy2026-resources | literature | [Trainline plc 2026 财年年度报告及账目，第 50–51 页，SECR 和 SASB 披露](https://www.trainlinegroup.com/media/4rtneei5/trainline_plc_-_annual_report_fy2026_final_web_version.pdf#page=50) | 办公用电及燃气、外购云工作负载的企业层面证据。企业汇总量不能确立每笔订票用量。 |
| aws-trainline-cdn | literature | [AWS《Reducing Complexity and Costs Using Amazon CloudFront with Trainline》，Solution 及 Outcome](https://aws.amazon.com/solutions/case-studies/trainline-case-study/) | 第三方内容分发工作负载实际发生的凭证。订票级分配用量需使用供应商记录。 |
| ghg-product-standard | standard | [世界资源研究所及世界可持续发展工商理事会《产品生命周期核算和报告标准》，2011 年，第 7–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 清单边界、数据采集、过程分割以及物理分配原则 |
