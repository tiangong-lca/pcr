---
pcr_id: pcr.business-and-production-services.support-services.intermediation-service-for-courses-and-tutors
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 高等教育微积分 II 一对一辅导的数字化中介服务

## 1. 范围与适用性

本 PCR 适用于收费的数字平台中介服务，即为高等教育阶段的成年学习者与独立辅导教师建立联系，协调一节实际完成、已验收并结清的一对一微积分 II 辅导课。CPC 3.0 子类 85710 涵盖由独立供应方提供授课或辅导时的有偿撮合服务。本 PCR 仅适用于规定的课程、年龄条件、单节一对一形式和数字平台路径。平台负责协调安排和核对结案。辅导教师根据与客户单独建立的委托关系提供教学。

Wyzant 辅导教师档案 7725616 的精选评价中有学员以第一人称说明，曾为高校微积分 II 课程实际参加辅导。该教师在同一档案中作出回应。Wyzant 戴维斯微积分辅导教师列表中，档案 9988926 另有学员以第一人称说明，在修读另一门线上强化微积分 II 课程期间实际接受辅导。高校课程在线开展无法证明辅导采用线上形式。Wyzant 的评价政策要求评价者至少与该教师实际完成过一节课，并将评价提交与已提交的课程记录关联。其《独立辅导教师协议》和付款政策分别说明平台角色、单独的辅导委托、平台报酬及不同付款记录。公开案例支持实际辅导及平台联系。所建模课次的学习者年龄、实际授课方式、确切课次范围、适用商业条款、付款方及财务结清，均须通过相互匹配的非公开记录确认。

排除中小学辅导、未成年人、团体辅导、未单独核对合格课次的机构合同、平台自行提供的授课、高校开课、独立广告、独立虚拟教室软件和第三方支付处理。记录实际授课方式。清单仅涵盖数字化协调。若共同提供的教室或视频功能资源用量重大，须根据观测到的资源用量及匹配的边界，独立于中介服务量化。

## 2. 产品类别标识

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-service-for-courses-and-tutors |
| classification_refs | CPC 3.0 85710 课程与辅导教师中介服务，适用范围较窄 |
| covered_products | 高等教育阶段成年学习者与独立辅导教师实际完成的一节微积分 II 一对一辅导的有偿数字中介 |
| excluded_products | 授课、课程注册及学费、学习材料、其他年龄或学科类别、团体课、独立广告、独立教室软件及外部支付处理 |
| representative_product | 一个独立排定、实际完成、已验收且财务结清的课次中介服务 |
| production_route | 核实平台撮合与安排，关联教师实际授课记录，核对验收及可归属的财务结案 |
| market_state | 课次实际发生且有学习者验收凭证，在声明截止点核对了同一课次的辅导款和平台报酬 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为学习者与独立辅导教师建立联系，协调并结案一节符合条件的有偿辅导 |
| How much | 一节独立、合格、实际发生且已结案的中介辅导 |
| How well | 核实成年及高等教育资格、微积分 II、独立供应方提供的一对一授课、平台实际行为、学习者验收与同一课次的财务结案 |
| How long or cycle | 从可归属的平台搜索和协调至该课次付款最终状态有记录并达到结案截止点 |
| reference_flow_link | `closed_lesson_mediation` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已结案的高等教育微积分 II 一对一辅导数字中介服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 去标识化的课次及学习者资格状态; 微积分 II 及一对一范围; 独立辅导教师、客户及平台角色; 平台行为与单独核实的授课方式; 验收和财务结算凭证; 报酬覆盖范围及付款方角色; 结案截止点及异常状态; 资源边界及重大缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_closed_lesson` | closed_lesson_mediation | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一个独立、合格且已结案的课次计为一。账户、报价或预约记录、授课时长、不同账单项目、同一节课改期以及重复提交均不增加计数。 |
| `measure_power` | coordination_electricity, closeout_electricity | 能量 | kWh | 使用计量电量，或以 kW 计的实测功率乘以匹配的运行时数。合并记录时须核实供应、时段和资源范围互不重叠。 |
| `measure_hosting` | coordination_compute | 服务时间 | h | 使用已界定的同类托管计算类别和供应方边界内实际实例小时。接受授课的时数不是计算资源活动量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已记录的数字平台委托，即符合条件的高等教育阶段成年学习者寻求独立供应方提供一对一微积分 II 辅导 |
| starting_condition_role | foreground_start |
| product_classification_scope | 至结案为止实际发生的平台搜索、撮合、沟通及课次协调，以及可归属的核对与异常处理 |
| recursive_input_rule | 每项采购组成按有凭证的边界关联一次。仅针对确实供应且已与直接用电核对的活动关联采购计算交换。 |
| upstream_dataset_requirement | 电力地区或供应方资源类别、时段和物理单位须与工作量证据匹配。记录共用的教室设施及供应方资源重合范围。 |
| disclosure | 声明资格凭证、授课方式、平台实际职责、结案及异常截止点、供应方覆盖、物理分配及重大缺口。发布资料不含学习者私人信息、教学内容或付款金额。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_roles` | coordinate_lesson | 计入数字化撮合，以及与客户独立聘任的辅导教师之间的协调。实际辅导、备课、出行、场地、学习材料和课程学费与平台过程分开。排除无实际中介的广告及独立教学平台。 | `unsd-cpc3-85710` `wyzant-independent-agreement` `wyzant-college-calculus-profile` |
| `boundary_digital` | coordinate_lesson | 计量有证据的平台目录、搜索、预约、个案沟通及匹配的采购计算服务。根据实际功能和工作量记录，将共用的视频或虚拟教室用电和托管资源与中介服务分开。课程方式、授课时长及推定的师生设备不可用作归属依据。 | `wyzant-calculus-listing` `wyzant-independent-agreement` `ghgp-product-standard` |
| `boundary_closeout` | reconcile_lesson | 计入平台实际接收课次记录、核对验收及结算或处理异常的工作。学费、教师报酬、平台费用、退款和税费作为背景凭证，独立支付处理单列。 | `wyzant-payment` `wyzant-disputed-payment` `ghgp-product-standard` |
| `boundary_cutoff` | reconcile_lesson | 在声明的结案截止点核对实际课次和有记录的适用报酬。单独的已提交课次、预付款、公开评价或待决争议均不能证明验收或财务结案。 | `wyzant-review-gate` `wyzant-payment` `wyzant-disputed-payment` |

## 6. 过程清单结构

其他重大的平台供应方交换有凭证时分别记录，并注明计量或采集数量、匹配的上游覆盖范围与物理基准。按同样的要求纳入额外实际用于中介的存储、数据传输、办公设施用能、设备服务或废物处理。若重大共用教室负荷无法通过资源凭证划分，披露缺口，并暂缓给出该案例或案例组有代表性的单独中介结果。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| coordinate_lesson | 协调独立辅导课次 | required | 从可归属的平台发现到已确认的合格预约与协调 | 为独立辅导教师与成年学习者撮合一节独立个别辅导 | 每 closed_lesson_mediation |
| reconcile_lesson | 核对课次及平台报酬 | required | 至有凭证的验收及财务结清，或有记录的取消最终状态 | 核实实际授课并已结清的课次，处理有记录的平台异常，并计量合格产出 | closed_lesson_mediation |

### 过程：协调独立辅导课次（`coordinate_lesson`）

#### 输入

##### 产品流

###### 平台协调用电（`coordination_electricity`）

计入平台自营资源实际用于合格撮合和协调的用电，并核对其他作业及采购服务。

- 选定流：输送至平台协调作业场所的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：使用 cp_coordination_power 对应的可归属计量 kWh，或实测 kW 乘以匹配的运行时数。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_coordination_power`
- 来源：`ghgp-product-standard`

###### 采购的平台协调计算服务（`coordination_compute`）

有匹配的供应方清单时，计入实际采购并用于合格协调的计算服务。核对已由供应方涵盖的用电和容量与前景及其他服务的覆盖范围。

- 选定流：课次协调采购的虚拟计算服务
- 流属性/单位：服务时间 / h
- 数量规则：使用 cp_coordination_compute 中匹配的容量类别、作业及覆盖范围内的可归属实例小时。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_coordination_compute`
- 来源：`ghgp-product-standard`

### 过程：核对课次及平台报酬（`reconcile_lesson`）

#### 输入

##### 产品流

###### 平台结案用电（`closeout_electricity`）

计入可单独归属的供应方结算核对用电或有记录的异常处理用电。已归属协调作业或由采购服务涵盖的用电不再计入。

- 选定流：输送至平台结案作业场所的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：使用 cp_closeout_power 中可归属的计量电量或实测功率及匹配的运行时数。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_closeout_power`
- 来源：`wyzant-disputed-payment` `ghgp-product-standard`

#### 输出

##### 产品流

###### 已结案的课次中介服务（`closed_lesson_mediation`）

当独立辅导教师实际完成单独的合格课次，客户已验收，且辅导款与平台报酬均在声明截止点结清时，计入该有偿平台服务。

- 选定流：已结案的高等教育微积分 II 一对一辅导数字中介服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_lesson`
- 来源：`unsd-cpc3-85710` `wyzant-independent-agreement` `wyzant-payment` `wyzant-disputed-payment`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | 平台独占资源 | 按供应方、职责和实际观测作业细分，直接归属独占资源，采购资源与前景资源仅核算一次。教师和学习者的教学资源在中介边界之外。 | `wyzant-independent-agreement` `ghgp-product-standard` |
| `allocate_shared` | 共用的平台资源 | 对不可细分的可归属总量，使用同类服务有记录的物理分配因子，例如可比的实测计算占用或在可比负荷条件下实测的作业时间。分母须为实测资源所有用户的正值总量，共用资源时包括不合格功能及教室功能，并核对总量及剩余用量。 | `ghgp-product-standard` |
| `allocate_exceptions` | 改期、取消及结算异常 | 将有凭证且可关联的改期、提交更正、撤销和争议工作归于同一课次。在已定义的结案案例组中保留已取消、被拒收或失败的可比尝试所产生的可归属工作。未出席或完全撤销的课次计零产出，即使另行收取了取消费用。 | `wyzant-payment` `wyzant-disputed-payment` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

跨平台委托、授课、验收及结算环节使用去标识化的记录关联方式。以核实后的标记记录资格，不采集身份信息或出生日期。记录声明截止点前最新的有据状态，并保留改期、重复提交、退款和取消的可审核状态记录。课次符合条件且实际授课并已获验收、最终适用的辅导款及正值平台报酬已核对、且有财务结清记录时，部分价格调整可保留一个产出。单独的预约或扣款（含预付）不能证明服务已交付。使用案例组时披露观测期和结案规则，重大状态或资源缺口未解决时暂缓代表性归一化。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_coordination_power | coordinate_lesson | coordination_electricity | 电表和协调作业记录 | 表计范围、kWh 或实测 kW 及其匹配的运行时间、作业类别、共用及供应方覆盖范围 | 将平台自营用电与资源时段及有记录的撮合和安排工作量核对 | kWh | 每个可归属的资源时段 | 观测的搜索和协调工作 | 平台电力供应区域及自营边界 | 每参考流 | 电表或实测负荷、工作量和分配凭证 |
| cp_coordination_compute | coordinate_lesson | coordination_compute | 采购计算活动记录 | 供应方边界、已界定的容量类别、实际实例小时、合格工作量份额及已覆盖资源 | 将供应方实例小时与工作量匹配，并在关联清单中核实容量和用电覆盖 | h | 每个供应方资源时段 | 合格协调工作的实际合同用量 | 供应方服务区域及所覆盖的作业 | 每参考流 | 实际服务用量及核对后的上游清单 |
| cp_closeout_power | reconcile_lesson | closeout_electricity | 电表及结案活动记录 | 去标识化课次或案例组编号、计量 kWh 或实测 kW 和运行时长、平台实际核对活动及与其他阶段的重合范围 | 匹配实际观测的供应方工作量及已证明的异常处理，剔除已由供应方或先前阶段覆盖的部分 | kWh | 每个适用结案时段 | 截止时实际发生的结案及异常处理 | 平台结案场所用电供应区域 | 每参考流 | 电表或实测功率和范围明确的平台活动记录 |
| cp_lesson | reconcile_lesson | closed_lesson_mediation | 匹配的平台、课次、验收和结算记录 | 去标识化课次编号、已核实资格、各方角色及实际协调、授课方式、完成及验收、适用条款及付款角色、结算和调整、截止点 | 将平台与教师实际记录同一个独立课次的学习者验收和商业结算关联，并记录最终状态 | Item(s) | 每次结案或有凭证的状态变更 | 从委托开始至声明结案截止点 | 合格零售市场及实际平台供应方 | 每参考流 | 相匹配的委托、实际课次、验收和已核对的报酬覆盖及辅导款 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_closed` | closed_lesson_mediation | 对每个已实际完成并获验收的独立合格课次，在截止时有有偿平台工作及财务结清凭证的，计 1 Item(s)。经确认未交付、拒收或完全撤销的计零，未解决课次单列。 | cp_lesson 与匹配的课次、验收和结算记录 | 独立、合格且已结案的课次数 | `wyzant-review-gate` `wyzant-payment` `wyzant-disputed-payment` |
| `calculate_power` | coordination_electricity, closeout_electricity | 核对重合范围及适用物理分配份额后，加总可归属的计量 kWh，或加总实测 kW 与匹配的运行时数之积。 | cp_coordination_power、cp_closeout_power 和有记录的分配依据 | 按供应和作业归属的 kWh | `ghgp-product-standard` |
| `normalize_inventory` | 全部清单行 | 对同一课次或已结案案例组，将核对后的物理交换量总额除以对应的合格已结案课次数正值，仅归一化一次。采用一致的时段及供应方范围。 | 实际交换总量及 cp_lesson 合格课次数 | 每个声明参考流的清单 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_marketplace` | coordinate_lesson | 核实成年及高等教育阶段和微积分 II 资格、一对一范围、独立供应方委托及实际平台协调。独立于高校课程方式核实实际授课方式。 | 去标识化资格状态、核准范围、供应方角色及协调和授课记录 |
| `quality_closeout` | closed_lesson_mediation | 在同一截止点核对验收、服务、辅导款、平台报酬及已结清状态。对提交、改期和付款记录去重。 | cp_lesson、适用条款以及范围明确的结算、交付和验收记录 |
| `quality_resources` | 全部清单行 | 核实物理单位、匹配的时段和覆盖范围、共用资源及归属。区分有凭证证明未发生的用量与未解决的用量或边界。 | 经校准或可追溯的资源记录、工作量归属及供应方范围 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | coordinate_lesson | 核实独立聘任辅导教师的数字中介，并为同一课次匹配有记录的成年资格、高等教育微积分 II 和实际一对一交付。排除无已撮合课次的名录使用以及由中介供应方自行提供的授课。 | `unsd-cpc3-85710` `wyzant-college-calculus-profile` `wyzant-independent-agreement` |
| `validate_output` | closed_lesson_mediation | 仅在独立课次匹配且实际交付、有客户验收、平台报酬及最终财务结清凭证时核实 1 Item(s)。标记未解决的付款或结算争议，取消的预约和待审评价不得计为产出。 | `wyzant-review-gate` `wyzant-payment` `wyzant-disputed-payment` |
| `validate_inventory` | 全部清单行 | 要求用途相关单位、资源覆盖、互不重叠的平台及教学边界、正值分母和物理分配依据。标记无依据的量、重复负荷和未确定的重大资源。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一节合格微积分 II 一对一辅导的已结案有偿数字中介环境清单 |
| downstream_use | background_dataset |
| allowed_use | 平台路径可比并有各方角色、结案条件及供应方资源边界记录的环境核算 |
| excluded_use | 授课、课程作业或教育成果、付款或费用建议、师生设备、独立资金清算以及广告清单 |
| required_metadata | 去标识化的参考限定信息、授课方式、参与及服务资格、验收和结案截止点以及资源供应方凭证 |
| required_quality_disclosure | 证据缺口、已经确认的异常处理、工作量及物理分配范围、教室功能划分和供应方覆盖重合 |
| update_trigger | 合格服务路径、各方职责、课次或结清资格、教室功能整合或实际资源归属发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85710 | `official_guidance` | 联合国统计司《CPC 3.0 解释说明》，2025 年 6 月 30 日，第 455 页，子类 85710。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=455 | 有偿促成客户与辅导教师的联系，授课由独立供应方提供 |
| wyzant-college-calculus-profile | `literature` | Wyzant 辅导教师档案 7725616，精选评价中关于实际参加高校微积分 II 辅导的第一人称报告及教师回复，访问于 2026 年 12 月 3 日。https://www.wyzant.com/Tutors/NY/Coram/7725616/ | 实际高校微积分 II 辅导以及关联学习者与辅导教师的平台记录 |
| wyzant-calculus-listing | `literature` | Wyzant 戴维斯微积分辅导教师列表，关联档案 9988926 的卡片中关于修读线上微积分 II 课程期间接受辅导的第一人称精选评价，访问于 2026 年 12 月 3 日。https://www.wyzant.com/Davis_CA_calculus_tutors.aspx | 独立的实际交付报告，课程方式与辅导方式分别核实 |
| wyzant-review-gate | `literature` | Wyzant 帮助中心《如何评价我的辅导教师？》，评价条件和公开发布，访问于 2026 年 12 月 3 日。https://support.wyzant.com/students-parents/lessons/how-do-i-write-a-review-of-my-tutor/ | 与该教师至少实际上一节课、教师提交课次记录及评价审阅 |
| wyzant-independent-agreement | `literature` | Wyzant《独立辅导教师协议》，第 1 至 6 节，访问于 2026 年 12 月 3 日。https://support.wyzant.com/tutors/tutor-account/independent-tutor-agreement/ | 独立授课及单独获得报酬的平台角色 |
| wyzant-payment | `literature` | Wyzant 帮助中心《Wyzant 如何收付款》，扣款、收据及退款相关内容，访问于 2026 年 12 月 3 日。https://support.wyzant.com/students-parents/student-account/how-payment-on-wyzant-works/ | 课次提交和付款凭证，以及预付与实际交付的区别 |
| wyzant-disputed-payment | `literature` | Wyzant 帮助中心《为何刚提交的课次没有付款日期？》，访问于 2026 年 12 月 3 日。https://support.wyzant.com/tutors/tutor-payments/why-is-there-no-payment-date-for-a-lesson-i-just-submitted/ | 已提交的课次或取消费用可能暂缓支付，并需要最终处理 |
| ghgp-product-standard | `standard` | WRI 和 WBCSD《产品生命周期核算和报告标准》，2011 年，第 7 至 9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 边界、物理数据采集、分配和披露 |
