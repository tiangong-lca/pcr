---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-telecommunication-equipment-and-apparatus
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客户自有有线模拟台式电话的台架维修

## 1. 范围与适用性

本 PCR 适用于客户将自有的常规有线模拟台式电话交由维修方保管，由维修方在本地台架有偿修复的服务。适用故障为实体手柄或连接手柄与话机底座的手柄线失效。服务包括确认故障、实际恢复功能、按需更换兼容手柄或手柄线、在隔离台架上检查基本语音的发送和接收功能，以及将同一可识别的电话底座连同可正常工作的手柄和手柄线交还。维修费可由有据可查的服务协议支付。电话所有权始终归客户。使用维修方实际工单、资产和检查记录，证明确有实物维修和原底座交接。联合国统计司将有线电话维修纳入电信设备维护维修子类。本 PCR 按作业、故障及验收条件限定该子类中的较窄范围（`unsd-cpc3-telecom-repair-2025`、`oldphoneworks-paid-repair`、`retrotel-desk-phone-repair`、`cortelco-analog-desk-and-support`）。

排除零售销售和整机调换、用于入库或转售的再制造、仅清洁或预防性检查、独立的墙插至话机线路线缆故障、固定布线或线路故障、安装、无绳或移动设备、数字或 IP 电话，以及交换机、网络、软件等单独服务。接收前和交接后的用户使用及维护均排除。语音检查是针对适用故障的维修放行检查，不能作为认证、全部功能覆盖、使用寿命或避免制造的依据。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-telecommunication-equipment-and-apparatus |
| classification_refs | CPC 3.0 `87153` 中较窄的有线电话维修范围（`unsd-cpc3-telecom-repair-2025`） |
| covered_products | 修复已确认的实体手柄或手柄线故障，并交还原机的有偿有线模拟台式电话台架维修 |
| excluded_products | 调换或转售、制造或再制造、仅清洁、安装、线路侧维修、其他电话技术类型及范围更广的电信服务 |
| representative_product | 一项已完成的客户自有有线模拟台式电话维修服务，原底座交还且双向语音均已验证 |
| production_route | 核对付费和保管条件后接收、判定故障、台架维修、语音验收与放行、原机交接 |
| market_state | 在授权取件或发运交接点交付的已验收本地台架维修服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在本地台架完成一台客户自有有线模拟台式电话的实体手柄或手柄线故障维修 |
| How much | 1 项已验收的台架维修服务，并交还同一电话底座 |
| How well | 在隔离台架上实际检查语音发送和接收，两项结果均应符合工单记录的基本双向语音验收准则。分别记录两个方向的结果、设备、准则、检查人员及结论。 |
| How long or cycle | 一个服务周期，从签收实物保管开始，到首次有效本地台架放行并完成授权交接为止。包括放行前可归属的诊断、未通过检查及返工。 |
| reference_flow_link | `completed_analog_bench_repair` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的有线模拟台式电话台架维修服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 有偿维修协议与客户保留所有权; 实体电话底座唯一资产标识及关联工单标识; 制造商、型号及常规有线模拟配置; 接收时的故障现象和已确认的手柄或手柄线故障; 实际维修措施及安装件类型和来源; 台架场址与纳入批次的起止日期; 隔离台架检查设备标识及准则; 语音发送和接收的观测结果、结论与日期; 首次有效验收放行记录标识; 匹配的授权原机交接地点及日期; 拆下部件及未修复整机的去向; 运输与处理责任 |

一个参考单位对应匹配工单和实体底座的一项成功维修结果。放行交接前返台修正且最终通过的，仅计一次。即使更换手柄或手柄线，也须以接收与交接记录证明交还的是同一件客户财产。通话次数、台架尝试次数、部件数量和实物交接数量分别记录。建立原生数据链接前须核实服务产品流身份及其兼容性。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_valid_releases` | 已验收服务 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 匹配授权原机交接后，按维修事件及底座标识计入一次有记录的首次有效验收放行。撤销交接前已失效的放行记录。交接前返台作业合并至原维修事件。未完结、未修复和调换整机的工单均不计入验收数量。 |
| `measure_attributable_electricity` | 台架、语音检查设备和可归属车间负荷 | 能量 | kWh | 保留同步时段实测的 kWh 和计量边界。仅在所选数据集需要时按 1 kWh = 3.6 MJ 换算。核对直接用电、待机用电及分摊份额与上级电表读数。 |
| `reconcile_part_counts_and_mass` | 安装件、拆下件及残余物 | 物品数量与质量 | item, kg | 分别统计手柄总成和手柄线。成套备件按实际领用、安装或退还的已识别部件计量。分物流称量残余物并记录皮重与净质量。件数转质量必须使用规格与状态相符的实测值，并记录抽样不确定性。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一台客户自有、使用过的常规有线模拟台式电话已记录手柄或手柄线故障现象，并在本地场址正式纳入维修保管。后续诊断确认故障符合本路线。 |
| starting_condition_role | 客户资产临时移交保管，所有权仍归客户。进场整机作为实物交接记录。 |
| product_classification_scope | 对已识别故障进行有偿设备维修，直至同一资产通过台架验收放行并完成授权交接。 |
| recursive_input_rule | 将在用资产的接收与交还记入保管台账。客户交来完整的旧电话不构成另一项同类维修服务，也不构成新手柄总成的供应。 |
| upstream_dataset_requirement | 在服务方承担责任的边界内，链接身份与流属性相容且已核实的购入供应，以及实际可归属的处理或运输。既有电话的历史和出入服务边界以外的使用或行程由客户另行核算。 |
| disclosure | 披露所有权、场址保管日期和交接点、维修及语音检查准则、相关未修复工单与交接前返工、实际物料与公用工程覆盖情况，以及所纳入的运输和处理责任。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `bound_paid_same_asset_cycle` | 接收、维修及交接 | 从维修方在有偿协议下接收保管开始，纳入工单可归属的诊断、台架维修、检查、准备、暂存、返工和维修方包装，直至在本地交给客户、其授权收件方或承运人。分别记录本地放行和实物交接。客户往返、接收前运输和本地交接后的续程运输均在台架服务参考流之外。将已知实际运输路段和责任另行记录，以便在更广范围研究中按适用情况计入一次。 | `cortelco-analog-desk-and-support`；`oldphoneworks-paid-repair`；`ghgp-product-standard-2011` |
| `retain_same_route_attempts` | 批次与未修复工单 | 汇总前先固定场址、路线和观测截点。纳入已接收保管的同路线已验收及未修复工单的可归属作业，包括重检和失败尝试。依据实测归属分开超范围故障与路线。根据工单历史及库存对账处理跨期事项后，再视为闭合批次。 | `retrotel-desk-phone-repair`；`ghgp-product-standard-2011` |
| `bound_residual_responsibility` | 拆下部件与未修复资产 | 逐件追踪拆下物，区分内部复用、退还客户、运回供应商或实际废物去向。未修复整机只有具备业主授权或有据可查的等效处置权限时才可作为废物。将维修方负责的处理归入服务，实际废物运输与处理各链接一次。披露业主或其他方建模的后续运输和处理。 | `cortelco-analog-desk-and-support`；`ghgp-product-standard-2011` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `intake_custody` | 收件和接收保管 | required | 每个纳入批次的维修事件 | 确认收费、所有权、资产及初始故障，对账入场保管 | 每 1 item 参考流 |
| `bench_repair` | 台架诊断、维修和语音检查 | required | 各符合范围的接收事件，包括可归属的失败尝试 | 记录实际作业、安装件、实测台架负荷、未通过的检查及重检 | 每 1 item 参考流 |
| `release_and_fates` | 验收、交还和残余物去向 | required | 各已闭合的保管及部件去向记录 | 核实放行和授权交接，追踪已修复与未修复资产交接及各部件和废物流 | 每 1 item 参考流 |

下列流卡列出闭合批次内该路线的特定交换。对实际发生且重要的其他产品流、废物流和基本流，须逐项记录单位、证据和适用性。纳入实际存在且单独计量的可归属非电公用工程、服务包装及其他重要辅助投入。场址自产中间投入须先与上级投入对账，再考虑是否另列交换。只有记录确证未发生时才填零，缺失数量作为数据缺口。商业及技术来源用于区分作业和设备。具体路线的台架用电、安装部件、未修复率、货运和废物数量均无可直接套用的范围，须按第 8 节使用实测场址记录。

### 过程：收件和接收保管（`intake_custody`）

#### 输入

##### 产品流

###### 接收的客户自有有线模拟台式电话（`received_analog_telephone`）

按唯一底座标识统计接收保管且符合范围的实物，记录手柄及手柄线状态。这是客户已有资产的实物流转。

- 选定流：接收的客户自有有线模拟台式电话
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属实测记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`cortelco-analog-desk-and-support`；`unsd-cpc3-telecom-repair-2025`

### 过程：台架诊断、维修和语音检查（`bench_repair`）

#### 输入

##### 产品流

###### 电网电力（`grid_electricity_in`）

实际使用时，将台架、隔离语音检查及可归属车间负荷与场址供电对账。纳入有记录的失败尝试及返工用电。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 购入的模拟电话手柄总成（`purchased_handset`）

按规格与来源统计纳入批次实际消耗的维修方供应手柄总成。纳入失败尝试消耗的总成，归一化前先对账未使用退库件。

- 选定流：购入的模拟电话手柄总成
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属实测记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`retrotel-desk-phone-repair`；`cortelco-analog-desk-and-support`

###### 购入的模拟电话手柄线（`purchased_handset_cord`）

仅统计维修方实际供应且消耗的手柄线，记录兼容规格及来源。墙插至话机的线路线缆不得列入此行。

- 选定流：购入的模拟电话手柄线
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属实测记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`oldphoneworks-paid-repair`；`cortelco-analog-desk-and-support`

###### 客户提供的模拟电话手柄总成（`owner_supplied_handset`）

按规格与去向单独记录实际由客户提供的备用手柄。披露上游供应责任方，从维修方采购总量中排除。

- 选定流：客户提供的模拟电话手柄总成
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属实测记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`cortelco-analog-desk-and-support`；`ghgp-product-standard-2011`

###### 客户提供的模拟电话手柄线（`owner_supplied_handset_cord`）

按规格与去向单独记录实际由客户提供的备用手柄线。记录其所有权，从维修方采购总量中排除。

- 选定流：客户提供的模拟电话手柄线
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属实测记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`cortelco-analog-desk-and-support`；`ghgp-product-standard-2011`

### 过程：验收、交还和残余物去向（`release_and_fates`）

#### 输入

##### 产品流

###### 新瓦楞纸板发运箱（`new_dispatch_carton`）

维修方在本地交接前实际耗用新的瓦楞纸板箱时，计入实际材料净量并保留发运证据。另行披露来件包装的复用。

- 选定流：新瓦楞纸板发运箱
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 单独计费的购入维修残余物公路货运服务（`responsible_residual_road_haul`）

若本服务采购且单独建模残余物公路货运路段，保留实际方式、载荷份额及路段。处理数据集已包含的运输不重复链接。

- 选定流：单独计费的购入维修残余物公路货运服务
- 流属性/单位：运输周转量 / t·km
- 数量规则：每参考流的可归属实测记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

#### 输出

##### 产品流

###### 已完成的有线模拟台式电话台架维修服务（`completed_analog_bench_repair`）

首次有效本地台架放行须有双向语音实测合格记录，并匹配授权原底座交接，计为一项已完成的有偿维修。

- 选定流：已完成的有线模拟台式电话台架维修服务
- 流属性/单位：物品数量 / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-telecom-repair-2025`；`retrotel-desk-phone-repair`

###### 已维修的客户自有有线模拟台式电话（`accepted_telephone_custody_out`）

记录原电话底座连同可正常工作的手柄及手柄线的实物交接。本行记录保管移交，维修通过服务参考流核算。

- 选定流：已维修的客户自有有线模拟台式电话
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属实测记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`oldphoneworks-paid-repair`；`cortelco-analog-desk-and-support`

###### 未修复的客户自有有线模拟台式电话（`unresolved_telephone_custody_out`）

原机未修复而交还时，按底座标识和授权接收方记录单独的保管结果，该资产不产生验收服务单位。批次仍纳入其范围内可归属的诊断及维修尝试。

- 选定流：未修复的客户自有有线模拟台式电话
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属实测记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`cortelco-analog-desk-and-support`；`ghgp-product-standard-2011`

###### 作为实物退还的拆下模拟电话手柄总成（`removed_handset_return`）

记录实际退还客户或供应商的实物，注明接收方、状态、用途和交接。为废物处理而发生的收运或回收，归入废物流。

- 选定流：作为实物退还的拆下模拟电话手柄总成
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属实测记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 作为实物退还的拆下模拟电话手柄线（`removed_handset_cord_return`）

按实际实物交接追踪退还的手柄线，记录状态及目的。内部复用和废物接收分别记录。

- 选定流：作为实物退还的拆下模拟电话手柄线
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属实测记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

##### 废物流

###### 废弃模拟电话手柄总成（`discarded_handset`）

实际交由废物管理的手柄总成单独称重，记录接收设施及路线。废弃的失效更换件亦计入，废弃整机内的部件排除。

- 选定流：废弃模拟电话手柄总成
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 废弃模拟电话手柄线（`discarded_handset_cord`）

单独称量废弃手柄线并记录实际去向。客户仍保管的手柄线及附在废弃整机上的手柄线不计入该废物流。

- 选定流：废弃模拟电话手柄线
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 废弃的完整有线模拟台式电话（`discarded_intact_telephone`）

未修复整机获授权废弃时，按实际移交状态称量整机并记录接收方。只有单独拆下且独立移交为废物的部件使用单独部件行。

- 选定流：废弃的完整有线模拟台式电话
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`cortelco-analog-desk-and-support`；`ghgp-product-standard-2011`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_measured_shared_load` | 工位、共用检查设备与可归属公用工程 | 优先使用直接分表计量或匹配的工单记录区分负荷。在同一观测时段内，使用有依据的物理驱动因子分摊剩余实测共享负荷，例如实测设备各状态功率乘以记录的工单关联时间。纳入可归属的准备和待机时间，分离无关负荷，将直接量和分配量与上级电表对账，并披露不确定性。 | `ghgp-product-standard-2011` |
| `carry_service_burdens_once` | 服务、原机及维修方安装的部件 | 台架作业和可归属的未修复工单、返工及维修方负责的处理负担均由服务承担。进出场实物保留于保管记录中。客户模型仅链接一次服务。已纳入服务的更换部件保留实物信息，客户模型不另加同一供应。 | `unsd-cpc3-telecom-repair-2025`；`ghgp-product-standard-2011` |
| `assign_actual_part_fate` | 拆下物、失效部件与废料 | 分开记录退还和内部复用的去向。回收入库的部件作为内部流转追踪，直至实际外部交接。废物依据实际保管和去向处理。回收物确实进入市场时，采用并披露更广范围研究适用的回收或多功能过程方法。不自动计入避免新机制造、避免部件生产或回收抵扣。 | `ghgp-product-standard-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

以下独立协议留存场址证据。建立正式的交换级协议关联必须预先核实相容的交换身份。保留原始工单数据及按参考流归一化的结果，对外报告中使用稳定的匿名标识保护客户身份。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_custody_jobs` | `intake_custody` | 范围及保管台账 | 工单、付费协议、收件及库存记录 | 场址和工单标识、资产序列号或固定的唯一标签、制造商和型号、模拟及有线状态、初始故障、所有者与授权、收件与交接日期、期初和期末保管量 | 核对合同，接收和交接时记录同一底座的持久标识。逐一对账保管事件，保留跨期工单记录。 | item、日期 | 每次接收、状态变化及交接 | 固定批次及匹配的跨期事项 | 收件与交付地点 | 匹配工单与实体资产，按参考流报告观测结果 | 可追溯的付费及所有权证据、收件单、签署的交接记录 |
| `cp_actions_and_acceptance` | `bench_repair` | 诊断、未通过检查、返工和结果 | 技术员工序单与检查记录 | 工单和底座标识、已确认实体故障、维修动作、尝试时间、领用和拆下部件、隔离台架设备标识、验收准则、语音发送和接收结果、检查员、放行、后续暂扣或重新开单、交接凭证 | 记录每次作业尝试，并分别记录两个方向的语音检查实测结果。每项维修仅关联首次有效验收放行与授权原机交接。 | item、次数、min | 每次尝试、检查、放行及交接 | 全部同路线闭合工单及匹配的放行前作业 | 纳入的诊断、维修台架和本地交接点 | 统计唯一有效的放行数量，并按参考流报告可归属的尝试次数及时长 | 签署的检查及放行记录、结果历史、去向和匹配的交接记录 |
| `cp_power_and_utilities` | `bench_repair` | 实测台架及辅助公用工程 | 计量仪表、时段及工单工时记录 | 仪表与设备标识、上级表和分表时段、来源与供应类型、kWh、设备状态与功率、运行及待机时间、工单份额、其他实际公用工程表读数与单位 | 同步记录仪表与工单活动。用实测状态驱动因子分摊剩余共享负荷，识别准备、待机、失败检查和返工。将负荷与同一供能时段对账。 | kWh、kW、h；其他仪表实际使用的单位 | 每个计量时段及可归属作业事件 | 全部纳入批次作业，显式对账重叠区间 | 台架、检查工位及可归属的共用场址负荷 | 以同批次已验收数量除经核对的公用工程总量 | 仪表校准或核验、接线及计量范围、账单和归属计算记录 |
| `cp_part_movements` | `bench_repair` | 部件领用、安装、拆下和退还 | 部件领用、维修工序单、库存及去向记录 | 工单标识、手柄或手柄线规格及来源、事件标识、期初期末库存与在制品、领用、尝试、已安装及已拆下件、完好或损坏状态、退还和复用 | 依据部件种类和事件对账维修方和客户的实际领用。追踪返工中拆下的失效更换件至其自身的去向。区分未开封退库、在制品中装用件及散件。 | item、称量时使用 kg | 每次库存截点、领用、安装、拆下或移交 | 同一闭合工单组，包括返工及相应物料库 | 台架、仓库和授权保管交接点 | 汇总可归属的采购投入并区分客户财产与内部流转，再除以参考流数量 | 部件发票及规格、领用退还记录、库存审计和检查工序单 |
| `cp_residual_and_transport` | `release_and_fates` | 残余物、包装和运输证据 | 发运单、称量记录和服务方收据 | 工单与资产或部件标识、废物流、皮重与净质量、整机废弃业主授权、内部复用或接收人、实际包装材料及数量、承运路段、方式、起止点、距离、运输质量以及运输和处理责任 | 使用经核验的衡器对实物流分拣称重，匹配接收方凭证或有据可查的内部去向。保留服务方实际运输活动，并单列客户运输或交接后路段。 | item、kg、km、t·km | 每次包装领用、废物交接及运输路段 | 相同批次及匹配的后续残余物接收凭证 | 场址交接点和有责任的下游残余物服务方 | 对账部件与整机，排除重叠；按参考流归一化责任范围内的交换，另行披露其他运输路段 | 授权、衡器核验、交接和处理记录、运单与距离证明 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_completed_repairs` | 服务及可归属交换总量 | 将 N 定义为闭合批次内具有有效双向语音验收和授权原机交接记录的唯一工单与底座配对数。各交换以同批次可归属总量除以 N。分子包括同路线未修复工单及全部交接前返工。当 N = 0 时，保留活动总量，暂不发布归一化结果。 | 闭合工单台账; 有效验收与交接配对记录; 可归属交换总量 | 每 1 item 验收服务的各流数量 | `retrotel-desk-phone-repair`；`ghgp-product-standard-2011` |
| `reconcile_custody_and_parts` | 资产保管及部件库存 | 将每次接收及期初保管分别匹配至一次最终交接、授权处置或期末保管。分部件类型及所有权核对期初库存和在制品加收件，对应期末库存和在制品、交还或处置整机中的部分、未使用退还及其他有记录的输出。将拆下及再次领用作为内部流转。禁止将已包含在整机中的部件另作拆下废物。解释各项差额。 | 资产与部件计数; 工单事件; 保管与所有权记录; 处理或退还凭证 | 资产及部件件数对账，含各外部交换数量和有符号差额 | `oldphoneworks-paid-repair`；`ghgp-product-standard-2011` |
| `reconcile_metered_activity` | 公用工程及上级计量时段 | 去除重叠后，逐时段汇总直接实测量及有证据的剩余负荷分配量。仅归入有记录的批次份额。将含无关活动和未归属负荷在内的分类份额与上级读数比较。报告未能解释的差额。仅在实测基准匹配时进行单位换算。 | 上级仪表读数; 不重叠的直接计量; 时间和物理分配证据 | 批次电力和其他公用工程总量、仪表对账记录与分配覆盖情况 | `ghgp-product-standard-2011` |
| `quantify_residual_transport` | 维修方负责的残余物运输 | 对每个适用且有证据的公路货运路段，若与承运数据集基准相符，将可归属货物吨数乘以记录的公里数。若承运数据集采用其他有据可查的基准，则保留实际调度或承运活动量。披露混载、分配依据与处理链接。 | 毛重和皮重; 路段和责任记录; 运输方式及服务方采用的基准 | 每参考流可归属的残余物运输及按实际去向区分的处理数量 | `ghgp-product-standard-2011` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_scope_and_release` | 适用性及放行 | 要求有客户保留所有权的协议、符合范围的故障与作业、唯一可追溯的底座身份、双向语音结果及实际授权交接。缺少检查结果、保修换机或身份链中断均不足以验收。 | 工单、检查准则与记录、验收证据以及保管记录 |
| `quality_matching_and_coverage` | 同批次的分子和分母 | 将工单及作业区间与声明的场址、路线和批次匹配。核对期初与期末库存和保管。量化观测覆盖、未修复工单和部分记录，并报告已证实未发生的交换及未解决的活动。容差以实测不确定性为依据。 | 批次和库存对账、仪表核验、部件凭证及残余物交接单 |
| `quality_provider_compatibility` | 数据集链接及实际去向 | 链接前核实产品流或废物流身份、数量属性、原生单位、地理、时期、技术及有凭证的接收方。明确未核实的身份、数量和去向，不在存在这些缺口时宣称完整覆盖。 | 原生流和服务方证据、运单和处理凭证、数量不确定性记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_same_asset_and_voice` | 服务参考流及授权交还 | 核实有偿台式电话维修、已确认的手柄或手柄线故障、实际恢复、匹配的底座标识、含两个方向实测结果的有效验收放行及授权交接。要求唯一正数的件数参考流，对账重复、撤销和未通过的放行。排除调换的整机。 | `unsd-cpc3-telecom-repair-2025`；`retrotel-desk-phone-repair`；`cortelco-analog-desk-and-support` |
| `validate_attribution_and_no_duplicate_links` | 批次、实测负荷与下游链接 | 检查验收结果及活动总量来自同一个批次，含同路线未修复作业及全部可归属交接前返工。校验用电计量时段、重叠及单位换算。核实服务、已安装部件供应、责任范围内的运输和处理在研究中各计入一次。重要活动量未测或未对账时，报告为覆盖不完整。 | `ghgp-product-standard-2011` |
| `validate_fates_and_identities` | 客户退还物、废弃整机、部件和处理 | 按实际所有权、部件或资产标识及接收方核对去向。查验整机废弃授权。检查部件输出不重复已废弃整机内含部件。使用前确认链接的各服务方、流及计量单位基准，将未知数量或去向保留为缺口。 | `ghgp-product-standard-2011` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 按场址和批次限定的、有偿原机交还的有线模拟台式电话台架维修门到门单元过程 |
| downstream_use | 作为客户资产模型中匹配维修事件的二级数据集，每项符合条件且已验收的维修服务链接一次。边界外阶段使用另行核实的证据。 |
| allowed_use | 同类实体故障、常规有线模拟配置以及可比的台架维修路线、验收准则与服务边界 |
| excluded_use | 新制或再制造电话、整机调换项目、功能或寿命认证、避免购置、固定线路维修、网络服务或设备全生命周期 |
| required_metadata | 参考流限定信息、所有权与连续保管记录、放行定义、批次日期及验收结果、实际维修动作、采购投入、公用工程以及服务方责任 |
| required_quality_disclosure | 计量完整性和不确定性、返工及未修复作业覆盖、流身份和数量缺口、工单构成、分配、残余物去向及模型链接 |
| update_trigger | 设备或适用故障改变、维修或验收路线改变、保管或交接改变、公用工程供应改变、部件或残余物去向改变、分配驱动因子或运输责任范围改变 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-telecom-repair-2025 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 468 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=468) | 证实有线电话维修包含在较广的电信设备维修子类内。 |
| oldphoneworks-paid-repair | handbook | [Oldphoneworks，维修与升级服务中的详情](https://oldphoneworks.com/pages/repair-and-upgrade-services) | 服务方说明部件与工时事先报价、故障现象说明、返修授权、客户设备的保管与交还，以及更换部件和维修工时的有限保修。其服务清单列有线缆更换。资产身份、实际作业、更换的具体部件及验收结果以本场址记录为准。 |
| retrotel-desk-phone-repair | handbook | [Retrotel，维修与服务中的台式电话](https://retrotel.com/repair/) | 独立服务方证实台式电话线缆与手柄相关故障可经诊断、维修和检查处理。其另有设备换机服务，须按不同范围考虑。 |
| cortelco-analog-desk-and-support | handbook | [Cortelco，2500/2554 型产品手册中的 2500 台式机型](https://www.cortelco.com/pdf/2500_2554_brochure.pdf)及 [Cortelco 支持说明中的返厂维修与模拟接口兼容性](https://www.cortelco.com/support.php) | 制造商证据区分有线台式电话产品结构、有偿接收维修和可能的换机方案。原机保管和放行须依据相应场址记录核实。 |
| ghgp-product-standard-2011 | standard | [WRI/WBCSD，《产品生命周期核算与报告标准》，第 7–9 章](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 可归属过程边界、一次活动数据、数据质量、物理细分与分配准则。不提供电话维修数量或场址特定因子。 |
