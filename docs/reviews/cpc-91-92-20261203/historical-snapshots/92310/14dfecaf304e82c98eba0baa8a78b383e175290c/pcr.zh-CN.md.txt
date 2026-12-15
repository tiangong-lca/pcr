---
pcr_id: pcr.community-social-and-personal-services.education-services.lower-secondary-education-services-general
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 普通初中教育服务

## 1. 范围与适用性

本规则适用于校园内实施分科课程，并安排科学实验及设计与技术实践教学的常规 ISCED 2 普通教育项目。纳入在小学教育基础上培养通用能力的各科教学以及纳入课程的评量活动。实践项目可与某些工作任务相似。是否纳入取决于项目是否服务于广泛的普通课程，且不直接授予面向劳动市场的职业资格或以特定职业训练为目标。

英格兰第三关键阶段（Key Stage 3）是有明确证据的 ISCED 2 实例。经合组织将其列于小学第一、二关键阶段与高中第四关键阶段之间。英格兰教育部列明其普通教育学科安排。威尔姆斯洛中学的第三关键阶段七至九年级开设科学、人文等学科，并安排设计与技术、食品或纺织实践轮转。其课程表列有木制品及铝和亚克力制作实例。示例仅用于说明该教育项目，清单应采用校方实际授课及材料记录。即使共用教师或教室，也应排除 ISCED 1 和 ISCED 3 课程，另行区分 ISCED 2 职业项目、课外拓展及辅导、独立成人或重返教育项目、单独专项教育、家庭及远程交付。纳入适用普通教育课表内的适应性支持。在其他司法管辖区须核实相当项目的 ISCED 层级和普通教育性质。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.lower-secondary-education-services-general` |
| classification_refs | CPC 3.0 92310，较窄的面授分科普通教育及计划内实践路径 |
| covered_products | 开设经核实的面授分科课程、科学及设计与技术实践活动的常规初中普通教育 |
| excluded_products | 小学和高中项目、特定职业训练、单独提供的成人或重返教育项目、独立专项服务、课外拓展及远程或家庭教育 |
| representative_product | 声明的普通初中课程已交付分科教学单位 |
| production_route | 各学科与技术员备课、授课与实践轮转，以及可归属的校园运营和教学支持 |
| market_state | 在观测学年周期内已交付的学校课程服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付声明的普通初中广泛分科组合，含组合中规定的面授实践教学 |
| How much | 一个单位等于在已实施适用课程或课程评量中核实的 1,000 个学生分钟。单位保留观测的学科分组和教学方式组合。 |
| How well | 说明课程、学科分配及阶段预期成果，包括实际开展科学实验和设计与技术实践的方式。报告授课、评量及实践覆盖证据。不得按考分换算数量。 |
| How long or cycle | 将完整声明学年运营周期中适用的分钟区间合计，资源台账包含假期。一个单位可由多名学生和多个课次的分段时间汇总。 |
| reference_flow_link | `subject_mix_delivery_unit` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已交付普通初中分科教学单位 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 司法管辖区及经核实的教育阶段与性质; 校区及项目年级; 正式学科课表与课程; 实际课时时长及出勤覆盖; 科学实验及工艺实践方式与实际分钟份额; 计划及已实施轮转和停课记录覆盖; 报告期及纳入支持范围; 公用资源分区及共用服务; 资产存量及设备路径; 评量及进阶框架。 |

用同一分母内适用学生分钟的百分比声明实际交付的学科及教学方式组合。分别显示科学实验与工艺实践在对应学科内的份额，避免与理论教学合并。参考数量相同本身不足以说明学科组合可比。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `taught_intervals` | 学生出勤及课次 | 时间 | 学生分钟 | 将学生在场及在籍有效区间与实际实施的适用教学时段、学科和方式取交集。裁剪缩短或中断教学、迟到及早退。按学生消除班级名册、支持活动和校区间的重复区间。实践轮转对班组分流时，各学生归至实际参加的场所。协同任教的时段只计一次。 |
| `delivery_scaling` | 项目数量与报告组合 | 物品数量 | Item(s) | 汇总互不重叠的学科与教学方式单元中的核实学生分钟。除以 1,000 得到交付单位。各观测单元的份额采用其分钟数除以同一总量。保留单位与份额的小数。计划课表分钟、上午下午考勤标记、容量及注册不能单独作为已交付分钟。 |
| `practical_use_units` | 材料、通风及设备 | 交换流特定属性 | 场地实测物理单位 | 按实际供应品身份、制剂质量或体积及浓度记录化学品。保留配取或领料的实测单位，披露由组成推导的换算。材料库存及过程废物与设备运行时间和用电分开记录。 |
| `cycle_alignment` | 清单及归一化交换 | 交换流特定属性 | 每参考流数量 | 采用分母所对应项目及年度观测期可归属的物理量。覆盖完整周期，含筹备、关闭及保留待机负荷。部分时期数据不能通过完整周期覆盖校验，须明确声明其适用范围。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 学校为已确认的初中普通教育项目配置学科师资、课表、学科教室、设备和预定实验及工艺轮转。 |
| starting_condition_role | 纳入课堂教学、实践及课程评量的资源准备与使用，及相应的设施、供应链和下游处理。 |
| product_classification_scope | 在校园内提供的常规 ISCED 2 普通教育，含广泛分科、计划内科学实验及通用设计与技术实践。 |
| recursive_input_rule | 共用或由外部提供适用课次时，只合并经核实的服务清单，或仅将底层活动核算一次。核对跨校学生参与的唯一性，合并服务时只归属一次分钟。 |
| upstream_dataset_requirement | 按实际地域及期间匹配物理介质、材料、设备、供应链及处理数据。核实整套资产或供应商已含的组成，识别校区台账之外的货运及能源。 |
| disclosure | 记录课程层级和性质、观测学科组合、取消课次、专用教室方式、材料及实际去向、资产使用和证据、公用资源购入或外送边界、纳入及排除的学校支持。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `subjects_and_labs` | 课程及实践轮转 | 纳入分科计划、教师和实验技术员准备、教学资料分发或复印、实际课堂及实践、批改、实验室恢复、机器清洁及适用的槽体和过滤器维护。被取消或中断的实践即使无符合条件的分钟，也保留已耗用材料及能源。 | `dfe-key-stage-3`, `wilmslow-ks3`, `dfe-school-estates` |
| `specialist_spaces` | 环境控制及资产 | 核算普通分区实际运行，分别归属实验排风、准备室储存、工作台设备、工艺局排及补风、机器待机及清洗。纳入相关场地、排风系统和教学设备制造、配送、安装、维护、更换及退役。披露相关性证据和筛选排除项。 | `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `separate_other_users` | 共用校区及服务 | 先按实际组织、名册及教学日程区分学校层级与普通或职业项目，再归属共用资源。台账保留其他用途，如课外社团及外部房间使用者。区分支持适用教学日的课前课后活动与教学课次。 | `un-cpc3-2025`, `oecd-england-isced-2023`, `wilmslow-school-day`, `ec-pef-2021` |
| `support_boundaries` | 供餐及学校安排的行程 | 纳入学校日餐食、食品实践课及学校安排的常规或课程出行的可归属支持。分开食品实践与餐厅供餐，计入实际准备、车辆行程及供餐废物。自主学生出行、家庭食物生产及员工通常通勤在产品边界外。记录学生自带食物场内处理。 | `wilmslow-ks3`, `wilmslow-catering`, `wilmslow-visits`, `ec-pef-2021` |
| `practical_residues` | 教学交换及最终路径 | 分别追踪退库、可复用仪器、学生留存作品、分类边角料、捕集粉尘、废溶液及餐厅残余物的接收路径。带回家的边料和作品归属于教学，独立供应并核验为共产品的除外。直接排放计于实际排放点，收集物另接实际去向的处理。废水纳管须有针对该路径的许可及身份依据。 | `wilmslow-ks3`, `dfe-school-estates`, `ec-pef-2021` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `subject_delivery` | 学科教学与评量 | required | | 在分科教室及课程场景中提供普通课程。 | 1 Item(s) |
| `science_practicals` | 科学实验准备、开展及清理 | required | | 核算真实实验小组、试剂存量以及产生与留存残余物。 | 每参考流 |
| `design_workshop` | 设计、技术及食品实践轮转 | required | | 核算学生活动制作、工艺材料、工场收集及适用食品教学用量。 | 每参考流 |
| `campus_services` | 普通及专用环境保障服务 | required | | 计量公用介质、专用排风、清洁及建筑直接排放。 | 每参考流 |
| `support_services` | 餐厅及运营方安排的学生交通 | conditional | 学校提供服务或在边界内安排接送。 | 核算餐食、处理及可归属出行。 | 每参考流 |
| `facility_stock` | 建筑、专用装修机电及教学设备 | required | | 按实际受益矩阵归属建设、装修、维护、更换与处理。 | 每参考流 |

### 过程：学科教学与评量（`subject_delivery`）

#### 输入

##### 产品流

###### 纸质学生练习本（`exercise_book`）

各实际学科部门领用的净质量，扣除退回及库存调整。校外采购保留的练习本，除非研究明确追踪其项目实际用量，否则不纳入。

- 选定流：纸质学生练习本
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_subject_store`
- 来源：`wilmslow-ks3`

###### 未涂布办公复印纸（`copy_paper`）

实际用于教学讲义及课程评量的复印纸。将打印与仓库记录对账。

- 选定流：未涂布办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_subject_store`
- 来源：`wilmslow-ks3`

#### 输出

##### 产品流

###### 已交付普通初中分科教学单位（`subject_mix_delivery_unit`）

一个参考单位代表 1,000 个经核实的适用学生分钟，须报告相应学科及方式构成。

- 选定流：已交付普通初中分科教学单位
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_period_attendance`
- 来源：`oecd-england-isced-2023`, `wilmslow-ks3`

### 过程：科学实验准备、开展及清理（`science_practicals`）

#### 输入

##### 产品流

###### 外购去离子水（`lab_deionized_water`）

从外购库存发放至实验室的该规格用水，与自来水或现场净化所产水分开。

- 选定流：外购去离子水
- 流属性/单位：体积 / L
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_science_lab`
- 来源：`dfe-school-estates`

###### 氯化钠（`sodium_chloride`）

确有使用时，记录从库存归属于适用科学实验的已识别氯化钠质量。

- 选定流：氯化钠
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_science_lab`
- 来源：`wilmslow-ks3`

###### 碳酸钙（`calcium_carbonate`）

实际使用时，识别实验室供应碳酸钙的规格和净领用量。

- 选定流：碳酸钙
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_science_lab`
- 来源：`wilmslow-ks3`

###### 五水硫酸铜（`copper_sulfate`）

实际单独领用时确认五水物级别及使用质量，不使用通用试剂质量。

- 选定流：五水硫酸铜
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_science_lab`
- 来源：`wilmslow-ks3`

###### 一次性丁腈实验手套（`disposable_nitrile_glove`）

计适用实验所领用的已识别一次性手套的净质量，包含可核验的准备操作。

- 选定流：一次性丁腈实验手套
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_science_lab`
- 来源：`dfe-school-estates`

#### 输出

##### 废物流

###### 收集的硫酸铜废水溶液（`spent_copper_sulfate`）

该路径存在时，称量实际分开收集的溶液并记录浓度及回收去向。核实最终处理路径，不以水槽为默认去向。

- 选定流：收集的硫酸铜废水溶液
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residues`
- 来源：`dfe-school-estates`, `ec-pef-2021`

###### 破碎硼硅实验玻璃（`broken_lab_glass`）

根据记录的玻璃收集与接收路径，计已识别处置破损物的质量。

- 选定流：破碎硼硅实验玻璃
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residues`
- 来源：`dfe-school-estates`

### 过程：设计、技术及食品实践轮转（`design_workshop`）

#### 输入

##### 产品流

###### 铝板（`aluminium_sheet`）

扣除可复用铝板退回后，计适用学生制作净耗量，记录合金规格。

- 选定流：铝板
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_workshop`
- 来源：`wilmslow-ks3`

###### 浇铸聚甲基丙烯酸甲酯板（`pmma_sheet`）

仅用于记录证明的浇铸 PMMA 板材，记录实际板材数量及材料净质量。

- 选定流：浇铸聚甲基丙烯酸甲酯板
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_workshop`
- 来源：`wilmslow-ks3`

###### 松木板（`pine_board`）

实际供应时记录学生木工领用的已确认松木板净体积，保留材料规格及质量换算含水基准。

- 选定流：松木板
- 流属性/单位：体积 / m3
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_workshop`
- 来源：`wilmslow-ks3`

###### 绝缘铜导线（`copper_wire`）

扣除退回后记录项目消耗的规定绝缘导线质量。仅在按组件建模时将聚合物绝缘层另列。

- 选定流：绝缘铜导线
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_workshop`
- 来源：`wilmslow-ks3`

###### 小麦粉（`food_class_flour`）

食品营养课程实际使用时记录面粉领用量，区分课程实践和学校食堂。

- 选定流：小麦粉
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_workshop`
- 来源：`wilmslow-ks3`

#### 输出

##### 废物流

###### 分类收集的铝材加工边角料（`aluminium_offcut`）

将退回库存的边料分开后，称量外送回收的铝边角料。

- 选定流：分类收集的铝材加工边角料
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residues`
- 来源：`wilmslow-ks3`, `ec-pef-2021`

###### 废弃聚甲基丙烯酸甲酯边角料（`pmma_offcut`）

称量该聚合物的具体边角料并记录实际收集及去向。

- 选定流：废弃聚甲基丙烯酸甲酯边角料
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residues`
- 来源：`wilmslow-ks3`, `ec-pef-2021`

###### 捕集的松木机加工粉尘（`extracted_wood_dust`）

登记记录证明仅加工松木时单独收集的粉尘。对实际混合收集物使用核验的对应流，避免无根据拆分木材种类。

- 选定流：捕集的松木机加工粉尘
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residues`
- 来源：`dfe-school-estates`, `ec-pef-2021`

###### 分类收集的备餐食物废物（`food_class_organic_waste`）

适用食品课程产生的备餐残余若有不同于混合废物的专门路径，计其湿质量。

- 选定流：分类收集的备餐食物废物
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residues`
- 来源：`wilmslow-ks3`, `ec-pef-2021`

### 过程：普通及专用环境保障服务（`campus_services`）

#### 输入

##### 产品流

###### 电网电力（`campus_electricity`）

核算购入电力总量。可行时对分科设备、实验排风、工艺排风或厨房分表计量并与总量核对。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_facility`
- 来源：`dfe-school-estates`, `jain-burntwood-2020`

###### 管道天然气（`campus_natural_gas`）

按表计边界及声明基准状态计量燃料。识别实际使用设备，区分未投运的设备选项。

- 选定流：管道天然气
- 流属性/单位：体积 / m3
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_facility`
- 来源：`jain-burntwood-2020`

###### 市政饮用水（`mains_water`）

校区饮用水供给。管网允许时分开计量实验、卫生、工场及餐饮用途。

- 选定流：市政饮用水
- 流属性/单位：体积 / m3
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_facility`
- 来源：`dfe-school-estates`

###### R-32 制冷剂（`campus_r32`）

用设备维护或修理记录得到确认为 R-32 的补充充注量。资产供应已含的首次充注另行标识。

- 选定流：R-32 制冷剂
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_service_emissions`
- 来源：`dfe-school-estates`, `ec-pef-2021`

#### 输出

##### 废物流

###### 排入污水管网的生活污水（`sanitary_wastewater`）

核算生活污水纳管量，分类收集的教学化学废物排除在该流之外。

- 选定流：排入污水管网的生活污水
- 流属性/单位：体积 / m3
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residues`
- 来源：`dfe-school-estates`, `ec-pef-2021`

##### 基本流

###### 排入空气的化石来源二氧化碳（`direct_fossil_co2`）

由实测或依据归属燃气量及相符技术专属因子确定固定源直接二氧化碳。

- 选定流：排入空气的化石来源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_service_emissions`
- 来源：`jain-burntwood-2020`, `ec-pef-2021`

###### 排入空气的一氧化二氮（`direct_n2o`）

按相容场地证据获得已识别燃烧活动的固定源直接一氧化二氮。

- 选定流：排入空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_service_emissions`
- 来源：`ec-pef-2021`

###### 排入空气的二氟甲烷（`r32_air`）

按核验机组及服务分区计算未回收的 R-32 向空气释放量。

- 选定流：排入空气的二氟甲烷
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_service_emissions`
- 来源：`ec-pef-2021`

### 过程：餐厅及运营方安排的学生交通（`support_services`）

#### 输入

##### 产品流

###### 已制备学校热餐份（`hot_catered_lunch`）

为实际外购餐食匹配餐饮数据及其声明构成、配送和场地范围。未包含的另供饮料与包装另计。

- 选定流：已制备学校热餐份
- 流属性/单位：物品数量 / Item(s)
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_catering`
- 来源：`wilmslow-catering`

###### 签约学生客车运输服务（`contract_coach`）

确认实际学校服务地点、预订行程类别及承运支持覆盖。运输方式或动力形式不同须另计。

- 选定流：签约学生客车运输服务
- 流属性/单位：车辆行驶距离 / vehicle-km
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_travel`
- 来源：`wilmslow-visits`, `ec-pef-2021`

#### 输出

##### 废物流

###### 分类收集的食堂食物废物（`canteen_food_waste`）

分开收集时记录餐饮备餐与供餐废物，区分食品实践课程废物。

- 选定流：分类收集的食堂食物废物
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_catering`
- 来源：`wilmslow-catering`, `ec-pef-2021`

### 过程：建筑、专用装修机电及教学设备（`facility_stock`）

#### 输入

##### 产品流

###### 预制结构混凝土板（`precast_concrete`）

按构件建模且现场存在该类型板时，采用实际施工表已核验的安装数量、实测几何尺寸及匹配的混凝土数据。

- 选定流：预制结构混凝土板
- 流属性/单位：体积 / m3
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`jain-burntwood-2020`, `ec-pef-2021`

###### 管道式实验室通风柜（`ducted_fume_cupboard`）

经核验安装时分配此设备资产。通风柜组件、风管及风机资产只计一次，与实际用电及空气调节分开。

- 选定流：管道式实验室通风柜
- 流属性/单位：物品数量 / Item(s)
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`dfe-school-estates`

###### 木工粉尘抽排装置（`dust_extraction_unit`）

安装时记录含收集及过滤的设备资产。排放证据与更换介质同原资产范围分开。

- 选定流：木工粉尘抽排装置
- 流属性/单位：物品数量 / Item(s)
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`dfe-school-estates`

###### 封闭式激光切割机（`laser_cutter`）

安装时记录实际机器使用寿命、使用记录及退役。仅补充供应商清单未覆盖的资产阶段。

- 选定流：封闭式激光切割机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`wilmslow-ks3`, `dfe-school-estates`

#### 输出

##### 废物流

###### 退役木工除尘过滤件（`spent_dust_filter`）

发生更换时，追踪废过滤件的确切收运与处理路径。根据过滤件称重边界或分开收集记录，捕集粉尘只计一次。

- 选定流：退役木工除尘过滤件
- 流属性/单位：质量 / kg
- 数量规则：可归属年度交换量除以已交付分科教学单位数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residues`
- 来源：`dfe-school-estates`, `ec-pef-2021`

流卡仅列可能发生的交换，各项须有当地身份和路径依据。实践中实际使用其他材料时，各化学品、产品、包装组分、燃料、废物和直接排放均单列。用实际库存、设备及处理记录核实物理身份、浓度及去向。自营车辆采用其真实燃料或电力及直接排放，分别建交换流。在增加交换之前，拆分外购交通或其他服务，并检查其清单已纳入的交换。

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `room_and_batch` | 可直接归属的教学交换 | 将课程领料、学生制作材料、评量复印及备课归给实际班组。已准备却未实施时归给有记录的原定班组。共用备料批次按领用或退回的实测量划分。实践与理论中的消耗贡献按实物记录，不以学生小时数乘算。 | `wilmslow-ks3`, `ec-pef-2021` |
| `specialist_loads` | 校园可变冷热、照明及抽排负荷 | 先拆分实物分表及专用负荷。将剩余的水泵、风机、通风柜及热量与分区或校园供应对账。设备及抽排用电按运行模式日志和各模式实测或核验负荷分配。补风冷热需要时采用实测风量和相匹配的温差或焓差。常规占用率不能单独代表专用区域通风。 | `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `banked_baseload` | 非教学期间保留的共用服务 | 将控制、储存、抽排待机、安保及防冻分配给受服务的分区及保留容量的受益方。独立维护的分区服务多个层级或课外用途时，应先识别同一时期的受益预留，再分配其表计剩余量。出勤率低时仍纳入筹备、清理及取消活动的资源，按预订目的归属，物理计量证实另有用途时依实测。 | `wilmslow-school-day`, `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `asset_use_and_wear` | 专用设备、固定设施及建筑 | 确定每一资产批次全生命周期交换量、时间边界、预期寿命内全部受益方。耗损主导的机器采用验证的有效工作循环或分模式运行时长，有证据时归属引致维护的检查。房间装修、建筑实体及保留可用的柜体，采用对应资产的实际占用及预留服务面积时间。在每批次或覆盖阶段内采用一致驱动量，追踪再利用和其他使用者，将闲置期间保有能力归给受益方。按证据重估剩余使用及退役，并与全寿命批次总量核对。 | `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `separate_food_and_travel` | 共用餐饮及学生行程 | 厨房用量按直接批次、可比已供应份数或已核实的物理准备工作量分配。共同乘车按分段实际学生乘客公里或核验专用预订及对应空载运行划分。课程外出及服务排除活动的行程分列。不以考核成绩、学校收费或名义席位分配服务。 | `wilmslow-catering`, `wilmslow-visits`, `ec-pef-2021` |
| `material_exits` | 已出勤课程交付之外的产出 | 可复用工件及未用材料退库时计量，仅以核验的可再用退库量扣减净耗用。学生可携回的作品不据此视为独立产品。有独立供应产品时披露实测输出、实际下游用途及分配。拆分外送电并采用购电总量，共用发电设备按核验的寿命期物理输出分配。本规则不计取材料替代或避免电力信用。 | `wilmslow-ks3`, `ec-pef-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_period_attendance` | `subject_delivery` | 分学科方式教学及学生出勤 | 课表和教师及学生考勤日志 | 教育层级、课表版本、学生去标识键、年级、学科部门、房间、实际教学起止、出勤时段、实践或理论、合并教学、取消、迟到、早退及转学 | 通过课次记录及异常记录，将实际交付与有效出勤和名册取交集。按学期核查课表覆盖及来源限制。记录冲突，仅将去标识且校核的汇总量提供至校外。 | 学生分钟、Item(s) | 逐教学课次，学期对账 | 完整声明周期，包含未交付事件 | 所有贡献适用时长的学科、教室及外部教学房间 | 每参考流 | 部门核实的学科映射、教师与学生出勤核对、取消与异常记录 |
| `cp_subject_store` | `subject_delivery` | 纸张及教学备料 | 库存领用与打印记录 | 产品及品号、年级或部门、交付质量或件数、实际领用、退库、数量换算、日期及供应商 | 将学科采购及库存流转与纸张、复印及发放记录核对。按件换算时测量或核实净单重。 | 各产品 kg，复印量用于分配 | 逐领用或复印事件及学期末 | 连续周期 | 教室、印务室及可归属供应方场地 | 每参考流 | 库存平衡、打印报告、包装净含量计量及已安装设备映射 |
| `cp_science_lab` | `science_practicals` | 科学实验库存及备料批次 | 实验员领料及库存台账 | 试剂规格、化学身份、浓度、领用及余料退回、准备室、批次或工单、班组、批准课次、实际仪器使用及取消备料 | 核实学校化学品清单与记录，测量实物领用和退料，分开标明供应方稳定处理、包装及稀释范围。由接收记录核实冲洗及废物流去向。 | 各试剂 kg 或 L，用水 L，仪器小时用于分配 | 每批次或记录课次，学期盘点 | 同学年，包括备课及取消课次 | 准备室、科学实验室、接收点及储存区 | 每参考流 | 商品标签、领用退回及废弃平衡、实验员记录 |
| `cp_workshop` | `design_workshop` | 库存、项目材料及机器使用 | 工艺工单及预备记录 | 项目、计划、年级、班组、实际供应材料、尺寸和计量质量、退回、保留工件、机器运行时长、收集系统及适用配方 | 将单次库存领用与实际班组及机器或食品备料日志相配。追踪净成品、保留项目、可用边料和废物去向。按实测路径登记混合收集。 | 每种材料 kg、m3 或 m2，运行小时或循环 | 每次切削、领料或教学批次 | 完整周期，含推迟或取消操作 | 专用工场及共用制作或食品区域 | 每参考流 | 厚度测量或规格、项目登记、使用日志及残余物标签 |
| `cp_facility` | `campus_services` | 公用介质及控制 | 表计、楼宇管理及环境日志 | 表计编号及介质、读数、购入外送、区域、使用日程、运行模式及时长、铭牌、实际功率、风量、送风室外温度、控制及预留时段 | 对账账单及实测曲线，识别总分表，核对在用日志及调试证据。将闲置及通风影响含补充空气负荷与年度基础负荷区分。 | kWh、m3、小时、空气量 m3、温差 | 账期及相关事件或运行短时段 | 完整学年周期含假期 | 校园、科学区域、工艺工作区、餐厅及所有共用实体 | 每参考流 | 公用介质凭证、表计边界、实测控制设定及运行情况核查 |
| `cp_service_emissions` | `campus_services` | 直接释放 | 设备充注、燃料和排放记录 | 资产、物质及充注量、增补回收及期末充注、排放物种、燃料、单位、表计基础、报告期、因子或实测 | 核对设备燃料和维护凭证，按化合物经核验的平衡及技术燃料相符因子或专用测量确定排放。 | 各物质或排放 kg，燃料按表计单位 | 设备事件、账期及年末 | 整年 | 校园固定源，共用时映射分区 | 每参考流 | 维护及回收凭证、因子出处、设备与分区联系 |
| `cp_residues` | `campus_services` | 分类收集及纳管 | 残余物转运及排放登记 | 产生部门、物质或流、质量、报告浓度、运输及最终接收设施、退回或回收及废水路径 | 区分课前准备、工场、餐食和卫生记录。核对库存或水平衡及实际收受者。有充分证据时才采样，并区分不同单位口径。 | 各命名废物 kg，按废水路径 m3 | 逐库存转出或计量期间 | 整年，含库存清理 | 产生工作区及核验接收点 | 每参考流 | 转移凭证、带标签的收集单元、相关水平衡和路径许可 |
| `cp_catering` | `support_services` | 学校普通餐食活动 | 供餐订单、分餐及废物日志 | 供应点、供应商、餐类、各项目供应份数、供应路径边界、实测废物、包装、未用份数及分区用量 | 将交付及供餐与核实日期和学校使用者匹配。食品数据未含配送时，另列实际配送。食品实践课保留于教学台账。 | 按餐类计数，各食物或废物 kg | 每日及供应方定期对账 | 整年 | 食堂与纳入食品供应方场地 | 每参考流 | 菜单、发票、供餐记录及供应与丢弃对账 |
| `cp_travel` | `support_services` | 学校安排的行程 | 校方预订、承运及分段日志 | 车辆、动力方式、目的、预订及实际路段、各项目学生乘车量、车辆行程、相关排放或燃料、空驶及供应边界 | 用乘车记录及承运凭证核实行程与占用。服务其他项目时按分段负荷划分，保留实际完整行程覆盖。 | 车辆公里、乘客公里、能量、燃料及各物种质量 | 预订、实际行程及发票 | 完整周期 | 仅课程及常规管理的学校行程 | 每参考流 | 行程及承运凭证、驱动量依据及相关空载里程与技术的核对 |
| `cp_assets` | `facility_stock` | 资产来源、使用及退役 | 实物资产及维护台账 | 批次及构件清单、服务区域与项目、安装调试、额定及实测运行、寿命证据、未来容量小时、维护与更换、退役及再利用去向 | 核查建筑及机器台账，含共用及非课时受益者。按运行、调试及维护确认实际机器循环和房间服务预留。保留未来使用假设，直到有可追溯证据替换。 | 各资产物理单位、受服务面积小时、运行循环或模式小时 | 启用、维护、转移及年度复查 | 完整寿命期，列明观测及预测子期间 | 房间、校区及已核实跨校资产 | 每参考流 | 技术明细、工程量、生命周期阶段列单、容量利用台账及处置结果 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `eligible_delivery_units` | 分学科及教学方式的真实交付 | M_s 为一个声明学科及教学方式的适用学生分钟之和。协同任教或同时记录归入一个核实课次状态，或以证据支持的不重叠拆分记录。尚无法拆分的综合活动保留为一个已报告综合类别，禁止重复计量。T = M_s 的和，D = T / 1000，学科方式份额 = M_s / T。要求有限且正的 T 和 D。保持各单元时长和贡献，取消课时不计入 D。 | 课程名册和阶段、实际课堂时段、出勤及实践方式 | 总交付单位及核实单位组成 | `oecd-england-isced-2023`, `wilmslow-school-day`, `dfe-attendance-2026`, `ec-pef-2021` |
| `material_and_waste_balance` | 批次投入与输出 | 按物料领用及退回推得净领用量，与期末库存核对。核对剩余工件、并入作品或实际消耗量、实有残余及合理变化或损失。化学溶液采用一致体积、浓度或质量口径核对，组成输出只在与选定废物流模型一致时单列。废物湿质量和组分质量不作为两项独立丢弃量汇总。 | 库存、实际准备、回料、完成或保留工件、废物凭证及记录路径 | 归一化前按各交换流取得核实的项目量 | `wilmslow-ks3`, `dfe-school-estates`, `ec-pef-2021` |
| `meter_and_extract_partition` | 共用公用介质归属量 | 从总量扣除已分开记录的房间与过程量。各不重叠剩余池用核验总量 Q 乘以具体资源适用驱动量 U 除以所有受益方该同一驱动量的总数。将排除项目及待机等各项与原量对账，购电总量与外送量在研究中分列。 | 总分表序列、各模式的因果风量或需求、时间表、受益预订及实测总量 | 各介质和分区的年度归属量 | `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `whole_life_share` | 一个资产批次或不重叠阶段 | 按 q = V × U_report / U_life 分配各批次或互斥阶段的清单向量 V。U_report 为报告期分给适用项目的活动驱动量。U_life 为全寿命各期间及全部受益方同一驱动量经核实或有据的总和。对各寿命时段、预留、其他层级、外部受益及后续再利用进行核对，使份额和为一，分配向量合计等于 V；保留有记录的未来数量。U_life 为零、负值、非有限、物理不一致或未知时不能分配。核实更换日期、各阶段交叠及处理过程只计一次。 | 初始资产交换、有记录的服务期间、批准的因果驱动量、受益时段、计划与实际维修再用及退役 | 每项生命周期交换的项目期间份额 | `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `charge_and_release_balance` | 直接释放及分类排放 | 制冷剂损失为初始充注与补加之和减去期末、核验回收及非排放转移。查明负值或未经核验的平衡。将固定源燃烧连接到分物种实测或燃料因子排放，防止重复计入供应方排放。采用有据的水量平衡或实测纳管量，排除单独处理的化学废物。 | 固定设备充注、回收、归属燃料及物种数据、纳管或用水证据 | 各物种直接排放及按实际路径核算的废物交换 | `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `normalise_subject_basket` | 全部已核实物理交换 | 将每一交换在观测周期有据的或实测归属量除以同一学科组合 D。合并相容学科组合的研究对象时，先分别合计归属物理量和交付单位再相除，并报告合并后学科权重。各科强度不能直接取平均。 | 适用年度交换量、实际参考交付及学科方式份额 | 规定参考流的物理交换量 | `ec-pef-2021` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `subject_event_coverage` | 交付及学科组合 | 按学科及教室、适用方式、出勤证据和取消实践报告观察覆盖。区分计划课表、实授、实际出勤及评量成果。 | 课表版本、课堂日志、去标识出勤核查和分阶段项目说明 |
| `technical_usage_coverage` | 设备、抽排及待机 | 确认记录的技术确实投入运行。报告哪些供热与通风负荷实测，哪些由模型推得。核查合理功率、风量合计与实物配置。 | 账单、分表范围、日志导出、抽样测量及故障或干预记录 |
| `material_route_coverage` | 领料与残余物 | 保留采购材料的实测或保证组成及下游处理。要求实验残余物和工艺捕集物的接收路径证据链。核验实物零值，其他空缺记录为未测。 | 成分标签、机器项目记录、退料及废物接收凭证 |
| `phase_accounting` | 耐用设备、建筑及其他寿命资产 | 核查制造、安装、维修、更换及最终处置的完整使用寿命和阶段边界。解释实质性排除项，以及时机、占用变化和运行模式敏感性。 | 完整资产清单、寿命和可用性证据、处置及地域数据覆盖 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `verify_route_stage` | 教育路径 | 要求已核实的国家 ISCED 2 对应关系或有据等效课程分类及广泛分科目标。核实计划科学实验及工艺活动。拒绝仅按年龄或校园名称判断，拒绝未能拆分上下学段或普通职业用途的模型。 | `un-cpc3-2025`, `oecd-england-isced-2023`, `dfe-key-stage-3`, `wilmslow-ks3` |
| `verify_reference_delivery` | 学生分钟及学科组合 | 按一致、唯一且适用的学生区间确定有限且为正的交付总量。拒绝未经佐证的半日出勤外推、容量、注册、重复、未处理时段重叠及非教学时间。项目期间内科学实验及设计与技术实践两者的实际交付都须为正且有证据。任一未开展或未测量时，不可当作该路径的完整模型。核查份额和为一，并识别与计划结构的差别。 | `dfe-attendance-2026`, `wilmslow-attendance`, `wilmslow-school-day`, `wilmslow-ks3` |
| `verify_shared_drivers` | 专用、一般及闲置分配 | 拒绝遗漏受益方、未解决的负差额、单位混杂、非正或非有限的驱动量合计、公用燃料电表与供应边界交叠，或只按学校注册分配。确认实际模式控制，保留为缩短或取消交付已耗用的资源。 | `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `verify_full_asset` | 共用或再用资产批次 | 要求有据的使用寿命及覆盖各阶段全部受益者的使用或容量总量。拒绝无据外推寿命及阶段、重复更换、共用资产产出未归属及最终处置未对账。 | `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `verify_identified_exchange` | 物理产品、残余物及释放路径 | 每一交换要求单一已识别流及属性。核实物理身份、处置、介质和供应边界相符。拒绝同时把留存材料当成废物、把收集移交实验废液另计排放、重复核算已含于校园供应的共用通风或已含于外购服务的交通能源。 | `dfe-school-estates`, `wilmslow-visits`, `ec-pef-2021` |
| `verify_comparability` | 下游使用 | 比较时要求相容学科及教学方式构成、年级、实地实践证据、设施控制与气候、完整学年运营周期和支撑服务范围。披露差异与敏感性。交付单位数及环境结果不能推断学习成果或资质取得。 | `dfe-key-stage-3`, `wilmslow-ks3`, `jain-burntwood-2020`, `ec-pef-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 指定初中普通教育学科构成与教学方式的前景衍生清单 |
| allowed_use | 对同等校园普通教育课程组合建模，已披露实际课堂参与、实践份额、建筑及服务边界 |
| excluded_use | 职业资格交付、小学、高中、远程、社区及课外教育服务、通用学生名额或评价教育质量 |
| required_metadata | ISCED 对应及方向、校区、记录班组、年级轮转、实际学科及方式向量、出勤与取消记录、报告期、纳入支持、设施控制、分配矩阵及资产范围 |
| required_quality_disclosure | 覆盖时段及学科、模型数据及计量空缺、清单路径、上下学段分开情况、司法管辖区、气候、运营及全寿命敏感性和外推限制 |
| update_trigger | 课程阶段、计划实践、学生出勤记录、分科时长、抽排或冷热系统、校区计划、外包、存量及供应边界变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc3-2025` | official_guidance | [联合国统计司 CPC 3.0 解释性说明，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)，第 500–501 页 | 普通与职业初中子类边界及相邻层级 |
| `oecd-england-isced-2023` | official_guidance | [OECD Education GPS 英国英格兰教育制度图](https://gpseducation.oecd.org/Content/MapOfEducationSystem/ENG/ENG_2011_EN.pdf)，2023 年英格兰图第 1 页 | 第三关键阶段属 ISCED 2，区别于小学与高中 |
| `dfe-key-stage-3` | official_guidance | [英国教育部国家课程第三及第四关键阶段](https://www.gov.uk/national-curriculum/key-stage-3-and-4)，第三关键阶段 | 广泛分科要求及与第四关键阶段的区别 |
| `wilmslow-ks3` | official_guidance | [威尔姆斯洛中学第三关键阶段课程总览](https://www.wilmslowhigh.com/formal-curriculum/key-stage-3-curriculum-overview/)，科学及设计与技术课程表 | 实际学校的分科顺序、实践轮转及材料示例 |
| `wilmslow-school-day` | official_guidance | [威尔姆斯洛中学学校一日安排](https://www.wilmslowhigh.com/our-school-day/)，课次及独立午餐时段 | 真实日程安排，课表时长仍须实际交付和出勤证据 |
| `wilmslow-attendance` | official_guidance | [威尔姆斯洛中学出勤](https://www.wilmslowhigh.com/attendance/)，到离校程序 | 缺勤及部分在场的留痕实例，不提供个体时长 |
| `dfe-attendance-2026` | official_guidance | [英国教育部改善学校出勤协作指南](https://assets.publishing.service.gov.uk/media/6a4f9ec6a6586e258d371bd0/Working_together_to_improve_school_attendance_2026.pdf)，2026 年 7 月，第 81 页 | 上午及下午法定考勤记录不同于逐课次出勤 |
| `dfe-school-estates` | official_guidance | [英国教育部学校场地良好管理指南：卫生及安全](https://www.gov.uk/guidance/good-estate-management-for-schools/health-and-safety)，专用教室局部抽排 | 通风柜、工场抽排及分区服务边界 |
| `jain-burntwood-2020` | literature | [Jain 等，英国学校建筑能耗与室内环境质量绩效评估](https://doi.org/10.1177/0143624419897397)，录用稿 PDF 第 5–6、12 页 | 科学教室实测、建筑系统及实际运行与设计能耗的案例 |
| `wilmslow-catering` | official_guidance | [威尔姆斯洛中学供餐及菜单](https://www.wilmslowhigh.com/catering-menus/)，校园供餐点 | 实际餐厅支持及午餐安排，不推导标准份数或数量 |
| `wilmslow-visits` | official_guidance | [威尔姆斯洛中学教学外出家长须知](https://www.wilmslowhigh.com/wp-content/uploads/2025/06/Educational-Visits-Key-Information-for-parents.pdf)，第 2 页，客车和小巴部分 | 与学校有关的客车或小巴行程，不提供代表性车辆数量 |
| `ec-pef-2021` | official_guidance | [欧盟委员会建议（EU）2021/2279，附录 I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230)，第 3.2.1、4.4.4 及 4.5 节 | 功能单位、资本品相关性与物理分配原则，分科单位及全寿命台账为本规则选择 |
