---
pcr_id: pcr.business-and-production-services.support-services.intermediation-service-for-rental-and-leasing-of-cars-motorhomes-and-trailers
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 收取佣金的乘用车租赁线上预订撮合服务

## 1. 范围与适用性

本方法适用于 EasyTerra 面向英国市场的线上渠道中，由 Auto Europe 根据与 EasyTerra 的商业协议支持、由独立当地出租方提供的一辆自驾乘用车的合格预订。EasyTerra 将租车人的需求与合作方报价匹配，在 Auto Europe 的预订系统中创建订单，并向租车人发送预订确认和凭证。Auto Europe 提供上游经纪预订接口并向 EasyTerra 支付与订单关联的佣金。当地出租方与租车人签约并提供车辆。参考服务为 EasyTerra 可独立识别的撮合服务，纳入应归属的外购服务。采用预订时实际有效的合同及佣金费率表。来源为 `ukipo-easyterra-o002826` 和 `autoeurope-uk-terms`。

CPC 3.0 子类 85670 涵盖汽车、房车和拖车租赁方面以收费或佣金为基础的供需撮合，包括汽车租赁预订。本方法适用的范围更窄，仅涵盖面向英国市场、由 Auto Europe 支持的单车线上预订渠道。排除未执行匹配和预订的点击引荐、出租方直订、其他经纪合作渠道、长期租赁、房车、拖车、带司机车辆、多车订单或旅游套餐，以及单独出售的保险、免赔额保障、设备及其他附加服务。必需的基础保障仍属实际租车合同条款。服务清单排除当地出租方提供的不带驾驶员的汽车租赁（CPC 73111）、车队和出行活动。来源为 `unsd-cpc3-car-intermediation-2025`、`ukipo-easyterra-o002826` 和 `autoeurope-uk-terms`。

英国知识产权局判决记录了 TK2 中的 Auto Europe 预订功能接入协议、TK4 中 2013–2019 年和 2021–2024 年部分时段针对 EasyTerra 英国市场账户已经支付的佣金对账单，以及 TK5 中对于合作关系和月度对账单的确认。TK9 包含 2010–2023 年英国消费者真实的 EasyTerra 预订确认。公开判决未提供可核实的单笔关联链，把 TK9 的预订确认、TK4 的已付佣金与当地租赁合同和履约记录关联起来。TK6 是另一条 Booking.com 路径，无法根据发票条目确定消费者来自英国还是欧盟。其他独立来源描述了当地租赁合同和预订支持角色，英国竞争与市场管理局则记录了其他渠道和供应商的预订至取车案例，其中一位消费者通过线上中介预订并在加拿大取车。将这些公开资料用于界定范围，并为具体研究获取相互匹配的订单记录。分别记录消费者市场、取车城市及国家、服务运营地和供应商所在区域。来源为 `ukipo-easyterra-o002826`、`autoeurope-uk-terms`、`easyterra-uk-desk-cancel`、`cma-car-intermediaries` 和 `cma-car-intelligence`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-service-for-rental-and-leasing-of-cars-motorhomes-and-trailers |
| classification_refs | CPC 3.0 85670（较窄范围） |
| covered_products | EasyTerra 面向英国市场的线上撮合与预订执行服务，由 Auto Europe 支持并支付佣金，一辆自驾乘用车按租车人与独立当地出租方的合同交付 |
| excluded_products | 点击引荐、出租方直订、其他经纪合作渠道、长期租赁、其他车辆、多车预订和旅游套餐、可选保险、免赔额保障和设备、实物租赁与出行 |
| representative_product | 一笔已履约且完成对账的乘用车租赁预订佣金撮合服务 |
| production_route | 选定符合条件的报价 → EasyTerra 提交预订且 Auto Europe 确认 → 租车人确认信息与凭证 → 核实出租方实际取车和还车 → 佣金对账与预订支持结案 |
| market_state | 一笔符合条件、已确认且已履约的预订，EasyTerra 的净佣金为正且已支付并核对，订单异常在记录的截止日关闭 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 通过 EasyTerra 面向英国市场的渠道及 Auto Europe 合作方系统，为一笔符合条件的乘用车租赁预订提供撮合、预订确认和结案服务。 |
| How much | 一笔已履约、已对账且产生佣金的预订。 |
| How well | 将确认报价、合作方订单、租车凭证、独立出租方的实际交车和租赁结案、佣金汇款及任何退款、调整或支持事项关联至同一预订事件。核实适用条款及 EasyTerra 正额净佣金。 |
| How long or cycle | 从首次提交预订追踪到租赁履约、佣金对账和预订支持结案，依据明确的截止日完成。按匹配时段归属适用的准备工作及未成功活动。 |
| reference_flow_link | `completed_reservation` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已履约且产生佣金的乘用车租赁预订撮合服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 面向英国的渠道和已核实的消费者市场; EasyTerra、Auto Europe、独立出租方和租车人的角色; 注明日期的协议、实际费率条款及付款方; 预订事件、合作方与凭证的关联; 单辆自驾车类别及取车还车地点和日期; 相匹配的租赁履约、佣金汇款和异常结清记录; 队列和截止日期; 运营及供应商区域和清单覆盖范围 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reservation_count | reference product | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 清单统一以每参考流为基准。有取车证据、租赁已结案且已结算正额净佣金后，每个符合条件的唯一事件计一次。重试、变更、凭证、佣金条目、车辆租用天数或行驶里程均不增加产出计数。 |
| electricity_unit | office_electricity, lessor_endpoint_electricity, hosting_electricity | 净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 实测用电按 1 kWh = 3.6 MJ 换算。保留场址、供电电压、区域和计量边界。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 英国消费者在 EasyTerra 面向英国市场的界面上，依据一项可识别且由 Auto Europe 支持的报价，提交一辆符合条件的自驾乘用车预订。 |
| starting_condition_role | 从首次提交追踪该案例。纳入同一渠道应归属的合作方商品及库存准备、撮合和失败结账活动。 |
| product_classification_scope | EasyTerra 面向英国市场的线上渠道提供由 Auto Europe 支持的佣金撮合和预订执行，独立出租方提供实物租赁。 |
| recursive_input_rule | 将 Auto Europe 应归属的库存查询、预订和结算职能以有记录的上游服务或已取证的分项清单计入一次。在该明确列名的服务边界终止同类别递归，并披露已核实的上游覆盖范围。 |
| upstream_dataset_requirement | 匹配实际供应商、职能、单位、区域与期间。分别记录 Auto Europe 的预订系统、云服务、网络和支付覆盖，并注明其中包含的能源、硬件和终端环节。 |
| disclosure | 报告消费者市场、取车和还车地、运营方及供应商运营区域、实际渠道合同条款、实际结案证据、排除活动、观察到的未完成结果和剩余覆盖缺口。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_service | EasyTerra 与 Auto Europe | 纳入应归属的数据接口接入、报价与库存查询、比较、预订提交、合作方确认、凭证发放、变更、取消、支付管理与对账及预订支持。将失败请求、重试和凭证处理纳入活动量，排除独立广告、无关营销和纯点击引荐。 | ukipo-easyterra-o002826; easyterra-uk-desk-cancel; unsd-cpc3-car-intermediation-2025 |
| b_rental | 独立出租方和租车人 | 依据当地租赁合同及经认证的取车和还车记录或等效租赁结案记录证实履约。仅纳入可归属撮合的重要订单数字化确认和状态传递。实物租赁柜台签约及交接、车辆制造、场站运营、清洁、送车、维护、折旧、用油或充电、租车人出行及车辆报废位于该服务之外。目标需要时另建实物租赁模型。 | autoeurope-uk-terms; cma-car-intermediaries; cma-car-intelligence; unsd-cpc3-car-intermediation-2025 |
| b_resources | 办公场所与供应商 | 纳入经证实的办公与支持设备使用、预订计算和存储、消息发送、应归属的支付处理及实质重要的预订专用终端使用。计入应归属的硬件制造和报废以及重要的独立设施交换，例如冷却水、备用柴油和制冷剂泄漏。采用实际运营地，供应商各环节各计一次。 | gsf-sci-1-1-0; ghg-product-standard-2011 |
| b_nonduplication | 分层经纪业务 | 用覆盖台账衔接 EasyTerra 运营日志、Auto Europe 的上游活动和当地出租方的记录。对其中已包含的托管、支付、经纪成本及当地状态终端活动对账。分别记录代收代付租金、押金、当地费用、保障费用及两层经纪方各自留存金额。佣金、加价或租价均不能作为实物交换数量。 | ukipo-easyterra-o002826; autoeurope-uk-terms; ghg-product-standard-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| match | 载入合作方库存并匹配租车需求 | required | 纳入 Auto Europe 的数据接口、库存查询、适用报价比较及应归属的未成功需求活动。 | foreground | 每参考流 |
| reserve | 提交并确认订单和发放凭证 | required | 将合作方系统提交及响应与一项适用报价和顾客预订通知核对，包括变更和重复处理。 | foreground | 每参考流 |
| close | 核实独立租赁履约并结清佣金及支持事项 | required | 将实际取车及租赁结案、佣金汇款与调整和未决支持事项与获确认的订单对账。 | foreground | 每参考流 |
| resources | 提供应归属的运营和上游资源 | required | 分环节计量场址运行、设备使用和外购服务职能，各计一次。 | supporting | 每参考流 |

### 过程：载入合作方库存并匹配租车需求（`match`）

根据 `cp_route` 记录销售渠道、合作方报价、库存查询、选定条款和应归属的未匹配或中途放弃会话。

### 过程：提交并确认订单和发放凭证（`reserve`）

根据 `cp_route` 核对 EasyTerra 订单、Auto Europe 预订、最终凭证及合作方系统变更。凭证用于记录该预订。

### 过程：核实独立租赁履约并结清佣金及支持事项（`close`）

#### 输出

##### 产品流

###### 已履约且产生佣金的乘用车租赁预订撮合服务（`completed_reservation`）

独立出租方的实际交车和租赁结案均有证据，且扣除冲销后仍留存正额净佣金的案例，每笔对账后计一次。

- 选定流：已履约且产生佣金的乘用车租赁预订撮合服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ukipo-easyterra-o002826`, `autoeurope-uk-terms`

### 过程：提供应归属的运营和上游资源（`resources`）

适用的重要环节采用逐项核实的交换。对实际支持设备、冷却、废物处理、制冷剂释放、备用燃料和其他重要活动，核实场址并分别按方向与流类型记录。重要环节的供应商单位、原生流身份或数量无法核实时，记录证据缺口。

#### 输入

##### 产品流

###### EasyTerra 预订支持办公用电（`office_electricity`）

将办公场所实测耗电归属到报价、预订、凭证、财务和支持工作。采用实际使用的办公场址及其供电界面。

- 选定流：办公用电
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流实际应归属的用电 MJ。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_facility`
- 来源：`gsf-sci-1-1-0`, `ghg-product-standard-2011`

###### 出租方预订状态终端用电（`lessor_endpoint_electricity`）

当影响重要且已单独取得活动量时，纳入出租方终端为经纪预订发出数字确认或回复状态所应归属的用电。排除出租柜台办理租赁合同和车辆交接的工作，并核对合作方服务已包含的状态处理活动。

- 选定流：预订状态终端用电
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流归属于有证据的数字活动的终端实际用电 MJ。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_facility`
- 来源：`autoeurope-uk-terms`, `gsf-sci-1-1-0`

###### 分项核算的预订系统托管用电（`hosting_electricity`）

预订系统用电单列为设施供电时采用。核对 ICT 与设施电表以及供应商的覆盖范围。

- 选定流：数据中心用电
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流实际应归属的分项托管用电 MJ。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_facility`
- 来源：`gsf-sci-1-1-0`, `ghg-product-standard-2011`

###### 上游经纪方的预订处理（`partner_booking`）

采用外购服务数据集时，核实交付的预订处理单位及其覆盖的 Auto Europe 职能和设施。采用活动实测拆分建模时，分别量化交换并排除已被覆盖的捆绑服务交换。

- 选定流：上游汽车预订处理服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：供应商核实以预订处理事件为计数单位时，采用每参考流实际应归属的外购处理单位。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_supply`
- 来源：`ukipo-easyterra-o002826`, `ghg-product-standard-2011`

###### 外购预订应用托管（`managed_hosting`）

托管为应归属的外购服务时采用。匹配配置实例和区域，再核对计算、存储、冷却及设备覆盖，确认后才另计分项资源。

- 选定流：预订应用托管服务
- 流属性/单位：时间 / h
- 数量规则：已核实交付托管单位时，按每参考流实际应归属的实例小时计量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_supply`
- 来源：`gsf-sci-1-1-0`, `ghg-product-standard-2011`

###### 外购预订数据传输（`network_transmission`）

核实流量和服务边界后，计入用于渠道与合作方请求、确认和其他预订消息的单独外购传输环节。核查经纪或托管服务已经涵盖的链路。

- 选定流：互联网数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：以数据量为交付单位时，采用每参考流实际应归属的传输数据量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_supply`
- 来源：`gsf-sci-1-1-0`, `ghg-product-standard-2011`

###### 外购电子支付处理（`payment_processing`）

适用于上游经纪或托管覆盖范围之外、可核实且重要的支付处理服务。区分实际事件类型，对重复状态条目去重。

- 选定流：预订电子支付处理服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：经核实单位为不同的处理事件时，采用每参考流实际应归属的处理事件数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_supply`
- 来源：`autoeurope-uk-terms`, `ghg-product-standard-2011`

###### 运营方笔记本电脑制造（`laptop_manufacture`）

适用时，按有依据的全寿命使用量分配实际设备配置对应的制造清单。另行筛查设备报废和其他重要设备。

- 选定流：便携式笔记本电脑
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：每参考流实际应归属的按配置测定的设备质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assets`
- 来源：`gsf-sci-1-1-0`, `ghg-product-standard-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_resource | 共享运营及支持能力 | 优先细分可独立识别的 EasyTerra 和 Auto Europe 作业，区分付费广告、纯点击引荐、其他合作方和附加服务。剩余的数据接口和 API 活动按可比请求类别及实际工作量分配，支持按活跃处理时长，计算按标记的实际用量或预留容量，存储按 GB·小时，网络按传输字节分配。共享设备采用有记录的功率加权设备时间。同一场址和时段内核对全部受益渠道及剩余容量。 | gsf-sci-1-1-0; ghg-product-standard-2011 |
| a_cancellations | 未成功活动 | 将应归属的查询、超时、重试、失败付款、变更、取消和未取车活动计入分子。只有记录证实同属一个订单事件时，才将替换和重试归到原案例。重复、未取车、取消、全额冲销、净佣金为零和未结案事项均不纳入分母。 | ukipo-easyterra-o002826; easyterra-uk-desk-cancel; autoeurope-uk-terms; ghg-product-standard-2011 |
| a_commercial | 佣金及相关服务 | EasyTerra 收入和 Auto Europe 支付的同一笔佣金视为同一转移。按预订标识、付款方、收款方和结算条目核对两方费用，分别记录上游经纪方自身留存的差额。禁止累加镜像条目、用租赁总价或差额分配资源或给予避免出行的抵扣。共享预订资源池须剔除附加服务的承保、理赔和实物租赁活动。 | ukipo-easyterra-o002826; autoeurope-uk-terms; ghg-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_route | reserve | 撮合、报价及预订执行 | EasyTerra 前端及合作方系统的报价、API 和凭证日志 | 假名化原始案例和修订标识、消费者市场证据和销售渠道、合作方及报价标识、车型及自驾标志、强制基础租赁条款和单独销售的附加项目、查询或会话标识、分类请求和结果、创建及确认时间戳、出租方实体和取还车地点、凭证及修订事件 | 将标记的渠道活动从选择报价和首次提交关联至合作方确认及客户通知。将补发凭证和合作方变更核对至原始案例。保留失败和未匹配活动，按渠道和报价类别关联适用资源池。 | 按类统计的事件数；时间戳 | 每项请求、变更和签发 | 选定的首次提交队列及准备和后续活动 | EasyTerra、Auto Europe 实际服务地点及相关终端 | 按实际工作量统计唯一请求，另计唯一预订根案例。响应重试仍计入工作量。 | 渠道和路径标记、归档报价条款、合作方确认、关联预订和最终凭证 |
| cp_closure | close | 独立租赁、佣金及支持结案 | 出租合同及取还车记录、合作方汇款和撮合方账簿、工单历史 | 关联的预订、凭证和出租合同标识、实际出租方与取还车城市和国家及时间戳、租赁结案状态、注明日期的代理合同及费率表和适用变更、佣金计算基数及币种、交易总额和代收代付条目、付款方和收款方、已付佣金入账、汇款批次、冲销、对账及未结或已结工单 | 取得当地出租方的真实取车和租赁完成证据。将租赁合同、交车和结案与凭证及合作方订单匹配。用实际费率条款核对合作方汇款和 EasyTerra 账簿，并在截止日前解决异常。研究交接材料排除原始顾客个人信息。 | Item(s)；分别记录原结算币种 | 按订单及每次状态或结算更新 | 首次提交队列至有依据的履约、财务及支持截止日 | 实际出租场址和记录所确定的预订及结算实体边界 | 每个假名化根标识仅计一笔经核实的适用案例。对账单、汇款和账簿镜像记录做核对，禁止累加。保留所有失败和未结类别。 | 实际注明日期的合同及费率表、出租方取车及结案记录、匹配的汇款、账簿和支持处理结果 |
| cp_facility | resources | 应归属的办公与托管用电及其驱动量 | 电表、场址清单、占用、设备负荷和托管使用报告 | 场址标识、电网和电压、分时 kWh、覆盖与计量拓扑、设备使用时间和功率、支持处理时长、计算及内存用量或预留、存储与备份 GB·小时、传输字节、设施表与 ICT 表边界 | 将实际使用和电表与各渠道和活动期间的驱动量相匹配。按照供应商服务边界核实实物覆盖。识别可查明的空闲开销并报告剩余负荷。 先直接归属，再按因果驱动量分配共享耗电。设施总量和表外记录仅核对计入一次。 | kWh；W；设备小时；核心小时；GB·小时；字节 | 各计量时段及工作负载事件 | 匹配服务期间，包括相关准备及后续活动 | 实际办公地点、终端地点和托管设施所在地区 | 每参考流 | 抄表或账单记录和计量拓扑、场址及供电标识、标记的工作负载日志和时间匹配 |
| cp_supply | resources | 上游预订接口与外购服务 | 合作方活动导出、服务条款及供应商清单覆盖 | 库存请求及响应类型、预订和凭证操作、网络路径环节和传输字节、存储和托管用量、按唯一事件统计的支付授权及冲销、供应商单位、所有权、场址和区域、生命周期和范围排除项、事件结果及时间段 | 按假名化案例或工作负载标识核对合作方服务日志、合同和供应商记录。将 Auto Europe 专属工单处理及结算与 EasyTerra 作业和当地出租方运营分开。记录匹配的供应商声明清单或分项实测数量。 只按核实的不同交付服务单位分配捆绑数量。对镜像记录和单列的内含资源去重。 | 确证的服务单位；分类型请求或事件数；字节；使用小时 | 按事件及报告周期 | 与队列、容量时段和财务截止日对齐 | 实际上游经纪、托管、网络和支付供应商的服务边界 | 每参考流 | 合作方和供应商的范围声明、含请求类型的工作负载导出、已覆盖环节的核对 |
| cp_assets | resources | 应归属的硬件与报废活动 | 资产台账、设备使用和报废记录 | 实际配置的设备净质量、使用场所及权属、案例或工作负载对应的使用、寿命依据、有效使用及预留小时数、使用地及实际或规定处理路径 | 测量不含包装的配置净质量，将记录的使用量、寿命和报废与实际资产类型匹配。与供应商核实制造和报废边界。 采用应归属设备使用占全寿命使用量的比例。报废和运营用电分别核算并核对已包含的设备。 | kg；设备小时 | 购置、使用期间及报废 | 资产寿命及匹配的队列活动期间 | 实际使用地、设备供应及废物处理区域 | 每参考流 | 资产规格或实测、工作负载及寿命证据和报废路径 |

### 计算规则

| rule_id | 适用对象 | formula_or_rule | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_count | completed_reservation | 按声明时段内首次提交的适用预订选择根案例。关联最终凭证、实际取车和租赁结案，核查已付 EasyTerra 净佣金和支持结案。符合条件的唯一根案例计一次，并报告各排除结果。 | cp_route, cp_closure | N，已结案且产生佣金的预订数，单位 Item(s) | ukipo-easyterra-o002826; autoeurope-uk-terms |
| c_fee | 结算证据 | 按实际币种对照适用的合同佣金基数和费率表、付款条目及带正负号的订单关联调整。调整后汇款与 EasyTerra 账簿一致时，保留已核实的正额净佣金。剔除重复镜像条目，将租赁总价、税金、押金、单售附加项及 Auto Europe 留存金额分列。仅在有必要时披露并核对币种换算。 | cp_route, cp_closure | 按交易对手和币种核对的佣金和各独立款项，作为适用性证据 | ukipo-easyterra-o002826; autoeurope-uk-terms |
| c_share | 运营与供应商交换 | 对每个场址、期间和交换，将渠道直接归属量加上剩余未分配池乘以该渠道的因果驱动量，再除以全部受益方的同类驱动量所得的共享份额。保留应归属的失败案例工作量，并按供应商职能核对覆盖。归属用电以 3.6 MJ/kWh 换算。仅对 ICT 专用用电最多乘一次有证据且边界匹配的设施开销比。 | cp_route, cp_facility, cp_supply | 匹配队列应归属的活动量与实物交换 | gsf-sci-1-1-0; ghg-product-standard-2011 |
| c_asset | laptop_manufacture | 用实际配置设备净质量乘以渠道应归属使用量占同一设备有证据的全寿命使用量的比例。报废交换与制造分列，防止重复计入供应商已含的设备。 | cp_assets, cp_supply | 应归属的按配置设备质量 kg | gsf-sci-1-1-0; ghg-product-standard-2011 |
| c_normalize | 清单输入 | 对齐运营及结案时段后，将队列应归属的各交换量除以同一正值 N。N 为零或重要证据或供应商覆盖未能解决时，披露缺口并暂缓给出完整清单。 | cp_route, cp_closure, cp_facility, cp_supply, cp_assets | 以经核实的原生单位表示的每参考流实际数量 | ghg-product-standard-2011; gsf-sci-1-1-0 |

### 数据质量要求

| requirement_id | 适用对象 | requirement | evidence |
| --- | --- | --- | --- |
| dq_join | 预订证据 | 保留可复现的假名化关联，从面向英国市场的报价和合作方应答连接至最终凭证、注明日期的出租合同和实际租赁履约、汇款和预订支持结案。历史文件、公开通用条款和计划取车只提供背景证据。 | cp_route, cp_closure |
| dq_cohort | 全程样本范围 | 报告各结果的案例数、适用与排除渠道、未匹配与截止日未观测到最终结果的案例、缺失的重要资源及截止日依据。记录实际运营投入和配套合同版本的时间与来源。 | cp_route, cp_closure, cp_facility, cp_supply, cp_assets |
| dq_layers | 区域及服务边界 | 分开记录消费者市场、取还车地和实际运营区域。采用有记录的供应商边界、计量时段、区域及原生交换身份。披露分包工作覆盖、共享分配和不确定性。 | cp_closure, cp_facility, cp_supply, cp_assets |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_route | 适用性 | 核实英国消费者通过 EasyTerra 面向英国的渠道预订一辆自驾乘用车，使用 Auto Europe 的合作预订系统，由独立出租方另行签订租赁合同。要求有撮合和预订执行记录，并核查其他经纪渠道、附加产品或与旅游服务的打包销售。 | ukipo-easyterra-o002826; unsd-cpc3-car-intermediation-2025; autoeurope-uk-terms |
| v_close | 参考产出 | 按同一根案例核实出租方实际交车及租赁完成、实际佣金条款、Auto Europe 向 EasyTerra 已结算的正额净付款，以及预订支持结案。凭证、公布费率、取消收费、订单总价或汇总佣金报告单独均无法证明合格。 | ukipo-easyterra-o002826; easyterra-uk-desk-cancel; autoeurope-uk-terms; cma-car-intelligence |
| v_reconciliation | 地域、款项及服务环节 | 核实消费者市场、取车地和运营地点独立声明。核对付款方、收款方、顾客支付总额、出租方款项、代收代付、合作方留存差额、撮合佣金、押金、冲销和附加项目。排查重复结算条目与企业、托管和支付清单的重叠。 | ukipo-easyterra-o002826; cma-car-intermediaries; autoeurope-uk-terms; ghg-product-standard-2011 |
| v_basis | 归一化清单 | 核实统一分母、匹配的期间、结案状态、排除项和实物分配驱动量。明确检查零产出和未解决的重要交换。核实附加收费不计为实物量，且实物租赁履约、车队和出行均位于撮合服务清单之外。 | unsd-cpc3-car-intermediation-2025; gsf-sci-1-1-0; ghg-product-standard-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 在声明渠道上，按每笔已履约、已对账且收取佣金的预订识别独立的汽车线上预订撮合。 |
| allowed_use | 在下游系统区分独立实物租赁和重叠经纪环节后作为撮合投入，或比较预订、履约、结算和资源边界等效的渠道。 |
| excluded_use | 不作为车辆租赁或使用、全部 CPC 85670 服务、其他合作方或直订渠道、可选保障、旅行套餐或避免出行抵扣的代理。 |
| required_metadata | 合同角色与条款、确认预订及结算基准、顾客及出租方地理证据、实际运营及供应商场址、车队排除边界、观察时段和结果数量、交换单位和供应商覆盖。 |
| required_quality_disclosure | 结案与证据覆盖、财务与预订活动溯源、失败及未决案例处理、共享容量、托管及上游覆盖、范围值和其他未解决的清单证据。 |
| update_trigger | 合作方、佣金基数、顾客或出租方适用性、预订流程、纳入服务、实际地区、结算流程或重要资源覆盖变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-car-intermediation-2025 | official_guidance | 联合国统计司 CPC 3.0 解释性说明，2025 年 6 月 30 日，PDF 第 454 页（85670）及第 397 页（73111）。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=454 | 区分第三方汽车租赁预订与实际租赁，确认子类覆盖更广泛的车辆和渠道。 |
| ukipo-easyterra-o002826 | official_guidance | 英国知识产权局商标判决 O/0028/26，第 21–38 和 56–63 段，尤其是第 11–17 页的 TK2、TK4、TK5、TK6、TK8、TK9。https://www.ipo.gov.uk/t-challenge-decision-results/o002826.pdf | EasyTerra 实际撮合、合作方系统预订与确认、Auto Europe 已付佣金、英国消费者市场与取车地区的区别、单笔记录关联的证据限制及独立的 Booking.com 路径。 |
| autoeurope-uk-terms | standard | Auto Europe 英国通用商业条款，2025 年 8 月，第 2–4、6、8–9 和 18–21 节。https://www.autoeurope.co.uk/general-business-terms/ | 记录经纪方、当地独立出租方及租车人的角色、预订和取还车、付款、收费、押金、保障及支持。实际研究采用预订时有效的条款。 |
| easyterra-uk-desk-cancel | handbook | EasyTerra 英国客户支持页面《可否在租赁柜台取消预订？》，2026 年 12 月 2 日访问。https://www.easyterra.co.uk/faq/can-i-cancel-the-booking-at-the-rental-desk | 说明预订管理和取消是撮合方活动，适用报价条款影响处理结果。 |
| cma-car-intermediaries | official_guidance | 英国竞争与市场管理局《汽车租赁中介》，2018 年 3 月 29 日结案，执法结论及关联承诺文件。https://www.gov.uk/cma-cases/car-rental-intermediaries | 区分其他已记录案例的撮合信息、供应商数据核实、强制费用、免赔额、押金和争议处理。 |
| cma-car-intelligence | official_guidance | 英国竞争与市场管理局情报报告附件 A，分析 2012 年 4 月至 2014 年 5 月的 Citizens Advice 消费者联系记录，第 7–10 页。https://assets.publishing.service.gov.uk/media/55a3cd9fe5274a6fed000003/Annex_A_-_CMA_Intelligence_Report.pdf#page=9 | 历史消费者报告区分预订与实际取车及当地出租条款，说明计划取车和多中介记录须核对。没有证据表明这些案例涉及 EasyTerra。 |
| ghg-product-standard-2011 | standard | 世界资源研究所与世界可持续发展工商理事会《产品生命周期核算与报告标准》，第 7–9 章。https://ghgprotocol.org/product-standard | 生命周期边界、前景数据质量及分配原则。 |
| gsf-sci-1-1-0 | standard | 绿色软件基金会《软件碳强度规范》v1.1.0，软件边界、能源及隐含排放各节。https://sci.greensoftware.foundation/ | 指导分项归属软件、托管、运营能耗和设备使用。 |
