---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-other-products
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 回收废纸批发采购代理服务

## 1. 范围与适用性

适用于第三方供应商销售、买方实际收讫并验收为造纸原料的一批已识别普通回收废纸或废纸板的采购代理服务。专业买方委托法律主体独立的采购代理，授权订单并承担采购的商业责任。代理依买方委托匹配并订立已获批准的订单，协助确认收货，并核对供应商付款及代理单独取得的佣金。核实代理未持有废纸实益所有权、未承担自营库存风险且未转售该材料。披露主体间任何关联关系。

理文造纸于 2018 年 11 月 8 日在香港交易所公告，记载 Lee Kwok Trading 委聘包括 Winfibre (U.S.) Incorporated 在内的采购代理。条款要求供应商订单经买方书面批准，并允许买方查验经代理转付供应商的资金记录。条款分别列示佣金、材料价款及货运相关成本。2021 年 12 月 2 日通函报告了较早协议下实际采购、交付并用作制造原料的回收废纸，并列明历史期间实际向 Winfibre US 支付过代理费，包括 2020 年。独立财务顾问查阅历史采购记录，并将抽样订单同采购记录核对。代理及买方按上市规则属于关连方。此处历史实例限定于 2018 年协议下 Winfibre US 的 2020 年采购渠道。公开记录无法核实某一抽样批次的代理、供应商、货权、收讫、验收及单笔佣金和转付款记录。不得从续签、合计或合同费用上限推断这些事实或实际数量。

CPC 3.0 小类 85519 涵盖其他产品批发撮合。材料为 3924 类回收废纸或废纸板。61095 的解释性说明将同类自营批发的材料范围关联至 392 组。此处 85519 范围限于受买方委托且已验收实体批发供应的采购代理。排除 71522 下单独供应的商品经纪或金融合约交易、独立拍卖以及 85514 或 85515 下的家用或其他消费品批发撮合。评估产出还排除自营转售、无代理的买方直采、废物清运或销毁、实体运输、回收或分拣、制浆或造纸。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-other-products |
| classification_refs | CPC 3.0 85519 其他产品批发撮合，限于供造纸原料使用的回收废纸采购代理 |
| covered_products | 有独立供应商及专业买方、经批准、收讫、验收和结清的一批回收废纸或废纸板的单独收费批发采购代理服务 |
| excluded_products | 自营买卖、直采、单独提供的商品经纪、拍卖、消费品撮合、废物管理、实体运输及制浆或造纸 |
| representative_product | 一批由造纸买方或其指定收货场址接收并验收的普通回收废纸的有酬采购代理，供应商付款及代理单独取得佣金均已核对 |
| production_route | 确认买方委托及获批批次范围 → 订立已批准的供应商订单 → 核查收讫及授权验收 → 核对款项与代理报酬及最终更正 |
| market_state | 批次作为工业用途已收讫及验收，实益和风险归于买卖双方，供应商付款和代理佣金已核对 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 就从第三方供应商采购、为专业买方造纸供应且经授权验收的一批回收废纸或废纸板提供采购代理 |
| How much | 1 项已收讫且结清的回收废纸批次采购代理 |
| How well | 关联经授权原始订单、不同商业当事人、代理无实益货权和库存风险、批次标识、收讫验收、供应商结算及已取得代理佣金 |
| How long or cycle | 从可归属且获买方批准的寻源和订单安排至收讫、验收及财务核对，含声明观察截止日内的适用更正 |
| reference_flow_link | accepted_procurement_lot |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一项已验收且核对结清的回收废纸批发采购代理服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 代理及专业买方与供应商角色和关联方披露; 委托版本及脱敏的原订单和批次标识; 材料分类和预期造纸用途; 实益货权及库存风险凭证; 收讫及授权验收和截止日; 供应商结算及取得的代理佣金与关联更正; 代理和承运商及核验任务责任; 场址与供应商活动覆盖及因果分配 |

原生单位 Item(s) 的换算系数为 1。以买方订单与接收记录确认的原始合格采购批次计一次。该批次多次运输、多个纸包、发票或转账在验收并核对后仍只计一项。公开数据集使用脱敏记录索引。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_accepted_lot | accepted_procurement_lot | 物品数量 | Item(s) | 按 cp_lot_close 核对原获批、已验收且佣金已结清的采购批次，以合格总数 N 作为参考分母。 |
| preserve_numerators | 清单行 | 各交换的流属性 | 各交换的单位 | 保持各核实交换的活动单位，以可归属合计除以 N。回收废纸质量用作批次标识或验收凭证，不用于归一化或分配代理活动。款项、佣金和运费用于核对。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 经授权采购委托、范围明确的回收废纸批次及可归属供应商寻源活动 |
| starting_condition_role | 采购代理前景工作起点，代理的较早共用供应商寻源工作有因果依据可归属于所定采购时才纳入 |
| product_classification_scope | CPC 3.0 85519，限于履行并有酬的已验收回收废纸批次批发采购代理 |
| recursive_input_rule | 对实际代理用电和数字支持，以及适用外购验收支持、出行和支付活动采用独立上游覆盖 |
| upstream_dataset_requirement | 核实各重要交换的实际单位、供应商工作、技术、地区、时间和重复计入边界 |
| disclosure | 声明商业角色与实益和风险、材料及实际接收方、订单与验收范围、单独的运费及实体作业、更正和资源缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| scope_agent_work | 实际采购及结算 | 纳入可归属的获授权寻源及联络、订单安排、交付状态协调、收讫和结算核对。合格批次确有需要且有记录时，纳入代理实际进行的采购相关现场核验。代理自办工作与第三方运输及实物装运分别记录。 | lee-man-2018-agency, lee-man-2021-history, ghg-product-standard |
| split_physical_work | 货运、装运及核验 | 将实际载货运输、仓储、打包及装载、材料分拣或回收以及造纸分别处理。仅凭报价、委托指令或含运费价格不足以证明代理亲自实施实体作业。代理在获授权批次范围内实际开展或采购的出行或独立委购的狭义验收核验，有资源及供应商覆盖凭证时才纳入。按第 7 节核算可归属未成功访问。独立提供的材料检测或范围更广的检验服务应单列。 | lee-man-2018-agency, unsd-cpc-3, ghg-product-standard |
| require_title_and_receipt | 代理和财务角色 | 依据适用协议和真实订单、交付及会计凭证，核实交易期间实益货权及库存风险承担方。将供应商结算与原批次关联，区分经代理转付的买方资金、代理报酬和独立运输。 | lee-man-2018-agency, lee-man-2021-adviser |
| verify_boundary_and_cutoff | 活动及观察限制 | 声明批准和材料收讫日期及核对和更正截止日。筛查办公公用设施、设备及使用寿命、数字服务、耗材、出行及废物的重要用量。归集实际数量，并在新增交换前核查供应商打包范围。 | lee-man-2021-history, ghg-product-standard |

## 6. 过程清单结构

核实各项交换是否实际发生于所研究代理渠道。合同义务说明可能的工作范围。采用实际任务及供应商记录确认已使用资源。逐项识别其他重要交换，保留其凭证或记录缺口。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| arrange_recovered_paper | 匹配供应商及获批采购订单 | required | 已授权采购代理并识别工业用回收废纸批次 | 记录供应商寻源及获批交易 | 每项已验收采购批次的资源 |
| verify_lot_receipt | 核实买方验收批次 | required | 买方和供应商记录识别该批次交付及验收 | 核对收讫凭证及实际必要核验工作 | 每项已验收采购批次的资源 |
| reconcile_procurement | 结清采购与付款记录 | required | 买方验收并有商业结清凭证 | 核对供应商付款及代理佣金并计入参考产出 | 1 项已验收且结清的批次 |

### 过程：匹配供应商及获批采购订单（`arrange_recovered_paper`）

#### 输入

##### 产品流

###### 采购代理办公用电（`brokerage_office_power`）

对供应商寻源、交易协调和结清采用范围明确的办公室及设备表计。制造场址、商家及运输经营活动不纳入此办公用电池。

- 选定流：采购代理办公场址的外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：可归属的采购代理办公用电 kWh 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_power`
- 来源：`ghg-product-standard`

###### 外购代理订单记录存储（`order_record_storage`）

单独购买存储时，采用供应商核实的订单和收讫记录占用量及时长。加入第二项投入前，核对共用档案及打包数字服务。

- 选定流：采购代理订单记录托管存储服务
- 流属性/单位：数据存储容量时间积 / GB-month
- 数量规则：可归属的订单存储占用 GB-month 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_storage`
- 来源：`ghg-product-standard`

### 过程：核实买方验收批次（`verify_lot_receipt`）

#### 输入

##### 产品流

###### 代理采购核验出行（`agent_site_travel`）

纳入针对有记录代理访问的实际外购公路载客出行，分配该批次份额。核实供应商活动单位，排除所有货运里程及授权范围外的供应商访问。

- 选定流：采购代理批次核验的外购小客车载客服务
- 流属性/单位：车辆行驶活动量 / vehicle-km
- 数量规则：可归属的外购核验行程 vehicle-km 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_visit`
- 来源：`lee-man-2018-agency`, `ghg-product-standard`

###### 外购交付验收核验（`purchased_acceptance_check`）

代理按委托采购该项支持时，采用面向特定批次收讫查验、可单独归属的已核实外购工作时长。确认供应商范围，去除重复出行或以独立检验产品交付的工作。

- 选定流：面向特定批次交付凭证的外购核验服务
- 流属性/单位：核验人员时长 / h
- 数量规则：可归属且独立采购的核验小时数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_check`
- 来源：`lee-man-2018-agency`, `ghg-product-standard`

### 过程：结清采购与付款记录（`reconcile_procurement`）

#### 输入

##### 产品流

###### 外购供应商付款处理（`supplier_payment_processing`）

单独覆盖时，采用与供应商结算相关的实际外购转账处理事件。共用批次可结算多个不同材料批次。识别处理事件并将其工作量在实际服务的批次间分配一次。

- 选定流：外购供应商结算转账处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：可归属的已清算供应商转账事件数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_payment`
- 来源：`lee-man-2018-agency`, `ghg-product-standard`

#### 输出

##### 产品流

###### 已验收采购代理批发撮合（`accepted_procurement_lot`）

核实代理委托、买家收讫和验收、已清算供应商付款及单独取得的代理佣金之后，计入一个获批原始批次。

- 选定流：一项已验收且核对结清的回收废纸批发采购代理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_lot_close`
- 来源：`lee-man-2018-agency`, `lee-man-2021-history`, `lee-man-2021-adviser`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| trace_agency_effort | 专用及共用代理工作 | 按委托、批次、供应商和期间划分直接表计或记录活动。共用电量按设备状态和记录运行时长分配，共用记录按实际存储量与占用时间分配，有因果关系时采用观测工作量。将专用、已分摊和剩余数量与供应商或场址总量核对。 | ghg-product-standard |
| split_shared_visits_and_batches | 核验出行和付款 | 按有凭证的行程和访问活动归属实际代理目的的载客区段及份额。其他客户、实物货运及第三方现场作业分别处理。以核实的服务工作量驱动分配共享供应商转账，每个处理事件仅计一次。相关性有证据时纳入可归属失败的范围内寻源或核验工作，其产出为零。 | lee-man-2018-agency, ghg-product-standard |
| reconcile_adjustments | 批次、拒收及替换 | 合格收讫并财务结清后，计入一个原始验收批次。分批装运关联授权批次。排除取消、未验收、未解决短缺或拒收、未核对垫付款或代理费用全额冲回。更正后明确验收变更的范围与最终接收量，且应付佣金及供应商结算已核对时，原批次才予保留。将更正或替换与原批次匹配，必要时对受影响批组修订一次。 | lee-man-2018-agency, lee-man-2021-adviser |
| separate_finance | 材料和货币凭证 | 以佣金、转付商品价款或运费、供应商收款和其他账款结算证明范围与财务结清。实物资源分配须依据观测或计量活动。废纸重量、价格及费用比例不作为代理工作分配驱动。要求 N 大于零，并报告未解决的重要资源池。 | lee-man-2018-agency, lee-man-2021-adviser, ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_lot_close | reconcile_procurement | 已验收采购代理批次 | 委托、获批订单、供应商发票及转付款、收货与佣金记录 | 脱敏买家键、代理键、供应商键和原批次键、日期及批准范围、回收废纸等级和预定用途、货权与风险记录、运输及收讫对应关系、批准、已取得代理费、供应商结算及更正 | 将授权及获批供应商订单与独立的实物收讫及验收匹配，分别追溯已清算供应商款、佣金、独立实体运输费或第三方费用。核实该批次代理没有实益货权或自营库存风险。 | Item(s) | 每个范围明确的批次及后续更正 | 自批准至获授权验收、款项结清和声明的观察截止日 | 实际代理法人、供应及收货各方与场址 | 每参考流 | 脱敏原始记录、匹配商业及验收凭证与可追溯最终更正状态 |
| cp_power | arrange_recovered_paper | 代理办公用电 | 场址表计、设备记录及运行日志 | 场址、地区、电压、计量期间、kWh、设备功率、已记录任务和分配池 | 按 cp_work 归集直接计量或按实物依据分摊的用电，与相应表计或供应商账单核对。 | kWh | 每计量区间 | 寻源、批次核验及可归属结清 | 实际代理办公室及指定服务设备 | 每参考流 | 表计边界、运行活动及已核对场址合计 |
| cp_storage | arrange_recovered_paper | 订单与收讫记录存储 | 供应商容量及时长报告 | 场址或地区、服务、使用范围、脱敏记录组、占用 GB 与时间、GB 约定及供应商区间 | 将供应商实际存储用量同验收批次及可归属共用记录匹配。保留一致计量口径，核实已涵盖数字服务无重叠。 | GB-month | 每相关供应商区间 | 可归属的记录处理、使用及结清前留存 | 实际支持存储供应商及账户 | 每参考流 | 基于实际用量的供应商导出及存储归属核对 |
| cp_visit | verify_lot_receipt | 外购代理载客出行 | 运输供应商与访问记录 | 运输服务、方式、实际区段距离、委托与访问键、期间、合用目的及覆盖 | 将实际小客车行程及车辆里程与采购委托下实施的现场工作匹配。按记录的访问范围和行程凭证分配共同使用的区段。 | vehicle-km | 每实际合格区段 | 特定代理核验及验收期间 | 实际承运商地区及采购场址 | 每参考流 | 带实物距离的行程凭证及目的和重叠核查 |
| cp_check | verify_lot_receipt | 外购批次凭证核验 | 供应商活动报告及授权验收需求 | 脱敏批次及需求键、供应商、日期、外购任务范围、已核实时长、涵盖出行和实际验收关联 | 将实际单独供应的核验时长与授权批次及已核实验收活动匹配。确认该外购交换已覆盖的出行或其他步骤。 | h | 每个供应商活动区间 | 实际归属于批次交付及验收的期间 | 代理实际采购供应商及场址范围 | 每参考流 | 供应商范围和消耗日志、核实批次关联及无重叠 |
| cp_payment | reconcile_procurement | 供应商转账处理 | 实际转账记录及供应商结算台账 | 脱敏转账和批次键、批量清算构成、事件类别、日期、清算状态及覆盖范围 | 将实际外购转账处理事件关联至供应商收款及批次。去重并将共用转账批次的适用活动分配至其有记录覆盖的批次。 | Item(s) | 每实际处理事件 | 批次结清与截止日前可归属更正 | 实际处理商与适用供应商收款人 | 每参考流 | 已处理事件口径、已清算转账及采购范围 |
| cp_work | arrange_recovered_paper | 代理活动与资源归属 | 任务、访问及设备记录 | 委托和日期、脱敏任务或批次键、角色、计划或已完成状态、工作时长或观测运行、场址、共用资源或例外组 | 将实际可归属的代理工作及有记录的失败尝试与承运商、卖家和制造活动分开。将直接、共用及剩余用量与相应资源池核对。 | h | 每项任务或有证据的代表观测 | 寻源至观测结清及可归属更正 | 代理及有证据的外购支持 | 每参考流 | 观测时间及范围、各方角色、对账及披露缺口 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_lots | accepted_procurement_lot | 统计唯一、经授权验收并结清的原始回收废纸批次，并按 reconcile_adjustments 核对装运。要求 N 为正。 | cp_lot_close | 合格数量 N | lee-man-2018-agency, lee-man-2021-adviser |
| calc_power | brokerage_office_power | 汇总直接追溯或按因果关系分配到采购代理范围的评估用电 kWh，除以 N。 | cp_power, cp_work, N | 每项已验收采购批次的 kWh | ghg-product-standard |
| calc_storage | order_record_storage | 按同一 GB-month 口径汇总外购可归属存储占用及持续时间，除以 N。 | cp_storage, cp_work, N | 每项已验收采购批次的 GB-month | ghg-product-standard |
| calc_visits | agent_site_travel | 汇总实际代理访问已分配的外购载客车辆 vehicle-km，除以 N。 | cp_visit, cp_work, N | 每项已验收采购批次的载客车辆 vehicle-km | lee-man-2018-agency, ghg-product-standard |
| calc_check | purchased_acceptance_check | 汇总已核实且无重叠的外购批次验收核验小时，除以 N。 | cp_check, cp_lot_close, N | 每项已验收采购批次的核验小时 | ghg-product-standard |
| calc_transfer | supplier_payment_processing | 汇总去重且可归属的外购供应商转账事件或分摊量，除以 N。 | cp_payment, cp_lot_close, N | 每项已验收采购批次的供应商转账事件数 | lee-man-2018-agency, ghg-product-standard |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_roles | 买方、供应商和代理 | 核实各方作业责任、不同角色并披露关联关系。查验代理报酬、货权与风险、收讫及验收、供应商转付款实际记录。私人当事方及财务详情保留在受保护记录。 | 关联脱敏的委托、订单及结算记录，带货权及收货凭证 |
| quality_physical_split | 现场核验及供应商覆盖 | 对重要活动要求表计或供应商凭证数量及职责边界。匹配活动单位、场所、期间和范围，区分代理现场核验、供应商核验及实体货物运输。 | 活动日志、行程和表计记录、供应商服务范围及重叠核对 |
| quality_closeout | 已验收批组及更正历史 | 按一致观察区间处理付款、验收、例外和更正，并记录剩余影响或缺口。后续更正保留原批次键。 | 匹配的纸面或电子验收记录、结单及注明日期的更正日志 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_procurement | 获授权和已交付的实物采购 | 核实针对专业造纸买方及第三方供应商的特定委托和获批订单、代理有凭证的非自营身份，以及实际交付与验收。排除投机或独立商品经纪及直接或自营买卖。 | unsd-cpc-3, lee-man-2018-agency, lee-man-2021-history |
| validate_closeout | 收讫及财务核对 | 要求原始唯一批次键，并匹配买方验收、供应商收款、取得的代理费和结清凭证。采用应用更正后的实际验收范围，单独装运或替换不增加计数。 | lee-man-2018-agency, lee-man-2021-adviser |
| validate_inventory | 实际代理资源 | 要求 N 大于零，有实测或其他可追溯活动量，各交换采用独立分子单位。核实实物边界与因果分配。重要数量、范围或交换标识未解决时暂停定量使用。 | ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | 经科学审查与前景记录核验后，在材料、订单及收货安排、地区及期间覆盖和各方角色匹配可比的研究中，按每项已验收代理采购批次采用。 |
| excluded_use | 商品或商家足迹、按材料质量评价回收绩效、废物收集清运或销毁、实体运输服务、投机，及金融或工业生产估算 |
| required_metadata | 货权及风险证据、代理与供应商及买方角色、获批批次及收讫记录、结算凭证、观察期间、实际资源范围与分配 |
| required_quality_disclosure | 批次验收与财务完整性、关联各方、外购和实体范围、排除交换、供应商覆盖及未解决证据 |
| update_trigger | 委托或货权风险条款、已验收材料范围、供应商或场址、收货过程、佣金或付款条款变更及重要资源更正 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3 | official_guidance | [联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日，第 451 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451)，3924 类第 201 页、61095 第 309 页、71522 第 389 页、85999 拍卖服务第 461 页 | 批发撮合、回收材料商品范围及相邻活动 |
| lee-man-2018-agency | literature | [理文造纸 2018 年 11 月 8 日香港交易所公告，采购代理协议第 2–4 页及第 11 页释义](https://www1.hkexnews.hk/listedco/listconews/sehk/2018/1108/ltn20181108221.pdf#page=3) | 历史授权采购角色、书面批准、独立佣金、供应商付款记录及可供核实的核验和协调范围 |
| lee-man-2021-history | literature | [理文造纸 2021 年 12 月 2 日香港交易所通函，董事会函，PDF 第 9、12 和 18 页，印刷第 7、10 和 16 页](https://www1.hkexnews.hk/listedco/listconews/sehk/2021/1201/2021120102326.pdf#page=18) | 较早协议沿革、已发生回收废纸采购与制造用途供应、与直采和后续续签的区分 |
| lee-man-2021-adviser | literature | [理文造纸 2021 年 12 月 2 日香港交易所通函，Somerley 函，PDF 第 28–30 页，印刷第 26–28 页](https://www1.hkexnews.hk/listedco/listconews/sehk/2021/1201/2021120102326.pdf#page=28) | 历史代理报酬、关联采购记录和样本订单核对，不能据此认定单批结清或货权 |
| ghg-product-standard | standard | [WRI/WBCSD《产品生命周期核算和报告标准》，2011 年，第 7–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 可归属过程边界、原始活动证据及因果分配 |
