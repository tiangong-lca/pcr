---
pcr_id: pcr.community-social-and-personal-services.education-services.primary-education-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 小学教育服务

## 1. 范围与适用性

本规则对学校为学生提供的常规、面授小学年级课程建模。该课程系统教授阅读、写作和数学基础，并开展其他学科的初级教学。判定适用年级须核实课程、课表及其在当地教育制度中属于 ISCED 1 的位置。年级名称、年龄或学校场址均不足以单独判定。纳入该年级课程中的学科教学、计划内评量、图书馆活动、有指导的实践及体育活动。按相同年级课程提供的适应性支持计入该课程的交换流。

按校区、年级及学年编制清单。旧金山伦纳德·R·弗林小学是实际案例，其提供年级数学、正式读写课程、数字素养、体育和拓展教学。该校另行开展的延时项目说明，即使共用人员、场地及开展场内活动，也不能据此认定相关时段属于年级教学。朗费罗小学记录了阅读、写作及数学的独立评量。本规则排除学前、中学、再入学或成人扫盲项目、单独提供的专项项目、辅导或课后托管、家庭教育及远程项目。示例中的课程、日历和学业表现特征只适用于当地，不作为清单默认值或教育成效等效的声明。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.primary-education-services` |
| classification_refs | CPC 3.0 92200，较窄的正规学校教学日路径 |
| covered_products | 学校面向学生提供的常规、场内面授 ISCED 1 年级教育 |
| excluded_products | 其他教育层级、可分离的课前课后服务、个别辅导、家庭或远程教育、独立专项课程、成人及重返学校教育项目 |
| representative_product | 以实际出勤折算的已交付小学学生年级学年 |
| production_route | 年级课程安排及教学、课程评量以及交付课程所需的校区、学区与供应方运行 |
| market_state | 在学年服务周期中已提供的年级教学，包括公共供给教育 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在一套课程体系内提供某一明确小学年级的常规面授及课程评量 |
| How much | 相当于一名学生在完整计划年级学年中实际接受并核实的面授教学量 |
| How well | 记录实际教授的阅读、写作和数学及该年级的教学计划和评量框架。披露所评量的进阶内容和项目特征。归一化度量服务交付，考核通过率和成绩不作为换算系数。 |
| How long or cycle | 以当地批准的该年级当年完整教学日历为参考时长。按校区年度周期从起始日采集至下一周期开始的前一日，包含归属该服务的季节性关闭及假期。 |
| reference_flow_link | `delivered_grade_year` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已交付小学学生年级学年当量 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 校区及当地小学年级; 所采纳的阅读、写作和数学课程及其他学科范围; 正式教学日历及年级分钟数; 已核实的实际出勤及覆盖; 计划与实际实施的评量方式; 年级注册及班级组织; 气候、年度及场地分区; 纳入的校区、学区、餐食、交通和其他支持; 共用年级与排除项目; 资产使用寿命假设。 |

在前景记录中分别声明完整年级学年时长、实际适用教学分钟数以及按出勤折算的交付单位。跨年级数据集呈现有据且口径一致的适用年级组合，并列明各组分数量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_calendar` | 年级学年参考时长 | 时间 | min | 汇总完整学年内批准计划的年级教学时段并集。同一时段覆盖多门学科或由教师协同任教时，每名学生的分钟数只计一次。区分正常日与缩短日，正式补课仅在补足参考日历中被替代的计划时长时计入。纳入安排的教学与正式课程评量。排除非教学课间休息、单独用餐、过渡和照护时间、其他年级、教职工工作日及规范学年日历中预设的停课日。意外取消的教学减少实际学生时间，不得事后缩短参考时长。 |
| `delivered_pupil_minutes` | 适用学生教学 | 时间 | 学生分钟 | 统计核实已实际开展的教学或评量时段内，学生实际在场的适用时间。调整缺勤、到离校偏差、转学与取消课次。全日出勤标记仅在结合实际交付、部分出勤例外及实际课表核对后才可表示全天教学时间。消除同时记录在花名册、教室活动及支持项目间的重叠时段。 |
| `annual_ratio` | 清单及参考交换 | 交换流特定属性 | 每参考流数量 | 首先将各物理量归属于年级，包括当年场地、供应方及资产运行的适用份额。除以同一学校周期内核验的已交付年级学年当量。各分子流保留实际实物单位及明确的换算依据。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 明确的校区及学区支持机构为特定常规小学年级按获批准的课程配备人员、编排课表、领用教学资源并提供可用设施。 |
| starting_condition_role | 采集筹备、交付和支持该年级年度课堂课程所需的物理活动，以及供应材料、设备、服务的上游过程和废物的下游处理。 |
| product_classification_scope | 常规校园内 ISCED 1 学科教学及评量课程和具因果归属的教学日配套。 |
| recursive_input_rule | 供应方提供可识别的适用课程片段时，采用经核验的供应方服务数据或只分解记录底层物理交换一次。最终年级产出仅由汇总交付的运营方统计相应出勤。 |
| upstream_dataset_requirement | 按实际供应路径、单位及权责边界匹配材料、电力、燃料、供水、餐食、信息通信及废物处理数据。另加独立数据前，核实供应方对货运、设施、运营、耗材及处理的覆盖。 |
| disclosure | 声明年级、课表、教学计划、场内及托管服务、出勤记录使用权和限制、计划与实际交付、场地核算期、共有资产与社区用途，以及餐食、交通和家庭排除边界。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `teaching_cycle` | 直接教学及管理 | 追踪课程筹备及复印、教室、教学资料、练习册及评量、年级图书馆、信息通信及体育使用，以及教师和学区支持的应归活动。运营方安排且属所述课程的教学外出活动须纳入。计入备课、管理资源及缩短日放学后的教师工作资源，此类时长不得计入学生交付时间。 | `flynn-curriculum`, `flynn-schedule`, `sfusd-assessment` |
| `site_service` | 建筑与场地设施 | 纳入教室供热、通风、照明、信息设备充电、卫生、饮水及可归属的共用门厅、体育馆、图书馆与室外场地。采集学年内基本运行、清洁维护时段和空置期间的数据。纳入相关建筑和耐用设备的全生命周期及其维修、更换与退出路径，并声明覆盖范围。 | `mitchell-lca-2024`, `schwartz-primary-energy-2021`, `epa-school-health`, `ec-pef-2021` |
| `meal_service` | 学校供餐与卫生 | 纳入为适用年级供应校餐的备餐、运输、冷藏、厨房公用介质和餐具清洗份额及废物。报告学生自带餐食的场内残余物处理。家庭采购和制作该餐食超出产品边界。供餐与教学活动分别分配，单独用餐时段不计入参考时长。 | `sfusd-meals`, `flynn-schedule`, `ec-pef-2021` |
| `trip_service` | 运营方安排的交通 | 纳入学校安排的校车及课程外出交通、有关载客及空载运行、实际车辆技术及支持。分出课后或其他项目专用的交通。排除家庭自主出行及员工通勤。 | `sfusd-transport`, `flynn-aftercare`, `ec-pef-2021` |
| `separate_campus_use` | 多用途校区 | 即使共用校区，学前班、中学年级、课后托管及第三方社区使用均应分开。先将有因果联系的共用基础运行和清洁支持归属全部受益用途，再对小学年级归一化。按课程交付内容及已核验实际课表区分同址项目。 | `un-cpc3-2025`, `flynn-schedule`, `flynn-aftercare`, `ec-pef-2021` |
| `treatment_boundary` | 消耗品及设施排放 | 追踪学校及供应方货运、纳管废水、可回收物、有机废物、剩余垃圾及退役电子设备的实际接收路径。有条件时采用运行许可、凭证及下游清单覆盖。将场内直接排放与下游处理负荷分别识别。 | `mitchell-lca-2024`, `epa-school-health`, `sfusd-meals`, `ec-pef-2021` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `grade_delivery` | 年级教学与评量 | required | | 提供计划内学科教学并确定已交付年级学年当量。 | 1 Item(s) |
| `campus_service` | 校区供热、用电与供水 | required | | 运行教室及共用空间，追踪计量公用介质和场内排放路径。 | 每参考流 |
| `school_meals` | 学校餐食服务与餐后清洁 | conditional | 学校为教学日提供餐食、储存或分餐。 | 核算接收和制备的餐食、相关包装及废物。 | 每参考流 |
| `custodial` | 场地保洁及分类废物路径 | required | | 记录清洁用品，对材料、供用水和废物路径进行对账。 | 每参考流 |
| `asset_service` | 学校建筑、教学设备与家具 | required | | 归属相关建筑和设备的制造、翻修及退出使用。 | 每参考流 |
| `school_travel` | 学校安排的学生出行 | conditional | 运营方安排学生路线或课程外出。 | 核算完整采购的路线服务，或自营车辆运行及直接排放。 | 每参考流 |

### 过程：年级教学与评量（`grade_delivery`）

#### 输入

##### 产品流

###### 纸质读写练习册（`literacy_workbook`）

为所述课程领用的该年级耗用型练习册，区分未使用、退回及可重复使用的库存。

- 选定流：纸质读写练习册
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_teaching_stock`
- 来源：`flynn-curriculum`

###### 未涂布办公复印纸（`assessment_paper`）

按年级归属练习及正式评量用纸，并修正复印纸库存净变化和未使用纸张。

- 选定流：未涂布办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_teaching_stock`
- 来源：`sfusd-assessment`

###### 黑色激光打印机墨粉（`laser_toner`）

使用黑色激光打印时，按设备供货记录和耗材净含量计实际消耗。

- 选定流：黑色激光打印机墨粉
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_teaching_stock`
- 来源：`sfusd-assessment`

###### 木杆石墨铅笔（`graphite_pencil`）

按指定年级的领用、退库及库存记录测得该单项固体书写用品净耗量。

- 选定流：木杆石墨铅笔
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_teaching_stock`
- 来源：`flynn-curriculum`

#### 输出

##### 产品流

###### 已交付小学学生年级学年当量（`delivered_grade_year`）

一个归一化交付单位表示统计组内分布汇总的、等于完整计划年级时长的适用已核实学生教学量。

- 选定流：已交付小学学生年级学年当量
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_grade_calendar`
- 来源：`un-cpc3-2025`, `flynn-schedule`, `sfusd-assessment`

### 过程：校区供热、用电与供水（`campus_service`）

#### 输入

##### 产品流

###### 电网电力（`campus_grid_power`）

用于可归属教学、一般运行及建筑系统的外购电力，有分表时分开充电、场地使用方及共用区域。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_campus_meters`
- 来源：`schwartz-primary-energy-2021`, `mitchell-lca-2024`

###### 管道天然气（`heating_gas`）

按声明标准状态计量学校锅炉或其他适用固定设备耗用的燃气，单列厨房供气。

- 选定流：管道天然气
- 流属性/单位：体积 / m3
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_campus_meters`
- 来源：`schwartz-primary-energy-2021`

###### 区域供热交付热量（`network_hotwater`）

使用区域供热时记录交付计量热量，并匹配相应供热网络。

- 选定流：区域供热交付热量
- 流属性/单位：能量 / kWh
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_campus_meters`
- 来源：`schwartz-primary-energy-2021`

###### 市政饮用水（`municipal_water`）

计入归属教学和共用服务的表计进水，每只表仅核算一次。按实测区分灌溉、备餐及其他用水。

- 选定流：市政饮用水
- 流属性/单位：体积 / m3
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_campus_meters`
- 来源：`epa-school-health`

###### R-134a 制冷剂（`hfc134a_supply`）

设备台账及工单证实使用 R-134a 时计维护补加量。单列首次充注及回收。

- 选定流：R-134a 制冷剂
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_hvac`
- 来源：`mitchell-lca-2024`, `epa-school-health`

#### 输出

##### 产品流

###### 外送电网的电力（`export_power`）

单列计量的可再生电力外送量。外购总量和自用电量分别保留。

- 选定流：外送电网的电力
- 流属性/单位：能量 / kWh
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_campus_meters`
- 来源：`mitchell-lca-2024`, `ec-pef-2021`

##### 基本流

###### 排入空气的化石来源二氧化碳（`stationary_co2`）

按已核对的燃料量或经核验的测量核算固定设备燃烧直接二氧化碳。

- 选定流：排入空气的化石来源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_stationary_release`
- 来源：`ec-pef-2021`

###### 排入空气的化石来源甲烷（`stationary_ch4`）

按实际固定设备与燃料计算或测量甲烷基本交换流。

- 选定流：排入空气的化石来源甲烷
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_stationary_release`
- 来源：`ec-pef-2021`

###### 排入空气的一氧化二氮（`stationary_n2o`）

采用已安装设备及实际运行相符的燃料或排放证据核算一氧化二氮。

- 选定流：排入空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_stationary_release`
- 来源：`ec-pef-2021`

###### 排入空气的 1,1,1,2-四氟乙烷（`hfc134a_air`）

已识别的 R-134a 在已安装系统中未回收的直接逸散，独立于背景生产核算。

- 选定流：排入空气的 1,1,1,2-四氟乙烷
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_hvac`
- 来源：`epa-school-health`, `ec-pef-2021`

### 过程：学校餐食服务与餐后清洁（`school_meals`）

#### 输入

##### 产品流

###### 已制备的学校午餐份（`school_meal_plate`）

外购餐食路径中，按午餐规格、发货、交付及剩余量追踪明确定义的已制备午餐。

- 选定流：已制备的学校午餐份
- 流属性/单位：物品数量 / Item(s)
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_food_service`
- 来源：`sfusd-meals`

###### 小麦干意面（`dried_wheat_pasta`）

场内烹制时记录该单一食材由批次发出的未烹调质量。购入午餐数据已涵盖的投入排除。

- 选定流：小麦干意面
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_food_service`
- 来源：`sfusd-meals`

###### 巴氏杀菌牛乳（`school_milk`）

另行发放此类牛乳时，记录适用学校供餐中发放牛乳的净量及开封未用部分。

- 选定流：巴氏杀菌牛乳
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_food_service`
- 来源：`sfusd-meals`

###### 自动洗碗机洗涤粉（`dishwasher_powder`）

场内分餐及厨房清洁实际使用的一种指定洗碗机粉剂，与包装分列。

- 选定流：自动洗碗机洗涤粉
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_food_service`
- 来源：`epa-school-health`

###### 模塑纸浆餐盘（`molded_pulp_tray`）

采用所述材质的一次性餐盘时计其质量。核实外购餐食是否已包含该餐盘。

- 选定流：模塑纸浆餐盘
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_food_service`
- 来源：`sfusd-meals`

#### 输出

##### 废物流

###### 源头分类的食物废物（`kitchen_organic_waste`）

备餐、分餐及餐后残余经单独收集并确认处理路径时，计收集状态的湿质量。

- 选定流：源头分类的食物废物
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_food_service`
- 来源：`sfusd-meals`

### 过程：场地保洁及分类废物路径（`custodial`）

#### 输入

##### 产品流

###### 中性液体地面清洁剂（`floor_cleaner`）

实际投用的计划地面养护及事件清洁用制剂，不含稀释水。

- 选定流：中性液体地面清洁剂
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_custodial`
- 来源：`epa-school-health`

###### 液体洗手皂（`hand_soap`）

由库存变动修正的适用小学项目卫生设施补充皂液的质量。

- 选定流：液体洗手皂
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_custodial`
- 来源：`epa-school-health`

#### 输出

##### 废物流

###### 排入污水管网的生活污水（`campus_sewage`）

到达公共管网的卫生及共用区废水，扣除有记录的不入管网用水。

- 选定流：排入污水管网的生活污水
- 流属性/单位：体积 / m3
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`epa-school-health`

###### 分类学校废纸（`office_wastepaper`）

由教室、图书馆及校务办公分别分类收集并有回收接收凭证的废纸。

- 选定流：分类学校废纸
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`sfusd-meals`

###### 剩余生活垃圾（`school_residual_waste`）

分类收集后的实际转移剩余废物流，按交付所报告目的地的状态称重。

- 选定流：剩余生活垃圾
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`sfusd-meals`

### 过程：学校建筑、教学设备与家具（`asset_service`）

#### 输入

##### 产品流

###### 预拌结构混凝土（`concrete_slab`）

确认含结构混凝土时记录按构件建模的建筑数量，采用实际强度等级的安装体积及经核实的更换记录。

- 选定流：预拌结构混凝土
- 流属性/单位：体积 / m3
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`mitchell-lca-2024`

###### 热轧结构钢型材（`rolled_structural_steel`）

未在整栋建筑数据中计入时，记录建造或翻修中安装的已识别钢型材质量。

- 选定流：热轧结构钢型材
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`mitchell-lca-2024`

###### 双层中空玻璃组件（`school_glazing`）

对玻璃独立建模的建筑，按已安装规格记录有据的组装面积。

- 选定流：双层中空玻璃组件
- 流属性/单位：面积 / m2
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`mitchell-lca-2024`

###### 便携式笔记本电脑（`student_laptop`）

按设备资产及计划使用记录，归属学校用于教学或评量的笔记本电脑生命周期份额。

- 选定流：便携式笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`flynn-curriculum`

###### 胶合板台面课桌（`school_desk`）

采用该设计课桌时，以家具台账记录件数及实际构造。追踪不同年级的使用移交。

- 选定流：胶合板台面课桌
- 流属性/单位：物品数量 / Item(s)
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`mitchell-lca-2024`, `ec-pef-2021`

#### 输出

##### 废物流

###### 报废笔记本电脑（`retired_laptop`）

移交至经核实电子废弃物路径的报废笔记本电脑。重新部署的设备记为转移的服务能力。

- 选定流：报废笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`flynn-curriculum`, `ec-pef-2021`

### 过程：学校安排的学生出行（`school_travel`）

#### 输入

##### 产品流

###### 外包学生校车服务（`contract_school_bus`）

已核验的外购交通服务量，声明实际方式和动力形式，以及空载段、充电或燃料、维护及上游负荷的范围。

- 选定流：外包学生校车服务
- 流属性/单位：车辆行驶距离 / vehicle-km
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_school_routes`
- 来源：`sfusd-transport`

###### 校车充电点的电网电力（`bus_charging_power`）

自营电动校车实际采用电网供能时计充电输入电量。充电损失只计一次，已在此归属的用电应自校园合计中扣除。

- 选定流：校车充电点的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_school_routes`
- 来源：`sfusd-transport`, `ec-pef-2021`

###### 车用柴油（`bus_diesel`）

路线中校方自营燃油校车实际消耗并核验的柴油。外购校车服务已包括的燃料排除。

- 选定流：车用柴油
- 流属性/单位：体积 / L
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_school_routes`
- 来源：`sfusd-transport`, `ec-pef-2021`

#### 输出

##### 基本流

###### 排入空气的化石来源二氧化碳（`bus_tailpipe_co2`）

用相符的车辆燃料耗用及直接证据或有据因子，记录学校自营柴油校车的化石来源二氧化碳。

- 选定流：排入空气的化石来源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_school_routes`
- 来源：`ec-pef-2021`

###### 排入空气的一氧化二氮（`bus_tailpipe_n2o`）

实测或采用与车型及燃料匹配的核验排放因子计算时，记录自营柴油校车的一氧化二氮直接排放。

- 选定流：排入空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：年级年度归属数量除以已交付学生年级学年当量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_school_routes`
- 来源：`ec-pef-2021`

各示例材料、公用介质、排放及废物流仅在场地有相符的物理路径证据时适用。按核验身份建立场地清单，其他配料、包装组分、燃料、制冷剂、燃烧排放物种及去向须逐一分列。例如车辆动力或锅炉燃料发生替代时，使用该路径自己的交换与排放数据，不把数量填入示例燃料。课堂设备外借到家时，计入可归属的设备全生命周期份额，注明已建模的学校有记录充电用电，并披露边界外的家庭独立用电。示例产品均无默认数量。

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `direct_grade_assign` | 教室、教学资料及学区支持 | 采用独立表计、教室权责、分年级领料及核实的年级使用情况，在分配前拆分服务。共同承担的课程开发或评量材料打印，可按复印页数、设备分钟或具有等同物理工作量的已记录年级支持时间追踪。不得以考核结果、收费或升级率分配共同投入。 | `flynn-curriculum`, `sfusd-assessment`, `ec-pef-2021` |
| `conditioned_space` | 随时间变化的校区用途 | 对可变负荷采用年级及其他用途时间表，并结合分区分表或已对总表校准的模型。供热及制冷剩余负荷考虑受服务分区面积、运行时间与温度条件，通风采用新风量及时间，照明采用核验灯具功率及点亮时长。停课、夏季留存、服务器运行、季节性保留另设基础负荷池。按预留分区与容量或造成负荷的项目归属基础负荷，其他非适用校区服务仍纳入对账。 | `flynn-schedule`, `flynn-aftercare`, `schwartz-primary-energy-2021`, `epa-school-health`, `ec-pef-2021` |
| `actual_service_drivers` | 食堂、用水、清洁及学生交通 | 共用厨房按各项目实际供应的可比餐份或加权批量确定，共用卫生及保洁按核验的器具事件、清洁面积及频率确定。共用行程按站点分段，将可归属空载行程分配给相连服务。有分段计量燃料或充电量时采用该数据，共载段采用各受益方的可归属乘客公里。运输方式变化后应另计其实际份额。 | `sfusd-meals`, `epa-school-health`, `sfusd-transport`, `ec-pef-2021` |
| `asset_lifetime_matrix` | 建筑、家具及设备批次 | 每批次资产按其完整可用寿命各时段及各年级和其他受益者份额分配一次。建筑供给采用统一面积时间表示的预留房间能力，移动资产采用经核实或预测的能力使用量，例如包含有记录借用期的分年级设备日。为保持服务连续所保留的闲置能力也作为已归属资产驱动量，即使没有学生。寿命矩阵保留转移及再使用，并计入接收使用的受益方。单独纳入的各更换或翻修批次须划分不同生命周期覆盖。 | `mitchell-lca-2024`, `schwartz-primary-energy-2021`, `ec-pef-2021` |
| `exports_and_recovery` | 发电外送及回收 | 保留外送电实物量，不冲抵学校购入总量。按自用和外送拆分场内发电，或按核验的寿命期交付电量分配共用发电设施。将转移和残余物计于实际路径，再利用延长寿命时计入耐久性影响。不得重复计入处置过程或回收信用。 | `mitchell-lca-2024`, `sfusd-meals`, `ec-pef-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_grade_calendar` | `grade_delivery` | 完整年级日历及适用交付 | 教学日历和出勤记录 | 批准的教学日和分年级教学分钟、休息、实际教学区间、学生去标识键、年级、注册区间、出勤、缺勤及部分出勤例外、项目、转入转出、停课、评量日程 | 用获批教学时段、实际学校活动、签署的出勤数据、缩短日和停课记录重建教学时间。在学校核实无法确认的记录，只向数据包提供去标识年级汇总。 | 年级计划分钟、已交付学生分钟、Item(s) | 每日及日历变更时，按学期核实 | 一个完整声明年级学年 | 相关教学场地、获批课程活动及汇总服务提供者 | 每参考流 | 批准课表、实际教学日日志、出勤异常与重复核查 |
| `cp_teaching_stock` | `grade_delivery` | 年级耗材、评量及分布式支持 | 采购与领用台账 | 材料身份、交付量、期初期末库存、转移、年级归属、可否复用、打印信息及实际质量、适用的信息通信服务覆盖 | 追踪定向领用并核对共用仓库和复印记录。实测代表性包装的实物内容或用经核实规格。记录学区设施及托管服务权责、物理用量和范围。 | 各材料 kg、分配用页数或使用分钟 | 各次领用，按学期及学年对账 | 同一学年周期，含教师筹备 | 该年级教室、图书馆或评量储存点及相关学区运行 | 每参考流 | 领退料记录、复印计量、材料标签及外购服务覆盖 |
| `cp_campus_meters` | `campus_service` | 计量公用介质与空间使用 | 仪表、账单及场所日志 | 表计标识与单位、起讫读数、倍率、热分区、详细负荷、房间预留及实用安排、气候和控制设定、教学和非教学日期、用水终端 | 将账单与楼宇计量时段对成一套总账，再进行分表和终端核对及房间归属。标记跨学期及假期的账期，识别分表计量的其他使用方、外送电及厨房负荷。 | kWh、m3、分区面积小时、器具使用事件 | 可行时分时计量，每月账期对账 | 完整连续年度周期，分开教学期与假期 | 各年级区域及总表下的全部共用区与服务 | 每参考流 | 表计拓扑及校准、账单、采样分区负荷、气候控制假设 |
| `cp_hvac` | `campus_service` | 制冷剂充注及损失 | 暖通维护记录 | 标识牌、制冷剂组成、设备期初与期末质量、补加、回收、转移、处置及服务分区 | 将维修凭证与资产编号及维护日期匹配，按已确认制冷剂和互连设备组分别构建充注平衡。 | 按化学物质或登记配方 kg | 安装、补充、修理、退役及期末 | 年度周期，设备变化归入正确期间 | 校园设备及受服务分区和中央机房 | 每参考流 | 铭牌、充注和回收称量、承包方声明及充注平衡 |
| `cp_stationary_release` | `campus_service` | 场内固定源排放 | 燃料及排放凭证 | 设备、运行区间、燃料规格、实际耗量、必要的热值及换算依据、物种、方法和因子或检测结果 | 核查学校或厨房燃料来源，识别实际器具并采用可追溯的技术专属评价或测量。直接流和供应环节排放分开计。 | 各物种 kg，原始燃料单位 | 燃料账期及设备变更时 | 年度周期 | 固定设备，与移动源及购入能源生产方分开 | 每参考流 | 表计记录及因子地理、时间和工艺相容性 |
| `cp_food_service` | `school_meals` | 食材、外购餐、供应及丢弃 | 厨房采购、供应点计数及废物凭证 | 供应路径、配方或外购餐种、食材和包装质量、备餐供应和未用份数、供餐项目和年级、清洁用品、实测废物 | 对账已备、已收、已供、捐赠、未供及丢弃数量。核查午餐时段的各年级，区分课前、课后和社区服务。区分供应方整餐、另加材料及场内公用资源。 | 各食材或废物 kg，可比餐份数 | 每供餐日及供应路径变化时 | 完整报告周期 | 校区厨房与食堂、相关中央厨房及供应路线 | 每参考流 | 费用或合同范围、食品规格、供应数量与台账和废物凭证对账 |
| `cp_custodial` | `custodial` | 保洁物料及相关工作量 | 领料记录及保洁计划 | 清洁剂、配方、消耗质量、区域、面积、事件及时间、活动配备人员、包装库存 | 将采购及补充记录与实际保洁轮次和服务面积匹配。外包保洁只追踪一次，识别其自供用品或领用校区库存。 | 各材料 kg，m2·次 | 计划运行、异常清洁及年度对账 | 学年内和假期计入校区的工作时段 | 对应年级和共用区域运行 | 每参考流 | 巡查、工单、产品配方及库存记录 |
| `cp_waste` | `custodial` | 排放与废物管理 | 承运凭证及水平衡 | 流、计量排放或称重物料、过程、年级或共用来源、目的地和处理、运输、用水输入及非纳管损失 | 对账收运凭证、接收合同和收集点。将计量废水或水平衡与供水对照，分别识别灌溉、蒸发及计入产品或外运废物的水。 | 按污水路径 m3，按废物流 kg | 每收运或账期 | 年度周期 | 归属教室、食堂及管网 | 每参考流 | 收运接收凭证、平衡、分类质量及具体路径覆盖 |
| `cp_assets` | `asset_service` | 耐用能力及退出使用 | 校园与设备全寿命台账 | 资产标识与材料表、投用、真实或模型化结束日、时段边界、年级与其他用途、预留面积或设备能力、翻修、转移与最终处理 | 对账图纸或采购、设备预订与借用记录、维护证据和相容制造方或工程数据。加上运行资产的预测剩余寿命，按观测历史更新。每位受益者及每段时段只记录一次。 | 资产单位、组件 m2、构件 kg 或 m3、面积小时或设备日 | 取得、房间调配、转移、变化及退役 | 含报告年的完整寿命期预测及观测历史 | 服务校区、自有和租赁设备以及核实的共用学区资产 | 每参考流 | 原始物料表、寿命与退役路径证据、资产全量归属矩阵 |
| `cp_school_routes` | `school_travel` | 学校安排路线与车辆动力 | 行程表、承运发票及计量日志 | 分段路线、距离、各年级与受益人数、站点及空载段、动力形式、充电或燃料、外购及自营车辆变化、直接排放依据 | 用运营方线路日志与登车记录或等效乘车报告。将共用段归给乘员，并保留与服务有因果关系的回程及调位里程。核对外购范围并排除重复的场内充电。 | 车辆公里、乘客公里、L、kWh 及各排放物 kg | 每次行程、每月对账及服务方变更 | 学年周期及实际行程 | 正规教学日及课程交通，含有归属的承运方及车场 | 每参考流 | 承运规格、线路及乘员对账、车场电力或燃料计量及直接排放依据 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `grade_output` | 一个本地年级的完整学年 | R 为该年级批准的全学年教学分钟总数，去除多学科重合时段。各学生 P 为该年级在籍期间，与实际教学区间取交集并清除重复后的适用在场时间。D = sum(P) / R。按核实的实际教学区间裁剪 P，分开转学及混合年级时段，不重复计算同一学生的重合区间。保留 D 的小数。 | 核准教学日历、实际教学区间、去标识出勤和组别变化记录 | 已交付学生年级学年当量 D | `flynn-schedule`, `sfusd-assessment`, `ec-pef-2021` |
| `activity_partition` | 年度共用运营池 | 从计量池扣除可识别的专属数量。每类剩余同质的可变或基础负荷池，乘以核验受益方驱动量除以全部实际或预留受益方同一驱动量之和的比值。各年级份额、其他服务及有记录修正与总量核对，不得重复扣减。 | 总计量、专属归属、年级、外部用途、各项驱动量记录 | 各交换流的年级年度物理数量 | `schwartz-primary-energy-2021`, `ec-pef-2021` |
| `asset_allocation_fraction` | 批次全寿命交换流向量 | 对某一资产或批次，令 W 为按时段和受益者记录的一致物理驱动矩阵，V 为其覆盖所选材料及明确阶段的全寿命清单向量。年级年度份额 = W 中报告年归属本年级的和 / W 中资产全寿命的和。以份额乘 V。对账全部格值，包括观察与未来时段、其他受益者、闲置预留用量、重新指派和再利用，各份额位于零至一且总和为一，分配后向量加回等于 V。拒绝未核实、非有限或非正的驱动总量。例行维护只计入年度运行或 V 之一。预测的用途或寿命变化时，必须对完整矩阵重新进行算术对账。 | 资产批次清单、寿命及分段计划、预留物理容量与使用、更换及转移记录 | 可归属当年的资产制造、维护、更换及处理数量和阶段边界依据 | `mitchell-lca-2024`, `ec-pef-2021` |
| `sanitary_water_balance` | 向管网排放的废水 | 优先测量排放量。估算时从可归属供水中扣除有据的非纳管用途及损失，其他实测入流水到达该模型管网时加回。核查供水及非纳管流的去向，查明负结果或无依据假设后再使用估算值。 | 进水量、灌溉蒸发用水、非纳管流出及其他核验流入 | 按实际接收去向归属的废水体积 | `epa-school-health`, `ec-pef-2021` |
| `release_balance` | 制冷剂及燃烧物种 | 制冷剂损失为系统期初充注加补加减期末充注再减有记录的回收或其他非排放转移。按物质逐一核算并查明负数及不完整平衡。燃烧采用可归属实测排放，或以耗用燃料乘以各物种适配计量的因子，必要时换算燃料属性。 | 设备充注、回收、相容排放量、燃料物理单位及实测或获据物种因子 | 各物种直接基本流质量 | `epa-school-health`, `sfusd-transport`, `ec-pef-2021` |
| `normalise_grade_exchange` | 归属物理清单 | 该年级各物理交换的相容年度归属总量除以同年级的核实 D。全校组合仅适用于相容学年和具名年级学年变体，各项归属量单次加总后除以相应 D 的和。报告各年级贡献、计划时长及不确定性。 | 年级归属数量、获准变体及已核实 D | 原分子物理单位的每参考流交换数量 | `ec-pef-2021` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `calendar_completeness` | 教育分母 | 使用年度汇总前查明缺失教学日历、缩短日、替代课次、已计评量的范围和缺失的部分出勤记录。保留年级定义并报告含停课影响的计划及实际交付分钟。 | 日历版本、区间校验及校方确认 |
| `resource_reconciliation` | 来源年度及观测运营 | 区分测量及模型化部分，披露替代数据。报告完整场地周期、实测终端用量、观测年级、气候及闲置或其他用途假设。 | 场地、表计及课表记录，按交换流给出期末对账及不确定性 |
| `infrastructure_coverage` | 资产资料与供应方链条 | 逐一核查建筑结构、装修、机电设备、教学设备及下游处置的隐含过程覆盖。报告更换条件及显著寿命、能力或使用情景的敏感性，不能采用示例值作为场地值。 | 整体资产生命周期核查、场地数量及已核实供应边界 |
| `destination_integrity` | 外部操作的交换路径 | 对包括电子和餐饮垃圾在内的各流，要求处理地理位置及路线身份。区分测量与估算，并确保运输及转移交换在划定过程边界只计一次。 | 实际目的地记录、转运接收凭证及已对账供应链 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `verify_grade_route` | 声明产品与所含项目 | 要求实际机构内 ISCED 1 年级教育，有系统性初等阅读、写作及数学教学、教学日历和适当年级评量证据。与学前、中学、课后或其他项目的混合范围无法支持归属和时段拆分时，视为不完整。 | `un-cpc3-2025`, `flynn-curriculum`, `flynn-aftercare`, `sfusd-assessment` |
| `reject_invalid_delivery` | 教学时长与分母 | R 和 D 须有限且为正，实际出勤须与已教课时一致、无重复且合理。拒绝仅从注册人数、普通在校日时长、学校容量、人员、经费或考试通过推导的分母。拒绝负时长、未解决的重叠及缺乏实际覆盖证据的总量。记录找回或排除的记录，核实转学及同时安排的学科时段未增加额外学生分钟。 | `flynn-schedule`, `sfusd-assessment`, `ec-pef-2021` |
| `verify_allocator` | 年级划分及资产份额 | 拒绝单位混杂或重叠或为负值的驱动分项、非正或非有限总数、超出零至一的分配比例、未解决的遗漏使用方、重复贡献及无法解释观测负荷的按面积估算。拒绝无据或未对账的寿命与更换覆盖。记录证明的运营零值与缺失数据分开。 | `ec-pef-2021`, `mitchell-lca-2024`, `schwartz-primary-energy-2021` |
| `verify_physical_route` | 清单及披露 | 要求具体物理流身份、相符单位和边界、供应范围及已核实处理路径或明确覆盖缺口。防止总表与充电、外购与自营校车、外购午餐与其配料、转出的回收物及设施处理间的重复计量。 | `sfusd-meals`, `sfusd-transport`, `epa-school-health`, `ec-pef-2021` |
| `verify_comparable_mix` | 汇总与解释 | 披露年级及课程组合、教学日历、气候、建筑组及纳入的支持服务。完整学年时长、服务水平、交通或用餐范围显著不同时，分别声明变体。每已交付年级学年的环境结果本身不度量学习或教育质量。 | `flynn-schedule`, `sfusd-assessment`, `ec-pef-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 某一小学年级或明确分层年级组合的学年交付清单 |
| allowed_use | 对可比全学年学校教育服务建模，纳入已披露的场地、管理、设施、餐食及接送份额 |
| excluded_use | 通用学位名额、学前和中学及课后服务、范围未经协调的学区间比较、学校表现或学业成绩排名 |
| required_metadata | 管辖地及当地 ISCED 年级解释、计划与实际教学、开始及结束日期、已交付当量及其覆盖、课程及评量方案、范围及服务组合、分配基础及资产寿命 |
| required_quality_disclosure | 缺失的交付或计量记录、模型资源及资产假设、交通与供应方边界、年级组成和排除项、不确定性及敏感性 |
| update_trigger | 教育体系分类、课程、获准学年、教学课表、年级或边界组合、资产存量、考勤记录、能源供给、供餐方或接送安排变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc3-2025` | official_guidance | [联合国统计司 CPC 3.0 解释性说明，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)，第 499–500、511 页 | ISCED 1 子类、相邻教育层级及独立日托服务 |
| `flynn-curriculum` | official_guidance | [伦纳德·R·弗林小学课程与拓展](https://www.sfusd.edu/school/leonard-r-flynn-elementary-school/about-our-school/curriculum-and-enrichment)，读写与数学、数字素养及体育部分 | 实际学校及年级课程交付 |
| `flynn-schedule` | official_guidance | [伦纳德·R·弗林小学作息](https://www.sfusd.edu/school/leonard-r-flynn-elementary-school/about-our-school/flynn-schedules)，日常、提前放学、休息和午餐课表 | 带日历限定条件的运营与课程表边界 |
| `flynn-aftercare` | official_guidance | [伦纳德·R·弗林小学课后项目](https://www.sfusd.edu/school/leonard-r-flynn-elementary-school/about-our-school/after-school-programs)，场内 Mission Graduates 延时项目 | 区分年级教学和同址课后项目 |
| `sfusd-assessment` | official_guidance | [朗费罗小学评量](https://www.sfusd.edu/school/longfellow-elementary-school/learning/assessments)，学区评量部分 | 按年级实施的阅读、写作和数学评量 |
| `mitchell-lca-2024` | literature | [IMEG 米切尔小学运营和隐含碳报告](https://a2schoolsbond.org/wp-content/uploads/2021/07/20240726_AAPS-Mitchell_Operational-and-Embodied-Carbon-Report_100CD.pdf)，印刷第 1–2、14–15 页 | 小学场地、材料及设施生命周期相关性，模型项目范围和覆盖限制 |
| `schwartz-primary-energy-2021` | literature | [Schwartz 等，Energy and Buildings 249，111249](https://doi.org/10.1016/j.enbuild.2021.111249)，摘要及实测比较 | 运营供热、占用及建筑类型相关性，不采用能耗基准作为场地值 |
| `sfusd-meals` | official_guidance | [旧金山联合学区学生营养服务常见问题](https://www.sfusd.edu/services/health-wellness/nutrition-school-meals/frequently-asked-questions-sns)，菜单及餐食废物分类部分 | 真实供餐、每日菜单变化及场地废物路径 |
| `sfusd-transport` | official_guidance | [旧金山联合学区普通教育交通服务](https://www.sfusd.edu/transportation/general-education-transportation-services)，乘车注册及乘员记录部分 | 实际线路支持及车辆和乘员记录结构 |
| `epa-school-health` | official_guidance | [美国环保署州学校环境卫生指南示范计划](https://www.epa.gov/schools/appendix-model-program-state-school-environmental-health-guidelines)，附录 A 清洁、设施及能源与用水效率 | 学校运营、用水及公用资源采集、清洁流程 |
| `ec-pef-2021` | official_guidance | [欧盟委员会建议（EU）2021/2279，附录 I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230)，PEF 方法第 3.2.1、4.4.4、4.5 节 | 功能和参考量、资本品相关性及因果拆分分配，年级学年归一化和资产能力矩阵由本规则规定 |
