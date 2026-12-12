---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.life-insurance-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 人寿保险服务

## 1. 范围与适用性

本 PCR 适用于 Aviva Life & Pensions UK Limited 通过其英国零售线上直销渠道签发的 Life Insurance Plan 中，经个别核保、仅承保一人、保险期限固定且保额固定的保障。以已签发的保单明细表及适用条款为准。保险人在约定期间提供约定保额的保障，在符合条件的身故或符合定义的终末期疾病时一次性给付。终末期疾病触发同一保额的提前给付。依据这些条款，保险人接受索赔后保单终止。计算保障暴露分母时，唯一被保险人死亡即终止实际承保风险，即使身故索赔仍未结案。本范围内保单无满期给付、储蓄成分或退保现金价值。仅纳入未启用正式生效前购房保障且无其他附加合同保障的配置。[来源：`aviva-life-plan-terms`；`aviva-life-plan-direct`；`aviva-direct-distribution`]

CPC 3.0 子类 71311 还包括团体寿险及具有储蓄或满期给付功能的寿险，因此提出较窄的分类对应。此方法排除上述保障，以及联合被保险人、终身寿险、递增（包括指数挂钩）或递减保额保障、单独销售的意外身故或重大疾病保障、养老金与年金生产、再保险及独立的投资和中介服务产出。保留保险人应归属的个案处理，并披露可独立识别的第三方服务，包括非合同健康支持。[来源：`unsd-cpc3-life`；`aviva-life-plan-terms`；`aviva-life-plan-direct`；`aviva-direct-distribution`]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.life-insurance-services |
| classification_refs | CPC 3.0 71311（较窄范围） |
| covered_products | 英国零售线上直销、个别核保、单一被保险人、固定期限及固定保额的寿险保障，含同一保额的终末期疾病提前给付 |
| excluded_products | 团体及联合寿险、终身寿险、保额变化、储蓄或满期给付型寿险、单独的意外身故和重大疾病产品、已启用的生效前保障、额外合同保障、养老金、再保险、独立投资和中介服务 |
| representative_product | 所声明的固定保额定期寿险分层内，一个单人有效保障保单日当量 |
| production_route | 保险人核保并签发、保单有效期内维护、到期或其他终止，以及处理已通知的身故或终末期疾病索赔 |
| market_state | 由保险合同和带有效日期的状态记录证实的实际有效直接保险保障 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 依据一份保单为一名被保险人核保并提供规定的固定保额定期寿险保障 |
| How much | 一个有效保障保单日当量，依据所声明分层的实际观察保障量计算 |
| How well | 以已签发条款和保单明细表确定符合条件的保险金、所选固定保额、一名被保险人和生效日期 |
| How long or cycle | 一个英国当地日历日长度的在世被保险人已证实保障当量，日内变化依据可证实的保障时段比例分摊 |
| reference_flow_link | `life_cover_day` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 单人固定保额定期寿险有效保障保单日当量 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 保险人及适用条款版本; 英国零售线上直销渠道; 单一被保险人及个别核保合同; 固定保额与币种或含实际界限和分布的保额区间; 合同期限或含实际界限和分布的期限区间; 已生效时长分布; 汇总的承保风险或核保分布; 合同有效状态以及保障暴露截止的证据和时间精度; 身故和终末期疾病触发条件; 报告期和英国当地日期约定; 实际索赔工作量和积压; 地域及资源分配边界 |

导出时使用经核验的单位组正式单位 `Item(s)`。计数对象是一个定义明确的保障暴露当量。保单文件、保费分期和已支付索赔用作证据或描述信息。保单日当量度量所声明分层内实际提供的保障，不确立不同保额、期限、核保或已生效时长分层之间的等效性。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `covered_day_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 通过 cp_exposure 按各份保单及日期汇总有证据的合格保障暴露比例，英国当地完整的一日计为一件。对合同日期使用有记录的生效日期口径，另行保留死亡时间的证据及精度。 |
| `operational_quantities` | office_electricity, office_gas, office_water | 记录的物理属性 | 来源物理单位 | 保留计量数量，任何换算均可追溯至相应的供应商因子。账单金额和披露的排放量与物理交换量分别处理。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 符合范围的投保申请在独立分销或引介之后进入保险人的核保队列。将有效保障运营与已签发明细及实际生效记录关联。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 所声明单人固定保额定期寿险保障分层的直接保险人产出 |
| recursive_input_rule | 依据外购保险人交付支持的实际功能、合同和供应商边界，计入一次。分别记录独立供应的服务，不递归追溯名义保额、再保险或融资资产。 |
| upstream_dataset_requirement | 实际公共事业供应、建筑及信息技术供应和维护、通信，以及保险人外购的体检或索赔证据服务。披露未覆盖的上游和寿命终止负担。 |
| disclosure | 声明组织和供应商边界、产品版本、保障分层、期间与状态规则、索赔工作量和滞后、共享成本或资源、筛查后排除的项目和未解决数据。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `boundary_underwrite` | 纳入该合格分层由保险人承担的筛选、核保和签发工作。实际工作量包括拒保、撤回、待处理以及已签发的申请。依据记录纳入外购核保体检。区分英国线上分销商自身的产出与保险人的工作，也区分保险人根据单独安排向分销商提供的服务。 | aviva-life-plan-direct; aviva-direct-distribution |
| `boundary_service` | 纳入保险人的保单记录、确认承保及沟通、保费收取管理、变更、取消、失效与到期处理。同一份保单采用互不重叠的保障暴露区间，并在分层或保障实际发生变化时拆分。复效须有证据支持，独立保单单独追踪。合同终止和行政状态与实际承保风险截止分别记录。 | aviva-life-plan-terms; aviva-life-plan-servicing |
| `boundary_claim` | 纳入合格索赔工作中的通知受理、证据与受益人权利核验、评估、给付处理及结案。包括未决、拒赔、撤回、重开的索赔，以及报告期内处理的较早保障期间的案件。被保险人死亡后的处理仍作为实际观察的保险人工作量。被保险人在世时因终末期疾病提前给付，按适用条款采用有记录的保障实际终止时间。诊断和通知日期描述索赔，本身不足以确立保障终止。 | aviva-life-plan-terms; aviva-life-plan-claims; aviva-life-claims-observed |
| `boundary_transfers` | 保费、退款与理赔给付作为环境清单之外的资金转移，同时保留可归属的处理活动。排除准备金余额、承保金额、融资资产、被保险人原有医疗活动、遗产事务和受益人支出。排除再保险、养老金、独立中介、投资及非合同健康支持服务的生产。记录直接用于保险交付的外购支持，并在分配前识别共享接口。 | aviva-life-plan-terms; aviva-direct-distribution; aviva-life-plan-direct |
| `boundary_resources` | 筛查实际处理场所、远程工作、共享保单系统、托管、通信、设施及供应商资源，并纳入可归属的退役或处置。按照物理量或有记录的服务基准逐项纳入重要交换。报告证据不足的活动为数据缺口。集团报告提供记录类型示例，未提供该分层的活动数量。 | aviva-operations-reporting |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| underwrite | 核保申请并签发保障 | required | 保险人交付该分层的工作量，包括未签发的申请工作 | foreground_production | 每参考流 |
| administer | 维护及终止有效保单 | required | 保险人维护合格保单组合并处理实际事务和终止 | foreground_production | 每参考流 |
| claims | 处理身故或终末期疾病提前给付索赔 | conditional | 本期有该分层的索赔工作，包括未决、未成功或较早的索赔 | foreground_production | 每参考流 |
| support | 提供可归属的保险运营资源 | required | 为核保、维护或索赔而识别的直接和共享运营资源 | foreground_production | 每参考流 |

### 过程：核保申请并签发保障（`underwrite`）

#### 输入

##### 产品流

###### 保险人外购的核保体检（`underwriting_exam`）

保险人为评估而委托并收到体检服务时记录一项服务。将完成的就诊和供应商合同关联至申请。若另购检测超出体检服务边界，单列该项检测。

- 选定流：保险人外购的核保体检服务
- 流属性/单位：物品数量 / item
- 数量规则：每参考流可归属且有记录的体检服务数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_exam`
- 来源：`aviva-life-plan-direct`

### 过程：维护及终止有效保单（`administer`）

#### 输出

##### 产品流

###### 实际交付的固定保额定期寿险保障（`life_cover_day`）

将签发、状态台账与被保险人事件证据结合，确定保障暴露。依据声明的分层和日历日口径，对在世被保险人已证实的保障计量，无论是否产生索赔处理工作。

- 选定流：单人固定保额定期寿险有效保障保单日当量
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_exposure`
- 来源：`aviva-life-plan-terms`；`aviva-life-plan-servicing`

### 过程：处理身故或终末期疾病提前给付索赔（`claims`）

#### 输入

##### 产品流

###### 保险人外购的主诊专科医师报告（`consultant_report`）

保险人就个案要求并购买主诊专科医师报告时记录已完成报告。利用供应商证据区分报告和独立供应的体检，避免重复计入。

- 选定流：保险人外购用于寿险索赔的主诊专科医师报告服务
- 流属性/单位：物品数量 / item
- 数量规则：每参考流可归属的已收到报告数。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_reports`
- 来源：`aviva-life-plan-terms`；`aviva-life-plan-claims`

### 过程：提供可归属的保险运营资源（`support`）

#### 输入

##### 产品流

###### 外购办公电网电力（`office_electricity`）

分配保险人办公场所及其设备的实际外购电力。分别处理采购属性和实际用电量，核对外购电力、现场发电以及供应商已计入的电力。

- 选定流：向保险人办公场所供应的英国电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的计量电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_electricity`
- 来源：`aviva-operations-reporting`

###### 外购办公场所天然气（`office_gas`）

仅纳入已核对且服务于范围内保险工作的场所用气。采用实际供应商能量记录或有记录的计量体积换算。内部产热不单列为外购投入。

- 选定流：向保险人办公场所供应的天然气
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的供应商记录燃料能量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_gas`
- 来源：`aviva-operations-reporting`

###### 外购办公场所自来水（`office_water`）

纳入范围内办公场所份额的实际计量或供应商记录自来水取用。污水作为单独计量或有证据的交换处理。

- 选定流：向保险人办公场所供应的自来水
- 流属性/单位：体积 / m3
- 数量规则：每参考流可归属的记录自来水量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_water`
- 来源：`aviva-operations-reporting`

每个采集场景都应为以上示例之外的重要供应商服务或物理交换增加独立条目。核查托管与电信记录、设备存量和退役记录、办公物资及处置记录，在现场使用燃料时还应核查燃烧排放。采购、排放和废弃物分别登记，并对照所选背景边界防止重复计入。

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `allocation_trace` | 通过案件、保单或有记录的工作量标识，将共同记录的工作追溯至保险人核保、维护和索赔队列。已知投保目标时，将拒保、撤回或待处理的申请归入拟申请的合格分层。用有证据的队列处理工作量分配尚未分离的混合申请工作，并报告残余量。以报告期为活动基准，纳入最终未生效或保单已结束的已发生工作。 | aviva-life-plan-terms; aviva-life-plan-claims; aviva-direct-distribution |
| `allocation_shared` | 尽可能直接细分资源。对每个剩余共享资源池，采用可实测的因果驱动量，例如按信息系统用电计量或实际任务使用量分配信息技术资源，按记录的占用或处理时间分配相关办公场所资源。核实分母涵盖共享池中所有可比用途，包括分层之外的服务。报告数量、份额、未解释残余和对不确定工作量份额的敏感性。 | aviva-operations-reporting |
| `allocation_claims` | 依据关联工作或有证据的处理投入，将保险人所有实际索赔工作归属到相应分层。不得用赔付金额、已赔件数、保费或汇总赔付率作为资源分配份额。保留可观察积压、迟报和较早保障期间的个案处理。 | aviva-life-plan-terms; aviva-life-plan-claims; aviva-life-claims-observed |
| `allocation_no_financial_credits` | 将给付管理保留在保险人的交付工作中。赔付现金、保费、退款、保额、准备金和投资不得产生共产品抵扣，也不得充当分配分母。在功能移交处识别中介及其他独立集团服务，并对共享服务或供应商负担只核算一次。 | aviva-life-plan-terms; aviva-direct-distribution |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_exposure | administer | life_cover_day | 已签发保单明细、保单状态生效历史及已核实的被保险人事件记录 | 假名化保单键；产品版本与渠道；单人标志；保额、币种及有效期限；状态生效区间；变更、失效和复效；死亡事件及其证据与时间精度；索赔接受日期；合同实际终止时间及原因（含终末期疾病提前给付）；行政关闭日期；更正记录时间及生效时间 | 依据被保险人关联核查死亡证据，并按可用精度记录其日期或时间。索赔接受日期、合同终止和行政关闭与保障暴露截止分别保留。对带日期的区间台账应用 exposure_total。事件仅有日期时，仅当有记录的合同或记录口径能确定相关边界时才采用该口径。无法核实的比例保留为未解决。 | item | 状态事件生效时记录，每月及期末核对 | 期初保单、本期交易、期末保单及更正 | 保险人合格保单组合 | 每参考流 | 版本化状态台账、已核实事件证据及其精度、合同日期口径和期初期末区间核对 |
| cp_intake | underwrite | 核保工作量 | 申请队列及签发台账 | 假名化申请键；申请的分层；活动时间戳；处理人员或系统的投入；处理结果；若签发则记相应保单键 | 连接受理和工作日志，保留所有结果，区分核保与引介，并按照活动日期将已登记工作与案件日志核对。 | 案件及记录工作分钟 | 逐事件，每月核对 | 期初至期末在办工作，按活动日期 | 保险人核保队列和外购任务 | 每参考流 | 事件台账及签发至保单的核对 |
| cp_service | administer | 保单维护及终止工作量 | 维护与状态事件台账 | 假名化保单键；任务及日期；工作用时；保费管理事件；变更、到期、失效、取消或其他终止 | 连接线上、电话与后台事件，将状态生效时间与任务时间分别追踪。按活动日期和合格保单分层汇总工作。 | 任务及记录工作分钟 | 逐事件，每月核对 | 报告期及期初、期末未决任务 | 保险人维护队列和外购任务 | 每参考流 | 唯一交易标识、状态历史和工作量核对 |
| cp_claims | claims | 个案工作量与结局分布 | 索赔登记册、任务日志及决定或给付日志 | 假名化案件键及保单键；保险事故、通知、决定与活动日期；身故或终末期疾病；工作用时；状态、结果、重开和积压标志 | 将索赔受理、核验、决定、支付处理和结案活动连接到所评估事件对应的有记录分层。对有争议的保障，仅按已记录案件归属分配处理工作，并另行保留未解决关联。保留所有结果，并按实际活动日期保留被保险人死亡或保障实际终止后完成的工作。核对期初、新增、重开、结案及期末积压案件。 | 案件及记录工作分钟 | 逐事件，每月及期末核对 | 工作日期在报告期内，跨期保留原保障或保险事故日期及后续积压变动 | 保险人索赔队列与外购任务 | 每参考流 | 去重案件历史及带日期的工作量、期初期末和迟报核对 |
| cp_exam | underwrite | underwriting_exam | 供应商已完成订单登记 | 申请键；体检类型；交付日期；供应商边界；交付数量 | 将已履行的保险人委托与核保队列关联，核对体检供应商已包含的报告与检测。 | item | 每个已完成订单 | 按交付日期落入报告期 | 保险人外购体检 | 每参考流 | 已履行订单、发票及案件关联 |
| cp_reports | claims | consultant_report | 供应商报告收讫日志 | 索赔键；报告类型；收讫日期；供应商边界；交付数量 | 将索赔流程收到的报告关联至订单及案件，包括未结案的案件，并排除重复发票行及同一报告的副本。 | item | 报告收讫时 | 按服务收讫日期落入报告期 | 保险人外购主诊专科医师报告 | 每参考流 | 对应请求、收讫记录及案件关联 |
| cp_electricity | support | office_electricity | 电表及公用事业供应商或房东记录 | 场址与电表；读数区间；输入电量；已涵盖用途；归属活动 | 将电表及账单期间与支持的任务核对。优先匹配专用电路，共享用电依有证据的工作量或占用量分配。 | kWh | 电表和账单区间 | 报告期 | 保险人交付场址 | 每参考流 | 电表或供应商记录、覆盖范围和分配台账 |
| cp_gas | support | office_gas | 计量仪表及天然气供应商记录 | 场址与计量仪表；期间；天然气能量或计量体积及供应商换算；已涵盖用途；归属活动 | 使用核对过的供应商能量，或依据载明的供应商基准换算计量体积，再分摊合格用量。 | kWh | 计量和账单区间 | 报告期 | 实际使用天然气的保险人交付场址 | 每参考流 | 供应商账单、消耗基准及分配台账 |
| cp_water | support | office_water | 水表、供水商或房东记录 | 场址及计量仪表；期间；自来水体积；已涵盖用途；归属活动 | 核对实测水量，依据实际使用人群或合格活动分配场址份额。 | m3 | 计量和账单区间 | 报告期 | 接收自来水的保险人交付场址 | 每参考流 | 计量或供应商记录及分配台账 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `exposure_total` | life_cover_day | D 是同一期间和分层内各唯一保单日记录的已证实比例之和。比例的分子是被保险人在世且合同有效的合格时长，截止于有证据的死亡与合同保障实际终止中的较早者。索赔未决、拒赔或后续行政关闭均不得使已证实死亡后的时间计入保障暴露。以已证实的合格时长除以英国当地该日的实际时长。将区间裁剪到观察期，采用包含起点、不包含终点且互不重叠的区间。汇总前核对重复或冲突的历史记录，保留保障间断，分层变化时仅按有证据的变更时间拆分一次。仅有死亡日期时，计入记录支持的较早合格时段，死亡当天无法核实的部分保留为未分配，排除其后各日。事件证据精度更低或互相冲突时，仅计已核实的部分，当不确定性影响暴露量时将受影响的 D 标为不完整。不得在缺乏证据时假定午夜、整日、半日或给出数值区间。独立保单使用独立区间。 | cp_exposure | D 有效保障保单日当量 | aviva-life-plan-terms |
| `period_normalization` | 前景清单 | 对每项实际投入或基本流，求和直接追溯的数量及各共享池数量与其合格活动份额的乘积。使用同一分层、同一期间内大于零且已核对的 D 对归属总量进行归一化。即使截止证据不确定而无法得到完整的每日点估计，仍保留实际观察的工作量，并报告分子和分母覆盖程度。 | cp_exposure; cp_intake; cp_service; cp_claims; cp_exam; cp_reports; cp_electricity; cp_gas; cp_water | 每参考流的各交换量 | aviva-operations-reporting |
| `claims_workload` | claims | 按触发原因和状态报告案件数并保留报告期内实际工作量。以带日期的索赔处理分钟除以同期间、同分层内大于零且经核对的 D，得到观察的工作强度。各工作记录完整且投入计量可比时，以索赔处理分钟除以核保、维护及索赔处理分钟之和，计算保险人处理工作中索赔所占份额。核对期初未决加新增及重开与结案加期末未决是否一致。工作强度是期间描述量，不用于估计索赔概率或全期工作量。 | cp_intake; cp_service; cp_claims; cp_exposure | 每参考流的处理分钟数、去重案件与状态总计及观察的索赔处理份额 | aviva-life-plan-terms; aviva-life-plan-claims; aviva-life-claims-observed |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_exposure | 参考流及分母 | 根据有版本的保单明细及关联事件记录，分别核查保单状态、死亡证据与合同保障终止。对更正保留原值、更正来源、记录日期和追溯生效日期。重建受影响的区间、分层及报告期分母并保留版本核对，索赔工作仍按实际活动日期处理。保留未解决区间并披露其是否影响结果完整性。 | 获授权的假名化版本区间台账、合同记录、事件来源及更正核对 |
| dq_casework | 投保、维护及索赔工作量 | 报告来源记录覆盖、去重及未成功关联。保留所有案件结果和报告期内处理的期前索赔事件。披露活动变化和期末积压，工作稀疏或明显滞后于保障时检验各观察期的代表性。 | 完整队列提取、工作日志、积压变动表、活动至分层映射与期间比较 |
| dq_resource | 应用数量及供应商 | 使用场址物理量记录及体现供应商功能的记录。记录时间、地域、驱动量和边界不重叠情况，以及残余或缺失份额。未经核实的交换保留为未解决，有证据证明确实不存在的交换可记零。 | 受保护的计量、发票、使用、资产和废物记录，以及分配台账 |
| dq_privacy | 数据处理 | 导出符合范围的汇总描述和活动总量。将保单、医疗及索赔人标识与案件记录保存在有访问控制的源系统中。 | 有记录的汇总、溯源及访问控制 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_product` | 对照签发和状态证据核查签发主体、渠道、单一被保险人、个别核保固定保额定期保障、条款版本、保额、期限、单次终止性给付和已排除的附加保障。归一化前要求声明保障分层。 | aviva-life-plan-terms; aviva-life-plan-direct; aviva-direct-distribution |
| `validate_exposure` | 对照有效合同、已核实的唯一被保险人事件时间和报告期边界，核对保障保单日比例和正值 D。拒绝计入有证据的死亡或更早合同实际终止之后的暴露，拒绝重复或冲突的区间及未核实复效。被保险人在世时因终末期疾病提前给付，应将有记录的保障实际终止与诊断、通知及行政处理分别核验。对照历史记录检查时间未解决事项和追溯更正，发布完整期间点估计须有完整的截止基准。 | aviva-life-plan-terms; aviva-life-plan-servicing; aviva-life-plan-claims |
| `validate_workload` | 核对受理与维护工作量及完整索赔积压变动。检查是否按签发成功、已赔付或结案筛选。保留未赔付、拒赔、重开及未决工作，区分完整记录中的实测零和覆盖不完整时的未知值。 | aviva-life-plan-terms; aviva-life-plan-claims; aviva-life-claims-observed |
| `validate_resources` | 核查物理数量与实际分母、供应商边界及共享池总量。要求记录重要路径及未解决缺口。拒绝将已公布的汇总索赔或集团用量作为分层投入，也拒绝将资金转移作为物理清单或环境抵扣。 | aviva-operations-reporting; aviva-life-claims-observed |
| `validate_use` | 每日结果用于所声明的保障及运营分层。比较或跨时间外推应具备独立等效证据。建立匹配的服务记录之前，不得发布为已核验的 Tiangong 参考产品流身份。 | unsd-cpc3-life; aviva-life-plan-terms |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 每当量日单人固定保额定期寿险保障的观察期归因型保险人交付清单 |
| downstream_use | 所声明期限、保额及工作量分层的保险运营清单 |
| allowed_use | 产品条件、渠道、观察期工作量与所声明上游覆盖相符时的运营建模 |
| excluded_use | 作为价格、保额或赔付代理，无证据的全期或预测索赔建模，推广至所有寿险，融资排放或再保险核算，损失或健康效益 |
| required_metadata | 条款版本、核保及产品分层、保险人与渠道、日期口径、合同保障终止与实际承保风险截止方法及其时间精度和更正口径、D、活动与结果及期末积压、设施和服务范围，以及关联导出所需的已批准参考产品流身份 |
| required_quality_disclosure | 源记录覆盖、实测或估算数量、未关联案件、活动滞后、共享分配驱动量、未核实的身份与数据缺口、敏感性和其他比较限制 |
| update_trigger | 产品条款或保障状态口径、供应商或渠道划分、基础报告期或工作量、供应商或分配规则以及经核验的流身份发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-life | official_guidance | [联合国统计司 CPC 3.0 解释性说明，2025 年 6 月 30 日，第 384 页，子类 71311](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=384) | 寿险核保边界，较广的个人、团体及保障、储蓄范围，以及排除意外身故险 |
| aviva-life-plan-terms | standard | [Aviva Life Insurance Plan 保单条款，DA03011 05/2023，第 1 至 4 页和第 6 页](https://static.aviva.io/content/dam/document-library/adviser/individualprotection/da03011c.pdf) | 保单明细、固定保额、保险金与终末期疾病条款、保障终止、变更、索赔证据、保费及取消管理 |
| aviva-life-plan-direct | extension_guidance | [Aviva Life Insurance Plan 英国直销产品网页，重要文档与寿险常见问题](https://www.aviva.co.uk/insurance/life-products/life-insurance/) | 直销路径、单人选择、个别评估及可能的体检、无储蓄和非合同健康服务处理 |
| aviva-direct-distribution | standard | [Aviva 服务与费用说明，GN14004 10/2026，第 1 至 5 节及提供方名称](https://static.aviva.io/content/dam/document-library/adviser/general/gn14004c.pdf) | 法人及区分销售、核保、佣金和共享客户联络职能 |
| aviva-life-plan-servicing | extension_guidance | [Aviva 寿险保单管理，更新资料、变更或审视保障及考虑取消的章节](https://www.aviva.co.uk/help-and-support/managing-your-policy/life-insurance/) | 维护渠道、变更及取消流程 |
| aviva-life-plan-claims | extension_guidance | [Aviva 寿险联系页面，保单维护或发起索赔部分](https://www.aviva.co.uk/help-and-support/life-cover-and-protection/life-insurance/) | 身故及终末期疾病通知资料、线上与电话报案及保险人服务渠道 |
| aviva-life-claims-observed | dataset | [Aviva 寿险给付情况，寿险索赔和脚注 1，2025 年索赔](https://www.aviva.co.uk/insurance/life-products/life-insurance/knowledge-centre/paying-out-when-you-need-it/) | 更广产品组合中的实际索赔及不利结局。不引入定期、单人及该渠道的分母、比率或默认值。 |
| aviva-operations-reporting | handbook | [Aviva 集团 2025 年报告准则，第 4、6 至 8 页，运营数据来源及范围](https://static.aviva.io/content/dam/aviva-corporate/documents/investors/pdfs/reports/2025/reporting-criteria-2025.pdf) | 实际环境数据记录类型及报告边界。集团用量不作为保险人分层数量。 |
