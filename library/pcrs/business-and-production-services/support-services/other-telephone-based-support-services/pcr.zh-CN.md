---
pcr_id: pcr.business-and-production-services.support-services.other-telephone-based-support-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 非营业时段商业来电人工代接及留言送达

## 1. 范围与适用性

本 PCR 涵盖独立服务商在委托商户正常营业时间之外真人接听一通已接通的非紧急商业来电，并经核验将其留言电子送达至商户指定接收职能。签约商户是服务接收方。来电者可以是该商户现有或潜在客户。接收方随后联系来电者在本参考流之外。CPC 3.0 子类 85929 包含电话代接及叫醒等其他支持。本 PCR 仅涵盖真人代接和留言送达。答复实质业务咨询、处理订单或预约、募捐、电话营销及 CPC 85921 的其他呼叫中心工作均在范围之外。[来源：`unsd-cpc-live-answering-2025`]

AnswerConnect 的 Two Men and a Truck 加盟商历史案例记载，外包真人代接团队取代原有的独立语音信箱。服务接收方第一手陈述证实在提供者接听来电后收到电子留言。加盟商保留自身响应职能。Ruby 的 The Broker Network 独立案例中，委托商户描述 Ruby 实际进行溢出真人代接，并将留言转交适当接收职能，由商户员工处理之后的回访。该案例支持区分代接及留言处理、直接转接和后续处理。其公开记录未证实渠道或对应某次非营业时段来电。两个案例均证明已执行服务和各方角色边界，但未提供可用于清单的确切逐通关联、时点、服务期、费用、验收记录或实物资源用量。[来源：`answerconnect-twomovers-case`、`ruby-broker-network-case`]

排除叫醒电话、自动或独立语音信箱、仅转接、作为产出的独立电信服务、外呼、查号、销售和咨询、预约、应急、安保及临床活动。只保留最低必要的关联和状态记录及汇总资源数据。研究记录不保留留言内容、通话录音、电话号码、个人或场址的精确地址、路由或接入细节，以及安保或紧急信息。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.other-telephone-based-support-services |
| classification_refs | CPC 3.0 85929，范围窄于整个子类 |
| covered_products | 外包真人代接非营业时段非紧急商业来电，且同一已接通来电的电子留言送达经独立核验 |
| excluded_products | 未接听或放弃来电、仅转接、仅语音信箱软件、电信产出、外呼、叫醒、销售、咨询、接单和预约、应急及临床服务 |
| representative_product | 一通接通后由真人接听的来电，与签约商户指定职能经核验的一次留言收讫相匹配 |
| production_route | 为约定代接期安排人工值守 → 记录符合条件的已接通真人接听 → 核验电子留言送达及适用纠正 → 核对一次成功交付 |
| market_state | 已送达并核对的代接和留言服务，具有接收方确认 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 由工作人员代接一通符合条件的非营业时段商业来电，将留言电子送达签约商户指定接收职能 |
| How much | 一通已接通来电，具备完成的真人接听及一次经核验交付 |
| How well | 同一不含身份信息的来电代号关联约定非营业时段内的符合条件真人接听，以及声明截点之前的接收方收讫。实质送达差异已纠正或核对排除。 |
| How long or cycle | 活动过程始于经核验真人接听，止于声明观察截点内确认收讫和解决关联交付差异，并纳入匹配期间可归属的人工值守资源。 |
| reference_flow_link | `delivered_answer` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经核验人工代接并电子送达的商业留言服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 外部提供者及既有签约商户服务资格; 约定非营业时段及普通非紧急来电类别; 匿名来电关联代号和经核验真人接听; 接收职能及电子收讫状态; 重复及纠正状态和观察截点; 值守资源分组及覆盖活动期间; 适当汇总粒度的资源地域; 基础设施和供应商覆盖及分配 |

同一符合条件来电和有效电子送达核对后计一次。只有发送登记而没有接收方送达证据、没有真人接听的连通、重复通知或无关代接事件均不能确认为完成产出。同一次成功交付中的多次尝试或纠正留言不增加参考单位。委托商户回访及其响应时间独立于完成判定。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_answer_delivery` | reference product | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 使用 cp_handoff 核验一通已接通的符合条件来电确由真人接听，且电子留言成功送达相匹配的接收职能。 |
| `resource_energy` | ready_electricity, answering_electricity, handoff_electricity | 能量 | kWh | 采用对应实际场址及期间的电量。必要时按有记录的依据换算能量单位。实测分子与接受的交付分母分别处理。 |
| `communications_time` | inbound_voice, message_workspace | 时间 | min 或 h | 已交付连接分钟数及实测工作平台资源小时各自匹配供应商清单。取整或换算须有记录依据。两项服务量均不决定参考产出数。 |
| `device_lifetime_share` | headset_manufacture, workstation_manufacture | 物品数量 | Item(s) | 根据实际设备的可归属使用量及有依据的全寿命使用总量分配制造负荷。运行电力按实际场所或服务边界记录。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 签约商户具备实际非营业时段值守资源，且符合条件可纳入报告的来电进入所声明服务窗口 |
| starting_condition_role | foreground_start |
| product_classification_scope | 一通非紧急商业来电的独立真人代接及经核验电子留言送达 |
| recursive_input_rule | 可归属的值守场所、设备、通信连接和留言工作平台资源各计一次。关联实测接入及供应商覆盖，避免保留接入技术或路由信息。已捆绑资源负荷不得重复计算。 |
| upstream_dataset_requirement | 核验资源地域、日期、实际电力供应和设备覆盖，以及外购连接和留言工作平台服务的范围及单位。识别缺失上游数据。 |
| disclosure | 约定覆盖及相匹配的值守统计范围、已接受来电及送达数、核验截点、线上纠正范围、设备及公用工程和供应商覆盖、分配及缺失证据 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `boundary_staffed_readiness` | 将提供者实际约定非营业时段人工值守及可归属待接资源纳入前景。在相同值守期间计量或分配可观察资源。不得从案例宣传推断工时、人员配置或通话长度。 | answerconnect-twomovers-case, ghg-product-standard-2011 |
| `boundary_live_message` | 纳入实际真人代接、可归属留言准备、经核验电子送达及关联纠正或送达重试工作。要求同一合格来电及有效接收方确认。未成功尝试及重复留言作为核算记录，并计入可归属实际资源，无成功服务计数。 | unsd-cpc-live-answering-2025, answerconnect-twomovers-case, ruby-broker-network-case |
| `boundary_other_services` | 委托商户的响应或次日回访、仅转接、外购服务范围之外的独立运营商活动及进一步客户处理在前景之外。销售接单、建议、预约、应急、临床和独立语音信箱各自评估。 | unsd-cpc-live-answering-2025, answerconnect-twomovers-case, ruby-broker-network-case |
| `boundary_minimized_evidence` | 使用提供者和接收方的范围证明及无法识别个人的事件状态。使用独立于来电号码、身份和留言的匿名关联代号。实际设备和上游资源留存到清单所需粒度。排除通话内容、录音、电话号码、来电者及接收方个人身份、精确地址和接入或紧急信息。 |  |

## 6. 过程清单结构

筛查实际场所用能、单独计量的供热或制冷、运行设备的制造及使用、外购来电连接和工作平台、网络及存储、耗材、废物和场址排放。对于未列但实际存在的重要用量，按相容计量和清单独立增列一个原子交换。分别记录经证实不存在的用量、独立运作且排除的活动和未知用量。在增加用量前核对共享用电与供应商覆盖重叠。来电者个人设备和接收方后续处理属于独立活动。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| ready | 维持经核验的非营业时段人工值守 | required | 已记录符合条件的实际值守待接时段及共用资源负荷 | foreground_production | 每参考流 |
| answer | 代接一通已接通的非紧急商业来电 | required | 提供者记录证实在约定范围内由真人接听 | foreground_production | 每参考流 |
| deliver | 送达电子留言并核对接收 | required | 实际收讫及适用纠正与同一符合条件的已接听来电匹配 | foreground_production | 每参考流 |

### 过程：维持经核验的非营业时段人工值守（`ready`）

#### 输入

##### 产品流

###### 值守待接用交流电（`ready_electricity`）

记录可归属人工值守待接的提供者实际场所用电，包括经核验的等待负荷。共用量扣除已归属的活动用电。用有证据的值守场所资源驱动量和实际观察期间分配共用待接资源。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的实测人工值守待接电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_ready_power`

### 过程：代接一通已接通的非紧急商业来电（`answer`）

#### 输入

##### 产品流

###### 实际接听用交流电（`answering_electricity`）

记录提供者实际接听工作的用电。采用场址或设备实测记录分配共用负荷，并核对场所、待接和外购服务用量的重叠。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的实测接听活动电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_answer_power`

###### 外购来电语音连接（`inbound_voice`）

实际为此工作单独购买时，采用实测接通语音分钟数及相应服务清单。已覆盖的电力和基础设施只计一次。记录量及范围时省去拨打号码、外部地址或接入细节。

- 选定流：入站电话语音连接服务
- 流属性/单位：时间 / min
- 数量规则：每参考流可归属的已交付连接分钟数。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_voice`

###### 接听员耳麦制造份额（`headset_manufacture`）

实际使用时，依据支持的寿命使用总量分配实际接听员耳麦的可归属制造份额。单独说明供应商服务包之外的设备范围。运行负荷按适用用电或外购服务边界处理。

- 选定流：接听员电话耳麦
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流可归属的耳麦制造份额。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_headset`

###### 接听工作站制造份额（`workstation_manufacture`）

实际使用工作站时，跨所有可归属阶段按有依据的寿命使用量分配一次经核验制造清单。把待接或支持用量与同一设备总量核对。

- 选定流：台式接听工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流可归属的工作站制造份额。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_workstation`

### 过程：送达电子留言并核对接收（`deliver`）

#### 输入

##### 产品流

###### 留言交付用交流电（`handoff_electricity`）

计量或分配提供者为准备留言、确认交付及关联纠正使用的实际电力。计入新增量前核对共用仪表及购买平台边界。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的实测交付电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_handoff_power`

###### 外购留言交付工作平台托管（`message_workspace`）

确有单独购买并实际使用时，核算截至交付的可归属托管资源小时，包括观察到的相关核验和纠正负荷。匹配容量和相容供应商清单。只保留资源及覆盖记录。

- 选定流：电子留言工作平台托管服务
- 流属性/单位：时间 / h
- 数量规则：每参考流可归属的实测交付工作平台资源小时。
- 数值来源模式：`foreground_record`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_workspace`

#### 输出

##### 产品流

###### 经核验人工代接并电子送达的商业留言服务（`delivered_answer`）

实际已接通来电在限定服务中获真人接听，且证实其有效留言送达商户指定接收职能后计一次。在观察截点内处理关联重复及实质交付不符。后续回访单独处理。

- 选定流：经核验人工代接并电子送达的商业留言服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_handoff`
- 来源：`answerconnect-twomovers-case`, `ruby-broker-network-case`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `allocation_period` | 可行时将直接计量的实际接听、交付及人工待接负荷拆分。剩余共用资源按有证据的使用驱动量分配给实际约定服务分组，例如共用待接时有依据的预留席位分钟，或共用活动负荷的设备占用时间。使用同一计量服务期间总量。 | ghg-product-standard-2011 |
| `allocation_unsuccessful` | 分别核对未连接、放弃、范围不符、重复及未送达事件，以及任何返工。在契约期间内确有因果归属的未成功工作计入资源清单。只有符合条件且成功送达的来电进入接受产出分母。观察期内成功数为零时保留资源记录，该期间不产生归一化产出。 | ghg-product-standard-2011 |
| `allocation_deduplicate` | 各仪表、设备份额或供应商覆盖只计一次。估计剩余工作量之前，先拆分服务包覆盖。采用实测资源驱动量及有记录的预留情况。费用或公开宣传的人员或通话量均不能测定用量。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_ready_power` | ready | ready_electricity | 电表及汇总值守记录 | 场址类别、电量、期间、实际人工待接时间和共用驱动量、拆分的活动负荷 | 将观察到的待接及人工值守资源与场所实测量核对 | kWh | 每个计量值守期间 | 实际声明覆盖及待接期间 | 提供者工作场所汇总地域 | 每参考流 | 电表或账单、不识别个人的值守和分配证据 |
| `cp_answer_power` | answer | answering_electricity | 电表或账单及汇总代接工作记录 | 场址类别、kWh、期间、实际活动及总驱动量、仪表共用范围 | 将实际接听工作与仪表计量核对并扣除重叠待接量 | kWh | 每个计量区间 | 与值守分组关联的实际接听期间 | 提供者实际运营地域 | 每参考流 | 计量证据和角色及工作量记录 |
| `cp_voice` | answer | inbound_voice | 供应商时长及范围记录 | 服务期间、实测接通分钟、可归属用量、纳入资源边界 | 通过汇总记录将实际交付时长与供应商单位和核定范围匹配 | min | 每个计量或账单期间 | 符合范围的期间及接通活动 | 经核验的汇总服务地域 | 每参考流 | 供应商范围、实测时长及分配凭证 |
| `cp_headset` | answer | headset_manufacture | 设备登记册及使用记录 | 耳麦资产类型、可归属使用量、全寿命用量及工作覆盖 | 核对同一设备归属用量及寿命使用总量并匹配制造清单 | Item(s) | 每个期间内的设备 | 跨可归属阶段的工作窗口 | 覆盖运行设备的范围 | 每参考流 | 设备记录和有依据的制造及寿命使用证据 |
| `cp_workstation` | answer | workstation_manufacture | 设备登记册及使用记录 | 工作站范围、实际使用及有依据的寿命使用量、供应商重叠 | 对每项资产采用经核验的寿命使用量分配一次实际归属使用 | Item(s) | 每个期间内的设备 | 跨所有覆盖阶段的可归属工作 | 提供者实际工作站范围 | 每参考流 | 资产及使用记录和相容制造清单 |
| `cp_handoff_power` | deliver | handoff_electricity | 用电及送达工作记录 | 场址类别、区间、kWh、可归属送达及纠正和共用总量 | 匹配交付及纠正工作与用电证据，并移除已核算份额 | kWh | 每个计量区间 | 留言准备至送达观察截点 | 覆盖提供者的运营地域 | 每参考流 | 电表或账单、相符活动及资源覆盖台账 |
| `cp_workspace` | deliver | message_workspace | 供应商资源和服务记录 | 供应商地域及容量、实测资源小时、范围及纳入资源 | 将实际托管活动与相容的分配后供应商清单和其他已纳入资源核对 | h | 每个适用计量期间 | 交付及纠正至观察截点 | 经核验的供应商地域 | 每参考流 | 脱敏资源记录及有文件的供应商边界 |
| `cp_handoff` | deliver | delivered_answer | 成对的不识别个人的活动及送达状态记录 | 匿名来电关联代号、签约服务资格、真人接听标志、接收职能及经核验送达状态、重复及纠正结果、截点状态 | 处理重复或已识别送达错误后，将同一合格来电和经核验接收方收讫匹配。采用约定截点。 | Item(s) | 每次符合条件并已结案的送达一次 | 覆盖接听及电子送达区间 | 提供者和指定接收职能的记录 | 每参考流 | 成对状态及收讫凭证、范围证明及截点核对 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_delivered_answer` | delivered_answer | cp_handoff 核实符合要求的真人接听及电子收讫后计一次。重复和纠正归入同一匿名来电代号。 | cp_handoff | 以 Item(s) 计的已接受代接数 |  |
| `allocate_work_period` | ready_electricity, answering_electricity, inbound_voice, headset_manufacture, workstation_manufacture, handoff_electricity, message_workspace | 汇总直接计量分配负荷及无重叠共用份额。剩余实测共用量乘以归属驱动量占相符驱动总量的比例。制造采用有记录的全寿命用量。值守分组经核验成功送达量大于零时，以其数作为分母归一化范围内用量。保留交换分子单位。 | cp_ready_power, cp_answer_power, cp_voice, cp_headset, cp_workstation, cp_handoff_power, cp_workspace, cp_handoff | 每参考流有记录的实物或服务交换量 | ghg-product-standard-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_eligible_delivered` | delivered_answer | 核验外包服务及非营业时段资格、接通后真人接听及一次匹配的接收方电子留言收讫。记录纠正及观察完整性。 | 经核定的范围和配对的匿名事件及收讫凭证 |
| `quality_cohort_reconciliation` | 所有清单行 | 核对约定期间及实际值守、已接通和未服务活动、上游重叠以及实测单位。区分未成功状态和资源缺失。 | 实测资源及值守记录、统计分组计数、分配和供应商覆盖证据 |
| `quality_privacy` | 所有清单行 | 仅保留必要匿名代号、获准范围或状态和资源记录。排除来电和接收方联系方式、内容或录音、精确地址或接入方式以及安保、紧急和临床信息。 | 最少数据字段以及匿名收讫及范围证据 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_live_and_received` | 核实范围内一通实际由真人接听的普通来电和一条经核对由指定商户职能收讫的电子留言。网页宣传、待发送、未接和仅转接事件不计数。商户回访不影响资格。 | unsd-cpc-live-answering-2025, answerconnect-twomovers-case, ruby-broker-network-case |
| `validate_scope` | 核实签约外包服务、实际非营业时段覆盖、普通商业来电及仅留信送达范围。排除交易处理、咨询、紧急或临床活动及独立通信服务。 | unsd-cpc-live-answering-2025 |
| `validate_resource_match` | 核验分母为一项已接受产出及分子为相符的实际计量单位。在报告足迹前核对待接值守、实际活动、失败或纠正工作和供应商范围。 | ghg-product-standard-2011 |
| `validate_safe_reporting` | 核验取用最少数据的证据，检查覆盖缺口、不可得用量及实证无活动分别记录。重要资源或收讫证明缺少支持的情况下，足迹仍不完整。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项经核验非营业时段真人代接和电子留言送达服务的单元过程或关联前景清单 |
| downstream_use | 为可比外包代接及留言送达建立环境模型 |
| allowed_use | 签约商户角色、非紧急代接和收讫范围、人工值守覆盖及资源分配相当 |
| excluded_use | 来电者或接收方后续联系、独立电信基础设施、仅语音信箱软件、实质客户服务、紧急或临床活动及通信或安保设计 |
| required_metadata | 参考限定信息、范围及匿名状态关联、收讫截点、汇总资源地域、工作量、供应商边界及分配 |
| required_quality_disclosure | 实际值守和共用覆盖、未服务及已纠正的记录、资源估计、无支持的范围及可追溯不确定性 |
| update_trigger | 服务时间、商户及提供者角色、送达验收、供应商边界、设备或用能及实测活动覆盖发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-live-answering-2025 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日版](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=458)，第 458 页，子类 85921 及 85929 | 电话代接与接单、提供信息及电话营销之区分 |
| answerconnect-twomovers-case | literature | [AnswerConnect，《搬家企业采用非营业时段真人代接》](https://www.answerconnect.com/blog/client-stories/moving-company-opts-for-live-answering-after-hours/)，开篇加盟商陈述及非营业时段真人代接章节 | 历史独立提供者及签约接收方，真人代接及实际电子留言收讫，原语音信箱和后续响应分别处理 |
| ruby-broker-network-case | literature | [Ruby，The Broker Network 案例](https://assets.ruby.com/hubfs/Downloadable%20Assets/Case%20Studies/Case_Study_Broker_Network.pdf#page=2)，第 2 页，商户对溢出真人代接及留言转交的陈述 | 佐证真人代接、向接收职能送达及独立商户回访，未证实渠道或匹配的非营业时段来电 |
| ghg-product-standard-2011 | standard | [世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算与报告标准》，2011 年](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=65)，第 9 章，表 9.1–9.2 | 拆分负荷及按因果关系分配共用资源 |
