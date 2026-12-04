---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-farm-animal-husbandry
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 固定剪毛棚成年绵羊电动剪毛承包服务

## 1. 范围与适用性

本 PCR 适用于在明确的固定剪毛棚内，为养殖户自有成年绵羊提供的按委托收费的电动全身剪毛服务。核算从养殖户将羊群交到棚内入口栏开始，至养殖户或其授权代表在出口验收接回为止，并纳入可归属于该批次的准备、收尾作业。服务方提供剪毛作业。即使承包方在约定交接点之前经手羊毛，绵羊和羊毛的所有权仍归养殖户。应记录各方实际职责以及能源、水和材料的提供方。后续羊毛整理须单列，即使由同一合同打包或在同一棚内完成。本数据集要求能够单列归属的外购电网电力及可核对的现场接回记录。混合供电或打包服务无法分开记录时，不符合本数据集范围。

联合国统计司解释性说明在此子类中明确列有绵羊剪毛及其他支持服务。本 PCR 仅覆盖所述成年绵羊固定棚电动路线，故与该分类的关系为较窄。按合同经营整个畜牧生产单元和兽医服务分别属于其他分类。单独的局部修剪、其他畜牧支持、自营羊毛生产与销售、绵羊或羊毛等商品供应、设备供应或无操作员设备出租均排除。分级、去边、压包、羊毛包储运、洗毛或脱脂及后续加工另行核算。剪毛工区的附带清理纳入服务。本 PCR 规定的是服务的环境核算方法。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-farm-animal-husbandry |
| classification_refs | 参见清单中的相应条目及规范分类映射。 |
| covered_products | 对养殖户自有成年绵羊进行全身电动剪毛，并记录在剪毛棚验收接回的收费服务 |
| excluded_products | 整个畜牧单元的经营、兽医作业、单独的局部修剪或棚舍清洁、活羊或羊毛生产与销售、设备供应或空租、下游羊毛整理与加工 |
| representative_product | 在电网供电的电动工位为一只符合条件的成年绵羊完成全身剪毛，并在同一剪毛棚验收交回 |
| production_route | 确定批次并接收养殖户绵羊、准备工位、完成受托电动剪毛、记录出口清点与验收、在指定交接点移交含脂原毛、收尾并清理工作区域 |
| market_state | 同一只入棚绵羊在指定剪毛棚出口交回，服务经确认验收 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对一只符合条件的养殖户自有成年绵羊完成全身电动剪毛 |
| How much | 一次验收通过的单羊剪毛服务 |
| How well | 完成约定的全身剪毛内容，并将现场出口计数与养殖户或授权代表的验收记录核对。同一服务的重复剪切仍属于同一次服务。 |
| How long or cycle | 申报批次内的一次符合条件的单羊服务。清单纳入该批次可归属的准备、返工和清理。 |
| reference_flow_link | `accepted_shearing_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 固定剪毛棚交回验收的成年绵羊剪毛服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 剪毛棚位置、批次日期和工位清单; 养殖户所有权和收费服务约定; 成年羊群及适用的完成判据; 电动工位配置与供电; 进出栏交接点、现场清点与验收证据; 异常与返工状态; 羊毛保管交接点及接收方; 处理去向及共用负荷覆盖范围 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| accepted_count | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 每一个服务周期内，一只符合条件的绵羊完成且验收通过后计一次。核对现场出口计数、入栏记录、异常记录与授权验收。羊只数用于证明服务次数，羊毛质量和历时均单独记录。 |
| electrical_energy | `grid_electricity` | 能量 | kWh | 使用与本批次时间匹配的可追溯耗电量。额定功率 kW 和工位时长作为辅助数据。若换算报告能量，1 kWh = 3.6 MJ。每个交换只保存一个量。 |
| custody_mass | 羊毛和具体固体流 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 称量时保留实际交接状态下的净质量、皮重、物料状态和去向。未称重也可识别容器或批号，但记录质量缺失。不得按羊只数反推羊毛或废物质量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 根据已约定的剪毛作业，在申报的固定剪毛棚入口接收养殖户自有成年绵羊。剪毛棚及电网接入已存在。 |
| starting_condition_role | 交入时的保管关系及羊只状态确定作业资格。作业台账记录羊只进出，但该服务交接不承接上游养羊负荷。 |
| product_classification_scope | 交回成年绵羊并验收的固定棚收费电动剪毛，属于较窄的畜牧生产支持服务 |
| recursive_input_rule | 若相同类别的分包数据集覆盖等效剪毛工序，应使用已核实的分包清单，并避免再次计入该工序及资源。匹配真实批次、工序和交接点。 |
| upstream_dataset_requirement | 按实际供电地区、电压和报告期链接电力数据。按实际供应方匹配作业材料，按有证据的接收去向链接残余物。记录上游数据是否已包含运输或处理。 |
| disclosure | 说明承包方、养殖户职责，另行核算的关联过程，重要排除项、证据缺口和无法分开的剪毛棚共用负荷。出行、既有棚舍和耐用设备的资本品覆盖情况与运行服务分别披露。 |

### 边界规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| identify_job | shed_shearing | 核实一个固定剪毛棚的成年绵羊收费剪毛作业，以及分派批次的主体和有权在出口接回同批绵羊的人员。约定的现场作业均纳入，无论由谁支付电费或提供工具。 | `unsd-cpc-3-0-explanatory-notes-2025`; `australia-ahcwol408-2025`; `awi-shearing-shed-design-2021` |
| set_endpoints | shed_shearing | 纳入批次专属的剪毛棚准备、入栏清点、电动工位、可归属的现场工具运行、从剪毛台清离羊毛至有记录的保管交接、出口清点与交回，以及批次收尾和清理。羊只验收交回决定服务产出。交回后发生的收尾时间仍可归属于同一作业。 | `australia-ahcwol408-2025`; `awi-shearing-shed-design-2021`; `australia-ahcwol308-2024` |
| separate_operations | shed_shearing | 饲养、饲料、放牧、兽医服务、棚外交运羊只及班组往返均在棚内运行清单之外。将剪毛台或指定接收点的羊毛交接，与去边、分级、压包、储运、洗毛及后续加工分开。即使共用人员、电表、场址或发票，也须区分用量和负荷。缺少分离证据时，标记覆盖不完整。 | `unsd-cpc-3-0-explanatory-notes-2025`; `australia-ahcwol408-2025`; `awi-shearing-shed-design-2021` |
| observe_fates | shed_shearing | 对作业实际物料移交，分别记为羊毛保管、可用余料退回、存留、处理或排放。存放跨观测期时，分别记录残余物产生和外运。排水口或收集容器仅是中间收集点，除非接收路径有记录。形成基本流之前，须按物质、排入的环境介质及实测量或有据的适用因子表征重要直接排放。 | `australia-ahcwol308-2024`; `awi-shearing-shed-design-2021` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| shed_shearing | 固定棚电动剪毛、交回与收尾 | required | 明确的收费作业、成年绵羊、可识别的固定剪毛棚和批次、可归属的外购电网电力、有记录的验收交回 | 单一运行服务过程，分别记录作业环节、负荷、异常和去向 | `accepted_shearing_service` |

在本过程中分开保留准备与接收、工位作业与台面羊毛交接、验收、清理与收尾记录。清点和羊毛保管台账追踪养殖户财产。下游产品系统需要衔接保管交接时，传递可追溯记录，并在养殖户的相应边界赋予承担负荷的羊或羊毛产品交换。保管台账本身不产生产品抵扣，也不重复传递负荷。

### 过程：固定棚电动剪毛、交回与收尾（`shed_shearing`）

#### 输入

##### 产品流

###### 外购电网电力 (`grid_electricity`)

保留可归属的工位用电，以及有证据分摊的范围内磨刀、照明、通风和清理用电。归一化前剔除下游羊毛间作业及无关农场负荷。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：匹配批次的可归属计量 kWh 除以验收服务次数。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`awi-shearing-shed-design-2021`

###### 剪毛手柄润滑油 (`handpiece_oil`)

计入范围内设备实际使用的润滑油，无论由谁提供。分开为其他作业留存的库存。

- 选定流：剪毛手柄润滑油
- 流属性/单位：质量 / kg
- 数量规则：发放量与未用存货核对后取得批次实测用量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`awi-shearing-shed-design-2021`

###### 剪毛设备润滑脂 (`shearing_gear_grease`)

记录本批次或可归属的范围内设备维护实际使用的润滑脂。

- 选定流：剪毛设备润滑脂
- 流属性/单位：质量 / kg
- 数量规则：实测或通过领用与使用记录可追溯的润滑脂质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`awi-shearing-shed-design-2021`

###### 剪毛梳齿片磨削用金刚砂纸 (`comb_abrasive`)

有可归属的现场磨削时，记录实际用于梳齿片的砂纸牌号，保留领用和使用凭证。

- 选定流：剪毛梳齿片磨削用金刚砂纸
- 流属性/单位：质量 / kg
- 数量规则：记录实际可归属质量；使用张数时以可追溯的单张质量换算。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`awi-shearing-shed-design-2021`

###### 剪毛动刀片磨削用金刚砂纸 (`cutter_abrasive`)

记录动刀片实际使用的砂纸牌号。若两种磨削共用同一牌号与领用记录，核对后同一实际领用只计一次。

- 选定流：剪毛动刀片磨削用金刚砂纸
- 流属性/单位：质量 / kg
- 数量规则：记录实际可归属质量；使用张数时以可追溯的单张质量换算。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`awi-shearing-shed-design-2021`

###### 替换用钢制剪毛梳齿片 (`shearing_comb`)

记录已归属的替换梳齿片实际耗用。仍在库或跨批次继续使用的梳齿片须有归属依据，方可计入相应上游负荷。

- 选定流：替换用钢制剪毛梳齿片
- 流属性/单位：质量 / kg
- 数量规则：实测或由供应方核实的部件质量乘以有证据的批次耗用数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`awi-shearing-shed-design-2021`

###### 替换用钢制剪毛动刀片 (`shearing_cutter`)

独立于梳齿片记录已归属的替换动刀片实际耗用。

- 选定流：替换用钢制剪毛动刀片
- 流属性/单位：质量 / kg
- 数量规则：实测或由供应方核实的部件质量乘以有证据的批次耗用数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`awi-shearing-shed-design-2021`

###### 剪毛棚清理用管网饮用水 (`piped_cleaning_water`)

仅在范围内湿式清理使用外供管网饮用水时记录此行。实际使用其他水源时，按有证据的独立交换记录。

- 选定流：剪毛棚清理用管网饮用水
- 流属性/单位：体积 / m3
- 数量规则：使用清理环节水表读数或经核验的容器记录。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`australia-ahcwol308-2024`

###### 剪毛台清洁剂 (`board_detergent`)

实际作业使用清洁剂时，逐一识别每种供应配方。不同产品分别记录。

- 选定流：剪毛台清洁剂
- 流属性/单位：质量 / kg
- 数量规则：按供货状态计量；若由实测体积换算，使用对应记录条件下有据的密度。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`australia-ahcwol308-2024`

#### 输出

##### 产品流

###### 固定剪毛棚交回验收的成年绵羊剪毛服务 (`accepted_shearing_service`)

一只符合条件的绵羊所获的一次已完成并验收服务；出口计数须与养殖户验收台账核对。

- 选定流：固定剪毛棚交回验收的成年绵羊剪毛服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`unsd-cpc-3-0-explanatory-notes-2025`; `australia-ahcwol408-2025`; `awi-shearing-shed-design-2021`

##### 废物流

###### 废弃的剪毛台清扫羊毛 (`waste_floor_wool`)

仅用于已单列识别并实际交由处理的清扫羊毛。养殖户自有原毛及为养殖户回收的羊毛记入保管台账。

- 选定流：废弃的剪毛台清扫羊毛
- 流属性/单位：质量 / kg
- 数量规则：以收集状态净质量与实际处理接收方记录核对。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`australia-ahcwol308-2024`; `awi-shearing-shed-design-2021`

###### 剪毛棚收集的绵羊粪便 (`waste_shed_manure`)

本行记录申报批次收集并实际交到处理方的羊粪。留存、返还、未经处理而排放的物料以及既有沉积物按实测来源和去向另记。

- 选定流：剪毛棚收集的绵羊粪便
- 流属性/单位：质量 / kg
- 数量规则：记录收集状态净质量及现场与接收凭证。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`australia-ahcwol308-2024`; `awi-shearing-shed-design-2021`

###### 废弃钢制剪毛梳齿片 (`waste_steel_comb`)

记录实际进入有记录废物处置路径的报废梳齿片。存留或可继续使用的工具另记。若接收方收取混合废物流，则仅按有据的合并物流计一次。

- 选定流：废弃钢制剪毛梳齿片
- 流属性/单位：质量 / kg
- 数量规则：实测的分列净质量及有凭证的去向。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`australia-ahcwol308-2024`; `awi-shearing-shed-design-2021`

###### 废弃钢制剪毛动刀片 (`waste_steel_cutter`)

独立于单列的梳齿片废物流，记录实际进入有记录废物处置路径的报废动刀片。合并外运不得重复计质量。

- 选定流：废弃钢制剪毛动刀片
- 流属性/单位：质量 / kg
- 数量规则：实测的分列净质量及有凭证的去向。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`australia-ahcwol308-2024`; `awi-shearing-shed-design-2021`

###### 送至污水管网的剪毛台清洗废水 (`wastewater_to_sewer`)

仅在实际湿式清理废水进入已核实连接处理设施的污水管网时使用。非管网去向、液体存留及实测直接排放另记。

- 选定流：送至污水管网的剪毛台清洗废水
- 流属性/单位：体积 / m3
- 数量规则：采用实际计量或有可靠核对依据的排放体积，并记录接收端。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`australia-ahcwol308-2024`; `awi-shearing-shed-design-2021`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| direct_assign | shed_shearing | 优先将直接观测的电力、用品、清理及残余物归属至实际批次和工作内容。养殖户为受托作业提供且在本边界内的资源也须纳入。分开记录分级、压包、仓储和无关农场专用负荷。 | `australia-ahcwol408-2025`; `awi-shearing-shed-design-2021` |
| share_measured_load | 现场共用负荷 | 仅对无法进一步拆分的实测共用负荷进行分配。采用同期作业记录和有因果依据的指标，例如各工位实测电能，或经实测证实负荷强度可比的通电分钟数。负荷强度不同时用实测功率或分表数据区分。保留共用实测总量、各用户分配依据及未归属余量。收费金额、羊价和羊毛质量不能作为物理分配指标。缺少归属证据时，标记申报清单不完整。 | `awi-shearing-shed-design-2021` |
| service_and_fleece | accepted_shearing_service | 将已界定的运行清单归于剪毛服务。用保管台账追踪所有权不变的绵羊和含脂原毛。不按羊毛售价或质量进行共产品分配，也不因归还养殖户或声称回收而计入避免负荷。养殖户在更广的绵羊或羊毛研究中衔接本服务时，只计入一次，并按该研究另行处理产品分配。 | `unsd-cpc-3-0-explanatory-notes-2025`; `australia-ahcwol408-2025` |
| failed_work | shed_shearing | 保留范围内批次的资源和残余物总量，包括可归属的失败、中止、返工和准备期空载运行。返工后验收通过仅计一次。未结作业与相应负荷一同保留至结案，或保留跨期可追溯衔接。未结或其他未验收事件不计入验收次数。 | `australia-ahcwol408-2025`; `awi-shearing-shed-design-2021` |

## 8. 前景数据采集、计算与质量规则

以下台账用于确定场址批次和活动证据。现场记录独立于天工交换流选择。台账观测不能授权链接未经核实的交换流，也不能用于报告推测用量。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job_tally | shed_shearing | 收费作业和羊只验收 | 入栏、出栏与异常台账 | site_id; fee_job_id; run_id; adult_group; 耳标或受控栏群清单; in_time; out_time; stand_id; completion_status; decision; decision_time; authorized_receiver; rework_link | 现场观测并核对入栏数、工位或栏群清点及独立出栏清点。保留养殖户或授权接收人对核对后数量的验收记录。个体标识或受控不重叠栏群及异常链接必须能证明羊只没有重复计数。 | Item(s) | 每批次、每次异常、返工及交回 | 从准备到授权验收交回及后续清点核对 | 与其他台账为同一指定剪毛棚、作业和成年羊批次 | 每参考流 | 现场清点表、批次核对、合同和签署或可追溯交回记录，发票用于复核 |
| cp_meter_loads | shed_shearing | 剪毛棚用电和共用负荷证据 | 分时电表及活动记录 | meter_id; meter_location; reading_start; reading_end; timestamp; multiplier; 供电地区; 电压; stand_id; task; consumed_kWh; user_group; excluded_load; measured_load; energized_minutes; attribution; uncertainty | 在匹配区间起止读取专用表。对共用回路，以同步作业记录和分负荷实测或经核验的用电依据归属。记录无关负荷和缺失时段。 | kWh; min | 每班次或电表区间，包括准备及收尾 | 报告批次的全部纳入作业、可归属的重做或收尾 | 服务设备及实际共用的剪毛棚回路 | 每参考流 | 电表校准或核验、原始读数、电表布置、作业记录及共用表总量核对 |
| cp_materials_cleaning | shed_shearing | 运行与清理投入 | 领用、使用、退还和库存台账 | run_id; operation; supply_party; supplier; item_or_formulation; lot; issued_quantity; unused_quantity; retained_quantity; unit; meter_or_container_id; actual_cleaning_method; cleaning_area | 利用计量或经核验的体积、秤量记录、可追溯部件数据或库存核对，并匹配各实际工作内容。观察干式或湿式清理，识别每种实际材料。 | kg; m3; Item(s) 为辅助单位 | 每次领还、清理及有记录的共用作业 | 准备、运行、纠正与清理 | 申报棚内作业实际耗用的用品和设备 | 每参考流 | 双方领用记录、仪表或秤量证据、作业记录及库存核对 |
| cp_custody_fleece | shed_shearing | 养殖户原毛交接 | 批次保管台账 | run_id; mob_id; wool_lot_id; owner; board_handoff_time; receiver; as_handled_state; gross_mass; tare; retained_lot; exception; evidence_id | 将交接容器或羊毛批号关联到实测作业批次。已称量时保留交接状态下的称重值和净质量。记录留存、分隔、待确认物料以及明确接收人。 | 已称重用 kg；批号为辅助 | 每次交接、留存批次和异常 | 同一批次及其后有据的保管交接结案 | 剪毛台至养殖户或授权接收人的指定接收点 | 每参考流 | 签署或可追溯的批次收据、作业台账及实测称量的秤具核验 |
| cp_residual_fate | shed_shearing | 实际残余物和直接排放 | 残余物产生、留存和去向台账 | run_id; event_id; material_or_species; state; generation_time; net_quantity; quantity_unit; stock_change; receiver; destination; medium; release_method; receipt_id | 可区分时分别计量残余物，核验留存量，将外运对应收据或处理记录。对于重要直接排放，识别物质及环境介质，记录实测或含活动基准的适用因子。 | 各流采用 kg 或 m3 | 每种产生流及每次观测的移交或排放 | 从准备到收尾，留存物通过可追溯记录衔接实际接收 | 实际剪毛棚、中转存放点及首个接收点 | 每参考流 | 称量或排水计量、接收凭证、库存核对和直接排放证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| reconcile_accepted_tally | accepted_shearing_service | T = N + U + P。T 为申报作业接收的去重活羊数。N 为已完成且验收交回的去重次数。U 为具有去向记录的其他已结案去重羊只数，包括未剪、未完成和完成未验收。P 为截止时仍待处理的去重羊只数。重复接触及返工更新原事件。解决统计差异，报告批次须满足 N > 0 并匹配资源记录时段，必要时采用可追溯的跨期未结记录。 | cp_job_tally | 匹配的验收次数 N | `australia-ahcwol408-2025`; `awi-shearing-shed-design-2021` |
| reconcile_meter | grid_electricity | 每个区间以终读数减初读数后乘以经核实的电表倍率。批次电力为专有区间电量与互不重叠的共用实测区间可归属份额之和。共用份额为区间总电量乘以本批次因果指标，再除以同区间指标总量。对照实测总量核对纳入、排除及未归属的全部份额。记录表计重叠、读数重置、区间缺失及归属不确定性。 | cp_meter_loads | 可归属的批次电量 kWh | `awi-shearing-shed-design-2021` |
| normalize_event | 所有实测投入与产出 | 将申报批次每项单一可归属交换总量除以 N 一次。汇总多批次时，将可比批次交换量合计后除以去重的验收服务总数。保留批次总量及核对记录。分子与分母使用相同羊群、剪毛棚和有据的时间区间，并纳入可归属的返工和已结案失败负荷。 | cp_job_tally, cp_meter_loads, cp_materials_cleaning, cp_residual_fate | 每次验收剪毛服务的场址特定用量 |  |
| close_fate_records | 保管和残余物台账 | 以同一实测单位和物料状态，将移交与现场观察和期初期末留存核对。已称量时，净质量等于毛重减记录的皮重。未称重批次单列。养殖户保管交接不计入废物总量。不得在活羊数量与羊毛或残余物质量之间强制平衡。 | cp_custody_fleece, cp_residual_fate | 以观测原单位核对的批次及残余物台账 | `australia-ahcwol408-2025`; `australia-ahcwol308-2024` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| cohort_integrity | shed_shearing | 在再次到场或返工时保持唯一事件与批次的追溯关系。说明记录对日期、季节、羊群和实际工位配置的覆盖。仅合并可比且互不重叠的批次。 | 入栏、工位、出口现场清点，异常登记、授权与带时间戳的验收 |
| measured_coverage | grid_electricity 及现场用品 | 核实同时运行负荷与纳入区间的覆盖、可追溯单位、电表边界和可归属的耗用。对各量或分配记录数据缺口与不确定性。仅凭作业证据判定实际未发生。 | 电表读数和区间、分配表、物资记录、覆盖图和质量说明 |
| atomic_and_fate | 全部物料交换 | 对命名清单卡未涵盖的实际路线或物质，识别具体产品、废物或基本流物质、属性和单位、接收方或介质、实测量与处理责任。拆分不可兼容的交换，不重复计量同一实测流。区分观测支持的零值与未知质量、身份或去向。 | 物料和供应商资料、实测量、留存及接收凭证、天工身份及单位或属性证据 |
| disclose_no_default | shed_shearing | 技术资料用于确定可观测的作业、角色和记录，并未提供可移用的每验收服务默认电量、投入或残余物用量区间、羊毛产量、失败率、处置份额或直接排放因子。采用场址证据，仅在实测场址和批次范围内保留代表性范围。 | 实际用量、观测时段、方法、数据覆盖、不确定性及因子溯源 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| check_eligibility | shed_shearing | 要求养殖户自有且符合条件的成年羊批次、收费服务、已声明的固定电动剪毛棚、准确交接点、完成判据及接收角色。标记不可拆分的混合作业或供电边界。 | `unsd-cpc-3-0-explanatory-notes-2025`; `awi-shearing-shed-design-2021` |
| check_acceptance | accepted_shearing_service | 核对入栏、出栏及验收的观测数量、唯一羊只覆盖及养殖户或授权代表的可追溯确认。验收次数须为正，参考服务恰为 1 Item(s)。保留待处理、拒收、失败及返工记录。仅有账单不足。 | `australia-ahcwol408-2025`; `awi-shearing-shed-design-2021` |
| check_numerator | 所有清单量 | 检查时期和批次一致性、棚内清理与不成功作业的覆盖、归一化次数为一且电表或库存总量不重计。共用实测负荷无法核对或有实质性场址覆盖缺口时，报告覆盖不完整，不得臆测用量。 | `awi-shearing-shed-design-2021`; `australia-ahcwol308-2024` |
| check_custody | 保管与残余物台账 | 要求可独立追溯的羊毛接收方和批号，或有记录的待交接状态。将原毛保管交接与服务产出及残余物去向分别核对。实测质量对照皮重与去向证据。去向未知或重要直接排放尚未表征仍是清单缺口。 | `australia-ahcwol408-2025`; `australia-ahcwol308-2024` |
| check_claim_and_identity | 所有交换及数据集声明 | 发布具体数据集前核查实际数据源、场址特定的交换身份及兼容的原生属性和单位。定义或计数的机械检查不能确立科学批准、肉羊或羊毛产品系统覆盖、法规符合性或动物福利符合性。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 面向特定场址与批次的前景单元过程，涵盖固定棚电动剪毛运行至验收交回 |
| downstream_use | 作为养殖户研究的一项服务投入，或在任务、批次、交接点与资本及物流覆盖等效时比较服务 |
| allowed_use | 用于有记录的服务及匹配的电力、物资供应和废物条件 |
| excluded_use | 完整畜牧养殖、活羊或羊毛产品足迹、已洗毛或进一步加工的羊毛、其他羊群或剪毛棚的排放、动物治疗或结果认证 |
| required_metadata | 实际范围、剪毛棚、收费依据与所有权、现场日期、羊群与工位配置、供电地区、实测和验收数及异常处理、去向与责任方、未解决身份和链接的上游数据覆盖 |
| required_quality_disclosure | 仪表和库存核对、缺失区间、分母结案、排除或另行建模的往返出行和既有资本品、实测覆盖与不确定性、处理及直接排放缺口 |
| update_trigger | 更换剪毛棚，羊群、交接点、范围或供电结构发生实质变化，获得新的分配或残余物证据，或交换身份得到核实 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-explanatory-notes-2025 | official_guidance | [联合国统计司《中心产品分类 3.0 解释性说明》，2025 年 6 月 30 日，第 463 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=463) | 子类包括剪毛，与整体养殖单元经营及兽医服务有别 |
| australia-ahcwol408-2025 | official_guidance | [澳大利亚国家培训登记，AHCWOL408 第 1 版，2025 年，第 1–4 项能力要素](https://training.gov.au/assets/AHC/AHCWOL408_R1.pdf) | 作业计划及职责、羊只清点、剪毛台清理、单列羊毛整理与养殖户文件 |
| awi-shearing-shed-design-2021 | handbook | [澳大利亚羊毛创新组织《剪毛棚设计考量指南》，2021 年 12 月，第 10、17–19、23、25–30 页](https://www.wool.com/globalassets/wool/people/shearing-sheds-and-sheep-yard-design/gd4394-shearing-shed-design-considerations-manual_6_hr_final.pdf) | 出栏清点与独立核对、工作区分隔、电动工位、场址负荷与承包方或养殖户所提供的物资 |
| australia-ahcwol308-2024 | official_guidance | [澳大利亚国家培训登记，AHCWOL308 第 1 版评价要求，2024 年，第 2 页](https://training.gov.au/TrainingComponentFiles/AHC/AHCWOL308_AssessmentRequirements_R1.pdf) | 剪毛棚卫生、维护、污染及废物处理职责 |
