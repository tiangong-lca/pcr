---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-mainframe-computers
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客户自有大型计算机机柜的现场实体安装

## 1. 范围与适用性

本规则适用于具有独立付费依据的单个完整大型企业级计算机机柜的首次实体安装。机柜已交付到现有就绪机房机位的约定室内暂存点。在整个作业期间，机柜均归客户所有。服务包括安装承包方拆包、查验、在安装区内短距离移位、在现有接口条件下实体就位安装，以及首次由客户授权代表签署的仅限硬件实体连接就绪交接。记录实际归属本服务的人员调派、再次到场和安装收尾。单一项目涉及多个机柜时，仅在能区分该机柜的付费实体范围、相关活动和首次签署验收时，该机柜才适用。

联合国分类涵盖大型及类似计算机的硬件安装，电信或电力布线以及个人计算机安装另有子类。本规则只选取其中的单机柜实体安装路径。IBM 标准安装可同时包含实体安装和运行准备，相关费用也可能已计入设备价格。须以实际订单和发票、付款资料或等效财务记录证明独立付费的安装工作包，或提供可审计的付费实体工作范围拆分，并附相应作业和交接记录。总价合同无法证明其实体安装服务和资源边界时，暂不采用本规则。合同安装日期、交付日期或付款日期本身均不足以证明已达到本规则的验收关口。

将起始关口前的货运、从卸货区到机房的搬运和独立搬运服务、设备制造或采购、设备迁移或维修、升级、旧机拆除、新设电力或电信布线、建筑及机位准备、备用电源和冷却设施施工、范围更广的调试、网络及软件设置、数据迁移以及交接后的计算或运行另行核算。核验限于实体就绪情况以及经批准的现场记录所证明的实际电气核验。使用受保护的标识符记载工作范围和环境活动量。设备部件、配置、访问和安全细节由现场系统留存。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-mainframe-computers |
| classification_refs | 清单所列大型计算机安装官方子类涵盖本规则所限定的较窄安装路径。映射接受决定见规范映射文件。 |
| covered_products | 在现有就绪机位为客户自有的一个大型企业级计算机机柜提供付费首次实体安装，至仅限硬件连接就绪的首次授权验收。 |
| excluded_products | 硬件销售或制造、独立搬运及货运、机房施工及布线、设备迁移、维修和升级、运行调试、网络与软件服务、数据服务及计算。 |
| representative_product | 一次有独立验收记录的完整大型计算机机柜首次实体安装，收件与交接的机柜序列号及场址一致。 |
| production_route | 在室内暂存点接收保管，按订单拆包并就位安装，记录仅限硬件的实体就绪结果及客户签署交接，并核对包装和作业残余物。 |
| market_state | 已在客户场址交付的付费现场硬件安装服务，具有付费工作范围和首次实体交接验收证据。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在现有就绪机房机位，对已交付的一个客户自有大型企业级计算机机柜进行现场实体安装。 |
| How much | 一个唯一机柜在指定机位验收合格的一次安装。 |
| How well | 合格安装人员记录指定机位按合同约定的实体就位和连接就绪情况。需做电气核验时，采用同一工单经批准的现场记录。客户授权代表签署或电子签署仅限硬件的验收记录，关联机柜序列号、机位和结果记录。 |
| How long or cycle | 一个已关闭的首次安装工单，从首次可归属的调派及现场保管到首次授权签署交接，并计入可归属的各次尝试、返程与收尾。记录实际日期和各次到场时段。 |
| reference_flow_link | `accepted_frame_installation` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 单个大型计算机机柜现场实体安装服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 付费实体工作范围及商业凭证, 客户持续持有所有权, 受保护的机柜序列号与场址和机位标识, 现场就绪和室内暂存证据, 首次安装工单沿革和到场日期, 实体就绪范围和现场记录状态, 授权签署及时间戳, 匹配的工单组及环境证据覆盖范围 |

`item` 对应原生计数单位 Item(s)。交付机柜、单独的发票、安装到场及尚未关闭或失败的尝试均不产生已验收的服务输出。仅在共用搬运活动需归属时，将机柜质量用作背景数据，不据此换算服务次数或以其代替安装数量。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_frame_count | 参考流 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 对同一机柜序列号与场址，仅计一次取得首次授权验收的唯一工单。核对机位和工单沿革，合并重复签署和修订后的工单编号，后续尝试和到场只计活动量。 |
| same_cohort_basis | 所有交换量 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 以同一场址、同一路径且均已关闭工单组的验收数量归一化纳入的活动。计入可归属的重复、失败和取消但已开展工作的尝试。 |
| electricity_conversion | 安装用电及实测核验用电 | 能量 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 保留可归属的电表读数及时间窗口。按 1 kWh = 3.6 MJ 仅换算一次。共用电表差值须采用可比且可验证的基线，并排除读数重叠。 |
| net_material_mass | 安装物料与残余物 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 按材质及去向取得扣除可追溯皮重的净质量，或采用该零件或物料批次经核实的单位发放质量。区分计数与质量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 客户自有机柜已交付至现有就绪机位的约定现场暂存点，并具有保管、付费工作范围及实体接口已具备的证据。承包方调派从第一个可归属的服务行程起核算。 |
| starting_condition_role | 确认适用性和保管状态。机柜及其入场运输包装以客户财产或既有包装登记入工单台账，服务资源按实际消耗纳入清单。 |
| product_classification_scope | 具有独立付费依据的单个大型企业级计算机机柜首次现场实体安装，至签署实体连接就绪交接。 |
| recursive_input_rule | 重复作业计入原工单。外包的范围内作业采用经核实的阶段清单或同等覆盖范围的供应商服务数据集之一，同一订单和验收只关联一次。 |
| upstream_dataset_requirement | 对可归属的行程和搬运资源、计量用电、物料消耗及范围内废物处理各关联一次。机柜制造、入场货运、既有包装生产和既有机房基础设施归入相应产品或场址系统。 |
| disclosure | 说明付费工作边界、机柜保管、场址地理和时间范围、接口及暂存就绪情况、实体交接和现场核验、行程及物料去向、排除范围、数据缺口和不确定性。 |

### 边界规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| paid_scope_and_title | 适用性及保管交接 | 独立服务应保留付费实体安装订单和商业凭证。捆绑合同须先按可审计财务记录拆分付费范围，按实际活动拆分资源，随后评估负荷。在接收和交接时以机柜序列号核对权属证据。保管交接不转移所有权，也不产生服务联产品。 | `unsd-cpc3-mainframe-installation-2025`, `ibm-machine-installation-bulletin-2024`, `ibm-standard-purchase-terms-2008` |
| prepared_bay_to_handoff | 实体安装及首次验收 | 现场搬运从约定室内暂存点起算。纳入拆包、承包方短距离移位、在就绪机位就位安装及连接就绪检查。订单有实际电气核验要求时，仅采用签署或经其他方式批准的现场记录及实测核验资源。将未计量或缺少证据的核验列为缺口。以相关作业首次签署验收为输出计数关口。 | `ibm-machine-installation-bulletin-2024`, `ibm-z17-physical-planning-2025`, `ibm-standard-purchase-terms-2008` |
| mobilization_and_closeout | 服务行程、工具和残余物 | 纳入可归属本工作包的实际调派、现场设备搬运、再次到场、返程及收尾资源。独立设备运输、例行通勤、永久建筑工程和交接后运行在边界之外。记录包装留存、再使用、归还、存放或作为废物转移的情况。 | `ibm-machine-installation-bulletin-2024`, `ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011` |
| separate_work_packages | 场地工程及范围更广的技术服务 | 根据订单与作业记录划分机房设施供给与布线、制造商工作或捆绑硬件供货、旧设备维修，以及网络、软件和下游运行任务。无法划分必需实体范围的工单不适用。 | `unsd-cpc3-mainframe-installation-2025`, `ibm-machine-installation-bulletin-2024`, `ibm-standard-purchase-terms-2008` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| contractor_mobilization | 承包方调派及返程 | conditional | 实际发生可归属的派工、行程或再次到场。 | 按行程类型确定归属路段及核算边界。 | 每个参考流分担的行程 |
| physical_fit_up | 现场拆包、就位安装及就绪交接 | required | 具备适用的付费订单、已交付的客户自有机柜和就绪室内机位记录。 | 记录承包方用量、同一机柜的保管交接、核验及首次服务验收。 | `accepted_frame_installation` |
| installation_closeout | 包装保管及安装残余物 | conditional | 安装涉及包装或产生物料残余物。 | 核对净质量、保管及废物去向，归集收尾资源。 | 每个参考流对应的净废物转移量 |

### 过程：承包方调派及返程（`contractor_mobilization`）

#### 输入

##### 产品流

###### 小客车外购客运（`trip_car_transport`）

经核实的完整乘用车道路活动数据集仅用于相应交通方式、乘用或归属、实际动力使用及直接排放。已覆盖路段的燃料或充电和直接尾气交换均保留在选定数据集范围内。

- 选定流：道路小客车客运服务
- 流属性/单位：车辆里程 / vehicle-km
- 数量规则：将去重后归属范围内路段的车辆里程除以 N。关联前核实车辆里程单位支持。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 承包方自营车辆汽油（`trip_gasoline`）

可归属承包方道路路段按实际燃料表示时，核实该路段所供应的汽油品级及掺混。单独核算燃料供应时与直接尾气分开。

- 选定流：车用汽油
- 流属性/单位：体积 / L
- 数量规则：实际燃烧的可归属升数与有据可归属未燃损失之和除以 N。实际掺混燃料仅计一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-mobile-combustion-2023`, `ghgp-product-standard-2011`

###### 承包方自营车辆柴油（`trip_diesel`）

可归属承包方道路路段按实际燃料表示时，核实该路段所供应的道路柴油品级及掺混。单独核算燃料供应时与直接尾气分开。

- 选定流：道路车用柴油
- 流属性/单位：体积 / L
- 数量规则：实际燃烧的可归属升数与有据可归属未燃损失之和除以 N。实际掺混燃料仅计一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-mobile-combustion-2023`, `ghgp-product-standard-2011`

###### 承包方自营车辆充电用电（`trip_charging`）

仅在供应端归属充电有据时，对独立建模的电动路段使用。实际共用充电、存储变化、能量换算及充电损耗核对一次。已涵盖在同一车辆作业中的充电不重复计入。

- 选定流：车辆充电点供应电力
- 流属性/单位：能量 / MJ
- 数量规则：将可追溯充电记录换算为 MJ 的归属电量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`doe-epa-ev-charging`, `ghgp-product-standard-2011`

#### 输出

##### 基本流

###### 独立核算燃料燃烧的直接化石二氧化碳（`trip_fossil_co2`）

单独核算实际道路燃烧时，使用区分来源的相容实测量，或按实际燃烧量经核实的化石碳份额与匹配燃料因子计算化石源二氧化碳。另列有据的生物源碳贡献。来源未核实时保留有据总量及分源缺口。

- 选定流：排放到空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：将实测或按相容且有据的因子与实际燃料基准推算的归属质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-mobile-combustion-2023`, `ghgp-product-standard-2011`

###### 道路车辆尾气排入空气的甲烷（`trip_methane`）

采用相容的 CH4 尾气实测或计算质量。蒸发释放在可识别且有据时另计。

- 选定流：道路车辆尾气排入空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-2023`

###### 道路车辆尾气排入空气的一氧化二氮（`trip_nitrous_oxide`）

采用相容的 N2O 尾气实测或计算质量。与 NOx 分开记录。

- 选定流：道路车辆尾气排入空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-2023`

###### 道路车辆尾气排入空气的生物源二氧化碳（`trip_biogenic_co2`）

采用实际燃烧调和燃料中有据的生物源碳含量，例如汽油中的生物乙醇或柴油中的生物柴油，或采用区分来源的相容实测数据。另计化石源份额。

- 选定流：道路车辆尾气排入空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-2023`

###### 道路车辆尾气排入空气的一氧化碳（`trip_carbon_monoxide`）

采用与可归属车辆及运行阶段匹配的 CO 实测或计算质量。

- 选定流：道路车辆尾气排入空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-moves6-road`

###### 道路车辆尾气排入空气的氮氧化物（`trip_nox`）

将有据质量口径（例如以 NO2 当量计的质量）与实际因子、结果及选定流匹配。总量与已有相同覆盖范围的明确组分仅计一次。

- 选定流：道路车辆尾气排入空气的氮氧化物
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-moves6-road`

###### 道路车辆一次尾气细颗粒物（≤ 2.5 µm）排入空气（`trip_exhaust_pm25`）

采用相容的一次尾气 PM2.5 质量及粒径切割口径。另行区分制动器和轮胎磨损及再悬浮粉尘。避免叠加重叠的颗粒物粒级或总量。

- 选定流：道路车辆一次尾气细颗粒物（≤ 2.5 µm）排入空气
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-moves6-road`

###### 道路车辆尾气排入空气的二氧化硫（`trip_sulfur_dioxide`）

采用 SO2 实测质量或与实际排放源相容的估算。采用燃料硫平衡时核实已燃燃料硫含量、气态排放份额和 S 至 SO2 的换算基准。排除已计为颗粒态硫酸盐的硫。

- 选定流：道路车辆尾气排入空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-road-fuel-sulfur`

### 过程：现场拆包、就位安装及就绪交接（`physical_fit_up`）

#### 输入

##### 产品流

###### 承包方工具及动力搬运用电（`handling_grid_electricity`）

记录动力搬运或安装工具实际使用且可归属的计量电量。人工或无动力工具记入活动台账，纳入设备负荷时单独核实。

- 选定流：现场搬运计量点供应的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：将去重后可归属的搬运及工具电量换算为 MJ，再除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ibm-machine-installation-bulletin-2024`, `ghgp-product-standard-2011`

###### 短时且有记录的实体核验用电（`readiness_grid_electricity`）

实际实施经场址批准且仅限硬件的电气核验时，在有记录的核验时段内采用。可单独计量的测试设备及机柜核验耗电各计一次，并记录实际供电、电压、地理范围及单位。机房空调、软件核验及后续运行排除在核验时段外。

- 选定流：核验计量点供应的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：经批准现场记录及计量支持的可归属核验净电量仅一次换算为 MJ，再除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ibm-machine-installation-bulletin-2024`, `ghgp-product-standard-2011`

###### 服务方提供的安装紧固件（`installation_steel_fastener`）

仅在服务方提供的钢制紧固件用于约定就位安装且实际消耗时使用。核对安装件、废弃件和退库件。客户自有原配硬件记入保管台账。

- 选定流：钢制安装紧固件
- 流属性/单位：质量 / kg
- 数量规则：将可归属工单组实际发放并耗用的钢制紧固件净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ibm-machine-installation-bulletin-2024`, `ghgp-product-standard-2011`

###### 服务方提供的一次性护地片（`floor_protection_polypropylene`）

仅在供应并实际耗用一次性聚丙烯护地片且材质相符时使用。可重复使用的安装辅具记为工具使用，纳入负荷时按有依据的使用寿命分配。

- 选定流：聚丙烯护地片
- 流属性/单位：质量 / kg
- 数量规则：将工单组耗用的聚丙烯片材净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011`

#### 输出

##### 产品流

###### 已验收的机柜实体安装服务（`accepted_frame_installation`）

只有同一机柜序列号和场址相符的首次授权硬件验收才产生服务单位。客户硬件持续归客户所有。

- 选定流：单个大型计算机机柜现场实体安装服务
- 流属性/单位：物品数量 / item
- 数量规则：1 item
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-mainframe-installation-2025`, `ibm-machine-installation-bulletin-2024`
- 数量范围：首次验收一项安装的参考流计数质量校验
  - 范围角色：质量校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：item
  - 基准：每个参考流
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`ghgp-product-standard-2011`

### 过程：包装保管及安装残余物（`installation_closeout`）

#### 输出

##### 废物流

###### 废弃胶合板运输包装（`waste_plywood_packaging`）

仅用于确认是胶合板、分类收集且在本工单责任内作为废物转移的部分。归还或保留的箱材记入保管台账。

- 选定流：胶合板包装废物
- 流属性/单位：质量 / kg
- 数量规则：将有记录的去向中实际转移的胶合板废物净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011`

###### 废弃瓦楞运输包装（`waste_corrugated_board`）

对实际可归属工单的瓦楞纸板废物记录分类转移。转移前暂存于场址的部分单独列为库存。

- 选定流：瓦楞纸板包装废物
- 流属性/单位：质量 / kg
- 数量规则：将有记录的去向中实际转移的瓦楞纸板废物净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011`

###### 废弃低密度聚乙烯包装膜（`waste_ldpe_packaging`）

仅纳入确认材质为低密度聚乙烯且实际废弃的包装膜。聚合物材质未知时保留记录量，并列为待核实项。

- 选定流：低密度聚乙烯包装膜废物
- 流属性/单位：质量 / kg
- 数量规则：将有记录的去向中实际转移的低密度聚乙烯包装膜废物净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011`

###### 废弃聚丙烯护地片（`waste_polypropylene_sheet`）

仅在所识别的护地片单独计为废物且处于安装工作包责任内时使用。依据实际记录确定去向。

- 选定流：聚丙烯护地片废物
- 流属性/单位：质量 / kg
- 数量规则：将有记录的去向中实际转移的聚丙烯护地片废物净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011`

###### 废弃钢制安装紧固件（`waste_steel_fastener`）

纳入本作业产生且确认为钢制紧固件的废物，与已安装物料、退库件和保留的客户资产分开。

- 选定流：钢制安装紧固件废物
- 流属性/单位：质量 / kg
- 数量规则：将有记录的去向中实际转移的钢制紧固件废物净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ibm-machine-installation-bulletin-2024`, `ghgp-product-standard-2011`

## 7. 分配与联产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| subdivide_by_activity | 捆绑费用、人员到场、电表及搬运 | 首先按工单和活动直接归属实际观测的资源。混合行程或工具时段中剩余共用量采用有据的物理驱动因素分配，例如可归属的专用里程、实测搬运时长或计量设备工作时间。核对全部共用量、所服务工单及排除份额。商业费用拆分用于确定适用范围，负荷分配仍依据物理活动。缺少可辩护依据时说明未解决份额，暂不形成完整结果。 | `ghgp-product-standard-2011`, `ibm-standard-purchase-terms-2008` |
| count_rework_once | 失败、中止和重复安装 | 将已经实际作业的失败或取消尝试的活动及废物归入同一申报工单组。将后续成功尝试关联原始工单沿革。仅对唯一首次签署验收计数，开放工单和相应活动在已关闭工单组之外另行披露。没有已验收工单时不作归一化。 | `ghgp-product-standard-2011` |
| reconcile_ownership_and_residuals | 包装、设备和残余物 | 区分服务、客户资产与归还的包装容器。将再使用、归还和库存记为保管去向。范围内发生的实际分类处理或回收只关联一次。混合处置按称量结果拆分，无法拆分时保留待核实数量及去向。包装可回收性不构成服务联产品或通用避免生产抵扣的依据。 | `ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011` |

## 8. 前景数据采集、计算与质量规则

为申报的已关闭工单组建立受保护的工单台账。通过一致的受保护订单、场址、机柜及事件键关联文件和实体活动凭证。以下独立协议规定服务和清单流身份尚待核实期间应留存的证据。编制完整数据集之前，每项适用交换须核实一个原生流及其计量支持。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_acceptance` | `physical_fit_up` | 适用性、保管及服务输出 | 工单、商业文件、权属及签署交接记录 | 受保护的工单沿革、机柜序列号、场址和机位标识、权属和付费拆分凭证标识、就绪条件、现场核验状态、签署授权及时间、处理结果 | 将订单和商业范围与权属、接收记录相互核对。对照签署交接和尝试登记，核实同一机柜首次验收及结案结果。 | item | 每单及每次授权结案 | 从首次可归属尝试至结案，按申报关闭窗口分组 | 一个客户就绪场址及其指定机位 | 按机柜序列号、场址及原始工单沿革去重，只合计符合条件的首次验收工单。 | 匹配的订单、付费范围、权属和验收记录，以及重复和拒收项核对资料 |
| `cp_assigned_trips` | `contractor_mobilization` | 行程资源和分配证据 | 派工台账、行程凭证及承运或燃料记录 | 事件和到场键、交通方式、专用或共用路段、载客车辆里程、燃料品级及体积或充电 kWh、行程提供方边界、分配驱动因素及所有受服务工单 | 用派工及再次到场时间核对行程。承包方自营采用燃料或充电计量，外购运输采用经核实承运资料。核对共用路段和行程模型覆盖范围。 核对对应燃料的期初库存、交付、调拨和期末余额，分别核实实际燃烧量及有据的可归属未燃损失与去向。排除未用退回量和结转量。披露未解释差额。 实测值或因子应与实际车辆类别及车型年份、动力系统和配备的排放控制、燃料品级及掺混、活动阶段和当地条件匹配。仅按适用因子要求使用时长、里程、启动次数、已燃燃料量或其他单位。需要时依据核实的燃料属性换算体积或能量基准。 | 按实际方式取 vehicle-km、L 或 kWh | 每段及每条充电或加注凭证 | 首次合格调派至相关返程及再次到场 | 服务所选场址的承包方行程及可归属份额 | 物理分配后按交通方式、供应地理和有据边界加总。 | 签署派工单、路线里程或供应商活动资料、一致的份额核对和重叠检查 |
| `cp_handling_and_checks` | `physical_fit_up` | 搬运及核验用电和工具使用 | 电表读数、工具和现场验收活动台账 | 受保护的事件及工单键、搬运或核验用途、电表边界、供电地理、起止读数和时间、工具设备类别与使用时长、必要时提供获准现场记录标识 | 匹配专用表时段或扣除经验证可比的无关基线。分别记录工具及短时核验区间，共用表仅计一次，记录承包方实际搬运活动及动力或手动工具。 将每项获准的仅限硬件核验与相同工单、机柜及时戳明确的实际净电量匹配。记录工具、搬运和测试设备实际电表层级及供电覆盖范围。信息系统运行、交付后耗电或设备标称估计不归入该核验。 | kWh 和工具小时 | 每次独立搬运或授权核验事件 | 现场暂存至交接，含已计量复核及失败尝试 | 实际机位及关联的本地工具供电 | 按用途与供电汇总无重叠的计量用电，按设备类别加总使用时长以归属设备负荷。 | 经核实的电表读数、适用时的基线对照、工具记录及经批准现场核验记录 |
| `cp_installation_materials` | `physical_fit_up` | 服务方供应物料及库存平衡 | 工单领料、退料和称量记录 | 服务方或客户权属、具体材质、批次、领退数量或质量、按件计时的实测单件净质量、安装或损坏或废弃去向、库存变化 | 核对发放和退回，按材质及去向分别实测净量。无法直接取得净质量时核实相应批次的单件质量。 按实际品级、来源及实物批次核实服务方新增领用。原机柜包装、保留硬件及随附套件继续在保管记录中追溯。核实供应覆盖，并分别记录退回或实际新增耗用。 | kg 及辅助计数 | 每种物料的每次发放、退回或处置 | 从接收到可归属工作及结案 | 服务方库存归属和现场安装范围 | 在库存平衡后按物料及去向加总实际净耗。 | 领退凭证核对、可追溯称量或相容的批次证据及就位安装台账 |
| `cp_packing_and_residuals` | `installation_closeout` | 包装保管、转移与库存 | 物料称量、保管台账和接收记录 | 物料代码、入场或作业产生来源、所有权及责任方、毛重及皮重、再使用或留存质量、返还质量、期末库存及转移类型和接收凭证 | 分类称量并扣除皮重。核对再使用、留存、返还和废物数量，把转移匹配至实际接收方及去向。 用实物材质标识、供应记录或已鉴别的实见材料核实包装，并关联原机柜或实际新增供应。每批物料记录一次实物接收去向，原有包装退回或复用与实际废物分开。仅有设备制造商、型号或包装尺寸无法确定完整包装清单或材质。 | kg | 每个物料批次、保管状态变化或废物转移 | 拆包至收尾及记录的转移，或期末库存截止 | 暂存点、机位及有据转移边界 | 按材质和目的地加总实际废物转移。待转移部分列为库存，并分列其他保管去向。 | 物料鉴别、秤及皮重证据、保管台账以及接收方或处理证明 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_cohort` | `accepted_frame_installation` 和所有交换 | N = 同场址、同路径的已关闭工单组内不同首次签署验收工单的数量。对同组已验收及已关闭但未成功的范围内作业汇总 Q。N > 0 时各项交换采用 q_ref = Q / N。N = 0 或必要证据仍有缺口时，暂不提供归一化结果。 | `cp_order_acceptance`, 工单组及尝试台账, 匹配数量 Q | N 与每参考流交换量 q_ref，或附原因的不完整结果 | `ibm-standard-purchase-terms-2008`, `ghgp-product-standard-2011` |
| `calc_attributable_common_activity` | 行程路段、共用工具或搬运资源及单独建模的燃烧 | 专用资源先直接归属，再以实测共用活动量乘以适用驱动量份额分配，总驱动量须为有据正值。核对全部分配量与实测总量一致。对单独核算的燃烧，按下列源专属道路规则处理对应的可归属活动。仅在匹配使用寿命或供应方覆盖有据时分配可复用工具负荷。 | `cp_assigned_trips`, `cp_handling_and_checks`, 所服务的全部活动和适用物理驱动因素, 适用因子及数据集边界 | 按工单分配的行程与搬运、具备支持的燃烧输出及纳入的工具负荷 | `ghgp-product-standard-2011` |
| `calc_observed_road_emissions` | trip_fossil_co2, trip_methane, trip_nitrous_oxide, trip_biogenic_co2, trip_carbon_monoxide, trip_nox, trip_exhaust_pm25, trip_sulfur_dioxide | 按实际燃烧路段采用相容实测排放质量，或分别汇总各互不重叠且有据的活动量乘以物质专属因子所得结果。燃料基准因子仅使用实际已燃燃料量。区分启动、行驶及适用怠速的覆盖范围，避免重叠。按物质和接收环境介质记录。纯电动路段无燃料尾气，混合动力按实际动力模式记录。同一已覆盖路段使用一次含燃料和使用的完整车辆运营数据集，或结合仅供应数据与可归属的前景使用。将未能确认的重要物料量及排放作为缺口，零量须有据。 | cp_assigned_trips；经核实路线、排放源、品级与活动量，供应损失及供应方证据，实测质量或适用道路因子 | 除以 N 前按物质及实际空气接收基准分列的可归属质量 kg | `epa-mobile-combustion-2023`, `epa-moves6-road`, `epa-road-fuel-sulfur` |
| `calc_metered_energy` | 搬运、就绪核验及充电用电 | 对每段合格测量时段，采用电表读数差或将经核实的输入功率按实测时段积分，适用时扣除经证实的无关基线，取得净 kWh。分开归集有据搬运和工具负荷、批准的短时实体核验以及交付的车辆充电。核对母表或供应方电力的覆盖重叠，按 E_MJ = 3.6 × E_kWh 将可归属电量仅换算一次为 MJ。设备铭牌、未来场址标称负荷或批准文件本身都不能提供实测用量。核对缺测或负净量。 | `cp_handling_and_checks`, `cp_assigned_trips`, 原始电表读数, 时间窗口及必要时经核实的基线 | 按工单、用途及有据供电方式划分的 E_MJ | `ibm-machine-installation-bulletin-2024`, `ghgp-product-standard-2011` |
| `calc_material_balance` | 服务投入物料、包装和废物 | 用毛重减皮重得净质量，或按有据件数 × 相应物料经核实每件净质量换算。按各包装及残余物材质，核对期初加接收或产生量与留存、再使用、归还、转移和期末库存，组内截止时各去向互斥。记录不平衡质量，核对前暂不形成完整废物结果。 | `cp_installation_materials`, `cp_packing_and_residuals`, 称量及接收方记录 | 按物料和去向列出的净耗与有据废物交换，以及单列的保管平衡 | `ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_unique_gate` | 每个申报的适用工单 | 须有可审计的付费实体范围、首次安装沿革、匹配的序列号及场址、仅限硬件交接适用性的授权签署。验收和未完工分开报告。 | 使用受保护标识匹配的工单、财务及权属记录、批准的就绪结果、授权签署交接 |
| `dq_representativeness` | 工单组、物料和能源供应 | 记录场址、报告期、收尾期、验收次数和未成功尝试次数、实际供应地理、测量类型以及所关联数据集的代表性。区分证据缺失和已确认零活动，对重要共用资源分配假设进行敏感性检验。 | 工单组台账、可追溯基线或物理拆分、数据集代表性说明 |
| `dq_material_and_site_records` | 活动、运输、设备、废物和实际核验 | 核对电表及扣皮后物料量，复核分配闭合与运输重叠，保留实际处理证明或明确保管状态。必需核验无记录或无法归属实测量均列为证据缺口。 | 计量时段、现场批准及核验记录、设备活动、质量平衡、运输边界与接收证据 |
| `dq_native_identity` | 参考流和清单交换 | 核实一个与申报计数基准相容的原生安装服务产品流，核实每个适用原子交换的相应属性、单位及供应或处理边界。未核实交换保留在场址台账待确认原生支持。 | 原生数据直接读取及逐行测量和范围证据，附标识和单位对应记录 |

## 9. 验证规则

### 验证检查

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_scope_gate | 适用性与签署 | 无法证明付费实体范围或客户权属、机位未预先就绪，或者授权实体就绪验收与同一新装机柜及场址不符时，退回记录。已发货或通电、技术人员关单或一般合同安装日期均不足以通过验收关口。 | `unsd-cpc3-mainframe-installation-2025`, `ibm-machine-installation-bulletin-2024`, `ibm-standard-purchase-terms-2008` |
| validate_count_and_cohort | 服务输出及所有归一化交换 | 每个不同的首次签署验收仅一单位服务输出，归一化要求 N > 0。拒绝重复计数或来自其他场址、路径或报告工单组的分母。核对所有尝试并披露未关闭工单覆盖情况及资源缺口。 | `ghgp-product-standard-2011` |
| validate_attribution_and_residuals | 行程、电表、工具和物料去向 | 核实行程及设备分配闭合，确认外购运输与独立燃烧清单无重叠。核实短时核验证据、计量窗口和换算、净质量和保管或废物去向。需有接收去向记录，未核实数量或去向列为不完整。 | `ibm-machine-installation-bulletin-2024`, `ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011` |
| validate_actual_service_sources | 实际道路、搬运用电及包装证据 | 将覆盖的排放源及时段与实际行程、适用车辆类别和因子条件核对。核实燃料供应、实际燃烧与有据损失、碳来源、相容质量口径及供应方覆盖重叠情况。披露可能发生但缺量的排放。 将短时硬件核验实测量与获准工单时段及同一机柜核对。去除供应方计量、充电路段及单独工具负荷重复。用供应或管护记录核实实际包装及装配物料，以及互斥且有据的接收去向。明确保留包装和电量缺口。 | `epa-mobile-combustion-2023`, `epa-moves6-road`, `epa-road-fuel-sulfur`, `ibm-machine-installation-bulletin-2024`, `ibm-z17-physical-planning-2025` |
| validate_native_coverage | 参考流及清单身份 | 须核实原生服务流与 Item(s) 的相容性、适用原子交换身份及相容单位，并明示下游使用范围。身份未核实、缺少实际现场证据或平衡未闭合的候选数据不可作为完整原生数据集。 | `ghgp-product-standard-2011` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 仅在相匹配的研究具备所需工单证据、已核实交换身份并完成评审后，作为 secondary_dataset 或 background_dataset。 |
| downstream_use | 采用完成的安装服务单元过程，作为客户更大产品系统中的一次付费实体安装阶段。客户自有机柜的供应与运行分别关联。 |
| allowed_use | 地理、时间、就绪机位、服务范围、首次实体验收以及就位安装或搬运条件相匹配的场景。处理、行程覆盖和共用资源分配方法一致后，才比较具有代表性的工单组。 |
| excluded_use | 硬件生产、全套调试、配置或基础设施、实际计算输出、持续运行用电、其他计算机类别，以及与边界不同或费用无据工单的通用比较。 |
| required_metadata | 申报工单组和验收数量、适用性及付费拆分证据资料引用、受保护的场址与序列关联、时间窗口、既有接口、实测活动范围、行程和分配以及残余物责任。 |
| required_quality_disclosure | 证据来源及覆盖、计量和分配质量、排除范围和未关闭工单、不确定及未验证数量、原生身份核实状态、物料去向、处理或供应缺口。所列来源未提供该限定服务可跨场址使用的数量范围、工期、核验阈值或废物产率。 |
| update_trigger | 付费范围、验收条件、服务工单组、电表边界、工具、交通方式或货源、包装或处理去向、原生流身份发生变化时更新。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-mainframe-installation-2025 | official_guidance | [联合国统计司《产品总分类 3.0 版释义》，2025 年 6 月 30 日，第 472 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=472) | 大型及类似计算机硬件安装类别范围，以及明确另行分类的布线及个人计算机安装。 |
| ibm-machine-installation-bulletin-2024 | handbook | [IBM《设备安装客户公告》，第 3 版，2024 年 9 月，第 2 节和第 3.1 至 3.2 节](https://public.dhe.ibm.com/systems/support/warranty/pdfs/install/Machine_Installation_Client_Bulletin_9-2024.pdf) | 实际拆包、就近移位和硬件安装任务、费用可能捆绑及厂商通常排除的机房施工和更宽运行服务。 |
| ibm-z17-physical-planning-2025 | handbook | [IBM《9175 实体安装规划手册》，GC28-7049-00，第 1 章检查点 13 及第 3 章](https://www.ibm.com/docs/en/module_1721331612225/pdf/GC28-7049-00.pdf) | 区分大型计算机的场址准备、设备交付及实体安装，说明机柜和机位背景及包装处理路径。 |
| ibm-standard-purchase-terms-2008 | handbook | [IBM《标准条款和条件》，EE-4575-08，第 1.3、1.6.1、3.2 及 3.3 节](https://www.ibm.com/ibm/files/Z642184B88041I99/terms_and_conditions.pdf) | 示例采购条款区分服务收费、合同安装日期、权属和场址责任。实际签署工单档案用于判定本规则适用性。 |
| ghgp-product-standard-2011 | standard | [温室气体议定书《产品生命周期核算与报告标准》，第 6 至 10 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 边界、可追溯数据及其质量、分配前细分活动及不确定性披露。 |
| epa-mobile-combustion-2023 | method_factor | [美国 EPA，移动燃烧源直接排放，2023 年 12 月，第 1–4 节](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | 燃料核对，区分化石源与生物源 CO2，并按实际车辆分别估算 CH4 和 N2O。 |
| epa-moves6-road | method_factor | [美国 EPA，MOVES6 概述，第 1.1 节及第 3.1–3.4 节](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | 将道路排放与实际车辆及工况匹配，区分行驶、启动、怠速和非尾气磨损。 |
| epa-road-fuel-sulfur | method_factor | [美国 EPA，MOVES3 道路车辆燃油对尾气的影响，第 9 节（MOVES6 沿用）](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf#page=112) | 适用道路车辆的燃油含硫量、气态二氧化硫和颗粒态硫酸盐平衡。 |
| doe-epa-ev-charging | official_guidance | [美国 DOE 与 EPA，电动汽车能量去向，充电损耗](https://fueleconomy.gov/feg/atv-ev.shtml) | 供应点充电电量包含因车辆、充电设备和观测条件而改变的损耗。采用实际计量。 |
