---
pcr_id: pcr.business-and-production-services.support-services.disinfecting-and-exterminating-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 消毒和除害服务

## 1. 范围与适用性

本 PCR 适用于在一处约定的普通住宅，为室内常见虫害单独委托、实际履行且由客户接受的一个非化学热干预服务批次。房管组织为委托及接受方，独立专业承包人为直接服务供应方。要求相匹配的委托、经核实的实际履行记录和有日期的完工确认。一个已接受批次可包括多次上门。仅使用受控引用和粗粒度的室内及气候类别核实约定和实际服务的住宅范围。未履行或取消的单次上门不能独立证明交付。计量所委托服务的完成，后续复发不影响本次已完成服务的计数。

英国住房监察专员 Greatwell Homes 第 202107843 号决定第 19—21 段及第 44 段第 2 项，记载单独安排的非化学服务、专业承包人实际完成的上门工作，以及房管客户确认约定系列已完成。该决定将这批服务与前期另行供应的工作、后续复发及修复分开。决定可以佐证服务实际发生及客户对完成情况的确认。公开材料未提供原始工单、私有签认记录或批次资源用量。

独立的 Sanctuary Housing Association 第 202233982 号决定第 17—20、57—59 及 62 段，将未完成尝试和取消与随后由房管组织内部记录确认的实际热干预服务分开。更广的项目和后续工作另列。该案例支持区分计划和实际履行，无法推定两个案例服务相同、各住宅单元均已完成或具体实物资源用量。两份决定均未提供本 PCR 所需的资源清单或确认能源载体。

CPC 3.0 子类 85310 涵盖非农业虫害防治及其他消毒和除害服务。本 PCR 仅适用于其中单独供应的普通住宅非化学热干预服务。排除农业虫害控制（86119）、一般清洁（85330）、熏蒸、化学干预、其他独立虫害服务、建筑修复、财物或居民搬迁、车辆处理、卫生和住户活动。将独立勘查、不能拆分的捆绑工作和新委托后续处理分开。该 PCR 盘查供应方实物资源。委托及完成证据用于确定约定边界，不含干预条件、个人信息、成效或安全评估。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.disinfecting-and-exterminating-services |
| classification_refs | CPC 3.0 85310 消毒和除害服务，范围更窄 |
| covered_products | 为约定的一处住宅内普通虫害实际完成并被接受的一个非化学热干预服务批次 |
| excluded_products | 农业、清洁、熏蒸及化学工作、其他虫害服务、独立勘查、修复、住户活动、车辆及不可拆分的混合服务 |
| representative_product | 有房管客户确认的、专业承包人完成的普通住宅热干预服务委托批次 |
| production_route | 核实房管客户所委托范围和可归属调度 → 记录实际履行及相关实物资源 → 核对设备归还、完工及客户确认 |
| market_state | 委托工作已实际交付并接受，具备有日期的证据及可归属的资源边界 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 对象 | 履行一个范围明确的住宅非化学热干预服务批次，并取得房管客户完工确认 |
| 数量 | 一项已完成委托及经核实的住宅范围，包括关联服务访次和约定完工工作 |
| 质量 | 匹配独立房管客户和直接供应方、授权范围、有日期的实际工作及房管客户确认，区分未完成、取消或另行委托。 |
| 时间或周期 | 声明委托及完工日期、可归属工作的核算区间、设备归还及交接。关联跟进仅纳入有证据的范围及截止前工作。 |
| reference_flow_link | accepted_residential_heat_episode |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成并获确认的住宅非化学热干预服务批次 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 房管客户和直接专业方角色; 去标识委托及修订; 普通住宅范围及粗粒度室内类别; 适用的粗粒度气候类别; 经单独核实的非化学服务范围; 批次结束日期及核算截止; 已履行工作及适用访次关联; 有日期的客户确认; 运输与设备责任; 能源来源和实物清单覆盖 |

使用换算系数为 1 的原生单位 Item(s)。匹配的房管客户、承包人、承诺范围及批次只计一次。完工记录重发、多次上门或同批设备周转均不额外计量。之后独立批次须有新的委托及接受证据。独立未履行或范围未核实的服务记为不符合条件。关联尝试若实际耗用资源且最终归属于同一已接受范围，按实际记录归属一次。未完成上门也可能耗用资源。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_episode` | accepted_residential_heat_episode | 物品数量 | Item(s) | 依据 cp_episode_completion 对已匹配、完成并接受的范围计一次。单次上门及后续复发不决定产出计数。 |
| `measure_electricity` | staging_electricity, field_electricity, close_electricity | 能量 | kWh | 仅纳入实际实测或以实物量归属的用电。核对供应商、计量范围及相应阶段。关联数据需要时按 1 kWh 等于 3.6 MJ 换算。选流前核实实际能源载体。 |
| `measure_travel` | service_road_travel | 车辆行驶距离 | vehicle-km | 汇总实际可归属的车辆距离。共用行程按已核实份额归属。区分车辆服务单位、客户出行和供应商已含运输。 |
| `measure_equipment` | contractor_equipment_manufacture, rented_equipment_service | 物品数量 | Item(s) | 只以相符单位计量实际交付的设备租用周转。设备制造使用相容寿命期服务证据。实物投入不决定批次计数。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 房管组织已向独立承包人委托为约定的一处普通住宅提供可单独识别的非化学热干预服务。 |
| starting_condition_role | 纳入已接受服务可归属的承包人调度及资源供应。既有状况、物业一般工作和住户活动作为背景。 |
| product_classification_scope | 一次实际交付并获接受的直接住宅非化学热干预服务批次，具备约定范围和声明的资源核算截止 |
| recursive_input_rule | 核实承包人、房管客户及采购供应商角色。仅按实物归属范围关联另行供应的设备、运输和能源，并核对重叠。 |
| upstream_dataset_requirement | 匹配已核实供电或其他实际能源载体、设备制造或租用、普通运输方式及相容生命周期覆盖。增加输入前查明相应供应服务已包含项目。 |
| disclosure | 声明粗粒度住宅和气候类别、实际服务及接受日期、所含访次和后续边界、适当汇总的工作或供应区域、覆盖和实物证据缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_mobilization` | residential_mobilization | 纳入实际承包人调度、取回和返程及可归属非现场物流工作。核实与委托批次的联系，并区分住户活动、另行承包的勘查和维修。 | `unsd-cpc3-85310`, `ho-greatwell-2023`, `ec-pef-2021` |
| `sb_field_resources` | scoped_service_resources | 纳入实际可归属、为约定服务提供的设备和能源。如由客户供应电力或其他能源，核实后计量其可归属增量。排除日常住户用量及无可拆分实物证据的配套工作。 | `ho-greatwell-2023`, `ho-sanctuary-2024`, `ec-pef-2021` |
| `sb_acceptance` | completion_reconciliation | 纳入已完成委托的可归属对账、设备清单记录及客户交接。后续另行授权工作及一般物业管理在本批次之外。 | `ho-greatwell-2023`, `ho-sanctuary-2024`, `ec-pef-2021` |
| `sb_inventory_coverage` | 所有过程 | 根据场址或供应商证据计量实物量，费用和投诉结论只作背景。报告实际供应职责、重要缺口及识别出的重叠，不含个人信息及干预条件。 | `ho-greatwell-2023`, `ho-sanctuary-2024`, `ec-pef-2021` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| residential_mobilization | 委托批次物流及设备管理 | required | 纳入实际准备、调度及相关返程物流 | 将运输和设备管理归入约定住宅范围 | 实际委托、可归属出行及设备管理记录 |
| scoped_service_resources | 住宅服务实际资源使用 | required | 纳入实际设备及可拆分覆盖的已核实能源 | 履行委托并记录可归属实物交换 | 已核实履行证据及实际现场资源 |
| completion_reconciliation | 完工记录及房管客户交接 | required | 纳入匹配的已完成范围、客户确认和可归属对账工作 | 核实一个已完成并接受的批次 | accepted_residential_heat_episode |

单独记录适用服务确有使用且重要的其他实物交换，例如可归属的具体能源、普通消耗品、设备维护、运输或直接设备与包装废物处理。新增交换须有相符的实际供应方及实物量。不得从历史案例推定能源载体、运输方式或租用安排。以证据记录未发生情况，将不确定或未计量工作列为缺口。环境清单不收集运行参数、设备设置、配置、干预时长或实际干预细节。

### 过程：委托批次物流及设备管理 (`residential_mobilization`)

#### 输入

##### 产品流

###### 可归属的承包人道路出行 (`service_road_travel`)

纳入承包人为实际适用访次及设备运输发生的可归属道路行程，限其他关联供应之外。

- 选定流：服务出行的道路车辆运行
- 流属性/单位：车辆行驶距离 / vehicle-km
- 数量规则：按实际道路车辆距离归属于批次，返程适用距离只计一次，并区分无关停靠。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_service_road_travel`
- 来源：`ec-pef-2021`

###### 设备物流用电 (`staging_electricity`)

纳入承包人场址为适用非现场准备和返程设备管理使用的已核实用电。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总实际用于所含设备管理工作的实测或按实物量归属的电量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_staging_electricity`
- 来源：`ec-pef-2021`

### 过程：住宅服务实际资源使用 (`scoped_service_resources`)

#### 输入

##### 产品流

###### 可归属的现场用电 (`field_electricity`)

只有取得实际单独举证且与适用服务相关的用电证据时计入。核实场址或独立供应方供电。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总该批次已核实可归属电量，剔除日常家庭需求及其他投入已经覆盖的供电。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_field_electricity`
- 来源：`ec-pef-2021`

###### 可归属的可重复用服务设备制造 (`contractor_equipment_manufacture`)

纳入承包人控制且实际使用、制造未纳入其他供应范围的可重复用设备。

- 选定流：可重复用便携服务设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：采用各资产台数的可归属份额。将已核实可比批次周转次数除以相容且为正的寿命期周转次数。另列独立能源。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_equipment_manufacture`
- 来源：`ec-pef-2021`

###### 另行供应的设备租用 (`rented_equipment_service`)

供应商单独证明交付周转单位、且设备租用已实际供应用于适用范围时纳入。

- 选定流：便携服务设备租用
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按匹配单位统计已核实交付的租用周转。剔除已含制造、用品或运输的重复记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_rented_equipment_service`
- 来源：`ec-pef-2021`

### 过程：完工记录及房管客户交接 (`completion_reconciliation`)

#### 输入

##### 产品流

###### 完工对账用电 (`close_electricity`)

纳入可归属承包人交付对账和客户交接的已核实用电。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总实际适用工作的实测或以实物量归属的用电并剔除重叠。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_close_electricity`
- 来源：`ec-pef-2021`

#### 输出

##### 产品流

###### 已接受的住宅非化学热干预服务批次 (`accepted_residential_heat_episode`)

对约定住宅独立委托、实际完成并获房管客户确认的非化学批次计量。

- 选定流：已完成并获确认的住宅非化学热干预服务批次
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_episode_completion`
- 来源：`ho-greatwell-2023`, `ho-sanctuary-2024`
- 数量范围：每个已核实且接受批次的确切计数
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`ec-pef-2021`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_episode_scope` | 跨访次、住宅及独立服务的工作 | 优先将实际直接关联工作归入批次。多个委托共用资源时使用相关实物证据划分。核对各份额，并将修复、其他虫害服务或住户活动排除在批次之外。 | `ho-greatwell-2023`, `ho-sanctuary-2024`, `ec-pef-2021` |
| `alloc_transport` | 承包人实际共用行程 | 将实际服务停靠点和批次匹配并划出直接份额。对其余共用路段依据可证的因果距离或载荷距离划分。将所有份额与实测行程总量核对一次，剔除供应服务已含出行。 | `ec-pef-2021` |
| `alloc_equipment_energy` | 设备制造、租用及服务能源 | 按寿命期内相容且有证据的设备周转分配实际制造。发生用电或其他载体消耗时，使用可直接归属或实测可分离的量。增加资源前核对租用或其他供应是否已含制造、运输或能源。 | `ec-pef-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service_road_travel | residential_mobilization | service_road_travel | 车辆行程及调度记录 | 粗粒度区域、车辆服务类别、汇总距离、关联批次、共用及已含运输 | 核对行程及责任对应批次，不采集路线或住宅细节。仅分配有证据份额。 | vehicle-km | 每次实际行程或有记录的汇总行程 | 实际调度和返程物流 | 粗粒度供应和工作区域 | 每参考流 | 已核实距离及匹配运输责任 |
| cp_staging_electricity | residential_mobilization | staging_electricity | 电表及设备管理记录 | 供应区域、计量覆盖、千瓦时、归属及供应商范围 | 将实测用电或相容用量份额匹配可归属调度及设备归还，核对既有供应覆盖。 | kWh | 每个纳入计量时段 | 实际调度及返程设备管理 | 实际承包人物流区域 | 每参考流 | 计量读数及关联设备管理证据 |
| cp_field_electricity | scoped_service_resources | field_electricity | 电表或供应能源记录 | 粗粒度区域、已确认用电、归属增量、覆盖及批次状态关联 | 将计量或供应商归属总量与接受范围匹配，不保留设置或干预条件。 | kWh | 每个已经核实且适用的计量或供应记录 | 实际适用批次资源 | 已核实供应的粗粒度区域 | 每参考流 | 电力载体、可归属实测量及供应覆盖证据 |
| cp_equipment_manufacture | scoped_service_resources | contractor_equipment_manufacture | 资产及服务周转记录 | 受控资产引用、有记录的周转、寿命期分母及已含生命周期边界 | 将实际资产、已核实的可比周转记录与批次匹配，核实制造覆盖并核对份额。 | Item(s) | 每台实际使用的合格资产 | 有记录寿命期内适用使用 | 粗粒度部署或供应区域 | 每参考流 | 资产、周转使用及寿命期证据 |
| cp_rented_equipment_service | scoped_service_resources | rented_equipment_service | 租赁交付、边界及归还记录 | 供应角色、区域、租用周转数量及单位、交接日期、已包含运输及资源 | 将实际租用交接和归还与批次匹配，对照逐项设备及其他投入核对供应范围。 | Item(s) | 每次已核实交付的周转 | 批次边界内实际交接及归还 | 粗粒度供应区域 | 每参考流 | 可核实交付及供应边界 |
| cp_close_electricity | completion_reconciliation | close_electricity | 电表及完工工作记录 | 供应区域、计量边界、实测千瓦时、归属工作及覆盖 | 将核实读数、实际工作量证据与已核对并接受的批次匹配。 | kWh | 每个匹配计量时段 | 实际结账及交接 | 实际承包人工作区域 | 每参考流 | 已核实读数和匹配完工证据 |
| cp_episode_completion | completion_reconciliation | accepted_residential_heat_episode | 获准委托、实际服务及匹配完工记录 | 去标识委托、范围与修订、主体、覆盖日期、记录访次及有日期客户确认 | 匹配已签发范围、已核实履行活动及有日期的客户确认，仅保留获准引用和粗粒度服务信息。 | Item(s) | 每个已接受批次一次 | 实际委托至完工及资源核算截止 | 粗粒度研究区域及向房管方交接 | 每参考流 | 匹配的授权、交付及确认记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_episode_count` | accepted_residential_heat_episode | 委托、实际交付住宅范围及有日期的确认相符时，计一个经核实完工批次。关联访次、更正、重复沟通沿用同一批次。另行授权后续工作若符合要求，则作为独立批次计量。 | cp_episode_completion 及匹配的授权与完工记录 | 以 Item(s) 表示的已完工并接受批次数 | `ho-greatwell-2023`, `ho-sanctuary-2024` |
| `calc_physical_share` | 共用实物交换 | 将经核实的共用量乘以有直接证据的相关实物用量，再除以相容且为正的总驱动量。使用设备周转时核实周转可比且寿命期总次数为正。核对各份额与源总量并披露缺口。 | 相容实测总量及实物因果用量证据 | 以交换单位表示的归属量 | `ec-pef-2021` |
| `calc_reference_amounts` | 所有清单行 | 对相容可归属量去重并汇总，再除以经核实且为正的已接受批次数。一个已接受批次的分母为 1 Item(s)。每项交换保留自身分子单位。 | 已核对交换量及经核实的批次数 | 每参考流的交换量 | `ec-pef-2021` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | 委托范围及独立服务 | 核实不同主体的房管客户与专业承包人及已委托非化学服务范围。在计量点拆分混合工作，无法拆分时披露边界缺口。 | 获准工单及载明范围的交付记录 |
| dq_completion | 实际履行及房管客户确认 | 将实际访次引用关联已接受批次，并使用有日期的结账。区分已证实完工、尝试、取消、后续复发和新委托。 | 匹配的版本化工单、实际服务记录及有日期的客户证据 |
| dq_inventory | 资源覆盖及可追溯性 | 核实以粗粒度地理分辨率汇总的实际场址、载体及交付单位、设备交接、可追溯的供应商范围及正值分母。披露所有不受支持的数量和已证实的未使用。 | 承包人、计量、资产、出行和供应商记录 |
| dq_confidential_scope | 保密及可比性 | 仅披露汇总环境数量、粗粒度环境分类和获准证据引用。剔除住宅地址、个人信息、虫害物种特征、设备和干预参数及纠纷细节。 | 汇总且访问受控的研究证据 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_commission_boundary` | 适用性 | 要求单独委托的住宅非化学热干预、独立承包人及经核实的已履行并接受范围。排除农业、消毒、无关维修和化学服务。 | `unsd-cpc3-85310`, `ho-greatwell-2023`, `ho-sanctuary-2024` |
| `val_completed_episode` | 参考数量 | 匹配授权范围、已完成工作和客户确认。一个已委托批次含多次上门时计一次。未履行工作、后续复发报告或单独预约不能验证参考流。 | `ho-greatwell-2023`, `ho-sanctuary-2024` |
| `val_physical_inputs` | 清单 | 要求有限且非负的实物量、相容单位、经核实的正值批次数及有记录的独立供应边界。保留重要证据缺口，不使用未经核实的默认值替代。 | `ec-pef-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一个普通住宅非化学热干预服务已完成并获确认批次的生命周期清单 |
| downstream_use | 在有记录的委托、运输、设备和能源边界内对专业方实际服务足迹建模 |
| allowed_use | 在披露室内及气候类别、访次覆盖、资源量及供应边界后比较口径相符的批次 |
| excluded_use | 虫害处置指南、运行或安全参数、个人信息、成效评价、消毒、其他方法或物业修复 |
| required_metadata | 参考流限定、接受证据、去标识范围、服务和核算日期、粗粒度环境、运输、设备分配、能源载体及供应覆盖 |
| required_quality_disclosure | 实物量证据、未计量工作、实际覆盖及分配、待解决交换身份及场址或供应缺口 |
| update_trigger | 委托范围、完工证据、所含访次、能源供应、设备边界、出行、供应商或重要实物数据变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85310 | official_guidance | [联合国统计司 CPC 3.0 释义，2025 年 6 月 30 日，PDF 第 448—449 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=448) | 确认普通非农业虫害防治，并区分一般清洁及农业虫害控制。 |
| ho-greatwell-2023 | official_guidance | [英国住房监察专员 Greatwell Homes 第 202107843 号，2023 年 5 月 12 日，第 19—21 段及第 44 段第 2 项](https://www.housing-ombudsman.org.uk/decisions/greatwell-homes-limited-202107843/) | 记录单独委托、实际专业工作与房管客户确认约定非化学服务已完成。 |
| ho-sanctuary-2024 | official_guidance | [英国住房监察专员 Sanctuary Housing Association 第 202233982 号，2024 年 3 月 28 日，第 17—20、57—59 及 62 段](https://www.housing-ombudsman.org.uk/decisions/sanctuary-housing-association-202233982/) | 独立区分延后或取消与已有记录的实际专业服务完成，以及之后复发和更大项目。 |
| ec-pef-2021 | method_factor | [欧盟委员会建议 (EU) 2021/2279，附件一第 3—4 节](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | 支持确定功能单位、生命周期边界、清单覆盖及实物分配。 |
