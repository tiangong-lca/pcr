---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-fabricated-metal-products-except-machinery-and-equipment
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 钢制超市购物车行走功能现场维修

## 1. 范围与适用性

本方法适用于按合同有偿维修可识别的客户自有手推超市购物车，保留原车钢制车架结构。门店因无动力车轮或脚轮磨损或失效将该车撤出使用。服务商在同一门店实际维修车轮或脚轮，记录首次有效的行走和安全检查，并将同一辆车交还给门店授权代表。服务依据门店有记录的放行标准，恢复购物车正常购物所需的行走和转向功能。维修临时保管期间，资产所有权始终归客户。用工单和相应计费或结算记录确定有偿服务范围。维修属于综合合同时，保留有据的拆分方法。

联合国统计司的解释性说明将购物车维修明确纳入更广的金属制品维修子类。Carriage Trade 将停用车维修回用与购物车回收及整队综合服务分开。CasterHQ 说明现场车轮和脚轮作业为有偿服务，零件单列且可按脚轮数量计费。Wanzl 分别描述购物车检查、维修、清洗和报废回收。以上资料支持服务类型及其可拆分性。单车的适用性和结果须用实际场址的原始记录确认。参见 `unsd-cpc-shopping-cart-repair-2025`, `carriage-trade-shopping-cart-service`, `casterhq-onsite-wheel-caster-repair`, `wanzl-retail-service-turnkey`。

排除新车制造或销售、翻新车库存转售、购买零件后自行维修、出租、独立收集或找回、车队清洗和消毒、门店保洁、无实际维修的检查、车架重建及电子围栏系统作业。排除动力购物车、电动助行设备、以塑料为主体的车及非零售用车。暂扣、仍无法使用、已报废或以其他车辆替换的购物车均不计为服务产出。前三种结果中实际发生且可归属的尝试维修负荷，仍计入匹配批次。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | `pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-fabricated-metal-products-except-machinery-and-equipment` |
| classification_refs | 参见清单中唯一的较窄分类引用及第 11 节所列解释性说明。 |
| covered_products | 对客户自有无动力钢制超市购物车在现场有偿恢复行走功能，并交还同一辆车。 |
| excluded_products | 新造车、替换车、出租车、服务商自有待售车、单独供件、独立找回、清洗或检查、结构重建、电子围栏系统作业及电动助行设备。 |
| representative_product | 因行走部件磨损或失效撤出使用，后经实际维修并由授权保管人验收接回的一辆手推钢制超市购物车。 |
| production_route | 维修工单及同场址保管交接、故障确认、车轮或脚轮作业、首次有效行走和安全检查及必要返工，随后在该场址授权交接。 |
| market_state | 对原资产完成的有偿服务。实物交还的购物车始终为客户自有资产。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 现场实际维修车轮或脚轮，恢复停用钢制手推超市购物车的正常行走及转向，向客户授权代表交还原车。 |
| How much | 为一辆可唯一识别且已验收的购物车完成一项服务。 |
| How well | 原车在声明的配置下通过客户有记录的有效行走和安全标准，随后记录验收与交接。 |
| How long or cycle | 自为获授权维修交出停用车及首段可归属调度起，至首次有效检查后获授权交还为止。对声明批次的维修尝试、物料平衡及残余物记录结账，期间不隐含后续使用时长。 |
| reference_flow_link | `repair_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 钢制超市购物车行走功能现场维修服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 合同和计费证据；客户所有权；门店和声明期间；车号、钢制配置及无动力状态；维修前车轮或脚轮故障及停用记录；实际维修及零件配置；行走与安全检查结果；同一车辆首次获授权交还；匹配批次和正的验收数；调度、零件及残余物范围；分配及数据覆盖。 |

`item` 表示为一辆验收车完成的一次服务。原生数量单位为 Item(s)，换算系数为 1。出具原生数据集前须核实专用且兼容的服务流。购物车实物交接、零件件数和记录重量与服务验收件数分别管理。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `one_accepted_cart` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 按报告批次中各唯一资产编号，首次通过检查并获授权交还时计一次。仅计在同一客户自有车上获委托并实际完成的维修。清单量及单位与零件数、账单数、尝试数和送修车数分开。 |
| `matched_basis` | 所有清单行 | 物品数量 | item | 将各可归属交换总量除以同批次严格大于零的验收车数。分子保留实测单位，分别记录零件、净重、调度活动和保管交接数量。 |
| `actual_mass_and_energy` | 实测质量、电量和调度 | 实际观测属性 | kg、kWh、L、km | 用净重，扣除容器皮重并记录称量不确定性。若以数量乘实测单件质量计算，须匹配同规格和批次，或记录有代表性的抽样。保留实际计量单位。需换算时，1 kWh 等于 3.6 MJ。仅在需要时用可追溯且与计量条件匹配的燃料密度将体积换算为质量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 可识别且有故障的客户自有无动力钢制超市购物车，已撤出使用并列入声明门店的有偿维修工单。计入首段可归属调度。 |
| starting_condition_role | 既有资产进入临时维修保管和服务前景，所有权仍归客户。 |
| product_classification_scope | 现有钢制购物车行走功能的现场维修。原车交还或零部件收费均不会产生新购物车产品。 |
| recursive_input_rule | 以同一资产编号记录原车入场与交出两次保管交接。内部流转及复检留在过程内部。不得将保管交接连接到此服务的前序副本或重复计入原车制造。 |
| upstream_dataset_requirement | 连接实际消耗的零件、维修耗材、可归属能源及车辆活动和实际归属于维修的残余物运输与处理。在更广的购物车研究中，在独立产品系统内连接一次原车制造，再计入一次本维修。 |
| disclosure | 声明服务场址、合同及批次截止、库存和保管、车辆与计量覆盖、维修与捆绑任务、背景链接及排除项、处置责任与结账。 |

### 边界规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `scope_eligible_order` | 工单和保管 | 核实所有权人及授权保管人、有偿维修、无动力的钢制结构、因无动力车轮或脚轮故障停用，以及在指定门店的实际维修。按作业与活动记录拆分独立任务。 | `unsd-cpc-shopping-cart-repair-2025`, `carriage-trade-shopping-cart-service`, `casterhq-onsite-wheel-caster-repair`, `wanzl-retail-service-turnkey` |
| `scope_rolling_gate` | 现场作业及交接 | 纳入可归属准备、故障检查、现场搬移、车轮或脚轮作业、必要的作业区准备或清理、检查、返工和搬运。面向使用的服务在首次有记录的有效检查后，于同一场址将原车获授权交还时结束。保存实际检查与授权记录及其时间戳和编号。零件发票本身不能证明放行。 | `carriage-trade-shopping-cart-service`, `casterhq-onsite-wheel-caster-repair`, `wanzl-retail-service-turnkey` |
| `scope_dispatch_utility` | 服务调度及实际资源 | 纳入可归属车辆移动、返程及空载路段、有记录的怠速、维修工具用电及实际可归属的支持用能。到访同时提供清洗、找回或其他独立服务时，按第 7 节拆分里程与公用工程负荷。报告不同门店计量覆盖的重要差异，将缺失资源作为证据缺口。 | `carriage-trade-shopping-cart-service`, `casterhq-onsite-wheel-caster-repair`, `wanzl-retail-service-turnkey`, `ghg-protocol-product-standard-2011` |
| `scope_failure_fates` | 未成功维修、库存和废物 | 纳入车仍失败或被扣留时实际发生的可归属作业。跟踪拆卸零件和服务商负责的废物至有据的转移及处理。单列退回所有权人的实物。仅在声明范围内且只计一次时，报告已核实的所有权人下游处理。车辆实物交还后的相关返程和废物处理仍计入，但不增加服务件数。 | `carriage-trade-shopping-cart-service`, `wanzl-retail-service-turnkey`, `ghg-protocol-product-standard-2011` |
| `scope_existing_asset` | 存量资产和下游连接 | 将既有购物车作为声明的起点。原车制造、验收后正常购物使用、递延的无关维修及验收车最终寿命终点在服务前景外。本次维修尝试中有据的废物仍可归属。不计避免制造或新增可用时长的抵减。 | `unsd-cpc-shopping-cart-repair-2025`, `ghg-protocol-product-standard-2011` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `dispatch` | 服务车辆调度 | conditional | 实际服务商到访或重复到访所致的行驶、空载或返程段、怠速或充电。无出车情形用现场证据确认。 | 调派并送回维修人员、工具及随车存货。对共用路段按实际活动只分配一次。 | 每参考流可归属的车辆资源量 |
| `repair` | 现场维修、检查与交接 | required | 有同一批次的实际维修、适用性、检查、交还和结账记录。 | 恢复行走功能并记录交接。纳入检查、维修尝试、保留库存及实际处置路线。 | `repair_service` |

零件和残余物卡片仅适用于已观测到的指定实物交换。根据声明目标，将其他实际供应品、包装、设备用能、废物路线和排放按显著性作为分开且已识别的交换量记录。明确区分实际不存在与未实测。原生流标识尚未核实时，仍须对实物和公共工程台账逐一对账。

### 过程：服务车辆调度（`dispatch`）

#### 输入

##### 产品流

###### 柴油（`dispatch_diesel`）

实际使用柴油出勤时，识别购入时的品级或调和比例、供应地区及排放源时段。与汽油分开。

- 选定流：柴油
- 流属性/单位：体积 / L
- 数量规则：计入已核对的可归属实际燃烧升数及另有凭证的可归属未燃损失。供应的调和燃料或其有据的组分供应仅计一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-mobile-combustion-2023`; `ghg-protocol-product-standard-2011`

###### 车用汽油（`dispatch_petrol`）

实际使用汽油出勤时，识别购入时的品级或调和比例、供应地区及排放源时段。与柴油分开。

- 选定流：车用汽油
- 流属性/单位：体积 / L
- 数量规则：计入已核对的可归属实际燃烧升数及另有凭证的可归属未燃损失。供应的调和燃料或其有据的组分供应仅计一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-mobile-combustion-2023`; `ghg-protocol-product-standard-2011`

###### 服务车辆充电用低压电网电力（`dispatch_charging`）

该充电交换记录服务车辆从电网取得的电量。

- 选定流：服务车辆充电用低压电网电力
- 流属性/单位：能量 / kWh
- 数量规则：使用纯电服务车辆时，记录分配到该任务的供电侧充电电量，充电损失只计一次。核实供电电压和电网区域。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-protocol-product-standard-2011`

#### 输出

##### 基本流

###### 排入空气的化石二氧化碳（`dispatch_fossil_co2`）

采用实际燃料的化石源碳份额或区分碳来源的相容实测量。保留有据的 CO2 总量，披露未核实的来源差额。

- 选定流：排入空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：分开建模时，有据的可归属尾气质量除以 N。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-mobile-combustion-2023`

###### 车辆尾气排入空气的甲烷（`dispatch_methane`）

采用相容的 CH4 尾气实测或计算质量。蒸发释放在可识别且有据时另计。

- 选定流：车辆尾气排入空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：分开建模时，有据的可归属尾气质量除以 N。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-mobile-combustion-2023`

###### 车辆尾气排入空气的一氧化二氮（`dispatch_nitrous_oxide`）

采用相容的 N2O 尾气实测或计算质量。与 NOx 分开记录。

- 选定流：车辆尾气排入空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：分开建模时，有据的可归属尾气质量除以 N。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-mobile-combustion-2023`

###### 道路车辆尾气排入空气的生物源二氧化碳（`dispatch_biogenic_co2`）

采用实际燃烧调和燃料中有据的生物源碳含量，例如汽油中的生物乙醇或柴油中的生物柴油，或采用区分来源的相容实测数据。另计化石源份额。

- 选定流：道路车辆尾气排入空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-2023`

###### 道路车辆尾气排入空气的一氧化碳（`dispatch_carbon_monoxide`）

采用与可归属车辆及运行阶段匹配的 CO 实测或计算质量。

- 选定流：道路车辆尾气排入空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-moves6-road`

###### 道路车辆尾气排入空气的氮氧化物（`dispatch_nox`）

将有据质量口径（例如以 NO2 当量计的质量）与实际因子、结果及选定流匹配。总量与已有相同覆盖范围的明确组分仅计一次。

- 选定流：道路车辆尾气排入空气的氮氧化物
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-moves6-road`

###### 道路车辆一次尾气细颗粒物（≤ 2.5 µm）排入空气（`dispatch_exhaust_pm25`）

采用相容的一次尾气 PM2.5 质量及粒径切割口径。另行区分制动器和轮胎磨损及再悬浮粉尘。避免叠加重叠的颗粒物粒级或总量。

- 选定流：道路车辆一次尾气细颗粒物（≤ 2.5 µm）排入空气
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-moves6-road`

###### 道路车辆尾气排入空气的二氧化硫（`dispatch_sulfur_dioxide`）

采用 SO2 实测质量或与实际排放源相容的估算。采用燃料硫平衡时核实已燃燃料硫含量、气态排放份额和 S 至 SO2 的换算基准。排除已计为颗粒态硫酸盐的硫。

- 选定流：道路车辆尾气排入空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-road-fuel-sulfur`

### 过程：现场维修、检查与交接（`repair`）

#### 输入

##### 产品流

###### 待修的客户自有钢制超市购物车（`cart_for_repair`）

送修购物车进入临时维修保管，所有权不变。

- 选定流：待修的客户自有钢制超市购物车
- 流属性/单位：物品数量 / item
- 数量规则：按稳定资产编号记录进入服务商临时维修保管的购物车，后续失败或未结案的车也各记录一次。这是同一场址内的所有权人资产交接。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`carriage-trade-shopping-cart-service`

###### 购物车用无动力替换车轮（`replacement_wheel`）

车轮可独立于其承载总成万向脚轮供货。

- 选定流：购物车用无动力替换车轮
- 流属性/单位：质量 / kg
- 数量规则：单独记录实际消耗的车轮，与完整脚轮总成区分。记录采购品号、状态、材料依据及净用量。总成自带车轮只纳入总成。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`casterhq-onsite-wheel-caster-repair`

###### 购物车用完整无动力万向脚轮（`replacement_caster`）

完整万向脚轮是可单独采购的行走部件总成。

- 选定流：购物车用完整无动力万向脚轮
- 流属性/单位：质量 / kg
- 数量规则：记录完整无动力万向脚轮的实际净消耗量，包含总成自带的车轮。用匹配的零件记录核实来源和结构，并纳入失败尝试的用料。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`casterhq-onsite-wheel-caster-repair`

###### 钢制购物车轮轴（`replacement_axle`）

单独使用轮轴可维修车轮而无需更换整个总成。

- 选定流：钢制购物车轮轴
- 流属性/单位：质量 / kg
- 数量规则：只记录单独领用并实际消耗的轮轴，已知时记录合金或牌号。车轮或脚轮总成自带的轮轴保留在总成内。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`casterhq-onsite-wheel-caster-repair`

###### 钢制车轮滚珠轴承（`replacement_bearing`）

钢制轴承可按车轮维修工单单独领用。

- 选定流：钢制车轮滚珠轴承
- 流属性/单位：质量 / kg
- 数量规则：仅记录单独供应且实际使用的滚珠轴承。随完整车轮或脚轮供应的轴承纳入该部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`casterhq-onsite-wheel-caster-repair`

###### 维修工具用低压电网电力（`repair_electricity`）

电动工具及其充电可使用门店电源。

- 选定流：维修工具用低压电网电力
- 流属性/单位：能量 / kWh
- 数量规则：使用电力时，计入可归属的便携工具用电、充电和维修作业区用电。总表和分表负荷只计一次。仅使用手动工具且场址无耗电时，保留证据。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-protocol-product-standard-2011`

#### 输出

##### 产品流

###### 钢制超市购物车行走功能现场维修服务（`repair_service`）

参考产出计量已完成的功能恢复。验收事件为该车经有记录的有效行走与安全检查后首次获授权交还。

- 选定流：钢制超市购物车行走功能现场维修服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`carriage-trade-shopping-cart-service`

###### 验收交还的客户自有钢制超市购物车（`cart_released`）

通过验收的车在同一场址移出服务商的临时维修保管。

- 选定流：验收交还的客户自有钢制超市购物车
- 流属性/单位：物品数量 / item
- 数量规则：按匹配的资产编号和交接记录，记录向门店授权代表交还的实物车。该交接没有销售或新制造，不增加服务产出。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`carriage-trade-shopping-cart-service`

###### 未验收而交还保管的客户自有钢制超市购物车（`cart_returned_failed`）

失败车可交回管理，但不得放行用于购物。

- 选定流：未验收而交还保管的客户自有钢制超市购物车
- 流属性/单位：物品数量 / item
- 数量规则：未验收的车交还所有权人处理时，记录实物状态、编号和禁用状态。服务商作为废物交出的车归入废物台账。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`carriage-trade-shopping-cart-service`

##### 废物流

###### 报废的购物车无动力车轮（`removed_wheel`）

拆卸车轮可按完整部件交给已识别的废物接收方。

- 选定流：报废的购物车无动力车轮
- 流属性/单位：质量 / kg
- 数量规则：记录有据交给处理方或废物保管方的整只拆卸车轮。排除仍随完整拆卸脚轮流转的车轮，并区分有证据的非废物返还。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`wanzl-retail-service-turnkey`

###### 报废的购物车无动力万向脚轮（`removed_caster`）

拆卸脚轮可作为单一废物总成离开维修范围。

- 选定流：报废的购物车无动力万向脚轮
- 流属性/单位：质量 / kg
- 数量规则：拆卸的完整无动力万向脚轮按实际作为废物交出的量记录。物理拆分后仅按分别计量且去向明确的组分记录，不再同时计整个总成。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`wanzl-retail-service-turnkey`

###### 从购物车行走部件分出的钢铁废料（`ferrous_part_scrap`）

铁质废料形成独立实物流时按分类废物单列。

- 选定流：从购物车行走部件分出的钢铁废料
- 流属性/单位：质量 / kg
- 数量规则：记录分拣后实际称重并交给有据接收方的铁质轮轴或轴承废料。仍包含在已交出的脚轮、车轮或整车内的金属不重复计量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`wanzl-retail-service-turnkey`

###### 报废的钢制超市购物车（`terminal_cart_waste`）

最终维修失败的车可依据有据的所有权人批准作为废物交出。

- 选定流：报废的钢制超市购物车
- 流属性/单位：质量 / kg
- 数量规则：只有所有权人授权处置且维修任务实际承担该废物交接时，才记录整台失败车。保留编号和经核实的去向，排除验收计数，整车净重不包含另行拆卸和记录的零件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`wanzl-retail-service-turnkey`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_first` | 购物车、零件和维修用电 | 能从原始记录直接区分时，按车、活动、场址及计量时段细分。确需分摊工具或支持用电时，对各受益活动使用实测功率和运行时间或其他有证据的物理驱动因素，并对账共用总表。维修与其他服务捆绑时，维修作业区清理须有独立的归属依据。 | `carriage-trade-shopping-cart-service`, `ghg-protocol-product-standard-2011` |
| `allocate_visit_legs` | 共用路线、重复到访及怠速 | 专用路段和怠速直接归属。多站点、起点和返程各段均与路线总量对账。共用路段和驻留按有据的致因作业分摊，例如技术人员用于各类作业的分钟数能反映出车服务原因时可采用。分母包括所有有据的受益方，包括其他停靠点和同次提供的非维修服务。有分段实测油耗或电量时优先使用。仅有计量时段总量时，在驾驶负荷和能耗与路线匹配的条件下可用实测距离或工况分配。记录假设、替代方式和不确定性，依据不足时标为未完成。车数、脚轮数、发票金额或缺失行程记录均不足以确定分摊份额。 | `casterhq-onsite-wheel-caster-repair`, `wanzl-retail-service-turnkey`, `ghg-protocol-product-standard-2011` |
| `allocate_attempts` | 失败、返工和未结案 | 将消耗和实际出车归到匹配的维修批次，包含失败与重复操作。首次合格交接前的复检和再次到访属于原维修尝试。以资产编号和工单确定跨期范围并核对期初和期末。匹配批次结账时仅归集一次，无法结账时披露未完成事项。无验收车的批次不能计算单位过程强度。 | `carriage-trade-shopping-cart-service`, `ghg-protocol-product-standard-2011` |
| `allocate_returns` | 保管交接、废料和可用退回件 | 原车及确由所有权人保留的零件按保管交接处理，不给共产品抵减。废物按有据的运输及处理路线只计一次。独立出售或转用于其他用途的可用零件，须核实产品地位、明确接收活动并记录分配处理。区分分类可回收废料与可再用零件，本前景不计替代抵减。 | `unsd-cpc-shopping-cart-repair-2025`, `wanzl-retail-service-turnkey`, `ghg-protocol-product-standard-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

原始台账通过场址、工单、资产编号、活动和日期关联。本节协议可独立提供证据，适用的原生交换标识须另行核实。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_gate` | `repair` | 适用性、保管及服务验收 | 工单、检查及授权交接台账 | 计费项、所有权声明、场址、车号和结构、停用状态、故障、实际维修和尝试编号、适用的检查标准、实测或观测结果、交接时间戳及授权人、结论 | 将接收凭证、资产标签和约定任务与实际维修匹配。获取有效行走和安全检查的有日期记录，并确认首次授权交接的是原车。记录未结案、失败、重复和处置状态。 | item；有日期事件 | 每辆车及各次尝试、检查和交接 | 期初、报告期间事件及匹配批次有据的结账记录 | 声明门店、已披露的维修范围和实物保管交接点 | 以车号对符合条件的交接去重，独立跟踪所有尝试过的车号，并核对期末状态。 | 合同及收费记录、原始标签、签署或受访问控制的验收证据、例外台账 |
| `cp_parts` | `repair` | 零件耗用、来源及流转 | 交付、供方技术记录、库存、领用与安装台账 | 供方、零件品号及批次、类型和新旧状态、客户或服务商仓存、供货材料构成、净重和件数、领退、装用及报废和留存状态、车号及去向 | 读取进货票据、批次及零件记录和库存流水，按每次尝试核实安装或其他去向。称净重或使用匹配的实测单件质量。记录再用件的来源及此前状态，并核实实际来源。 | 按零件区分的 item、净 kg | 每批到货及每次领退、耗用或处置 | 匹配批次期初、期末及结账前的实际流转 | 门店或随车维修库存，以及已识别的供应商或所有权人交接点 | 按规格和状态分列，核对领用与退库。纳入失败尝试的耗用，完整总成与其内部零件不得重复。 | 供方记录、秤和皮重、抽样覆盖、库存对账和标明车号的工单 |
| `cp_dispatch` | `dispatch` | 车辆活动、燃料和充电 | 行程、工时、里程、车载数据、燃料及充电台账 | 车辆编号和能源种类、基地和停靠点、时间戳、路线及路段号、km、行驶和怠速工时、实测油耗或电量、充电地区及损耗基准、共用活动及工况、空载和返程、单位和所用因子来源 | 记录定位或里程读数、实际停靠与活动、计量和校准或油料对账记录。将充电表及电源与车辆运行匹配。仅记录加油或充电时校正期初期末存量。采用有据模型时记录区域、燃料、工况和边界兼容性，使上游供应和尾气运行无重叠。 核对对应燃料的期初库存、交付、调拨和期末余额，分别核实实际燃烧量及有据的可归属未燃损失与去向。排除未用退回量和结转量。披露未解释差额。 实测值或因子应与实际车辆类别及车型年份、动力系统和配备的排放控制、燃料品级及掺混、活动阶段和当地条件匹配。仅按适用因子要求使用时长、里程、启动次数、已燃燃料量或其他单位。需要时依据核实的燃料属性换算体积或能量基准。 | km；min；按燃料区分的 L；充电点 kWh；按排放物区分的 kg | 每路段、停靠、怠速时段及加油或充电事件 | 与报告批次匹配的实际去程、共用、重复及返程路段 | 服务商基地、所有关联停靠点及车辆或充电设施覆盖范围 | 先细分并归属专用路段，再按全体受益作业分配共享量，同时与路线台账对账。按物质记录有据的排放。 | 调度记录、收据、车载数据、充电台账、校准、覆盖匹配和分配及排放模型证据 |
| `cp_site_energy` | `repair` | 便携工具用能和支持公用工程 | 仪表与设备工况记录 | 工程类别、场址和仪表、记录单位、时间、期初和期末表数、覆盖区、设备、负荷和工作时长、总表读数、可归属的作业区清理和分摊量 | 适用时计量实际工具用电和充电。记录匹配起止读数、共用设备工况及附加负荷处理。保留全手工作业的证据并披露重要未测负荷。 | 电力 kWh；其他已观测资源的原生单位 | 每次到访或每计量时段，包括返工 | 批次内匹配的运行及待机时段 | 门店维修作业区、便携设备和可识别的支持边界 | 分表与总表对账。仅对确为共用的负荷按有据原因分摊，并计一次。 | 带时间戳的读数和校准、设备工况台账、仪表覆盖图及缺席与未测说明 |
| `cp_residuals` | `repair` | 拆卸物、保管及去向 | 拆卸零件、维修失败车、库存及废物交接台账 | 车号或批次、拆卸物编号、数量、净重、成分、状态、暂存、获准去向、所有权人决定、交出日期、承运商、接收方、单据及处理证据 | 跟踪拆卸物或失败车的实际去向，区分留存或再用、返还所有权人、退供方及已观测处理。按物料、实物和实际去向称净重。核实转移及接收证据，对未经确认的下游去向标记缺口。 | item；按实物和去向记录净 kg | 每次拆卸、库存移动、实物交出或废物提运 | 匹配期间直至有据的结账，包括越过截止点的存量 | 维修区、暂存区、交还所有权人的地点及可归属的转运链 | 对账互斥的实际去向及期末存量，按实物和去向汇总。关联整车和散件且无重叠，可归属的废物运输和处理只计一次。 | 校准称重、所有权人处置授权、接收凭证、库存台账及标识匹配 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_accepted_carts` | 维修服务及清单分母 | 按唯一车号统计符合范围且实际维修、首次通过行走及安全检查后获准交还原车的车辆数。排除未解决和最终失败的结果。分母为零时不计算强度。 | `cp_order_gate` 中匹配的工单、车号、作业和检查事件、交接以及结案状态 | N，服务验收件数 | `unsd-cpc-shopping-cart-repair-2025`, `carriage-trade-shopping-cart-service`, `casterhq-onsite-wheel-caster-repair`, `wanzl-retail-service-turnkey` |
| `normalize_actual_exchanges` | 所有清单行 | 将每项交换经对账的直接量和可分摊共用量之和除以 N。分子保留原生单位。纳入批次匹配的失败和重复作业，实物保管量与参考服务分别核算。 | N、期初及期末存量、直接量及有据的共用份额 | 按原子交换列示的每参考流数量 | `ghg-protocol-product-standard-2011` |
| `dispatch_share` | 车辆及人员调度 | 逐段累加专用资源量以及各共享路段的实测资源乘本批次有记录的致因指标值、除以该段全体受益作业指标总值。燃料直接入清单时仅对有据的排放采用相容的运行因子，排除车辆运行数据集已覆盖的尾气或能源。 | `cp_dispatch` 中路线总量、专用和共用路段、实际油耗或充电、分摊指标、因子及生命周期覆盖依据 | 可归属燃料、充电或运输活动及无重复的排放量 | `casterhq-onsite-wheel-caster-repair`, `ghg-protocol-product-standard-2011` |
| `dispatch_tailpipe` | dispatch_fossil_co2, dispatch_methane, dispatch_nitrous_oxide, dispatch_biogenic_co2, dispatch_carbon_monoxide, dispatch_nox, dispatch_exhaust_pm25, dispatch_sulfur_dioxide | 按实际燃烧路段采用相容实测排放质量，或分别汇总各互不重叠且有据的活动量乘以物质专属因子所得结果。燃料基准因子仅使用实际已燃燃料量。区分启动、行驶及适用怠速的覆盖范围，避免重叠。按物质和接收环境介质记录。纯电动路段无燃料尾气，混合动力按实际动力模式记录。同一已覆盖路段使用一次含燃料和使用的完整车辆运营数据集，或结合仅供应数据与可归属的前景使用。将未能确认的重要物料量及排放作为缺口，零量须有据。 | cp_dispatch、实际可归属燃料及覆盖活动、有据因子或实测质量、实际排放及供应方覆盖范围 | 以 N 归一化前按物质及接收环境介质分列的可归属质量，单位 kg | `epa-mobile-combustion-2023`, `epa-moves6-road`, `epa-road-fuel-sulfur` |
| `reconcile_assets_and_parts` | 资产编号、零件库存、残余物及保管 | 将期初加接收与期末暂扣、验收返还、失败返还和授权处置之和核对。零件按品号、部件与装用、报废、非废物退回及期末库存核对。对相同配置和计量基准下的净重进行核对，包含加装及拆下零件，列明计量不确定性和未解释差值。 | `cp_order_gate`、`cp_parts` 和 `cp_residuals` 中接收和返还记录、零件数和重量、期初及期末库存以及各项已批准的去向 | 按编号、部件、状态及去向列示保管和零件平衡及差异 | `carriage-trade-shopping-cart-service`, `wanzl-retail-service-turnkey`, `ghg-protocol-product-standard-2011` |
| `reconcile_energy` | 场址公用工程和充电 | 以匹配读数计算时段消耗并保留原单位。只把总表覆盖范围外独立计量的负荷另行加计，共用资源各方分摊总量须与共用负荷对账。仅按需采用有据换算。 | `cp_site_energy` 和 `cp_dispatch` 中时间对齐的读数、覆盖范围、负荷及工况指标、调度及充电记录 | 按声明单位列示的无重复可归属公用工程量及未解决余项 | `ghg-protocol-product-standard-2011` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_traceable_gate` | 批次及完成服务 | 自接收到检查与授权交还使用同一资产编号。保留事件顺序、时间戳及实际结果。关联重复到访和失败维修。披露未匹配编号、未完状态及截止点。 | 合同、场址工单、资产台账、有日期的检查与验收台账、库存与处置记录 |
| `quality_measurements_and_fates` | 零件、车辆、计量及实物去向 | 优先采用实际场址、路线及期间的原始证据。记录计量精度和校准、空缺时段、来源、观测去向、库存调整和物理分配依据，在影响重大的情况下报告敏感性。调查超出声明不确定性或容差的差异。未解释的不平衡既非实测排放，也不能证明零损失。 | 称重及计量记录、库存审计、调度及充电台账、供方证据、交接票据及分配计算 |
| `quality_limits` | 数量及代表性 | 按场址和实际工况报告缺失数据和背景不兼容问题。公开服务说明未建立可迁用的零件、能耗、行程、失败、废物或使用寿命定量区间。采用现场观测数据及与清单边界匹配且有证据的背景因子。 | 证据范围比对、场址记录、完整性声明和替代数据敏感性 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_scope_and_gate` | 完成服务的适用性 | 须为可识别的客户自有无动力钢制超市购物车，已因无动力车轮或脚轮故障撤出使用且实际发生有偿维修。须在相同门店实际恢复，同一辆车通过有效行走与安全检查并获准交还。吨数、零件数、价格、批次平均、重复申报、替换车和无实际维修的检查均不足以证明服务完成。 | `unsd-cpc-shopping-cart-repair-2025`, `carriage-trade-shopping-cart-service`, `casterhq-onsite-wheel-caster-repair`, `wanzl-retail-service-turnkey` |
| `validate_cohort` | 分母和强度 | N 须大于零。按工单与交接台账核对验收编号，排除失败、扣留和报废的车，对账尝试、返工和跨期负荷。校验门店、合同、车号、事件和期间的连接关系。验收记录缺失时该次服务仍未解决。 | `carriage-trade-shopping-cart-service`, `ghg-protocol-product-standard-2011` |
| `validate_inventory_balance` | 资源、去向和资产连接 | 连接前核实各原子交换的标识和单位，另行确认兼容的原生服务流。核清部件、交接去向、净重、仪表和车辆路段，满足声明容差，避免重复计返程、总成内零件、公用工程或处理。不得把数据缺口默认置零或预设废料抵减。 | `casterhq-onsite-wheel-caster-repair`, `wanzl-retail-service-turnkey`, `ghg-protocol-product-standard-2011` |
| `validate_dispatch_combustion` | 可归属出勤燃烧和能源边界 | 将覆盖的排放源及时段与实际行程、适用车辆类别和因子条件核对。核实燃料供应、实际燃烧与有据损失、碳来源、相容质量口径及供应方覆盖重叠情况。披露可能发生但缺量的排放。 | `epa-mobile-combustion-2023`, `epa-moves6-road`, `epa-road-fuel-sulfur` |
| `validate_valid_use` | 数据覆盖和声明 | 核实假设和背景相容性，报告分配、证据完整性和跳过的检查。使用数据集前评审重要未解决数量、去向或原生标识。交接时的检查只建立有据的服务放行事件。产品安全认证、延寿、避免制造新车和环境比较声明须有独立依据及适当的补充研究。 | `carriage-trade-shopping-cart-service`, `wanzl-retail-service-turnkey`, `ghg-protocol-product-standard-2011` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 适用现场维修服务的前景单元过程。经评审且满足所需代表性的服务数据集可在相容研究中作为 `secondary_dataset` 或 `background_dataset`。 |
| downstream_use | 在匹配的购物车使用维修模型使用一次服务。保持该模型中的资产持续归属和唯一的上游制造连接，遵循声明的废物责任与范围。 |
| allowed_use | 按有据的配置、维修范围、调度及验收要求，为合格门店原车有偿恢复建立环境清单。 |
| excluded_use | 新购物车产品或出租、无可比证据的其他维修或场址、验收车寿命终点、技术或安全合规证明、延寿或避免影响声明。 |
| required_metadata | 场址及日期、合同及计费证据、资产类型和匹配键、服务范围和检查、验收角色和时间、数量和尝试结果、零件实际来源及去向、调度和公用工程覆盖、分配及背景连接。 |
| required_quality_disclosure | 实测覆盖和不确定性、未确认的原生标识和未平差额、分摊和估计份额、缺失能源或去向、交接后建模边界及其代表性影响。 |
| update_trigger | 购物车配置、订单服务范围、验收证据、服务区域、零件或门店记录、调度技术或路线、资源分配或残余物处理发生实质变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-shopping-cart-repair-2025 | official_guidance | [联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日，PDF 第 466 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=466) | 一般金属制品维修子类明确纳入购物车维修。 |
| carriage-trade-shopping-cart-service | literature | [Carriage Trade 购物车服务](https://www.carriage-trade.com/cart-service.html) | 服务商直接说明停用车维修、安全检查及恢复使用，并与整队服务和找回区分。 |
| casterhq-onsite-wheel-caster-repair | literature | [CasterHQ 购物车车轮和脚轮维修](https://casterhq.com/pages/shopping-cart-wheel-caster-repair) | 服务商直接说明分别计价的行走部件现场作业与零件清单，并与单独卖件区分。报价仅用于说明范围，不作为产出计量依据。 |
| wanzl-retail-service-turnkey | literature | [Wanzl 服务与交钥匙解决方案，印刷第 4–5 页](https://www.wanzl.com/Downloads/Prospekte/Sonstiges/1828_WanzlRetail_Service%26Turnkey_Solutions_US.pdf) | 制造商区分购物车检查、车轮脚轮更换、清洗和报废回收。不能证明特定购物车已放行。 |
| ghg-protocol-product-standard-2011 | standard | [世界资源研究所及世界可持续发展工商理事会《产品生命周期核算与报告标准》，2011 年，第 6–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 为范围、边界、采集、质量及物理分配选择提供一般方法。具体购物车的适用性、核算及计量规则须以场址证据为基础。 |
| epa-mobile-combustion-2023 | method_factor | [美国 EPA，移动燃烧源直接排放，2023 年 12 月，第 1–4 节](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | 燃料核对，区分化石源与生物源 CO2，并按实际车辆分别估算 CH4 和 N2O。 |
| epa-moves6-road | method_factor | [美国 EPA，MOVES6 概述，第 1.1 节及第 3.1–3.4 节](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | 将道路排放与实际车辆及工况匹配，区分行驶、启动、怠速和非尾气磨损。 |
| epa-road-fuel-sulfur | method_factor | [美国 EPA，MOVES3 道路车辆燃油对尾气的影响，第 9 节（MOVES6 沿用）](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf#page=112) | 适用道路车辆的燃油含硫量、气态二氧化硫和颗粒态硫酸盐平衡。 |
