---
pcr_id: pcr.business-and-production-services.support-services.security-systems-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 既有非住宅建筑火灾报警远程监测服务

## 1. 范围与适用性

本规则用于核算一栋已配备设备的非住宅建筑，一期已完成并核对的常规合同火灾报警远程监测服务的环境清单。提供方按期提供服务，接收方验收有记录的当期覆盖。根据合同和接收方核对记录确定服务范围与验收时长汇总值。分别保留提供方可归属用量、共用资源归属及外购覆盖范围的追溯依据。

布卢明顿市公用事业部门的历史应付账款记录显示，该部门向独立商业提供方 Koorsen Fire & Security, Inc. 支付了 2020 年一期已完成的火灾报警监测服务款项。账目单列了有明确服务期间的监测，并与其他工作分开。该记录可确认购买方和提供方，佐证历史供给计费并支付。清单所需的合同约定、验收时长、性能门槛和实物量仍需分别取证。ADT Inc. 的 2018 年和 Integrated Alarm Services Group 的 2004 年申报文件分别佐证实际持续供应的监测服务，并区分安装和设备销售。两家企业的申报资料为其他提供方的市场背景证据。

CPC 3.0 子类 85230 涵盖安防系统服务，包括对既有报警系统的监测及维护。本规则的适用范围较窄，仅覆盖符合所述条件的常规火灾报警远程监测。排除独立供应的安装、设备销售、维护、其他监测服务、守卫、咨询和实际应急响应。只有确属监测所需且可归属的设备或维护才作为提供方资源投入，依据实际有证据的范围计入一次。仅用去标识化的环境用量汇总值和经核对的覆盖时长记载本服务。公开清单不纳入设施标识及运行记录。

## 2. 产品类别标识

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.security-systems-services |
| classification_refs | CPC 3.0 85230 安防系统服务，适用范围较窄 |
| covered_products | 一栋已配备设备的非住宅建筑中，一期实际交付且已验收的合同火灾报警远程监测服务 |
| excluded_products | 设备销售及安装、独立维护、其他监测、守卫、咨询和实际应急响应 |
| representative_product | 一栋非住宅建筑的一期已核对常规火灾报警远程监测服务 |
| production_route | 记录合同范围及提供方边界、按期提供覆盖、核对符合条件的交付汇总及记录验收 |
| market_state | 已实际交付服务期间，具有接收方验收及覆盖核对记录 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为一栋已配备设备的非住宅建筑实际交付并验收的常规火灾报警远程监测服务 |
| How much | 一期独立且经接收方验收的服务，声明正值汇总时长 |
| How well | 合同范围及期间记录指向一栋符合条件的建筑，并涵盖指定接收方对已验收服务时长汇总值的核对 |
| How long or cycle | 声明并核对的合同报告期间。可归属的结项工作即使在报告期间之后登记，也需要量化和披露。 |
| reference_flow_link | `accepted_monitoring_period` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的非住宅建筑火灾报警监测服务期 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 在授权访问范围内保留的合同和期间记录索引; 单栋建筑的一般类别; 提供方及指定接收方角色; 常规火灾报警远程监测范围; 合同、实际交付及验收时长汇总值与覆盖比例; 验收及核对依据; 提供方和外购覆盖边界; 重大清单缺口及分配基准 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_period` | accepted_monitoring_period | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 对单栋建筑的每个独立且具有记录的已验收服务期间计一期。依据合同范围及验收时长汇总值，去除重复发票和抵扣记录并核对交叠覆盖。 |
| `measure_coverage` | accepted_monitoring_period, purchased_monitoring | 时间 | h | 记录同一期间同一范围的合同小时数 C、有证据的合格交付小时数 D 及接收方验收小时数 A。计入的期间须满足 0 < A ≤ D ≤ C。报告 A 除以 C 的比例。按兼容的供应方基准单独记录外购服务小时数。 |
| `measure_power` | monitoring_electricity, reconciliation_electricity | 能量 | kWh | 使用表计电量或实测负荷及其匹配用时的汇总值。核对资源计量期间和覆盖用途，避免重复计入供应方或电表的覆盖范围。 |
| `measure_asset_share` | provider_computer_share | 物品数量 | Item(s) | 将实际可归属的使用量与有证据且为正值的寿命期使用量按相同物理基准计算制造当量份额。资产当量和已验收服务期数量分别记录。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已配备设备的非住宅建筑，其常规火灾报警远程监测合同已生效且具有明确报告期间 |
| starting_condition_role | foreground_start |
| product_classification_scope | 可归属的持续供应和期间核对，直至有证据的验收 |
| recursive_input_rule | 单独供应且范围明确的服务只关联一次。关联数据集前划分供应方和主提供方范围，每项资源及每个已验收期间各计一次。 |
| upstream_dataset_requirement | 外购服务能力、电力和重大资产采用时间、供应区域、供应范围及单位匹配的清单。核实各关联数据集已包含的供应方资源。 |
| disclosure | 披露合同、实际交付及验收时长汇总值、验收依据、可归属的提供方和供应方边界、分配驱动量、资源不确定性及重大缺口，省略运行记录及识别信息。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_roles` | provide_coverage | 纳入持续的合同覆盖及提供方为该供给开展的可归属工作。若部分服务由另一提供方供应，核实其范围并将其清单与直接资源分开。将建筑运营及独立供应的设备、维护和其他服务单列。 | `unsd-cpc3-85230` `bloomington-ap-2020` `adt-10k-2018` `iasg-10k-2004` |
| `boundary_capacity` | provide_coverage | 纳入已证实用于或留供符合条件的监测服务的资源，包括确属服务所需的可归属设备或维护。接收方核对并缩短验收期间时，纳入实际用于或留供该案例的资源。另列归属其他活动的资源。 | `ghgp-product-standard` |
| `boundary_closeout` | reconcile_period | 纳入可归属的期间核对、验收材料整理及结项。实际应急响应及后续单独供应的活动处于边界外。 | `bloomington-ap-2020` `ghgp-product-standard` |
| `boundary_disclosure` | 全过程 | 环境活动和覆盖数据仅发布去标识化的汇总值。仅纳入复核环境计算所需的资源类型、交付汇总依据及背景限定信息。 | `ghgp-product-standard` |

## 6. 过程清单结构

如有重大影响，还应逐项记录提供方实际使用的公用资源、托管服务、不可分割的维护交换、其他资产类别与废物处理，并提供实际单位、范围和采集记录。将已涵盖提供方投入的托管或供应方能力作为外购服务建模。建筑所有方基础设施和独立供应的安装在提供方边界外。支付金额和计费条目数属于合同证据，不用作实物交换量。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| provide_coverage | 提供常规合同监测覆盖 | required | 在符合条件的建筑的合同期间内，涵盖可归属的直接及外购覆盖 | 提供常规合同规定的周期性监测服务 | 每 accepted_monitoring_period |
| reconcile_period | 核对并结清服务期间 | required | 直至完成证据核对及接收方对符合条件期间的验收 | 确定验收的范围及时长，含汇总调整 | accepted_monitoring_period |

### 过程：提供常规合同监测覆盖（`provide_coverage`）

#### 输入

##### 产品流

###### 提供常规服务的用电（`monitoring_electricity`）

计入直接提供监测服务及留供该服务的专用资源的可归属电量汇总值。核对场所和设备电表的覆盖边界，剔除供应方清单已包含的电力负荷。

- 选定流：提供方场所接收的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 cp_monitoring_power 使用可归属的表计 kWh，或用实测功率乘匹配的汇总小时数。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_monitoring_power`
- 来源：`ghgp-product-standard`

###### 单独外购的监测覆盖（`purchased_monitoring`）

提供方记录能够证实上游单独合同供应的常规火灾报警远程监测部分的范围，且关联清单使用相同服务小时基准时，纳入该服务。核对其已包含的资源及最终验收产出。

- 选定流：覆盖同一建筑的外购火灾报警远程监测
- 流属性/单位：服务时长 / h
- 数量规则：按 cp_purchased_coverage 使用独立记录、可归属的供应服务小时数。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_purchased_coverage`
- 来源：`iasg-10k-2004` `ghgp-product-standard`

###### 提供方计算机制造份额（`provider_computer_share`）

在贡献重大且有证据时，纳入提供方为本服务使用的通用计算机制造份额。使用经核实的用量汇总记录及兼容制造清单。划分与上游服务清单重复的资产范围。

- 选定流：提供方通用计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按 cp_computer_share 以可归属实际使用量除以相同物理基准下有证据的寿命期使用量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_computer_share`
- 来源：`ghgp-product-standard`

### 过程：核对并结清服务期间（`reconcile_period`）

#### 输入

##### 产品流

###### 期间核对用电（`reconciliation_electricity`）

在实测或有证据的分配可以将其单列时，记录可归属于期间核对及验收材料整理的电量。区分已归属给监测服务提供的用电。

- 选定流：提供方核对场所接收的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 cp_closeout_power 使用可归属的表计 kWh，或用实测功率乘匹配的汇总小时数。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_closeout_power`
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 已验收的常规监测期（`accepted_monitoring_period`）

指定建筑及期间的符合条件时长经接收方验收后，仅计一个独立案例。接收方验收缩短后的时长时，可将经调整的服务期按单独声明的期间纳入。须明确其验收时长汇总值。

- 选定流：已验收的非住宅建筑火灾报警监测服务期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_accepted_period`
- 来源：`unsd-cpc3-85230` `bloomington-ap-2020`

## 7. 分配与联产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_subdivide` | 直接及外购活动 | 按实际提供方、范围及资源细分。先直接归属专用交换，再核对直接与外购资源。同一外购服务即便双方都有交付记录，也只关联一次。 | `adt-10k-2018` `iasg-10k-2004` `ghgp-product-standard` |
| `allocate_shared` | 共用资源 | 依据有记录的因果物理驱动量分配实测共用资源，例如，以可归属资源小时汇总值除以所有覆盖用途的实证驱动量总值。只有证据表明可比覆盖需要相当资源时，才可采用可比覆盖的小时汇总值。资源要求存在重大差异的用途应单独核算。 | `ghgp-product-standard` |
| `allocate_adjustment` | 验收调整及可归属的预留资源 | 验收时长减少时，仍保留实际用于或留供该案例的专用消费和相应共用消费。已验收用途与其他用途之间的分配依据实际资源证据。验收时长与合同时长的比例、费用和抵扣金额不作为清单分配依据。 | `bloomington-ap-2020` `adt-10k-2018` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

核对合同范围、实际交付时长汇总值和接收方验收。只有记录能证明相应的验收时长变化时，才根据财务调整改变覆盖时长。验收、时长或唯一性尚未确定时暂不报告产出计数。记录证实没有任何已验收覆盖时，报告零项合格产出。对于案例组，声明案例总体与资源归属边界，只对验收时长相同、服务及供应范围可比的已验收期间取平均。另行披露重大的未分配工作及未决案例。对具体记录与标识仅保留授权访问，发布去标识化的汇总值。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_monitoring_power | provide_coverage | monitoring_electricity | 电表及资产使用的汇总记录 | 电表记录索引、用电汇总值或实测负荷及用时、直接及共用范围、供应重叠 | 将实测资源边界与实际供给匹配，并对共用资源使用有证据的份额 | kWh | 每个资源报告期间 | 合同案例的资源期间 | 提供方供电区域 | 每声明的参考流 | 电表或实测负荷记录、匹配时长及有记录的共用用途分母 |
| cp_purchased_coverage | provide_coverage | purchased_monitoring | 供应方覆盖核对及清单边界 | 有明确边界的供应覆盖记录、服务小时汇总值、清单覆盖以及单独包含的资源 | 核实实际供应小时，匹配同一物理范围并核对重复的投入覆盖 | h | 每次供应核对 | 实际可归属的供应服务期间 | 供应区域及资源边界 | 每声明的参考流 | 供应方履行记录及兼容的上游清单 |
| cp_computer_share | provide_coverage | provider_computer_share | 资产使用及寿命期汇总记录 | 可归属使用汇总值、相同物理基准的实证寿命期使用量、资产供应及重叠 | 将符合条件的使用量与记录的寿命期和关联制造清单匹配，剔除重复资产 | Item(s) | 每次资源核对 | 案例实际使用及有依据的寿命期使用 | 提供方资产边界 | 每声明的参考流 | 可归属及寿命期使用记录和兼容制造清单 |
| cp_closeout_power | reconcile_period | reconciliation_electricity | 电表及使用的汇总记录 | 电量汇总值或实测负荷及用时、可归属结项范围、共用及重叠 | 将结项电量与提供服务的电量核对，仅单独归属有证据的负荷 | kWh | 每个结项报告期间 | 实际可归属的结项期间 | 提供方供电区域 | 每声明的参考流 | 实物资源记录及范围核对 |
| cp_accepted_period | reconcile_period | accepted_monitoring_period | 合同证据及接收方核对 | 去识别案例标识、单栋符合条件的建筑类别、合同、合格交付和验收小时汇总值、提供方及接收方角色、调整及验收凭据 | 核实接收方验收了实际交付范围及正值汇总时长。符合条件的期间只计一次，核对重复或相关财务条目。 | Item(s) | 每个服务期结项 | 合同报告期间及可归属验收工作 | 去标识化的设施类别及提供方边界 | 每声明的参考流 | 证明汇总范围及时长的相匹配合同、供应及接收方验收记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calculate_accepted_period` | accepted_monitoring_period | 根据 cp_accepted_period 在同一期间及范围确定以小时计的 C、D 和 A。合格产出须满足 C > 0 且 0 < A ≤ D ≤ C。报告 F = A / C，按声明时长 A 对一个独立的已验收服务期计 1 Item(s)。验收为零小时时产出计零。区分验收未知与已证实无验收。 | 合同范围、交付与验收时长汇总值和核对凭据 | 汇总时长 A、覆盖比例 F 和符合条件的期间计数 | `bloomington-ap-2020` `adt-10k-2018` |
| `calculate_electricity` | monitoring_electricity, reconciliation_electricity | 汇总相互排斥的可归属表计量。若使用实测功率，用实测 kW 乘对应的汇总小时数。对共用电力，将有证据的物理分配份额用于未重复计算的共用 kWh。 | cp_monitoring_power、cp_closeout_power 及物理分配证据 | 各提供方和供电来源的可归属 kWh | `ghgp-product-standard` |
| `calculate_asset_share` | provider_computer_share | 对每项纳入资产，用可归属使用量除以相同基准下经验证且为正值的寿命期使用量，汇总兼容的制造当量份额。 | cp_computer_share 及关联制造清单 | 提供方计算机可归属当量 Item(s) | `ghgp-product-standard` |
| `normalize_inventory` | 所有清单行 | 各项单独核对的交换总量除以匹配的不同合格验收期间的正计数。单个已验收案例的分母为一，只合并已结项案例组内可比的期间。 | 经核实的交换总量及 cp_accepted_period 的合格期间计数 | 每声明参考流的可归属交换量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_delivery` | accepted_monitoring_period | 区分约定、实际交付及接收方验收的覆盖。依据记录核对服务期间、调整、客户和提供方范围。仅凭支付、合同续期和预先计费无法确认验收小时。 | cp_accepted_period 及单独匹配的交付和验收证据 |
| `quality_resources` | 所有清单行 | 追溯重大直接及外购资源，区分实际未发生和未知用量，保留相容的归属总量、单位及供应区域证据。 | 实物计量、供应方记录及核对后的共用驱动量 |
| `quality_aggregation` | 发布清单 | 仅发布去标识化的覆盖及环境活动汇总值。将地理范围概化至清单所需程度，并披露比较局限。 | 已评审的披露范围及汇总数据质量记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | provide_coverage | 核实对一栋已配备设备的非住宅建筑供应的常规火灾报警远程监测合同。分开设备安装、独立维护、其他服务和实际应急响应，核实已记录边界内的重大不可分割资源。 | `unsd-cpc3-85230` `bloomington-ap-2020` `adt-10k-2018` |
| `validate_acceptance` | accepted_monitoring_period | 要求参考数量为 1 Item(s)，具有独立证据的验收正时长，以及与合同核对的覆盖比例。拒绝重复条目和仅据付款推定的产出。缩短后的验收期必须声明其自身时长。 | `bloomington-ap-2020` `adt-10k-2018` `iasg-10k-2004` |
| `validate_resources` | 所有清单行 | 核对兼容物理单位，每项实际供应及交换只关联一次。共用资源需有记录的驱动量和正分母。重大未解决标识或用量导致清单不完整。 | `ghgp-product-standard` |
| `validate_disclosure` | 发布清单 | 核实披露数据仅为去标识化的覆盖及资源汇总值。数据集仅用于环境核算，在比较前确认其汇总范围。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一期已验收、时长已声明的常规远程监测服务的环境清单 |
| downstream_use | background_dataset |
| allowed_use | 对合同常规火灾报警远程监测的可比范围、时长、提供方边界与供应条件进行环境核算 |
| excluded_use | 其他报警监测、安装、建筑运营、实际应急响应、安全性能主张及运行设计评价 |
| required_metadata | 去标识化的参考流限定信息汇总值、覆盖时长及比例、供应区域、直接及外购资源覆盖和验收依据 |
| required_quality_disclosure | 未解决标识及数量、物理分配、供应覆盖、数据质量及期间和供应范围的代表性 |
| update_trigger | 符合条件的范围、验收时长、证据要求、提供方边界、实物资源供应或分配发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85230 | 官方指南（`official_guidance`） | 联合国统计司，《CPC 3.0 解释说明》，2025 年 6 月 30 日版，印刷及 PDF 第 447 页，85230 子类。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=447 | 安防系统服务及既有火灾报警监测范围 |
| bloomington-ap-2020 | 文献（`literature`） | 布卢明顿市公用事业部门，应付账款总账分配报告，付款日期 2020 年 7 月 24 日，账簿第 4 页（共 7 页），会议材料 PDF 第 12 页的火灾报警监测条目。https://bloomington.in.gov/onboard/meetingFiles/7361/download#page=12 | 具有明确覆盖期间的历史实付记录及购买方和提供方关系 |
| adt-10k-2018 | 文献（`literature`） | ADT Inc.，2018 年 Form 10-K，第一部分第 1 项、合并财务报表的收入确认附注中监测及相关服务小节。https://www.sec.gov/Archives/edgar/data/1703056/000170305619000042/adtinc10-k12x31x2018.htm | 另一历史提供方将监测供给、安装和预先计费分别核算 |
| iasg-10k-2004 | 文献（`literature`） | Integrated Alarm Services Group Inc.，2004 年 Form 10-K，第一部分第 1 项的服务小节，以及合并财务报表收入确认附注。https://www.sec.gov/Archives/edgar/data/1200022/000120002205000042/iasg2004form10k.htm | 分开的周期性及批发监测业务，以及按已经交付的服务确认收入 |
| ghgp-product-standard | 标准（`standard`） | 世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算与报告标准》，2011 年，第 7 至 9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 实物归属、供应边界、清单数据采集和披露 |
