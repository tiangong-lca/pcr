---
pcr_id: pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.metal-waste-and-scrap-recovery-recycling-services-on-a-fee-or-contract-basis
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 工业废钢铁的合同干式破碎与磁选回收服务

## 1. 范围与适用性

本 PCR 适用于固定场址按费用或合同提供的服务，对客户所有且在产生端已分类的超尺寸非危险工业废钢铁进行干式破碎和磁选。合格进料含可通过磁选回收的钢铁，不含游离液体，且进场时有记录证明其尺寸或解离程度不符合直接作为工业原料的要求。机械处理须使废料达到后续工业加工所需的状态。进料和验收合格的废钢铁归客户所有。操作方从接收至交接期间负责保管，向客户或其指定接收方交付一个符合验收规格的废钢铁等级，并记录处理残余物的去向后完成服务。 [unsd-cpc3-notes-2025; jrc-waste-treatment-2018; eu-iron-steel-scrap-2011]

可比较的数据集须采用一致的进料条件、处理顺序、验收规格、残余物核算和交接点。排除无实质转化的收集、交易、储存或分拣、自营回收、已可直接工业利用的进料、需要回收非磁性钢种的进料、混合市政破碎进料、车辆、电气电子设备、危险进料、去污染作业、湿式破碎或清洗、面向独立市场的有色金属产品回收、化学回收、重熔以及炼钢。 [unsd-cpc3-notes-2025; jrc-waste-treatment-2018]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.metal-waste-and-scrap-recovery-recycling-services-on-a-fee-or-contract-basis |
| covered_products | 依合同将来源明确的工业产生方所提供的干燥超尺寸废钢铁加工为一个经接收方验收合格的破碎废钢铁等级。 |
| excluded_products | 自营废料回收、来料废钢铁经纪服务、无破碎的尺寸分级、车辆或家电破碎、湿式或化学处理、独立的有色金属回收服务、重熔及钢材生产。 |
| representative_product | 在客户物料链中开展的合同服务，将一个验收合格的破碎废钢铁等级返还客户或交付其指定接收方。 |
| production_route | 接收检查与净重称量、电驱动干式破碎和磁选、除尘、质量检查和合同交接。 |
| market_state | 场址交接门的有偿转化服务。验收合格的废钢铁是记入客户物料账的物理中间品。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 通过干式机械破碎和磁选，将客户的合格工业废钢铁转化为约定等级的破碎废钢铁。 |
| How much | 对同一已核对批组中按接收状态计量的 1 kg 合格净进料完成合同服务。 |
| How well | 客户或其指定接收方依据有日期且明确尺寸、夹杂物和污染控制指标的等级规格验收可追溯的废钢铁产出，并通过可追溯记录确认残余物去向。 |
| How long or cycle | 从验收进场至质量放行和交接的一个可追溯处理批组，包括返工和有记录的残余物出场。批组可跨班次或报告期。 |
| reference_flow_link | `recovery_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 废钢铁合同干式回收服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 按费用或合同提供服务；客户所有权和指定接收方；源头已分类且可磁选回收的工业废钢铁；按接收状态计量的净进料量；尺寸或解离不合格记录；电驱动干式破碎和磁选；带日期的接收等级与验收证据；同一批组和场址交接；产率、残余物去向和质量衡算不确定性记录。 |

在数据集元数据或参考交换说明中声明上述限定信息。参考流的质量属性表示已完成服务所处理的合格进料质量。验收合格的废钢铁质量作为同一服务的单独实物产出报告。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_mass_basis | 服务参考流和所有归一化交换 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 用经校准的衡器称量进料毛重并减去实测车重或容器皮重。每个完成批组中不同的验收进料各计一次。排除拒收来料和包装。即使为干固体闭合计算重建干质量，仍以验收来料的接收态净质量作分母。 |
| solids_mass_basis | 废钢铁进料、合格废钢铁、残余物、粉尘及库存 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 换算前记录毛重、皮重和净重。按同一有据口径比较来自进料的干固体。在影响实质结果时使用成对的含水证据，并单列设备磨耗等外加固体。边界交换量中排除厂内循环。 |
| energy_unit_basis | 计量电力 | 能量 | kWh | 采用仪表原始时间间隔和单位。只有背景清单要求使用 MJ 时，才将 kWh 乘以 3.6 换算为 MJ。保留原始读数和换算基准。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 送达回收场址的干燥非危险工业废钢铁属于客户并已在产生端分类，且有记录证明其尺寸或解离程度未达到明确的接收规格。 |
| starting_condition_role | 客户提供的待合同处理物料。来料作为计量的废物流进入场址门。 |
| product_classification_scope | 收取费用的操作方通过物理转化将不合格金属废料制成达到验收规格的废钢铁中间料。 |
| recursive_input_rule | 将客户来料废钢铁视为场址门的计量转移。追溯其物理来源以确定适用性，避免从废钢铁进料重复链接同一回收服务。较大系统中只链接一次服务。 |
| upstream_dataset_requirement | 将可归属的外购电力、实际消耗或分摊的操作方投入及外购残余物运输与处理链接至具有地域和技术代表性的清单。披露证据缺口并避免重复链接。 |
| disclosure | 声明所有人和保管方、验收与交接点、纳入的设备和出门后的残余物服务、场址门排除的原材料生产与前段运输，以及来源证据的限制。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| gate_receipt | 进料与接收操作 | 记录合同、进料批次、来源、毛重和皮重、进场状态，并指出使来料无法直接使用的具体接收要求。拒收记录不计入服务质量分母，并区分处理前拒收与验收进场后产生的残余物。 | unsd-cpc3-notes-2025, jrc-waste-treatment-2018 |
| gate_operations | 操作方作业 | 纳入可归属的接收搬运、干式破碎、磁选、通风除尘、库存移动、产出检查、返工及交接出场。计量实际生产线，按有据的物理驱动因素将共享场址门活动归入验收来料批组。开展设备供应、维护投入和公用工程的重要性筛查，并说明有依据的排除项。 | jrc-waste-treatment-2018, ec-environmental-footprint-2021 |
| gate_custody | 验收合格的废钢铁产出 | 以有记录的场址门交接结束客户物料转移，由客户或指定接收方验收一个可追溯的废钢铁等级。若验收记录在场外形成，关联场址门质量记录和下游签收证据。验收废钢铁的出场运输及后续加工排除在该服务门之外。 | unsd-cpc3-notes-2025, eu-iron-steel-scrap-2011 |
| gate_residues | 操作方产生的残余物 | 记录每条残余物流的质量、分类、保管责任转移、承运方及实际处理去向。将归属于本服务的运输与处理（包括分包作业）各链接一次清单。客户废钢铁的产生及运至场址门的上游负荷排除在服务清单之外。 | jrc-waste-treatment-2018, ec-environmental-footprint-2021 |
| gate_quality | 产出适用性声明 | 根据签署的等级规格及其尺寸限值、夹杂物容许量和污染控制指标，比较有记录的进料状态与可追溯的处理后抽样或检查结果。记录拒收和返工。合同验收及监管意义的废物终止认定分别取证。 | unsd-cpc3-notes-2025, eu-iron-steel-scrap-2011, eu-waste-treatment-bat-2018 |

## 6. 过程清单结构

在单一前景单元过程的作业记录中区分接收、破碎、磁选、除尘、质量放行和出场。以同一场址门为界汇总对应的计量和物料记录。在内部追踪库存和循环，避免重复计算。对实际发生且有实质影响的其他场址交换逐一建账，包括各项维护投入和各适用直接污染物。若同时报告粉尘总量与各组分质量，记录重叠范围，确保物料闭合只对同一颗粒质量核算一次。 [jrc-waste-treatment-2018; eu-waste-treatment-bat-2018]

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| contract_recovery | 合同干式破碎和磁选回收 | required | 接收、转化和等级验收放行可追溯，且残余物去向有记录 | foreground_production | 每 1 kg 参考流 |

### 过程：合同干式破碎和磁选回收（`contract_recovery`）

#### 输入

##### 产品流

###### 外购电力（`line_electricity`）

使用同一可追溯生产线的接收搬运设备、破碎机、磁选机、除尘和出场电力实测值。共享计量用有记录的运行时间和功率证据归属。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：批组可归属电力除以其验收净进料质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：jrc-waste-treatment-2018, ec-environmental-footprint-2021

###### 替换锤头（`hammer_steel`）

零件规格证实为低合金钢时纳入实际消耗的锤头份额。其他经证实的锤头材料应分别建立交换。磨耗固体有实质影响时，与进料来源的固体分开记录。

- 选定流：破碎机用低合金钢锤头
- 流属性/单位：质量 / kg
- 数量规则：在匹配的零件更换期间，可归属消耗量除以该期间验收净进料质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：jrc-waste-treatment-2018, ec-environmental-footprint-2021

###### 替换滤袋（`dedusting_bag`）

滤袋证实为聚酯且消耗有实质影响时纳入。其他滤材各自单独建账，按 filter_substrate_fate 分开记录滤袋基材与捕集粉尘的质量和去向。

- 选定流：聚酯除尘滤袋
- 流属性/单位：质量 / kg
- 数量规则：在经核对的滤材更换期间，可归属消耗质量除以该期间验收净进料质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：jrc-waste-treatment-2018, ec-environmental-footprint-2021

###### 轴承润滑剂（`bearing_grease`）

使用该配方且影响实质结果时纳入。采用维护库存的净领用量，其他实际润滑脂配方设立单独交换。

- 选定流：锂皂基轴承润滑脂
- 流属性/单位：质量 / kg
- 数量规则：可归属的润滑脂消耗质量除以验收净进料质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：ec-environmental-footprint-2021

##### 废物流

###### 合格废钢铁进料（`intake_scrap`）

此废物流把客户物料转交操作方保管。记录场址门净质量、进料批次、来源，以及不满足直接使用条件的证据。

- 选定流：非危险超尺寸工业废钢铁
- 流属性/单位：质量 / kg
- 数量规则：每完成 1 kg 回收服务计入 1 kg 验收进料，按接收态净质量各计一次。
- 数值来源模式：`fixed_value`
- 适用范围：`generic`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：unsd-cpc3-notes-2025, jrc-waste-treatment-2018

#### 输出

##### 产品流

###### 已完成的合同服务（`recovery_service`）

在已完整核对批组的验收等级产出交接时记录该参考服务。服务数量以进料质量表示，干固体衡算中不增加实物质量。

- 选定流：废钢铁合同干式回收服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：`fixed_value`
- 适用范围：`generic`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：unsd-cpc3-notes-2025, ec-environmental-footprint-2021

###### 验收返还物料（`accepted_ferrous`）

记录每次验收交接的净重及接收方匹配的等级检验结果。物料转移记录保留在客户保管责任链中，并与服务产出分列。

- 选定流：接收方验收合格的破碎废钢铁
- 流属性/单位：质量 / kg
- 数量规则：同一批组的验收废钢铁净质量除以其验收净进料质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：jrc-waste-treatment-2018, eu-iron-steel-scrap-2011

##### 废物流

###### 无市场销售的磁选残余物（`nonmagnetic_residue`）

磁选生产线的未销售混合残余物若实物混收，则记录为一条废物流。生产线单独排出的残余物流逐一记录。注明实际废物分类及去向。

- 选定流：无市场销售的非磁性破碎残余物
- 流属性/单位：质量 / kg
- 数量规则：同一批组的非磁性残余物净质量除以其验收净进料质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：jrc-waste-treatment-2018, ec-environmental-footprint-2021

###### 干式过滤固体（`captured_dust`）

将捕集粉尘作为单独的固体废物称量，链接实际处理清单，并将滤材捕集的粉尘排除出直接空气排放。

- 选定流：干式破碎除尘捕集粉尘
- 流属性/单位：质量 / kg
- 数量规则：同一批组的捕集粉尘净质量除以其验收净进料质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：jrc-waste-treatment-2018, eu-waste-treatment-bat-2018

###### 废弃聚酯除尘滤袋基材（`spent_polyester_filter_bag`）

确认聚酯滤袋曾用于本路线的干式除尘且已移交废物处理时纳入。单独记录清洁后复装、退回、暂存及可复用的部件。基材净质量与附着粉尘及支撑件分别核实。

- 选定流：废聚酯除尘滤袋基材
- 流属性/单位：质量 / kg
- 数量规则：将匹配使用期间内可归属且已移交的基材实测净质量除以同批组验收净进料质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`filter_substrate_fate`
- 来源：`cpe-metal-recycling-filter-media`；`epa-fabric-filter-bag-cake`；`eu-waste-treatment-bat-2018`

###### 处理后拒收的废钢铁（`offspec_ferrous`）

记录破碎后因不符合规定等级而无法放行、并送废物处理的废钢铁。返工物料计入在制品，直至确定最终验收或废物去向。

- 选定流：待处理的不合格破碎废钢铁
- 流属性/单位：质量 / kg
- 数量规则：同一批组送处理的不合格废钢铁净质量除以其验收净进料质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：jrc-waste-treatment-2018, eu-iron-steel-scrap-2011

##### 基本流

###### 直接排向空气的颗粒物（`released_dust`）

纳入破碎线直接排向环境空气的颗粒物。采用粒径口径明确、互不重叠且可合并的排气筒和无组织排放估计。筛查组分并补充相关且表征明确的物质，核算总量时避免重叠。

- 选定流：排向空气的总悬浮颗粒物
- 流属性/单位：质量 / kg
- 数量规则：同一批组有场址证据的直接释放颗粒物质量除以其验收净进料质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：jrc-waste-treatment-2018, eu-waste-treatment-bat-2018

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| one_contract_function | 服务和返还废钢铁 | 本方法适用于一项购买的转化功能，以客户所有权、一个验收等级和一项合同处理费为证据。将作业及其残余物处置义务归入该服务。在同一客户物料账中单独记录废钢铁返还。下游链接该物料时，同一服务清单仅链接一次。 | unsd-cpc3-notes-2025, ec-environmental-footprint-2021 |
| multioutput_limit | 共享设备与附加功能 | 归属共享负荷之前，利用计量投入或物理驱动因素细分独立的生产线或批组。若有第二项独立规定的回收服务、可独立销售的共产品，或操作方保留或销售回收物料，应单独作出多功能判定。此类产出与作业无法拆分时，暂列于本 PCR 范围以外，不按质量或收费推断产品份额。 | ec-environmental-footprint-2021, jrc-waste-treatment-2018 |
| no_credit | 验收废钢铁与废物流 | 记录物料实际去向。服务清单不得扣减避免原生钢材生产、避免填埋或能源回收的负荷，也不得以无据的替代、价格或产率计算抵扣。额外的回收核算仅在单独研究中应用，明确其方法并核对服务与物料清单。 | ec-environmental-footprint-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| intake_and_title | contract_recovery | 进料与所有权 | 合同、场址地磅和进料检查记录 | 合同与场址、收费基准、所有人、产生方、批次、毛重、皮重和净重、时间、进料规格及不合格项、目视检查和磁性证据、验收或拒收 | 采用经校准的场址地磅及记录的容器皮重。 | 毛重、皮重和净重以 kg 计。 | 记录每车来料。 | 对应处理批组的进料记录，在收货时注明验收或拒收及其日期。 | 合同规定的回收场址及其进料门。 | 将验收负载关联至处理批组。每批验收负载的净重在完成服务分母中计入一次，排除拒收负载。 | 保留地磅校准及皮重记录、进料检查证据，以及载明去向和证据的拒收台账。 |
| production_and_energy | contract_recovery | 生产与电力 | 生产线运行、计量、维护和外购作业记录 | 批组和生产线、运行和返工时间、含单位的起止电表读数、闲置或共享时段、设备功率、维护领用和更换活动 | 使用生产线运行台账、起止仪表读数和维护记录。外购作业收集供应方特定的消耗数据。 | 保留仪表原始单位，电量以 kWh 计，消耗的维护材料以 kg 计。 | 记录每次生产运行和计量区间，包括返工。 | 对应批组、计量区间和部件更换区间。 | 对应回收生产线、可归属的共享设备及外购作业。 | 将电力和操作方投入归属同一批组，或采用有记录的物理驱动因素。 | 保留仪表核查、生产线和维护台账、共享计量归属的运行时间和功率证据以及供应方数据。 |
| product_release_and_residue | contract_recovery | 产品放行与残余物 | 进出场称重、在制品、等级验收和残余物出场记录 | 独立称量的毛重和皮重、库存与返工状态、接收方及货批、实际规格和质量实测、含水证据、承运方、废物分类、处理路线及签收 | 独立称量场址门交接的毛重和皮重。按同一边界称量期初及期末在制品。 | 进出场和库存质量以 kg 计。保留含水和等级证据的原始单位。 | 记录每项交接或出场及期初、期末在制品。 | 将交接和出场与对应批组关联，库存记录采用同一核算区间。 | 回收场址门及其库存边界，并关联客户或指定接收方及实际处理证据。 | 按对应批组记录每项交接或出场。分别记录验收废钢铁和各项残余物，并核对库存和返工。 | 取得操作方检验、关联的客户或指定接收方验收、实际处理凭证。保留含水证据及进出场和库存称重记录。 |
| direct_releases | contract_recovery | 直接排放 | 场址监测和场址特定排放估算 | 控制设备、运行条件、排放点、监测日期、排气流量、代表性浓度与运行小时、无组织排放评估、检出界限、受纳环境介质 | 使用场址实测或有据的场址特定估算，评估间歇排放和检出限。 | 排气流量和浓度保留原始单位，运行时间以小时计，估算释放颗粒物质量以 kg 计。 | 记录各次监测或估算，并评估间歇排放。 | 对应批组的监测日期、代表性运行条件和运行小时。 | 回收生产线、其排放点和无组织排放，以及实际受纳环境介质。 | 合并对应批组内互不重叠的排气筒和无组织排放估计。将滤材捕集粉尘与排向环境的粉尘分开记录。 | 保留有日期的监测或估算依据及检出界限。披露实质性缺口，且不得用零代替。 |
| filter_substrate_fate | contract_recovery | 已卸滤袋材质、使用期间及去向 | 部件规格、安装与更换记录、净重证据及处理接收凭证 | 除尘器及滤袋标识、聚酯材质、安装与拆下时间、服务的生产线和批组、拆卸与转移状态、毛重和皮重、粉尘与支撑件质量、接收方及处理方式 | 核对部件规格和实际使用。用安全的称量或可追溯成分记录确定基材净质量，核实去向并记录共用设备各批组的归属依据。 | kg | 各更换、暂存变化及移交事件 | 可核实的滤袋使用期间及相关废物移交 | 本路线的干式除尘设备及对应废物移交点 | 每 1 kg 参考流 | 实际材质与使用记录、基材质量依据、称量校准及接收凭证 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| completed_service_mass | 服务分母 | 汇总可归属于已核对完成批组、初始验收且未重复的来料接收态净质量。完成批组有接收方验收合格且质量大于零的产出，并记录所有其他物料去向。分列未结或全量失败批组并披露其物料和负荷。若影响所声明的代表性且无法合理归属，则暂缓数据集以待审查。 | 进料、库存、放行与出场记录 | 每个完成批组处理的验收进料 kg | unsd-cpc3-notes-2025, ec-environmental-footprint-2021 |
| normalized_inventory | 批组清单与验收产率 | 将计量或重建的交换总量除以匹配的验收净进料质量。按同一分母计算验收废钢铁产出，报告每 kg 服务对应的验收废钢铁 kg。汇总可比较的已闭合批组时，以分子之和除以分母之和。保留原始单位并单独报告干固体衡算。 | 批组交换总量与验收净进料质量 | 每 1 kg 参考流的交换量与验收物料产率 | ec-environmental-footprint-2021, jrc-waste-treatment-2018 |
| dry_solids_closure | 每个匹配批组或已核对会计期间 | 按一致的、来源于废钢铁进料的干质量口径，闭合残差等于进料加期初库存，减去验收废钢铁、各项出场残余物、空气颗粒物和期末库存。磨耗和其他操作方投入的固体有实质影响时，与进料来源的各项分开。排除内部返工移动，明确报告剩余残差。合并核算区间前核对任何含水修正、跨期库存或拆分。 | 称量的场址门物流与库存、含水证据、磨耗和粉尘估计 | 有正负号的质量残差和不确定性，单位 kg，单独区别于交换估计量报告 | jrc-waste-treatment-2018, eu-waste-treatment-bat-2018, ec-environmental-footprint-2021 |
| net_spent_polyester_filter | spent_polyester_filter_bag | 用实测净质量或经核实的含尘毛重减去皮重、粉尘和支撑件质量求基材净质量。将可证实的移交质量按共同设备实测物理驱动量归属至服务期间各批组，再按 normalized_inventory 除以同批组验收净进料质量。滤袋基材属于操作方投入来源。附着粉尘仅计一次。若无法核实拆分，保留实际混合废物流及其去向，并将基材量记为未解决。 | filter_substrate_fate, production_and_energy, product_release_and_residue | 每 1 kg 参考流所归属的废聚酯滤袋基材 kg | eu-waste-treatment-bat-2018, cpe-metal-recycling-filter-media, epa-fabric-filter-bag-cake |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_custody | 每个批组 | 将进料身份、物料保管责任、设备记录、所有去向和一个验收等级关联至同一场址、合同和时段。未结批组的数量仅可用于库存核对。 | 签署的合同或工单、进出场称重单、运行与库存台账、检验与放行证据。 |
| dq_closure | 质量记录与计算 | 评估前根据衡器校准、样本代表性、库存和含水不确定性与粉尘估计，制定适合目的的闭合容差。调查超差情况。不得采用默认产率、强行闭合数值或将未知差额当作粉尘。 | 皮重与校准记录、不确定性计算、修正依据和待解决差异记录。 |
| dq_support | 公用工程、维护、排放与残余物处理 | 使用覆盖所声明场址、选用技术和批组区间的记录。说明计量归属、来源和不确定性、实际受纳环境介质和残余物处理证据。披露未获支持的背景清单并审查实质性缺失交换。 | 仪表核查、供应方数据、生产线台账、维护与监测记录、废物承运与处理签收。 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_scope | 适用性 | 缺少合同及客户所有权、范围内进料、无法直接使用的记录或实际转化及磁选证据时不予接受。 | unsd-cpc3-notes-2025, jrc-waste-treatment-2018 |
| validate_gate | 验收产出和残余物路径 | 要求可追溯且有日期的等级规格、进料及成品状态证据、接收方验收和残余物各自去向。未经确认或全量不符合等级时，服务证据不完整。 | unsd-cpc3-notes-2025, eu-iron-steel-scrap-2011, eu-waste-treatment-bat-2018 |
| validate_quantity | 参考值与匹配的质量衡算 | 要求一个 1 kg 服务产出和单独核算的实物交换。核验匹配且为正的分母、一致的期初期末库存、进料无重复，以及质量衡算差异处于基于不确定性制定并有记录的容差之内。标记无法解释的差额和跨不匹配计量、库存、称重或放行区间的汇总。 | jrc-waste-treatment-2018, ec-environmental-footprint-2021 |
| validate_burdens | 归属和直接排放 | 要求操作方投入按计量或有据的物理驱动因素归属，空气排放和残余物去向可审计。检查下游使用是否重复核算服务负荷或纳入无证据的抵扣。 | jrc-waste-treatment-2018, eu-waste-treatment-bat-2018, ec-environmental-footprint-2021 |
| validate_multifunction | 返还物及其他产出的范围 | 要求有据的一项合同处理功能、废钢铁在客户物料链中返还，且无不可分割的独立可销售共产品。独立规定的服务或为商业目的保留的产出须提交独立审查。 | ec-environmental-footprint-2021, unsd-cpc3-notes-2025 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 按合格来料 kg 及声明的回收产率，在场址门链接一次合同干式破碎和磁选回收服务。 |
| allowed_use | 合同及进料适用性、捕集粉尘和残余物去向、等级要求、地域供应及保管责任条件相匹配。较大研究如采用按 kg 验收产出的表述，用同一批组实测产率换算，服务清单只应用一次。 |
| excluded_use | 作为交易废钢铁、未处理废料来源、成品钢、重熔、混合破碎或自营回收的直接代理，或用于换算节省的原生钢材和证明废物终止认定。 |
| required_metadata | 场址、合同与客户保管责任安排、进料来源和合格条件、期间及批组、生产线技术、服务与物料计量基准、交接门和接收等级、残余物去向和边界判定。 |
| required_quality_disclosure | 验收产率、含失败或未结批组的覆盖范围、质量残差及不确定性、实测与估算交换、排除项、背景清单链接及缺口。 |
| update_trigger | 客户所有权条款、接收等级、进料流、破碎或分选技术、报告基准、共产品功能、排放控制或废物处理去向发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [联合国统计司，CPC 第 3.0 版说明，2025 年 6 月 30 日，子类 89410](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 合同服务的转化要求和再生工业原料，排除自营回收以及无转化的交易。 |
| jrc-waste-treatment-2018 | official_guidance | [欧盟联合研究中心，《废物处理最佳可行技术参考文件》，表 2.8 及第 3.1 节金属废物的机械破碎处理](https://publications.jrc.ec.europa.eu/repository/handle/JRC113018) | 接收和受控处理阶段、物料产出、粉尘收集与排放及破碎残余物表征。本 PCR 不移用混合进料的性能数值。 |
| eu-iron-steel-scrap-2011 | official_guidance | [欧盟理事会条例 (EU) No 333/2011，附录 I 第 1–3 节](https://eur-lex.europa.eu/eli/reg/2011/333/oj/eng) | 将接收等级、进料检验、分选和完成处理的记录用作证据模式。数值限值与法律地位只适用于其所属法域和范围。 |
| eu-waste-treatment-bat-2018 | official_guidance | [欧盟委员会实施决定 (EU) 2018/1147，附录 BAT 8、25 和 26](https://eur-lex.europa.eu/eli/dec_impl/2018/1147/oj/eng) | 废物验收、空气排放监测及受控机械处理。 |
| cpe-metal-recycling-filter-media | literature | [CPE Filter Systems，金属回收集中除尘案例，滤袋磨损与实际设备资料](https://cpef.com/multiple-ageing-collectors-replaced-by-one-central-system/) | 混合金属回收中的滤袋磨损及聚酯或芳纶选择。需核实本路线实际配置和去向。 |
| epa-fabric-filter-bag-cake | official_guidance | [美国环保署，滤袋泄漏检测指南，第 2.1 节](https://www.epa.gov/sites/default/files/2021-01/documents/bagleakddetectionguidance.pdf#page=8) | 区分过滤织物与织物表面捕集的粉尘。 |
| ec-environmental-footprint-2021 | method_factor | [欧盟委员会建议 (EU) 2021/2279，附录 I 第 3.2.1、4.4.8 和 4.5 节](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | 功能单位、按物理关系细分及区分过程清单与单独的研究级回收核算。不提供默认循环足迹因子或抵扣。 |
