---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-the-distribution-of-steam-hot-water-and-air-conditioning-su-1caced84
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 热力管网地热热水交易第三方撮合服务

## 1. 范围与适用性

本方法适用于有偿第三方撮合，即将一位已接入的温室种植户可转让的剩余地热热水供应权益，与同一热力管网上另一位种植户的需求相匹配。双方均具备符合条件的交付点。独立热源供应方提供热量，由管网运营方负责实体输配。撮合方促成交易并协助对账，在该角色下不取得热量的经济所有权，也不提供相应的供热或输配。核实实际撮合授权和服务费或佣金。若合同包含其他服务，核实可归属于撮合的报酬。经记录的固定服务费可覆盖多笔撮合，无需逐笔收费。CPC 3.0 的 85685 还涵盖蒸汽、热水及空调供应通过管网输配的其他中介活动，本方法的范围更窄。

Juva 报告称，2019 年 11 月，已接入的种植户使用 Trias Westland 生产的热水，并在 Anexo 支持的 E-Web Geo 平台按零价提交各自的剩余热量报价。Anexo 报告称，交易功能上线后已有参与者成交，随后控制系统将热量输送到相应地点。其说明也涉及平台如何协助热源方结算。Trias Westland 分别介绍热量交易与参与者的供热协议。Juva 报告 Anexo 与 Trias Westland 签有维护和管理合同。这些报告证实撮合和实体交付已经发生。撮合报酬及授权、逐笔经济所有权、交易键、最终结算及计量依据须由实际案件记录确认。零价热量报价与有偿撮合可以同时存在，仅凭报价无法确定服务费。

排除独立软件许可、未实际撮合的门户访问、纯咨询或转介服务、无交付的试验、自营售热、基础供热、管网工程与建设、用于实体供热控制的遥测和调度、常规管网运营及零售热费账务。排除蒸汽、区域供冷、非管网供热以及电力、燃气或水的交易。供应方还提供其他服务时，仅纳入有单独证据的撮合活动。证据见 `unsd-cpc3-heat-2025`、`unsd-cpc3-intro`、`juva-2019`、`anexo-trias-live`、`trias-team` 和 `trias-mains`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-the-distribution-of-steam-hot-water-and-air-conditioning-su-1caced84 |
| classification_refs | CPC 3.0 85685，蒸汽、热水和空调供应通过管网输配的中介服务（较窄范围） |
| covered_products | 已完成的一笔第三方撮合，通过同一热力管网在符合条件的温室种植户之间重新分配地热热水交付权益 |
| excluded_products | 独立软件、仅挂牌、自营转售、直接供热、管网工程或实体控制、其他公用事业市场及非管网供应 |
| representative_product | 已完成对账的地热热水交易撮合服务 |
| production_route | 接收符合条件的参与者订单 → 撮合可转让余量和需求 → 发送成交确认 → 核对分配量、计量支持的交付量及最终结算依据 |
| market_state | 管网实际运行，由第三方撮合，买卖方均已接入，并有交付及交易结案记录 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在同一热力管网上两位已接入的温室种植户之间，促成并结案一笔地热热水交易 |
| How much | 一笔唯一且已完成的成交，对应一位卖方、一位买方及其有记录的交付时段 |
| How well | 核对授权、报酬依据、交易键、交易双方、订单接受记录、最终交付分配量、计量记录和结算状态。依据记录的授权和所有权区分撮合与实体供热。 |
| How long or cycle | 从受理符合条件的订单到该笔成交完成对账并交接。纳入记录的结案点之前可归属的更正。分别声明交付时段与结案截止点。 |
| reference_flow_link | `matched_trade` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成对账的地热热水交易撮合服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 管网及司法辖区; 地热热水来源、实体输配方和参与者角色关联; 撮合授权、服务费或佣金依据及支付方; 参与者接入与交付点范围; 交易程序和交付时段; 最终成交版本、计量分配量及结算状态; 观察及结案日期; 资源和供应商范围 |

计数单位 `item` 对应换算因子为一的 `Item(s)`。同一笔最终成交只计一次，合并更正、计量子时段、双方镜像记录及财务明细。部分成交只有在各自具备稳定且不同的成交键、符合条件的交易对手和可分别核对的分配量时，才作为独立成交计数。成交金额、服务费、约定容量、热水体积和交付热量均为限定信息或佐证记录。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | 参考产品 | 物品数量 | item | 每参考流计一笔唯一且符合条件的已完成成交，计数前按 cp_trade 对齐最终记录。 |
| electricity_units | office_electricity; platform_electricity | 能量 | MJ | 留存实测电量 kWh，按每 kWh 对应 3.6 MJ 换算。保留供电地区、供电接口及计量时段。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 平台收到同一管网内获授权且已接入参与者的合格订单，涉及可转让的地热热水供应权益 |
| starting_condition_role | 开始处理订单，以既有管网接入、供热权益及撮合授权确认资格。 |
| product_classification_scope | 已完成对账的种植户间管网地热热水交易第三方撮合，属于 CPC 3.0 85685 的子集 |
| recursive_input_rule | 将可归属的外购托管或其他委托撮合活动作为核实后的投入，或直接清点同一供方的活动。核对各层涵盖范围，每个资源或服务只计一次。 |
| upstream_dataset_requirement | 匹配实际供应商、地理范围、时段、服务单位及所含基础设施。无法获得的数据链接或层次应记为清单缺口。 |
| disclosure | 声明各方角色、服务费依据、计量至结算的关联、时段和截止点、服务任务拆分、资源覆盖和分配证据。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_matching | 符合条件的撮合工作 | 纳入范围和权益核验、订单处理、自动或人工辅助撮合、通知，以及撮合方在结案前所做的交付对账和争议更正。保留参与者交付与结算交接的证据。 | anexo-trias-live; trias-team; unsd-cpc3-heat-2025 |
| b_heat | 实体供热与财务记录 | 排除地热开采、制热、泵送、管网建设与维护、热损失、管网调度及阀门控制、温室用热、直接供热及热源方持续账务。管网已有计量数据用于举证。分配的交付热量、现金价值以及费率或补贴均为限定信息。排除推算节约量及避免供热的抵扣。 | juva-2019; anexo-trias-live; trias-team; trias-mains; unsd-cpc3-intro |
| b_resources | 撮合支持资源 | 按实际纳入可归属的运行用电、数据处理、存储和网络连接，以及工作人员使用的终端和设备制造。同一系统承载管网控制遥测和平台数据处理时也须区分两者。核对计量或采购范围内的设施冷却及其他附属负荷。筛查单独的存储及网络连接服务、办公场地供暖或制冷、出行、专用设备及相应的报废交换。按其原生单位逐项记录重要交换或披露缺失层。 | ghg-product-standard-2011; gsf-sci-1-1-0 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| intake | 核验参与者订单和资格 | required | 识别彼此独立且符合条件的参与者、交付点及授权 | 订单处理 | 每参考流 |
| matching | 撮合余量及需求并确认分配 | required | 保留最终合格成交及其与订单的关联 | 撮合业务 | 每参考流 |
| closure | 核对交付并交接最终成交 | required | 在结案时确认撮合记录、计量分配量和结算状态 | 撮合产出 | 每参考流 |
| support | 提供撮合运行所用资源 | required | 采集纳入活动可归属的办公、平台和设备使用量 | 前景支持 | 每参考流 |

保留订单、成交及对账记录作为审计依据。通过相关受理、撮合或结案的活动标签，将环境交换归入支持过程，每项只计一次。

### 过程：核验参与者订单和资格（`intake`）

#### 输入

##### 产品流

核实参与者接入和订单授权。将卖方报价、买方需求以及被拒的提交保留在 `cp_trade`，作为服务资格和资源使用依据。

### 过程：撮合余量及需求并确认分配（`matching`）

#### 输出

##### 产品流

按稳定的成交键在 `cp_trade` 留存分配权益及成交确认。向实体输配方发出的指令作为交接证据。

### 过程：核对交付并交接最终成交（`closure`）

#### 输出

##### 产品流

###### 已完成对账的地热热水交易撮合服务（`matched_trade`）

采用平台最终记录及计量支持的交付分配量结案。将最终结算或有记录的零金额结案关联至同一笔交易。

- 选定流：已完成对账的地热热水交易撮合服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_trade`
- 来源：`unsd-cpc3-heat-2025`；`juva-2019`；`anexo-trias-live`；`trias-team`

### 过程：提供撮合运行所用资源（`support`）

#### 输入

##### 产品流

###### 撮合办公用电（`office_electricity`）

采用可归属于订单支持、异常处置及对账的实际办公用电。办公电表已计量的工作终端用电仅计一次。

- 选定流：撮合办公场所的电网供电
- 流属性/单位：能量 / MJ
- 数量规则：可归属的办公用电从 kWh 换算为每参考流的 MJ。见 cp_office。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_office`
- 来源：`ghg-product-standard-2011`；`gsf-sci-1-1-0`

###### 单独计量的平台用电（`platform_electricity`）

用于由平台运营方控制、且独立于办公计量和外购托管的设备上执行的撮合工作负载。采用设施电量实测值或边界对应且有证据支持的附属负荷。

- 选定流：平台运营方控制设备的电网供电
- 流属性/单位：能量 / MJ
- 数量规则：可归属的平台运营方设备用电从 kWh 换算为每参考流的 MJ。见 cp_platform。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_platform`
- 来源：`ghg-product-standard-2011`；`gsf-sci-1-1-0`

###### 外购虚拟计算服务（`purchased_compute`）

在服务按已配置的 vCPU 小时计费或计量时采用。保留供应商、区域、实例类型和涵盖层次。若实际合同采用不同原生单位，匹配实际的单独供应商交换并核对重叠层次。

- 选定流：虚拟 CPU 计算服务
- 流属性/单位：随时间计量的已配置虚拟计算容量 / vCPU-hour
- 数量规则：每参考流可归属的已配置 vCPU 小时。见 cp_cloud。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路径特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_cloud`
- 来源：`gsf-sci-1-1-0`

###### 撮合工作用笔记本电脑制造份额（`laptop_share`）

若撮合使用笔记本电脑，采集实际型号和质量，并按使用寿命与实际用途分配制造负荷。其他信息通信设备单独评估。

- 选定流：笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：每参考流可归属的笔记本电脑净质量。见 cp_asset。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`
- 来源：`gsf-sci-1-1-0`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct_shared | 共享的平台和办公资源池 | 优先细分并直接归属已观测到的撮合工作负载。按与资源使用相关的指标分配有证据的剩余量，例如硬件及负载相匹配的计算时长、用于分配存储的容量与占用时长的乘积，或按功率加权的办公终端使用时长。分母包含所有受益活动，并披露空闲、未匹配和不可拆分的负荷。 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| a_attempts | 被取消、拒绝或更正的工作 | 将更正归于最终成交。工作负载记录支持时，将没有产出的未成交或取消工作关联至产生这些工作的可比撮合业务和观察窗。其余无法归属的工作列为缺口。 | ghg-product-standard-2011; anexo-trias-live |
| a_service_split | 平台和热力业务打包 | 按实际功能、数据路径及任务资源记录，细分软件开发、撮合、管网工程、调度和账务。无法拆分的重大资源池记为缺口。热量 MWh、报价、服务报酬或下游作物产量均不用于分配撮合清单。 | unsd-cpc3-intro; ghg-product-standard-2011; gsf-sci-1-1-0 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_trade | closure | matched_trade | 受控成交与交付记录 | 化名交易及原订单键; 版本和时间线; 参与者角色和交付点; 撮合授权、支付方及报酬依据; 热源和实体输配方; 交付时段及其时区; 分配体积或热量及单位; 计量支持的对账、争议、结算与结案状态 | 对照合同和管网交接核查最终合格成交。用最终分配记录和管网运营方时段计量核对交付。关联经签认的结算或同等确认的零金额结案。先解决缺失的记录关联或时间戳偏移，再计数。 | item | 每次尝试、每个版本与结案 | 从订单受理到观察截止和最终结案 | 单一合格管网、撮合供应方及其接口 | 每参考流计一笔唯一且符合条件的已完成成交。 | 可核查独立角色、费用范围、分配、交付和结案的受控审计链 |
| cp_office | support | office_electricity | 计量和工作记录 | 电表时段、场址、电压、kWh、负荷边界、工作人员时长、工作负载和直接及共享用量 | 核对电表与账单。将办公负荷、终端功率及使用时长与范围内任务对应。 | kWh | 每个计量时段和撮合工作负载 | 支持纳入的交易活动的完整时段 | 撮合办公场址及有证据的远程场址 | 每参考流 | 电表或发票及记录的活动份额 |
| cp_platform | support | platform_electricity | 电表和计算活动日志 | 电表 kWh 及时间; 设施及设备; IT 及冷却范围; 带标签的作业、工作负载和设备负载; 控制系统及其他负荷边界 | 核对设施和设备总量，关联同一时段的实测资源和撮合作业。仅对纯 IT 电量应用有证据且相匹配的附属负荷因子。 | kWh | 每个计量时段及已匹配的工作负载 | 支持实际撮合与结案的时段 | 平台运营方控制的场址 | 每参考流 | 实测总量、作业日志及设施附属负荷依据 |
| cp_cloud | support | purchased_compute | 用量和供应商清单 | 供应商、地区、实例类型、vCPU 数、已配置小时数、撮合作业标签、涵盖层次和汇总时段 | 核对计费用量及作业标签。将采购关联至其清单边界，并标明单独的存储、网络及附属负荷覆盖。 | vCPU-hour | 每个计费时段及已匹配的工作负载 | 支持实际撮合与结案的时段 | 相关供应商区域 | 每参考流 | 供应商发票或用量记录及与之匹配的数据集范围 |
| cp_asset | support | laptop_share | 设备和使用记录 | 资产 ID、实际型号、净质量 kg、预计总有效服务小时及撮合使用小时 | 采用实测或该配置对应的制造商规格核实质量。按资产有效使用寿命核对撮合工作负载记录。 | kg | 每台资产及观察到的使用时段 | 观察的在用设备组及已核实的有效服务寿命 | 撮合活动所用设备 | 每参考流 | 资产清册、配置质量及使用记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| shared_amount | 共享资源 | 每项实测交换资源池先扣除直接使用量。将有证据的剩余量乘以撮合工作负载指标在同一资源池和时段的全部用户指标总量中的比例，再加回直接使用量。核对剩余量及未分配量。 | cp_trade; cp_office; cp_platform; cp_cloud | 纳入撮合工作所用各项交换的归属量 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| convert_energy | office_electricity; platform_electricity | 将可归属电量的 kWh 乘以每 kWh 对应的 3.6 MJ。另有依据的设施附属负荷只计一次。 | cp_office; cp_platform | 每参考流的 MJ | ghg-product-standard-2011; gsf-sci-1-1-0 |
| asset_share | laptop_share | 将实际笔记本电脑净质量乘以撮合使用小时在总有效服务小时中的比例。核对各用途分配的制造总份额。 | cp_asset | 每参考流的 kg | gsf-sci-1-1-0 |
| match_normalization | 已完成成交组 | 按管网、交易路径、交付时段长度及订单录入时段定义可比组。跟踪订单至有记录的结案或失败截止日。按每项交换汇总直接数量及可归属的共享量，纳入可归属的失败工作，再除以同组唯一且已完成对账成交的正计数。明确追踪未结订单及相关资源。 | cp_trade; cp_office; cp_platform; cp_cloud; cp_asset | 每参考流的交换原生单位数量 | ghg-product-standard-2011; anexo-trias-live |

### 数据质量要求

| requirement_id | applies_to | requirement | evidence |
| --- | --- | --- | --- |
| dq_trade | matched_trade | 在受控权限下保留授权、费用记录、主体、订单、成交分配、时段计量与结算的审计关联。报告去标识化的日期、计数和覆盖范围，并按适用运行规则解释计量汇总、时区、更正及舍入或交付容差。 | cp_trade |
| dq_resources | support | 将直接及共享资源与实际计量和供应商用量总值核对。分别标明资源覆盖、活动实测、供应商清单及流标识缺口。对工作负载和资产寿命分配的重大差异做敏感性检查。 | cp_office; cp_platform; cp_cloud; cp_asset |
| dq_population | match_normalization | 记录已接受、失败和待定案件、纳入日期、交付时段长度和观察到的工作负载。按工作负载、季节与市场程序筛查代表性。 | cp_trade; cp_office; cp_platform; cp_cloud; cp_asset |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_market | matched_trade | 要求彼此独立且已接入的买卖方、可区分的实体供热和可归属的撮合职责、授权，以及有记录的撮合服务费或佣金范围。排除自营销售、仅提供软件访问、无服务费依据的无偿撮合和不可拆分的打包服务。单凭零价热量报价不能判断成交是否符合条件。 | unsd-cpc3-heat-2025; unsd-cpc3-intro; juva-2019; trias-team |
| v_delivery_count | matched_trade; match_normalization | 核实最终接受的分配与实际时段交付及结算或同等零金额结案相符。采用参与者接口计量与管网运营方分配记录，无需推定特定一批热水从卖方流到买方。未成交、取消、待定或被全额冲销的成交均不计数。按成交键归并拆分和更正，要求完成计数为正。 | anexo-trias-live; trias-mains; ghg-product-standard-2011 |
| v_inventory | support | 核查实际可归属投入采用参考流基准、换算明确、托管及用电和附属负荷所含层次不重计。披露重大数量、标识或归属缺口。确认热量、支付和补贴保留在证据记录中，泵和阀门能耗属于实体供热。 | juva-2019; trias-mains; ghg-product-standard-2011; gsf-sci-1-1-0 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一笔已完成并经过对账的地热热水撮合服务从上游到服务交付的归属清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 可比的实体热力管网市场中，独立举证且可审计交付对账的已接入温室种植户撮合服务 |
| excluded_use | 直接供热、管网运营、上游热量生产数据集、独立软件、节约量估算、每 MWh 交易或生产热量因子 |
| required_metadata | 参考流限定信息、角色与授权及报酬证据、交付与结案规则、观察范围、案件计数、过程和资源边界、供应商标识及分配指标 |
| required_quality_disclosure | 不完整的资源或成交证据、未解决标识、设施与外购服务的重叠、归属不确定性、时空代表性 |
| update_trigger | 交易资格、授权或费用结构、撮合机制、计量至结算的核对、托管、案件构成或资源证据出现实质变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-heat-2025 | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 454 页，子类 85684–85686，重点为 85685。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=454 | 蒸汽、热水或空调供应通过管网输配的中介分类范围 |
| unsd-cpc3-intro | official_guidance | 联合国统计司，CPC 3.0 导言，第 33 和 96 段。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Introduction.pdf | 服务费或佣金，以及与经济所有权和底层供应的区分 |
| juva-2019 | literature | N.V. Juva，Jaarverslag 2019，印刷第 5 及第 7 页，维护和管理合同及 11 月条目。https://jaarverslag.juva.nl/external/asset/download/project/f91ff20a-03eb-0000-6bab-ce0637085b8d/name/Juva%20jaarverslag%202019.pdf#page=7 | 2019 年实际热水供应、零价余量报价及 Anexo 通过 E-Web Geo 撮合。维护和管理合同未披露撮合范围或费用。 |
| anexo-trias-live | literature | Anexo，Anexo live met thermal smart grid bij aardwarmteproject Trias Westland，开篇和 Wat is E-Web Geo?。https://anexo.energy/nieuws/anexo-live-met-thermal-smart-grid-bij-aardwarmteproject-trias-westland/ | 实际参与者撮合、控制系统交付、参与者买卖活动，以及协助热源方结算 |
| trias-team | literature | Trias Westland，Projectteam，Nico Tielens 和 Stijn Wolterink 条目。https://www.triaswestland.nl/project/projectteam | 参与者交易、项目供热协议，以及实体运营和平台角色的区分 |
| trias-mains | literature | Trias Westland，Nieuwbouwwoningen Lierkwartier aangesloten op warmte Trias Westland，2022 年 2 月 23 日，Hoe werkt het?。https://www.triaswestland.nl/nieuws/nieuwbouwwoningen-lierkwartier-aangesloten-op-warmte-trias-westland | 地热热水经地下保温主管输送给种植户，居民供热超出本方法范围 |
| ghg-product-standard-2011 | standard | WRI/WBCSD，Product Life Cycle Accounting and Reporting Standard，第 7–9 章。https://ghgprotocol.org/product-standard | 清单边界、原始证据及资源归属原则 |
| gsf-sci-1-1-0 | standard | Green Software Foundation，Software Carbon Intensity specification v1.1.0。https://sci.greensoftware.foundation/ | 能耗、设备及基础设施归属思路，无外部默认因子 |
