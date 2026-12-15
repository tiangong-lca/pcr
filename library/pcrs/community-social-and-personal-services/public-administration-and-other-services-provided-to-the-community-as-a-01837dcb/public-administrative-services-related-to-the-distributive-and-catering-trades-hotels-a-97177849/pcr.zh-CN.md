---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-the-distributive-and-catering-trades-hotels-a-97177849
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 芝加哥有座餐厅首次完整零售食品经营许可签发

## 1. 范围与适用性

本规则适用于芝加哥市向在固定场所制备餐食并提供现场有座就餐的经营者首次签发的完整零售食品经营许可证。商业事务与消费者保护局（BACP）负责签发，公共卫生局（CDPH）承担与申请关联的发证前许可检查。计量单位包括两部门对该许可决定可识别的工作。仅有文件证实的非附条件初次签发属于 CPC 3.0 子类 91135 在本规则中的较窄路径。

BACP 官方记录 3035897-20251118 将许可证 3035897、类别 1006 及登记的有座就餐业务，与 `ISSUE`、`AAI` 状态、非附条件批准和 2025 年 11 月 18 日签发关联。同一许可证号关联 CDPH 2025 年 6 月 27 日的检查 2619866（`License`、`Not Ready`）和 2025 年 11 月 10 日的检查 2626850（`License`、`Pass`）。这是同一份首次许可的两条签发前检查记录。2026 年 1 月 27 日的 CDPH 检查 2630294 为签发后的 `Canvass`。公开证据证实正式签发和记录结果的顺序。首次正式接收、证件可领取及发放证据未查明时，应调取案卷。公开记录没有检查工时、经核实的行程次数或环境清单量。

纳入许可案卷内初始申请和前置条件审查、CDPH 检查准备、现场工作及关联的后续处理，以及 BACP 的决定、制证和首次发放。排除一般公共卫生管理、例行巡查、投诉及执法检查。排除续期、经营权转移、变更及补证、杂货与仅外带零售、流动或临时售卖，以及独立土地使用授权、建筑或酒类许可和单独实验室检测。餐食生产、就餐服务、申请人施工和餐厅日常运营在边界之外。

## 2. 产品类别身份

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-the-distributive-and-catering-trades-hotels-a-97177849` |
| classification_refs | CPC 3.0 91135，较窄范围为芝加哥市固定场所有座就餐餐厅的初次完整食品经营许可 |
| covered_products | 经关联 CDPH 检查，对特定经营者在固定场所制备餐食并提供现场有座就餐的首次完整法定授权 |
| excluded_products | 其他零售及餐饮授权、独立许可证或重复业务、签发后监管工作及餐厅运营 |
| representative_product | 向符合条件的餐厅经营者首次签发并提供的一份完整零售食品经营许可证 |
| production_route | 申请及前置条件审查、关联 CDPH 现场许可检查、BACP 决定和首次发放许可证 |
| market_state | 已签发的首次完整监管授权 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为符合条件的固定场所有座就餐餐厅签发完整零售食品经营许可证并首次提供 |
| How much | 按核实的法定经营者、经营场所和初始申请链计一份独立的首次签发许可证 |
| How well | 有权部门作出完整首次签发，关联 CDPH 许可检查结论和案卷所需核准。明确官方签发及发放证据，披露时间戳精度限制。 |
| How long or cycle | 从有记录的首次正式接收或已关联的许可专属受理事项，至首次经授权发放或可领取。采集交付周期内跨报告期的实际工作。 |
| reference_flow_link | `first_full_restaurant_licence` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 首次签发的有座就餐餐厅完整市政零售食品经营许可证 |
| 参考流属性 | 物品数量（Number of items） `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品单位组（Units of items） `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 签发机关, 许可路径和规则版本, 法定经营活动, 经营者及场所关联, 内部案卷与公开许可证标识, 检查和复检结果及关联, 官方签发及发放证据, 时间范围与结案状态, 纳入的供方及外包资源, 共享分配依据, 数据缺口及分配披露。 |

计数单位“件”对应所引单位组的原生标签 Item(s)。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_first_issue` | 许可产出 | 物品数量（Number of items） | 件 | 每个报告时段内，按核实的签发机关、法定经营者、固定场所及初始案卷身份对每份首次完整签发计一次。核实 date_issued、签发状态或签署决定，以及案卷或官方渠道记录的发放或可领取状态。后续状态变化单独处理。对重复通知及相互对应的公开与内部行去重。单凭收费、准予签发、检查通过或创建记录无法计数。已持证场所的新经营者，只有依法通过此路径获得一份独立完整首次许可且有证据时才纳入。 |
| `measure_case_activity` | 案卷工作和检查周期 | 时间 | min | 按活动将实际受理、前置条件审查、检查准备、预约、现场工作、跟进和发放时间归入案卷或共享池。区分工作、出行和排队经过时间。在资源使用与时间相关时，才以时间作为实物分配依据。 |
| `measure_route` | 检查出行 | 长度及能量 | km 和 kWh | 将带日期的分段行程及具体车辆或方式与部门检查和派工记录关联。以里程表或行程记录核对车库出发、场所间及返回各段。电动车采用实际充电记录。区分行车距离与采购的乘客距离，记录运输地域和方式。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 首次有证据的正式接收与同一初始案卷关联的经营信息或许可申请。核实经营者、场所、申报活动及法定办理路径。公开字段 application_created_date 表示系统创建日期，单独使用不能确定接收日期。 |
| starting_condition_role | 将所需分区确认、欠款与付款状态核查、场地就绪预约、整改回复及复检追溯至该许可证。纳入两部门可归属案卷的工作及支持部门为该案卷开展的必需核查。 |
| product_classification_scope | CPC 3.0 子类 91135 的餐厅经营首次完整授权。将此公共行政产出与独立的公共卫生或环境卫生行政工作，以及投入市场的餐饮服务区分。 |
| recursive_input_rule | 采购品、能源、托管、客运、邮寄和废物处理采用可比的上游数据。拆分供方实物过程时，先排除采购服务数据集内重复的交换。 |
| upstream_dataset_requirement | 按实物形态、处理方式、地点和时间匹配产品及废物。按出行方式、车辆和能源匹配运输。按托管边界及声明的服务活动匹配外包数字资源。 |
| disclosure | 报告服务边界与证据、时段、排除的许可、案卷结案状态、中断及复检、供方办公及数字资源、分配的共享负担、资产和处置数据集及未解决缺口。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `bound_prerequisites` | 许可前置条件 | 纳入案卷专属的卫生资质、分区确认及其他官方前置材料的核查、接收和使用。独立供给的资质、许可及施工在边界之外。共享市政审查仅按其有证据的贡献工作分配负担。 | `chi-retail-food-license`, `chi-zoning-review`, `chi-regulatory-inspection-requirements` |
| `bound_pre_issue` | CDPH 检查及整改序列 | 纳入首次发放前可归属的准备、检查、结果录入及关联跟进。对有记录的未完成或 Not Ready 事项，仅计实际作业及出行负担。到访取消且未发生现场派工的，仍可能有预约或案卷工作。按派工目的、检查类型和案卷状态区分签发后巡查、投诉和执法。只有检查确实引起且处于声明供方清单边界内，才计入必需监管查验期间实测的增量设备运行。 | `chi-case-inspections-3035897`, `chi-food-inspection-metadata`, `chi-regulatory-inspection-requirements` |
| `bound_release` | 最终签发及通知 | 纳入决定复核、制证、登记及首次发放或官方渠道可领取。签发前检查结论或核准签发日期可支持边界判定，但不能替代签发与发放证据。发放后的常规存档或办理属于后续行政服务。 | `chi-business-license-metadata`, `chi-case-license-3035897`, `chi-inspection-existing-license-status` |
| `bound_restaurant` | 餐厅资产及食品处理 | 将冷藏、洗手、卫生文件及通风作为现场就绪情况的证据。场所的设备清单、日常运营用能用水、食品、经营者整改及持续监测在监管服务边界之外。检查表不构成开展取样或独立检测的证据。 | `unsd-cpc-3-0-explanatory-notes`, `chi-regulatory-inspection-requirements` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `licence_docket` | 申请受理、作出决定及首次发放 | required |  | 追溯受理、资格审查至首次签发和可领取的案卷活动。 | 1 件 |
| `field_inspection` | CDPH 许可准备及现场检查 | required |  | 追溯发证前检查、检查结论及与案卷关联的各次尝试和跟进。 | 每参考流 |
| `inspection_mobility` | CDPH 许可检查出行 | conditional | 有记录的现场派工发生机关自营或外购运输。 | 追溯各归属行程段及具体车辆或供方。 | 每参考流 |
| `licensing_facilities` | 许可办公场所和市属或外包数字系统运行 | required |  | 采集经计量或对账的办公、公众接洽及信息系统共享资源。 | 每参考流 |
| `service_assets` | 许可设备、车队及场所的全寿命使用 | conditional | 按声明的资本边界纳入有凭证并具重要性的资产过程。 | 按完整寿命分配制造、重要维修、更换和退役。 | 每参考流 |

### 过程：申请受理、作出决定及首次发放（`licence_docket`）

#### 输入

##### 产品流

###### 许可案卷用非涂布办公复印纸（`docket_copy_paper`）

采用实际发给案卷或可追溯打印批次的用纸，含许可返工以及实际制发的纸质许可证。采用所列工厂端产品表征匹配的未涂布复印纸。核实纸张等级，且工厂出门后的配送只计一次。其他纸张按实际等级单独记录。

- 选定流：复印纸 `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_docket_stock`
- 来源：`chi-retail-food-license`, `chi-fleet-facility-management`
- 数量范围：A4 干纸单张质量暂定值
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0.00436
  - 上限：0.00624
  - 单位：kg/sheet
  - 基准：适用于许可案卷打印用纸中的未涂布 A4 干纸（210 × 297 mm），克重暂按 70–100 g/m²。乘以归属的实物张数，边角料用有依据的整张当量。其他尺寸及等级使用实测净质量或采购规格。仍存放、已交付或进入不同废物路径的纸张，不计入该弃置量。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

###### 首次寄送许可证用纸质信封（`licence_paper_envelope`）

首次经邮寄发放时，按出库或有凭证的邮件件数和实测空信封质量归属。

- 选定流：首次寄送许可证用纸质信封
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_docket_stock`
- 来源：`chi-fleet-facility-management`

###### 装有首次许可证的外包信函寄递服务（`mailed_licence_item`）

采用匹配的邮件服务数据集时，录入实际经授权首次发放的邮件件数。保留起运地、目的地、运输边界及服务等级。缺少匹配寄递数据集时，另采实测运输清单。

- 选定流：装有首次许可证的外包信函寄递服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_docket_stock`
- 来源：`chi-fleet-facility-management`

#### 输出

##### 产品流

###### 首次签发的有座就餐餐厅完整市政零售食品经营许可证（`first_full_restaurant_licence`）

在有权部门签发并经授权发放或可领取后，计一份符合条件的首次完整许可。检查和单独前置许可不增加本项件数。

- 选定流：首次签发的有座就餐餐厅完整市政零售食品经营许可证
- 流属性/单位：物品数量 / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`collect_case_gate`
- 来源：`chi-business-license-metadata`, `chi-case-license-3035897`, `chi-case-inspections-3035897`

##### 废物流

###### 许可作业产生的保密废纸（`discarded_docket_paper`）

归属纳入许可作业期间销毁或收集的废纸。核实实际质量和处理，并剔除仍在保存的档案。

- 选定流：许可作业产生的保密废纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_docket_stock`
- 来源：`chi-fleet-facility-management`
- 数量范围：A4 干纸单张质量暂定值
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0.00436
  - 上限：0.00624
  - 单位：kg/sheet
  - 基准：适用于保密许可案卷废纸中的未涂布 A4 干纸（210 × 297 mm），克重暂按 70–100 g/m²。乘以归属的实物张数，边角料用有依据的整张当量。其他尺寸及等级使用实测净质量或采购规格。仍存放、已交付或进入不同废物路径的纸张，不计入该弃置量。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

### 过程：CDPH 许可准备及现场检查（`field_inspection`）

#### 输入

##### 产品流

###### 现场检查用一次性消毒剂试纸（`inspection_sanitizer_strip`）

仅当现场记录证实监管检查实际使用该条目且试纸化学类型明确时纳入。现场检查表不能证明耗用。

- 选定流：现场检查用一次性消毒剂试纸
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site_check`
- 来源：`chi-regulatory-inspection-requirements`

###### 现场检查用一次性丁腈手套（`inspection_nitrile_glove`）

检查实际耗用手套时，用实际领用扣除退库数量，按实测或制造商凭据支持的单件质量换算。

- 选定流：现场检查用一次性丁腈手套
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site_check`
- 来源：`chi-regulatory-inspection-requirements`

###### 必需许可查验用自来水（`inspection_test_water`）

纳入声明供给边界内单独观察到的增量用水。记录实测流量及持续时间或表计体积。排除平时洗手及洗碗用水。

- 选定流：必需许可查验用自来水
- 流属性/单位：体积 / m3
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site_check`
- 来源：`chi-regulatory-inspection-requirements`
- 数量范围：实测检查时的龙头出水暂定范围
  - 范围角色：默认估计（`default_estimate`）
  - 下限：2
  - 上限：8
  - 单位：L/min
  - 基准：仅用于许可检测时临时开启的常规限流龙头，按观察到的开启档位暂取 2–8 L/min，并乘以实际使用时长。采用定时量杯接水或匹配表计读数替代暂定流速。瓶装液体或其他单独观察到的取水按实记录。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

#### 输出

##### 废物流

###### 现场检查产生的废消毒剂试纸（`discarded_inspection_strip`）

采用实际收集质量，或用废弃件数及有据的单件质量换算。记录污染情况及处理去向。

- 选定流：现场检查产生的废消毒剂试纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site_check`
- 来源：`chi-regulatory-inspection-requirements`
- 数量范围：干燥检测条质量暂定筛查
  - 范围角色：默认估计（`default_estimate`）
  - 下限：1.8e-05
  - 上限：0.000144
  - 单位：kg/item
  - 基准：仅适用于简单干燥纸质消毒液检测条，宽度暂按 5–8 mm、长度 30–60 mm、全条有效克重 120–300 g/m²。乘以记录的干燥弃置件数。潮湿、污染、有塑料背衬或多个检测垫的产品采用实测弃置质量，并记录许可去向。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

###### 现场检查产生的废丁腈手套（`discarded_inspection_glove`）

将废弃质量与耗用领用量、留存及获准去向对账。核实污染情形及实际处理。

- 选定流：现场检查产生的废丁腈手套
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site_check`
- 来源：`chi-regulatory-inspection-requirements`
- 数量范围：干燥检查手套质量暂定值
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0.002
  - 上限：0.012
  - 单位：kg/item
  - 基准：用于食品许可检查使用的一只干燥一次性丁腈手套。单只常规无衬里一次性丁腈手套暂按 2–12 g，不含包装及皮重。乘以实际弃置件数。受污染、潮湿、带衬里或加厚品使用实测质量，按废物记录确定许可处理路径。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

###### 许可增量用水查验产生的进卫生下水道排水（`inspection_check_effluent`）

仅计实际许可查验批次进入生活污水管道的排水。划定批次的物理边界、起止时点和接收排口，保留对应排口的实测体积、其他液体去向及需单独处理的水质差异。用同一口径核对外部进液和边界内期初期末液体存量。

- 选定流：许可增量用水查验产生的进卫生下水道排水
- 流属性/单位：体积 / m3
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site_check`
- 来源：`chi-regulatory-inspection-requirements`
- 数量范围：实测检查水平衡的入管比例
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：m³/m³
  - 基准：对物理边界、时段和体积条件相同的许可查验批次，将该生活污水排口的实测或已闭合平衡的体积除以正值可用液量。分母为跨批次边界的外部进液之和（含试剂载液）加边界内液态存量期初减期末的有符号差额。边界内存量增加时扣减可用液量。原有液体若来自批次内存量，通过存量差计入一次。若从边界外进入，则仅作为外部进液计入。核对其他排口、蒸发和计量不确定性。存量差额在分母中只计一次。证据不足以完成平衡时，保留经核实的排水实测值并省略比值。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

### 过程：CDPH 许可检查出行（`inspection_mobility`）

#### 输入

##### 产品流

###### 机关自营检查车辆用车用汽油（`inspection_vehicle_gasoline`）

用匹配的车辆耗油记录及相容服务时间段，或经核实的车载数据。按符合条件的检查活动份额归属汽油。其他实际燃料采用独立交换。匹配的无铅车用汽油按所列使用点燃料投入计。核实实际供应等级及掺混比例，记录升数除以 1,000 换算为 m³。核实供油数据覆盖的生产和配送环节，并将直接燃烧计一次。

- 选定流：汽油 `1611d42e-3a3f-46ff-b994-466fa33ca65d`
- 流属性/单位：体积 / L
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_route`
- 来源：`chi-fleet-facility-management`, `chi-oig-fleet-data-2022`, `eu-pef-2021`
- 数量范围：常规汽油车辆用油暂定筛查
  - 范围角色：默认估计（`default_estimate`）
  - 下限：4
  - 上限：16
  - 单位：L/100 vehicle-km
  - 基准：适用于机构运行的小型或中型常规汽油许可检查车，正常行驶初筛燃效假定为 6.25–25 车公里/L，即实际每 100 车公里 4–16 L。采用相匹配的燃料和里程表记录，怠速用油、冷态运行及空驶纳入实测路线总量。外购交通或电动路段不适用。
  - 基准类型：运输服务（`transport_service`）
  - 证据类型：推理估算（`reasoned_estimate`）

###### 机关自营检查车辆充电购入的电网电力（`inspection_vehicle_charge`）

采用电网侧充电记录，在边界内计入实测充电损失，按车辆用途归属。避免重复计入已由办公供电总表归属的充电负荷。

- 选定流：机关自营检查车辆充电购入的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_route`
- 来源：`chi-fleet-facility-management`, `eu-pef-2021`
- 数量范围：轻型电动车充电暂定筛查
  - 范围角色：默认估计（`default_estimate`）
  - 下限：10
  - 上限：35
  - 单位：kWh/100 vehicle-km
  - 基准：适用于许可检查车队电动车充电中经核实的小型或中型纯电乘用车正常行驶。暂按电池侧每 100 车公里 10–28 kWh 及充电效率 0.8–0.95，向外取整至整 kWh。采用匹配的电网侧实测量与实际里程，核对期初期末荷电量并分配一次实际充电损耗。另记单独计量的非网电充电。
  - 基准类型：运输服务（`transport_service`）
  - 证据类型：推理估算（`reasoned_estimate`）

###### 检查员外购出租车客运服务（`contracted_taxi_inspector_travel`）

实际购买出租车客运时，用有记录的乘员和乘坐路段求乘客距离，并匹配供方基准。采用车辆距离基准的来源时，保留其原生基准及有据载客量，不重复录入两种基准。其他方式分别建模。

- 选定流：检查员外购出租车客运服务
- 流属性/单位：客运服务 / person-km
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_route`
- 来源：`chi-fleet-facility-management`, `eu-pef-2021`

#### 输出

##### 基本流

###### 机关车辆燃烧汽油直接排入空气的化石二氧化碳（`inspection_vehicle_fossil_co2`）

按燃烧实测量，或用实际归属汽油和相容尾气因子估算。此直接交换不含燃料供应及外包交通排放。排放分区有更具体的记录时，采用对应分区经核实的流。检查单独建模的活动是否有其他重要燃烧排放，逐项列为独立交换或计入覆盖该排放的完整过程。直接排入非长期空气且无依据确定更细受纳区时，使用所列化石 CO₂ 交换。混合燃料须单独核实其中化石源碳份额。

- 选定流：二氧化碳（化石源） `08a91e70-3ddc-11dd-923d-0050c2490048`
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_route`
- 来源：`chi-oig-fleet-data-2022`, `eu-pef-2021`
- 数量范围：IPCC 化石二氧化碳因子不确定性范围
  - 范围角色：不确定性范围（`uncertainty_range`）
  - 下限：67500
  - 上限：73000
  - 单位：kg/TJ
  - 基准：适用于道路车辆运行，按归属的车用汽油低位热值能量每 TJ 计，见 IPCC《能源》表 3.2.1。乘以有记录的化石燃料能量，单独核算非化石源部分。有直接实测或更匹配的燃料专用因子时优先采用。
  - 基准类型：燃料清单（`fuel_inventory`）
  - 证据类型：外部来源（`external_source`）
  - 来源：`ipcc-energy-2006`

### 过程：许可办公场所和市属或外包数字系统运行（`licensing_facilities`）

#### 输入

##### 产品流

###### 许可办公室末端设备购入的电网电力（`licensing_office_power`）

依据服务专属记录及相容共享驱动量归属办公插座、照明和电动建筑设施的余量。扣除总表中已在车队或数字清单计入的负荷。

- 选定流：许可办公室末端设备购入的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_utilities`
- 来源：`chi-fleet-facility-management`, `eu-pef-2021`
- 数量范围：同表电量余量归属份额
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：适用于车队及计算用电另有记录的许可办公室负荷。以归属余量 kWh 除以独立计量的上级表余量 kWh，余量为相同回路及时段计量减去全部直接归属量，须为正。归属用途加闲置及未归属余量须在计量不确定性内与上级表闭合。已由供应方综合数据包含且处于上级表内的负荷，扣除一次同口径分表量。其他供应方用电须确认位于该表边界之外。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 许可办公场所供暖用管道天然气（`licensing_office_gas`）

使用相应表计时间窗和声明体积状态的实耗供暖燃料。区分燃气燃烧、采购区域供热和电供暖。气态管道天然气与消费交接边界匹配时采用所列流。匹配区域供气数据，并核对计量与供气记录的基准温度、压力、组分、密度与低位热值。

- 选定流：天然气，气态 `4f19ca0e-7b3b-11dd-ad8b-0800200c9a66`
- 流属性/单位：体积 / m3
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_utilities`
- 来源：`chi-fleet-facility-management`, `eu-pef-2021`
- 数量范围：匹配的供热资源分摊
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：m³/m³
  - 基准：以归属的在匹配基准条件下交付给许可办公室供暖的管道气余量除以同表、同交付期间总量扣除直接归属量后的正余量。将其他直接燃气用途和余下非许可用气方、办件队列及未归属余量纳入闭合核对。单独供应的热量、锅炉燃料及电力分别置于各自资源池。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 许可办公室卫生用自来水（`licensing_office_water`）

采集机关建筑总表或分表用水及占用或实际用水记录。餐厅运营用水不归入本办公用水流。

- 选定流：许可办公室卫生用自来水
- 流属性/单位：体积 / m3
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_utilities`
- 来源：`chi-fleet-facility-management`, `eu-pef-2021`
- 数量范围：每次实测卫生间访问的暂定取水量
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0.0045
  - 上限：0.012
  - 单位：m³/visit
  - 基准：适用于许可机关本身的办公室内常规接管卫生间已观察到的使用。暂按一次冲厕 4–9 L 加一次洗手 0.5–3 L。乘以可归属的使用次数。采用实际冲厕及水盆取水量，并单独核算保洁、饮用和其他取水。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

###### 市属许可服务器工作负荷购入的电网电力（`licensing_owned_server_power`）

仅对市属自营主机，按实测能源及有据工作负荷归属计算、存储、网络及匹配的场址负荷，覆盖准备、共享空闲及支持。外包托管须核实供方交付、相对使用量和实物边界并单列数据集。

- 选定流：市属许可服务器工作负荷购入的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_host`
- 来源：`chi-retail-food-license`, `chi-fleet-facility-management`, `eu-pef-2021`
- 数量范围：主机用电计量分配核对
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：以市政运行的许可业务主机的归属余量 kWh 除以同机架或场址、同计量期为正的实测余量。先扣除已直接归属负荷。采用相容的工作负载及存储计量核对共用闲置负荷和其他用户。上级表或外购数据已含设施运营用电时，不再加入该用电。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

#### 输出

##### 废物流

###### 许可办公室排入市政下水道的卫生污水（`licensing_office_sanitary_effluent`）

以排放记录或有依据的实物平衡确定入下水道体积。现场查验用水等其他去向与办公室排水分开。

- 选定流：许可办公室排入市政下水道的卫生污水
- 流属性/单位：体积 / m3
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_utilities`
- 来源：`chi-fleet-facility-management`, `eu-pef-2021`
- 数量范围：匹配的单排口生活污水平衡
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：m³/m³
  - 基准：适用于剔除餐馆检测排水的许可机关办公室。实测入管量除以全部液体流入及有记录的存量净减少量之和，该分母须为正。场址、时段、物理分配范围和体积条件须相容。纳入所有供水及其他液体来源并核对其他排口、损失和计量不确定性。处理厂进水仅计可由收集记录归属场址的体积。平衡不完整时使用排水记录。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

##### 基本流

###### 办公室燃气燃烧直接排入空气的化石二氧化碳（`licensing_office_gas_fossil_co2`）

使用实际归属的固定源燃气及相容的直接燃烧证据。区分采购燃料供应链、采购供热与实际直接排放。排放分区有更具体的记录时，采用对应分区经核实的流。检查单独建模的活动是否有其他重要燃烧排放，逐项列为独立交换或计入覆盖该排放的完整过程。直接排入非长期空气且无依据确定更细受纳区时，使用所列化石 CO₂ 交换。混合燃料须单独核实其中化石源碳份额。

- 选定流：二氧化碳（化石源） `08a91e70-3ddc-11dd-923d-0050c2490048`
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_utilities`
- 来源：`chi-fleet-facility-management`, `eu-pef-2021`
- 数量范围：IPCC 化石二氧化碳因子不确定性范围
  - 范围角色：不确定性范围（`uncertainty_range`）
  - 下限：54300
  - 上限：58300
  - 单位：kg/TJ
  - 基准：适用于商业和公共机构固定燃烧，按归属的管道天然气低位热值能量每 TJ 计，见 IPCC《能源》表 2.4。乘以有记录的化石燃料能量，单独核算非化石源部分。有直接实测或更匹配的燃料专用因子时优先采用。
  - 基准类型：燃料清单（`fuel_inventory`）
  - 证据类型：外部来源（`external_source`）
  - 来源：`ipcc-energy-2006`

### 过程：许可设备、车队及场所的全寿命使用（`service_assets`）

#### 输入

##### 产品流

###### 机关检查巡回使用的轻型乘用车（`inspection_fleet_car`）

依实际车辆登记和技术数据集，含有据寿命及维修。如车辆完整服务数据集未覆盖制造及退役，再独立计入。

- 选定流：机关检查巡回使用的轻型乘用车
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`chi-fleet-facility-management`, `chi-oig-fleet-data-2022`, `eu-pef-2021`

###### 许可人员使用的笔记本电脑（`licensing_workstation`）

识别实际设备类型、完整寿命和案卷专用或共享驱动量。对有凭证的其他现场设备和供方自有托管资产分别建模。

- 选定流：许可人员使用的笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`chi-retail-food-license`, `chi-fleet-facility-management`, `eu-pef-2021`

###### 监管现场检查用电子探针温度计（`inspection_probe_thermometer`）

有设备实际使用凭证时，按设备件数及全寿命使用归属。记录校准、维护、更换及退役，避免归入经营者自有工具。

- 选定流：监管现场检查用电子探针温度计
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`chi-regulatory-inspection-requirements`, `eu-pef-2021`

#### 输出

##### 废物流

###### 许可办公室报废笔记本电脑（`licensing_discarded_laptop`）

依据资产编号或可追溯的同配置设备批次，将市政许可办公笔记本电脑的退役记录与接收方记录核对。区分实际弃置的设备与仍在使用、转移后继续使用或进入回用的设备。仅当经核实的接收处理过程按件计量且设备及处理范围一致时，采用本行件数。若接收处理过程按质量计量，则使用匹配的 kg 废物流。从同一设备或批次的接收称重凭证取得净 kg。仅记录毛重时，扣除包装和容器皮重。另行处理的拆卸附件或部件单独核算。若其质量已计入接收重量，则从本项质量中扣除。仅在有记录的前瞻情景中，可用相同配置及交接范围的设备质量规格推算净 kg，并标明为估算。采用现有全寿命使用驱动量，对相符的接收处理负荷分配一次。购置或资产清单未涵盖该处理时，才单独计入。无法证明实际处理路径、计量单位或数量时，将该交换记为未决。

- 选定流：许可办公室报废笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：采用经核实且与按件处理过程匹配的弃置件数，按现有全寿命驱动量归属后以每参考流报告。按 kg 处理时匹配相应质量废物流，依据同一设备或批次的净接收质量计算。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`chi-fleet-facility-management`, `eu-pef-2021`
- 数量范围：按件处理交接核对
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：item/item
  - 基准：仅当接收方按件计量且处理范围与市政许可办公笔记本电脑一致时适用。可归属件当量除以接收方在相同设备编号或批次下确认的正弃置件数。按现有全寿命使用驱动量分配，并核对其他使用份额及余量。设备继续使用、转移后使用或回用时，不计入弃置件数。按质量处理时，依据追溯到同一设备或批次的净接收 kg 核算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

### 清单适用规则

清单列出各阶段待核实的独立交换。仅在相关工作有实物证据时启用条件条目。按实际流身份、单位、来源和去向补录其他重要实物流，披露未知流、可证实零值以及替代量。案例及城市层面报告仅提供活动和数据采集线索，无法给出检查小组或案卷耗用量。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `trace_docket_and_visits` | 直接归属及联合阶段 | 记录允许时，将耗材、许可工作人员作业及每项现场活动归属到关联的初始案卷。一次到访有多种目的时，先划分任务及可归属设备使用。对剩余联合资源池，声明全部案卷和非许可用途，采用经核实且与资源相关的时间、停靠点或其他有据实物驱动量。未获许可、未结案及其他案卷使用共享池时，均保留在共享分母。 | `chi-case-inspections-3035897`, `eu-pef-2021` |
| `share_circuits` | 车辆及外购客运 | 采用有记录的行程分段，包括出车、返回及空驶段。专用行程直接归属服务；共享行程按其实际服务的受益检查活动或旅客实物服务，以有据行程驱动量在全部受益方间分配。分配里程、油耗和充电量与同一车辆和时段对账。供应方打包车辆运行与市政燃料、电力、尾气及资产交换分开。 | `chi-oig-fleet-data-2022`, `eu-pef-2021` |
| `share_public_office` | 公用设施、空闲负荷及数字系统 | 将实物表计匹配场址和用途。分配前扣除单独计量的负荷。照明和空调供暖按相关服务或占用面积时间及实测负荷分配，人员支持设施按有记录的适用占用量分配，数字负荷采用同质可计量的计算、存储或网络活动。按用途记录空闲及预留资源，再以有据使用或承诺容量将支持性常态负荷分配给全体受益方。记录余量份额并说明处理。服务负荷差异显著时，不用费用、发证量或粗略交易数分配。 | `chi-fleet-facility-management`, `eu-pef-2021` |
| `share_full_service_life` | 重要共享资本品 | 按声明的研究方法筛查资本品重要性。对纳入的车辆、设备、文档或托管基础设施及建筑部件，以有凭证的全寿命基准归属各项购置、重要维护、更换及报废阶段。各资产按因果关系使用车辆里程、设备活动时间、托管工作负荷或服务面积时间。覆盖其他公共及外包用途、停机、未分配容量和退役去向。记录全寿命内实测与预估部分，并避免与打包运行或采购资本品数据集重叠。 | `chi-fleet-facility-management`, `eu-pef-2021` |
| `keep_outputs_distinct` | 许可、通知及检查证据 | 签发且可取得的首次完整许可证是唯一符合条件的产出。内部检查结论、付款确认、前置条件确认及复印件属于行政证据。排除为独立授权产品开展且可单列的直接工作，在归一化前先分配真正共享负担。废弃物流按有据接收去向归属。 | `chi-inspection-existing-license-status`, `chi-business-license-metadata`, `eu-pef-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `collect_case_gate` | `licence_docket` | 许可产出及案卷关联 | 官方案卷、签发台账、CDPH 观察记录及发放或可领取审计记录 | 去标识案卷、经营者及场所编号、申报活动、申请链、首次接收或符合范围的受理活动、前置条件及案卷操作时间、检查编号及目的、签发机关及状态、记录的签发及首次发放、中断及结案状态 | 将机关与经营者场所案卷关联到公开许可证身份及实际到访编号。以签署状态和可获取证据核对外包或支持工作及事件历史。在报告中隐藏非公开标识。 | 件及 min | 按案卷活动和发放逐笔，并在期末汇总 | 从前期和本期的完整案卷周期至首次发放 | 负责的 BACP 办公室、受托部门及参与的 CDPH 辖区 | 每参考流 | 同步案卷、重复记录处理、授权记录及发放渠道证据 |
| `collect_docket_stock` | `licence_docket` | 案卷物资、实际邮寄及废物处理 | 库存台账、打印队列、邮寄记录及废物联单 | 期初期末库存、到货、领用、退库、净库存质量或件数及单件质量、打印批次和案卷关联、首次寄送服务及目的地、销毁纸质量、接收方和处理方式 | 可直接追溯时直接归属，按实际用纸或称重纸张核对共同打印批次。核实包裹或信函基准，核对外购服务已经包含的销毁过程。 | kg 及 Item(s) | 按领用、库存变动或计量处置批次 | 匹配作业和案卷发放日期 | BACP、支持性文档中心及发放渠道 | 每参考流 | 可追溯库存计数、期末记录、实际打印及邮寄记录、核实的处理链 |
| `collect_site_check` | `field_inspection` | 必需现场查验的直接工作及资源 | CDPH 派工、检查结论、设备日志、库存及实测用量或废物记录 | 到访编号、案卷关联及目的、日期、分任务时间、检查结论、物资构成和实际领用退回量、物品身份、测量条件、观察到的增量用水及排水、校准及废物交接、查验批次编号、物理边界和起止时点、按来源记录的跨界进液立方米（含试剂载液）、边界内期初和期末液体存量、接收排口和实测入管量、其他去向、统一的体积及计量基准 | 观察或汇集任务记录。剔除经营者日常活动，对账实际单案卷或共同支持活动。有实测零值时留存证据，未知量另作标记。对许可查验用液，划定批次边界和计量时段。按来源计量跨界进液，记录同一边界内期初期末液体存量及对应排口的实测排水。区分内存量调动和外部进液，各归入相应计量一次。核对其他排口、蒸发、存量变化和计量不确定性。平衡证据不完整时使用经核实的排水实测值并标记未知。 | min、kg、Item(s) 及 m3 | 按计划及实际现场事项和相关返工逐笔 | 自关联准备至向 BACP 转交检查结论 | CDPH 办公室及所到访场所 | 每参考流 | 案卷关联、准确任务及资产边界、计量记录和废物交接、批次边界和起止时点、进液按来源的实测记录、期初期末存量记录、接收排口实测体积及其他去向记录 |
| `collect_route` | `inspection_mobility` | 机关自营与外购出行 | 派工、里程表或定位日志、加油或充电及出行凭据 | 到访目的、停靠及分段时间、车辆及乘客距离、充电表、能耗及燃料身份、数量和时段、车辆技术、运行责任、出行受益方、实测或有据因子及边界 | 核对完整行程日志及车辆相应时段油耗或牵引用电。用替代记录核查定位缺失，区分未发生外出行程的派工和实际出行但未完成的检查。 | km、L、kWh、person-km 及 kg | 按行程及加油或充电时段 | 匹配燃料或充电核算时间窗内的所有行程段和用户 | 市属车库、机关及外包行程和实际场所 | 每参考流 | 里程表或路线核对、实际载客、表计及库存佐证、来源覆盖范围 |
| `collect_utilities` | `licensing_facilities` | 办公公用设施及卫生、固定源排放 | 表计拓扑、账单、占用及设施运行或排放记录 | 表号、分区及用途、服务面积及带时间的占用、用能用水单位及条件、供应、记录的停机和场址排除项、污水去向和含燃料、排放及处理边界的能源报告 | 按所服务用户对账供应方账单和分时表计记录。共同总表剩余分配前先扣除归入车队及服务器的负荷。 | kWh、m3 及 kg | 按表计时间窗及每个账单结算期 | 匹配时段内的服务活动及有据的相关空闲和共享负荷 | 限参与的办公区及辅助设施分区 | 每参考流 | 校准的公用设施、有据的服务场所范围、排放口记录及估算凭据 |
| `collect_host` | `licensing_facilities` | 初始案卷数字处理及存储 | 工作负荷日志、托管服务边界、表计及合同记录 | 任务及档案类别、计算时长或能耗、存储时间、数据传输、经审察的空闲容量、场址附加负荷、供方数据中心和电力地域、共享系统用户及匹配服务边界 | 按计量的工作负荷和能耗或经佐证的供方清单归属。保留场址与设备表计范围及已分配的托管、网络和资本品内容。分配前核实案卷办理期间的保存与后台备份。 | kWh、h、分配的设备小时和计量的存储时间 | 按工作负荷样本及具代表性的空闲时间窗和合同周期 | 自符合条件的初始受理至发放并包含案卷办理期间存储 | 声明的市政 IT 系统及适用供方系统 | 每参考流 | 用量核对、表计及场址、基础设施数据集和边界凭证 |
| `collect_assets` | `service_assets` | 重要资产全寿命份额 | 机关或供方资产台账、采购、使用及退役证据 | 资产编号和技术配置、部件和购置数据、投运及退役日期、按所有受益方的实际及预计实物使用量、待机与停运、维修、更换、转移和废物去向、同一设备或批次的退役及弃置件数、继续使用和回用或转移记录、接收方及处理范围、处理原单位、称重凭证和皮重、另行处理的附件或部件、情景所用设备质量规格 | 识别采购数据覆盖的阶段，以完整有效寿命匹配实物使用量。对账共享及未分配份额，区分维修对象及实际或预估最终去向。将设备或批次与接收凭据匹配，区分弃置、转移及回用。核对接收过程单位。按质量处理时记录接收方的净 kg。用毛重推算时扣除皮重。仅当接收重量已包含另行处理的附件或部件时，才扣除该部分。有记录的前瞻情景使用匹配设备配置及交接范围的质量规格，并标记估算。按现有全寿命驱动量归属一次，核查购置或资产清单覆盖。路径、单位或数量不可核实时记为未决。 | 按实物记录使用 Item(s)、kg、km、设备小时或面积时间 | 按设备台账变动及清单期末 | 完整已用及剩余寿命，明确预估 | 声明的市政、受托部门及适用托管资产 | 每参考流 | 资产台账、供应阶段边界、实际使用、可比预测和最终去向证据、匹配的处理接收凭据与单位、净重和皮重记录，或有记录情景中的匹配设备质量规格 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_initial_case_window` | 签发计数 N 及在办案卷 | 识别声明时段内首次符合条件的发放。独立将期初在办初始案卷和本期接收的初始案卷，与首次完整发放、驳回、撤回或取消、其他路径或移交及期末在办案卷对账。期末每条初始申请链归一项状态。在办案卷单列已签发待发放状态。用同一案卷编号结转跨期直接工作，纳入本期已发放案卷全部可追溯的直接工作，包括准备和关联的发证前重试。未成功和仍在办案卷的直接工作分别报告。仅在资源确属共享时向已发放案卷分配。 | 关联阶段台账、案卷活动历史及去重后首次发放证据 | 以件计的不同首次完整许可证 N 及独立案卷状态台账 | `chi-case-license-3035897`, `chi-case-inspections-3035897`, `chi-business-license-metadata` |
| `close_physical_records` | 案卷、现场使用及废物交换 | 将期初库存及入库与期末库存、扣除退库的有据领用和其他调拨对账。将相关物品归实际任务。需要时以经验证的代表性单件质量将件数换算为质量。取用及排放分别对账，仍然保存的库存和证据与已记录废物区分。在声明清单完整前解决未知质量、等级、身份或处置去向。 | 物料领用、活动记录、库存期末数据、单件称重、增量用水及接收方 | 按实测质量、体积或件数归属的交换量 | `chi-regulatory-inspection-requirements`, `chi-fleet-facility-management` |
| `allocate_route_and_direct_release` | 出行服务量、用能及直接排放 | 仅在乘客距离基准下，将有凭证的各段距离与实际乘员数相乘。按加油和期初期末库存或等效实测量对账同一车辆及时段的可耗燃料。采用匹配的实物行程份额或实测能耗分配共享能耗。仅以技术相容且采用其原生燃料基准的尾气或固定源耗用因子推导直接燃烧物质，有据换算只做一次。相关时逐项报告其他实测物质或非尾气排放。 | 分段行程编号、乘员记录、里程表、燃料及充电记录、相容因子范围 | 归属的乘客距离、燃料及电力和直接质量交换 | `chi-oig-fleet-data-2022`, `eu-pef-2021` |
| `attribute_shared_pools` | 服务时段及全寿命份额 | 对各实物同质池先扣除有实测直接归属的量。剩余实物量乘以已完成且符合条件案卷的适用驱动量在全部相容驱动量中的占比。对各纳入的资产阶段，将阶段量乘以对应的合格案卷全寿命使用份额。按相同实物基准核对余量、其他用户及空闲容量。测试重要的其他分配方案，区分时段使用与全寿命利用。 | 匹配的表计或资产阶段量、合格驱动量及完整时段或全寿命驱动量 | 归属实物量及对账后的非合格和余量份额 | `chi-fleet-facility-management`, `eu-pef-2021` |
| `normalize_first_licence` | 符合条件的首次许可及归属交换 | 对每项实际同质交换，汇总可归属符合条件案卷和阶段的量一次，包括同批发放有据的跨期及共享份额。用同一经核实的正整数 N 作除数。日期范围、申请路径、范围假设或边界变化均须重新全面核对实物量和 N。 | 归属案卷的交换总量及经校验的 N | 以原生单位或有凭证换算单位计的每份首次许可数量 | `chi-case-license-3035897`, `eu-pef-2021` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `linkage_and_event_precision` | 申请、检查、签发及发放关联 | 用适用的官方许可证和案卷编号建立可复核的跨部门关联。核实活动目的、状态和日期精度。记录首次可领取证据和仍未知的准确时点。公开案例观察与参与的案卷记录分开，移除不必要的个人标识。 | 公开记录、关联表及经授权、受控访问的档案 |
| `observed_and_unknown` | 清单及路线 | 逐实物流记录独立供方及经营者边界、原始单位、实测值及有凭证估计。真零值附理由，未解决数值标记为缺口。检查通过、历史车队研究或预算均不能证实具体耗用。 | 库存采购记录、校准测量、行程、账单和交接凭据 |
| `periods_and_counter_claims` | 跨期案卷工作及共享资源 | 记录时间、分区、负责部门、车辆或供方、工作组合及清单完整度。审查声称使用同一行程、办公负荷或数字容量的案卷和其他服务。解释采用有据分配及寿命备选方案时的敏感性。 | 时段和案卷对账、表计结构、驱动量台账及全寿命证据 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `check_route_and_output` | 符合范围的法定服务 | 要求首次非附条件的市级完整签发及符合条件的固定场所有座就餐餐厅首次可领取的证据。拒绝只有付款、附条件批准、检查、未发放决定、目的冲突或场所与经营者身份不符的候选号。后续巡查不纳入初始作业。 | `chi-retail-food-license`, `chi-case-license-3035897`, `chi-case-inspections-3035897` |
| `reject_invalid_issue_count` | 参考分母及案卷组 | 拒绝缺失、零、负数、非整数或非有限值 N。拒绝重复首发、将无关或未获许可案卷直接作业归入合格活动、无法对账的期初期末案卷状态变动以及重大合格前期工作缺失。 | `chi-business-license-metadata`, `chi-case-license-3035897` |
| `reject_driver_and_inventory_mismatch` | 实物量、共享池及生命周期 | 拒绝非正或非有限的除数、不相容分母及单位、超出零至一的份额、重复的公用设施用量、行程或关联资产以及重大而未解释的不完整资源池。拒绝无依据替代量和未经验证的重要处理去向。未知量与实际零用量分别记录。 | `chi-oig-fleet-data-2022`, `eu-pef-2021` |
| `check_comparability` | 比较及下游用途 | 比较须有证据证明初始授权范围、餐厅路径、交付与案卷状态、相关地域供方、实际工作量和归属规则等效。披露复检、审查结构、受理和发放方式、出行、公用设施及共享资本品的差异。环境交换不能用来推断合规风险或人员绩效。 | `unsd-cpc-3-0-explanatory-notes`, `chi-retail-food-license`, `eu-pef-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 符合条件餐厅首次获得完整市政许可的环境清单 |
| allowed_use | 法定边界等效且实物前景、部门职责及处理边界实质相符的芝加哥报告时段 |
| excluded_use | 餐食供应、单次检查、咨询筛查、后续公共卫生巡查、独立授权及宽泛的餐厅许可 |
| required_metadata | 适用部门程序、案卷和场所边界、事件关联及时间、签发及首次可领取、时段及结案状态、派工和场所证据、机关和外包边界、资源数据集及分配 |
| required_quality_disclosure | 供方及报告时段、有凭证的覆盖范围和未解决缺口、案卷及出行组合、估算、实际零值及资本品、共享负荷、运输的敏感性 |
| update_trigger | 管辖规则、许可类别、决定机关、检查或签发流程、车队、外包托管、办公服务或实物来源范围变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-3-0-explanatory-notes` | official_guidance | [联合国统计司，CPC 3.0 解释性说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), 2025 年 6 月，第 492–493 页，子类 91135 | 餐厅经营监管及相邻独立产品 |
| `chi-retail-food-license` | official_guidance | [芝加哥 BACP，零售食品经营许可证](https://chicago.gov/city/en/sites/chicago-business-licensing/home/restaurantscafesgrocerystoresandmarkets.html), 申请及运营要求 | 初次许可程序、前置核查及独立持续监管 |
| `chi-business-license-metadata` | official_guidance | [芝加哥数据门户，营业许可](https://data.cityofchicago.org/Community-Economic-Development/Business-Licenses/r5kz-chrr), 说明及字段定义 | 初次申请、官方签发字段及状态，以及变更和续期区别 |
| `chi-food-inspection-metadata` | official_guidance | [芝加哥数据门户，食品检查](https://data.cityofchicago.org/Health-Human-Services/Food-Inspections/4ijn-s7e5), 说明及字段定义 | 检查编号、类型及所观察的结果 |
| `chi-case-license-3035897` | official_guidance | [芝加哥 BACP 营业许可，许可证 3035897](https://data.cityofchicago.org/resource/r5kz-chrr.json?license_number=3035897&%24select=id%2Clicense_id%2Clicense_number%2Cdoing_business_as_name%2Clicense_description%2Clicense_code%2Cbusiness_activity%2Capplication_type%2Capplication_created_date%2Capplication_requirements_complete%2Cpayment_date%2Cconditional_approval%2Clicense_approved_for_issuance%2Cdate_issued%2Clicense_status%2Clicense_start_date%2Cexpiration_date), 官方 API 摘录，记录 3035897-20251118 | 登记有座就餐活动的实际非附条件初次签发 |
| `chi-case-inspections-3035897` | official_guidance | [芝加哥 CDPH 食品检查，许可证 3035897](https://data.cityofchicago.org/resource/4ijn-s7e5.json?license_=3035897&%24select=inspection_id%2Cdba_name%2Clicense_%2Cfacility_type%2Crisk%2Cinspection_date%2Cinspection_type%2Cresults&%24order=inspection_date%20asc%2Cinspection_id%20asc&%24limit=100), 官方 API 摘录，检查编号 2619866、2626850 和 2630294 | 签发前的 Not Ready 及 Pass 分别记录，以及之后的 Canvass |
| `chi-inspection-existing-license-status` | official_guidance | [芝加哥许可申请检查](https://webapps1.chicago.gov/RestaurantLicenseInspections/home), 关于检查通过与签发的门户说明 | 单凭 CDPH 或其他部门检查通过不能证实首次签发 |
| `chi-regulatory-inspection-requirements` | official_guidance | [芝加哥食品经营场所许可要求](https://webapps1.chicago.gov/healthinspection/licrequirements), 场地条件和卫生标准 | 现场实物查验范围，与餐厅运营及清单实物量的区别 |
| `chi-zoning-review` | official_guidance | [芝加哥商业事务与消费者保护局，分区](https://chicago.gov/city/en/depts/bacp/supp_info/zoning.html), 营业许可分区审查概述 | 许可案卷所需的分区确认 |
| `chi-fleet-facility-management` | official_guidance | [芝加哥市，Moving Chicago Forward](https://movingforward.chicago.gov/download/Moving%20Chicago%20Forward.pdf), 第 129 页，车队及设施管理 | 市政车队、设施公用资源、文印及邮寄作为资源采集范围 |
| `chi-oig-fleet-data-2022` | official_guidance | [芝加哥监察长办公室，2022 年第三季度报告](https://igchicago.org/wp-content/uploads/2023/08/OIG-Third-Quarter-2022-Report.pdf), 第 32 页，非公共安全车辆 GPS 通知 | 车队数据来源及历史报告限制，无案卷清单估计 |
| `eu-pef-2021` | official_guidance | [欧盟委员会建议 (EU) 2021/2279，PEF 附件 I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), 第 4.4.3、4.4.4 及 4.5 节，PDF 第 54、59 及 87 页 | 运输参数、附条件的资本品相关性及拆分或实物分配，不为芝加哥提供数值输入 |
| `ipcc-energy-2006` | method_factor | IPCC《2006 年国家温室气体清单指南》第 2 卷《能源》，表 2.4 和 3.2.1。[整卷留存件](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf) | 匹配燃料和燃烧类别的化石 CO₂ 因子不确定性，以低位热值燃料能量为基础。 |
