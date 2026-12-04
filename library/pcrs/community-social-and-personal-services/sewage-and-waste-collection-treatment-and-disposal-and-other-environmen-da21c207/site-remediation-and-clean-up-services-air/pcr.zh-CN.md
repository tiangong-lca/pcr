---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.site-remediation-and-clean-up-services-air
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 固定过滤系统运行实现的场址室外颗粒物空气修复

## 1. 范围与适用性

本方法适用于有偿运行与维护既有固定式干式过滤系统，在指定场址处理已经受到颗粒物污染的室外环境空气。须提供主管部门批准且注明日期的场址专项修复方案、标示污染场址的图件、目标空气颗粒物污染与该场址特定设施或事件的关联证据，以及适用的法律法规要求。进气中可能混有背景空气。城市污染热点名录、空气质量治理计划或设备例行开机，单独均不足以证明上述场址关联。委托方规定交付条件并验收实测运行批次。运行方负责作业，在有凭证的转移或批准的留存前保管废滤材。环境空气属于环境介质。合同服务量只计入符合条件的设备实测过流量。

CPC 3.0 涵盖落实经批准的场址空气修复方案且满足适用法定或监管要求的服务。本规则仅覆盖其中一条较窄的运行路线。排除室内或建筑空气修复、排放前的源头或尾气处理、仅抑尘或应急围控、仅监测、移动或个人暴露防护、仅安装或施工、土壤和水体修复，以及单独提供的场外废物处理。对另行承包的排除作业单独记账。

印度最高法院指示在康诺特广场和阿南德维哈尔开展试点。德里《经济调查》确认阿南德维哈尔项目位于公交总站。印度环境部门确认试点项目支出，德里污染控制委员会记录了康诺特广场运行维护相关支出及承接机构实际运行情况。印度理工学院孟买分校现场报告证明设备流量实测与颗粒物配对观测可采集。德里污染控制委员会报告环境空气改善效果不满意或未见成效。这些来源支持所述作业的存在和计量路线的可行性。具体场址关联、法定批准、处理成效和验收须由本前景场址及报告期记录证实。试点材料无法证明本规则认可的服务量，也不给出运行、捕集、消耗或暴露的默认因子。（india-supreme-court-hotspot-order-2020、delhi-economic-survey-environment-2025-26、india-moeffcc-outdoor-air-pilots-2024、delhi-dpcc-tower-outcomes-2023、iitb-outdoor-air-field-report-2023）

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.site-remediation-and-clean-up-services-air |
| classification_refs | 属于清单所列空气场址修复子类的较窄范围（unsd-cpc3-air-site-2025） |
| covered_products | 在经批准且与设施或事件关联的场址，受托运行和维护既有固定式干式颗粒物过滤系统，对已污染的室外环境空气进行处理 |
| excluded_products | 室内修复、源头或尾气控制、独立抑尘、围控或监测、移动暴露防护、施工及独立废物处理 |
| representative_product | 由场址实测运行批次提供并验收的固定式室外颗粒物空气修复服务 |
| production_route | 授权交接、处理计量和配对颗粒物核查、归属维护和残余物交接、签署服务验收 |
| market_state | 已验收的指定报告批次运行服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 获批方案下已验收的场址固定式室外颗粒物空气修复服务 |
| How much | 在声明处理边界、统一的空气体积条件下计量 1 m3 符合条件的环境空气所对应的服务 |
| How well | 签署验收的批次对同一目标颗粒物粒径分级满足获批方案和合同判据。处理设备进出口配对观测应在计及不确定性后证实正净捕集量，并证实计量空气经过核实的处理通路。 |
| How long or cycle | 针对同一场址、已装设备配置、判据和计量基准的一次明确报告批次，自运行授权至验收签署及残余物状态查明，包括关联的纠正作业 |
| reference_flow_link | `accepted_air_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的固定式室外颗粒物空气修复服务 |
| 参考流属性 | 体积 `93a60a56-a3c8-22da-a746-0800200c9a66` |
| 参考单位组 | 体积 `93a60a57-a3c8-12da-a746-0800200c9a66` |
| 参考单位 | m3 |
| 必需限定信息 | 批准的方案及审批机关和适用法律要求；场址图件及设施或事件关联证据；委托方、运行方和服务合同；既有设备和控制体编号；目标颗粒物粒径分级和签署判据；批次时段编号和时间基准；计量边界及温度、压力和干湿状态等体积条件；配对记录、校准和不确定性；排除体积或覆盖范围及原因；验收签字和残余物类别及交接或批准留存及去向；如规定或测得则提供独立的区域尺度结果 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| measure_qualified_volume | 参考产品 | 体积 `93a60a56-a3c8-22da-a746-0800200c9a66` | m3 | 在互不重叠的合格时段对经校准的实际处理流量积分。声明计量位置、持续时间、温度、压力和干湿基准。计算前使流量与浓度采用同一声明空气条件。保留原始读数、换算和不确定性。额定流量、运行时长或场址几何范围单独均不能确定体积。 |
| verify_particle_capture | 处理验收门槛 | 质量浓度 | mg/m3 | 对每个计入时段或经验证具有等效工况的实测分层，匹配目标粒径分级、进出口采样时窗以及流量与浓度基准。计及不确定性后须证实颗粒物净质量差为正，并满足方案和合同判据。解决泄漏、配对缺失及干扰夹带后方可计入。保持相互重叠的粒径分级独立。 |
| preserve_metered_energy | 实际用电 | 能量 | kWh, MJ | 保留电表实测 kWh，核对总表与分表。下游能量基准需要时按 1 kWh = 3.6 MJ 换算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已批准的场址方案，具有室外污染范围图、设施或事件关联证据及已移交运行的既有固定式干式过滤系统 |
| starting_condition_role | 授权移交运行维护时的场址物理、监管和合同条件 |
| product_classification_scope | 受托处理已污染的室外环境空气，直至实测服务批次签署验收 |
| recursive_input_rule | 重复通行和纠正处理归为内部作业，保留其负荷，并仅在唯一边界计入合格首次通过量。不得在另一计量点或工序购买或重复计入同一服务。该边界用于区分设备通行次数，不能据此辨别周围大气中独立的空气团。 |
| upstream_dataset_requirement | 按相符的记录连接用电、物料、可归属运输和已分配的资产负荷。研究范围包括下游废物处理时，仅连接一次有凭证的实际处理。 |
| disclosure | 披露审批和责任方、场址和计量边界、日期、目标及判据、验收和排除覆盖、计量与分配、交接和去向缺口以及独立的区域尺度发现。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_approval_and_start | 场址和运行授权 | 起点为既有系统有记录的交接，并具备主管部门批准的方案，其中规定了污染场址边界、有证据的设施或事件关联、目标颗粒物粒径分级和法定要求。仅纳入此范围内已进入室外环境的空气。将面向其他排放源、介质或区域背景的作业从合格合同范围分开。 | unsd-cpc3-air-site-2025, india-supreme-court-hotspot-order-2020, delhi-economic-survey-environment-2025-26 |
| boundary_operation_and_gate | 运行维护和验收 | 纳入巡检、过滤、计量和验收检测、归属待机、启动和失败作业、维护、耗材、分配的资产使用及截至批准留存或首次核实交接的残余物管理。授权委托方按适用条件签署，且运行方出具配对处理记录和残余物凭证后方可关闭批次。方案以区域尺度指标作为验收条件时，须另行取得证据并达到要求。 | unsd-cpc3-air-site-2025, delhi-dpcc-tower-outcomes-2023, iitb-outdoor-air-field-report-2023 |
| boundary_air_and_residual_fate | 空气界面和废物交接 | 环境空气进出观测用于处理成效核查。对有证据的运行所致新增逸散单独记账。将捕集颗粒物归入对应残余物流或实测库存。记录承运和接收方、首次交接及实际去向，且下游处理负荷仅关联一次。后续去向不明须标记为不完整。 | delhi-dpcc-tower-outcomes-2023, iitb-outdoor-air-field-report-2023 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| outdoor_filtration_operation | 固定式环境空气颗粒物过滤运行维护 | required | 既有设备、获批场址范围、实测批次和签署验收 | 过滤、验收计量、设备维护和残余物保管交接 | 1 m3 参考流 |

其他实际耗材、替换部件、包装、采购运输、废物流或直接排放分别建立原子交换行。区分实测为零、有凭证证明未发生及数量未知。维护、停机和行程记录支持归属判定，并须采集相应物理交换量。资本品清单须有部件、安装材料和设备资料支撑，包括可归属的实际土建基础及公用设施。披露取舍、缺口和未计量作业。公开案例无可移用的数量范围。

### 过程：固定式环境空气颗粒物过滤运行维护（`outdoor_filtration_operation`）

#### 输入

##### 产品流

###### 场址计量外购电力（`filtration_grid_electricity`）

纳入处理设备、可归属验收计量、待机和维护用电。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：核对总分电表、辅助用电及账单。记录电网区域、电压和归属于批次的产出与非产出时段。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`delhi-dpcc-tower-outcomes-2023`

###### 干式替换滤芯（`filtration_dry_element_in`）

记录实际使用的干式颗粒物滤芯，实际物理规格不同时分开记录。

- 选定流：干式颗粒物滤芯
- 流属性/单位：质量 / kg
- 数量规则：核对领用、未用退还、已装库存和分批实测的干滤芯质量。损耗周期跨批次时按有依据的库存或寿命记录归属，并结转余额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`iitb-outdoor-air-field-report-2023`

###### 已装风机使用（`filtration_fan_capital`）

计入已安装主风机的可归属份额。有证据时将不同资产部件分开核算。

- 选定流：固定式过滤系统风机
- 流属性/单位：件数 / item
- 数量规则：依据资产编号、使用动因和相同动因基准的总使用寿命计算所占资产比例。按替换实际边界记账，避免与整机数据集重复。
- 数值来源模式：前景计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`iitb-outdoor-air-field-report-2023`、`delhi-dpcc-tower-outcomes-2023`

#### 输出

##### 产品流

###### 已验收的空气修复服务（`accepted_air_service`）

在场址方案和验收条件下，已实测且符合条件的一立方米环境空气处理量构成一个服务参考量。

- 选定流：已验收的固定式室外颗粒物空气修复服务
- 流属性/单位：体积 / m3
- 数量规则：1 m3
- 数值来源模式：前景计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-air-site-2025`、`iitb-outdoor-air-field-report-2023`

##### 废物流

###### 废干式滤芯（`filtration_spent_dry_element`）

按实际规格、废物类别和交接记录记账。设备中留存或存放的废滤芯在运出前纳入期末库存。

- 选定流：废干式颗粒物滤芯
- 流属性/单位：质量 / kg
- 数量规则：采用联单或实测质量减对应包装皮重，保留水分基准和期初、期末库存。散装残余物、各独立分类废物流、运输和处理分别列行。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`iitb-outdoor-air-field-report-2023`

##### 基本流

###### 向室外空气新增逸散的细颗粒物（`filtration_fugitive_pm25`）

仅在有证据且未计入其他排放时，记录滤材搬运或其他归属作业造成的新增 PM2.5 向室外空气逸散。

- 选定流：排向室外空气的细颗粒物（PM2.5）
- 流属性/单位：质量 / kg
- 数量规则：记录新增排放质量、来源、粒径分级、受纳环境、时段、方法和不确定性。环境浓度和原样通过的颗粒物记入处理质量核查台账。其他实际排放单独列行并防止粒径分级重叠。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`iitb-outdoor-air-field-report-2023`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| direct_site_attribution | 运行负荷 | 优先按设备、计量点、作业包或交接细分。超出规格、旁路、待机和纠正工作负荷归入相应服务，包括其余部分已交付批次的失败尝试。完全未获验收的批次单独记录负荷，无归一化产出。 | delhi-dpcc-tower-outcomes-2023, iitb-outdoor-air-field-report-2023 |
| allocate_actual_shared_use | 共享运行与资产 | 公用负荷采用直接计量或实测因果物理动因，例如在负载可比的条件下记录按职责计量的设备使用时间。耐用资产以批次归属运行量或损耗除以同基准下有证据的总可用寿命。记录用量、分母、来源、待机和替换处理及不确定性，并核对各份额。重大份额未解决时标记为覆盖不完整。 | delhi-dpcc-tower-outcomes-2023, iitb-outdoor-air-field-report-2023 |
| no_ambient_credit | 服务、残余物和场址结果 | 负荷归于已验收服务。处理后的环境空气和废滤芯不属于可销售共产品。分别记录捕集质量、实际处置及独立场址结果。重复通行或旁路、避免排放、替代供气或健康效益均不计抵扣。 | unsd-cpc3-air-site-2025, delhi-dpcc-tower-outcomes-2023, iitb-outdoor-air-field-report-2023 |

## 8. 前景数据采集、计算与质量规则

按场址、系统、配置、合同、批次和互不重叠的时段或工单关联证据。保留原值、拒收、纠正、签署和可追溯信息。交换行引用方法证据，下列采集协议规定实际场址记录。将协议与原生交换关联前，应核实该交换标识和流属性。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_air_plan_acceptance | outdoor_filtration_operation | 场址资格与委托方验收 | 获批方案和签署的结项记录 | 场址编号和图件版本、审批及法律条款、设施或事件证据、目标和判据、合同职责及工单、批次号、签署与例外 | 将注明日期的审批、基线和场址归因与运行方及委托方签署记录关联，按批准和合同要求对照实际结果。 | 文件、时间戳 | 起始、变更和结项 | 自批准至纠正及验收完成 | 指定污染场址、系统和责任方 | 每批保留一份适用审批版本和确认签署的验收，留存作废版本。 | 主管部门记录、责任签署、边界图及可追溯审批条款 |
| cp_air_flow_and_path | outdoor_filtration_operation | 实测过流与排除量 | 校准流量及状态记录 | 时间戳、持续时间、进出流量、仪表号、物理通路、空气条件、旁路、重复通行证据、停机、不确定性和排除项 | 在声明设备边界实测流量，核对设备各位置的进气、出气、偏离路径和重复流量。记录缺口，不使用额定流量补值。 | m3/h、h、m3 和空气条件 | 每计量时段和状态变化 | 全批时段，包括未通过和未观测时段 | 声明的设备边界和核实通路 | 只加总相异的合格首次通过量，保留未获认可的流量和证据覆盖率。 | 校准记录、同步时钟、通路与读数核对及覆盖检查 |
| cp_air_particle_pairs | outdoor_filtration_operation | 颗粒物分级与成效门槛 | 配对一手观测 | 样本编号和窗口、配置、目标粒径分级、进出浓度与流量、条件、检出限、失效、不确定性及签署判据 | 在有代表性的进出位置采用可比且校准的方法。获批方案记载等效条件及覆盖时才可延用实测分层。 | mg/m3、m3/h、h | 与计入时段或经验证的代表性实测分层同期 | 提交验收的批次及实际有覆盖的工况 | 设备相关的进出位置 | 采用同一条件评估各时段或有依据分层，标记部分覆盖并排除不确定结果。 | 原始配对观测、方法和校准、检出与不确定性处理及签署判据 |
| cp_air_utilities_assets | outdoor_filtration_operation | 用电、部件、资产和运输 | 表计、发票及作业记录 | 不重叠用电时段、供应和电压、配件领用退回、库存、资产编号和材料及寿命、使用职责、归属行程和基准 | 对照班次和工单核对总表和分表、实物领用退回、安装和更换的资产，以及有记录行程。 | kWh、kg、item、h 及实际运输单位 | 每计量时段、领用、行程或工单 | 整个批次和相关资产或耗材使用寿命 | 指定系统和界定的共享辅助边界 | 汇总直接和辅助负荷，包括失败和待机作业。分配有依据的共享份额。 | 表计、发票、工单、库存和资产台账及分配证据 |
| cp_air_residual_custody | outdoor_filtration_operation | 负载滤材、库存、交接和实际排放 | 称量、库存、联单及排放记录 | 滤芯或残余物编号及分类、毛重皮重和水分、来源时段、期初收入运出和期末库存、排放、运行方承运方接收方及处理证明 | 分类称量或核实装载重量。跟踪交接或批准留存，另行记录新增排放和不确定性。取得处理凭证或标记去向待核。 | kg 及交接证据 | 每次换滤芯、排放、盘点或交接 | 期初至期末库存和关联收货或后续记录 | 场址保管边界、首次接收方及关联去向 | 按物流核对独立质量及交接。保留未闭合质量与下游去向。 | 校准称量、特征判定、注明日期的交接和库存、处理回执和排放证据 |
| cp_air_site_outcome | outdoor_filtration_operation | 单独的区域尺度结果 | 有授权的场址评估 | 区域与时段、监测位置、基线或对照、干扰因素、不确定性和评估结论 | 实测或获批方案要求时保留独立评估，另行记录区域指标及主管部门或委托方决定。 | 记录的浓度或获批指标 | 评估及决定时 | 与真实批次关联的方案评估窗口 | 指定评估区域 | 按评估期独立报告，不转作设备体积、捕集量或生命周期影响抵扣。 | 一手监测、包含不利或不确定结果的解释以及适用方案 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| air_check_net_capture | accepted_air_service | 在规定的同一空气条件和质量单位下，配对目标分级浓度乘对应流量按时间积分，计算进口质量减出口质量。解决旁路、泄漏、夹带和不确定性。每个时段或有依据的分层，在计及不确定性后应达到正净捕集且符合判据。设备平衡作为成效证据，另核对滤材负载和损失。 | cp_air_flow_and_path, cp_air_particle_pairs, cp_air_plan_acceptance, cp_air_residual_custody | 各实测时段或有依据分层的设备处理判定及不确定性 | iitb-outdoor-air-field-report-2023, unsd-cpc3-air-site-2025 |
| air_sum_accepted_volume | accepted_air_service | V 为各互不重叠且经核实首次通行时段的实际处理流量乘时长之和，各时段须通过处理门槛和签署验收。排除旁路、已知内部回流和重复通行。能够分开时排除有凭证的受影响份额，否则排除整个时段。保留排除项和未知覆盖及原因。 | cp_air_flow_and_path, cp_air_particle_pairs, cp_air_plan_acceptance | 统一声明空气条件下以 m3 计的 V | unsd-cpc3-air-site-2025, iitb-outdoor-air-field-report-2023 |
| air_reconcile_media_balance | filtration_dry_element_in, filtration_spent_dry_element, filtration_fugitive_pm25 | 将期初库存、领入和实测增加量与转移、排放及期末库存核对。已装和存放量分别计入期末库存。保持可比水分基准和颗粒物类别。实测时区分滤芯基材、滞留负载、散装残余物及排放。各最终去向仅关联一次，保留平衡缺口。 | cp_air_residual_custody, cp_air_utilities_assets, cp_air_particle_pairs | 分物流的库存、逸散排放与交接台账 | iitb-outdoor-air-field-report-2023, delhi-dpcc-tower-outcomes-2023 |
| air_normalize_exchange | 所有清单行 | 按记录单位将批次归属物理交换量除以 V，得到每 1 m3 已验收服务的交换量。分子分母的场址、批次、验收和覆盖一致，且纳入归属失败作业和共享负荷。V 为零、未知或不合格时不得报告归一化产出。 | cp_air_plan_acceptance, cp_air_flow_and_path, cp_air_utilities_assets, cp_air_residual_custody | 每 1 m3 参考流的交换量 | iitb-outdoor-air-field-report-2023, delhi-dpcc-tower-outcomes-2023 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| air_approval_traceability | 资格和验收 | 为同一委托方和批次证实设施或事件关联、法律和场址范围以及适用验收判据。 | 获批方案和图件、污染归因、服务合同和可验证签字 |
| air_time_and_conditions | 流量和配对颗粒物 | 确定校准、时间对齐、匹配粒径分级、统一空气条件和不确定性。保留重复通行、旁路、缺失及不利结果。 | 同步原始流量、配对观测、校准及排除记录 |
| air_custody_completeness | 物理清单 | 核实重大用电、物料、已分配资产、残余物分类和交接、库存及去向证据，标记缺漏交换和未知去向。 | 账单、工单、资产台账、校准称量及承运、收货与处理资料 |
| air_site_outcome_separation | 声明和验收 | 区域尺度达标、局限和不利发现须与设备成效分别记录，适用时说明对验收的影响。 | 场址评估或可得性记录，以及批准方案与合同 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_air_eligibility | 适用性和限定信息 | 经批准的场址修复方案、设施或事件关联、室外环境空气通路、目标分级或法定和合同验收证据缺失或未解决时，不得确认服务产出。核实授权签署涵盖同一场址、系统和批次。 | unsd-cpc3-air-site-2025, india-supreme-court-hotspot-order-2020, delhi-dpcc-tower-outcomes-2023 |
| validate_air_volume_and_performance | 批次与计量 | V 排除重叠时段、已知重复和旁路、未解决通路或粒径分级、非正或不确定处理成效、未签署或超规格时段及配对观测缺失时段。核对体积、单位和覆盖。无合格 V 剩余或批次验收不通过时，不得报告产出。 | iitb-outdoor-air-field-report-2023, delhi-dpcc-tower-outcomes-2023 |
| validate_air_custody_and_coverage | 残余物与清单 | 必须识别废物类别并取得批准留存或首次核实收货的合格交接凭证。分类或交接缺失时不计受影响服务产出。对后续去向不全或重大投入和资产份额未覆盖进行标记，披露未计量排放，并禁止声称数据集完整。每项原生交换须核实标识和兼容属性。 | iitb-outdoor-air-field-report-2023, delhi-dpcc-tower-outcomes-2023 |
| validate_air_no_benefit_equivalence | 声明和复用 | 环境 AQI、处理体积、模型影响半径、运行时长、单独的浓度差和购买的处理能力均不能用于申报污染物清除量、场址修复、避免排放或人群效益。单独报告区域结果，包括失败或结论不明。方案要求的区域门槛未达到时不得验收。 | delhi-dpcc-tower-outcomes-2023, iitb-outdoor-air-field-report-2023 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 经独立方法和数据集审查后，合格场址运行维护批次可用作 secondary_dataset 或 background_dataset |
| downstream_use | 对指定场址、目标粒径分级和验收条件，采用声明空气体积基准下每 1 m3 的服务交换 |
| allowed_use | 对可比的受托固定式环境空气颗粒物过滤开展 LCA，并明确比较方案、场址、验收、电力、资产及废物边界 |
| excluded_use | 排放清除或避免负荷抵扣、环境浓度或暴露建模、场址修复声明、替代源头控制、室内修复或区域治理成效 |
| required_metadata | 参考流限定信息、方案及合同证据、时段及通路边界、计量和配对采样基准、范围、负荷、分配及去向关联 |
| required_quality_disclosure | 验收与排除覆盖、不确定性、未计量作业和排放、分配和缺口、交接及去向、独立场址发现和可转用限制 |
| update_trigger | 场址关联、方案、目标、判据、设施、计量通路或换算基准、供应和分配、残余物类别或去向、验收或区域结果变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-air-site-2025 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 516 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=516) | 获批场址空气修复和相邻场址修复服务的分类边界。 |
| india-supreme-court-hotspot-order-2020 | official_guidance | [印度最高法院，M.C. Mehta 诉印度联邦案，2020 年 1 月 13 日命令，第 4 页第 (iv)–(v) 项](https://api.sci.gov.in/supremecourt/1985/63998/63998_1985_3_1501_19445_Order_13-Jan-2020.pdf#page=4) | 官方污染热点背景和两个场址试点指令。 |
| delhi-economic-survey-environment-2025-26 | official_guidance | [德里规划部门，《德里经济调查 2025–26》，环境问题，第 2.11 节](https://delhiplanning.delhi.gov.in/sites/default/files/Planning/8_chapter_8_environment_concerns.pdf) | 阿南德维哈尔公交总站选址和有限的区域尺度改善。 |
| india-moeffcc-outdoor-air-pilots-2024 | official_guidance | [印度环境、森林和气候变化部，人民院答复《空气污染控制创新方法》，2024 年 7 月 29 日，附件一](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2038298&lang=2&reg=48) | 试点路线、承接主体及实际项目支出的官方确认。 |
| delhi-dpcc-tower-outcomes-2023 | official_guidance | [德里污染控制委员会，提交国家绿色法庭 2023 年第 663 号案报告，2023 年 11 月 8 日，卷页 387–391，第 5、7 节](https://www.greentribunal.gov.in/sites/default/files/news_updates/REPORT%20BY%20DPCC%20IN%20OA%20NO.663%20of%202023%20In%20re%20News%20item%20published%20in%20Indian%20Express%20dated%2007.10.2023%20titled%20GRAP%20Stage%201%20kicks%20in%20as%20air%20quality%20dips%20to%20poor%2C%20condition%20likely%20....pdf) | 康诺特广场实际运行维护与电力支出、运行机构及室外环境空气改善不足或无效的结果。 |
| iitb-outdoor-air-field-report-2023 | literature | [印度理工学院孟买分校，康诺特广场室外空气净化现场最终报告，2023 年 10 月 5 日，德里政府向 2023 年第 663 号案提交的报告，前言及第 4.1–4.2 节，报告第 72–87 页](https://www.greentribunal.gov.in/sites/default/files/news_updates/REPORT%20BY%20GNCTD%20IN%20OA%20NO.663%20of%202023%20In%20re%20%20News%20item%20published%20in%20Indian%20Express%20dated%2007.10.2023%20titled%20GRAP%20Stage%201%20kicks%20in%20as%20air%20quality%20dips%20to%20poor%2C%20condition%20likely%20....pdf) | 实际协议、流量、配对颗粒物观测及滤材负载等可采集前景字段。 |
