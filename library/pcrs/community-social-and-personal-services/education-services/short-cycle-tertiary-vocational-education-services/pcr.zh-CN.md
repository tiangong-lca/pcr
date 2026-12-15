---
pcr_id: pcr.community-social-and-personal-services.education-services.short-cycle-tertiary-vocational-education-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 爱丁堡学院两年制技术剧场与制作艺术高等国家文凭课程交付

## 1. 范围与适用性

本规则适用于 Edinburgh College 在 Granton 校区交付的技术剧场与制作艺术高等国家文凭（HND）完整一年级、二年级路径。技术剧场 HND 课程 CR1PLAYB26 为全日制苏格兰学分与资格框架（SCQF）8 级。苏格兰政府对照表将 SCQF 8 级 HND 列为 ISCED 5。课程通过工坊及工作室、制作实践、有监督记录的行业实习和适用集成考核培养后台及制作职业技能。该服务为 CPC 3.0 子类 92512 的较窄路径。

Edinburgh College 2026 届记录在技术剧场与制作艺术 HND 下列出毕业生，可证实同名资格实际交付。CR1PLAYB26 公布 2026 年 8 月入学，以及该版本的两年供给和考核安排。毕业名录不能与该入学队列对应，也不能推断完整路径人数、所用工作室或接收企业、工时、出勤及物料投入。核实建模队列实际大纲版本、交付及考核记录。公示的考核方式不能证实另有独立终期考试，也不能证实所有学员适用同一作品集要求。历史实习接收方和补充制作机会仅说明可能提供的活动。

纳入完整项目授课、有可证实教学工作的指定制作活动、有凭证的课程实习及实际交付规定的终期实践或作品集要求。独立 HNC、直接进入二年级及外部供给的衔接提升属于不同学习路径，应排除；学士项目、非资格文化教学、独立认证及单独供给的商业制作、雇佣及场地租赁亦排除。共同服务多个队列或活动时，仅纳入可按实物归属的教育份额。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.short-cycle-tertiary-vocational-education-services` |
| classification_refs | CPC 3.0 92512，较窄的 Edinburgh College 技术剧场与制作艺术完整 HND，SCQF 8 及 ISCED 5 |
| covered_products | 完整两年制全日制职业 HND，含技术教学、舞台实训、课程实习及集成考核 |
| excluded_products | 提前退出或独立 HNC、仅衔接提升 HND、学士、独立考试、文化教学、表演服务、商业技术工作及场地租赁 |
| representative_product | 向一名独立学员供给的完整技术剧场与制作艺术 HND 路径 |
| production_route | 校内工作室及工坊、制作与行业实习中受监督的技术角色、实践及作品集考核 |
| market_state | 已交付短周期高等职业教育 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完整 Edinburgh College 技术剧场与制作艺术 HND 教学及考核，包括必需工作室、制作和行业实践 |
| How much | 向一名独立符合条件学员供给的一条完整路径 |
| How well | 核实获准两年供给、必需技术班组及工坊实践、受监督课程实习和适用实践或作品集考核中的实际参与。记录获准替代活动，成绩及获证单列。 |
| How long or cycle | 一个完整的实际两年队列周期，含可归属准备、技术及行业实践、记录的间歇及关联考核或项目收尾 |
| reference_flow_link | `delivered_technical_theatre_hnd` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 完整交付的 Edinburgh College 技术剧场与制作艺术 HND 路径 |
| 参考流属性 | 物品数量（Number of items） `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品单位组（Units of items） `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 机构及实际场所, 明确 HND 版本及入学路径, 队列周期及计划和已交付职责, 实践及实习证据, 实际技术及终期考核覆盖, 库存及制作去向, 经核实的共享面向观众作业, 场址及计量边界, 全寿命分配边界, 缺口及不确定性 |

计数单位“件”对应所引单位组的原生标签 Item(s)。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_complete_technical_hnd` | 独立完整 HND 路径 | 物品数量（Number of items） | 件 | 对两个学年必需教育实际参与均有凭证的学员计入 D 一次，包括实践教学、适用有成绩或无成绩的制作活动、课程实习及必需实践或作品集考核。仅在完整声明校内路径边界内，且匹配实际交付时接受有凭证的等效方式或补做。获证、考试成绩、登记、就业机会和剧场门票数均使用独立记录。 |
| `record_distinct_roles` | 技术班组活动、场次及设备运行时间 | 时间 | min | 区分实际教学、制作、设计、灯光调试或声音检查、排练、公开活动、拆台及仓储、接收方或考核工作。按共享任务标识记录实际角色及用时。两个课程共用一项灯光或音响提示时，实物事件计一次，各学员实际参与角色及时长也分别只计一次。重要时区分教职员工、其他用户、空闲及预订未使用时段。 |
| `measure_material_and_power` | 物料阶段完整性及单独观察的电力 | 质量及能量 | kg 及 kWh | 按实物形态及阶段记录制作物料、道具和耗用量。仅在有核实尺寸、质量或订单匹配供方规格时换算长度、板张及件数。采用表计 kWh，或按互斥时间窗积分实际工况。待机及运行需求分别记录，避免在总表重复计入独立分表舞台或工坊负荷。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 供方具备具名 HND 队列，其经核实的完整一年级、二年级授课、工坊和考核包括有记录的任务及课程实习。 |
| starting_condition_role | 追溯可归属规划、技术实训、布景和道具、制作实践及监督、实际行业工作、考核及实训相关撤场或交接。区分各运行阶段、场所和负责经营者。 |
| product_classification_scope | 完整 Edinburgh College 技术剧场及制作职业 HND，SCQF 8、ISCED 5，包含实际课程后台角色。类似名称或共用制作场所不能证实服务相同。 |
| recursive_input_rule | 场地、场馆租用、培训、外租技术设备、物料供应、货运及废物处理的实物清单只计一次。拆分外购服务前审查供方对电力、支持人员所需资源、运输、设备制造、维护及寿命终结的覆盖。 |
| upstream_dataset_requirement | 用地域及时间合适的计量电力和其他有凭证公用设施。按真实前景记录匹配声光设备类型、租用交接及分配时段、木材、织物或涂料实际规格与物料去向。 |
| disclosure | 明确适用 HND 版本、参与队列及状态、技术场所和活动归属、实测资源及留存物、实际实习、核实市场产出及未解决寿命或耗用。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `bound_curriculum` | 课堂教学、工坊及集成考核 | 纳入实际设计授课、获准实践、可及设备和分派角色、必需个体证据及反馈、行业学习和实践或作品集考核。排除独立考试、单独购买学生辅导、与学习无关个人作业及单独获证产出。按实际交付及使用记录便利安排。 | `edinburgh-technical-arts-hnd`, `edinburgh-class-2026` |
| `bound_technical_venues` | 排练、制作、演出及拆台 | 纳入提供声明教育工作的有凭证活动准备、布景制作、进场布置、排练、演出技术工作、关停或拆台及物料归还。确定舞台和房间边界、实际工具、工作名称及责任。公开制作仅纳入经核实教育可归属或按实物分配的贡献，记录独立表演者、场地经营者及观众。观看或票务服务不等于参与本 HND。 | `edinburgh-technical-arts-hnd`, `edinburgh-pass-dance-festival`, `edinburgh-pass-venue` |
| `bound_industry_placement` | 实际行业实习及监督技术工作 | 将具名获批接收方、实际监督任务、便利支持及学员参与与队列匹配。区分单独有偿工作、接收方日常运行、无关演出及向第三方供给的设备出租。历史实习或行业合作不能证实某队列具体行程、工作或接收方清单。仅在实际路线及受益方有证据时纳入可归属所安排的运输和运送。 | `edinburgh-technical-arts-hnd` |
| `bound_scenic_custody` | 跨制作的布景、道具及技术设备 | 核实实物物品、购置或借用权属、实测量及是否作为教学库存回用、归还、转移、对外销售或处置。有凭证回用或租用延续到队列以外时，将物料寿命可归属部分跨时段建模。采购、物料使用及废物处理边界与演出及数字发布区分。 | `edinburgh-technical-arts-hnd`, `edinburgh-pass-venue`, `theatre-green-book-v2` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `hnd_instruction` | HND 教学、实践及作品集考核 | required |  | 追溯闭合队列获准实践及理论工作的完整交付。 | 1 件 |
| `scenic_and_props` | 布景工坊及道具使用与交接 | required |  | 追溯库存、制作或改造、核查、演出后拆台、归还、转移及废物。 | 每参考流 |
| `technical_production` | 音响、灯光及舞台技术运行 | required |  | 按活动、技术班组及实测末端用途记录实际实践和技术供给。 | 每参考流 |
| `industry_practice` | 受监督实习及外部场馆技术学习 | required |  | 记录核实接收方贡献、任务、有偿与课程活动及独立外购服务。 | 每参考流 |
| `studio_utilities` | 工作室、工坊及剧场共用服务 | required |  | 按时段及实物使用分配去重的建筑服务和公用设施。 | 每参考流 |
| `production_asset_life` | 技术及可回用布景资产阶段 | conditional | 在声明资本边界内采用经核实重要耐用资产及阶段记录。 | 跨全部用户及有效寿命阶段追踪自有、租用或共享物品。 | 每参考流 |

### 过程：HND 教学、实践及作品集考核（`hnd_instruction`）

#### 输入

##### 产品流

###### 技术作业用非涂布复印纸（`hnd_technical_print_paper`）

制备纸质材料时采用实际打印、绘图或作品集凭据。公开门票或其他课程所用纸张库存单列。仅对已核实未涂布复印纸按 kg 采用此标识，边界为造纸厂。记录实际纸种，供应数据未含运输时另行纳入运输。其他实质性印刷基材另计。

- 选定流：复印纸 `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_pathway`
- 来源：`edinburgh-technical-arts-hnd`

###### 项目剪辑工作站计量的电网电力（`hnd_editing_device_electricity`）

归属实际技术设计、编辑和提交考核的记录设备工况及计量空闲。共同表计清单中扣除已归属的读数。

- 选定流：项目剪辑工作站计量的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_pathway`
- 来源：`edinburgh-technical-arts-hnd`, `edinburgh-pass-venue`, `eu-pef-2021`
- 数量范围：有功终端电耗暂定筛查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0.035
  - 上限：0.5
  - 单位：kWh/device-hour
  - 基准：实际媒体或设计任务时段内，一台技术作业台式编辑终端及其内置或单台外置显示器每个实际市电有功设备小时。以暂定的 35–500 W 墙端功率带除以 1000。另列仅充电或待机时段，实际量使用计量电量。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

#### 输出

##### 产品流

###### 完整交付的 Edinburgh College 技术剧场与制作艺术 HND 路径（`delivered_technical_theatre_hnd`）

核实独立符合条件学员获得完整两年路径、实习及参与适用考核后计一件。成绩及资质获证另行记录。

- 选定流：完整交付的 Edinburgh College 技术剧场与制作艺术 HND 路径
- 流属性/单位：物品数量 / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`collect_pathway`
- 来源：`scotland-hnd-isced5`, `edinburgh-technical-arts-hnd`, `edinburgh-class-2026`

### 过程：布景工坊及道具使用与交接（`scenic_and_props`）

#### 输入

##### 产品流

###### 经核实布景工坊制作用领出胶合板（`scenic_plywood_sheet`）

记录实际等级、相关含水率、实测质量或实际板材寸量及密度。分别追踪回用及归还库存。制作指南仅将胶合板认定为业内物料，不能证实本队列用量或使用。

- 选定流：经核实布景工坊制作用领出胶合板
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_scenic_material`
- 来源：`edinburgh-technical-arts-hnd`, `theatre-green-book-v2`

###### 布景骨架制作领用的针叶锯材（`scenic_softwood_frame_stock`）

按等级及形态采用核实采购及实际净领用。按物料编号匹配边角料、留存元件或出借库存一次。

- 选定流：布景骨架制作领用的针叶锯材
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_scenic_material`
- 来源：`edinburgh-technical-arts-hnd`, `theatre-green-book-v2`

###### 实际教学制作领用的布景涂料（`scenic_paint_batch`）

按识别配方及实物形态分别记录实际供货布景涂料。采用实际领用及留存量。有凭证时另记残余物和分流清洁负担。

- 选定流：实际教学制作领用的布景涂料
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_scenic_material`
- 来源：`edinburgh-technical-arts-hnd`, `theatre-green-book-v2`

#### 输出

##### 废物流

###### 布景产生的分流废胶合板边角料（`discarded_plywood_offcut`）

记录称重废物及实际路线，区分已涂覆或处理的材料。排除回用布景件和共用库存中保留物品。

- 选定流：布景产生的分流废胶合板边角料
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_scenic_fate`
- 来源：`theatre-green-book-v2`
- 数量范围：布景胶合板边角料平衡核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kg/kg
  - 基准：合格胶合板库存实测产生的边角料干质量除以尚未扣除留存和再用部件、同等级同批次实际可用于施工的期初及新发胶合板干质量。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 符合范围制作产生的废液态布景涂料残余（`discarded_scenic_paint`）

记录残余涂料类别、化学形态、质量及实际去向。未用且退库的涂料仍在库存，核实任何单独收集的废水路线。

- 选定流：符合范围制作产生的废液态布景涂料残余
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_scenic_fate`
- 来源：`theatre-green-book-v2`
- 数量范围：布景漆固体平衡核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kg/kg
  - 基准：混合前已识别废弃涂料批次的干固体量除以实测期初及新发涂料与可归属施工的追加量中同产品的可用涂料固体量。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

### 过程：音响、灯光及舞台技术运行（`technical_production`）

#### 输入

##### 产品流

###### 舞台灯光电路使用的电网电力（`stage_lighting_grid_energy`）

观察实际任务关联的电路和活动，含有依据可归属的准备、排练、公开活动及待机。用分项计量或实际实测工作状态；共享舞台总量扣除单独读数。

- 选定流：舞台灯光电路使用的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_stage`
- 来源：`edinburgh-technical-arts-hnd`, `edinburgh-pass-dance-festival`, `edinburgh-pass-venue`, `eu-pef-2021`
- 数量范围：舞台灯光馈线对账核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：该电路内与实际指令关联的 HND 布置、运行及撤场灯光用电除以含其他演出角色及实测待机的同段独立灯光馈线电量。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 舞台音响设备使用的电网电力（`stage_sound_grid_energy`）

在实际音响设备供给边界内采用记录的声音检查、排练、调音及演出运行数据。有计量时将通信、视频、工作室剪辑及建筑通风单列。

- 选定流：舞台音响设备使用的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_stage`
- 来源：`edinburgh-technical-arts-hnd`, `edinburgh-pass-dance-festival`, `edinburgh-pass-venue`, `eu-pef-2021`
- 数量范围：舞台音响电路核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：实际排练与演出音响用电中分给 HND 技术训练的电量除以同一运行、布置和待机期间音响电路全体用户的独立计量电量。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

### 过程：受监督实习及外部场馆技术学习（`industry_practice`）

#### 输入

##### 产品流

###### 经核实教育性技术任务的接收方电网电力（`placement_technical_electricity`）

仅在有任务级或有据因果使用证据时计入受外部监督的工作。区分实际交付的实训支持、有偿职责及单独制作。核实实际场馆有别的能耗边界。

- 选定流：经核实教育性技术任务的接收方电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_placement`
- 来源：`edinburgh-technical-arts-hnd`, `eu-pef-2021`

###### 有凭证技术实训布景物品的外购道路运输（`contracted_scenery_freight`）

采用实际承运质量、方式及分段路线，外包且可核实时分配返程。区分其他制作出行或运输及独立租场费用。货物质量距离不匹配时单列相容供方基准。

- 选定流：有凭证技术实训布景物品的外购道路运输
- 流属性/单位：运输服务 / tkm
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_placement`
- 来源：`edinburgh-technical-arts-hnd`, `theatre-green-book-v2`, `eu-pef-2021`

### 过程：工作室、工坊及剧场共用服务（`studio_utilities`）

#### 输入

##### 产品流

###### Granton 共享剧场设施使用的电网电力（`shared_pass_venue_electricity`）

用实际账单用电及扣除单独追溯设备或供方用电后的表计余量。按服务时间和面积或实测因果替代依据分配共享通风、共同照明及实测负荷。

- 选定流：Granton 共享剧场设施使用的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site`
- 来源：`edinburgh-pass-venue`, `eu-pef-2021`
- 数量范围：PASS 共用场馆公用电力余量核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：识别独立舞台及租用等活动后分配给项目的共用场馆电量除以剔除独立灯光、音响和其他直接仪表范围后，同时段独立实测场馆池余量。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### Granton 场馆服务用自来水（`shared_building_tap_water`）

纳入实际单独归属的场馆用水，含实测卫生或相关作业场所用水。确定实际用途及市政排水或其他去向。按观察的实物驱动量区分公众、租赁和学校使用。

- 选定流：Granton 场馆服务用自来水
- 流属性/单位：体积 / m3
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site`
- 来源：`edinburgh-pass-venue`, `eu-pef-2021`
- 数量范围：PASS 进水账户分配核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：m3/m3
  - 基准：从共用建筑供水分给项目的实际自来水量除以扣除独立供水流以后，同场址及区间同边界的正独立交付饮用水表量。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

#### 输出

##### 废物流

###### 可归属场馆使用后进入市政下水道的卫生污水（`venue_sanitary_wastewater`）

仅对经核实实际排口建模。排除另行收集的工坊废水、蒸发水或其他去向。对账可实测或有据平衡。

- 选定流：可归属场馆使用后进入市政下水道的卫生污水
- 流属性/单位：体积 / m3
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site`
- 来源：`edinburgh-pass-venue`, `eu-pef-2021`

### 过程：技术及可回用布景资产阶段（`production_asset_life`）

#### 输入

##### 产品流

###### HND 使用的舞台灯光控制台（`technical_lighting_control_desk`）

核实实际安装或租用控制台的身份、清单阶段和项目及其他场馆职责的使用。按设备关联使用分配，避免设备及场馆服务贡献重叠。

- 选定流：HND 使用的舞台灯光控制台
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`edinburgh-pass-venue`, `edinburgh-technical-arts-hnd`, `eu-pef-2021`

###### HND 使用的舞台音响调音台（`technical_sound_mixing_console`）

匹配独立音响设备型号及全体服务用户中实物可归属使用。制造和最终处理与用电及已覆盖的独立采购租赁区分。

- 选定流：HND 使用的舞台音响调音台
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`edinburgh-pass-venue`, `edinburgh-technical-arts-hnd`, `eu-pef-2021`
- 数量范围：调音台全寿命使用核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：desk-hour/desk-hour
  - 基准：实际调音台资产可归属技术教学的运行小时除以同一台设备在教学、排练、租借及商业演出中有据的正全寿命运行小时。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 投入教学资产池的可回用布景框架（`reused_scenery_frame`）

仅在证实实际留用回用且确认框架及实物构成时，将其单列为资产。其上游材料负担仅归属一次，并区分安装、教学准备及使用。若已归属建造投入，不再叠加组件制造。

- 选定流：投入教学资产池的可回用布景框架
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`theatre-green-book-v2`, `edinburgh-technical-arts-hnd`

#### 输出

##### 废物流

###### 废弃舞台音响调音台（`retired_stage_sound_desk`）

将已识别废弃调音台及其设备组与实际电子废物接收方对账。继续使用或转移须记录为保管转移。仅在经核实处理清单按相容单台设备计量时，将本卡件数用于处理。接收过程以 kg 为单位时，件数仍用于保管追溯，处理按同一设备或已对账设备组有独立证据的接收净质量计算。取得去皮的称重或接收凭证，单独处理的已拆附件须分列。采用有记录的前瞻寿命情景时，使用同型号同配置且所含部件及处理边界一致的设备规格。数量或接收处理路线缺少依据时保留为未决。沿用原全寿命实物动因一次分配匹配处理负荷，仅在购置、租赁或资产数据集未涵盖时另计处理。

- 选定流：废弃舞台音响调音台
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`edinburgh-pass-venue`, `theatre-green-book-v2`, `eu-pef-2021`

### 清单适用规则

仅在实际教学活动、场所或关联库存有实物证据时，采用对应的独立交换。按其真实物理属性、供应和接收边界补录测得的制作原料、技术服务或电力、燃料、废物流和排放。场馆设备介绍、过往制作或行业指南不能替代实测批次数量、用时及资产使用。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `partition_technical_events` | 共享技术班组、舞台任务及学员 | 分配前确定任务目的和实际供方。将直接追溯的工作室作业、物料领用、监督及舞台提示归属相应服务。同一灯光或音响活动在全部学员及表演团体间只记录一次实物活动，个人参与另计。记录所有制作角色、便利技术安排、支持部门和接收方经营者。剩余共享任务按与实际贡献或有据容量匹配的因果实物依据分配。 | `edinburgh-technical-arts-hnd`, `edinburgh-pass-dance-festival`, `eu-pef-2021` |
| `partition_stage_and_market` | 实训实践、公开制作及独立有偿服务 | 分离独立租赁、表演工作、接收方雇佣及其他对外供给工单。仅在实际演出或已交付技术服务、供给方以及合同验收、交易或场馆交接均获核实时记录联合市场产出。在独立实际场次或服务量基准记录其数量。确有无法避免的共享活动时，按在相应交换上适用的计量设备工况、专属库存、电路运行时间或有凭证服务分区，分配实测准备、排练、演出、收尾和待机负担。对账各合作方及面向观众的使用。公开展示本身不能证明出售。重要负担不能分开时，不出具完整教育清单。 | `edinburgh-pass-venue`, `edinburgh-pass-dance-festival`, `theatre-green-book-v2`, `eu-pef-2021` |
| `allocate_scene_returns` | 布景、布景库存、留存道具及废物 | 明确每件布景、道具及板材在拆台后的实物材料来源及路径。区分归还、继续回用、为其他活动保留、实际对外供给及有凭证废物。耐用物品留用时，购置及制造负担在实际及有依据预计用途间只归属一次。原队列专用制作或练习耗材单列。借出或归还不是新增生产，也不自动给予替代抵扣。 | `edinburgh-technical-arts-hnd`, `theatre-green-book-v2`, `eu-pef-2021` |
| `allocate_common_room_loads` | 共同场馆公用设施及预留时段 | 分配前从匹配总表扣除已直接归属各分表。共享空间通风或供暖采用实际服务面积时间，技术供电采用有凭证负荷状态，用水采用末端用量或适用占用。区分校园及外部实际供给，涵盖所有制作合作方、租赁用户、表演者、技术人员、教学小组、适用观众区用途及有据空档或空闲时段。共同待机只计一次，剩余未分配负荷另报。 | `edinburgh-pass-venue`, `theatre-green-book-v2`, `eu-pef-2021` |
| `allocate_complete_use_life` | 自有及租用技术和场馆资产 | 按声明研究方法筛查重要资本品，将归属份额匹配已核实工坊、灯光、音响、信息技术或布景及场所资产的完整使用寿命。纳入全部经营者的历史及适当有凭证未来作业、独立实训及商业演出、租赁、空闲或预留和继续使用。记录实际或有据寿命、供方覆盖、维护、更换及最终处理。直接与共享使用采用相同全寿命边界。区分有效寿命和持有或租用期限，避免与实际服务数据集已覆盖资本重复。 | `edinburgh-pass-venue`, `theatre-green-book-v2`, `eu-pef-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `collect_pathway` | `hnd_instruction` | 一条符合条件完整路径及相关工作台或打印负荷 | 课程及实际阶段日志、获批考核及参与、工作室和设备记录 | 去标识学员号、HND 版本和交付路径、一二年级活动、角色、出勤和持续时间、可用性证据、作品集或实践考核、许可安排和延期工作、实际打印或剪辑工况 | 将实际学习、班组及实习职责和考核交付关联各学员。对账转入转出、中断、再次进入及实际有效交付。按实际任务及场址记录已归属实物资源，或将共享资源追溯到表计池。 | 件、min、kWh 及 kg | 逐角色、参与及终结活动，按期记录实物量 | 完整一二年级周期及关联准备与收尾 | Granton 及经核实相关教学、接收方和考核地点 | 每参考流 | 获准供给、实际角色时间及考核交付或实测使用、去标识对账 |
| `collect_scenic_material` | `scenic_and_props` | 布景制作及道具库存耗用 | 项目、物料、供应、工坊库及借用记录 | 资产或物料批次、来源及等级、购买方、实际规格、需要时含水或密度、实测出入库、回用投入、切割或组装损失、日期及实际任务 | 用物料清单及库领用追溯布景及道具实际活动。观察实物量及实际组件或液体等级，识别共享，至归还或转移保留批次关联。 | kg 及 Item(s) | 按领用、制作任务、阶段及库存对账 | 实际准备、制作、活动实施及终止时段 | 实际工坊、工作室、供给道具库及场馆 | 每参考流 | 实测投入、物料种类、接收凭据及同期活动证据 |
| `collect_scenic_fate` | `scenic_and_props` | 留存库存、实际交付及布景残余 | 拆台、归还及仓储台账、库存平衡、转移或废弃凭据 | 物料和物品、原批次、结构状态、实际重量和单位、明确回用或租借归还、留存库存、交付产品、观察的废物接收方、实际处理和报告日期 | 核实各实物去向，监测物料平衡，追溯职员或外部责任。按相容属性及污染情况或液体及废物分类记录组件。不假定临时布景库存或后续用途的路线。 | kg 及 Item(s) | 按归还、转移、库存结算、处置或交付任务 | 从工坊及使用至拆台或佐证关联下一阶段 | 实际经手的机构、供方、场馆及最终接收方 | 每参考流 | 清单与交接凭据或资产保管记录 |
| `collect_stage` | `technical_production` | 舞台需求、活动模式及教育或市场角色 | 制作工作安排、任务及场馆日志、末端或电路计量及外约凭据 | 活动及角色、参与者、课程或承租方、实际日期、监督工作及房间、排练、工作通知、演出、前后及闲置状态、匹配设备功率及工况、独立商业交付及供给单位 | 将提示及设备日志关联带时活动及实际用户。仅在缺少同范围分表数据时采用实际运行功率和时间。独立核实市场或外约产出，且与总表对账完整电力边界。 | min、kWh 和实际原生供给活动量 | 按活动及相关计量时段 | 实际准备、检查、运行演出、拆台直至归还资产 | 实际工作室、舞台或外部制作及适当计量电盘 | 每参考流 | 活动角色证据、可复核计量、独立定义场地和运行边界 |
| `collect_placement` | `industry_practice` | 课程实习活动及任何实际对外交付 | 正式实习证据、指导日志、外购范围、舞台记录及货运托运单 | 队列和学员、接收方和实际任务、监督时间及资源身份、便利替代安排、业主交付、有偿工作情形、实际行程段和承运质量、服务分项及自有或租用阶段 | 将实习任务及实际出勤与课程匹配。分离独立有偿工作，识别重叠共享支持、供方使用及场地租赁。适用时纳入实际货物质量距离或有凭证原生基准。 | 按相应基准使用 min、kg、kWh 及 tkm | 按接收方活动、实训时间及运送批次 | 实际实习参与及直至收尾的归属支持 | 各经核实实习接收方、相关工作室、独立供方及路线 | 每参考流 | 实习约定、经核实出勤及不同公用设施与服务记录 |
| `collect_site` | `studio_utilities` | 场馆公用设施、独立租赁及余量负荷 | 表计结构、设施排程和合同、租用方末端用途及处置数据 | 场所、日期、表计及分表边界、实际账单及负荷量、房间面积及所供气候调节、实际工况、工作及预留、合格使用和其他受益方、处理和非市政排放路线 | 将计量总分表及租赁数据集与实际服务分区和经营者对账，采用匹配运行及空闲状态，分类用水投入及实际排放去向。匹配分配驱动量前去除重叠。 | kWh、m3 及面积时间 | 按运行及公用设施时段 | 观察的项目相关准备、活动、关停及有依据空闲 | 各场馆及其适用共用设施和服务点 | 每参考流 | 有界场所运行、相容表计关系及账单或供方凭据 |
| `collect_assets` | `production_asset_life` | 经核实设备及布景组件寿命交换 | 资产及仓储记录、权属或租赁、使用及退役数据 | 资产及阶段、实际资产年龄、实际供给及权属、按全部角色的时间与使用、制造和维修数据集、更换及可用或闲置时段、可能转移及维护或寿命终结。报废调音台须记录设备或设备组标识、型号、配置、实际件数、保管或废弃去向、接收方、处理单位及阶段覆盖。接收过程以质量计量时，保留匹配接收净质量 kg、皮重及单独处理附件记录。有据前瞻处理情景应保留匹配设备规格及所含组件。 | 确定全寿命物理驱动量及有凭证阶段影响。使用及根据的未来分配关联自有、租用或留存设备、建筑构件及道具，避免采购服务或回用制作物料重叠。对账实际废弃的件数与再用或转移件数。仅在接收方清单与设备相容且按单台计量时采用按件处理。质量计量的处理采用实据支持的同设备或同设备组接收净 kg。核实实际路线，处理采用相同全寿命分配动因，剔除资产、购置及租赁数据已涵盖阶段。数量或接收路线缺证须记为未决。 | Item(s)、kg、设备小时或面积时间 | 按资产变动、实际时段及清单结束 | 所有已用及有依据预计剩余使用寿命 | 实际自有、租用及借用的工坊、舞台和设施构件 | 每参考流 | 资产台账、技术范围、耗用对账、经核实的保管和接收路线、匹配处理单位及净实物量和寿命阶段覆盖 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `derive_hnd_delivery_count` | 核实队列及参考计数 D | 将申请、实际完整路径入学者、开课、实际一二年级供给、退出、HNC 提前离校、角色变化、实习及实际课程考核记录按不同状态对账。对完整供给必需路径且有凭证确实参与的独立符合条件学员计一次。仅在所选路径及关联资源边界保持完整时，将获准替代角色、转入转出或阶段进展证据关联到同一完整交付且只计一次。路径学业结果及获证单列。 | 完整关联路径、实际参与、观察实习及适当考核记录 | 以件计的经核实独立已交付完整 HND 路径 D | `scotland-hnd-isced5`, `edinburgh-technical-arts-hnd`, `edinburgh-class-2026` |
| `close_scenic_balance` | 物料购置、布景交接及残余去向 | 将期初库存和有凭证入库与期末库存、实物净领用及对外转移对账。按相容组件形态，对账领用及归还、回用、退役或废物质量。需要时依据实测或供方特定证据从核实尺寸换算质量。对留存的分阶段资产转移，附有凭证的生产阶段、寿命及匹配成分和状态。同一物料不能同时计入归还及处置，实际残余物按核实来源及接收方单列。 | 仓储和项目记录、实测质量或已核实换算以及交接或接收方记录 | 按匹配组件及角色计量的实物库存、供给物料及废物 | `edinburgh-technical-arts-hnd`, `theatre-green-book-v2` |
| `reconcile_stage_power_and_load` | 匹配舞台、计量及活动能耗 | 对各项单独有证据末端用途采用实测交付 kWh，或以观察功率 kW 乘匹配运行或待机小时求 kWh，同一时间段只计一次，铭牌值不作实测工况。相应共用表计扣除有凭证末端负荷。按所有受益方和有据空闲使用的驱动量占比分配实物相容余量及相关产出工况。保留运行状态，分列电盘、房间或供方边界。 | 匹配能耗、电路状态、活动、参与单位、直接归属量及完整驱动量 | 按阶段、设备边界及服务归属并对账的能耗 | `edinburgh-pass-dance-festival`, `edinburgh-pass-venue`, `eu-pef-2021` |
| `allocate_hire_and_phase_life` | 独立服务和完整资产使用 | 用实际验收或合同边界核实任何商业供给的演出或技术服务，将其实测范围与 D 分列。纳入的情景按有凭证的完整使用寿命设备工况、相关结构面积时间或核实回用周期份额，乘以各不重叠资本阶段量。分别处理先前及未来阶段、独立租赁和客户情景，匹配剩余共享时段、完整资本使用量及总持有量。采用 tkm 时，外购道路货运的各匹配路段以实际吨数乘实际可归属公里数。 | 观察的独立产出及实物流转、全寿命驱动量及阶段范围、实际服务路段 | 实物归属全寿命交换、独立市场证据及相容运输单位 | `edinburgh-pass-venue`, `theatre-green-book-v2`, `eu-pef-2021` |
| `normalize_technical_hnd` | 已分配完整队列及 D | 在匹配完整项目边界内汇总物理相容合格量，含可归属准备、完成及取消活动、实践、关停时段、退出或部分交付、有凭证的关联实习及返工。各总量除以同一经验证的正整数 D。实际场馆使用、实习或角色边界存在重要缺口时披露部分覆盖。不能从获证数量推定缺失清单或独立商业数量。 | 完整匹配实物交换清单及已验证队列 D | 每条完整路径的可实物归属交换量 | `edinburgh-technical-arts-hnd`, `edinburgh-class-2026`, `eu-pef-2021` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `verify_course_and_crew` | 实际 HND 路径及各阶段参与 | 核查实际版本及日期、两学年范围、角色和场所、受监督实习以及集成实践或作品集考核。参与者使用去标识数据，区分必要参与与考核结果并保持资格证据的事实边界。 | 获准排程、实习、交付完成或阶段证据及去标识对账 |
| `verify_technical_scope` | 场馆、制作及计量 | 报告实际表计和技术角色覆盖、按工况划分的受考核物料与时间、交接、资产阶段及现用方法。说明观察和建模部分及缺失段，区分实测零用量、未知物料及技术运行。 | 带日期活动记录、相容表计日志、设备或空间边界及来源 |
| `verify_common_use_and_fate` | 资产、租赁及市场的独立性 | 核查共享工期及受益方、真实使用阶段归属及独立供给演出或租赁，记录寿命终结路线及共享供给。报告重要实物替代方法的敏感性。每项接受的分配只报告一次，另行展示清单覆盖与估算。 | 布景及设备台账、经签署场馆或实习边界、实际交付及处理记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `check_hnd_route` | 教育及市场边界 | 要求 Edinburgh College 完整一至二年级技术剧场与制作艺术 HND、SCQF 8 及 ISCED 5，且有实际项目交付、实习及考核。拒绝以仅 HNC、衔接提升、学士、独立考核、休闲艺术教学或商业舞台制作及场地租赁替代教育产品。 | `unsd-cpc-92512`, `scotland-hnd-isced5`, `edinburgh-technical-arts-hnd` |
| `reject_ineligible_pathway_count` | 分母 D 及课程路径 | 拒绝缺失、零、负数、非整数或非有限 D、去重未解决的学员、必需实际参与缺失、关联实习不完整及考核范围未知。登记学员、入学或退出获证、签署的实习邀请、演出日期及学员或观众门票均不能代替经验证的完整交付。 | `edinburgh-technical-arts-hnd`, `edinburgh-class-2026` |
| `reject_incomplete_resource_scope` | 库存、实物归属及角色 | 拒绝不相容单位或基准、非正或非有限除数、超出零至一的份额、重复电力或资产阶段、无法解释的库存差异，以及不可核实的独立产品声称或处理。相关教育、商业或场地租赁份额存在实质不明时，披露经核实部分清单，不出具完整结果。 | `edinburgh-pass-venue`, `theatre-green-book-v2`, `eu-pef-2021` |
| `check_equivalent_hnd_delivery` | 路径及场馆交付可比性 | 仅比较完整且有证据等效的 HND 职业范围、实际授课及受监督实践、实习与作品集或实践考核，以及匹配的库存、场馆、资产及市场活动边界。识别舞台配置、场址、能源及项目差异。不得用环境结果排序学生或活动表现。 | `unsd-cpc-92512`, `edinburgh-technical-arts-hnd`, `edinburgh-pass-venue`, `eu-pef-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 下游教育服务生命周期评价可将发布清单作为一份爱丁堡学院技术剧场与制作艺术高等国家文凭完整交付路径的二手数据。 |
| allowed_use | 复用限于同一两年制路径，技术教学与考核、群体和场馆运行、实际实习及接收方职责、材料与共用资产边界须可比。有实质差异时记录并调整，且避免重复计入已含负荷。 |
| excluded_use | 复用范围排除其他高等国家文凭课程、仅修读高等国家证书（HNC）或直接入读二年级的路径、独立供应的制作或场地租赁服务、独立考核、获证成果及后续教育。 |
| required_metadata | 供方、明确路径及入学版本、两个年份、参与出勤及边界、班组、场馆、接收方及考核角色、实际库存与产出、设备及公用设施边界和完整寿命归属 |
| required_quality_disclosure | 实际观察、不确定性、缺失来源或覆盖、独立供给活动及清单边界、预计资产寿命和末端用途范围 |
| update_trigger | 课程版本或考核变化、新场馆或接收方、技术和占用变化、物料寿命或供方边界变更，或有关实际计量份额的新反证 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-92512` | official_guidance | [联合国统计司，CPC 3.0 解释性说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), 2025 年 6 月，PDF 第 503 页 | 短周期高等职业教育及相邻学士层级 |
| `scotland-hnd-isced5` | official_guidance | [苏格兰政府，苏格兰资格及联合国教科文组织 ISCED 层级](https://www.gov.scot/publications/scottish-qualifications-unesco-isced-levels/), 2015 年 9 月，SCQF 7 至 10 级各行 | SCQF 8 级 HND 对应 ISCED 5，与 HNC 及学士行区分 |
| `edinburgh-technical-arts-hnd` | official_guidance | [Edinburgh College，技术剧场 HND CR1PLAYB26](https://www.edinburghcollege.ac.uk/courses/browse/technical-theatre-hnd-cr1playb26), 2026 年 8 月入学资料，课程概述、学习内容、实习、考核及入学要求 | 具名 HND、两学年及技术与实习考核设计和独立直接进入路径 |
| `edinburgh-class-2026` | official_guidance | [Edinburgh College，2026 届](https://www.edinburghcollege.ac.uk/class-of-2026), 技术剧场与制作艺术 HND 标题 | 同名资格实际交付，与完整个人路径计数及后续版本区分 |
| `edinburgh-pass-dance-festival` | official_guidance | [Edinburgh College，PASS 与苏格兰各地同业参加舞蹈节](https://www.edinburghcollege.ac.uk/news-and-events/news/pass-students-take-part-in-dance-festival-with-peers-from-across-scotland), 2024 年 2 月 6 日，PASS 实际共同舞蹈演出及监督技术职责 | 院系技术向各组供给灯光音响，不提供 HND 队列或商业数值 |
| `edinburgh-pass-venue` | official_guidance | [Edinburgh College，表演艺术场地租赁](https://www.edinburghcollege.ac.uk/facilities-and-services/venue-hire/performing-arts-venue-hire), Granton PASS 剧场，设施及租用说明 | 特定舞台音响灯光资产及独立租赁边界，无项目使用量 |
| `theatre-green-book-v2` | official_guidance | [Theatre Green Book，制作可持续性指南](https://theatregreenbook.com/wp-content/uploads/2024/03/TGB_v2_Productions.pdf), 第 2 版，PDF 第 7、11–12 页 | 回用、归还和布景物料安排、记录及残余物背景，无案例默认量 |
| `eu-pef-2021` | official_guidance | [欧盟委员会建议 (EU) 2021/2279，PEF 附件 I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), 第 4.4.3、4.4.4 和 4.5 节，PDF 第 54、59 及 87 页 | 运输、附条件资本品重要性及实物分配，无技术剧场系数 |
