---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.marine-aviation-and-other-transport-insurance-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 商业货运船舶直接船体保险服务

## 1. 范围与适用性

本规则对直接保险人就一艘已明确识别的商业货运船舶承保并承担船体实体损坏或灭失风险的服务建模。应有证据证明船体保障已获承保且实际生效。CPC 3.0 子类 71332 涵盖商业客运和货运船舶风险及其他运输保险。本规则仅涵盖该子类中运营活动可单独归属的商业货运船舶船体保险。CPC 71333 涵盖针对货物本身的附加保险。CPC 71334 包括私人游艇等非商业船舶及非商业航空器的保险。 [来源：`unsd-cpc3-transport-insurance-2025`]

美国联邦第五巡回上诉法院在 *5801 Associates, Ltd. v. Continental Insurance Company* 案中记载，商业货运驳船 *Ocean Transporter* 的光船承租人 Ocean Transport Corporation 从 Continental 取得船体保险及保障与赔偿责任保险（P&I）。船东 5801 Associates 被列为附加被保险人。Continental 最初拒绝就该项损失提供船体保障。上诉法院维持确认船东享有船体保障的部分简易判决。案载 Continental 对货主的付款属于 P&I。该判决未证实船体赔案的最终处置及任何船体赔款，也未确定保单的完整起止日期、船体保障限额和免赔额、保费或保险人的实体资源清单。前景研究需采用自身保单和服务记录。 [来源：`us-ca5-5801-continental-1993`]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.marine-aviation-and-other-transport-insurance-services |
| classification_refs | CPC 3.0 71332，其中较窄的商业货运船舶直接船体保险 |
| covered_products | 直接保险人就一艘商业货运船舶提供、可单独归属且实际生效的一段船体保障期 |
| excluded_products | P&I 及其他责任保障、货物运输保险、独立的保险经纪和再保险、仅供客运或非商业用途的船舶保险、其他运输方式、船舶持有和运营、货物承运、修理与打捞 |
| representative_product | 一艘实际用于商业货运的驳船有合同证据支持的一段有效船体保障期 |
| production_route | 审核所申报的船体风险并确认承保条款 → 落实承保和出单 → 管理有效保障 → 开展实际发生且可归属的船体理赔工作 |
| market_state | 已接受并在有凭证的保障期内实际承担的船体保障，后续工作关联该保障期 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在一份直接保单下承担并管理一艘已识别的商业货运船舶船体实体灭失或损坏的约定风险 |
| How much | 一家直接保险人的一项保单组成对一艘船舶提供的、有凭证且连续有效的一段船体保障期 |
| How well | 核实已确认承保的船体条款、船舶商业货运用途、保险人及受保障各方、保险利益、船体承保范围、限额、免赔额、除外项及船体赔案或尚未完成的跟进 |
| How long or cycle | 从该船舶该项保障实际起保至到期或提前终止。纳入可归属的起保前工作，以及因该保障期内事故发生且截至有凭证的结案或所声明观察截止时点的船体理赔工作。 |
| reference_flow_link | `hull_cover_interval` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 商业货运船舶直接船体保险有效保障期 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 直接保险人关联键; 保单组成关联键; 受保障船舶关联键; 投保人及保险利益详情和适用的附加被保险人角色; 商业货运用途及船型; 实际起保和终止日期、时间基准及变更; 船体保障范围、承保风险及除外项; 限额、免赔额及币种; 与其他保障组成的可拆分性; 服务地域与交付安排; 赔案状态及观察截止时点 |

同一保险人、船舶、保单组成及连续有效期间的保障只计一次。附加被保险人、延续同一保障的批单、多次货运及多项赔案均不增加单位数量。有记录证明续保产生新的有效期间时，单独计量。排除报价、未确认承保的申请和船体保障未生效的时段。经核实无赔案的保障期间仍交付保险服务。逐一报告所计期间的实际日期及持续时间。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `verified_hull_cover_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 根据 `cp_hull_term` 核对由保险人、船舶、保单组成及实际保障期构成的关联键。跨多个被保险人、延续保障的批单、多次货运及赔案只计一次。 |
| `comparable_hull_intervals` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 合并或比较前使用实际持续时间，并核对船体保障、船舶用途和风险、服务交付及赔案观察范围。分别报告存在实质差异的保障期。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 针对一艘已识别的商业货运船舶及其保险利益提交直接船体投保，且该保障随后实际生效 |
| starting_condition_role | 以提交的风险及保障记录识别该项核保服务涉及的保险人、各方、船舶和船体保障组成 |
| product_classification_scope | CPC 3.0 子类 71332 较窄范围内的商业货运船舶直接船体保险 |
| recursive_input_rule | 船舶及其商业用途用于确定承保风险。可归属的外购运营投入应关联匹配的上游清单，或依据凭证对组成交换建模，同一投入只计一次。 |
| upstream_dataset_requirement | 按实际交换和供应方边界匹配重要的电力、办公和信息技术设备、托管、通信、出行、耗材、外购理赔服务及废物处理 |
| disclosure | 披露保障日期及组成、所用服务和场所、供应方边界及分配范围、排除事项和船体赔案跟进程度 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_direct_hull` | 船体保障服务 | 纳入可归属有效船体保障的风险审核和承保工作，以及出单、在保管理、批单和实际船体理赔工作。核实商业货运用途，将船体保险利益及受保障各方与单独的 P&I、货物运输保险及其他保障区分。仅在有证据可分离船体服务时考虑组合保单。 | `unsd-cpc3-transport-insurance-2025`, `us-ca5-5801-continental-1993` |
| `boundary_claim_work` | 船体理赔活动 | 纳入与原船体保障期关联的保险人实际审核、核赔和处置工作，包括由保险人委托并接收的船损评估。实际开展的拒赔或重启赔案的可归属工作也应计入。船舶制造与运营、货物承运、拖带、实体修理、打捞、更换和货物或其他责任活动不属于本产品。仅有支付或报销表明发生了财务转移。纳入船损评估须有保险人委托和供应方交付的证据。 | `us-ca5-5801-continental-1993`, `jrc-ilcd-detailed-guidance-2010` |
| `boundary_operations` | 运营资源及外购服务 | 筛查保险人活动和外购投入的实际办公用能、托管、设备使用、通信、耗材、出行、废物和排放。纳入重要资源可归属的上游生产、维护及寿命终止份额。对供应方清单只关联一次，并与另行记录的电力、设备、出行及废物核对。 | `jrc-ilcd-detailed-guidance-2010` |

## 6. 过程清单结构

实际发生下列交换时予以记录。用 `cp_other_resources` 筛查并计量其他重要交换，为每项交换在对应过程下另建一张卡。依据任务记录区分证实未发生的活动和缺少观察结果的活动。历史判决未提供保险服务的实体交换数量或默认值。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `bind` | 商业货运船舶船体核保及承保 | required | 评估船体风险，为符合条件的船舶落实随后实际生效的船体保障 | 前景准备 | 每参考流 |
| `administer` | 有效船体保障管理 | required | 核实实际生效的保障并管理船体保障组成，包括适用的批单和保障终止 | 前景交付 | 每参考流 |
| `claims` | 船体理赔及跟进 | conditional | 对与实际保障期关联的事故纳入有记录的船体理赔工作，包括保障期结束后开展的工作 | 前景支持 | 每参考流 |

### 过程：商业货运船舶船体核保及承保（`bind`）

#### 输入

##### 产品流

###### 核保及承保用电（`bind_power`）

记录在实际核保场所用于资格审核、确定船体保障条款及落实承保的可归属实测用电。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：按 `cp_bind_power` 记录每参考流可归属的实测用电。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_bind_power`
- 来源：`jrc-ilcd-detailed-guidance-2010`

### 过程：有效船体保障管理（`administer`）

#### 输入

##### 产品流

###### 在保管理用电（`admin_power`）

记录实际在保管理可归属的实测用电。将共享场所的总用电与承保、理赔和无关活动核对。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：按 `cp_admin_power` 记录每参考流可归属的实测用电。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_admin_power`
- 来源：`jrc-ilcd-detailed-guidance-2010`

###### 船体保单管理所用办公用纸（`policy_paper`）

若使用纸质文件，纳入制作可归属文件实际使用的未涂布复印纸。核对库存领用及退回。

- 选定流：未涂布办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_policy_paper` 记录每参考流可归属的纸张质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_policy_paper`
- 来源：`jrc-ilcd-detailed-guidance-2010`

#### 输出

##### 产品流

###### 有效商业货运船舶船体保障（`hull_cover_interval`）

计入有记录的合格船舶及实际保障期的船体保险服务。记录保障组成、日期及跟进状态。

- 选定流：商业货运船舶直接船体保险有效保障期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`product_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_hull_term`
- 来源：`unsd-cpc3-transport-insurance-2025`, `us-ca5-5801-continental-1993`

##### 废物流

###### 废弃办公复印纸（`waste_policy_paper`）

纳入越过服务边界并交付废物处理的可归属废复印纸。保留的档案在观察到废弃前继续记为留存。

- 选定流：废办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_policy_paper` 记录每参考流可归属的实测废弃质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_policy_paper`
- 来源：`jrc-ilcd-detailed-guidance-2010`

### 过程：船体理赔及跟进（`claims`）

#### 输入

##### 产品流

###### 船体理赔用电（`claims_power`）

记录截至所声明观察截止时点，实际船体理赔任务所用的可归属电力，包括调查、沟通和处置。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：按 `cp_claims_power` 记录每参考流可归属的实测用电。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_claims_power`
- 来源：`jrc-ilcd-detailed-guidance-2010`

###### 受托船损评估（`hull_damage_survey`）

仅当保险人为开展船体理赔而委托并接收独立船损评估时纳入。要求提供范围及交付记录，并在关联的评估清单中核对供应方的出行和设备。

- 选定流：船体损坏查勘服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按 `cp_hull_survey` 记录每参考流可归属且经核实的查勘交付数量。
- 数值来源模式：`foreground_record`
- 适用范围：`product_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_hull_survey`
- 来源：`jrc-ilcd-detailed-guidance-2010`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_combined_cover` | 船体及其他服务组成 | 将仅用于船体保障的工作直接归属。对于共享实测资源池，采用经证明会导致该项资源消耗的实测驱动量份额，例如用运行时间归属可比工作站的用电。纳入资源池的完整驱动量及所有受益组成，包括共享该资源的 P&I。将存在实质差异的工作分开，或使用针对不同工作负荷的实测驱动量。无法分离船体与其他工作时，标明重要数据缺口。 | `us-ca5-5801-continental-1993`, `jrc-ilcd-detailed-guidance-2010` |
| `allocate_occurrence_work` | 船体赔案及跟进 | 将可归属的案件工作量计入相关事故发生时有效的保障期。使用保险人、船舶、保障组成及事故关联键核对重复报案和重启案件。若工作服务于多个组成，记录各项有依据的工作份额，并核对供应方记录。 | `us-ca5-5801-continental-1993`, `jrc-ilcd-detailed-guidance-2010` |
| `allocate_contract_ledger` | 合同及付款记录 | 将保费、限额、免赔额、记录的损失估值、准备金、赔款及追偿款保留在合同账簿中。这些金额不得作为清单交换或工作量驱动量。享有船体保障、达成和解及实际付款是不同状态。 | `us-ca5-5801-continental-1993`, `jrc-ilcd-detailed-guidance-2010` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_hull_term` | administer | hull_cover_interval | coverage_record | 去标识的保险人、保单、船舶及被保险各方关联键，保险利益及角色，商业货运用途，已承保的船体范围及条件，日期、批单、限额、免赔额、币种及跟进截止时点 | 将承保或出单凭证和船体保障明细与有效保单登记簿、适用批单及可靠的商业用途证据核对。核对实际起保和终止时间，区分船体、P&I 及其他组成。 | Item(s) | 每个保障期及适用变更 | 自起保至实际终止，以及截至观察截止时点的关联工作 | 直接保险人及保险利益记录 | 每参考流 | 已出具的保单或等效承保凭证、有效保单登记簿、船体保障批单及商业用途证据 |
| `cp_bind_power` | bind | bind_power | meter_record | 电表及供电来源、kWh、时段、场所、可归属活动、实测驱动量及资源池总量 | 将直接读数或办公用电计量与承保任务核对。以每项共享资源所服务的全部对象核对驱动量。 | kWh | 每个报告时段或可归属读数 | 可归属的风险审核、条款确定及承保工作 | 实际核保场所 | 每参考流 | 读数或用电记录、任务记录及份额核对 |
| `cp_admin_power` | administer | admin_power | meter_record | 电表及供电来源、kWh、时段、场所、可归属活动、实测驱动量及资源池总量 | 将直接读数或办公用电计量与实际在保管理活动核对，并与其他职能核对份额。 | kWh | 每个报告时段或可归属读数 | 船体保障管理及行政结案 | 实际管理场所 | 每参考流 | 读数或用电记录、任务记录及份额核对 |
| `cp_claims_power` | claims | claims_power | meter_record | 电表及供电来源、kWh、时段、场所、原保障期关联键、实测驱动量及资源池总量 | 将直接读数或办公用电计量与已观察的船体任务和关联保障期核对，包括到期后开展的可归属工作。 | kWh | 每个报告时段或可归属读数 | 截至结案或观察截止时点的实际船体理赔工作 | 实际理赔场所 | 每参考流 | 读数或用电记录、关联案件任务及份额核对 |
| `cp_policy_paper` | administer | policy_paper, waste_policy_paper | material_and_waste_record | 纸张等级、质量或张数及供应方提供的单张质量、可归属领用量、退库、留存及废弃质量、日期和处理方式 | 依据称重或库存记录核对可归属用量，依据独立的废弃记录核实转移及处理。仅在单张质量有证据时将张数换算为质量。 | kg | 每个有凭证的使用时段及废弃事件 | 研究范围内的可归属使用和实际废物转移 | 保险人或档案处理场所 | 每参考流 | 库存及称重核对记录、纸张规格和废物转移记录 |
| `cp_claim_work` | claims | 船体事故与工作量 | claim_activity_record | 去标识的原保障期、保障组成及事故关联键，日期、实际任务、活动单位、供应方、处置结果、所报告船体赔款的凭证、未完成的跟进及截止时点 | 将工单、服务记录和赔案处置关联到原船体保障期。区分 P&I 和船体赔案状态，所报告的船体赔款须有核对后的交易记录。 | 分任务的实际活动单位，币种另记合同账簿 | 每项事故及工作记录 | 自事故发生至有凭证的结案或观察截止时点 | 保险人及实际受托供应方 | 将一项经核对的工作记录或份额归入原船体保障期 | 带日期的赔案及任务记录、供应方交付证据、记录的状态及截止时点 |
| `cp_hull_survey` | claims | hull_damage_survey | supplier_delivery_record | 委托、船体事故及有效保障期关联键、查勘范围及交付记录、供应方清单及所含出行 | 将核实的交付与保险人委托和船体赔案核对。核对交付范围、资源记录及关联的上游清单。 | Item(s) | 每项经核实的交付 | 截至结案或观察截止时点的可归属活动 | 实际供应方及工作地点 | 每参考流 | 委托记录、已交付评估及供应方边界证据 |
| `cp_other_resources` | administer | 其他单项服务交换 | direct_or_supplier_record | 贡献阶段、场所、资源身份、量值和单位、共享时的驱动量及资源池、供应方边界、相关废物处理或排放介质 | 筛查各服务阶段的托管、通信、办公及信息技术资产、其他能源、耗材、员工出行、废物及排放。以活动日志、计量或供应方记录量化每项重要交换，并归入实际贡献过程。 | 实际交换单位 | 每次可归属交付、活动或计量时段 | 核保至赔案观察截止时点的关联工作 | 实际贡献场所和供应方 | 每参考流 | 使用日志、供应方清单、排放及处理记录、出行凭证或原始计量 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_hull_interval` | 所有清单行 | 将每项交换核对后的可归属总量除以经核实的不同合格实际保障期数量。单项研究的分母为一个经核实的保障期。仅合并符合 `comparable_hull_intervals` 的可比期间。分母为零或未经核实时不生成归一化结果。 | cp_hull_term, cp_bind_power, cp_admin_power, cp_claims_power, cp_policy_paper, cp_claim_work, cp_hull_survey, cp_other_resources | 每参考流的各项交换数量 | `jrc-ilcd-detailed-guidance-2010` |
| `share_operating_resources` | 共享资源池 | 对于同质的实测资源池，以实测资源总量乘以符合条件的船体工作驱动量与同一期间实测的全池驱动量之比。分母须为正。核实分配份额加上有说明的剩余量与记录的总量相符。 | 实测资源总量, 合格驱动量, 全池驱动量及核对记录 | 以实测单位表示的可归属交换量 | `jrc-ilcd-detailed-guidance-2010` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_hull_term` | hull_cover_interval | 核实已识别的商业货运船舶及其有记录保险利益的有效船体保障。保留合格保障期和单独船体条款的依据，并保护研究关联键。 | cp_hull_term、船体保障明细、有效保单登记簿及商业货运证据 |
| `quality_claim_observation` | 赔案状态及实际工作 | 核实有凭证的活动及其案件关联。将船体保障权利、赔案处置和付款与 P&I 分开记录。记录观察截止时点并标明未观察到的重要后续工作。通过相关登记簿及覆盖期间核实无理赔工作。 | cp_claim_work、任务与处置记录、适用的付款凭证及观察时段覆盖证据 |
| `quality_operating_inventory` | 重要服务交换 | 从可归属的研究记录量化每项重要交换，并核查流身份、单位和供应方边界。记录尚未确认的流身份及未量化资源，不从公开案例填入默认数值或区间。 | 场所及供应方记录、实测资源池核对、匹配的流身份及完整性记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_qualifying_hull_cover` | hull_cover_interval | 要求船体保障实际起保、保障期、可单独归属的保障、直接保险人和商业货运用途的证据。检查参考限定信息，按每一保险人、船舶、船体组成和有效期间计一次。 | `unsd-cpc3-transport-insurance-2025`, `us-ca5-5801-continental-1993` |
| `validate_claim_and_payment` | 赔案工作与财务转移 | 将观察到的船体工作与原保障期关联。以匹配的会计凭证核实所声明的船体赔款。P&I 或货物赔款、船东运营、船舶修理或打捞不得作为船体核保投入。对观察截止时点尚未解决的重要后续工作标为不完整。 | `us-ca5-5801-continental-1993` |
| `validate_physical_data` | 贡献活动 | 要求可追溯的交换单位和资源记录，核对共享工作量及供应方边界，并标明不完整的重要交换。复用每保障期清单前，要求有持续时间、保障、服务交付及赔案观察可比的证据。 | `jrc-ilcd-detailed-guidance-2010` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一个可单独归属的商业货运船舶直接船体保险有效保障期的前景过程清单 |
| downstream_use | 在符合条件的组织或价值链研究中，作为已验证所购保险服务的 `secondary_dataset` 或 `background_dataset` |
| allowed_use | 仅适用于商业用途、船体保障范围、保障期、服务交付方式、地域和赔案观察匹配的情形 |
| excluded_use | 估算船舶运营、货物供应或运输、受保资产或保险关联排放、修理、打捞、保费或赔案保障权利 |
| required_metadata | 全部参考限定信息、经核实的保障期、归属和采集方法、重要供应方、场所及赔案跟进状态 |
| required_quality_disclosure | 证据缺口和省略的交换、未解决的身份或数量、资源池及供应方边界、观察截止时点、未完成的重要任务以及适用性限制 |
| update_trigger | 船体保障范围、实际保障期、处理资源或服务交付发生重大变化，研究边界内新增赔案工作，或取得更完善的前景证据 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-transport-insurance-2025` | official_guidance | [联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=386)，PDF 第 386 页，子类 71332 至 71334 | 运输保险覆盖的商业船舶船体风险，以及与附加第一方货物保险和非商业船舶保障的区分。 |
| `us-ca5-5801-continental-1993` | dataset | [美国联邦第五巡回上诉法院 *5801 Associates, Ltd. v. Continental Insurance Company*，第 91-3419 号，1993 年 2 月 18 日](https://www.ca5.uscourts.gov/opinions/pub/91/91-3419.0.wpd.pdf#page=2)，PDF 第 1 至 3 页的事实、脚注 3 和部分简易判决，以及第 6 至 7 页的保障认定及裁判结果 | 实际商业货运驳船的直接船体及 P&I 保障、承租人和附加被保险人船东、初始船体拒赔、实际 P&I 付款及获维持的船东船体保障认定。该判决未证明船体赔案和解或付款、保单完整起止日期和环境清单数量。 |
| `jrc-ilcd-detailed-guidance-2010` | handbook | [欧盟委员会联合研究中心《ILCD 手册详细指南》，JRC48157](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157)，2010 年，第 7.9.2 和 7.9.3.2 节，印刷页码第 255 至 257 页 | 共享实测资源的直接拆分及物理因果归属。运营驱动量及可比性须由具体研究的证据支持。 |
