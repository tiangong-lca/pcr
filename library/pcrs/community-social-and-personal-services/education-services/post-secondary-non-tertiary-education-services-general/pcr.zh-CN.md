---
pcr_id: pcr.community-social-and-personal-services.education-services.post-secondary-non-tertiary-education-services-general
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 苏黎世 KME 两学期全日制 Passerelle 课程

## 1. 范围与适用性

本规则适用于苏黎世州立成人高中（KME）在 Riesbach BiZE 完整交付的全日制两学期 Passerelle 项目，含经瑞士高中毕业资格委员会（SMK）认可的校内补充考试。项目在学员取得认可的职业或专业方向高中毕业资格后培养普通学术能力。OECD、Eurostat 与联合国教科文组织统计研究所联合发布的操作手册明确将瑞士 Passerelle 列为 ISCED-P 444。OECD 2025 年资料也确认其属中学后非高等普通教育。该项目是 CPC 3.0 子类 92410 的较窄路径。

KME 公布八门必修学科、有组织的授课、自组织学习及自主研习课程内容，最后实施校内终期考核。KME 关于 2026 年 9 月 4 日活动的报道记载 78 人报名、75 人开课、45 人成功毕业。这些数据证实项目发生并展示不同参与状态，无法确定实际获得完整路径的学员人数。须核实实际交付课表、队列教学大纲、学习支持安排及考试版本。学校手册和网站所列示例课时总量不同。校方所述约一半内容通过自学完成是课程内容比例，不能固定换算为时间、居家份额或数字资源用量。

纳入实际授课、包括获支持的自组织学习在内的必需课程研习和可归属的重要校外学习资源，以及预备项目结束时的校内考核。排除单独的联邦集中考试、仅备考服务、私人辅导及独立提供的外部考试或重考。共址的成人普通高中毕业课程、PHZH 预备课程、技术和职业项目、先前资质、大学教学及后续录取均在该路径之外。选修活动、校园餐饮或休闲活动只有经证实属于声明路径的必需部分且供给资源可单列时才纳入。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.post-secondary-non-tertiary-education-services-general` |
| classification_refs | CPC 3.0 92410，较窄的苏黎世 KME 全日制 Passerelle ISCED-P 444 路径 |
| covered_products | 完整的 KME 两学期普通 Passerelle，含授课、必需自主学习和校内考核 |
| excluded_products | 先前中等教育、其他 ISCED 4 项目、高等教育及独立集中考试、私人考试或重考服务 |
| representative_product | 向一名学员完整交付正式普通 Passerelle 路径 |
| production_route | Riesbach 校园授课、与课程关联的自主学习及校内笔试和口试 |
| market_state | 已交付的中学后非高等普通教育 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付声明的 KME 两学期学术课程及与课程关联的必需自主学习，直至校内补充考试 |
| How much | 向一名符合入学资格的学员完整交付一条路径 |
| How well | 依据实际交付的学科及学习支持证据、学员两学期参与情况、以及参加规定校内考核的记录。成绩和发证状态单独记录。 |
| How long or cycle | 一个实际队列周期，覆盖两学期、可归属的准备及中断，并至校内考核交付及项目专属阅卷和成绩管理后收尾 |
| reference_flow_link | `delivered_passerelle` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 完整交付的苏黎世 KME Passerelle 路径 |
| 参考流属性 | 物品数量（Number of items） `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品单位组（Units of items） `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 供方与场所, 入学资格依据及 ISCED-P 444 范围, 队列及获准课程大纲, 实际授课和自主学习模式, 校内考试及等效安排, 学员参与与日历证据, 必需校外学习覆盖, 计量基础设施及供热边界, 分配和生命周期处理, 缺口及不确定性 |

计数单位“件”对应所引单位组的原生标签 Item(s)。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_delivered_pathway` | 符合条件的学员和集成考核 | 物品数量（Number of items） | 件 | 核实实际提供且学员实际参加的必修授课、必需课程研习和规定校内考核，完整覆盖该路径后，每名符合条件学员最多计一次。证据可包括实际课堂记录、学习成果或支持记录和考试名单。记录获准的等效安排及中断、延期或重复参与。计数取决于实际交付和参与，与成绩或获证无关。 |
| `separate_study_modes` | 面授、SOL 及必需自主研习 | 时间 | min | 按学科、学员和学习地点采用实际活动时段。区分有监督授课、自组织学习（SOL）、其他必需自主研习及独立外购教学。混合活动和重叠学科在同一学员时间轴只计一次，各实物资源的使用时间分别追踪。可用证据证明实际自主学习支持和可归属参与，无需将每分钟视为有监督教学。 |
| `measure_energy_at_delivery` | 校园及校外能源 | 能量 | kWh | 交付热量和电网电力分开记录。区分教室、媒体阅览室、校外设备及供方和学校的计量负荷。无法直接计量时，以观察到的工作周期及经核实充电时段估算特定设备能耗，并披露估计覆盖范围。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 核实先前入学资质及 KME 实际队列、预备课程模式和集成校内考试。 |
| starting_condition_role | 追溯归属的教学准备、课表及实际交付、自主学习支持和可归属校外活动，以及校内考核的准备、实施、阅卷和收尾。 |
| product_classification_scope | 面向持有符合条件的先前学历者的瑞士普通 Passerelle，属 ISCED-P 444。包括课程授课、研习及校内考核。入学须持有符合条件的职业方向或专业方向高中毕业资格，其中任一种均可。取得该先前学历的过程在本路径清单边界之外。 |
| recursive_input_rule | 获取与学习材料、纸张、设备、电力、交付热量、客运及处理相匹配的上游数据。外购托管、供热或考务数据集若已覆盖运行及资本品，仅将其余有证据的前景过程另列。 |
| upstream_dataset_requirement | 按形态和路线匹配实物物资及废物，按时段和计量点匹配苏黎世电网和 Seefeld 边界，按观察的地域匹配家庭电力，并按实际技术和使用基础匹配设备或承运服务。 |
| disclosure | 披露学员及课程范围、分配的阶段负担、实际考核制度、使用场址、家庭及设施各自贡献、覆盖和估计，以及路线特定资产和废物假设。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `bound_kme_education` | 授课及必需自主研习 | 按实际活动及场址追踪八门必修学科、准备、实际授课、正式 SOL、任务反馈和必需自主研习。区分日常家庭活动、选修学习和 BiZE 其他项目。确定媒体阅览室、小组空间和学习设备的实际使用。科学学科名称或考务表本身不能证实实验活动。 | `kme-passerelle-programme`, `kme-passerelle-brochure`, `kme-riesbach` |
| `bound_household_study` | 校外学习及出行 | 纳入实测或有依据估计的校外必需学习个人设备、必需打印或书籍，以及专用照明或空调供暖的增量。区分住宅日常基荷。对必须到场授课或考核，纳入实际观察并可归属的学员出行，区分与无关活动复用的行程段。若仍缺重要必需校外交换，校方清单应披露为部分清单。 | `kme-passerelle-programme`, `kme-riesbach`, `kme-byod-policy` |
| `bound_internal_assessment` | 认可的 KME 校内考试 | 纳入经认可的完整校内考试的实际准备、笔试和口试实施、监考场地、考试文档、阅卷和成绩管理。查实所用指南和实际队列记录。排除 SMK 集中考试及其完全自学路径、独立外购或不归属本路径的重考和后续大学教育。 | `sbfi-internal-schools`, `sbfi-passerelle-routes`, `sbfi-2023-guidelines` |
| `bound_riesbach_heat` | Riesbach 租用或共享设施及区域供热 | 记录经核实的队列实用场地、供方计量点和建筑分区。州政府记载 BiZE 接入 Seefeld 区域供热于 2024 年 11 月验收。设于该建筑群的 ewz 能源站也服务外部用热者。按交付边界建模区域供热，处理可独立归属的现场服务。供热数据集已含网络电力和基础设施时，从学校专属总量剔除这些项目。核实实际供热、备用热源及时间。拟建 Militärkaserne 设施不用于描述 Riesbach 队列。 | `zuerich-bize-contract`, `zuerich-bize-connection`, `eb-zuerich-district-plant`, `zuerich-future-bize` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `course_delivery` | Passerelle 授课及学员实际路径 | required |  | 记录实际授课及必需的有支持交付，核对两学期和终期考试中的学员。 | 1 件 |
| `curricular_study` | 课程安排的自组织学习及必需自主学习 | required |  | 区分校内及校外研习，将资源量与有凭证的贡献匹配。 | 每参考流 |
| `school_assessment` | 集成 KME 校内笔试及口试 | required |  | 采集实际考试活动、共享人员及场地、阅卷和成绩处理。 | 每参考流 |
| `bize_site` | Riesbach 场所、公用设施及校方数字资源 | required |  | 电力和交付热量分别计量，建模实际学习分区、用水及设施。 | 每参考流 |
| `learner_travel` | 必需出勤出行 | conditional | 纳入有记录、可归属必需出勤的重要实际行程。 | 采集出行路段及乘员，按交通方式匹配项目行程。 | 每参考流 |
| `learning_assets` | 共享和个人资产的完整服务寿命 | conditional | 在有凭证的研究资本品边界内纳入相关且重要的资产阶段。 | 覆盖所有用户和活动的制造、维护、更换与寿命结束。 | 每参考流 |

### 过程：Passerelle 授课及学员实际路径（`course_delivery`）

#### 输入

##### 产品流

###### Passerelle 授课用非涂布办公复印纸（`programme_paper`）

归属实际打印、课堂讲义、备课及取消或重复课时的打印量。考务复印与学员个人打印分开。该质量流适用于纸厂出厂的非涂布打印纸或复印纸。若所选数据集止于纸厂且其他环节尚未计入配送，另计实际场址配送。

- 选定流：复印纸 `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_teaching_stock`
- 来源：`kme-passerelle-programme`, `kme-passerelle-brochure`

#### 输出

##### 产品流

###### 完整交付的苏黎世 KME Passerelle 路径（`delivered_passerelle`）

声明队列的课程学习及校内考核参与记录匹配后，每条完整交付计一件。发证及录取单独报告。

- 选定流：完整交付的苏黎世 KME Passerelle 路径
- 流属性/单位：物品数量 / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`collect_pathway`
- 来源：`oecd-isced-p444`, `kme-passerelle-programme`, `kme-2026-cohort`, `sbfi-internal-schools`

##### 废物流

###### Passerelle 授课产生的废白纸（`teaching_discarded_paper`）

采用称重或有来源支持的废弃物资量及实际处置路线。装订书籍和仍在使用的留存文件单列。

- 选定流：Passerelle 授课产生的废白纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_teaching_stock`
- 来源：`kme-passerelle-programme`, `kme-riesbach`
- 数量范围：实测总量平衡校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kg/kg
  - 基准：对 Passerelle 授课课次，将单独实称的废纸质量（kg）除以同一纸品等级和库存期或可追溯打印批次独立记录的可用用纸总质量（kg）。可用用纸总量等于该活动可归属的期初库存加新领用或新供给的整批纸量，无论空白、已打印还是印坏，每张只计一次。同一库存边界内的废纸及印坏纸张均纳入可用总量。未用退库、结转库存及其他转出作为不同去向单独对账。两侧均剔除装订书籍、考核用纸、个人研习用纸及其他纸品等级。要求分母为正，去除容器皮重，并按同一含水状态比对。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

### 过程：课程安排的自组织学习及必需自主学习（`curricular_study`）

#### 输入

##### 产品流

###### Passerelle 必需学习用纸质印刷教材（`printed_required_book`）

用实际书名、版本和实物量建模购买或发放书籍。共享馆藏按有据的全寿命借阅或使用分配，不能将每次借阅视为新书。

- 选定流：Passerelle 必需学习用纸质印刷教材
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_study`
- 来源：`kme-passerelle-programme`, `kme-riesbach`

###### 必需校外研习用非涂布复印纸（`personal_print_paper`）

计入必需研习专属的称重或录入用纸。区分个人、学校及商业打印，避免重复归属。该质量流适用于纸厂出厂的非涂布打印纸或复印纸。若所选数据集止于纸厂且其他环节尚未计入配送，另计实际场址配送。

- 选定流：复印纸 `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_study`
- 来源：`kme-passerelle-programme`, `kme-byod-policy`

###### 校外个人学习设备充电用电网电力（`offsite_device_electricity`）

按实际供电点充电或设备耗电及归属证据计量。若计量涵盖充电损失，予以记录。校内充电的设备校外使用时，在充电点只计一次归属电量。区分共享设备和家庭其他用途。

- 选定流：校外个人学习设备充电用电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_study`
- 来源：`kme-byod-policy`, `kme-passerelle-programme`

###### 校外学习新增照明使用的电网电力（`offsite_incremental_lighting`）

仅依据有凭证的研习专属需求、观察到的分配和实际地点归属新增照明，不追加家庭常态照明。

- 选定流：校外学习新增照明使用的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_study`
- 来源：`kme-passerelle-programme`, `kme-byod-policy`

#### 输出

##### 废物流

###### 必需校外研习产生的废复印纸（`discarded_selfstudy_copy_paper`）

可证实废纸量及实际家庭、图书馆或承包处理去向时才归属研习。核对留存物料。

- 选定流：必需校外研习产生的废复印纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_study`
- 来源：`kme-passerelle-programme`
- 数量范围：实测总量平衡校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kg/kg
  - 基准：对 Passerelle 必需校外研习任务，将单独实称的废纸质量（kg）除以同一纸品等级和库存期或可追溯打印批次独立记录的可用用纸总质量（kg）。可用用纸总量等于该活动可归属的期初库存加新领用或新供给的整批纸量，无论空白、已打印还是印坏，每张只计一次。同一库存边界内的废纸及印坏纸张均纳入可用总量。未用退库、结转库存及其他转出作为不同去向单独对账。两侧均剔除无关的个人或校内打印以及其他纸品等级。要求分母为正，去除容器皮重，并按同一含水状态比对。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

### 过程：集成 KME 校内笔试及口试（`school_assessment`）

#### 输入

##### 产品流

###### KME 校内笔试用非涂布纸（`exam_script_paper`）

记录实际考试及备用试卷、预留批次、未用退库及无障碍复印件。集中考试、外部或独立重考场次单列。该质量流适用于纸厂出厂的非涂布打印纸或复印纸。若所选数据集止于纸厂且其他环节尚未计入配送，另计实际场址配送。

- 选定流：复印纸 `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_internal_exam`
- 来源：`sbfi-2023-guidelines`, `sbfi-internal-schools`

###### 校内试卷封存用纸信封（`exam_secure_envelope`）

按实际耗用信封及其质量计量，并记录安全运输或处理是否已经包含在供应商数据集。

- 选定流：校内试卷封存用纸信封
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_internal_exam`
- 来源：`sbfi-internal-schools`, `sbfi-2023-guidelines`

#### 输出

##### 废物流

###### 校内考核产生的保密废纸（`destroyed_exam_paper`）

采用实际移交的纸及核实的保密处理方式，区分留存试卷及已取消的打印件。声明清单内可用有证据的处理路线计入可归属的预期处置。

- 选定流：校内考核产生的保密废纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_internal_exam`
- 来源：`sbfi-internal-schools`, `sbfi-2023-guidelines`
- 数量范围：实测总量平衡校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kg/kg
  - 基准：对同一关联校内考核批次或可追溯存档批次，将单独实称的废纸质量（kg）除以同一纸品等级和库存期或可追溯打印批次独立记录的可用用纸总质量（kg）。可用用纸总量等于该活动可归属的期初库存加新领用或新供给的整批纸量，无论空白、已打印还是印坏，每张只计一次。同一库存边界内的废纸及印坏纸张均纳入可用总量。未用退库、结转库存及其他转出作为不同去向单独对账。两侧均剔除信封、单独的外部考核用纸及其他纸品等级。要求分母为正，去除容器皮重，并按同一含水状态比对。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

### 过程：Riesbach 场所、公用设施及校方数字资源（`bize_site`）

#### 输入

##### 产品流

###### Riesbach 学习及共享场所使用的电网电力（`bize_electricity`）

计量实际总表及分表用电，覆盖授课、考核、媒体资源及合格基荷。区分相邻活动和能源站供电。校内自备设备充电按相应供电边界记录一次。

- 选定流：Riesbach 学习及共享场所使用的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site`
- 来源：`kme-riesbach`, `eb-zuerich-district-plant`, `eu-pef-2021`
- 数量范围：实测总量平衡校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：将项目归属的电网电量 kWh 除以经核实的同一期间、同一电力边界及覆盖同一边界内负荷的上级电网购电表读数，扣除在该上级边界内独立计量并另行归属的负荷。若该上级表已排除区域能源站或相邻负荷，则不再扣减这些用电。要求分母为正，并在计量不确定度内核对项目、其他使用者及未归属负荷。根据配电设备表、公用设施记录和分时读数确定电力计量边界。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 交付至 Riesbach BiZE 的 Seefeld 区域供热（`bize_seefeld_heat`）

采用实际交付表计及研究时段供方边界的供热量。获取对应时间窗供热来源和备用组合。网络及基础设施只纳入上游数据尚未覆盖的阶段。

- 选定流：交付至 Riesbach BiZE 的 Seefeld 区域供热
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site`
- 来源：`zuerich-bize-contract`, `zuerich-bize-connection`, `eb-zuerich-district-plant`
- 数量范围：实测总量平衡校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：将归属 Passerelle 的区域供热除以同期 BiZE 实际交付供热账单扣除已分表计量的其他用热后的热量。统一期间、场址、能源和计量基准。要求可分配总量为正，并在声明的测量不确定度内核对分列用量。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`zuerich-bize-contract`

###### Riesbach 学习设施使用的自来水（`bize_sanitary_water`）

采用表计量和有观察依据的房间、卫生间及公共卫生用水分配。若实际记录实验室或咖啡设施用水，则作为不同用途处理。

- 选定流：Riesbach 学习设施使用的自来水
- 流属性/单位：体积 / m3
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site`
- 来源：`kme-riesbach`

###### Riesbach 教学用房地面清洁用液体清洁剂（`bize_cleaning_detergent`）

采集经证实的配方，按服务区域、清洁安排及实测投放归属净耗用。区分教学设施清洁、校方处置和校园外包清洁数据集。

- 选定流：Riesbach 教学用房地面清洁用液体清洁剂
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site`
- 来源：`kme-riesbach`

#### 输出

##### 废物流

###### 学习设施排入市政下水道的卫生污水（`bize_sanitary_sewer`）

查明实际排水路线，区分其他使用、储量变化、蒸发及其他去向。单独处理有凭证的特殊清洗废水或实验室水流。

- 选定流：学习设施排入市政下水道的卫生污水
- 流属性/单位：体积 / m3
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site`
- 来源：`kme-riesbach`

### 过程：必需出勤出行（`learner_travel`）

#### 输入

##### 产品流

###### KME 必需出勤的区域铁路客运（`learner_regional_rail`）

以有记录的必需活动铁路分段及乘客距离计量。按行程原因和实际方式对账与无关目的共用的行程。其他方式单列数据集，不采用默认距离。

- 选定流：KME 必需出勤的区域铁路客运
- 流属性/单位：客运服务 / person-km
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_travel`
- 来源：`kme-riesbach`, `kme-passerelle-programme`

### 过程：共享和个人资产的完整服务寿命（`learning_assets`）

#### 输入

##### 产品流

###### Passerelle 授课使用的教室数字投影仪（`shared_kme_projector`）

采用实际资产身份及授课、考试和非项目使用量。将相关设备制造和更换向全部寿命使用分配，工作电力另计。

- 选定流：Passerelle 授课使用的教室数字投影仪
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`kme-byod-policy`, `kme-riesbach`

###### Passerelle 必需研习使用的自备笔记本电脑（`personal_notebook`）

采集实际设备及使用历史，含既有或共享设备。仅纳入实际必需项目使用有据的生命周期份额。实际使用的充电器、显示设备或平板各自单列。

- 选定流：Passerelle 必需研习使用的自备笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`kme-byod-policy`, `kme-passerelle-programme`

###### Passerelle 必需研习使用的自备平板电脑（`personal_study_tablet`）

记录实际平板设备及有效寿命。区分笔记本电脑和平板配置。仅在记录证明实际参与及为不同设备时同时归属。

- 选定流：Passerelle 必需研习使用的自备平板电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`kme-byod-policy`, `kme-passerelle-programme`

#### 输出

##### 废物流

###### 可归属 Passerelle 研习的退役学员笔记本电脑（`retired_personal_notebook`）

将学员笔记本电脑队列的废弃设备与退役、继续使用、维修、再用及转移记录逐一核对。只有经核实接收处理按相匹配的单台设备计量时才采用本件数交换。若接收处理按质量计量，该批设备改用匹配的废物流，以 kg 核算。依据与该设备队列相符的接收方过磅单确定净接收质量，扣除皮重和单独处理的部件或附件。有记录的预期处置路线须采用相同设备规格和接收配置的凭证。按 Passerelle 在包含其他研习及家庭用途的全寿命使用量中所占的份额分配匹配的处理量，购置或资产画像未涵盖该处理时才单独计入一次。数量或接收路线缺乏证据时保留为待核。

- 选定流：可归属 Passerelle 研习的退役学员笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`kme-byod-policy`

### 清单适用规则

为发生活动逐项核实实物交换。学科名称、场地设备或政策存在并不能证实实际使用，只有活动及资源有证据时才启用条件交换。按实际设备、购入能源、清洗剂、其他材料或废物的形态和去向补录重要交换。原则适用于实测及有据估算，清楚标识原始观察、估算、缺失、零值和范围排除。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_actual_modes` | 队列、共享人员及学习活动 | 先直接归属独立物料、设备使用和实际授课或考核。共享备课或反馈批次须记录受益学科和小组并采用实物使用驱动量。授课和 SOL 可共用交付资源，同一学员时间仍只计一次。教师工时仅作为实测或经佐证资源的分配依据。费用及证书不构成实物基准。 | `kme-passerelle-programme`, `sbfi-2023-guidelines`, `eu-pef-2021` |
| `allocate_household_and_ict` | 个人设备、用纸和校外学习 | 按有记录的任务、地点、负荷与设备用途，相对全部相关设备用户及活动归属。只有观察证据或有界反事实支持时才计入校外研习的实际增量空间能耗。常态基荷单列。区分充电、接入网络、数据中心及共享平台。外包计算或打印数据集已含的运行不重复估算，仅补缺失环节。 | `kme-byod-policy`, `kme-passerelle-brochure`, `eu-pef-2021` |
| `allocate_facilities_and_heat` | 共享教室及公用设施负荷 | 先分离直接计量分项和末端用途，再分配共用供热、通风、电力和用水。空调供暖按匹配的服务区面积时间及运行状态，末端设备按工作状态及功率，用水按有因果关系的实测使用或占用。覆盖其他 KME 及 EB Zürich 项目、使用设施的合同或社区用户、关闭及空闲或预留负荷。有依据的共享待机负荷仅分配一次，明确披露余下未分配量。学校、供热网络设备及外部用户须与表计结构对账。 | `kme-riesbach`, `zuerich-bize-contract`, `zuerich-bize-connection`, `eb-zuerich-district-plant`, `eu-pef-2021` |
| `allocate_full_asset_life` | 相关校舍、设备和基础设施 | 按声明的研究方法筛查资本品重要性。每个纳入的制造、装修、维护或更换及寿命终结负担，按项目在匹配的完整寿命驱动量中的份额归属，例如服务楼面占用或可用时间、设备运行或分配容量时间，或有证据的借阅量。将历史与未来实测或估计部分对账，覆盖其他所有用户、继续使用、计划及非计划等待、非项目工作和剩余容量。要求配备笔记本或平板不等于将其全部制造负担归入项目。剔除供热、信息技术或设备数据集已经覆盖的阶段。 | `kme-byod-policy`, `kme-riesbach`, `zuerich-bize-connection`, `zuerich-future-bize`, `eu-pef-2021` |
| `distinguish_outputs` | 课程路径、考试及辅助活动 | 集成授课路径为产品。校内考试、成绩及证书是过程或证据。排除独立供给的服务。在单位计算前分配重要共享资源。部分交付、退出、迟到参与、参与但未完成及学业结果的诊断性计数与一个路径参考量分开。 | `kme-2026-cohort`, `sbfi-internal-schools`, `sbfi-passerelle-routes`, `eu-pef-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `collect_pathway` | `course_delivery` | 完整交付路径及队列状态 | 入学名单、教学交付、自主学习参与及考核记录 | 去标识学员号、先前入学资质、项目及获准版本、首次符合条件开始、在读、转入转出、中断或退出、分学科及日期实际授课、必需研习及支持证据、考核参与及等效交付、考试及成绩、收尾 | 连接实际学习记录、支持证据及校内考核活动。对转学或重复记录去重。按实际阶段和时间窗记录计数。在按路径报告前对重要参与缺口限定范围或解决。 | 件及 min | 逐学员、活动、学期及队列结束时 | 两个实际交付学期及可归属准备、校内考核和相关收尾 | KME 校园、实际必需研习地点及校内考试 | 每参考流 | 获准项目、去标识纵向学员对账、实际任务证据和完整考试记录 |
| `collect_teaching_stock` | `course_delivery` | 授课物料与库存结算 | 打印、采购、库存、领用和废物记录 | 学科、教学日期和小组、纸品等级和实测份数或质量、期初期末库存、供货、净领用、调拨、退库、废弃称重及实际去向。按 Passerelle 授课课次记录纸品等级及关联库存期或可追溯打印批次，包括期初、领用或供给、空白或打印废张、废弃称重、未用退库、期末留存及转出。 | 直接追溯备课及实际授课打印，按实际领用分配共享库存，考务和外部供给复印件另行核对。只有证实实际活动及处置后才录入实际实验清单。按同一用纸台账核对领用单和打印记录，避免同一纸张重复计数。按相同等级和含水状态对账单独实称的废纸、退库、期末留存及其他转出。两侧均剔除装订书籍、考核用纸、个人研习用纸及其他纸品等级。 | kg 及 Item(s) | 按领用及库存期 | 匹配准备、交付、收尾及物料存储时段 | 教学办公室、教室、仓储及打印服务 | 每参考流 | 打印记录、有代表性的单张质量、盘点及处理记录 |
| `collect_study` | `curricular_study` | 必需自主研习实物量及场所划分 | 任务安排及提交、观察使用、访问记录、匿名实物调查、复印及书目记录 | 任务、学科及模式、学习和供应地点、实物领用及借阅、学员支持分钟数、设备身份和任务能耗、充电地点及损失、其他家庭设备用途、相关的新增照明或空调供暖、抽样覆盖、平台使用、用纸处置。按 Passerelle 必需校外研习任务记录纸品等级及关联库存期或可追溯打印批次，包括期初、领用或供给、空白或打印废张、废弃称重、未用退库、期末留存及转出。 | 采用实际支持及观察到的参与，并按活动、设备、地域及学习地点进行有记录的代表性匿名抽样。称重或对账库存，记录直接设备用能或实测代表性工况。核实其他设备用途及基本负荷，避免侵入性监测，明确报告调查覆盖及无应答。按同一用纸台账核对领用单和打印记录，避免同一纸张重复计数。按相同等级和含水状态对账单独实称的废纸、退库、期末留存及其他转出。两侧均剔除无关的个人或校内打印以及其他纸品等级。 | min、kWh、kg 或 Item(s) | 按研习观察及模式抽样在相应学期内分组 | 两个学期，含准备和属于交付的有支持补做 | 媒体阅览室、研习用房及必需自主研习的实际地点 | 每参考流 | 队列版本、任务记录、调查设计及有凭证的实测或情景支持 |
| `collect_internal_exam` | `school_assessment` | 校内考试交付及资源 | 主管部门认可、实际场次、打印库存、场所使用及处置记录 | 大纲及指南版本、分组实际笔试口试场次、考生参与及便利安排、名单身份、缺席或延期状态、场所及人员时间、打印及信封、外包或递送环节、阅卷、留存试卷及处理链。按同一关联校内考核批次或可追溯存档批次记录纸品等级及关联库存期或可追溯打印批次，包括期初、领用或供给、空白或打印废张、废弃称重、未用退库、期末留存及转出。 | 将实际考务日历与适用完整校内考试要求核对。记录实际出席及笔试口试形式。将打印、场所、考核及收尾工作归属关联场次，区分单独或非 KME 服务。按同一用纸台账核对领用单和打印记录，避免同一纸张重复计数。按相同等级和含水状态对账单独实称的废纸、退库、期末留存及其他转出。两侧均剔除信封、单独的外部考核用纸及其他纸品等级。 | min、Item(s) 及 kg | 按实际场次、库存事件及后续处理过程 | 从考务准备至成绩处理及可归属处置 | KME 考务办公室、考试用房及核实的外部考务支持 | 每参考流 | 实际考试组件图、参与、数量及可区分的外包范围 |
| `collect_site` | `bize_site` | 电力、交付热量、用水、耗材及污水 | 公用设施账单、分时表计、建筑分区、供热供方及场所边界证据 | 场址及时段、表计链及交付点、公用设施数据集和区域热源及备用、现场表计参考、共享及专用负荷、占用、技术服务面积及时间、能源站和外部表计用户、物资、清洁、用水及废物路线。记录电表台账、匹配供电时段、电网总购入量和经核实在上级电表边界内的分表负荷。单独保留区域供热交接数据。 | 核对总分表、交付区域热量及辅助用电与供方和设施边界。按表计覆盖范围及时段匹配面积时间、运行状态、设备或实测占用活动。核实其他热源或建筑，排除未来场所资产。仅对纳入上级电表且归属其他用途的独立计量负荷扣减 kWh，并在余量为正时向项目分配。按一致单位将剩余用量与公共区域和其他使用者用量对账。 | kWh、m3、kg 及面积时间 | 按匹配表计时间窗、结算日期及使用记录 | 建模项目窗口内的准备、运行及有支持的空闲负荷 | Riesbach 服务分区及计量边界，其他核实指定场所另列 | 每参考流 | 表计校准、供方合同、分区状态、实物控制及有证据废物去向。保存电表拓扑、电费账单及分时读数，与供热账单分别核实。 |
| `collect_travel` | `learner_travel` | 必需出勤行程 | 去标识行程抽样、实际出勤、承运商或行程记录 | 出勤事项、分段方式、行程目的、实际线路和乘客距离、实载、返回及共享路段、报告季节和观测不确定性 | 将实际出行关联必需到场活动并区分交通方式。按可归属实物路线段映射共享行程，记录路线等效性、家庭信息保密及缺失观察。 | km 及 person-km | 按抽样出行事项及季节 | 实际到校及考核出勤时间窗 | 仅赴经核实场所的行程 | 每参考流 | 实际出勤、经佐证的路线及可信样本覆盖证据 |
| `collect_assets` | `learning_assets` | 校方或学员自有资产的全寿命过程 | 场所、设备和终端资产使用、维修及去向 | 资产编号、技术、阶段范围、购置、使用、维修、升级、退役及转用、实测和预计使用及全部受益方、空闲及预留、供方地域及寿命终结去向。对学员笔记本电脑队列记录设备号或批次、废弃与再用或转移状态、接收过程、处理原生单位、净接收 kg、皮重、单独处理部件及有记录的预期接收配置。 | 采集完整寿命内物理相关的使用驱动量，包括其他项目及家庭用途。记录使用性能、阶段覆盖，或明确实测与预计的情景。避免遗漏未来使用者或用途，避免打包处理的重叠。将退役与各去向对账。经核实按台处理时用件数，按质量处理时将净接收 kg 与接收过磅单或有据预期设备规格相匹配。按 Passerelle 在包含其他研习及家庭用途的全寿命使用量中所占的份额分配，检查与购置或资产画像的重叠。数量或路线无据则保留待核。 | 按情况采用 Item(s)、m2、kg 或设备小时和面积时间。退役按实际接收处理单位采用匹配件数或净接收 kg。 | 按台账及使用变化，随学期对账 | 完整的已用及可信剩余有效寿命 | 经核实的 KME 场所、供方及实际相关学员设备资产 | 每参考流 | 实际阶段、权属、纳入范围及处置记录或有证据情景。保留称重和皮重记录，或匹配的预期设备规格及处理凭证。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `derive_delivery_count` | 同一完整队列台账及完整路径 | 将报名、录取名额、实际开始、退出、场所或项目转移及出勤按阶段与日期对账。识别完成必需授课及研习交付并实际参加集成考核的独立学员，含获准的等效安排。考试各阶段进度与最终成绩或证书使用不同记录。符合条件的完整交付 D 仅计一次。延期或重复交付关联至符合条件的原服务或有据新队列，并处理重复记录。 | 关联的受理出勤、活动及学习记录与实际校内考试场次 | 以件计的经核实完整教育路径数 D | `kme-passerelle-programme`, `kme-2026-cohort`, `sbfi-2023-guidelines` |
| `reconcile_physical_materials` | 学习及考务库存和实际处理 | 将期初库存和实际入库与期末库存、扣除退库的领用及另行核实的调拨对账。只采用实测或有据的对应单件质量换算件数至质量。区分持续流通、留存副本、发放物料及废弃物。按实际供水和污水去向对账体积，考虑可区分用途和去向。只有实际交换记录证实的其他实验室材料或运输才单列。 | 实物库存和领用、出版物及打印计数、接收方和表计记录 | 归属质量、体积或件数及实际留存和废弃量 | `kme-riesbach`, `sbfi-2023-guidelines` |
| `reconcile_offsite_use` | 校外研习及必需出行 | 用相关插座的测量值计算 kWh，或按运行和充电时段积分实际设备功率，避免同一用电重复。仅按明确的代表性分层估计总体量，将单位匹配活动实测量按层内实际符合条件活动规模推算。不确定性和缺失层单独量化。各纳入交通方式按实际归属行程段及观察的乘客计算乘客距离。普通家庭负荷、无关出行和一般网络使用单列。 | 研习抽样框、实测资源单位、观察地点和时间、归属出席、出行者线路及覆盖 | 实测及估计的可归属实物资源量和覆盖 | `kme-byod-policy`, `kme-passerelle-programme`, `kme-riesbach`, `eu-pef-2021` |
| `split_period_and_lifetime_loads` | 场所供热、共用公用设施及资本品阶段 | 从适用表计总量中扣除已分类的直接份额。各实测共享资源或纳入资产阶段，将剩余过程量乘以合格的匹配驱动量相对所有接收方完整匹配时段或全寿命驱动量的占比。交付热量与学校用电分开，并按供方边界对账网络部分。份额及声明余量只分配一次。比较合理且有凭证的寿命及系统边界选择。 | 匹配表计、区域供热边界、实际和预计资产使用及所有相容驱动量 | 份额对账的归属公用设施和各全寿命资产阶段量 | `zuerich-bize-connection`, `eb-zuerich-district-plant`, `eu-pef-2021` |
| `normalize_programme` | 分配后的队列量及 D | 在声明队列可归属准备至收尾的周期内，按相容交换汇总实物量。纳入该队列适用的准备、间歇、退出或未完整交付、缺席以及实际考核或关联重复工作。区分替代出勤安排和独立提供的仅考试活动。各总量除以同一经核实的正整数 D。重要的必需家庭实物量缺少依据时披露为校方部分清单，缺失交换不按零处理。 | 对账后的量、完整周期及边界、D 和有凭证的覆盖 | 每完整交付 Passerelle 路径的归属实物量 | `kme-2026-cohort`, `sbfi-2023-guidelines`, `eu-pef-2021` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `verify_edition_and_outcome` | 项目版本及学业结果范围 | 核对队列实际交付及考核版本，明确处理不同的公示课表版本及 SOL 安排范围。保护匿名性，将实际开始、完整交付、出席及发证分开跟踪。公布毕业者仅能证实项目发生。 | 关联队列的版本记录和交付或参与审计链 |
| `show_household_coverage` | 校外研习数据质量 | 报告观察方法、任务边界、按重要模式的应答者及覆盖、有据基荷、抽样框及不确定性。解释有依据的估计。排除假定研习份额、以设备要求代替实用、全户账单及为填补缺失层而虚构的使用。 | 实际研习及场所记录、表计或工况证据、抽样及边界说明 |
| `match_site_and_lifetime` | 场所、运输和资本品覆盖 | 区分实测和估计部分。将共享表计和行程记录关联接收方和时段，核实供热接入、实际组合及已知重叠，并保证有效寿命及留用或处置记录覆盖所有用户。 | 表计及合同、运输记录、资产台账及形态、实际处置证据 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `check_programme_boundary` | 范围及时点 | 明确实际交付完整 KME ISCED-P 444 项目、两学期、课程自主研习及认可校内考试。核查实际 Riesbach 场所与时段、队列大纲、SOL 安排和实测研习模式及获准考核版本。拒绝属于较低等级或职业教学、高等教育、集中考试、单独辅导或混合不明路径的数据。 | `unsd-cpc-92410`, `oecd-isced-p444`, `kme-passerelle-programme`, `sbfi-internal-schools` |
| `reject_unsupported_pathway_count` | 功能单位及总体 | 拒绝缺失、零、负数、非整数或非有限值 D。拒绝重复问题未解决、以计划或资助名额、考试科次数、通过或证书计路径、考核未知或时段缺失。将有可比凭证的特殊安排或延期与未完整交付区分。 | `kme-2026-cohort`, `kme-passerelle-programme`, `sbfi-2023-guidelines` |
| `check_material_and_energy_closure` | 交换完整性及分配 | 拒绝未解释的不闭合实物交换、供热与电力边界相冲突、车辆、研习或物料重复归属、无据处置及任意家庭覆盖。拒绝非正或非有限的完整驱动量、不相容驱动量和超出零至一的份额。明确披露未解决量，按路径比较须采用完整且声明可比的范围。 | `zuerich-bize-connection`, `eb-zuerich-district-plant`, `kme-byod-policy`, `eu-pef-2021` |
| `check_comparability` | 项目、含义和实物边界 | 要求普通 ISCED-P 444 交付、实际课程和校内考核、入学与计数规则，以及校外研习、场所、供热、运输和资产覆盖具有可比性。解释比较前披露课程模式、边界及数据差异。完整学习路径不表示资质或表现排名。 | `unsd-cpc-92410`, `oecd-isced-p444`, `kme-passerelle-programme`, `sbfi-internal-schools` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 含必需研习及校内考核的 KME Passerelle 完整交付路径环境清单 |
| allowed_use | 实际交付、有据校内考核、场所、出行及必需校外研习实物边界明示的 Riesbach 队列和版本 |
| excluded_use | 一般成人教育名额、独立考试、职业路径、大学录取、资质通过或教学绩效指标 |
| required_metadata | 项目版本、核实场所及时段、学习阶段和 D 方法、学习模式及必需活动、考试版本及参与、时段及全寿命分配、家庭及出行覆盖、供热交付及实际处理 |
| required_quality_disclosure | 实测及限定范围的量、不确定性和缺失分层、出行及研习覆盖、资本品或运行分配敏感性及清单完整性 |
| update_trigger | 课程、入学或考核要求、场所或供热方变化、授课或自学模式、重要 ICT 或出行变化、覆盖或有效寿命证据变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-92410` | official_guidance | [联合国统计司，CPC 3.0 解释性说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), 2025 年 6 月，第 502 页 | 中学后非高等普通教育及相邻职业或高等教育边界 |
| `oecd-isced-p444` | official_guidance | [OECD、Eurostat 及联合国教科文组织统计研究所，CITE 2011 操作手册](https://www.oecd.org/content/dam/oecd/fr/publications/reports/2015/03/isced-2011-operational-manual_g1g4f697/9789264248823-fr.pdf), PDF 第 71 页，印刷第 69 页 | 瑞士 Passerelle 的明确 ISCED-P 444 案例及升学目标 |
| `oecd-eag-2025` | official_guidance | [OECD，2025 年教育概览](https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/09/education-at-a-glance-2025_c58fc9ae/1c0d9c79-en.pdf), 第 B3 章，PDF 第 213 页（印刷第 211 页） | 官方近年资料佐证中学后非高等普通教育类别 |
| `kme-passerelle-brochure` | official_guidance | [KME，Passerelle 招生手册](https://kme.ch/wp-content/uploads/2026/10/KME_Broschuere_Passerelle_2026_GZD.pdf), PDF 第 2–4 页 | 两学期、自学内容、学科结构及本校考试 |
| `kme-passerelle-programme` | official_guidance | [KME，Passerelle](https://kme.ch/angebot/passerelle/), 项目概述、2026/27 时间及课程 | 必需学科、公布的现行模式及声明课程日历 |
| `kme-2026-cohort` | official_guidance | [KME，2026 年 Passerelle 毕业活动](https://kme.ch/veranstaltungen/erfolgreicher-sprung-ueber-die-bildungsbruecke-passerellenfeier-2026/), 9 月 4 日活动及队列报道 | 实际年度交付及有别的报名、开始和成功结果 |
| `sbfi-internal-schools` | official_guidance | [SBFI，获认可的校内补充考试学校](https://www.sbfi.admin.ch/de/schulen-mit-passerelle-lehrgang-und-hausinterner-pruefung), 获认可的德语区学校，苏黎世条目 | KME 校内路线获认可并面向其课程参加者 |
| `sbfi-passerelle-routes` | official_guidance | [SBFI，Passerelle 资格及考试](https://www.sbfi.admin.ch/de/ergaenzungspruefung-passerelle), 一般信息、集中及校内路径 | 符合条件的先前资质及与单独集中考试区别 |
| `sbfi-2023-guidelines` | official_guidance | [SMK 及 SBFI，Passerelle 考试指南](https://www.sbfi.admin.ch/dam/de/sd-web/0oFgiSnyPg07/Richtlinien-2023_dt.pdf), PDF 第 3–5 页，校内课程及完整考试要求 | 提供的校内考核及必需笔试和口试组件 |
| `kme-riesbach` | official_guidance | [KME，学校介绍](https://kme.ch/die-kme/), 学校地点、共享学习空间及媒体阅览室 | Riesbach 场所、自主学习空间及其他项目 |
| `kme-byod-policy` | official_guidance | [KME，自备设备](https://kme.ch/wp-content/uploads/2019/03/BYOD-Webseite.pdf), v1.5/all，2022 年 5 月，PDF 第 1 页 | 待队列确认的个人笔记本或平板电脑及校方工具 |
| `zuerich-bize-contract` | official_guidance | [苏黎世州，RRB 458/2017，BiZE 供能合同](https://www.zh.ch/bin/zhweb/publish/regierungsratsbeschluss-unterlagen./2017/458/RRB-2017-458.pdf), PDF 第 1–2 页 | 共享场所、实际交付结算及独立供方边界 |
| `zuerich-bize-connection` | official_guidance | [苏黎世州，RRB 447/2026，2025 年获批支出结算](https://www.zh.ch/bin/zhweb/publish/regierungsratsbeschluss-unterlagen./2026/447/RRB-2026-0447.pdf), PDF 第 21 页，第 2.5.1 节 | Seefeld 区域供热接入于 2024 年 11 月实际验收 |
| `eb-zuerich-district-plant` | official_guidance | [EB Zürich，Seefeld 湖水区域供热](https://www.eb-zuerich.ch/blog/ewz-energiezentrale-im-seefeld), Riesbach ewz 能源站及社区网络 | 设于 BiZE 的区域能源站服务外部用户，与学习运行区分 |
| `zuerich-future-bize` | official_guidance | [苏黎世州，Militärkaserne 未来 BiZE](https://www.zh.ch/de/news-uebersicht/medienmitteilungen/2025/07/beginn-der-bauarbeiten-militaerkaserne-zuerich-wird-zu-einem-bildungszentrum.html), 2025 年 7 月 3 日发布 | 计划的未来场所及与 Riesbach 的边界区分 |
| `eu-pef-2021` | official_guidance | [欧盟委员会建议 (EU) 2021/2279，PEF 附件 I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), 第 4.4.3、4.4.4 及 4.5 节，PDF 第 54、59 及 87 页 | 运输、附条件的资本品相关性及实物分配方法，无量化输入 |
