---
pcr_id: pcr.community-social-and-personal-services.education-services.other-tertiary-education-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 非学位授予机构提供的硕博合班面授服务

## 1. 范围与适用性

本规则计量一次独立委托的教学单元在交付期间的运营消耗。无学位授予权的高等教育机构依据共同教学大纲，为一个硕博合班提供面授。学生所在大学事先确认，学生满足修读要求后，该教学单元可计入指定的硕士和博士学位项目。授课由教学机构承担，学位授予由学生所在大学负责。每次核算限于一个场址内已结案的一期教学。

核实双方约定的是一项教学任务，有共同的学习目标、统一的授课记录和对整个单元的验收。排除仅共用教室的两门独立课程。分开选课的记录可用于核验学生资格，不能据此认定交付单位。AT-301 和 AT-801 的课程说明展示了合班安排。这些网页和历史考试人数均不能证明某项服务的委托条款、分类代码或实际授课分钟数。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.other-tertiary-education-services` |
| classification_refs | 仅覆盖其他高等教育服务中的有限范围。按 CPC 3.0 使用时，须有主管统计机构针对该项外部教学服务归入 92590 的书面判定，并说明如何与各层级专类区分。否则暂不出具带该分类的结果。 |
| covered_products | 独立委托的共同面授单元，可同时计入 ISCED 第 7 级和第 8 级学位项目的学分。 |
| excluded_products | 学位项目整体、个人选课、单一层级教学、短周期教育、非学位培训、科研指导、单独考试、学生交换、行政服务、远程授课、实验和野外活动。 |
| representative_product | 大学中心为在各自大学攻读学位的硕士生和博士生共同开设的一次课堂研讨。 |
| production_route | 准备共同教材、布置教室、授课并开展形成性反馈、确认到课记录、清理教室并核对场址消耗。 |
| market_state | 委托方已验收完成的面授服务，尚未进入独立考试及学位评定阶段。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 同一项教学任务下对一个硕博合班开展的面授。 |
| How much | 全班经核实共同上课的实际时长一小时。 |
| How well | 核实共同学习目标、教师资格、获批的学位项目衔接、授课日志、两个层级的到课记录及按约定大纲完成的验收。保留班级人数、层级构成、语言和授课形式。 |
| How long or cycle | 从本期备课至场址收尾和验收完毕，按当期经核实的共同授课小时数归一化。 |
| reference_flow_link | `shared_instruction` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 硕士和博士学位项目合班面授服务 |
| 参考流属性 | 时间 / 持续时间 `8f403f24-ce42-5081-a667-f8af0b830254` |
| 参考单位组 | 时间单位 `6a7100d5-6bfe-5fc4-90ca-ff048fe9cf4e` |
| 参考单位 | h |
| 必需限定信息 | 教学机构及委托事项、学位项目批准记录及层级、赋码判定及范围、期次及场次标识、场址、日期与时区、教室、班级人数及构成、授课方式与语言、学习目标、教师资格、实际共同授课分钟数及中断、验收、公用设施系统、分配、排除阶段及废物去向 |

在前景数据包或受控附件中记录全部限定信息。保留可供审计的去标识化到课关联记录。缺项时参考流定义不完整。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `clock` | 共同授课 | 时间 / 持续时间 | h | 实际经过 60 分钟计一小时。在统一时间轴上使用真实起止时间。不得用排课节数、学生人时、教师人时或学分替代全班授课时长。 |
| `power_basis` | 电网供电 | 能量 | kWh | 在交付点读取输入的有功电量总表值。单独核对外送电量及发电量。 |
| `heat_basis` | 区域供热 | 能量 | MJ | 读取交付的热量。以 kWh 计量的热量乘以 3.6 换算为 MJ，仅换算一次，不再按热源效率折算。 |
| `water_basis` | 自来水及生活污水 | 体积 | m3 | 分别在供水交付点和污水移交点核算体积。供水须实测，排水优先直接计量。仅在无法直接计量排水时，才可用各分项实测的水平衡推算，并提供独立闭合证据。 |
| `mass_basis` | 纸张 | 质量 | kg | 在水分条件可比时用经校准的秤去皮称量。按张数折算须以实际批次核实。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 教学机构已取得共同教学任务书、学位项目批准记录，并可使用已有配套设施的教室。 |
| starting_condition_role | 从本期备课开始，纳入可归属的办公室和数字系统使用，排除学生所在大学的学位项目开发。 |
| product_classification_scope | 教学机构提供共同授课。独立识别该项交付，不以学生所在大学的学位项目、层级或课程号数量决定产品。 |
| recursive_input_rule | 合并内部预约、印刷和教室服务。先拆分内部供应，再关联外购项。同一公用设施用量不得在教室综合服务和仪表读数中重复计入。 |
| upstream_dataset_requirement | 按相容的交付边界分别关联公用设施、材料及外购服务各一次。在移交之后关联废物和污水处理各一次。单列上游地区、技术、时段及截断条件。 |
| disclosure | 披露教学机构运营清单的场址及期间。单独筛查出行、住宿、资本设备和建筑施工。在更大范围模型中使用前，披露这些排除项及其可能影响。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `decision` | 分类 | 须有主管统计机构对本次独立教学服务归入 CPC 3.0 92590 的书面判定。核对签发机构、日期、版本、服务描述和区别于 92520、92530、92540 的理由。另核短周期、其他培训和支持服务。适用时遵循同层级具体性和基本特征规则。层级未知、混合到课或编号顺序均不足以归入剩余类。有冲突时提交复核。 | `cpc3`, `other` |
| `supply` | 教育功能 | 将委托和验收记录与独立的非学位授予机构、共同大纲、两个层级获批的学分路径及合资格选课记录对应。须有实际授课证据。单纯的考试、交换安排或教室出租均不适用。授课前须由学生所在大学确认同一面授合班的硕士和博士两条学分路径（ISCED 7 和 8）。排除独立开设、分别授课的两门课程。 | `centre`, `study`, `masters`, `doctoral`, `stats` |
| `operations` | 教学机构 | 纳入可归属的教学准备、教室布置、照明、通风、供暖、教学设备、印刷、卫生用水、课堂反馈、到课管理、清理及废物移交。保留当期待机、中断、取消及返工的实际消耗。每项额外交换均按 cp_extra 单列标识、属性、原生单位、数量、方向及凭证。未发生须有依据，缺测项保持未决。 | `campus`, `green`, `ilcd` |
| `route` | 场址条件 | 限电网供电、区域供热、市政供水和排污的教学场址。排除现场发电、锅炉和直接排水。独立考试、野外活动、其他课程、科研及学位管理的时间和负荷均须剥离。无法分离的超范围交付不适用。 | `masters`, `doctoral`, `campus`, `ilcd` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `joint_teaching` | 合班面授 | `required` | 每期符合条件且已结案的教学 | 教学机构运营 | 1 h |

### 过程：合班面授（`joint_teaching`）

对同一合班统一核算。逐项筛查实际新增交换，包括墨粉、外购印刷、外购冷量、数字服务、清洁剂、其他废物及直接排放。适用时按 `cp_extra` 逐条补录标识、属性、原生单位、数量、方向和证据。记录不适用的依据，保留缺测项待核。

#### 输入

##### 产品流

###### 外购电力（`grid_power`）

计入本期应承担的教室、办公室和设备用电。分开核算专表读数与楼宇集中负荷。

- 选定流：教学场址交付的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：归属的电网输入电量（kWh）/ H
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：`campus`, `ilcd`

###### 交付热量（`purchased_heat`）

读取楼宇热量表并分出授课和备课区域的供热份额。场内水泵用电仅计入电力。

- 选定流：交付至楼宇的区域供热
- 流属性/单位：能量 / MJ
- 数量规则：归属的区域供热量（MJ）/ H
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_heat`
- 来源：`campus`, `green`, `nist`, `ilcd`

###### 供水（`tap_water`）

将卫生和清洁实测用水分配至本期，区分楼宇其他用途。

- 选定流：教学场址市政自来水
- 流属性/单位：体积 / m3
- 数量规则：归属的自来水体积（m3）/ H
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`campus`, `ilcd`

###### 讲义用纸（`handout_paper`）

计量当期场内使用的非涂布印刷纸，包括印废的纸。排除已计入外购印刷服务的纸张。

- 选定流：课堂讲义用非涂布印刷纸
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：纸张净领用量（kg）/ H
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_paper`
- 来源：`campus`, `ilcd`

#### 输出

##### 产品流

###### 合班教学服务（`shared_instruction`）

采用验收确认的共同授课时间记录。同一时段即使对应多位教师或多个课程号，也仅计一个班。

- 选定流：硕士和博士学位项目合班面授服务
- 流属性/单位：时间 / 持续时间 `8f403f24-ce42-5081-a667-f8af0b830254` / h
- 数量规则：1 h
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_time`
- 来源：`centre`, `study`, `masters`, `doctoral`, `ilcd`

##### 废物流

###### 收集的废纸（`waste_paper`）

称量只有纸张且未指定品级的移交物。已知品级或混合垃圾另行匹配并记录。学生带走的讲义不计入此项移交。

- 选定流：废纸（未指定） `f140a5a2-5318-4d06-956f-a87b9c6fda25`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：归属的未指定品级废纸移交量（kg）/ H
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`campus`, `ilcd`

###### 排入管网的污水（`sewer`）

独立于供水量核定向公共污水管网移交的生活污水量。排除雨水。

- 选定流：排入市政污水管网的未处理生活污水
- 流属性/单位：体积 / m3
- 数量规则：归属的生活污水体积（m3）/ H
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_sewer`
- 来源：`campus`, `ilcd`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `common` | 服务 | 一个合班只有一项产出。将当期全部负荷含未成功交付的消耗计入有效共同课时。不按课程号拆分，不授予回收抵扣。若学位项目后续分摊同一服务，须有因果依据、合计为一的份额和共同场次标识。禁止重复全额计入。 | `masters`, `doctoral`, `ilcd` |
| `utilities` | 场址共用量 | 分配前先按仪表、线路、区域及时间细分。区分基础、占用及待机负荷。相当设备用实测功率和运行时间，供热用经验证并考虑天气和通风的分区热需求，卫生用水用实测器具单次用水量和使用次数。核对走廊、空置时段和全部其他受益者。不得直接套用未经验证的面积、人数、学分或收费比例。 | `campus`, `ilcd` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_time | joint_teaching | 合班 | 授课记录 | 赋码判定、委托、期次、场次、教室、教师、时间戳、休息、分层级有效到课、批准、验收 | 将签认的授课记录与去标识化到课区间和所在大学批准记录匹配，审查重叠 | min 和 h | 每次到课或教学状态变动 | 整期 | 一个班 | 每参考流 | 签认记录及验收 |
| cp_power | joint_teaching | 电力 | 线路日志 | 仪表、输入电量、日期、设备状态、负荷、运行时间 | 核对分表时段与总输入电量 | kWh | 每个计量时段 | 覆盖整期的完整账期 | 接电区域 | 每参考流 | 校准记录和账单 |
| cp_heat | joint_teaching | 供热 | 热量台账 | 仪表、热量单位、日期、分区需求、天气、通风 | 依据分区读数及需求模型核对交付热量 | MJ 或热量 kWh | 每次读表 | 所有涉及的供热期间 | 供暖区域 | 每参考流 | 热表核查及发票 |
| cp_water | joint_teaching | 自来水 | 供水日志 | 读数、地点、器具用水量、次数、清洁 | 分表计量或用供水总量验证各用途实测值 | m3 | 每次读表及使用抽样 | 匹配的用水期间 | 供水范围 | 每参考流 | 仪表及器具核查 |
| cp_paper | joint_teaching | 纸张 | 库存记录 | 批次、期初、收货、退至账户以外的未用量、期末（含内部退库结存）、带走量、留档、损耗 | 称量库存变动并追踪去向 | kg | 每次领退 | 从期初至结案 | 印刷及教学区域 | 每参考流 | 批次称量和领用单 |
| cp_waste | joint_teaching | 废纸 | 移交单 | 来源、品级、皮重、质量、存放、去向 | 按品级和来源分开纸张，称重并跟踪移交 | kg | 每次收集 | 追踪至移交 | 当期收集点 | 每参考流 | 回执及去皮核查 |
| cp_sewer | joint_teaching | 污水 | 排水日志 | 排水、其他来源、储量变化、损失、污水接口 | 优先直接计量排水。仅在无法直接计量时，用同时段其他全部平衡分项的实测量推算，并以接收方记录等独立证据核验。回代原式不能验证闭合。 | m3 | 每个匹配时段 | 水平衡期间 | 生活污水接口 | 每参考流 | 排水记录及平衡核查 |
| cp_pool | joint_teaching | 共用负荷 | 分配台账 | 分配池、时段、总量、专用量、受益者、驱动量、份额 | 分品类核对互不重叠的专用量及全部共用者 | 各自流单位及无量纲份额 | 每个分配时段 | 完整共用期间 | 场址及所有用户 | 每参考流 | 实测驱动量验证及总量 |
| cp_extra | joint_teaching | 新增交换 | 单独台账 | 标识、方向、单位、直接用量、来源、去向、基准 | 逐项计量、称重或核实对应服务记录 | 各自原生单位 | 每次发生 | 整期 | 教学机构边界 | 每参考流 | 读数、发票及移交记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| joint_hours | shared_instruction | 对实际共同教学时间和两个层级各至少一名不同的合资格学生同时在场的时间取交集。剔除休息、布置、考试、取消及不满足到课条件的时段。每场对重复区间取并集，核清跨场冲突后汇总互不重叠的分钟数。H = 共同授课分钟数 / 60。H 须为正。 | cp_time | 本期经核实的实际共同授课时长 H（小时） | masters, doctoral, ilcd |
| pool_share | 各共用流 | 每一匹配时段从实测总量中一次扣除全部专用量，得非负余量 R。R 为正时，各用户经验证的物理驱动量除以全部用户驱动量之和，分母须为正。本期归属量 = 本期专用量 + R 乘以本期份额。R 为零时只取专用量。所有用户合计与原总量核对后跨时段汇总。 | cp_pool, cp_power, cp_heat, cp_water, cp_sewer, cp_waste, cp_extra | 按各流单位计的归属量 | campus, ilcd |
| paper_check | 纸张库存 | 净领用量 = 期初可用库存 + 收货 − 退至本账户以外的未用量 − 期末可用库存。内部退库后仍在库的量仅计入期末。核对带走的讲义、留档件、废弃纸及其他有记录的去向。跟踪废纸暂存及后续移交，避免重复。 | cp_paper, cp_waste, cp_extra | kg | campus, ilcd |
| water_check | 场址水量 | 自来水 + 其他进水 = 生活污水 + 其他出水 + 实测损失 + 储量增量。分配前按同一时段核对。不得直接将购水量当作排水量。 | cp_water, cp_sewer, cp_pool, cp_extra | m3 | campus, ilcd |
| intensities | 各非参考交换 | 按声明单位换算后，将当期各项最终归属量分别除以 H 一次。保留方向，新增行各自独立。乘回 H 须复现当期总量。 | cp_time, cp_power, cp_heat, cp_water, cp_paper, cp_waste, cp_sewer, cp_pool, cp_extra | 每参考流的各项数量 | ilcd, nist |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| trace | 教学 | 将交付赋码判定、大纲、学位项目衔接、带日期的授课记录和签认验收对应至同一期次。区分确认缺席与到课记录缺失。 | 脱敏记录、主管机构判定及批准记录 |
| match | 公用设施 | 除课表时段外覆盖备课及收尾。记录仪表分辨率、抽样、天气、技术、数据缺口及不确定性。检验对共用负荷假设的敏感性。 | 校准、可比时段、分配及替代估计 |
| closure | 清单 | 按仪表及抽样不确定性事先设定平衡容差。调查超差。零用量和各排除项均须有据。不得默认使用校园平均强度。 | 库存、公用设施及移交平衡与异常记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `scope_check` | 适用性 | 须有主管统计机构针对本次外部教学服务归入 CPC 3.0 92590 的书面判定，并说明 92520、92530 和 92540 不适用的理由。单凭校内材料、课程网页或统计表不能通过。判定、独立供应、学生所在大学事先认可的两条学分路径、共同授课或验收凭证缺失或冲突时，暂不出具带该分类的结果。 | `other`, `cpc3`, `study`, `stats` |
| `time_check` | 分母 | 日志缺失、重叠未核清、按课程号或教师重复计时、H 非正或由学分推估时拒绝通过。每个计入的分钟均须追溯至共同到课。 | `masters`, `doctoral`, `ilcd` |
| `balance_check` | 全部交换 | 各方向数量须有限且非负，分配池完整，正余量的各份额须在零至一之间且合计为一，流标识及单位相容，移交可追溯且平衡已核对。清单不完整时暂不出具结果。 | `campus`, `ilcd`, `nist` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一个合班每小时的教学机构运营清单。仅限经核实的该期教学作为 secondary_dataset 使用。禁止作为通用 background_dataset。 |
| downstream_use | 在教学模型中按经核实的使用时长乘算一次。显式补充缺失的生命周期阶段。 |
| allowed_use | 仅在共同学习目标、层级构成、班级规模、授课形式、场址、时段和边界等效时比较教学机构运营。 |
| excluded_use | 整个学位、个人学习成果、学分换算、项目排名、校园平均值或统计赋码。 |
| required_metadata | 全部参考流限定信息、场次核对、系统边界、单位、数据源及外部阶段衔接。 |
| required_quality_disclosure | 到课及仪表覆盖、分配敏感性、排除项、待确认匹配、不确定性及平衡异常。 |
| update_trigger | 分类判定、教学机构角色、学位认定、授课方式、教室系统、到课证据或计量变化时重新评估。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| cpc3 | official_guidance | [联合国统计司，CPC 3.0，2026 年 10 月预编辑本，第 52–56、86 段及印刷页 841–844](https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf)，查阅于 2026-12-10 | 分类规则、教育层级、学位项目、培训和支持服务。 |
| other | official_guidance | [联合国统计司，CPC 3.0，92590 释义](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/92590)，查阅于 2026-12-14 | 涉及第 6 至 8 级的学位路径，未给具体课程赋码。 |
| centre | official_guidance | [挪威贸易、工业和渔业部，《2017 年国家所有权报告》，PDF 第 115 页 UNIS 条目](https://www.regjeringen.no/globalassets/departementene/nfd/dokumenter/state-ownership-reports/eierberetning-engelsk-2017_web.pdf)，查阅于 2026-12-14 | 可纳入学位项目的补充性大学课程。 |
| study | official_guidance | [UNIS，学习和考试规定，成绩单及课程纳入大学教育条款](https://www.unis.no/student-life/regulations-and-routines/regulations-for-studies-and-exams-at-unis/)，查阅于 2026-12-14 | 教学机构职责与学籍所在大学确认。 |
| masters | literature | [UNIS，AT-301《气候变化下的北极基础设施》，准入条件和学习活动](https://www.unis.no/courses/at-301-arctic-infrastructures-in-a-changing-climate/)，查阅于 2026-12-14 | 硕士在读要求及与 AT-801 合班的安排，不提供实测课时。 |
| doctoral | literature | [UNIS，AT-801《气候变化下的北极基础设施》，准入条件和学习活动](https://www.unis.no/courses/at-801-arctic-infrastructures-in-a-changing-climate/)，查阅于 2026-12-14 | 博士在读要求、合班安排及需剥离的活动。 |
| stats | dataset | [UNIS，《2021 年学生与教育统计》，PDF 第 29 页，北极技术](https://unis.no/wp-content/uploads/2022/11/student-and-education-statistics-2021-web.pdf)，查阅于 2026-12-14 | 两个课程号的历史考试记录，不能证明同时到课。 |
| campus | literature | [维也纳经济大学，《2022 年环境报告》，PDF 第 32、35–36、41–42 页](https://icap.sustainability.illinois.edu/files/projectupdate/7987/22-086_Umwelterklaerung-gesamt-EN_v2.pdf)，查阅于 2026-12-14 | 参照其他院校的教室、能源、纸张、水、污水和废物项目筛查，不移用数值。 |
| green | literature | [UNIS，绿色战略，供暖和出行](https://www.unis.no/about/strategy-and-plans/green-strategy/)，查阅于 2026-12-14 | 分别筛查供热和出行，不推定研究场址的供应系统。 |
| ilcd | handbook | [欧盟委员会联合研究中心，ILCD 手册，生命周期评价通用指南详本，2010 年 3 月，第 7.4.2.6、7.4.2.9、7.4.2.11、7.9.2–3 节](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf)，查阅于 2026-11-20 | 参考单位、换算、质量、过程细分与物理分配。课堂计时及适用条件由本 PCR 规定。 |
| nist | official_guidance | [美国国家标准与技术研究院，SP 811 附录 B.9，能量，千瓦时换兆焦](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9)，查阅于 2026-12-03 | 仅用于能量单位换算。 |
