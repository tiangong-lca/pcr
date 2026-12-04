---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.containment-control-and-monitoring-services-and-other-site-remediation-services-n-e-c
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 场地修复效果地下水监测服务

## 1. 范围与适用性

本规则适用于在一个已识别的污染场地，利用既有指定地下水监测井实施修复效果监测的有偿服务。工作始于依据有效监测计划获得授权的任务，止于首次取得可核实的验收记录，验收对象为经质量审核的井次记录或能够证明该井次符合要求的场地监测报告。纳入可归属的进场、现场作业、样品交接、履行工作单所需的自营或外包分析、数据质量审核、报告编制，以及本次作业产生的残余物管理。

CPC 3.0 解释性说明将为判断修复措施效果而实施的场地监测列入 94420。本规则只涵盖该细类中利用既有井实施的地下水监测。主动地下水修复如 94413 所涵盖的修复性抽取和处理，以及井网设计、钻井和安装、无修复效果监测目标的场地调查、一般地下水或饮用水监测、仅实施场地出入控制和独立于监测工作单采购的实验室测试，均超出适用范围。已接受的映射关系及其决定见[规范分类映射](../../../../../classifications/mappings/cpc-3.0-to-pcr.yaml)（`unsd-cpc3-notes-2025`、`epa-groundwater-completion-2013`）。

监测结果可能表明状况好转、持续或恶化。验收判断针对已声明的监测义务是否履行。按获批质量准则可接受的有限定条件结果可以纳入验收。监测结果通过验收本身不能证明监管结案或修复成功。引用的美国场地用于说明证据链，应采用建模场地实际适用的标准与验收权限（`epa-groundwater-completion-2013`、`occ-white-lake-plan-2004`、`taylor-monitoring-report-2011`、`epa-monitoring-report-content-2016`）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.containment-control-and-monitoring-services-and-other-site-remediation-services-n-e-c |
| classification_refs | CPC 3.0 94420，较窄范围 |
| covered_products | 在一个污染场地利用既有指定井有偿实施地下水修复效果监测，直至经质量审核的井次证据获得验收 |
| excluded_products | 主动地下水修复、钻井或井网设计、无已声明修复目标的场地调查、一般水质监测、仅实施出入控制和独立的实验室测试服务 |
| representative_product | 场地修复效果地下水监测服务 |
| production_route | 授权监测任务 → 井次现场记录与样品 → 有记录的交接、分析及数据质量审核 → 已验收的井次证据 |
| market_state | 每个计入的井次均有可追溯验收记录的已完成监测服务。样品和残余物分别保有实物交接与去向记录。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在一口既有指定井实施场地修复效果地下水监测 |
| How much | 1 个井次，代表在已声明项目和计划监测时间窗口内唯一且符合条件的井次 |
| How well | 获授权的接收方依据有效计划验收该井次，确认数据适用于所声明的监测用途。验收可由井次签认或场地报告证明，后者须能证明该井次获验收、计划样品及分析物得以覆盖，以及相应的质量状态。 |
| How long or cycle | 从场地任务获得授权起至井次验收有书面记录为止。在已声明的清单截止时点，纳入所有可归属尝试、现场和实验室工作，并记录已知或未明的残余物去向。 |
| reference_flow_link | reference_product |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 场地修复效果地下水监测服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 场地及项目或工作单编号, 修复措施和监测目标及阶段, 有效计划与适用要求, 既有井编号及所需筛管段或离散深度覆盖, 计划井次编号和时间窗口及实际日期, 地下水基质及计划分析物或项目组, 采样与分析路线, 数据质量判据和限定条件, 验收接收方及验收依据, 承包商和实验室各自范围, 样品交接和残余物责任与去向, 分母批组及工作投入的覆盖范围 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `well_event_count` | 参考服务与已验收批组 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 一个符合条件的计数单位是一口既有井的一个计划井次。以场地、项目、井和计划井次编号为唯一键，并声明对应的时间窗口。所要求的离散筛管段或深度结果须分别可识别，并纳入该井次覆盖。每个键最多计入一次，多份文件证明同一验收时也只计一次。 |
| `monitoring_quantity_bases` | 资源、样品和残余物 | 原始实测属性 | 原始单位及声明的换算 | 水、样品及收集的排水采用实测体积或净质量。体积换算采用 1 m3 = 1,000 L。体积与质量互换时须使用有证据且适用于实际液体、状态及数据链接的密度。保留能耗表读数，经核实的链接数据集需要 MJ 时，将 kWh 乘以 3.6。 |
| `analytical_result_basis` | 地下水结果与建模排放 | 结果用浓度，定量排放用质量 | 实测浓度单位或 kg，视情形而定 | 证据台账保留报告的分析物数值、单位、分析限值、限定标记及未检出状态。单凭地下水浓度无法确定排放量或去除量。只有在明确排放路径、受纳环境，且有实测质量或可论证的质量计算时，才建模服务造成的排放。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一个边界明确的污染场地，已有有效监测计划，明确了修复措施或目标、指定井和监测时间窗口，并有既有可进入的监测井 |
| starting_condition_role | 修复状态、监测井及既有污染构成服务背景。记录可归属于监测的实际样品和排水实物流转。 |
| product_classification_scope | 从获授权、使用既有井的范围内实施作业，至首次符合条件的验收，涵盖可归属的现场、交接、分析、报告工作与实际残余物管理 |
| recursive_input_rule | 每次尝试、复测及报告修订均保留同一个计划井次键。实物活动分别采用不同的尝试、样品、批次及转移编号，同一已验收井次只计一次。 |
| upstream_dataset_requirement | 将实际能源、材料、快递和实验室采购链接至兼容的供应数据集，并核对供应方各自涵盖的活动。对于单独建模的残余物后续去向，在有记录的交接点建立链接并避免重复计入已链接活动。 |
| disclosure | 声明实际场地、作业日期、修复措施和监测井、采购方及各服务方、分析责任、交接变化及保留的法定义务、验收证据、排除的功能、资源覆盖及已核实或未明的去向。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `monitoring_assignment` | 前景纳入条件 | 将获授权的工作单与现场有效监测计划、明确的修复目标与阶段、指定井及计划窗口逐项核对。纳入可归属的准备、出行、现场设备运行、采样、现场质量工作、交接及报告编制。依据可查的归属记录，将主动修复运行及服务于其他工作单的现场活动分开。 | `unsd-cpc3-notes-2025`、`epa-groundwater-completion-2013`、`occ-white-lake-plan-2004`、`epa-monitoring-footprint-2016` |
| `custody_and_analysis` | 样品、快递与实验室 | 将采样记录与样品编号、交接、实验室接收、指定分析及结果状态相互匹配。纳入监测合同要求的自营或外包分析。独立采购的分析作为单独功能，验收依赖其结果时披露经核实的结果链接。明确记录样品保管责任及保留的所有权或义务。 | `occ-white-lake-plan-2004`、`taylor-monitoring-report-2011`、`epa-monitoring-report-content-2016` |
| `acceptance_gate` | 服务输出 | 要求针对可识别井次的授权验收决定，或具有验收决定与可追溯井次证据且通过质量审核的场地报告。依据有效计划核验所需层段、基质、分析物和质量覆盖，包括经授权可接受的例外。结果缺失、不合格或仅已提交的井次，在资格确定以前不得计入。 | `epa-groundwater-completion-2013`、`taylor-monitoring-report-2011`、`epa-monitoring-report-content-2016` |
| `residual_fate` | 排水、清洗废水与其他监测残余物 | 按已识别的物流与批次记录实测产生量、贮存、转移及去向。分别记录留存、已证实的场外处理或处置、已证实且获授权的场内转移或排放，以及去向未知。承运交接凭证不能单独证明处理或处置。收集的排水作为残余物处理，只有经核实由服务造成的排放才分列受纳环境。 | `taylor-monitoring-report-2011`、`epa-monitoring-footprint-2016` |
| `monitoring_asset_and_preservation_scope` | 现场行程、监测专用设备与样品物流 | 追踪工况直至首个井事件证据获得验收，纳入相关重复工作。按实有覆盖记录承包方直接作业、购买的运送及实验室或套装调理。单独核实归属，已包含的燃料、电力、保存剂或冷却不再加入。将已安装治理系统的实际运行及无关计划分开。 | `epa-monitoring-footprint-2016`, `ipcc-mobile-combustion-2006`, `epa-mobile-ghg`, `epa-moves6-overview-2026`, `epa-nonroad-si-reports`, `epa-ap42-monitoring-stationary`, `epa-groundwater-sampling-2025`, `epa-clp-field-samplers-2020` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| groundwater_monitoring | 地下水修复效果监测 | required | 跟踪同一声明井次或匹配批组的现场作业、样品交接与物流、分析、质量审核与报告及残余物管理 | foreground | reference_product |

建模采用一个整合的前景过程，同时分别保留现场、物流、实验室与报告工作记录，以支持归属。根据实际证据，将额外的各项燃料、耗材、分析类别、残余物与直接排放分别列为单项交换。适用性或数量未知时保留覆盖缺口。引用来源未给出可移用于每个已验收井次的能耗、材料、测试次数、里程或残余物区间，使用建模期间的实际记录。

对单个井次或匹配批组，应在筛查验收前声明项目及井次台账、期间和分组准则。只对修复目标和阶段、采样分析服务范围、适用的质量要求和报告方式可比的井次分组。追踪排除项、终止的工作和跨截止时点结转的投入。实物台账将各井实测抽取的地下水关联到实际样品、排水与残余物管理。依据有证据支持的研究边界、实际抽取与去向，判断是否需要设置淡水取用交换。

### 过程：地下水修复效果监测（`groundwater_monitoring`）

#### 输入

##### 产品流

###### 购买的网供电力（`grid_electricity`）

归集实际供本服务使用、分项计量的设备用电、充电、样品保存或报告工作用电。核对共用电表读数时间区间，排除已由链接的实验室或设备服务覆盖的电力。

- 选定流：购买的网供电力
- 流属性/单位：能量 / kWh
- 数量规则：归属的网供计量电力 kWh / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-monitoring-footprint-2016`

###### 监测现场交通耗用的汽油（`field_gasoline`）

核对用于归属现场交通的承包方自营车辆实际仅上游汽油供应。纳入未成功行程及有证据归属的共用行程份额，有记录的非燃烧损失仅计一次。现场设备及购买的完整运输服务另行划界。

- 选定流：现场交通耗用的车用汽油
- 流属性/单位：体积 / L
- 数量规则：归属的仅上游现场车辆汽油供应量 L / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_monitoring_engine_activity`
- 来源：`epa-monitoring-footprint-2016`, `epa-mobile-ghg`, `epa-moves6-overview-2026`

###### 新聚乙烯采样管（`polyethylene_tubing`）

实际使用该材料时，记录聚乙烯管的领用与消耗，核对期初和期末存量、退回及复用。库存以长度计量时，按实际材料单独称量或以可核实的证据确定净质量。

- 选定流：聚乙烯采样管
- 流属性/单位：质量 / kg
- 数量规则：归属的采样管净耗用质量 kg / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`occ-white-lake-plan-2004`、`epa-monitoring-footprint-2016`

###### 购买的玻璃样品瓶（`glass_sample_bottle`）

实际使用玻璃瓶时，采用核实后的净领用数量，纳入可归属的质量控制样品和重采所耗瓶量。其他实际容器材料或保存剂分别建项，并保留各自证据。

- 选定流：地下水样品玻璃瓶
- 流属性/单位：物品数量 / item
- 数量规则：归属的玻璃瓶净数量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`occ-white-lake-plan-2004`、`taylor-monitoring-report-2011`、`epa-groundwater-field-1986`

###### 购买的去离子水（`deionized_water`）

实际使用时，记录归属本服务的现场质量控制或设备去污所领用和耗用的实际体积。收集后的设备清洗废水单列。

- 选定流：供应的去离子水
- 流属性/单位：体积 / L
- 数量规则：归属的去离子水消耗量 L / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-groundwater-field-1986`、`epa-monitoring-footprint-2016`

###### 购买的样品快递服务（`sample_courier`）

对可归属的外购快递运输，将托运件链接至服务方、运输方式、托运质量与实际覆盖的运输区段。兼容服务方数据集采用吨公里时，将各段相应的归属载重吨数乘以有记录的区段公里数并求和。披露缺失区段及采用的经核实的替代服务活动量基准。

- 选定流：地下水样品快递运输服务
- 流属性/单位：货运周转量 / tkm
- 数量规则：按匹配货运活动量基准归属的快递吨公里 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`taylor-monitoring-report-2011`、`epa-monitoring-footprint-2016`

###### 购买的地下水实验室测定（`laboratory_determination`）

在经核实的服务方活动量基准下，对一项按样品及方法记录的外包测定计 1 项。区分不同方法，按链接数据集范围与服务方证据计入可归属的实验室质控及复测。服务方按分析组合或批次计量时，先明确核对覆盖范围和链接单位再换算。自营实验室记录实际过程投入与废物流。

- 选定流：外包地下水实验室测定服务
- 流属性/单位：物品数量 / item
- 数量规则：按样品及方法归属的测定次数 / Q，声明服务方批次覆盖
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`occ-white-lake-plan-2004`、`taylor-monitoring-report-2011`、`epa-monitoring-footprint-2016`

###### 现场监测设备用汽油（`gasoline_for_monitoring_equipment`）

用于实际为指定监测事件服务的汽油泵、便携发电机或其他有记录的设备。与车辆燃料及任何主动治理活动分开。记录实际油品、使用地点和方式及设备供应方覆盖。燃烧与有记录非燃烧损失采用分开的基准。此设备边界内产生的电力为内部能流。

- 选定流：现场监测设备用汽油
- 流属性/单位：体积 / L
- 数量规则：归属的仅上游汽油供应升数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_monitoring_engine_activity`
- 来源：`epa-monitoring-footprint-2016`；`epa-moves6-overview-2026`；`epa-nonroad-si-reports`

###### 样品保存用盐酸溶液（`hydrochloric_acid_sample_preservative`）

仅用于适用方法下，独立记录供给并用于保存范围内地下水或有关质控样的盐酸溶液。确认供应品级与浓度，使用实测或已核实的溶液净质量。制备及样品套装供货仅计一次。预加保存剂的样品瓶或外购分析可能已覆盖该酸，样品最终 pH 不能确定其供应量。

- 选定流：按有记录浓度用于地下水样品的盐酸溶液
- 流属性/单位：质量 / kg
- 数量规则：归属的独立供应盐酸溶液千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_monitoring_preservation`
- 来源：`epa-groundwater-sampling-2025`；`epa-clp-field-samplers-2020`

###### 地下水样品冷却用外购水冰（`purchased_water_ice_for_sample_cooling`）

用于实际购入且用在可归属样品冷藏箱的水冰，包括有记录的补充。采用实测或已核实的领用质量、退回或期末存量。核实实验室、容器套装及承运方覆盖。现场自产冰采用实际用水和耗电，不另计外购冰。其他蓄冷用品按实际产品及使用周期另行表示。

- 选定流：地下水采样与运送用外购水冰
- 流属性/单位：质量 / kg
- 数量规则：归属的外购水冰千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_monitoring_preservation`
- 来源：`epa-groundwater-sampling-2025`；`epa-clp-field-samplers-2020`

#### 输出

##### 产品流

###### 已验收的监测服务（`reference_product`）

以具有书面验收依据的声明井次作为唯一定量参考。报告、修订版及各个样品容器不另计服务输出。

- 选定流：场地修复效果地下水监测服务
- 流属性/单位：物品数量 / item
- 数量规则：1 item
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes-2025`、`epa-groundwater-completion-2013`、`epa-monitoring-report-content-2016`

###### 移交用于分析的地下水样品（`groundwater_specimen`）

记录实际移交外部实验室的样品，以样品及交接编号识别。发生不同批次的实物交付或返还时分别记录。样品是为检测而移交的实物中间流，剩余样品去向按实际保管方追踪。

- 选定流：移交实验室分析的地下水样品
- 流属性/单位：体积 / L
- 数量规则：归属的已交外部实验室样品体积 L / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`occ-white-lake-plan-2004`、`taylor-monitoring-report-2011`

##### 废物流

###### 转入废物管理的监测井排水（`purge_water`）

记录实际收集并实体移交给有记录的废物管理服务方或场内处理单元的监测井排水。核验类别、跨界转移、接收方及处理或处置证据。留存数量和去向未明部分在残余物台账中追踪。

- 选定流：移交废物管理的地下水监测井排水
- 流属性/单位：体积 / L
- 数量规则：归属的已移交废物管理的井排水体积 L / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`taylor-monitoring-report-2011`、`epa-monitoring-footprint-2016`

###### 转入废物管理的设备去污清洗废水（`decon_washwater`）

当收集的设备清洗废水实际移交给有记录的废物管理服务方或场内处理单元时记录。兼容流合并运输时，保留各源头实测量并将对应份额关联至同一转移联单。

- 选定流：移交废物管理的监测设备去污清洗废水
- 流属性/单位：体积 / L
- 数量规则：归属的已移交废物管理的去污清洗废水体积 L / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`taylor-monitoring-report-2011`、`epa-monitoring-footprint-2016`

###### 废弃聚乙烯采样管（`spent_tubing`）

记录实际移交至有记录去向的废弃采样管、其状态和适用废物类别。采用实测质量，或依据实际管材牌号及尺寸核验库存证据。

- 选定流：废弃聚乙烯采样管
- 流属性/单位：质量 / kg
- 数量规则：归属的已移交废弃采样管质量 kg / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`occ-white-lake-plan-2004`、`epa-monitoring-footprint-2016`

##### 基本流

###### 监测汽油燃烧产生的化石源二氧化碳（`fossil_co2`）

仅纳入链接供应方尚未覆盖的实际可归属车辆及现场设备汽油燃烧。采用相容的化石源二氧化碳实测或使用适用因子及实测实际燃烧量。保留油品与化石碳基准。化石源和生物源部分核对至同一总量，不重复。

- 选定流：监测汽油燃烧排入大气的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的化石源二氧化碳大气排放质量 kg / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_monitoring_engine_activity`
- 来源：`epa-monitoring-footprint-2016`, `epa-mobile-ghg`, `epa-moves6-overview-2026`

###### 监测汽油燃烧排放的生物源二氧化碳（`monitoring_gasoline_biogenic_co2`）

仅用于有记录的汽油乙醇或其他生物来源组分，且有相容实际含碳基准。以不重叠的碳量和有证据的实际燃烧量，将化石及生物源部分核对至同一总排放量。 仅适用于相匹配的道路或现场设备及实际合格工况。

- 选定流：监测汽油燃烧排向空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气生物源二氧化碳千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_monitoring_engine_activity`
- 来源：`epa-mobile-ghg`；`ipcc-mobile-combustion-2006`

###### 监测汽油燃烧排放的甲烷（`monitoring_gasoline_ch4`）

采用源项专项甲烷测量数据，或采用与实际发动机、燃料和工况匹配的活动量及因子。尾气与非燃烧释放分开。 仅适用于相匹配的道路或现场设备及实际合格工况。

- 选定流：监测汽油燃烧排向空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气甲烷千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_monitoring_engine_activity`
- 来源：`epa-mobile-ghg`；`ipcc-mobile-combustion-2006`

###### 监测汽油燃烧排放的氧化亚氮（`monitoring_gasoline_n2o`）

采用源项专项氧化亚氮测量数据，或采用明确覆盖该发动机和工况的相容因子及活动量。MOVES 非道路结果不包含氧化亚氮。未覆盖的量保持待核。 仅适用于相匹配的道路或现场设备及实际合格工况。

- 选定流：监测汽油燃烧排向空气的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气氧化亚氮千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_monitoring_engine_activity`
- 来源：`epa-mobile-ghg`；`ipcc-mobile-combustion-2006`；`epa-moves6-overview-2026`

###### 监测汽油燃烧排放的一氧化碳（`monitoring_gasoline_co`）

采用涵盖实际发动机控制装置、冷态或暖态及负载的物种专项尾气证据。其他一氧化碳来源另计。 仅适用于相匹配的道路或现场设备及实际合格工况。

- 选定流：监测汽油燃烧排向空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气一氧化碳千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_monitoring_engine_activity`
- 来源：`epa-moves6-overview-2026`；`epa-nonroad-si-reports`

###### 监测汽油燃烧排放的以二氧化氮计的氮氧化物（`monitoring_gasoline_nox`）

仅用于有明确相容的二氧化氮当量质量基准的尾气氮氧化物合计值。不得据此代替单独的二氧化氮排放，也不得与同一尾气覆盖范围内的一氧化氮或二氧化氮相加。采用组分报告时，按实测或经核实的单独物种及互不重叠的范围列示。 仅适用于相匹配的道路或现场设备及实际合格工况。

- 选定流：监测汽油燃烧排向空气的以二氧化氮计的氮氧化物
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气以二氧化氮计的氮氧化物千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_monitoring_engine_activity`
- 来源：`epa-moves6-overview-2026`；`epa-nonroad-si-reports`

###### 监测汽油燃烧排放的二氧化硫（`monitoring_gasoline_so2`）

采用二氧化硫实测值，或采用实际燃料硫含量及具有证据的硫转化和控制覆盖相匹配的方法。燃料购入量或限值不能确定二氧化硫排放量。 仅适用于相匹配的道路或现场设备及实际合格工况。

- 选定流：监测汽油燃烧排向空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气二氧化硫千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_monitoring_engine_activity`
- 来源：`epa-moves6-overview-2026`；`epa-nonroad-si-reports`

###### 监测汽油燃烧排放的粒径不大于 2.5 微米的尾气颗粒物（`monitoring_gasoline_pm25`）

仅采用具有证据且相容的尾气 PM2.5 基准，包括方法规定的可过滤或可凝结覆盖。分开制动和轮胎磨损、再悬浮及其他颗粒源。不得重计包含关系的粒径或组分。 仅适用于相匹配的道路或现场设备及实际合格工况。

- 选定流：监测汽油燃烧排向空气的粒径不大于 2.5 微米的尾气颗粒物
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气粒径不大于 2.5 微米的尾气颗粒物千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_monitoring_engine_activity`
- 来源：`epa-moves6-overview-2026`；`epa-nonroad-si-reports`

###### 汽油蒸发排出的非甲烷挥发性有机物（`monitoring_gasoline_evaporative_nmvoc`）

仅用于已按相容非甲烷挥发性有机物定义定量的实际阶段归属汽油蒸发。匹配有记录的来源、燃料、通气或油箱控制，以及相关加油、停放或运行区间。将溢出或仍被截留的燃料质量与挥发质量分开。未解释的燃料库存损失不能作为蒸气排放。

- 选定流：汽油蒸发排向空气的非甲烷挥发性有机物
- 流属性/单位：质量 / kg
- 数量规则：归属的汽油蒸发非甲烷挥发性有机物千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_monitoring_engine_activity`
- 来源：`epa-moves6-overview-2026`；`epa-nonroad-si-reports`

###### 汽油尾气排出的非甲烷挥发性有机物（`monitoring_gasoline_exhaust_nmvoc`）

仅用于有证据的实测或匹配源项及工况的模型按相容 NMVOC 质量基准报告的尾气。THC 或 TOG 不得直接作为 NMVOC。已证实的单列组分与相应合计量可能重叠，须分开核对。

- 选定流：汽油尾气排向空气的非甲烷挥发性有机物
- 流属性/单位：质量 / kg
- 数量规则：归属的汽油尾气非甲烷挥发性有机物千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_monitoring_engine_activity`
- 来源：`epa-moves6-overview-2026`；`epa-nonroad-si-reports`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `attribute_direct_and_shared` | 出行、设备、快递和实验室活动 | 优先直接归属可识别的工作。按实测设备需求、适合该活动的设备或人员记录工时、托运载量及区段，或经核实的分析运行投入，将共享资源归属于实际引起资源耗用的井次与其他任务。共同报告工作按可证实的投入分摊。列明各分子份额并与计量、托运或服务方总量核对。 | `taylor-monitoring-report-2011`、`epa-monitoring-footprint-2016` |
| `retain_unsuccessful_effort` | 重试、无效工作和取消的井次 | 完成已验收井次所需的所有尝试均归属该井次。对所声明的闭合批组，同一合同范围内失败或取消的工作虽未产生合格井次，仍纳入分子。可分离的无关工作按记录归属。如单个被拒绝的井次暂缓处理，在项目对账中保留耗用及状态，并明确其后续报告位置。 | `taylor-monitoring-report-2011`、`epa-monitoring-report-content-2016` |
| `sole_service_output` | 服务、数据、样品及残余物 | 将工作投入归于监测服务。报告与结果作为验收证据。样品实物交接与残余物转移各自保持可追溯。监测服务不计入避免污染、避免修复或场地恢复的抵扣。 | `unsd-cpc3-notes-2025`、`epa-groundwater-completion-2013`、`epa-monitoring-footprint-2016` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_event_acceptance` | groundwater_monitoring | 合格井次台账及交付输出 | 授权工作单、有效计划及验收台账 | 场地、项目、井、离散层段、阶段、监测目标、计划井次编号和窗口、实际尝试日期和编号、地下水基质、所需分析物和质控、状态、验收签署人及依据 | 将授权和计划井次与报告或井次验收关联，利用来源记录核验所需结果覆盖和获准偏差。 | item | 每个计划井次、每次尝试及状态变化 | 从授权至验收或声明结案，标记截止时仍未关闭的工作 | 所识别场地内声明的监测井 | 每个井次键计入一次并保留所有处理状态，包括未获验收或暂缓的井次。 | 有效计划各版、完整尝试记录、已审核的结果及授权验收 |
| `cp_sample_custody` | groundwater_monitoring | 样品交接、物流与实验室活动 | 现场记录表、交接链、运输凭证及实验室数据包 | 井、层段、尝试及样品编号、现场和质控用途、采样日期时间、基质、容器及体积、有记录的保存、保管方及交接时间、托运质量方式和区段、实验室接收、方法、分析物、报告限、限定标记、质控状态和重试 | 经交接与转运匹配现场和实验室样品编号，记录服务方范围、分析投入、实验室与现场质控及使用限制。 | L、kg、km、item 及结果原单位 | 每个样品、每次交接、每件托运及每次实验室运行或重送 | 覆盖相关全部现场出行和实验室运行至井次决定，包括重复工作 | 指定井、场外交接区段及具名实验室 | 按原始样品、服务方及尝试分别归集实际转移与覆盖的分析，各计一次。采用明确权重分摊共享批次或托运。 | 现场记录表、样品交接单、快递与接收证据、实验室数据包及质量审核 |
| `cp_monitoring_resources` | groundwater_monitoring | 现场和报告工作所需资源 | 设备计量、出行记录、库存台账和服务方证据 | 工作单、尝试、设备编号及运行时间、计量读数、燃料消耗、出行距离、包装与采样管领退、用水领用、其他实际单项投入、共享活动及工时 | 将实际燃料、电力及物资领用与设备记录、行程和发票核对。核对共享活动记录及对应总量。 | kWh、L、km、kg、item 或实测活动单位 | 每次到场、每件托运、每个计量区间、每次库存变动或每张发票 | 从进场到数据审核、报告及相关返工 | 承包商现场工作、合同约定的支持工作及归属的报告工作 | 优先直接归属。对有记录的共享投入按对账后的活动份额分配，单独核算无关活动。 | 计量及校准或公用事业记录、出行与活动日志、盘点及供应方范围 |
| `cp_monitoring_residuals` | groundwater_monitoring | 残余物库存、转移、去向和有记录的排放 | 实物转移台账、废物记录、接收凭证及排放依据 | 来源尝试、物流与批次、体积或实测质量及单位、期初期末库存、容器及临时贮存、法定类别、转移时间、接收方与责任、去向证据或缺口、关联排放及受纳环境 | 将产生量和每次保管责任变更追踪至当前存量或有记录的去向。取得接收或排放证据，保留身份未知或量未确定的部分。 | L、kg 或原始计量基准 | 每次产生、盘点、交接、接收或排放 | 现场作业与废物管理持续至声明的截止时点，后续确认关联原批次 | 指定井、承包商经手环节及经证实的接收场地或受纳环境 | 采用可比单位按物流及批次各对账一次，分别记录中间实物转移与最终去向。 | 实测体积或质量、存量记录、转移联单、接收和去向证据，适用时提供许可或排放记录 |
| `cp_monitoring_engine_activity` | groundwater_monitoring | 现场汽油及监测设备工况、燃烧和非燃烧排放 | 车辆及设备日志、油料交付、库存与发动机记录、测量或模型及供应方范围 | 事件及尝试编号、行程与工况及启动或驻车、设备编号、道路车辆或发动机类别、功率及型号年份、控制装置、实际燃料品级和掺混及适用的硫含量、环境及运行工况、库存及未用退回和转运、燃烧量及损失和去向、实际尾气或加油和蒸发活动、直接与全使用区段 | 按事件工况、分摊及保管记录匹配真实设备及行程。分开道路、移动非道路和实际固定设备、燃料供应与直接排放。使燃料、控制及实际源项条件与方法覆盖相匹配。 | L、kg、km、h、kWh 及实际模型或测试单位 | 每次行程、班次、运行窗口及库存截点 | 归属现场活动及样品保管职责直至验收，复做关联同一井事件 | 仅限有记录的井事件行程及监测设备 | 每 1 item 参考流 | 表计及收货核对、设备年份与供方规格、方法及保管证据和互不重叠的作业覆盖 |
| `cp_monitoring_preservation` | groundwater_monitoring | 有记录的样品保存、冷却投入及残余物去向 | 方法及质量计划、采购和库存记录、包装及保管链、供应方范围 | 事件及样品编号，含质控与复做；基质及方法范围；供应物料及浓度或实物形态；领用及实际用量；退回及期初期末库存；现场制冰用水及电；冷藏箱或运输及归属比例；一次性或可重复使用的包装；融水或确认污染的去向；捆绑服务 | 采用供应或实际领用记录及相容量值。分开追踪保存、实际冷却和包装，归属样品及有记录的共用箱或运送。核对存放装置、库存与退回，核实运送、实验室、套装覆盖和物料真实去向。 | kg、L、kWh 或有记录的可重复使用包装单位 | 每次供应、领用及保管转移，适用时每班监测或每次运送 | 直至井事件首次验收，包括复测和归属延期工作 | 实际分配到该事件的现场样品、存储及物流供应方范围 | 每 1 item 参考流 | 物料规格及保管链、关联的存储及运单记录、有记录的实际范围、数量和去向 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_well_event_count` | reference_product | Q 为匹配范围内有首次验收证据的不同合格井次键数量。修订报告重复出现同一井次时也只计一次。场地报告可为其中逐一证实的井次提供依据。待定、失败、重复、分样、质控样品、未经授权豁免的缺项以及重试均不增加 Q。要求 Q 大于零。 | 授权井次台账, 采样及结果覆盖, 质控及有权方验收记录 | 以 item 表示的正整数 Q | `epa-groundwater-completion-2013`、`taylor-monitoring-report-2011`、`epa-monitoring-report-content-2016` |
| `monitoring_fuel_and_direct_emissions` | 道路及设备燃料、源项工况及直接排放 | 按实际品级将期初可用库存、收货及转入，与期末库存、未用退回及转出、有证据的燃烧及有独立证据的归属未燃烧损失核对。计量领用仅在扣除未用退回、排液、旁通与回流及其他非燃烧去向后证实等于燃烧量时才代表燃烧。使用品级相容的单位及有依据的体积或热值转换。仅上游燃料供应量为归属燃烧量加有证据的归属未燃烧损失，同一量只计一次。各项已核实围护、废物转交或环境去向单列。其他活动、剩余存量及未解释差额不计入已量化排放。采用物种实测质量，或将适用的源项及工况专用因子与实际相配活动量相乘。道路因子须匹配实际车类、型号年份、行程或使用条件、适用的启动与怠速、燃料及控制。对于移动点燃式及固定设备，使用经独立证据证实相容的发动机工况与源项方法。燃料型尾气因子采用实际燃烧量，距离、做功或时间因子采用有记录的相容活动量。化石源及生物源二氧化碳采用同一碳基准核对。将包括归属加油或驻车的汽油蒸气与尾气分开，用实测或方法专用的实际活动量，不以燃烧量假定蒸发份额。物种合计与相应单列组分同一覆盖的质量表示一次。仅纳入未由计入的设备、车辆或运送全使用数据集覆盖的上游供应及直接排放。 | 燃料库存与工况资料、实际设备或车辆源及控制、品级、方法及已核实归属、源项专项采样量或相容因子与活动量 | 未归一化归属供应升数、独立的实际燃烧量或相容活动量及按化合物或方法合计与非重叠路径列示的排放质量 | `epa-monitoring-footprint-2016`, `ipcc-mobile-combustion-2006`, `epa-mobile-ghg`, `epa-moves6-overview-2026`, `epa-nonroad-si-reports`, `epa-ap42-monitoring-stationary` |
| `monitoring_preservation_and_cooling` | 真实保存与调理 | 按有记录物料和供应方核对净供应、实际投入、未用退回和内部回用。独立供给的保存剂采用核实浓度及溶液质量，仅在有相容密度时由实测体积换算。冷却按已称重或核实的实际井事件用冰与补充量归属。可复用品按照各自库存和有记录的使用期核对。融水或使用后的容器按实际接收或留存记录，并单列污染事故实际去向。共用冷藏箱按有记录且存在因果联系的可比需求量分摊，例如实际冷却区间内占用容量。共用份额仅乘实测总量一次。链接的套装、实验室或运送已含保存或冷却时去重相应物料和作业。外购冰与前景实际耗水及计量耗电制成的冰分开。 | 实际方法、样品与运送归属、供方品级和核实的实物计量、库存及退回、适用时的制冰及能耗记录、已包含服务范围 | 按实际物料及计量单位列示的未归一化归属供应及单独的物料去向台账 | `epa-groundwater-sampling-2025`, `epa-clp-field-samplers-2020`, `epa-monitoring-footprint-2016` |
| `normalize_monitoring_inventory` | 所有非参考交换 | 将同一井次或匹配批组内各项实际交换的可归属数量除以 Q 一次。纳入返工、重采与可归属的被拒工作。使用有记录的兼容批组并核对全部未关闭或延后的投入。零已验收井次的范围不生成单位井次结果。 | Q, 范围内活动总量, 交接, 分配及去向台账 | 每 1 item 参考流对应的各项交换量及覆盖缺口披露 | `taylor-monitoring-report-2011`、`epa-monitoring-footprint-2016` |
| `reconcile_purge_fate` | purge_water、decon_washwater 及其他实物残余物 | 在可比计量基准上，将期初库存加产生量及有据退回量，与实际转移量、经核实的场内去向量和期末库存核对。明确标记计量差异或未知去向。将中间转移链接至原批次或有据拆分批次及实际核实的终点，同一去向的重复跨界不重复计为最终去向。 | 实测产生量, 库存及转移记录, 接收及去向决定, 差异记录 | 按不同物流分列的残余物平衡和已确认的转移、库存及未知去向 | `taylor-monitoring-report-2011`、`epa-monitoring-footprint-2016` |
| `quantify_direct_releases` | 有独立证据表明由服务造成的排放 | 发动机规则的源项专项原始尾气或蒸气排放直接采用一次。对独立证实的水体等服务排放，核实实际路径与环境介质，采用实测释放质量或把相配实际载流量与代表性物种浓度相乘，保持单位相容。液体浓度 mg/L 乘实际排放 L 后除以 1,000,000 得到千克。匹配样品、时段、分析覆盖和不确定性。单凭井中浓度、抽取量或清井液量不能确定环境排放。区分截留或转交液体、留存库存和初始场地污染及服务引起的实际环境释放。 | 活动量, 实际排放路径, 实测质量或兼容因子证据 | 按物质与受纳环境分列的排放质量及覆盖披露 | `epa-monitoring-footprint-2016` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_event_coverage` | 范围、验收与计数 | 核验计划版本、场地、井、阶段、井次标识、计划层段与分析物、现场与实验室质控及授权决定。分别保留已验收、拒绝、待定及重复状态。 | 计划、井及井次台账、井次报告证据及验收决定 |
| `dq_custody_and_results` | 现场、快递及分析记录 | 将每项必需结果追溯至对应的样品、层段、基质与获接受的分析数据包。依据决定所需的详细程度核查交接完整性、适用的保存时限和方法判据、空白与平行样、报告限和未检出限定标记。保留获准偏差及使用限制。 | 交接表单、实验室接收、仪器与分析质控记录、纠正措施及数据审核 |
| `dq_resource_and_residual_coverage` | 清单与下游链接 | 将工作覆盖与实物去向匹配至同一井次或批组。区分已证实无发生、未观察活动、留存物、未核实去向与估算量。可互操作发布前核实原生服务与交换流身份、兼容计量基准和服务方覆盖。 | 现场设备、交通、服务方及库存记录，转移及接收证据，原生身份及覆盖台账 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_existing_well_route` | 适用性与服务边界 | 核验一个已识别污染场地、既有指定井、有效的修复效果监测任务以及合法授权。核对实际服务范围与阶段。共享合同含主动修复、钻井或独立采购的实验室测试时，核对此类活动是否分列，并披露对其证据的依赖。 | `unsd-cpc3-notes-2025`、`epa-groundwater-completion-2013`、`occ-white-lake-plan-2004` |
| `validate_qualifying_event` | 参考服务及质量 | 核对计划井次、所需层段、地下水基质和分析物及质控要求是否匹配交接、实验室与决定记录，核验结果可用性与获准例外。拒绝无证据的验收主张，包括以报告提交、缺失井次结果或未经批准的质量例外代替验收证据。符合计划规定的带限定条件结果予以保留。 | `epa-groundwater-completion-2013`、`taylor-monitoring-report-2011`、`epa-monitoring-report-content-2016` |
| `validate_cohort_effort` | 分母与清单覆盖 | 用已验收唯一键核实正整数 Q，核对资源、测试、托运及报告的时间覆盖。依据任务台账检查重试与失败工作，并核验共享活动的实物分配。检查是否重复计入实验室及快递负担或链接数据集已覆盖的直接排放。 | `taylor-monitoring-report-2011`、`epa-monitoring-footprint-2016` |
| `validate_residual_fates` | 样品与废物交接或排放 | 核验样品与残余物的实物移动、归属数量、实际接收方及已知或未知去向。建模处理、最终处置或直接排放前核查证明文件。去向不全、数量缺失均应披露。样品分析结果和场地既有污染不得计为直接排放，除非有独立证据证明服务导致实际排放。 | `occ-white-lake-plan-2004`、`taylor-monitoring-report-2011`、`epa-monitoring-footprint-2016` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 按每 1 item 已验收修复效果地下水监测表示的前景单元过程清单，原生身份和证据核验完成后可作为匹配研究中符合限定条件的外部输入 |
| downstream_use | 依据交接与活动证据，将实际外包的实验室或运输范围及已核实的残余物去向链接至兼容的服务方数据集，并保留操作与验收背景。 |
| allowed_use | 当场地工作范围、井和层段覆盖、阶段、分析物与质量要求、验收节点和清单覆盖匹配时，表征或比较既有井地下水修复效果监测。 |
| excluded_use | 以瓶数、试验次数或体积除算整个监测批组，声称修复成功或污染去除，估算场地风险或污染存量，替代主动修复、一般水质监测或单独交付的检测服务 |
| required_metadata | 第 3 节限定信息、适用计划和验收资料、批组与失败工作、采样及物流路线、外包活动、残余物实际去向或未明状态 |
| required_quality_disclosure | 资源、服务方、方法、样品及质控覆盖，例外及可用性限制，计量不确定性、分配驱动量、身份未核实项以及残余物或排放证据缺口 |
| update_trigger | 对监测任务、修复阶段或目标、井或层段覆盖、井网或分析路线、分析物或质量要求、验收节点、清单覆盖或残余物去向作实质性变更 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，PDF 第 516 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=516) | 修复效果监测及相邻主动修复细类的分类证据 |
| epa-groundwater-completion-2013 | official_guidance | [美国环保署，地下水恢复治理完成评估指南，OSWER 9355.0-129，2013 年 11 月，第 2–4 页](https://semspub.epa.gov/work/HQ/168974.pdf) | 逐井及分层段证据、监测阶段与另行作出的修复完成决定 |
| occ-white-lake-plan-2004 | literature | [Earth Tech，Occidental Chemical Corporation 场地地下水监测计划，2004 年 1 月修订版，第 1.1、3.2.2、5.1.6–5.2 和 6 节，美国环保署档案](https://www.epa.gov/sites/default/files/2018-07/documents/2004_01_gw_monitoring_plan_for_occ.pdf) | 实际场地监测计划，包括修复目标、现场记录、排水体积、采样管和容器信息、样品交接、分析方法和报告 |
| taylor-monitoring-report-2011 | literature | [Ash Creek Associates，Taylor Lumber and Treating 超级基金场地 2011 年度修订版地下水监测报告，2011 年 9 月，第 2–3 节及附录 A–C，美国环保署档案](https://semspub.epa.gov/work/10/665480.pdf) | 实际场地监测、偏差、实验室数据包和质控、样品及快递记录、井排水和设备去污废水去向 |
| epa-monitoring-report-content-2016 | official_guidance | [美国环保署，环境场地管理最佳实践：地下水监测报告建议内容，EPA-542-F-16-005，2016 年 9 月，第 2–8 和 10 节](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P101C0HU.TXT) | 报告对场地、方法、数据呈现与质量、评价及支撑证据的要求 |
| epa-groundwater-field-1986 | official_guidance | [美国环保署，RCRA 地下水监测技术执法指南，OSWER-9950.1，第 4.3.1 和 4.6.1 节](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100ETFG.TXT) | 样品容器材料及去离子水用于质控的实例，实际种类及用量由场地计划和记录确定 |
| epa-monitoring-footprint-2016 | official_guidance | [美国环保署，绿色修复最佳管理实践：场地调查与环境监测，EPA 542-F-16-002，2016 年 9 月，第 1–4 页](https://www.epa.gov/system/files/documents/2022-04/gr_fact_sheet_si_and_em_2016.pdf) | 监测能耗、材料、运输、分析投入和残余物覆盖，案例数值不作为默认值 |
| ipcc-mobile-combustion-2006 | official_guidance | [IPCC《2006 年国家温室气体清单指南》第 2 卷第 3 章第 3.2.1 和 3.3.1 节](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | 按实际源项及活动基准给出道路和非道路温室气体方法。本 PCR 不选用默认因子。 |
| epa-mobile-ghg | official_guidance | [美国环保署，《移动燃烧源直接排放》，第 2.1–2.4 节及第 4 节](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | 道路及非道路二氧化碳、甲烷和氧化亚氮方法、生物源碳与实测活动，以及燃料购入与燃烧量对账。 |
| epa-moves6-overview-2026 | method_factor | [美国环保署，《MOVES6 概述》，EPA-420-R-26-005，表 1-1、第 3.1–3.3 和 4.1 节](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | 说明各模型的污染物与排放源覆盖，区分行驶、启动和怠速。非道路氧化亚氮须采用其他相容证据。不移用示例地区或车队的排放率。 |
| epa-nonroad-si-reports | method_factor | [美国环保署 MOVES 非道路技术报告，NR-010f、NR-012d、NR-013b](https://www.epa.gov/moves/moves-nonroad-technical-reports) | 用于对实际点燃式发动机尾气、蒸发与加油分别筛查。核实发动机类、因子及有机物定义适用性；不采用车队默认参数。 |
| epa-groundwater-sampling-2025 | official_guidance | [美国环保署第 4 区《地下水采样》LSASDPROC-301-R7，第 3.8–3.12 节](https://www.epa.gov/sites/default/files/2017-07/documents/groundwater_sampling301_af.r4.pdf) | 区分特定预加保存剂采样瓶、该情形下有证据的盐酸、冰冷却、质量控制及调查产生废物。以实际项目供给和方法记录确定适用范围。 |
| epa-clp-field-samplers-2020 | official_guidance | [美国环保署《合同实验室计划现场采样指南》样品运送包装，第 45 页](https://www.epa.gov/sites/default/files/2021-03/documents/samplers_guide_clp_guidance_for_field_samplers_november_2020.pdf) | 说明适用的样品运输记录和袋装水冰用途。区分承运与分析服务范围，不确定项目数量。 |
| epa-ap42-monitoring-stationary | method_factor | [美国环保署《AP-42》第 3.3 节，汽油及柴油工业发动机](https://www.epa.gov/system/files/documents/2025-04/c03s03_april2025.pdf) | 说明包括泵和发电机在内的不同工业汽油机用途。仅在实际固定式或明确相容的工况及因子覆盖有证据时采用。 |
