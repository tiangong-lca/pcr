---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.bicycles-and-invalid-carriage-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 使用客户自有零部件组装全新成人脚踏自行车的收费服务

## 1. 范围与适用性

本 PCR 适用于单独计费的维修工坊装配服务。工坊接收客户自有的全新成品车架及尚未组装成整车的全新主要零部件，首次装成一辆完整的传统成人双轮脚踏自行车。同一客户始终拥有车架、主要实物投入及装成的自行车。工坊仅在作业期间保管。记录实际传动、制动、车轮及车架与前叉配置。机械变速和电子变速的资源消耗有差异时，应分别建模。两类配置均仅靠人力脚踏推进。[unsd-cpc3-2025, unsd-cpc3-cycle-goods, unsd-isic4-3092]

联合国统计司解释性说明将使用他方所有实物投入的制造归入第 88 类，服务产出按服务费计值。自行车制造服务子类引述第 88 类总说明。ISIC Rev. 4 的 3092 类确认非机动自行车的制造活动。完整非机动自行车属于独立的实物货品子类，零部件也有单独货品子类。本 PCR 仅覆盖该制造服务子类中的较窄范围。排除工坊以自有物料制造并出售整车，工坊制造车架或主要零部件，已组装整车的开箱或最终调试，在用自行车的维修、翻新或更换零部件，利用旧车拆解件重组，单独委托的编轮服务，机动或动力辅助自行车、残障代步车，以及儿童、双人和载货自行车。[unsd-cpc3-2025, unsd-cpc3-cycle-goods, unsd-isic4-3092]

Laneway Cyclery 与 LABikeWrench 分别提供使用客户自有车架和零件的整车装配，并单列工费。Bike Clinique 描述报价、兼容性审查、工坊检查及交接。Surrey Bike Repair 记录了从裸车架装配成整车的实际案例，该案例使用电子变速，未描述推进电机。这些资料支持商业路径和验收环节的界定。连续所有权、费用结清及首次验收应由具体工单证明。本 PCR 的要求适用于环境数据记录，装配参数、专业维修操作及使用说明属于范围之外。[laneway-builds, labikewrench-builds, bikeclinique-builds, surrey-builds]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.bicycles-and-invalid-carriage-manufacturing-services |
| classification_refs | CPC 3.0 自行车及残障代步车制造服务中的较窄范围。分类引用载于清单配置。 |
| covered_products | 以客户自有的成品车架及分离的新主要部件组装全新传统成人脚踏自行车的收费服务。 |
| excluded_products | 自营整车或零件销售、车架制造、已组装整车的最终调试、维修与升级、旧车部件重组、单独委托编轮、机动自行车、残障代步车，以及儿童、双人和载货自行车。 |
| representative_product | 工坊使用客户自有的新零件装成传统成人无助力脚踏自行车，直至首次获授权验收。 |
| production_route | 入场登记及兼容性核查、工坊整车组装、检查及可归属的放行前纠正，直至首次获批在工坊交还车主或移交车主保管。 |
| market_state | 完整的非机动自行车在工坊门首次验收，装配工费已单列并结清，客户所有权始终连续。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 使用客户已有的成品车架及分离的主要零件，完成全新传统成人脚踏自行车的收费工坊装配。 |
| How much | 一辆有唯一标识且首次按完整整车验收的自行车所对应的一项工坊服务。 |
| How well | 符合约定的无助力装配规格。记录获授权的工坊人员核验身份、完整性、装配配合与兼容性，记录功能检查结果、放行前异常关闭以及客户或获授权接收人的验收。 |
| How long or cycle | 从分离部件登记入场并由工坊保管，至工坊首次获验收放行。包括可归属的放行前返工与已记录检查。费用结清是追溯计数的条件。无使用期。 |
| reference_flow_link | bicycle_assembly_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 验收合格的全新成人脚踏自行车收费装配服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 工单和自行车编号、单列费用的结清证明和车主连续所有权、工坊及报告期间、分件入场记录和零件全新状态、车架和主要零件的申报配置、无助力推进、授权验收及保管交接记录、异常和在制品处理、已查明的残余物去向及测量覆盖范围 |

参考单位计量交付的服务。已验收自行车属于单独的实物保管移交，另行测量其净质量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| accepted_count | bicycle_assembly_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 核实单列工费已结清后，每个唯一工单与自行车编号的组合只对首次合格的工坊产出计数一次。押金、单独的发票、未获验收的工坊检查、后续取车及重复检查均不得单独计作服务。 |
| net_mass | 实物、耗材及残余物 | 质量 | kg | 使用适当的秤测量接收或移交状态下的净质量及相关皮重。分别记录材料状态、已测包装毛重和实物件数。件数仅用于核对，不以标称重量将件数换算为千克。 |
| energy_units | grid_electricity_in | 能量 | kWh, MJ | 使用明确时段的计量电量。需要时按 1 kWh 等于 3.6 MJ 换算一次，并保留原始读数和计量边界。 |
| matched_units | 所有可归属清单行 | 各行声明的属性 | 各行单位 | 以同一放行批组为范围，按每一分子的实际计量基准求和，再除以正的合格服务数。工费、工位时间和自行车质量均不可代替服务计数。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一份工单下，工坊收到车主分别交付的全新成品车架及必需的新主要部件，并依照已接受的规格检查标识与状态。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | 使用客户自有实物投入的整车收费装配服务中的较窄范围。装成的成人脚踏自行车始终归客户所有。 |
| recursive_input_rule | 内部移动、复检、再次领用和纠正作业应关联原工单或有据可查的接收工单。相关负担只结转一次。新零件制造与单独的编轮作业属于合格入场前的上游。 |
| upstream_dataset_requirement | 在整车模型中，从保管台账连接客户零件的上游过程及其实际损耗各一次，并加入工坊服务。工费数据集中的客户投入及整车退还行用于记录实物保管，其上游生产仅连接到关联的自行车模型。服务模型纳入工坊实际消耗的自购投入所对应的上游负担，也只纳入一次分配给该服务的废物处理。 |
| disclosure | 披露起点和放行凭据、所有人和费用、配置与场址、作业时间及归属规则、公用工程和计量缺口、退还与拒收以及已查明的废物去向。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_intake_title | bicycle_assembly | 将签署的合同或等效工单及产权凭据关联收到的部件编号和单列工费。纳入从登记入场开始的活动，包括为装配而执行的核验、暂存及拆包。入场时已装成整车，或工坊拥有主要零件或产出整车时，均不符合条件。 | unsd-cpc3-2025, laneway-builds, labikewrench-builds |
| b_first_release | bicycle_assembly_service | 纳入对所供零件的工坊装配、可归属的公用工程和耗材、已记录的检查及放行前必要纠正。责任技师应按约定版本记录符合情况并关闭所有暂缓事项。首次完整获批产出须同时有时间戳、车主或获授权接收人的验收记录，以及工坊现场移交或可取车的凭据。有条件交付但尚无合格验收的工单保持暂停。后续使用、免费复调以及另行委托的人体适配、运输、维修或配送均在边界之外。 | labikewrench-builds, bikeclinique-builds, surrey-builds |
| b_waste_custody | bicycle_assembly | 分开记录完整自行车、未用或不合格的客户零件、可重复使用的包装及残余物。记录移出、存放、退还、回收或处置至首次核实去向。可归属的处理操作和已分配的废物处理只计一次。仍在存放或去向无据的项目保持未结状态。根据相关现场证据，分别编制公用工程、自购用品、废水及基本流清单。 | unsd-cpc3-2025, ghg-protocol-product-2011 |
| b_assembly_fluids | bicycle_assembly | 纳入验收合格的客供部件新车工单内有独立记录的首次液压系统加注或排气和实际无内胎配置作业。区分机械制动、进场时已加注的组件及使用内胎的车轮。根据工单描述每种实际配置和单独领用液料。排除后续维护和更换。 | labikewrench-builds, shimano-brake-oil, sram-hydraulic-brake-fluids, schwalbe-tubeless-latex |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| bicycle_assembly | 客户自有自行车零件装配及工坊首次验收 | required | 同一申报工坊的匹配批组，具有可归属的接收、装配、检查、返工、放行与残余物记录。 | foreground | bicycle_assembly_service |

### 过程：客户自有自行车零件装配及工坊首次验收（`bicycle_assembly`）

各流卡列出最低清单结构。根据核实的部件身份，逐项补录其他实际部件，并按观察到的材料、供应方式或接收环境介质拆分可选耗材、用水、废物及排放。例如，有记录的制动液应按具体制剂单独建立投入流，废液应另立废物流并关联实际去向。无论清单流身份是否已核实，均应在保管台账记录客户物料库存、未用退还件和失败装配。分开记录直接排放的污染物与收集的液体或固体。记录有凭据的未发生事项，或者披露证据缺口。公开工坊资料未提供可移用于本服务路径的用量、排放因子、成品率或定量筛查范围。

#### 输入

##### 产品流

###### 成品成人自行车裸车架（`finished_bare_frame_in`）

将车架编号及入场净质量同车主交付凭据关联，核实入场品并非整车。

- 选定流：成品成人自行车裸车架
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：laneway-builds, labikewrench-builds, surrey-builds

###### 成品自行车前叉（`finished_fork_in`）

前叉作为独立零件入场时记录其净质量。前叉若已包含于声明计量的车架组件，则仅归入该入场身份。

- 选定流：成品自行车前叉
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：laneway-builds, labikewrench-builds, surrey-builds

###### 成品自行车前轮（`front_wheel_in`）

记录入场成品前轮的净质量，并披露秤量是否包含已装轮胎。另行收到的轮胎单独建行。

- 选定流：成品自行车前轮
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：laneway-builds, labikewrench-builds, surrey-builds

###### 成品自行车后轮（`rear_wheel_in`）

记录成品后轮入场净质量及其部件边界。单列的零件不重复计入车轮组件质量。

- 选定流：成品自行车后轮
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：laneway-builds, labikewrench-builds, surrey-builds

###### 自行车牙盘组件（`crankset_in`）

记录客户自有牙盘组件及实测净质量，与其余传动部件分开。各另行收到的部件按各自身份单列。

- 选定流：自行车牙盘组件
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：laneway-builds, labikewrench-builds, surrey-builds

###### 自行车前制动组件（`front_brake_assembly_in`）

记录收到的完整前制动组件。如场址分件接收，按实际入场件拆分并避免质量重叠。

- 选定流：自行车前制动组件
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：laneway-builds, labikewrench-builds, surrey-builds

###### 自行车后制动组件（`rear_brake_assembly_in`）

记录收到的完整后制动组件及其部件边界，分开收到的零件则逐项单列。

- 选定流：自行车后制动组件
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：laneway-builds, labikewrench-builds, surrey-builds

###### 自行车传动链条（`chain_in`）

记录可识别的新传动链条及其入场净质量，与牙盘组件及任何剪余链节分开。

- 选定流：自行车传动链条
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：laneway-builds, labikewrench-builds, surrey-builds

###### 自行车车把（`handlebar_in`）

记录车把入场的实际净质量，单列的其他转向操控部件不重复计入。

- 选定流：自行车车把
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：laneway-builds, labikewrench-builds, surrey-builds

###### 自行车车座（`saddle_in`）

记录客户自有的单独车座，与单独收到的座管分开。

- 选定流：自行车车座
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：laneway-builds, labikewrench-builds, surrey-builds

###### 自行车左脚踏（`left_pedal_in`）

按实际入场记录单独的左脚踏，将标识及实测量关联工单。

- 选定流：自行车左脚踏
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：laneway-builds, labikewrench-builds, surrey-builds

###### 自行车右脚踏（`right_pedal_in`）

按实际入场记录单独的右脚踏，将标识及实测量关联工单。

- 选定流：自行车右脚踏
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：laneway-builds, labikewrench-builds, surrey-builds

###### 自行车钢制制动内线（`steel_brake_cable_in`）

仅在场址领用独立的钢制制动内线时采用。若其入场时已属量化的制动组件，保留组件的有据边界并避免重复计量。

- 选定流：自行车钢制制动内线
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：laneway-builds, labikewrench-builds, surrey-builds

###### 客户随件入场的瓦楞纸板箱（`owner_corrugated_box_in`）

称量客户随件入场的空纸箱，将该保管量与工坊新购包装分开，记录实际退还、内部重复使用或废弃去向。

- 选定流：客户随件入场的瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-protocol-product-2011

###### 电网电力（`grid_electricity_in`）

工坊使用电网供电时记录。说明实际供电区域，核对独占与共用计量量，包括可归属照明、用电检查及辅助负荷。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-protocol-product-2011

###### 锂皂基润滑脂（`assembly_grease_in`）

供应商证据确认该产品身份时才采用。依据工单实际领用或容器质量变化减去可用退库，求净消耗。不同润滑脂另立流。

- 选定流：锂皂基润滑脂
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-protocol-product-2011

###### 瓦楞纸板箱（`corrugated_box_in`）

记录工坊在边界内实际领用耗用的新纸箱。仅用于下游发运的新包装排除。边界内重复使用属于移动，不形成新采购。

- 选定流：新瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-protocol-product-2011

###### 矿物油型自行车液压制动液（`brake_fluid_mineral_in`）

仅用于实际新车制动系统在有记录的首次加注、排气或可归属的放行前纠正中单独领用矿物油型的情形。以工单核实所供产品和制动型号。进场制动组件内原有的制动液保留在组件交接质量内。

- 选定流：矿物油型自行车液压制动液
- 流属性/单位：质量 / kg
- 数量规则：经库存调节、可归属验收批组的供应产品质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assembly_fluids`
- 来源：`shimano-brake-oil`；`labikewrench-builds`

###### DOT 4 自行车液压制动液（`brake_fluid_dot4_in`）

仅用于实际新车制动系统在有记录的首次加注、排气或可归属的放行前纠正中单独领用DOT 4 制动液的情形。以工单核实所供产品和制动型号。进场制动组件内原有的制动液保留在组件交接质量内。

- 选定流：DOT 4 自行车液压制动液
- 流属性/单位：质量 / kg
- 数量规则：经库存调节、可归属验收批组的供应产品质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assembly_fluids`
- 来源：`sram-hydraulic-brake-fluids`；`labikewrench-builds`

###### DOT 5.1 自行车液压制动液（`brake_fluid_dot51_in`）

仅用于实际新车制动系统在有记录的首次加注、排气或可归属的放行前纠正中单独领用DOT 5.1 制动液的情形。以工单核实所供产品和制动型号。进场制动组件内原有的制动液保留在组件交接质量内。

- 选定流：DOT 5.1 自行车液压制动液
- 流属性/单位：质量 / kg
- 数量规则：经库存调节、可归属验收批组的供应产品质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assembly_fluids`
- 来源：`sram-hydraulic-brake-fluids`；`labikewrench-builds`

###### 天然乳胶型自行车无内胎轮胎密封液（`tubeless_natural_latex_sealant_in`）

仅当合格工单实际对新轮胎进行无内胎安装且已核实产品为天然乳胶型时，记录实际领用的密封液。包括有单独证据且可归属的初装及返工。其他配方逐一识别，进场车轮内已有的密封液另作区分。

- 选定流：天然乳胶型自行车无内胎轮胎密封液
- 流属性/单位：质量 / kg
- 数量规则：经库存调节、可归属验收批组的供应密封液质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assembly_fluids`
- 来源：`schwalbe-tubeless-latex`；`labikewrench-builds`

#### 输出

##### 产品流

###### 验收合格的全新成人脚踏自行车收费装配服务（`bicycle_assembly_service`）

仅对使用车主自有部件装成且达到工坊首次合格验收的一辆唯一自行车，计入已单独结清的装配服务。

- 选定流：验收合格的全新成人脚踏自行车收费装配服务
- 流属性/单位：物品数量 / item
- 数量规则：1 item
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025, laneway-builds, labikewrench-builds

###### 验收合格的传统成人脚踏自行车（`accepted_bicycle_transfer`）

移交时称量完整实物自行车的净质量，排除运输包装和无关附件。仅用于车主实物保管凭据，工费清单内不另计服务、不作分配且不另连接整车生产负担。

- 选定流：验收合格的传统成人脚踏自行车
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025, unsd-cpc3-cycle-goods

###### 未使用的成品自行车前叉（`unused_fork_return`）

未用退还时，记录车主前叉的标识、净质量和签收。其他未用件分别建行，不合格零件按其实际材料和去向记录。

- 选定流：未使用的成品自行车前叉
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025

##### 废物流

###### 废瓦楞纸板箱（`corrugated_box_waste`）

去除无关材料后，称量分类收集的废纸箱。将净质量和批次与接收方及实际回收或处置路径对应。留待重用或退还的纸箱仍在保管平衡中记录。

- 选定流：废瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-protocol-product-2011

###### 废自行车钢制制动内线线头（`steel_brake_cable_offcut`）

仅当所声明配置确实产生此已辨识的钢制线头时采用。记录净质量和实际接收方。不同材料另列，不推定其他制动配置产生该废物。

- 选定流：废自行车钢制制动内线线头
- 流属性/单位：质量 / kg
- 数量规则：匹配验收批组的可归属数量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-protocol-product-2011

###### 废矿物油型自行车液压制动液（`spent_brake_fluid_mineral`）

仅用于首次装配、制动排气或有记录且可归属的返工中收集并单独管理的矿物油型。排出的进场预填液仍与进场组件平衡关联。记录实际移交及混入物。有证据的混合废物流只计一次，各组分另在台账内记录。

- 选定流：废矿物油型自行车液压制动液
- 流属性/单位：质量 / kg
- 数量规则：为验收批组实际移交、经核实的单独收集废制动液质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assembly_fluids`
- 来源：`shimano-brake-oil`；`labikewrench-builds`

###### 废DOT 4 自行车液压制动液（`spent_brake_fluid_dot4`）

仅用于首次装配、制动排气或有记录且可归属的返工中收集并单独管理的DOT 4 制动液。排出的进场预填液仍与进场组件平衡关联。记录实际移交及混入物。有证据的混合废物流只计一次，各组分另在台账内记录。

- 选定流：废DOT 4 自行车液压制动液
- 流属性/单位：质量 / kg
- 数量规则：为验收批组实际移交、经核实的单独收集废制动液质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assembly_fluids`
- 来源：`sram-hydraulic-brake-fluids`；`labikewrench-builds`

###### 废DOT 5.1 自行车液压制动液（`spent_brake_fluid_dot51`）

仅用于首次装配、制动排气或有记录且可归属的返工中收集并单独管理的DOT 5.1 制动液。排出的进场预填液仍与进场组件平衡关联。记录实际移交及混入物。有证据的混合废物流只计一次，各组分另在台账内记录。

- 选定流：废DOT 5.1 自行车液压制动液
- 流属性/单位：质量 / kg
- 数量规则：为验收批组实际移交、经核实的单独收集废制动液质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assembly_fluids`
- 来源：`sram-hydraulic-brake-fluids`；`labikewrench-builds`

###### 废天然乳胶型自行车无内胎轮胎密封液（`spent_tubeless_natural_latex_sealant`）

仅用于初装或可归属返工中单独收集且实际作为废物移交的剩余或废天然乳胶型密封液。区分车轮内留存量、退回库存的可用液、液态废物和单独处置的沾污固体。

- 选定流：废天然乳胶型自行车无内胎轮胎密封液
- 流属性/单位：质量 / kg
- 数量规则：为验收批组实际移交、经核实的单独收集废密封液质量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_assembly_fluids`
- 来源：`schwalbe-tubeless-latex`；`labikewrench-builds`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct_shared | 工坊公用工程和耗材 | 明确方法并优先直接计量工单用量。细分共用供应，只把剩余部分按实测的因果需求分摊，例如相关支路各占用状态下的实测功率和匹配工位时间。仅按可归属部分计入实测准备、共用照明和空闲负荷。使已归属、无关及未能区分的用量与同一总表读数相符。重大份额无法确定时，披露缺口并检验有证据的替代分配方法。 | ghg-protocol-product-2011 |
| a_owner_material | 验收产出、退还及废物 | 将转换负担归于收费装配服务。实物自行车和可用退还物属于保管移交，无共产品分配或抵扣。相关损耗及分配的处理负担在关联的产品和服务模型中只计一次。记录实际残余物去向和责任。禁止采用默认残值、替代或避免原生材料生产的抵扣。确有可销售共产品时，尽量细分过程，在使用数据前记录其独立功能及适用分配方法。 | unsd-cpc3-2025, ghg-protocol-product-2011 |
| a_rework | 放行批组和失败作业 | 将每次重试及消耗关联同一原工单，或把实物投入及其转入负担追溯至接收工单。暂缓后关闭的工单只在首次合格验收时计一次。未完成在制品排除在验收分母之外。不可恢复失败工单归入有证据证明的因果工单，或同质路径批组内明确纳入的损失池。单独报告取消、超出范围和无法合理归属的失败工单，并披露相关负担。 | ghg-protocol-product-2011, labikewrench-builds |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | bicycle_assembly | 工单资格、客户部件及保管 | 已签署条款、收料及移动台账 | 工单与自行车或车架编号、单列工费、收据和结清凭证、所有人与保管方、零部件编号和状态、净质量和皮重、期初期末库存及在制品、再次领用及接收人 | 将接受的工单条款、付款凭证、收料和部件移动记录关联。称量实物转移并追踪状态、产权和保管变化。 | item, kg | 每份工单、每次接收与移动以及结算时 | 匹配的进场、移动、转入作业与关闭阶段 | 申报收料区及工位 | 按工单、部件、所有人、状态和移动类别汇总。内部变动相抵，防止重复计算。 | 签署工单、结清凭证、秤读数、移动对账及保管确认 |
| cp_release | bicycle_assembly | 首次验收服务及成品实物移交 | 检查、放行与验收台账 | 自行车与工单编号、规格版本、完整性和功能检查结果、检查人、日期时间、暂停及返工关闭、车主或获授权接收方验收、未包装自行车净质量 | 将责任技师签署的放行和接收方记录的验收关联至实际首次完成的自行车及付款记录。保留可追溯的后续重复事件。 | item, kg | 每次批准、异常、复检与放行 | 该批组全部尝试与验收工单，包括较早入场和作业 | 工坊放行点 | 对已结清合格工单下首次验收的自行车去重计数。单独汇总移交净质量，保留失败及暂停工单。 | 签署验收、放行与异常记录、查实的实物移交、经核查的秤及工费结清凭据 |
| cp_electricity | bicycle_assembly | 直接及共用用电 | 电表及工位占用记录 | 场址和支路编号、电表起止读数、供电来源、时间戳和工单、运行或空闲状态、实测归属负荷及占用时间 | 使用工单或支路读数，以状态及时间实测剩余用电的因果负荷。分配前扣除可单独识别的子表量，并与总供电核对。 | kWh, h | 各作业与计量时段，包括准备与返工 | 匹配作业，包括之前可归属的时段 | 工坊及可识别的工坊供电支路 | 汇总批组中的工单实测用电和基于因果关系的份额。 | 时间同步的电表及工单记录、校准或核查、对账及不确定性 |
| cp_consumables | bicycle_assembly | 工坊耗材和包装 | 供应、材料及库存台账 | 工单、供应商产品、库存与批号、领用与可用退库数量、净质量和皮重、期初期末库存、包装材料、所有权和废物事件 | 根据供应商记录核实实际材料。称量或核对可追溯的库存领用和可用退库。按测量结果分别记录实际残留和废弃量。 | kg | 每次领用、退库及库存结算 | 匹配作业及关联库存变化 | 工坊料库、工位和现场包装 | 按有据可查的材料汇总净消耗，每一项损失或结转数量只归属一次。 | 可追溯的产品和批次凭据、秤读数和库存记录、已核对的材料和残余物量 |
| cp_residue | bicycle_assembly | 退还、拒收、废物、排放及去向 | 退还、废物移交及处理台账 | 标识与所有权、材料、净质量和皮重、容器存量、分类、产生和移出日期、接收方、去向、处理凭据及适用时实测物种和介质 | 将测量量与实际退还或接收证据关联。核查存量变化，区分重复使用、退还、受管废物和直接排放。 | item, kg | 各事件及批组关闭时，适用时包括有据可查的排放采样 | 同批组的产生、存放及移出后的下游记录 | 工位、现场废物收集点及首个有记录的接收方 | 按材料、所有人和实际去向汇总，核对产生与移出量。存放中的废物不记为已回收。 | 秤读数和皮重、废物或退还签收、接收及处理证据、已核对的保管或排放记录 |
| cp_assembly_fluids | bicycle_assembly | 首次装配的制动液及无内胎密封液 | 配置和库存台账及废物去向记录 | 工单、车轮和制动组件标识、配置、产品批号和已核实配方、已知的进场组件预填液、皮重、领用量、可用退回、工作区和工具内滞留变化、安装留存量、收集残余、泄漏、沾污固体、实际接收方及证据 | 区分进场客供组件已含液料与车间或客户单独供应的液料，按产品和批号称量或核对可追溯的数量。体积记录采用与计量基准匹配的经核实密度。按实际去向记录回收、已收集残余、暂存和移交。具有证据的排放另按 cp_residue 记录配方和实际受纳介质。 | 按实际配制液料或废物计 kg | 每次范围内初装、返工、库存变化、泄漏或移交 | 匹配验收批组、结转与有记录的后续去向 | 范围内车间工位、库存和实际接收点 | 每参考流 | 工单、供应商配方记录、校准的库存及废物数量、接收证据与不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| accepted_jobs | bicycle_assembly_service | Q 为首次达到工坊验收要求且具有匹配工单、连续所有权及单列工费结清证明的自行车去重数量。放行后结清仅追溯确认原验收的资格，不改变门点日期。欠款单列。Q 为零时，报告各事件平衡和可归属或暂未归属的负担，无按参考流计算的结果。 | cp_custody, cp_release | Q，单位 item，以及实物移交台账 | unsd-cpc3-2025, laneway-builds, labikewrench-builds, bikeclinique-builds |
| custody_balance | 实物投入及产出去向 | 将期初库存、在制品与外部收料之和，同实测成品移交、未用及拒收退还、废物、已证实的排放以及期末库存和在制品核对。纳入已记录的保留耗材，并单列包装。内部再领用和跨期移动分别只追踪一次。报告未解释差额和测量不确定性。 | cp_custody, cp_release, cp_consumables, cp_residue | 匹配的材料总量和未解释差额，单位 kg | unsd-cpc3-2025, ghg-protocol-product-2011 |
| shared_electricity | grid_electricity_in | 在各计量时段，将直接计量与共用剩余用电乘以有依据的工单需求份额所得的结果相加。适用时使用各状态下的实测需求以及匹配的工位占用时间。核对份额与实测供电，单独保留无关及无法确定的份额。 | cp_electricity, cp_custody, cp_release | 批组用电量，单位 kWh，以及未解决份额 | ghg-protocol-product-2011 |
| calc_assembly_fluid_fates | 分配方核算制动液及无内胎密封液 | 按各配方以工单期初可用库存加新领料，减去可用退回和工单期末可用库存，求单独供应的净用量。同一供应跨工单只计一次。将该净用量加已证实的进场预填液及结转用过液料，与随验收或单独退回组件移出的液料、实际移交的废物、期末残余物和在制库存，以及有证据的排放或其他去向进行核对。进场预填液仅计入组件侧，库存结转对账时不重复计入供应。混合废物移交只计一次。应用 normalize_exchange 一次前单列未核实路径和待解释差额。 | cp_assembly_fluids, cp_custody, cp_residue, cp_release | 按物料计的匹配供应、留存、暂存、移交及排放量，单位 kg | labikewrench-builds, shimano-brake-oil, sram-hydraulic-brake-fluids, schwalbe-tubeless-latex |
| normalize_exchange | 所有非参考清单行 | 按选定场址、作业路径及验收批组，汇总各原子交换对账后的可归属数量 A_i。按实际分子单位计算一次 A_i / Q。已分配的因果失败作业与放行前返工只计一次。未完工工单结转至自身批组。 | accepted_jobs, custody_balance, shared_electricity, calc_assembly_fluid_fates, cp_consumables, cp_residue | 每项验收服务对应的各交换量 | unsd-cpc3-2025, ghg-protocol-product-2011 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_job | 工费、所有权及首次验收 | 关联原始签署工单条款、单列费用结清记录、已识别的客户财物、实际作业范围、责任技师放行及接收人验收。调查任何无法匹配的环节或重复放行。 | 工单和结清凭证、保管台账、签署的检查及放行凭据 |
| dq_measured | 材料和作业数据 | 按场址、期间和配置说明代表性与不确定性。展示秤核查、皮重、电表覆盖范围、逐流来源、经过检验的因果分配和未明平衡。记录排除的交换并评估其重要性。 | 原始测量及库存记录、电量对账、分配及不确定性记录 |
| dq_rework | 批组、失败工单及物料去向 | 核对实际入场、未完工、重试及完成分母。用接收方签署记录验证去向。对未结库存、欠款和未知去向保持追踪，不设抵扣。 | 工单和在制品标识、暂停和返工记录、库存及去向台账、车主或处理方凭证 |
| dq_identifiers | 原生交换数据和数量 | 在生成最终交换结果前，确定各服务或实物的原生流身份及其属性和单位支持。明确报告未知数量或未核实关联，区分缺失与有证据的零值。 | 原生身份及支持记录、实际供应方或接收方凭据、完整的清单覆盖说明 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_eligibility | 适用条件与产权 | 核实分件入场、同一车主对全新零件和整车的连续所有权、成人无助力配置、实际完整装配服务及已结清的单列工费。排除资格无凭据及对现有完整自行车开展的作业。 | unsd-cpc3-2025, unsd-cpc3-cycle-goods, unsd-isic4-3092, laneway-builds, labikewrench-builds |
| v_gate_count | bicycle_assembly_service | 复现唯一首次验收计数，检查签署人授权、暂停关闭、工费和保管关联，并检查重复检验、追溯结清及无关交还。要求 Q 为正、服务量为一项，并单独保留实物产出。 | unsd-cpc3-2025, bikeclinique-builds, surrey-builds |
| v_amounts | 归一化清单 | 独立复核抽样交换行的归一化结果，并核对电表、实物保管及首次查明的去向、分子实际单位、在制品边界、可归属的重试或损失。将无法匹配的分摊、未知流身份、未核实处置、隐含抵扣及重大未知数量标为不完整。 | ghg-protocol-product-2011 |
| v_claim | 数据集使用限制 | 排除对整车全生产、产品安全认证的外推，以及基于费用金额、通用人工工时或自行车重量代理的产出。披露测量限制并排除无关作业。 | unsd-cpc3-2025, ghg-protocol-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项合格成人脚踏自行车装配服务的门到门前景清单，以查实的场址数据和原生交换身份为条件。 |
| downstream_use | 将一项服务与匹配自行车关联，在整车模型中只连接一次经测量的上游客户物料，并单列实物保管与处理记录。 |
| allowed_use | 相同的客户自有新零件装配路径、声明配置、责任验收门点以及有代表性的共用资源和残余物处理。 |
| excluded_use | 整车全生命周期评价、零售与分销、旧自行车维修或改装、机动自行车或残障代步车、产品认证，以及未测工单的默认参数。 |
| required_metadata | 工单、部件和车架编号、产权与费用证据、场址和期间及配置、首次验收与异常、计数及分子基准、在制品追踪、计量覆盖和分配，以及废物责任和去向。 |
| required_quality_disclosure | 各交换、废物处理和保管环节的证据覆盖，归属依据、未计量的共用负荷、计量及材料不确定性、未闭合平衡及尚未解决的交换身份。 |
| update_trigger | 入场状态、所有权或费用结构、装配配置、处理路径、工坊计量及分配、交换身份或证据发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 276、471、473 和 484 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 类的服务所有权和费用规定，自行车制造与维修服务，非机动自行车和零部件货品范围。 |
| unsd-cpc3-cycle-goods | official_guidance | [联合国统计司，CPC 3.0 非机动自行车及其他脚踏车](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/49921) | 认定完整自行车为独立于加工服务的实物货品。 |
| unsd-isic4-3092 | official_guidance | [联合国统计司，ISIC Rev. 4 第 3092 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3092) | 识别非机动自行车制造活动，该活动类别亦包含本 PCR 排除的产品。 |
| laneway-builds | literature | [Laneway Cyclery 定制自行车装配，客户自有部件选项及押金至交接阶段](https://lanewaycyclery.au/pages/custom-builds) | 使用客户带来的零件整车组装并单列工费的商业服务，可能包含追加适配及后续服务。 |
| labikewrench-builds | literature | [LABikeWrench 客户供料的整车装配](https://thelabikewrench.com/new-page-1) | 独立报价的客户自有车架及零部件整车装配，工坊最终检查及单列的可选和纠正作业。 |
| bikeclinique-builds | literature | [Bike Clinique 伦敦定制自行车装配](https://bikeclinique.com/pages/custom-bike-build-london) | 工坊披露的确认、兼容性评估、组装、检查和交接流程，区分客户供件和工坊采购选项。 |
| surrey-builds | literature | [Surrey Bike Repair Co. 已完成的定制碳纤维山地自行车案例](https://www.surreybikerepair.co.uk/specialist-services/custom-bike-builds) | 采用电子变速的全新整车装配及工坊检查实例，用于识别实物作业和门点。公开实例未披露工单结清与所有权。 |
| ghg-protocol-product-2011 | standard | [世界资源研究所和世界可持续发展工商理事会，产品生命周期核算与报告标准，第 7 至 10 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 边界设定、代表性一手数据、过程细分、因果分配及不确定性，用于制定工坊服务清单。 |
| shimano-brake-oil | handbook | [禧玛诺，经销商手册 DM-GN0001-27，第 78–79 页及第 115 页液压碟刹](https://si.shimano.com/en/pdfs/dm/GN0001/DM-GN0001.pdf#page=78) | 说明指定的矿物油型制动液、排气及单独排出的液体。适用于具体设备，不移用油量或后续维护作业。 |
| sram-hydraulic-brake-fluids | handbook | [SRAM，《公路液压碟刹油管缩短与排气手册》，安全说明与液压制动液](https://docs.sram.com/en-US/publications/2wamQedjkGP8QebD5HQiiC) | 区分使用 DOT 4、DOT 5.1 与矿物油型制动液的系统及其排气作业。按实际型号和批次核实相容性及供货组成。 |
| schwalbe-tubeless-latex | handbook | [世文，无内胎技术常见问题，密封液与密封不良原因章节](https://www.schwalbe.com/en/technology-faq/tubeless/) | 说明无内胎密封液的一种天然乳胶型配方，并区分合成乳胶型产品。不能证明建模工单采用该配置、用量或废物量。 |
