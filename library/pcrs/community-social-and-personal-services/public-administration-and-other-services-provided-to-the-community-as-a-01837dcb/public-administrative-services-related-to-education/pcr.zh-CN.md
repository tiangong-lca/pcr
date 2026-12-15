---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-education
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 小学法定全面检查与首次报告公开发布服务

## 1. 范围与适用性

本 PCR 涵盖有权公共教育监察机关对一所国家资助小学实施的一次法定现场全面检查，以及该机关首次公开发布正式最终报告的服务。范围包括直接全面检查，以及先前到访经正式程序转为全面检查、同一官方案件完成规定的现场取证并形成一份最终报告的情形。应分别声明并建模两种路径。

英格兰教育标准局公开的 Kells Lane 小学和 Barrow 英格兰教会小学记录展示了直接全面检查和监测访视转为全面检查后继续入校两种情况。这些实例支持两种路径。资源用量须按实际检查与相应的案件期间采集。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-education |
| classification_refs | CPC 3.0 91121，国家资助小学法定全面检查是该子类较窄的范围 |
| covered_products | 由公共监察机关对一所国家资助小学实施的全面现场监管检查及其经核准监管报告的首次公开发布 |
| excluded_products | 日常教学、照护与学校运营、私立学校检查、独立监测或咨询访视、学校自评、无关研究、后续复查、首次发布后投诉处理或单独内部报告 |
| representative_product | 一个已完成的全面小学检查事件连接一份正式公开的最终报告，包含直接检查或同一案件中依法转为全面检查 |
| production_route | 授权并筹备案件、出行和现场取证、复核发现与起草报告、处理发布前质量问题、审核并公开发布 |
| market_state | 通过监管机关检查及报告提供的非市场公共教育行政服务 |

CPC 91121 包含学校检查公共行政。检查中观察的教学属于 92 部门所列教育服务。一般教育政策、学校运营及未达到全面检查条件的监测属于超出或有别于本类别边界的服务。

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 执行已声明的学校法定全面现场检查并公开发布经法定授权的最终报告。 |
| How much | 一个法定学校标识对应一个已完成检查案件及一次首份正式公开发布。 |
| How well | 记录适用的主管机关和框架、法定校址覆盖及评估领域范围、现场取证已完成、质量通过及可访问的正式报告。满足这些条件时，不因检查结果而改变资格。 |
| How long or cycle | 自案件专属授权或计划分派起，到正式公共渠道首份最终报告可公开访问为止。纳入访视前实物准备及有案可查的同案返校。 |
| reference_flow_link | `first_public_report` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 小学法定全面检查首份正式公开报告服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 有权监察机关与管辖区; 法定权限及适用程序版本; 学校标识与国家资助小学身份; 受检查校址与覆盖范围; 检查案件键与启动路径; 转类或暂停及其连续性; 入校日期与检查人员覆盖; 规定取证领域与报告质量核准; 正式首发时间与成果键; 供应商及检查引致学校作业范围; 实际出行与场址运行期间 |

在前景案件台账或归一化数据集元数据中声明限定信息。先行、转类及再次入校期间应保留案件、学校与报告的关联。核准与正式公开发布时点不同时，以发布日志固定案件终点。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| report_count | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | 件 | 按唯一完成的全面检查案件及其首次核准公开报告计一次。记录实际案件键、场址清单、首发标识和日期。即使报告含多个组成部分或语言格式，仍属一件服务成果。 |
| case_resource_basis | 适用实物交换 | 交换属性 | 依交换 | 按实物分子单位采集案件专属资源记录。以首次公开报告计数为分母前，将直接及共享数量归入同一合格案件集合。检查员工作日及评估学生人数是定性或工作量描述。 |
| route_split | 案件组合 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | 件 | 混合案件组内分别报告直接全面检查与转类全面检查，每项关联作业只计一次。独立监测访视、重复报告格式、学校接收通知或草稿不产生全面检查产出。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 指定学校及合法监察任务已排期或分派，并可用既有教育记录为投入。先行访视经正式转为全面检查案时，纳入由该同一全面检查案件实际使用且有记录的先行作业。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 国家资助小学公共法定检查及首份监管报告。教学、检查以外的学校管理活动和其他检查类型各有自身范围。 |
| recursive_input_rule | 新案件可将先前检查报告或学校档案作为既有信息。计入实际检索和审核。先前独立交付的检查生产仍归入原案件，复用的历史文件不作新实物存量。 |
| upstream_dataset_requirement | 按地域及路径匹配出行、住宿、办公室和学校运营增量、材料、信息通信、资产生产和处理。识别已包含运行或隐含负荷的运输或供应商汇总清单。 |
| disclosure | 记录监察机关权限、学校权限范围与校址、案件转类或取消链接、有无预告、外部参与方范围及监管机关首次公开发布关口。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | 检查引致范围 | 纳入排期与利益冲突核查、案头风险和背景评估、学校通知及必要问卷或证据访问、出行、现场观察和访谈、学生保护与取证记录、评级与反馈、复核、必要事实核查及首次正式公开发布之前的安全数字部署。主管机关要求的发布前重做以及首发所需的案件专属翻译或无障碍制作属于范围。 | ofsted-school-guide-2026, ofsted-school-info-2026 |
| b_school_counterfactual | 校方增量 | 观察课堂、调阅常规考勤或使用已运行通道，不应归集常规教育活动本身的负荷。计入检查直接要求的校方实物变化，包括专用房间启用、课后新增采暖、新印证据、额外传输或可归因的设备使用。说明学校正常运营基线及排除理由。可证实因果驱动量时，校方人员时长可用于分配增量。不得将学生、人员工时或日常教学作为产品。 | un-cpc3-2025, ofsted-school-guide-2026, ec-pef-2021 |
| b_continuity | 延期、暂停与转类 | 即使入校未成功，也应在已分派案件下记录准备作业和扑空或中止的出行。延期或暂停检查计零，直至监察机关完成同一案件并发布全面检查最终报告。有记录的同案转类或续检，将归入全面检查职责的先行作业和重复作业合计一次，含相关出行。已单独发布的先前监测案件或后续独立复查各自立账，不在此计件。永久取消或放弃的案件以单列零产出记录保留实际耗用资源。不得转嫁给无关检查，也不得把取消视为没有作业。 | ofsted-school-guide-2026, ofsted-school-info-2026, ofsted-barrow-report-2026, ofsted-barrow-register-2026 |
| b_release | 发布边界 | 区分口头反馈、报告草稿、最终报告送达学校和监察机关首次正式公开发布。只计最后一个事件，以公开登记或等效正式渠道为凭。纳入该事件前为发布所需的托管、格式检查和必要案件传输。校方独立再分发、首发后受众下载、长期归档及后续监管执法均在边界之外。若建模路径含发布前校方作业，仅计制作机关首份报告所必要的部分。 | ofsted-school-info-2026, ofsted-kells-register-2026 |
| b_physical | 供应商与增补交换 | 纳入受委托或因案件需要履职的授权合同检查员、传译人员或第三方的实物作业。核查实际出行、住宿、电热资源、设备、数字托管、记录介质、用水和处置。按实际交通方式、公用资源、材料、处理或排放物种逐项补列实存的缺项。直接排放应与供应商已计燃烧排放分开，并识别受纳环境。 | ofsted-school-guide-2026, ofsted-accounts-2026, itu-l1410-2024 |

## 6. 过程清单结构

在引致各资源的检查案件下记录可归属实物量。对不同出行服务及适用的实际消耗燃料分别列行。校方贡献按其惯常日程和供给方式发生时，分配用量前应记录基线处理。准备、现场、复核与公开发布作业即使共用表计或供应商，也应分别打标。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare | 授权并筹备检查案件 | required | 监察机关案件分派、确认范围及组织准备 | foreground_production | 每参考流 |
| journey | 现场检查出行和住宿 | conditional | 实际引致检查参与者出行或住宿时 | foreground_production | 每参考流 |
| observe | 现场取证与审议 | required | 法定校址访视、会议、观察和检查引致支撑 | foreground_production | 每参考流 |
| reconcile | 编写发现并取得质量核准 | required | 纸质或电子处理、授权前证据留存、审查和事实更正 | foreground_production | 每参考流 |
| release | 部署并首次公开发布检查报告 | required | 形成公开成果、核对访问并结清首发标识 | foreground_production | 每参考流 |
| support | 分配监察机关设施及长寿命资产 | required | 记录重要的合格共享办公设施、主机或资产存量 | foreground_production | 每参考流 |

### 过程：授权并筹备检查案件（`prepare`）

#### 输入

##### 产品流

###### 电网电力（`desk_grid`）

跟踪案头证据核对、风险计划、人员协调及通知终端用电，纳入机关与居家办公设备实际活动。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 `cp_ict` 得到的每参考流归属数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_ict`
- 来源：`ofsted-school-guide-2026`
- 数量范围：终端运行状态用电暂定筛查
  - 范围角色：默认估计（`default_estimate`）
  - 下限：.015
  - 上限：.15
  - 单位：kWh/h
  - 基准：每个一套带单显示器的督查计划终端活跃设备小时，初筛假设假定笔记本及普通台式机模式涵盖 15–150 W。分别乘以各设备的实测运行小时，并以相匹配的插座计量或经校准的功率状态读数替代。房间暖通、另表计量的充电及待机须单独核算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）


###### 电话语音连接服务（`notice_voice`）

记录实际接通的通知及计划通话时长，纳入可归因且实际消耗网络资源的拨打尝试。根据供应商覆盖核算电话连接投入。

- 选定流：电话语音连接服务
- 流属性/单位：时间 / min
- 数量规则：按 `cp_ict` 得到的每参考流归属数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_ict`
- 来源：`ofsted-school-guide-2026`

###### 互联网数据传输服务（`case_data_transfer`）

与托管套餐独立时，采用访前可归因文书及问卷传输量和供应商地域。实际内容传输与托管和存储容量区分。

- 选定流：互联网数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：按 `cp_ict` 得到的每参考流归属数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_ict`
- 来源：`ofsted-school-guide-2026`, `itu-l1410-2024`

### 过程：现场检查出行和住宿（`journey`）

#### 输入

##### 产品流

###### 铁路客运服务（`rail_journey`）

按实际检查员铁路区段、车站、往返及适用舱等建模。按行程记录与用途分配剩余的共享出行。

- 选定流：铁路客运服务
- 流属性/单位：运输服务量 / passenger-km
- 数量规则：按 `cp_trip` 得到的每参考流归属数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trip`
- 来源：`ofsted-accounts-2026`

###### 乘用车客运服务（`car_journey`）

采用实际里程及乘坐人数并匹配适用乘用车运输过程。服务清单涉及接送和空驶时应纳入。所选车辆产品未覆盖相关服务时，区分货物运输或自营燃料建模。

- 选定流：乘用车客运服务
- 流属性/单位：运输服务量 / passenger-km
- 数量规则：按 `cp_trip` 得到的每参考流归属数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trip`
- 来源：`ofsted-accounts-2026`

###### 公共汽车客运服务（`bus_journey`）

采集归入本案的公共汽车接驳实际站间距离。铁路与当地接驳分列。

- 选定流：公共汽车客运服务
- 流属性/单位：运输服务量 / passenger-km
- 数量规则：按 `cp_trip` 得到的每参考流归属数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trip`
- 来源：`ec-pef-2021`

###### 商业航空客运服务（`air_journey`）

实际检查需航空行程时，以匹配所选运输清单的客票航段距离和乘客舱等计量。不得按机关汇总数据向案件分派航班。

- 选定流：商业航空客运服务
- 流属性/单位：运输服务量 / passenger-km
- 数量规则：按 `cp_trip` 得到的每参考流归属数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trip`
- 来源：`ofsted-accounts-2026`

###### 酒店客房住宿服务（`hotel_stay`）

按场所地域和服务范围记录实际入住且与检查相关的客房夜数。区分不住宿访视及个人延住。

- 选定流：酒店客房住宿服务
- 流属性/单位：客房夜 / room-night
- 数量规则：按 `cp_trip` 得到的每参考流归属数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trip`
- 来源：`ofsted-accounts-2026`

### 过程：现场取证与审议（`observe`）

#### 输入

##### 产品流

###### 电网电力（`field_grid`）

采集检查员现场设备用于笔记、问卷及会议的实际充电或直接用电。区分学校及其他场所表计供电并消除与房间负荷重叠。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 `cp_site` 得到的每参考流归属数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_site`
- 来源：`ofsted-school-guide-2026`, `ofsted-school-info-2026`
- 数量范围：终端运行状态用电暂定筛查
  - 范围角色：默认估计（`default_estimate`）
  - 下限：.006
  - 上限：.07
  - 单位：kWh/h
  - 基准：每个在充电器输入端计量的一台便携记录设备或笔记本活跃设备小时，初筛假设已核实充电或插电运行期间的平均交流功率为 6–70 W。分别乘以各设备的实测运行小时，并以相匹配的插座计量或经校准的功率状态读数替代。房间暖通、另表计量的充电及待机须单独核算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）


###### 电网电力（`site_grid_increment`）

检查专用房间或设备用电须与有证据记录的学校正常日程比较后，才分配场址电量。不得计入实施检查所在学校的全部计量负荷。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 `cp_site` 得到的每参考流归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_site`
- 来源：`ec-pef-2021`

###### 外购区域供热（`site_heat_increment`）

实际外购热量增量可识别时，采用分时计量或有依据的热区模型。学校采用其他供热载体时，应按实际品名单列。

- 选定流：外购区域供热
- 流属性/单位：能量 / MJ
- 数量规则：按 `cp_site` 得到的每参考流归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_site`
- 来源：`ec-pef-2021`

###### 饮用级自来水（`site_tap_water`）

按隔离计量或有依据的数量证据仅记录归属于检查用房与参与人员的卫生或饮用取水。学生日常用水仍为学校基线。

- 选定流：饮用级自来水
- 流属性/单位：体积 / m3
- 数量规则：按 `cp_site` 得到的每参考流归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_site`
- 来源：`ofsted-accounts-2026`

###### 托管视频会议服务（`interpretation_video`）

远程传译或证据讨论支撑现场案件时，按实际会话容量时间匹配供应商功能单位。现场传译按其实际投入及存在的出行记录。

- 选定流：托管视频会议服务
- 流属性/单位：时间 / participant-h
- 数量规则：按 `cp_ict` 得到的每参考流归属数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_ict`
- 来源：`ofsted-school-guide-2026`, `itu-l1410-2024`

###### 未涂布印刷纸（`inspection_paper`）

计入实际新印检查资料或现场记录纸及可归因废页。日常课堂讲义与既有学校记录排除。经核实为匹配的未涂布复印纸时使用所列工厂端产品，运输仅计入该边界以外的环节。其他纸张按实际等级另行识别。

- 选定流：复印纸 `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_material` 得到的每参考流归属数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_material`
- 来源：`ofsted-school-info-2026`, `ofsted-accounts-2026`

###### 黑色激光打印机墨粉（`inspection_toner`）

新印材料实际使用黑色墨粉时，从墨粉盒或服务记录取得消耗质量并匹配打印作业证据。其他油墨或墨粉分别列示。

- 选定流：黑色激光打印机墨粉
- 流属性/单位：质量 / kg
- 数量规则：采用墨粉盒或服务记录所列黑色墨粉消耗质量。共用墨粉盒时，按覆盖率相当的检查作业打印面数（包括重印）分配所观测的消耗量，再除以合格首份报告数。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_material`
- 来源：

#### 输出

##### 废物流

###### 废检查记录纸（`secure_record_waste`）

案件期间销毁纸质记录或副本时，保留实物质量与合格保密处置服务范围。公共发布后的未来法定档案处理不属本案件作业。

- 选定流：废检查记录纸
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_material` 得到的每参考流归属数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_material`
- 来源：`ofsted-school-info-2026`
- 数量范围：单张纸质量换算暂定筛查
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0.00436
  - 上限：0.00624
  - 单位：kg/sheet
  - 基准：每张计数的干燥A4 未涂布办公纸（有记录的边角料按整张等效计）。暂定克重 70–100 g/m²，尺寸 0.210 × 0.297 m，向外取整后每张 4.36–6.24 g。其他开本、留存产出及容器皮重单独核算，优先使用净称量质量或实际纸张规格。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）


### 过程：编写发现并取得质量核准（`reconcile`）

#### 输入

##### 产品流

###### 电网电力（`analysis_grid`）

计量或归集监察机关及合同方用于报告撰写、评级一致性校核、投诉所涉发布前质量审核及通过审核的终端用电。纳入实际更正。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 `cp_ict` 得到的每参考流归属数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_ict`
- 来源：`ofsted-school-guide-2026`, `ofsted-school-info-2026`
- 数量范围：终端运行状态用电暂定筛查
  - 范围角色：默认估计（`default_estimate`）
  - 下限：.015
  - 上限：.15
  - 单位：kWh/h
  - 基准：每个一套带单显示器的报告编写终端活跃设备小时，初筛假设编写及审核期间的终端功率为 15–150 W。分别乘以各设备的实测运行小时，并以相匹配的插座计量或经校准的功率状态读数替代。房间暖通、另表计量的充电及待机须单独核算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）


###### 托管数据存储服务（`secure_case_storage`）

分配公开发布前限定的受保护证据和复核副本。核实供应商池是否涵盖副本存储、备份、电力及硬件。

- 选定流：托管数据存储服务
- 流属性/单位：容量时间 / GB-h
- 数量规则：按 `cp_ict` 得到的每参考流归属数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_ict`
- 来源：`ofsted-school-info-2026`, `itu-l1410-2024`

###### 托管虚拟中央处理器计算服务（`assessment_compute`）

独立建模时，将筹备、证据索引或报告渲染工作按可归属作业量及经核实的服务清单分配。保持支持及复制边界清晰。

- 选定流：托管虚拟中央处理器计算服务
- 流属性/单位：时间 / vCPU-h
- 数量规则：按 `cp_ict` 得到的每参考流归属数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_ict`
- 来源：`itu-l1410-2024`

### 过程：部署并首次公开发布检查报告（`release`）

#### 输入

##### 产品流

###### 互联网数据传输服务（`publication_transfer`）

计入部署及首次正式公开访问验证的传输量，匹配供应商联网作业且只计一次。与制作官方首发报告无关的校方分发及后续读者下载不计。

- 选定流：互联网数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：按 `cp_ict` 得到的每参考流归属数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_ict`
- 来源：`ofsted-school-info-2026`, `itu-l1410-2024`

#### 输出

##### 产品流

###### 小学法定全面检查首份正式公开报告服务（`first_public_report`）

已发布报告为一所已识别学校完成一次全面检查的交付证据。同一转类案件再次入校且只形成一份最终报告，仍计一件。

- 选定流：小学法定全面检查首份正式公开报告服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 件
- 数量规则：1 件
- 数值来源模式：`fixed_value`
- 适用范围：`product_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 采集协议：`cp_case`
- 来源：`ofsted-kells-report-2026`, `ofsted-kells-register-2026`, `ofsted-barrow-report-2026`, `ofsted-barrow-register-2026`

### 过程：分配监察机关设施及长寿命资产（`support`）

#### 输入

##### 产品流

###### 电网电力（`office_grid`）

扣除设备直接用电和套餐负荷，再分配办公室剩余用电。用有据的区域占用及因果公共负荷分配，不能把机关总量平摊给所有检查。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 `cp_facility` 得到的每参考流归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_facility`
- 来源：`ofsted-accounts-2026`, `ec-pef-2021`
- 数量范围：归属电量的计量余量核对
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：督查队列记载时段内的督查机构共用办公场所的归属余量 kWh，除以独立计量的上级电量减去同一表计、边界及时段内所有已直接归属电量后的余量 kWh。分母须大于零。保留未归属用途并核对所有分配量及余量在计量不确定性内闭合，再加上独立计量用电。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`ec-pef-2021`


###### 管道天然气（`office_gas`）

监察机关办公场所存在专用前景燃气表时，明确计量及分配的实际用量。房东已将供热纳入服务时，采用相容的供热或用房清单，不再重复计入燃气。供应商交接边界匹配时使用所列管道天然气。记录其体积基准温度、压力、组分、热值及密度，并核实清单与供气数据的基准条件一致。

- 选定流：天然气，气态 `4f19ca0e-7b3b-11dd-ad8b-0800200c9a66`
- 流属性/单位：体积 / m3
- 数量规则：按 `cp_facility` 得到的每参考流归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_facility`
- 来源：`ofsted-accounts-2026`

###### 饮用级自来水（`office_tap_water`）

已拆分时，按经核实占用量或饮用水分表分配监察机关案件工作所用实测办公用水。校方单独计量的水与监察场所用水区分。

- 选定流：饮用级自来水
- 流属性/单位：体积 / m3
- 数量规则：按 `cp_facility` 得到的每参考流归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_facility`
- 来源：`ofsted-accounts-2026`
- 数量范围：卫生器具用水暂定筛查
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0.0045
  - 上限：0.012
  - 单位：m³/visit
  - 基准：督查清单中的监管机构办公室内使用常规接管器具的一次卫生间使用，其中冲厕及洗手各一次。初筛假设每次冲厕 4–9 L、洗手盆取水 0.5–3 L。乘以记录的归属使用次数，并另外计入清洁及饮用水。优先采用器具实测量。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）


###### 笔记本电脑（`laptop_share`）

依据有案可查的等效资产，按完整寿命内适当的活动或预留服务量分配检查人员及分析人员终端的隐含份额。全寿命驱动量涵盖发布前案件、独立研究及无关职责。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 件
- 数量规则：按 `cp_asset` 得到的每参考流归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`itu-l1410-2024`, `ec-pef-2021`

###### 办公楼（`office_stock_share`）

重要且租赁场所服务未包含时，采用建筑物完整使用寿命，将建筑面积存量与占用面积时间驱动量区分。校方场所仅在检查专用设施可识别且重要时分配。

- 选定流：办公楼
- 流属性/单位：建筑面积 / m2
- 数量规则：按 `cp_asset` 得到的每参考流归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`ec-pef-2021`

###### 机架式服务器（`host_stock_share`）

案件托管硬件拆分时，在主机全寿命内对账可归因工作负荷容量，排除单独由供应商包含的硬件。

- 选定流：机架式服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 件
- 数量规则：按 `cp_asset` 得到的每参考流归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`itu-l1410-2024`

#### 输出

##### 废物流

###### 报废笔记本电脑（`retired_laptop`）

报废处理以显式资产份额单列时，采用实际处置质量及可追溯回收或其他处理记录。在完整资产台账中只关联一次。

- 选定流：报废笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_asset` 得到的每参考流归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`ofsted-accounts-2026`, `itu-l1410-2024`

##### 基本流

###### 化石源二氧化碳（`office_fossil_co2`）

对实际受控且单独表征的天然气燃烧，依据匹配的燃气规格、用量、因子和受纳环境，或实际监测获得化石源二氧化碳质量。前景所用供应商清单不得再含同一燃烧负荷。 排放进入空气且清单依据无法确定更细分区时，采用本行所列交换。有实际排放环境依据可细分空气分区时，采用对应的经核实化石源二氧化碳交换。在完整燃烧清单中核对其他重要燃烧排放物。

- 选定流：二氧化碳（化石源） `08a91e70-3ddc-11dd-923d-0050c2490048`
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_facility` 得到的每参考流归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_facility`
- 来源：`epa-ghg-hub-2024`
- 数量范围：天然气的 IPCC 第一级 二氧化碳 因子不确定性范围
  - 范围角色：不确定性范围（`uncertainty_range`）
  - 下限：54300
  - 上限：58300
  - 单位：kg/TJ
  - 基准：适用于 IPCC 表 2.4 匹配的商业和公共机构固定燃烧类别（天然气），以燃料净热值投入的每 TJ 为基准。将实测燃料能量按相同净热值基准换算成 TJ。优先采用匹配的直接测量值或设备专用因子。化石源专用交换须依据记录区分化石燃料份额并单独核算其他份额。
  - 基准类型：燃料清单（`fuel_inventory`）
  - 证据类型：外部来源（`external_source`）
  - 来源：`ipcc-energy-2006`


## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_episode | 同一案件及报告组成 | 分配共享负荷前，先将案件专属资源归集至正式案件与学校标识。同一检查授权下的多次入校、多个校址、复核轮次，以及同一报告的格式与译本均是组成活动。先前已单独办理的监测访视保留在其自身账户。同一全面检查中的正式转类先行与续检作业只归集一次。 | ofsted-school-guide-2026, ofsted-barrow-report-2026, ec-pef-2021 |
| a_multischool | 跨校出行 | 按原因分配专属路段及住宿，包括再次入校和已发生但未成功的出行。一次行程服务数所学校或多项公务时，按实际路段及诱发该路段的案件用途拆分。共同路段采用可复现实物分配方法，配套返程采用相同归属，住宿夜数归属匹配实际出行用途。包含范围外用途的全部份额与完整行程对账。按选择的供应商单位只计一次乘客距离。 | ofsted-accounts-2026, ec-pef-2021 |
| a_context | 学校增量与检查场地 | 先分离案件引致的房间和设备变化。共享校方用房须比较匹配的原日程、热区和计量边界。实测增量可按有证据且具因果关系的占用面积时间或设备使用量分配。普通学校资产只有在能独立证明的检查配置份额重要时才用。普通运营与新增检查活动无法区分时，报告未解决覆盖缺口及敏感性。 | ec-pef-2021 |
| a_shared_work | 监察机关或外部共享支持 | 对剩余已跟踪场所、数字平台和办公室支撑，扣除直接计量或合同已含服务后，按可证实物驱动量分配。可采用匹配的计量区域面积时间、打标主机作业功率时长、确实驱动需求的实际网络流量或有记录的设备活动。完整分母含其他学校案件、取消或未结案件、无关行政目的及任何使用同池资源的独立研究。其份额保留在完成案件台账之外。 | itu-l1410-2024, ec-pef-2021 |
| a_lifetime | 资本使用与处置 | 重要时，将长寿命笔记本电脑、报告主机及场所存量的适当份额分至案件。计量案件驱动量及等效资产完整全寿命驱动总量，区分实际和有依据的预计使用。记录占用或预留容量、尚未归属存量或空闲职责及全部其他用途。使本案、其他用途、未来及剩余份额合计至资产总量，维护及按案件分配的处理只计一次。披露资产年代并测试寿命和利用率假设。 | itu-l1410-2024, ec-pef-2021 |
| a_outcome | 检查结果和外部数据利用 | 报告等级及法定发现用于描述服务范围，不决定实物负荷分配。不因观察到的教育益处或后续获资金改进而计抵扣。若监察机关同时开展独立研究活动，直接可追踪资源单独分配；使用共同池时须在该池保留其份额。 | ofsted-school-info-2026, ec-pef-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | release | 案件与授权发布识别 | 案件登记及公开成果 | 案件键、学校标识及身份、场址、转类前后权限、尝试与完成日期、支撑范围、保护性暂停或取消、最终核准及公开时间或标识 | 将有日期的活动、核准及公开登记与一份最终成果对账。独立交付监测和关口后案件保持独立可追溯键。保留完成、延期、放弃及转类状态和所涉作业，不重复计行。 | 件 | 各案件结清及状态变更时 | 授权至首份正式报告实际公开可访问 | 全部有权监察机关及学校标识登记 | 每参考流 | 授权、核准及公开登记链接 |
| cp_ict | prepare | 终端、门户及公开发布信息通信资源 | 电表、设备或服务活动日志 | 案件标签、阶段时间、终端模式负荷、计量通话时长、传输点、云地点与表计、主机作业单位、存储时长和副本、供应商覆盖、处理重试 | 对终端电量采用可拆分回路或设备计量。对门户托管、质量校核及部署，匹配供应商用量日志、约定单位和案件标签。区分远程或现场支撑并采集实际重复传输，不将 GB 与电量混同。 | kWh, min, GB, GB-h, vCPU-h, participant-h | 逐阶段、计量期间及供应商事件 | 准备至公开首发验证 | 监察机关、经授权远程终端及供应商场址 | 每参考流 | 计量核证与供应商边界、用量日志 |
| cp_trip | journey | 现场出行和酒店住宿 | 行程凭证和实际活动 | 案件及路段键、停靠点、方式、距离或实际行程、出行人及乘坐情况、车型或舱等、用途、其他场址、已取消及取消前实际用量、酒店夜数及所含服务 | 采集已发生路段及客房记录，匹配供应商服务单位，并纳入实际发生的扑空行程。按案件关系记录场地承接方或合同检查员的分派出行份额，避免重复或将报销金额视为作业量。 | passenger-km, room-night | 各行程及入校访次 | 初始出行至案件完成，包括获授权再访 | 全部路径地点、酒店及授权人员 | 每参考流 | 案件出行台账、完整行程与份额对账 |
| cp_site | observe | 学校专用运营增量 | 分区表计与匹配基线 | 案件与学校、区域、日期时刻、课表、设备清单、房间分区与占用、直接表计、实际和正常负荷、匹配日的天气及占用等背景、声明的共用作业 | 使用专用表计或相容运行条件下的前后比较，辅以新增使用观察或设备功率时长证据。区分检查设备、学校基线及新增启用区域或改变的时长。核查表观负增量是否为无关基线变化。 | kWh, MJ, m3 | 各访次、表计或计量间隔 | 访前启用及全部有记录的现场检查活动 | 受检场所及案件专用支撑房间 | 每参考流 | 匹配正常作业的比较或专用计量 |
| cp_material | observe | 检查专属印刷及处理 | 发放库存与废物证据 | 供应商、新用纸尺寸或质量、打印和重印次数、墨粉用量及等级、案件与打印地点、废物质量、接收及处理方式与日期 | 依据实际活动领用耗材，识别复用与新制作文件。前景窗口实际发生保密处理时，关联对应处理。不得作为作业数据公开受保护的检查证据。 | kg | 按材料批次或处置 | 准备至首份报告公开 | 监察机关与学校增量运营及废物处理方 | 每参考流 | 带日期领用与处理记录 |
| cp_facility | support | 监察机关办公室及共享公用资源 | 公用设施表、供应及占用日志 | 表计与权属、地区和时段、直接归集或房东负荷覆盖、共享区间占用、热力载体、饮用水使用、适用时燃气规格和匹配的排放因子 | 分配任何剩余量前，核对租赁公用设施边界及直接或借用场址用量。采用区域实测负荷及有依据的占用面积时间或其他驱动量。单列燃烧时，保存适用排放因子来源、分子单位、组成及年份。 | kWh, m3, MJ, kg | 按计量或供应商期间 | 全面、取消或并发案件窗口与公用资源匹配 | 监察机关场址、租赁房间及单独的供应商资源池 | 每参考流 | 表计和合同边界及全部使用者资源池 |
| cp_asset | support | 设备及场所全寿命记录 | 资产台账、作业和报废记录 | 资产及标识、存量及生产、预计剩余寿命与实际历史驱动量、维修更换及报废、预留或空闲、其他服务流程及供应商存量范围 | 按已记录存量单位与驱动量定义汇总等效资产。依据案件日志校准实测使用量，依据盘点、退役记录或支撑合同确定寿命假设。跨所有服务分配实际与未来份额并保留经核验的余额台账。 | 件, m2, h, kg | 寿命状态变化及案件结清 | 与实际案件活动关联的完整使用寿命 | 自有、租赁或已拆分的机关及供应商资产 | 每参考流 | 可追溯资产、处置及份额对账 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| case_normalize | 所有清单行 | 合计同一案件组内合格全面检查的归属实物量，并除以该组唯一首份公开报告的正计数。各分子纳入已完成的同案续检及必要发布前作业；未结案件或单列零产出用量留在该分子之外。 | cp_case, cp_ict, cp_trip, cp_site, cp_material, cp_facility, cp_asset | 按报告服务计的实物交换 | ofsted-school-info-2026, ec-pef-2021 |
| site_increment | 检查引致场址使用 | 对专由检查引致的作业使用专用计量。对共享区，与有依据且口径一致的学校正常基线比较，适用时控制天气、开放时长及占用差异。拒绝无依据或负差值。仅采用已经证实的增量，避免重复计入单独计量设备或辅助作业。 | cp_site, cp_ict | 可归属校方资源量 | ec-pef-2021 |
| pool_share | 共享资源池 | 先扣除直接追踪量。非负剩余量乘案件匹配驱动量，除以同池所有使用的正驱动量总和，包括未结、取消及其他作业。已分配与明确归入范围外的部分之和应为实际池总量。 | cp_ict, cp_trip, cp_site, cp_facility | 已分配剩余作业 | itu-l1410-2024, ec-pef-2021 |
| asset_share | laptop_share, office_stock_share, host_stock_share, retired_laptop | 资产存量或处理量乘以经证实的案件驱动量占完整全寿命使用量或经论证全寿命预留容量的份额。要求历史、当前、未来及余额份额对账。外购资产过程已含处理时，同一处理仅链接一次。 | cp_asset | 归于案件的存量或处理份额 | itu-l1410-2024, ec-pef-2021 |
| gas_exhaust | office_fossil_co2 | 适用实际单独核算的前景燃烧时，将已分配天然气量乘以单位相容、可追溯且匹配的因子，或使用有效直接测量。保留因子燃料组成、日期、受纳环境和操作者范围，排除外供热已覆盖的燃烧。 | cp_facility | 直接化石源二氧化碳质量 | epa-ghg-hub-2024 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_case | 状态及公开成果 | 核验案件、法定范围、学校、适用路径、覆盖场址、日期及报告链接，绑定脱敏检查台账。对转类或部分完成的作业逐项验证资源及阶段边界。 | 公开登记及检查案件活动汇总 |
| q_data | 资源证据与不确定性 | 没有匹配实物分配时，不得从机关年度汇总推导资源值。保留单位、路径、地区、范围和真实计量或假设。检验共享行程、学校基线、供应商覆盖、未记录时段和资本存量使用的重要不确定性。 | 凭证、匹配活动记录与敏感性说明 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_gate | 合格产出 | 参考报告缺少权威案件键、国家资助小学标识、完整现场全面检查权限、发布通过或可独立核实公开发布时，须拒绝。拒绝重复案件键、按页或版本计产出、独立监测及孤立的沟通准备。发现不利结论的全面报告程序完整时仍可计。 | un-cpc3-2025, ofsted-school-guide-2026, ofsted-school-info-2026 |
| v_failed_and_renewed | 延期、中止及重新启动作业 | 转类或暂停案件须提供原始与续作关联。缺少公开发布时，已观察合格件数为零，对该开放台账不形成分母。记录取消或被替代的资源并从无关案件分子排除；所有实际贡献的共享使用均保留在适当的驱动总量内。首发后的后续法定检查只有独立满足全面范围与首发关口时，才作为另一合格案件。 | ofsted-school-guide-2026, ofsted-barrow-report-2026, ofsted-barrow-register-2026 |
| v_basis | 实物及供应商覆盖 | 拒绝负或非有限量、无效共享驱动总量、案件实物台账缺口、供应商范围重复及高于原资产总量的寿命份额。须记录实质不存在的证据，不得将缺证增量置零。重要供应商或前景证据缺失时，不得宣称完整覆盖。 | itu-l1410-2024, ec-pef-2021 |
| v_privacy | 证据处理 | 采用学校层面公开记录、案件计数和脱敏资源证据。LCA 前景数据包不得包含学生级信息、保密保护记录、原始证人访谈或人员身份。登记为已公开前先确认正式成果确已公开。 | ofsted-school-info-2026 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 法定检查及报告服务的 secondary_dataset 或 background_dataset |
| downstream_use | 学校类型、法定路径及案件关口覆盖相匹配时，可在研究中表征检查相关行政活动。 |
| allowed_use | 匹配监察机关、全面检查路径、学校范围及出行强度时，可用所声明的国家资助小学案件，或适当归一化且已披露的案件组。 |
| excluded_use | 不得代理教学、学生结果、儿童照护、学校运营足迹、独立监测、未知的其他监察机关作业或其他教育阶段。 |
| required_metadata | 声明全部参考限定信息及首发证据、直接或转类路径、日期、实物覆盖、第三方范围、排除的基线记录及上游匹配项。 |
| required_quality_disclosure | 披露分配方法、重要覆盖及供应商重叠核查、证据缺口、敏感性与隐私限制。 |
| update_trigger | 法定检查权限、路径、公开发布程序、校方作业、供应商资源边界、出行方式或设备及场所存量变化时重新评估。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | [联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日，91121 条与 92 部门](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 公部门学校检查及其与教育提供的区别 |
| ofsted-school-guide-2026 | official_guidance | [英格兰教育标准局《学校检查员操作指南》，适用于 2026 年 9 月 7 日起的检查](https://www.gov.uk/government/publications/school-inspection-toolkit-operating-guide-and-information/school-inspection-operating-guide-for-inspectors-for-use-from-september-2026) | 案件规划、取证与入校、暂停、现场反馈、评级与报告编写 |
| ofsted-school-info-2026 | official_guidance | [英格兰教育标准局《国家资助学校检查信息》，适用于 2026 年 9 月 7 日起的检查](https://www.gov.uk/government/publications/school-inspection-toolkit-operating-guide-and-information/inspection-information-for-state-funded-schools-for-use-from-september-2026) | 全面和监测检查路径、复核和公开发布关口、安全数据处理 |
| ofsted-kells-report-2026 | official_guidance | [英格兰教育标准局《Kells Lane 小学检查报告》，2026 年 10 月，检查说明](https://files.ofsted.gov.uk/v1/file/50318827) | 实际直接法定全面检查及现场日期 |
| ofsted-kells-register-2026 | official_guidance | [英格兰教育标准局 Kells Lane 小学登记记录，报告于 2026 年 11 月 24 日公开发布](https://reports.ofsted.gov.uk/provider/21/131106) | 直接全面检查的实际公开发布日期 |
| ofsted-barrow-report-2026 | official_guidance | [英格兰教育标准局《Barrow 英格兰教会小学检查报告》，2026 年 10 月，检查说明](https://files.ofsted.gov.uk/v1/file/50318729) | 实际转为全面检查并再次入校完成全面检查 |
| ofsted-barrow-register-2026 | official_guidance | [英格兰教育标准局 Barrow 英格兰教会小学登记记录，全面检查报告于 2026 年 11 月 23 日公开发布](https://reports.ofsted.gov.uk/provider/21/111270) | 实际发布日期及其与单独发布的监测访视的区别 |
| ofsted-accounts-2026 | official_guidance | [英格兰教育标准局《2025 至 2026 年度报告与账目》，可持续发展报告与附录 D](https://assets.publishing.service.gov.uk/media/6a7ae44d0a700895e2d7a07f/Ofsted_Annual_Report_and_Accounts_25_26_Accessible.pdf) | 机关资源池、出行方式、公用资源、废物和信息通信；未提供案件级用量 |
| itu-l1410-2024 | standard | [ITU-T L.1410，2024 年 11 月，第 7.1.5、7.2.3.5 和 7.3.3.9 节](https://www.itu.int/rec/T-REC-L.1410-202411-I/en) | 信息通信边界、资产寿命和实物证据支撑的分配 |
| ec-pef-2021 | official_guidance | [欧盟委员会建议（EU）2021/2279，附件一第 4.4.3、4.4.4 和 4.5 节](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | 运输参数、资本品重要性、拆分和实物分配 |
| epa-ghg-hub-2024 | method_factor | [美国 EPA《温室气体清单排放因子》，2024 年 6 月 5 日](https://www.epa.gov/system/files/documents/2024-02/ghg-emission-factors-hub-2024.pdf) | 表 1 示范固定源燃烧分气体因子及其燃料用量或高位热值基准。按实际辖区、燃料混配、设备及时段选取因子。按质量报告化石源二氧化碳，保留所用因子出处及单位换算。 |
| `ipcc-energy-2006` | method_factor | IPCC《2006 年国家温室气体清单指南》，第 2 卷能源，表 2.4 和 3.2.1。[整卷留存件](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf) | 匹配燃料类别的第一级因子不确定性区间，以单位净热值燃料能量为基准。 |
