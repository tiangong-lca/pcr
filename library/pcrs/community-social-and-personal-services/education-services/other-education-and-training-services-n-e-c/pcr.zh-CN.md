---
pcr_id: pcr.community-social-and-personal-services.education-services.other-education-and-training-services-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 大不列颠获批摩托车强制基础训练课及首份 DL196 原件

## 1. 范围与适用性

本 PCR 涵盖英格兰、苏格兰或威尔士一名学员合格完成一轮独立摩托车或轻便摩托车强制基础训练（CBT），并由获批培训机构（ATB）通过实施 Element E（实际道路骑行训练）的获授权教员填写、签署并首次签发有效 DL196 原件。始于 ATB 首次关联的课程准备或报名。纳入规定五个课程环节的实际教学和课内评估，以及该课实际原件交付。DVSA 监管该制度，ATB 提供培训。DL196 证明课程完成，与独立摩托车考试及驾驶执照签发分开。

同一学员同一轮课程跨多个场次或接续日只计一次。参考产出为培训及其 DL196 原件签发。另行核实的重修只有在独立课程案系下重新合格完成全部必修环节、并签发该轮首份有效原件时，才形成又一件产出。重复练习、中断后续办、文书更正、存档副本、同一轮的补发或复本均不增加参考件。未达标准、未完成及未到课活动在实际发生时分开留作实物作业凭证。

2026 年政府咨询议题 6 根据 DVSA 内部 DL196 回报数据，报告 2023 年 3 月至 2025 年 3 月有 77,000 名学员重修 CBT。咨询正文同时给出比例及证书总量，与学员数无法直接核对，因此只借其报告佐证重修发生。该资料不提供本狭义逐课产出数、个人终身首发数、经独立核验人数、时间距离或典型资源。研究参数用实际匿名 ATB 档案，适用个案当期指南版本。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.education-services.other-education-and-training-services-n-e-c |
| classification_refs | CPC 3.0 92919 其他未另分类教育与培训服务（较窄范围） |
| covered_products | 大不列颠获批课程中一名学员合格完成全部 CBT 环节并获该课首份有效 DL196 原件 |
| excluded_products | 休闲骑行教练、其他驾照或进阶课程、独立考试、其后驾照办理、自主驾驶及同课补发 |
| representative_product | 完成大不列颠摩托车强制基础训练并首次签发 DL196 原件的一人次课程 |
| production_route | ATB 报名与理论、获批场地实训、后续理论及道路教学、匹配合格完成与有效 DL196 初次签发 |
| market_state | 一人次合格交付 CBT 并首次签发原件 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 向学员提供一轮受监管 CBT 培训并签发该课首份有效 DL196 原件 |
| How much | 一人一轮独立完整课程已签发首份原件 |
| How well | 核实获批 ATB、五个环节均合格完成、Element E 实际道路骑行时长及每一骑行时段的独立小组合规，并核实该轮 Element E 的获授权教员填写和签署首份有效 DL196 原件。 |
| How long or cycle | 从首次可归属备课或报名至全课完成后实际首次有效签发，同一轮各续办阶段合并 |
| reference_flow_link | `first_valid_dl196_for_course` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 完成大不列颠摩托车强制基础训练并首次签发 DL196 原件的一人次课程 |
| 参考流属性 | 数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 计数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 大不列颠 DVSA 制度及案组期间; 经证 ATB 与获授权教员状态; 匿名学员及独立课程轮次; 各必修环节合格完成凭证; 各学员 Element E 实际道路骑行时间及适用手册版本; 同轮 Element E 教员与首份有效 DL196 原件签署人的匿名匹配; 同课接续与重修及复本的区别; 实测师生实践作业范围; 车辆角色技术及能源单位; 供方与场地及寿命边界 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_course_and_original | 完整课程案系及有效初次签发 | 合格独立学员课程轮次 | item | 须有完整经证学员课程键，核实各环节合格完成、Element E 实际道路骑行时长、每个骑行时段符合独立小组规定，以及首份有效原件签署与签发。区分另行合格完整重修、原未完成轮次续课及纯证书办理。另一轮经核实合格重修可计一次。文件页、订购证书、部分或不合格培训及补发不计入 N。在边界内仍保留其可归属作业量。 |
| activities_and_vehicle_units | 教学、实训与车队资源 | 实测占用或作业时长、车辆距离或活动时间及实际燃料或电力 | row unit | 按相容单位实测课时、设备、场所占用、按环境分类的车辆使用及实际能源。区分教员车和各学员车。采用表计或核对实际燃料、充电供能，不以课程规定时长、课程表、里程单值或费用替代耗用。 |
| count_certificate_stock | 原件签发及证书实物介质 | 实有受控表单耗用及材料平衡 | row unit | 课程件数与实际耗用的受控表单套、留存联和作废耗材分开。用清单核实实际版式、重量或页张覆盖及相应阶段和处置。不预设联数，也不将法定留档作额外教学。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 首次针对该独立合格轮次的可归属 ATB 备课或正式报名。 |
| starting_condition_role | 标记所代表供方教学服务开始。学员通勤和临时驾照申请在外，既往无关课程单列。 |
| product_classification_scope | CPC 3.0 92919 明列摩托车驾驶执照培训。本方法代表必要基础教学，与 92912 休闲骑行训练、完整执照签发及独立考试分开。 |
| recursive_input_rule | 沿同一有据课程记录进入获批场地实践、道路教学及原件签发。分立外购场所、设备或培训投入仅在真实供方及所有权或用户范围内计入。 |
| upstream_dataset_requirement | 场所用电、车辆技术、能源供应、耗材、防护装备及资产寿命采用实际期间和大区。仅归属相容数据支持的已采购或已交付阶段，防止车辆使用、直接排放与共享资产数据包重叠。 |
| disclosure | 声明指南版本、获批供方与课程属性、匿名完成与签发案系、实有阶段角色和物理方法。公开数据不含学员标识、证书号、精确训练线路或骑行教程。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| regulated_training_provider | 供方资格及适用课程范围 | 代表由配有相应获证 CBT 教员的 ATB 提供、受 DVSA 监管的 CBT 课程。用实证供方职责及获批实践场地。一般驾驶教员资格、供方注册、执照签发及 DVSA 考试为分立服务。课内实有考核纳入教学，不将咨询提议视为已生效。 | unsd-cpc3-2025, dvsa-atb-authorized-training, dvsa-atb-course-delivery, dvsa-atb-practice-sites |
| full_course_all_elements | 五个合规教学环节 | 纳入可归属的课堂、获批封闭场地及监督道路教学和规定课内核查。按所引 DVSA 手册第 4.6 和 4.12 节，Element E 每名学员至少接受两小时实际道路骑行训练，有经验或重修的学员同样适用。核对同轮各学员实际骑行时间，区分理论和其他活动。按角色采集实际作业、用车及能源量入清单。最低时长用于判断课程是否合格。道路训练分为独立小组，每组由一名获授权教员负责，学员最多两名。四名学员与两名教员同编一组骑行不符合要求。 | dvsa-atb-course-delivery, dvsa-atb-practice-sites |
| complete_and_issue_once | 合格完成及原件交付 | 将全部适用环节合格完成、Element E 实际道路骑行时长及逐骑行时段独立小组合规与首份有效 DL196 原件关联。按 DVSA ATB 手册第 5.10 节，实施 Element E 的教员代表 ATB 填写并签署原件。纳入同期原件制作、交付及可辨供应表单介质。边界止于首次有效签发。适用时，实际耗用的原件介质处理作为分立寿命阶段核算。 | dvsa-atb-course-delivery, dvsa-atb-dl196 |
| disjoint_assets_and_use | 自有、共享、自带及外供实物支持 | 纳入实有培训阶段摩托车、燃料或充电、获批场所和教室、实际衣物或头盔、受控纸张、通信及辅助设备使用。学员自带车辆或装备仅归课堂内使用，与供方自有台账或教学内已打包租赁分立。排除学员往返课程交通及课前后自主骑行。 | dvsa-atb-course-delivery, dvsa-atb-practice-sites, dvsa-atb-dl196, eu-pef-2021, itu-l1410-2024 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| cbt_entry_theory | 课程报名及起始教学 | required | 关联经证 ATB 课程、学员和起始活动 | 记录可归属报名与起始理论及课程关联 | 一份关联课程起始记录 |
| cbt_approved_site_training | 获批场地非道路教学 | required | 经证进度及获批实践范围实际教学 | 实测相关实践场次师生车辆及获批场所使用 | 一份关联获批场地环节完成记录 |
| cbt_road_stage | 后续理论与监督道路教学 | required | 该轮关联后续理论及 Element E 实际道路骑行训练，按所引版本每名学员至少接受两小时实际道路骑行训练 | 记录 Element E 教员及每名学员实有骑行时间。按车辆及课程分别实测准备与道路使用。 | 一份经证合格课程记录 |
| cbt_issue_original | 首次有效 DL196 原件签发 | required | 经证合格完成及实施 Element E 的获授权教员填写、签署的首份有效原件 | 将教员和课程与已签署的首份原件匹配并核对受控耗材和凭证 | 一人次完整课程含 DL196 原件签发 |
| cbt_shared_support | 课程专用介质及共享支持服务 | required | 实测可归属供方、学员或受托实物资源 | 记录分立实有设施、供方、防护装备、ICT 和资本阶段份额 | 每轮已完成课程的可归属实物流 |

三个内部记录交接按同一学员课程轮次和适用版配对，在合并清单抵销。原子流按实有车辆、场景及供方纳入。适用时另列实质且独立有据的燃料、直接排放、材料或处理，排除分立外供数据已覆盖阶段。

### 过程：课程报名及起始教学（`cbt_entry_theory`）

#### 输入

#### 输出

##### 产品流

###### 关联 CBT 起始课程记录 （`linked_cbt_opening_record`）

匿名学员课程报名及关联起始理论记录向后传递一次。

- 选定流：关联 CBT 起始课程记录
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_entry` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_entry`
- 来源：`dvsa-atb-authorized-training`, `dvsa-atb-course-delivery`

### 过程：获批场地非道路教学（`cbt_approved_site_training`）

#### 输入

##### 产品流

###### 关联 CBT 起始课程记录 （`received_cbt_opening_record`）

将报名和起始作业匹配至同一获批场地受监督课程案系。

- 选定流：关联 CBT 起始课程记录
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_entry` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_entry`
- 来源：`dvsa-atb-authorized-training`, `dvsa-atb-course-delivery`

###### 获批场地训练耗用无铅车用汽油 （`offroad_petrol`）

场地实际燃料按教员和学员角色及汽油牌号分别记录，仅在相容时合计。该体积标识用于已核实的使用点无铅车用汽油。关联清单要求使用 m3 时，按 1 L = 0.001 m3 换算实测升数。记录实际燃料掺混及供应过程，供应和直接燃烧按覆盖边界各计一次。

- 选定流：汽油 `1611d42e-3a3f-46ff-b994-466fa33ca65d`
- 流属性/单位：体积 / L
- 数量规则：按 `cp_fleet_energy` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_fleet_energy`
- 来源：`dvsa-atb-course-delivery`, `dvsa-atb-practice-sites`, `eu-pef-2021`
- 数量范围：小型汽油摩托车封闭场地油耗暂定筛查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0.15
  - 上限：1.8
  - 单位：L/engine-hour
  - 基准：50–125 cm³ 学员摩托车在受监督低速练习中的每个实际发动机运转小时。暂定 0.15–1.8 L/h 覆盖频繁怠速至反复启停工况。采集实测用油，教员、大排量、预热待机及无关用油另列。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

###### 获批场地训练车辆表计充电电力 （`offroad_charging_electricity`）

仅将实有电动车充电归属获批场地环节。真实共用充电在环节间分配，避免场地电表重复核算充电。

- 选定流：获批场地训练车辆表计充电电力
- 流属性/单位：能量 / kWh
- 数量规则：按 `cp_fleet_energy` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_fleet_energy`
- 来源：`dvsa-atb-course-delivery`, `dvsa-atb-practice-sites`, `eu-pef-2021`
- 数量范围：场内充电时段分配核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：混合用车充电区间内可归属场内训练车辆的充电电量除以同一充电电路和区间所有车辆的独立计量交流充电电量。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

#### 输出

##### 产品流

###### 关联 CBT 获批场地训练进度记录 （`linked_offroad_completion_record`）

规定阶段合格完成后，将实际非道路教学及课内进度记录传递一次。

- 选定流：关联 CBT 获批场地训练进度记录
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_offroad` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_offroad`
- 来源：`dvsa-atb-practice-sites`, `dvsa-atb-course-delivery`

##### 基本流

###### 获批场地训练燃烧排放至空气的化石二氧化碳 （`offroad_tailpipe_fossil_co2`）

仅在经证汽油车阶段有有效实测或来源支持的匹配燃烧量时分列。外供过程已含此排放时消除重叠。 排放至空气且未细分分区时，采用所列流。项目证据能明确空气分区时，匹配该分区的天工流。该标识专用于以 kg 计直接排放至未细分空气的化石二氧化碳（ILCD 1.3.4）。若实证支持更具体受纳区，应选相容流并区分生物源组分。所选服务已涵盖直接排放时不得重复计入。

- 选定流：二氧化碳（化石源） `08a91e70-3ddc-11dd-923d-0050c2490048`
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_tailpipe` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_tailpipe`
- 来源：`dvsa-atb-course-delivery`, `eu-pef-2021`
- 数量范围：获批场地纯化石汽油完全燃烧因子暂定筛查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：2.2
  - 上限：2.55
  - 单位：kg CO2/L
  - 基准：每实测升未混合生物组分的纯化石车用汽油，暂按密度 0.72–0.78 kg/L、碳质量分数 0.84–0.88 并假定完全氧化。按暂定参数对端点计算：0.72 × 0.84 × 44/12 = 2.2176，0.78 × 0.88 × 44/12 = 2.5168 kg CO₂/L。将这两个计算端点向外扩为 2.2–2.55 kg CO₂/L 的暂定筛查区间。按实际油品组分及工况采用经核实的专用因子或实测值。
  - 基准类型：燃料清单（`fuel_inventory`）
  - 证据类型：推理估算（`reasoned_estimate`）

### 过程：后续理论与监督道路教学（`cbt_road_stage`）

#### 输入

##### 产品流

###### 关联 CBT 获批场地训练进度记录 （`received_offroad_completion_record`）

核对后续教学前，将获批场地教学记录匹配同一学员与课程轮次。

- 选定流：关联 CBT 获批场地训练进度记录
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_offroad` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_offroad`
- 来源：`dvsa-atb-practice-sites`, `dvsa-atb-course-delivery`

###### 监督道路教学耗用无铅车用汽油 （`road_petrol`）

使用道路教学实有燃料，与场地用量、其他行驶或通勤分开。核对实际混合等级和用量。该体积标识用于已核实的使用点无铅车用汽油。关联清单要求使用 m3 时，按 1 L = 0.001 m3 换算实测升数。记录实际燃料掺混及供应过程，供应和直接燃烧按覆盖边界各计一次。

- 选定流：汽油 `1611d42e-3a3f-46ff-b994-466fa33ca65d`
- 流属性/单位：体积 / L
- 数量规则：按 `cp_fleet_energy` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_fleet_energy`
- 来源：`dvsa-atb-course-delivery`, `eu-pef-2021`
- 数量范围：小型汽油摩托车道路工况油耗暂定筛查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：2
  - 上限：7
  - 单位：L/100 vehicle-km
  - 基准：50–125 cm³ 学员摩托车在常规单人骑行或受监督启停训练中的每实测 100 道路车辆公里。以每公里 0.02–0.07 L 作为初步宽范围筛查，另列长时间原地运转及其他摩托车类型。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

###### 归属监督道路教学车辆的表计充电电力 （`road_charging_electricity`）

真实电动道路训练采用可归属实测充电及已定义的车辆供电范围。区分电池能量、源侧计量及充电范围内有据损失。

- 选定流：归属监督道路教学车辆的表计充电电力
- 流属性/单位：能量 / kWh
- 数量规则：按 `cp_fleet_energy` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_fleet_energy`
- 来源：`dvsa-atb-course-delivery`, `eu-pef-2021`

#### 输出

##### 产品流

###### 有据确认的 CBT 全课完成记录 （`attested_full_course_complete`）

移交首次签发原件所用的各环节合格确认、各学员 Element E 实际道路骑行时间及教员匿名关联记录。到课记录与培训完成状态分开。

- 选定流：有据确认的 CBT 全课完成记录
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_road` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_road`
- 来源：`dvsa-atb-course-delivery`, `dvsa-atb-dl196`

##### 基本流

###### 监督道路教学燃烧排放至空气的化石二氧化碳 （`road_tailpipe_fossil_co2`）

实际道路实训燃料排放按范围确定的车辆记录仅归一次。实质其他污染物或生物基碳流单独取证识别。 排放至空气且未细分分区时，采用所列流。项目证据能明确空气分区时，匹配该分区的天工流。该标识专用于以 kg 计直接排放至未细分空气的化石二氧化碳（ILCD 1.3.4）。若实证支持更具体受纳区，应选相容流并区分生物源组分。所选服务已涵盖直接排放时不得重复计入。

- 选定流：二氧化碳（化石源） `08a91e70-3ddc-11dd-923d-0050c2490048`
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_tailpipe` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_tailpipe`
- 来源：`dvsa-atb-course-delivery`, `eu-pef-2021`
- 数量范围：道路阶段纯化石汽油完全燃烧因子暂定筛查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：2.2
  - 上限：2.55
  - 单位：kg CO2/L
  - 基准：每实测升未混合生物组分的纯化石车用汽油，暂按密度 0.72–0.78 kg/L、碳质量分数 0.84–0.88 并假定完全氧化。按暂定参数对端点计算：0.72 × 0.84 × 44/12 = 2.2176，0.78 × 0.88 × 44/12 = 2.5168 kg CO₂/L。将这两个计算端点向外扩为 2.2–2.55 kg CO₂/L 的暂定筛查区间。按实际油品组分及工况采用经核实的专用因子或实测值。
  - 基准类型：燃料清单（`fuel_inventory`）
  - 证据类型：推理估算（`reasoned_estimate`）

### 过程：首次有效 DL196 原件签发（`cbt_issue_original`）

#### 输入

##### 产品流

###### 有据确认的 CBT 全课完成记录 （`received_full_course_complete`）

将该轮课程的合格确认及 Element E 教员与已填写并签署的首份有效原件匹配。

- 选定流：有据确认的 CBT 全课完成记录
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_road` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_road`
- 来源：`dvsa-atb-course-delivery`, `dvsa-atb-dl196`

###### DVSA 受控 DL196 纸质表单套 （`unused_dl196_controlled_form_set`）

实测实际耗用的表单库存，按其相应范围含有据发出、留存及废票材料。研究按实际联数和纸张属性采集，不用固定联数倍数。

- 选定流：DVSA 受控 DL196 纸质表单套
- 流属性/单位：数量 / form-set
- 数量规则：按 `cp_certificate` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_certificate`
- 来源：`dvsa-atb-dl196`, `eu-pef-2021`

###### 纸质发证用黑色文书墨水 （`certificate_record_ink`）

仅在实有且分立供应时计原件签发实际耗用墨水质量。区分预印耗材与实际填写墨水边界。

- 选定流：纸质发证用黑色文书墨水
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_media` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`dvsa-atb-dl196`, `eu-pef-2021`

#### 输出

##### 产品流

###### 完成大不列颠摩托车强制基础训练并首次签发 DL196 原件的一人次课程 （`first_valid_dl196_for_course`）

核实时长与签署人后，在首份有效 DL196 原件签发时记录一轮已核实的学员课程。核对所有有据场次。另行完成全课的重修有其独立有效原件；同课复本关联原案且无新产出。

- 选定流：完成大不列颠摩托车强制基础训练并首次签发 DL196 原件的一人次课程
- 流属性/单位：数量 / 件
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_certificate`
- 来源：`dvsa-atb-course-delivery`, `dvsa-atb-dl196`, `dvsa-cbt-consultation-2026`

### 过程：课程专用介质及共享支持服务（`cbt_shared_support`）

#### 输入

##### 产品流

###### CBT 外购教室占用服务 （`physical_classroom_service`）

独立外供时按实交场所服务实录教室占用，采用面积时间且匹配已含公用能源或家具。跨阶段教室实训只核算该池一次。

- 选定流：CBT 外购教室占用服务
- 流属性/单位：面积时间 / m²·h
- 数量规则：按 `cp_venue` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_venue`
- 来源：`dvsa-atb-course-delivery`, `eu-pef-2021`

###### 外供获批室外实践场地占用 （`approved_training_site_service`）

采用获批训练区实有占用和已核租赁面积时间。区分租用表面与自有场地资本及无关共用活动。

- 选定流：外供获批室外实践场地占用
- 流属性/单位：面积时间 / m²·h
- 数量规则：按 `cp_venue` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_venue`
- 来源：`dvsa-atb-practice-sites`, `eu-pef-2021`

###### 教室或场地支持用的非充电表计电网电力 （`cbt_room_grid_power`）

按室内及场地表计归属实际支持用电。实有车辆充电和已采购场地服务另记并消重。

- 选定流：教室或场地支持用的非充电表计电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 `cp_venue` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_venue`
- 来源：`dvsa-atb-practice-sites`, `eu-pef-2021`
- 数量范围：场馆非充电电表对账核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：共用场馆电路内分给 CBT 教室及场地辅助作业的电量除以同期间独立实测电路总量扣除另行实测训练充电及其他不重叠直接负荷。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 汽油训练摩托车资产 （`petrol_training_motorcycle_asset`）

按实有合格实训使用归属汽油车生产及分立寿命阶段。注明摩托或轻便摩托类型，区分教员、学员及自有租用外供边界，不重复打包阶段。

- 选定流：汽油训练摩托车资产
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_assets` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`dvsa-atb-course-delivery`, `eu-pef-2021`
- 数量范围：汽油训练车寿命用量核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：vehicle-hour/vehicle-hour
  - 基准：观测资产分给此课程群体的合格汽油车实际运行小时除以同一资产全部角色和其他用途的正全寿命运行小时。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 电池电动训练摩托车资产 （`electric_training_motorcycle_asset`）

采用实测分立电动车制造或寿命阶段份额，核清制造商或供方是否含动力电池。不重复归属整车过程已含电池。

- 选定流：电池电动训练摩托车资产
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_assets` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`dvsa-atb-course-delivery`, `eu-pef-2021`

###### 经证车队的摩托车替换轮胎 （`separately_changed_training_tyre`）

替换轮胎制造及经证相关处理在与车队维护或车辆数据包分立时归属。采用实有寿命、实测车辆使用，不预设更换间隔。

- 选定流：经证车队的摩托车替换轮胎
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_assets` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`dvsa-atb-course-delivery`, `eu-pef-2021`

###### 实际训练车队保养用矿物发动机润滑油 （`mineral_engine_lubricant`）

经证材料及维保记录适用时计此原子润滑油。用实际更换量与相容保养期间，避免计入外供维护已打包耗材。

- 选定流：实际训练车队保养用矿物发动机润滑油
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_assets` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`dvsa-atb-course-delivery`, `eu-pef-2021`

###### 可重复使用摩托车训练头盔 （`cbt_training_helmet`）

按机构、教员或学员所有情形分开计实际课用。对各分立证实头盔只分配有据课用占完整寿命的份额。

- 选定流：可重复使用摩托车训练头盔
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_gear` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_gear`
- 来源：`dvsa-atb-course-delivery`, `eu-pef-2021`

###### 可重复使用摩托训练防护夹克 （`cbt_training_protective_jacket`）

按实有课堂服装用量及完整共用寿命归属，实有分立清洁或处置另计。不得推定每人租装。

- 选定流：可重复使用摩托训练防护夹克
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_gear` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_gear`
- 来源：`dvsa-atb-course-delivery`, `eu-pef-2021`
- 数量范围：防护服全寿命佩戴量核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：wear-hour/wear-hour
  - 基准：指定防护服的课程合格实佩小时除以同一防护服含其他租用及私人使用的有据正全寿命实佩小时。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 教学对讲耳机资产 （`cbt_helmet_headset`）

采用实有师生耳机作业及互斥设备寿命或供应范围。充电未打包含入且有实证时分列。

- 选定流：教学对讲耳机资产
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_gear` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_gear`
- 来源：`dvsa-atb-course-delivery`, `itu-l1410-2024`

###### 实有教学讲义用未涂布纸 （`printed_classroom_instruction_paper`）

采用供方有据实际打印或发出教学讲义及个案表单。DL196 受控表单套及外供已包含的纸分开。

- 选定流：实有教学讲义用未涂布纸
- 流属性/单位：数量 / 张
- 数量规则：按 `cp_media` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`dvsa-atb-course-delivery`, `dvsa-atb-dl196`, `eu-pef-2021`

###### 截至首发的托管课程文档存储 （`observed_course_record_hosted_storage`）

实际使用数字备课或同期记录时适用。采集实际占用容量和时长，不把数字佐证记录当首发证书原件。

- 选定流：截至首发的托管课程文档存储
- 流属性/单位：存储时间 / GB·h
- 数量规则：按 `cp_ict` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_ict`
- 来源：`dvsa-atb-dl196`, `itu-l1410-2024`

###### 沥青实践场地面层资产 （`cbt_site_asphalt_surface`）

仅对实有沥青面层归属另有凭证的自有或管理场地建设、维修阶段或替换。外租场地已含的资产负担不重复。

- 选定流：沥青实践场地面层资产
- 流属性/单位：面积 / m²
- 数量规则：按 `cp_venue` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_venue`
- 来源：`dvsa-atb-practice-sites`, `eu-pef-2021`

###### 分立受托获证 CBT 教员教学服务 （`commissioned_certified_instructor`）

仅当 ATB 下实有分立供方受托交付有据获准教学作业时采用。记录实交教学小时，不以金额核算，消除重叠场地设备或能源。

- 选定流：分立受托获证 CBT 教员教学服务
- 流属性/单位：时长 / instructor-hour
- 数量规则：按 `cp_provider` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_provider`
- 来源：`dvsa-atb-authorized-training`, `dvsa-atb-course-delivery`, `eu-pef-2021`

#### 输出

##### 废物流

###### 有据送回收的普通训练废纸 （`cbt_document_paper_recycling`）

实测实际废弃并交有据回收方的培训纸张。留存材料、其他废纸及未决处置分开。受控表单处置单独核对。

- 选定流：有据送回收的普通训练废纸
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_media` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`dvsa-atb-dl196`, `eu-pef-2021`
- 数量范围：普通课程纸张实物回收平衡核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kg/kg
  - 基准：有记录交付指定回收方的 CBT 普通纸干质量除以匹配时段的期初库存及新发用纸中确可废弃且纸种一致的 CBT 普通纸干质量。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 有据交处理的报废训练摩托车轮胎 （`cbt_retired_tyre_treatment`）

仅在车队支持或维护未包含时，将实测废轮胎质量归属有据实际处理。该标识用于接收设施已经收集、尚未处理的报废充气橡胶轮胎，按 kg 计量。核实该状态及实际处理方。关联废物处理清单未涵盖归属收运时才单列。

- 选定流：废旧轮胎 `f24cbd06-38a5-47ec-8f7a-748a52bf9a88`
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_assets` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`eu-pef-2021`
- 数量范围：报废轮胎批次交付对账核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kg/kg
  - 基准：处理设施入厂核实的合格报废训练轮胎批次质量除以排除非轮胎部件后，同一训练车队待交付报废轮胎批次相同状态的独立实测质量。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| subdivide_observed_delivery | 按教学阶段的师生职责 | 按实际课堂、获批场地、道路及原件签发环节细分资源池。直接标记独立监督车辆活动、可分配的共同教学及实有专用场地或文书投入。区分出借与承租及学员自带、ATB 自有。ATB 与外供同时记录同一交付时核对只计一次，披露各阶段主体。 | dvsa-atb-authorized-training, dvsa-atb-course-delivery, dvsa-atb-practice-sites, eu-pef-2021 |
| shared_physical_denominators | 小组教学、燃料及场地 | 对各共用池用相容物理因子，例如同一教员服务的实际学员小时、对实测能源使用相容车辆工作小时或有据可比里程，或实际场所占用面积时间。按同基准采全相关班组或期间，含其他课程和用途及相关空闲基础负荷。仅当实际暴露和服务相等且有实测时可数人数。不得用咨询数、驾照数或课程售价分摊。 | dvsa-atb-course-delivery, dvsa-atb-practice-sites, eu-pef-2021, itu-l1410-2024 |
| incomplete_course_cohort | 未完成及无产出作业的跨期衔接 | 按日期在案组台账记实际合格备课、未到课资源耗用、退课及未达标或未首发。可比闭案无产出实物作业保留于声明服务族分子。待办及多场次跨期衔接，产出不提前计。另有实证全课重修使用独立案系；早先未完成作业及纯补证不形成该轮额外产出或重复既有实物。 | dvsa-atb-course-delivery, dvsa-atb-dl196, dvsa-cbt-consultation-2026, eu-pef-2021 |
| asset_and_supplier_lifetimes | 车辆、场地、装备及 ICT 寿命 | 分立制造及相关维护、替换、报废均采用同一物理因子比较实有个案和完整有用寿命，适用时含非 CBT 及空闲使用。换件按实际可观察净耗、相应资产范围和另有凭证处置核算。租赁、车辆使用包或数据服务已含某阶段时不再重计其制造、能源或处置。 | dvsa-atb-practice-sites, eu-pef-2021, itu-l1410-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_entry | cbt_entry_theory | ATB 起始课程活动及学员轮次 | 匿名报名及教员作业台账 | 匿名学员和课程键、ATB 及教员资格、实有起始理论、教员备课及学员作业时间、日期、场次序号和状态 | 将首次可归属备课或报名与实有教学匹配同一独立轮次。跟踪退课及未发证开课，不推定完成。 | item; instructor-hour; learner-hour | 每个有据场次或事件，或匹配的实测区间 | 首次关联备课或报名至起始教课 | 获批培训机构及有据实有教学环境 | 每参考流 | 匿名轮次和供方教员权限及实测时间 |
| cp_offroad | cbt_approved_site_training | 获批场地教学及实际训练资源 | 获批场地、学员与设备时量台账 | 环节、场地批准、占用及实测时数、未完成或接续状态、师生车辆角色、实际训练用量及匹配组成 | 记录实有练习及达成环节，不录训练动作或线路细节。匹配各场次、实物因子及同轮接续，缺规定环节不计完成。 | item; vehicle-hour; km; m²·h | 每个有据场次或事件，或匹配的实测区间 | 获批场地教学期及同轮关联续训场次 | 实际经 DVSA 批准的实践场地类别 | 每参考流 | 批准及实有车辆场所使用记录 |
| cp_road | cbt_road_stage | 理论准备及实际监督道路教学 | 匹配道路教学活动及全环节完成台账 | 匿名学员课程键、教员键及其授权、适用手册版本、场次及独立组别标识、各组与每次成员或教员变更的实际起止时间、逐时段的实际人员名册及学员和教员角色、各学员 Element E 实际骑行时间、分列的理论及准备时间、车辆角色、实际距离和能源凭证、重复或未完成状态 | 将各环节合格完成与同一轮课程关联。加总各学员同轮各不重叠时段内经核实的 Element E 实际道路骑行时间，核实至少两小时。按每个实际时段核实每个独立小组由一名获授权教员负责且最多两名学员。两名教员带四名学员合为一组不合格。按学员课程及小组时段记录合规情况或证据缺口。场次或课程不合格、未完成或待核实，仍须按角色保留可归属的实物作业量。 | item; instructor-hour; learner-hour; vehicle-hour; km | 每个有据场次或事件，或匹配的实测区间 | 实际后续理论至实证全课合格 | 获准教学场景及广义道路使用类别 | 每参考流 | 各环节完成、各学员实际道路骑行时间，以及载有时段并将各学员与负责的获授权 Element E 教员关联的小组及成员记录 |
| cp_certificate | cbt_issue_original | DL196 首份原件及受控介质 | 匿名课程证书及受控表单库存台账 | 已完成课程键、实际首份原件和签发日、匿名 Element E 教员键、原件签署人键和权限、关联更正、供应套型、留存、作废、复本及处置状态 | 核实该轮 Element E 的获授权教员填写并签署了首份有效原件。独立五环节重修单列，补换、无效和复本表单关联原案。采用实际介质耗用，真实证书留在受保护案卷。 | item; form-set; sheet; kg | 每个有据场次或事件，或匹配的实测区间 | 首发作业及可归属原件介质寿命阶段 | ATB 和授权教员及有据上游表单供方 | 每参考流 | Element E 教员和首份原件签署人的匹配、有效签发及实际表单留存作废平衡 |
| cp_fleet_energy | cbt_shared_support | 分阶段实有车辆使用及能源 | 车辆角色用量、油箱平衡或充电表计 | 角色、车种质量类别、实际牌号配比或电力、实测里程和使用时数、分配环节、期初加注期末燃料、供电表计 kWh 及其测点、独立覆盖供方能源 | 先确定实有相容燃料或电量再归属阶段。标记场地和道路用量，区分师生车辆。共用充注按完整关联期核对，含界外及空闲使用。不仅凭距离或大纲时长推定耗用。 | L; kWh; km; vehicle-hour | 每个有据场次或事件，或匹配的实测区间 | 课堂内实训教学运行及相容测量区间 | 实有训练车队或独立经证外供车辆及能源 | 每参考流 | 匹配表计或物料收支、实际车辆类别并无阶段重复 |
| cp_tailpipe | cbt_shared_support | 实际课程车辆直接排放 | 实测燃料或排放研究及经证技术阶段覆盖 | 燃料种类、化石份额或适用系数资料、发动机与运行类别、实测合格 L 及单位或实测质量、阶段及供应过程覆盖、有证据支持的空气分区 | 采用实测或实际有效系数及单位支持的相容燃烧模型。该流 CO₂ 只含化石碳。适用时另列相关生物源或其他污染物及非尾气磨损。供方数据已包含的用车不重复。 | kg; L | 每个有据场次或事件，或匹配的实测区间 | 所代表实际运行期间及设备范围 | 训练场地或受监督道路使用，按大类 | 每参考流 | 实证测量或匹配因子，明确上游至运行及尾气范围 |
| cp_venue | cbt_shared_support | 教室、获批场地及用电 | 场所实物占用与计量记录 | 实际环境、相容面积及占用小时、非充电表计与声明分区、全部用户和空闲时间、分立业主或受托场地阶段及面层全寿命用量 | 直接实测或分配实有面积时间及相容能耗池。分开充电能源和打包场地，实有面层资本阶段纳入时另归。课程要求的最低量不得用作实际实物量。 | m²·h; m²; kWh | 每个有据场次或事件，或匹配的实测区间 | 实有场地占用、关联表计区间及资产有据有用寿命区间 | 实有获批场所、教室和有据供方 | 每参考流 | 实物表计或占用量、有效全用户基准及场地授权 |
| cp_assets | cbt_shared_support | 车辆、电池范围、轮胎及实有维保 | 资产清单、使用维保及报废记录 | 真实车种及角色、合格车辆小时或里程、全寿命与全部使用、电池覆盖、轮胎或润滑油更换量、实有处置及供方范围 | 按实测或有据寿命作业及完整物理因子分配分立制造、维护和报废。匹配全部师生车辆资源。核对分立更换件及运行能源和已含外供过程。 | item; vehicle-hour; km; kg | 每个有据场次或事件，或匹配的实测区间 | 实有课用及对应全寿命使用维保处置区间 | 实际 ATB 车队、独立供方或个人自有实训车辆 | 每参考流 | 资产阶段、寿命用量、完整分母及实有处置凭证 |
| cp_gear | cbt_shared_support | 个人及外供教学装备 | 设备清单及实测角色用量 | 头盔、衣物或通信设备类别、所有人供方、实测穿戴或设备小时或装备场次、全寿命全用户作业量、维护处置范围 | 记录实有使用，分开 ATB 自有、学员自带及租赁服务范围。分立制造、实有维护及最终处理在全寿命仅分配一次。单列未用装备，不假定采购。 | item; use-hour; gear-session | 每个有据场次或事件，或匹配的实测区间 | 实测课用与实际或有据可比全寿命 | 实有供方、学员和租赁装备用途 | 每参考流 | 用量与所有权凭证及互斥服务和实有工作周期 |
| cp_media | cbt_shared_support | 实有纸张、文书耗材及处置 | 领用存货、打印及废物去向台账 | 实有介质种类及大小克重、墨水、可用作废投入、留存交付退回废弃单位、有据接收方及已含外供 | 实际纸张或质量与表单套、完成产出分立核对。废弃时认定废物，有据实际回收方时才记回收。其他处理或未决去向分列。 | sheet; kg | 每个有据场次或事件，或匹配的实测区间 | 备课至首发及分配另列的原材料处置 | ATB、有据供方及处置范围内接收方 | 每参考流 | 实测纸墨和库存或实际去向凭证 |
| cp_ict | cbt_shared_support | 实测课程记录 IT 阶段 | 实测存储时间及披露供方阶段 | 首发前实测记录存储 GB 及历时、运行时间及匹配期间地区、供方硬件或能源边界及全用户范围 | 仅一次计实际关联课程的记录存储占用。保持辅助数字记录与已签发原件的边界。不假设具体供方、设备配置或事后留存及重发作业。 | GB·h; h | 每个有据场次或事件，或匹配的实测区间 | 实有支持记录存储至首份有效签发 | ATB 或有据外供记录服务方 | 每参考流 | 实测作业量及独立披露供方范围 |
| cp_provider | cbt_shared_support | 实有分立受托获证教员教学 | 供方范围和实交教学作业台账 | 获证教员角色、授权作业凭证、匹配教员小时与实际学员群、先前约定含入的设备场所能源阶段 | 将实际教员服务时间关联实测课程阶段。共用采用实际全组工作量，扣除已通过 ATB 或场地记录核算的组成。供方范围无法分立时记录为未决。 | instructor-hour; learner-hour | 每个经证独立服务场次或实测区间 | 首份原件前实有合格课程内教学 | ATB 及适用时受托教员供方 | 每参考流 | 实有交付凭证、教员认证及无重叠阶段覆盖 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_matched_course_issue | 完成的学员课程轮次 | N = 案组内经核实合格的独立学员课程键数。对每个键核实各必修环节合格完成、按所引手册版本至少两小时 Element E 实际道路骑行、每一骑行时段符合独立小组规定，以及相应获授权 Element E 教员填写和签署首份有效 DL196 原件。逐时段核实每个独立小组由一名获授权教员负责且最多两名学员。四名学员和两名教员混合成一组骑行不合格。不合格、未完成或未核实的轮次不计入 N，清单仍保留其可归属作业量。经核实另行完整完成的重修可以计入。将续课和追加文书关联同一轮课程。 | 匿名学员课程键及各环节完成记录、适用 DVSA 手册版本、不重叠的实际骑行时段及逐学员时长、独立组别标识及带时间的学员或教员变更记录、逐时段学员及获授权教员名册、相应签署人与首份有效原件签发记录 | 合格 CBT 原课程产出件数 | dvsa-atb-course-delivery, dvsa-atb-dl196, dvsa-cbt-consultation-2026 |
| fuel_charge_and_direct_emissions | 相容实有车辆能源及排放 | 在同一车辆及同燃料牌号期间，实物耗用 = 期初燃料 + 有据注入 − 期末燃料 − 已分列转出。实测量在合格场地和道路与其他用途间只分一次，未解损耗分列。充电归属始自声明测点，核对分配充电、非教学用量、损耗和共有非充电负荷。缺直接质量实测时，化石 CO₂ = 合格实有燃烧燃料 × 相容范围内经证化石 CO₂ 系数。研究不能证实的实质中间量或其他排放保留未决。 | 油箱数据、表计能量、各角色阶段量、燃料属性和实有因子或实测范围 | 按训练环境和角色的合格车辆能源及分立直接排放量 | dvsa-atb-course-delivery, eu-pef-2021 |
| certificate_media_balance | 实有受控与普通表单介质 | 同介质期初未用库存 + 外部实收 = 期末未用库存 + 净领用 + 披露差额。净领用与实际交付、留存、在用或废弃联份对应且不重复。仅在退回未用介质实际返库且先前已记领用时冲回。条件有据时纸张千克量 = 实测张数 × 实证每张平方米 × 克重 / 1000。表单套数与培训完成件数独立。 | 实物介质及联份库存、实有耗用及有据处置 | 物料平衡及适用的未决介质量 | dvsa-atb-dl196, eu-pef-2021 |
| allocate_actual_and_lifetime_shares | 匹配场地、教学、供方及资产阶段 | 归属流量 = 分立实测池或寿命阶段量 × 合格物理作业 / 所有用途相容作业总量。例行流用同区间实物活动，资产阶段用全寿命。逐互斥期间计实有 m² × 占用 h 或 GB × 占用 h。明确物理池界外组成，核对未决余量后再视为可分配。 | 相容完整群组或寿命量、匹配角色地区期间及真实资源量 | 具唯一角色或阶段归属的数量 | dvsa-atb-practice-sites, dvsa-atb-course-delivery, eu-pef-2021, itu-l1410-2024 |
| cohort_use_bridge | 无产出和多场次活动 | 在每个相容单位及范围，已闭案组用量 = 期初在办作业 + 实有新发生作业 − 期末在办作业。合格无产出作业留在终结案组分子。既往可追踪课用仅归属一次，不能把已合格课程的纯补证作业挪至独立有效重修。 | 实物量及分期同轮或经证另轮状态 | 案组相容可归属实物投入 | dvsa-atb-course-delivery, dvsa-atb-dl196, eu-pef-2021 |
| normalize_per_trainee_course | 每参考课程及原件 | 逐流算每完成轮次实物量 = （核对后直接实物量 + 无重叠分配量）/ N。要求 N 为正且所声明用车或充电、场地、车辆级别角色及共享资源配置实质覆盖完整。参考量固定一件。不用项目层完成或重复比例作转换系数。 | 实测共同及直接资源与经证合格产出分母 | 每原合格课程完成可归属的分立流 | dvsa-atb-course-delivery, dvsa-atb-dl196, dvsa-cbt-consultation-2026, eu-pef-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_completed_course | 独立学员轮次及首份有效凭证 | 核实获批机构及全部规定环节均合格完成。对 Element E 实际道路骑行，核对每名学员的实际骑行时长达到适用门槛，并逐骑行时段核实独立组别、名册、授权及时间。每组由一名获授权教员负责，最多两名学员。四名学员和两名教员合为一组骑行不合格。核对获授权 Element E 教员与首份有效原件签名。将缺证记录为未决，不合格或未核实轮次不计入 N，仍保留其可归属实物作业量。保留适用手册版本，以课程案系区分完整重修、中断接续及复本。 | 匿名课程完成及适用手册版本、实际骑行时长、独立组别及骑行时段标识与名册和教员授权、首份原件签名关联凭证 |
| quality_practical_energy | 实有车辆和场所资源特性 | 采用实际车型、燃料充电、任务、供方及获批场地阶段。实测值、有据零、不适用和未决量分列。实测或记录师生分立作业；不从法规或咨询导出标准距离、能源、联数、材料及耗时。 | 具日期表计、库存、作业量或来源凭证及供方边界数据 |
| quality_consultation_limit | 发生佐证与候选版本 | 咨询引用内部 DL196 回报，报告 2023 年 3 月至 2025 年 3 月有 77,000 名学员重修。报告层声明与实有合格课程产出分开，不用提议修订现行条件。文载比例和证书总量不能形成研究系数或经独立核验案组。 | 议题 6、脚注 7、适用手册及实际匿名 ATB 记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_reference_gate | ATB 课程和原始证书 | 核实一名学员在获批 ATB 完成一轮独立且各环节合格的课程。按 DVSA ATB 手册第 4.6 和 4.12 节核查该学员 Element E 至少两小时实际道路骑行。逐骑行时段核实独立组别标识、时间、实际学员及负责的获授权教员。每一独立小组限一名教员负责最多两名学员。四名学员和两名教员合成一组骑行，即使总人数比为 2:1，也不合格。按第 5.10 节核实获授权的 Element E 教员完成课程签署及首份有效 DL196 原件的签名。时长、小组独立性、组员或教员归属、小组规模或签署人缺少证据时，待核实后方可计入 N。不合格课程不计入 N，仍须在清单中保留不合格、未完成和待核实课程的可归属作业量。重修须另行完成全课并有独立首份原件。 | dvsa-atb-authorized-training, dvsa-atb-course-delivery, dvsa-atb-dl196 |
| validate_stage_and_scope | 训练资源及分立监管服务 | 匹配三处内部记录传递及实际起始、实训、道路教学、受控首发和可归属支持。核实监督教学与正式驾照考试或签发及独立休闲练习的区别。核实师生实车、场所和外供服务，不要求道路课操作细节。 | unsd-cpc3-2025, dvsa-atb-authorized-training, dvsa-atb-course-delivery, dvsa-atb-practice-sites, dvsa-atb-dl196 |
| validate_physical_pools | 实测资产、运行、纸及排放 | 核对按角色实测燃料、充电及表计、化学品级及阶段排放、实有纸张库存和去向、道路车辆资产及装备范围。审查相容全用途与全寿命物理分母，消除供方、表计与使用阶段重叠。注明须采集的实质未决流。 | dvsa-atb-course-delivery, dvsa-atb-dl196, eu-pef-2021, itu-l1410-2024 |
| validate_reported_repeats | 历史全国报告及研究群 | 核对咨询议题 6 原件、脚注 7、期间及其报告学员口径。文载比率和证书量不能用于更窄分母或个案负荷。实有未达标、在办、接续及独立重修各状态核对，实际合格签发前不形成参考件。 | dvsa-cbt-consultation-2026, dvsa-atb-course-delivery, dvsa-atb-dl196 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 在相当的获批培训交付下游研究中，采用每名学员独立完成大不列颠 CBT 课程并获签首份有效 DL196 原件的环境清单。 |
| allowed_use | 核对适用 DVSA 手册版本、纳入范围的 ATB 案组、道路和场地教学、全课完成及原件首发证据，以及实测车辆、场所和供应边界。 |
| excluded_use | 骑行操作指导、独立考试、驾照签发、个人骑行、非大不列颠项目、未重训补证或外推至 92919 全类 |
| required_metadata | 课程及教员适格、个案时期规则及路径、已完成轮次及首份有效原件、供方、资源特点和相容分配分母 |
| required_quality_disclosure | 声明实测车辆能源环节角色及完整性、供方或学员边界、实物量缺口及无产出、补件、重训处理 |
| update_trigger | 获准课程范围、签发权限、DL196 流程、车队场地能源技术生效变更，或实质新首发及清单证据 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 冻结联合国原件 PDF 第 505 页。CPC 3.0 92919 明列摩托车驾照培训，区别 92912 休闲运动教学。 |
| dvsa-atb-authorized-training | official_guidance | https://www.gov.uk/guidance/running-a-motorcycle-approved-training-body-atb/1-introduction | DVSA ATB 手册第 1 章引言。CBT 由获授权摩托车 ATB 的相应获证教员交付；供方与监管边界。 |
| dvsa-atb-practice-sites | official_guidance | https://www.gov.uk/guidance/running-a-motorcycle-approved-training-body-atb/3-getting-your-site-approved-for-compulsory-basic-training-cbt | DVSA ATB 手册第 3 章 3.1 节及实践场地审批上下文。实际实物面积和活动须研究现场观察。 |
| dvsa-atb-course-delivery | official_guidance | https://www.gov.uk/guidance/running-a-motorcycle-approved-training-body-atb/4-providing-compulsory-basic-training-cbt-courses | DVSA ATB 手册第 4 章第 4.4–4.7 和 4.12 节。五个必修环节，Element E 每名学员至少两小时实际道路骑行训练，曾受训者同样适用。实物清单采用实测作业量。第 4.12 节另要求 Element E 分为独立小组，每组由一名教员指导最多两名学员。四名学员和两名教员不能合成一组。 |
| dvsa-atb-dl196 | official_guidance | https://www.gov.uk/guidance/running-a-motorcycle-approved-training-body-atb/5-certificates-of-completion-dl196s | DVSA ATB 手册第 5 章第 5.1、5.3–5.10 和 5.16–5.19 节。第 5.10 节要求 Element E 教员填写及签署原件。采用实有受控表单发放、存货、留存联及复本状态。 |
| dvsa-cbt-consultation-2026 | official_guidance | https://www.gov.uk/government/consultations/improving-moped-and-motorcycle-training-testing-and-licensing/improving-moped-and-motorcycle-training-testing-and-licensing | 2026 年政府咨询议题 6 及脚注 7。按内部 DL196 回报，出版文本报告 2023 年 3 月至 2025 年 3 月有 77,000 名学员重修 CBT。不采用附带的比例与证书量。 |
| eu-pef-2021 | standard | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 建议 2021/2279 更正版附件 I 第 3.2.1、4.4.3–4.4.4 和 4.5 节。服务单位、运输与资本边界和物理分配；不导入实际课程量。 |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410 2024 年 11 月第 7.2.3.5 和 7.3.3.9 节。仅用 ICT 设备、服务和供方范围，不规定 ATB 设备或默认量。 |
