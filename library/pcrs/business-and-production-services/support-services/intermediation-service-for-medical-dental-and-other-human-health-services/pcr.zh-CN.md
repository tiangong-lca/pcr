---
pcr_id: pcr.business-and-production-services.support-services.intermediation-service-for-medical-dental-and-other-human-health-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 已确认牙科预约的有偿数字撮合服务

## 1. 范围与适用性

本 PCR 涵盖一次由独立数字平台撮合、牙科机构确认且已核对由机构支付并留存正净额预约费用的预约。用户是与其匹配的牙科服务提供者的新用户。限于普通非紧急牙科预约。平台提供发现、预约和电子协调，独立机构接受预约，并另行提供后续牙科服务。CPC 3.0 子类 85720 涵盖医疗、牙科及其他人类健康服务的有偿撮合，包括就诊预约，也涵盖其他渠道和付费安排。本方法限于所述由机构付费的数字牙科预约撮合途径。[来源：`unsd-cpc-health-intermediation-2025`]

Zocdoc 发布的 Absolute Dental 第一手案例说明独立牙科机构实际使用该预约平台，报告平台启用后的真实预约和首次到诊，并报告自 2025 年 6 月以来的增长。案例中，付费赞助展示是与预约平台并用的独立服务。Signature Dental Partners 的另一案例也报告实际预约，并分别描述推广和排期产品。这两份参与方报告证实实际发生的平台撮合业务。Absolute Dental 的数字由机构提供，未经独立核实。两个案例均未公布经匹配的单笔预约、机构确认、支付及抵扣状态或环境清单。[来源：`zocdoc-absolute-dental-case`、`zocdoc-signature-dental-case`]

Zocdoc 的操作指南区分收到预约、机构确认、修改及取消。公开计费条款区分有偿平台发现预约和免费渠道，并说明抵扣。业务统计定义区分预约和按约实际到诊。美国医疗保险和医疗补助服务中心（CMS）在其现代预约计划中列出 Zocdoc，该计划将预约发现、预订和管理列为不同的数字功能。这些资料支持服务及证据模型。应用研究分组当期适用的条款并核对实际条目。公开指南和 CMS 名单不证明历史案例的发票、确认状态、费用或承诺的履行。[来源：`zocdoc-practice-inbox`、`zocdoc-booking-pricing`、`zocdoc-booking-performance`、`cms-modern-scheduling`]

范围排除免费预约、依机构声誉而来的预约、机构自营排期、仅日历软件、广告、名录、咨询和仅转介。排除临床决定、诊前资料采集、诊疗、消费者出行及到诊跟踪。清单不采集个人识别信息、联系方式、年龄、患者或诊疗记录、就诊原因、保险资料、精确地址或预约时间、费用金额。采用与个人数据独立的不含识别信息的预约代号，并采用获准的最少必要证据。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-service-for-medical-dental-and-other-human-health-services |
| classification_refs | CPC 3.0 85720，范围窄于整个子类 |
| covered_products | 数字平台有偿匹配相对于所匹配独立提供者的新用户，预约普通牙科服务 |
| excluded_products | 免费预约、机构自营排期、仅日历软件、独立广告或转介、一般咨询、急诊及牙科诊疗 |
| representative_product | 一笔独立机构已确认、电子安排已闭合且预约报酬已支付并留存的合格预约 |
| production_route | 平台发现及资格匹配 → 机构确认预约并送达预约状态 → 核对变更并验证留存预约费用 |
| market_state | 已确认、电子核对完成且财务结清的预约撮合 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 由独立数字平台为所匹配提供者的新用户撮合一次非紧急牙科预约 |
| How much | 一笔电子安排闭合、机构已确认且机构支付并留存正净额撮合报酬的预约 |
| How well | 使用同一不含识别信息的预约代号关联平台发现资格、机构确认、电子状态送达、变更及重复状态和截点时已支付且净额为正的预约费用。 |
| How long or cycle | 从范围内的平台发现起跟踪该分组，直至预约及所关联财务调整窗口闭合。确认相关预约状态及费用调整窗口均结束后，记录最终观察截点。 |
| reference_flow_link | `closed_booking` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已确认且撮合费用已结清的牙科平台预约服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 独立平台与机构角色; 相对于所匹配提供者的新用户; 符合条件的普通牙科服务和有偿平台发现途径; 机构侧确认及电子送达; 同一不含识别信息的预约代号及最终变更和重复状态; 已结清且留存正额报酬的状态与观察截点; 资源期间和汇总地域; 工作负荷和上游覆盖 |

应用研究已记录的合格途径和提供者关系。要求来自机构且关联预约确认状态的接受凭证，以及平台电子送达该状态的凭证。仅有自动提交回执或用户有意到诊的标识均不能证明机构接受。关联费用已支付入账、留存净额为正且不存在未解决争议或调整时计一次。已全部取消、拒绝或全额抵扣的预约不计，仍须付费的完全取消预约也不计。改期仅在同一合格预约仍保持关联且机构确认最终安排时计一次。到诊不影响计数资格。[来源：`zocdoc-practice-inbox`、`zocdoc-booking-pricing`、`zocdoc-booking-performance`]

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_closed_booking` | reference product | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 通过 cp_close 核实在声明截点去重、核对后已接受且财务结清的一笔预约。 |
| `measure_work_energy` | discovery_power, booking_power, clearing_power | 能量 | kWh | 使用与所述活动、期间和实际场所相符的实测或核对电量。分配互不重叠的共用用电份额，保留其分子。 |
| `match_hosting_basis` | booking_hosting | 时间 | h | 将一种明确、等效计算容量的计量小时数匹配至容量及单位一致的供应商清单。 |
| `measure_notification` | booking_notification | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 按相匹配的供应商计量基准，计数实际外部处理的预约状态邮件及相关纠正。邮件计数属于投入量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在有记录的机构付费安排下，平台实际发现由独立机构提供的普通牙科可预约时段 |
| starting_condition_role | foreground_start |
| product_classification_scope | 独立提供的数字平台发现、已确认牙科预约及平台费用核对 |
| recursive_input_rule | 跟踪实际发现与预约工作负荷、电子确认及变更、预约费用结清及供应商资源。核对每一项实物资源由哪个场所或供应商的清单覆盖。 |
| upstream_dataset_requirement | 核验各项用电及外购服务清单的发电结构、期间和范围。按不披露患者或机构级具体地址的粒度匹配实际地域。 |
| disclosure | 渠道、独立性、预约资格和闭合标准、无法匹配或排除的案例、资源范围及期间、分配和证据缺口 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `boundary_marketplace_work` | 纳入平台展示确实可预约的牙科时段及为独立提供者匹配新用户的工作，包括实际可归属的共用容量。分开付费展示、依声誉进入的预约渠道和仅日历软件。 | unsd-cpc-health-intermediation-2025, zocdoc-absolute-dental-case, zocdoc-booking-pricing |
| `boundary_confirm_and_clear` | 纳入匹配平台服务中机构行政预约确认的电子传递及核查、纠正及费用工作。仅当机构排期工作是专为所撮合预约实际开展，且可在声明的前景中独立量化时纳入。排除机构一般间接活动、临床活动、独立诊前资料采集和无关付款工作。 | zocdoc-practice-inbox, zocdoc-booking-pricing, zocdoc-booking-performance |
| `boundary_supplier_overlap` | 根据实际供应商用量和范围，纳入可归属于发现、确认、变更通知或费用结清的独立外购资源负荷。归属前划分供应商覆盖与自有或合作方运营。 | ghg-product-standard-2011 |
| `boundary_minimized_evidence` | 使用获准的角色、渠道、结果及带期间的状态凭证。保留财务结算标识和经脱敏的资源数据，避免个人、临床及联系方式信息、金额或精确地点。 |  |

## 6. 过程清单结构

筛查人员及信息技术设备实际用电、场所供热或制冷和待机用量、设备制造、网络和存储、外包预约通知和费用处理、材料使用和废物。清单卡未覆盖的任何重要资源分别增列原子交换，使用经核验单位、适用采集方法和相容上游清单。独立核实预约费用状态及支撑该状态处理所需资源。分别记录实证无用量、独立运行且排除的活动和未解决的重要用量。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| discover | 将可预约牙科时段匹配至合格需求 | required | 已记录平台途径和可归属的实际工作 | foreground_production | 每参考流 |
| confirm | 确认并电子送达预约状态 | required | 独立机构确认和对应电子送达关联至合格预约 | foreground_production | 每参考流 |
| clear | 核对预约变更并结清撮合服务 | required | 截点前最终预约及已支付留存的费用凭证一致 | foreground_production | 每参考流 |

### 过程：将可预约牙科时段匹配至合格需求（`discover`）

#### 输入

##### 产品流

###### 平台发现用交流电（`discovery_power`）

记录平台发现和时段匹配可归属的计量用电。划分广告展示、免费途径和托管供应商已计入的资源。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的实测平台发现用电。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_discovery_power`

### 过程：确认并电子送达预约状态（`confirm`）

#### 输入

##### 产品流

###### 预约确认用交流电（`booking_power`）

记录实际平台或已核实合作方用于预约确认、电子送达及纠正的工作。仅计供应商服务清单未覆盖的电量。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的实测确认用电。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_booking_power`

###### 外购预约处理计算托管（`booking_hosting`）

独立外购且重要时采用。采集和供应商记录中明确小时所对应的等效计算容量。用电、硬件与共用托管各核对一次。

- 选定流：预约处理计算托管服务
- 流属性/单位：时间 / h
- 数量规则：每参考流可归属的实测计算容量小时。
- 数值来源模式：`foreground_record`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_booking_hosting`

###### 外购预约状态邮件服务（`booking_notification`）

独立外购且重要时采用。将实际预约状态邮件处理与每封已处理邮件的相容供应商清单匹配。纳入有证据的确认及纠正邮件，区分无关推广和诊前资料采集。其他传输渠道达到重要程度时作为独立交换筛查。仅凭邮件收发不能证明机构接受。

- 选定流：牙科预约状态邮件处理服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流可归属的已处理预约状态邮件。
- 数值来源模式：`foreground_record`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_booking_notification`
- 来源：`zocdoc-booking-email`

### 过程：核对预约变更并结清撮合服务（`clear`）

#### 输入

##### 产品流

###### 预约及费用核对用交流电（`clearing_power`）

记录核对预约状态、平台费用结清及费用纠正的实际用电。核对共用行政工作和供应商覆盖范围。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的实测核对用电。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_clearing_power`

#### 输出

##### 产品流

###### 已确认且撮合费用已结清的牙科平台预约服务（`closed_booking`）

匹配机构确认、电子状态送达和经核验的留存报酬后，合格预约计一次。排除全部取消、重复及未解决的情况。

- 选定流：已确认且撮合费用已结清的牙科平台预约服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_close`
- 来源：`zocdoc-absolute-dental-case`, `zocdoc-practice-inbox`, `zocdoc-booking-pricing`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `allocation_workload` | 将实测平台发现、确认和费用工作与广告、免费渠道及其他产出细分。按经证实的因果用量分配仍共用的资源份额，例如同一资源池的可比计算小时或经核实的共享行政工作站占用分钟数。驱动量总数与计量采用相同范围和观察期间。 | ghg-product-standard-2011, zocdoc-absolute-dental-case, zocdoc-booking-pricing |
| `allocation_exceptions` | 保留与合格分组的产出存在因果关系的实际搜索、重复处理、全部取消或抵扣预约的工作及纠正负荷。排除独立提供的工作。分母仅含已接受预约。零产出分组单列实际资源用量，不计算单位结果。 | ghg-product-standard-2011, zocdoc-practice-inbox, zocdoc-booking-pricing |
| `allocation_no_double_count` | 核对设备和供应商覆盖。仅记录互不重叠的交换份额，包括有证据支持的实际重试容量。预约费用、赞助支出、到诊数及原始邮件计数均不构成实物负荷或共用资源驱动量的替代值。 | ghg-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_discovery_power` | discover | discovery_power | 电表或账单与汇总平台工作记录 | 电量、期间、已核实平台活动、共用驱动量及总量、渠道类别 | 将实测用电归于平台匹配，剔除广告及免费渠道重叠用量 | kWh | 每个计量期间 | 匹配分组的实际发现活动 | 汇总的平台运营地域 | 每参考流 | 场所电力、用量及渠道核对 |
| `cp_booking_power` | confirm | booking_power | 电表或账单及确认工作记录 | 电量、期间、处理及协调用量、重叠及供应商覆盖范围 | 按实际预约及电子送达负荷匹配平台运营方或可归属合作方电力份额 | kWh | 每个计量期间 | 实际预约和核验窗口 | 已覆盖的平台或合作方资源地域 | 每参考流 | 计量凭证及相匹配活动和覆盖 |
| `cp_booking_hosting` | confirm | booking_hosting | 外购托管用量及服务范围记录 | 时长、容量类别、期间、总工作负荷及可归属工作负荷、覆盖用电和硬件 | 实测小时与实际供应商清单中相同计算容量匹配 | h | 每个供应商用量期间 | 实际托管和关联纠正工作 | 汇总核实的托管资源地域 | 每参考流 | 供应商范围、实测容量小时和清单匹配 |
| `cp_booking_notification` | confirm | booking_notification | 供应商处理及覆盖记录 | 期间、确认及纠正邮件计数、实际重试范围、已覆盖资源 | 计数供应商证明已处理的预约状态邮件及相关重试，匹配每封已处理邮件的供应商清单 | Item(s) | 每个供应商用量期间 | 确认及变更活动 | 汇总的供应商资源地域 | 每参考流 | 供应商凭证及每封已处理邮件的计数基准 |
| `cp_clearing_power` | clear | clearing_power | 电表或账单及行政核对日志 | 电量、期间、实际预约闭合及费用调整工作负荷、归属依据 | 将实测设施或工作站用电分配至实际闭合及异常处理，扣除已分配份额 | kWh | 每个计量期间 | 预约闭合及财务核对至截点 | 平台核对资源覆盖范围 | 每参考流 | 用电记录及互不重叠的核对范围 |
| `cp_close` | clear | closed_booking | 相互关联的平台、机构及费用结清状态凭证 | 不含识别信息的预约代号、独立角色、有偿发现及新用户资格、机构确认状态、电子送达、最终重复和取消状态、支付入账及正额留存标识、截点 | 将最低限度的平台及机构记录与同一预约代号下的脱敏结算确认匹配。核实已付款，发票本身不足为证。核对相关变更、抵扣和争议。 | Item(s) | 各合格并已核对预约一次 | 从发现至截点，含规定的调整窗口 | 平台和独立机构职能 | 每参考流 | 来自机构的确认、电子送达及脱敏的正额费用已支付核对证明 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `derive_eligible_denominator` | closed_booking | 通过 cp_close 后每笔具备完整凭证的合格预约计一次。未解决预约无计数产出。使用有记录的截点，并保留按排除状态各自统计的数量。 | cp_close | 以 Item(s) 计的已接受预约数 | zocdoc-practice-inbox, zocdoc-booking-pricing |
| `normalize_booking_resources` | discovery_power, booking_power, booking_hosting, booking_notification, clearing_power | 针对相容的每项实测交换，汇总直接归属用量和互不重叠的共用份额，各共用量乘以可归属驱动量占对应驱动总量的比值。经核验的已接受预约数为正时才除以该数。保留各交换分子单位。 | cp_discovery_power, cp_booking_power, cp_booking_hosting, cp_booking_notification, cp_clearing_power, cp_close | 每参考流的归属 kWh、h 或 Item(s) | ghg-product-standard-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_booking_link` | closed_booking | 核实相匹配的角色、渠道、真实机构确认及电子送达和已入账留存的费用。记录最终变更、全部取消和核对完整性。 | 匹配且脱敏的预约、机构、送达和结算入账证明 |
| `quality_resource_boundary` | 所有清单行 | 核对期间和实测分母分组、上游覆盖、共享资源划分以及排除工作的实际范围。披露未知的重要用量和证据有限的估算。 | 计量、用量、分配和供应商范围记录 |
| `quality_minimized_evidence` | 所有清单行 | 仅保留获准的无识别信息关联、状态及汇总资源信息。限制对最少必要凭证的访问。研究数据集排除识别信息、患者或诊疗详情、费用金额及精确地址或预约时间。 | 数据字段和披露审计 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_practice_acceptance` | 要求有效独立机构、符合条件的新用户发现及一次来自机构并与电子送达关联的确认。排除未解决重复、仅预约申请、全部取消和改期后未经确认的预约。 | unsd-cpc-health-intermediation-2025, zocdoc-practice-inbox |
| `validate_fee_closure` | 要求研究观察调整窗口后存在已支付入账且留存正额的撮合费用状态，以匹配记录和适用于该分组的条款为证。标注未解决抵扣及缺失证明。赞助支出或到诊不能作为该凭证。 | zocdoc-booking-pricing, zocdoc-booking-performance |
| `validate_physical_scope` | 核实归属实物资源单位和一笔已接受预约分母、与广告、临床和免费渠道的区分及共享资源和供应商重叠核对。 | ghg-product-standard-2011, zocdoc-absolute-dental-case |
| `validate_safe_evidence` | 核实记录限于获准且无识别信息的状态关联、汇总地域及资源凭证。声明未解决的重要交换、收讫凭证缺失或无支持的数值。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一笔已确认且已结清的有偿数字牙科预约撮合的单元过程或关联前景清单 |
| downstream_use | 为等效独立预约平台服务建立环境模型 |
| allowed_use | 经核实的有偿平台发现途径，接受和核对条件、资源范围及归属可比 |
| excluded_use | 临床护理、到诊或照护结果、健康或经营建议、广告、免费排期及仅日历软件 |
| required_metadata | 研究角色及渠道、新用户关系、接受及财务截点、分组计数、汇总资源地域及日期、范围和供应商覆盖 |
| required_quality_disclosure | 匹配凭证缺口、排除、实际纠正、分配驱动量、不确定性及缺失的实物资源数据 |
| update_trigger | 已确认服务或收费状态、调整政策、数字服务提供者角色或实测资源覆盖的变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-health-intermediation-2025 | official_guidance | [联合国统计司《CPC 3.0 解释说明》，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=455)，第 455 页子类 85720 | 以费用或佣金为报酬的预约撮合，独立于健康服务本身 |
| zocdoc-absolute-dental-case | literature | [Zocdoc 与 Absolute Dental 原始案例](https://www.zocdoc.com/resources/case-studies/absolute-dental-uses-sponsored-results/)，平台、赞助展示和首次到诊结果段落 | 实际牙科平台预约及另有广告服务，报告到诊结果，无逐笔财务或运营记录 |
| zocdoc-signature-dental-case | literature | [Zocdoc 与 Signature Dental Partners 原始案例](https://www.zocdoc.com/resources/case-studies/how-signature-dental-partners-use-sponsored-results/)，平台背景及预约段落 | 另一牙科机构的历史真实预约活动及并存的多种产品途径 |
| zocdoc-practice-inbox | official_guidance | [Zocdoc《如何使用预约收件箱》](https://www.zocdoc.com/provider-help/en/articles/8695490-how-to-use-inbox)，查看、确认和修改预约段落 | 区分接收申请、机构确认、变更和取消 |
| zocdoc-booking-pricing | official_guidance | [Zocdoc《了解 Zocdoc 定价和计费》](https://www.zocdoc.com/provider-help/en/articles/10859404-understanding-zocdoc-pricing-and-billing)，有偿与免费预约、发票及取消段落 | 现行有偿发现与免费渠道、独立广告、发票和抵扣规则，不推断历史费用 |
| zocdoc-booking-performance | official_guidance | [Zocdoc《了解在 Zocdoc 的业务统计》](https://www.zocdoc.com/provider-help/en/articles/10371041-understanding-your-performance-on-zocdoc)，预约与结果 | 区分预约记录和实际到诊 |
| cms-modern-scheduling | official_guidance | [CMS《附加用例：现代预约》](https://www.cms.gov/initiatives/health-technology-ecosystem/overview/early-adopters-all-pledgees/additional-use-case/additional-use-case-modern-scheduling)，承诺和早期参与者 | 独立资料说明数字预约功能，并列出 Zocdoc 为承诺方 |
| zocdoc-booking-email | official_guidance | [Zocdoc《预约后用户从 Zocdoc 收到哪些通信》](https://www.zocdoc.com/provider-help/en/articles/8774519-what-communications-do-patients-receive-from-zocdoc-after-booking)，预约详情邮件段落 | 说明预约邮件以及与诊前资料及到诊消息的区分，不证明外包供应商或机构确认 |
| ghg-product-standard-2011 | standard | [WRI 和 WBCSD《产品生命周期核算和报告标准》，2011 年](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=65)，第 9 章表 9.1 至 9.2 | 共享资源的细分和因果归属 |
