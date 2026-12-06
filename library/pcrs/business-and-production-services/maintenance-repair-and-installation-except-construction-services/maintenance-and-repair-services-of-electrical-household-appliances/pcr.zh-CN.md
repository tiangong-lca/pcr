---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-electrical-household-appliances
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 家用洗衣机车间排水泵更换服务

## 1. 范围与适用性

本方法适用于独立维修车间为客户自有的无烘干功能家用电动洗衣机更换已确认故障的排水泵。客户保留设备所有权，车间在维修期间临时保管设备。服务终点为车间记录排水、渗漏及适用的功能检查均通过，并将同一序列号的洗衣机交还客户或其授权接收方。

联合国分类注释将家用型洗衣机的维护和维修纳入家用电器维修子类。本服务覆盖其中一条具体的维修路线，该子类还包括其他维护、维修和设备类型。欧盟生态设计法规区分家用洗衣机和洗烘一体机，并将泵列为备件，规定向专业维修人员提供技术信息。欧盟联合研究中心的可维修性研究识别了家用洗衣机的排水泵故障。上述来源支持设备分类和维修背景。每项工单的实际故障、配件、检查和数量以车间记录为依据。[来源：`unsd-cpc3-87151`、`eu-washer-ecodesign-2019`、`jrc-washer-repairability-2019`]

独立诊断、未更换排水泵的堵塞清理、其他部件维修、上门服务、商用设备或洗烘一体机维修、单独送货或客户现场安装，以及设备制造、再制造或面向转售的翻新，均超出本方法范围。失败、客户拒绝、放弃或尚未交还的工单没有已完成服务产出。如研究需要，可在单独界定的研究中处理后续家庭洗衣、再次维修、设备报废及可能的使用寿命延长。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-electrical-household-appliances |
| classification_refs | CPC 3.0 87151（narrower） |
| covered_products | 在车间为客户自有的无烘干功能独立家用电动洗衣机完成故障排水泵更换 |
| excluded_products | 独立诊断、未成功工单、其他部件作业、商用洗衣机、洗烘一体机、上门服务、安装及为转售而整备的家电 |
| representative_product | 独立维修车间完成并验收的一次排水泵更换及原机交还 |
| production_route | 车间接收并确认故障 → 安装兼容的更换用排水泵 → 记录排水、渗漏及适用功能检查 → 原机交还并保留拆下部件的处置记录 |
| market_state | 将客户自有设备交还客户后交付的已验收维修服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在车间更换故障排水泵，恢复已识别洗衣机的排水功能 |
| How much | 针对一台洗衣机完成并验收的一项维修工单 |
| How well | 车间记录已确认的排水泵故障、兼容的更换件、排水和渗漏检查通过结果，以及场址适用的型号专用规程中规定的其他交还检查结果。所有必需检查通过后交还同一序列号的洗衣机。 |
| How long or cycle | 自车间接收到最终有据交还的一个维修周期，相关残余物的车间管理追踪至首次有据交接 |
| reference_flow_link | `completed_repair` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的家用洗衣机排水泵更换服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 车间和观测期, 维修事件标识和受保护的序列号关联, 制造商及型号与无烘干功能的家用洗衣机配置, 客户所有权及交接, 经确认的排水泵故障, 泵标识及状态, 检查记录和适用验收准则, 接收和交还日期, 分配和测试介质基准, 拆下部件的处置及废水去向 |

在数据集或关联的受控记录中声明这些限定信息。共享数据使用稳定的假名化标识，序列号对照关系保存在经授权的车间记录中。计数对象是已交付的服务。客户的洗衣机在整个过程均为保管交接物。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_completed` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 同一设备验收并交还后，每个符合范围的已完成维修事件计一次。将重复单据或修复尝试归并至该事件。该计数仅用于相匹配的合格维修工单群组。 |
| `electricity_basis` | workshop_electricity | 能量 `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | 保留电表计量的 kWh，仅在所链接数据集要求时乘以 3.6 换算为 MJ。按匹配的电表时段核对测试和公用设施读数。 |
| `water_basis` | test_tap_water, repair_wastewater | 体积 `93a60a56-a3c8-22da-a746-0800200c9a66` | m3 | 将实测升数除以 1,000 换算为 m3。分别跟踪供水和排水。按同一基准核对接收时残液、滞留液、收集的溢流水和其他有据的水量平衡项。 |
| `pump_disposition_basis` | replacement_pump, removed_pump_waste | 部件核对使用物品数量，废物使用质量 | Item(s), kg | 保留实际领用、安装、退回和拆下的泵的数量。废弃泵交换量使用实测净质量。计数与质量分别观测，除非有适用的实测单件质量支撑换算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一台已识别的客户自有无烘干功能家用电动洗衣机因排水故障在车间接收。车间确认排水泵故障后才归入本路线。记录到场状态及残留液体。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 家用电器维修中的一次成功排水泵更换服务及原机交还 |
| recursive_input_rule | 拆分组合工单中的无关工项。局部工序分包时，声明实际交接边界，关联一次对应清单并披露转交情况。整项外包或场址边界无法核实的维修超出本车间数据集范围。 |
| upstream_dataset_requirement | 关联实际更换件和相关包装供应、可归属的零件进场物流、电力和供水提供方，以及有据的车间交接后废物收运和处理。将无法建立的关联记录为覆盖缺口。 |
| disclosure | 声明维修边界、故障确认、设备保管责任、型号专用验收记录、车间地点与报告期、零件来源和状态、测试条件、公用资源分配、残余物去向及任何单独的资本品处理。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `intake_to_release` | `drain_pump_repair` | 纳入已验收工单的接收和故障确认、排水泵更换、与服务相关的试验和返工直至最终验收，以及清理相关场地和原机交还。记录维修方法标识、服务提供方和结果作为证据。由合格人员遵循型号适用的操作文件和相关要求。本方法规定清单及记录要求。 | unsd-cpc3-87151, eu-washer-ecodesign-2019, jrc-washer-repairability-2019 |
| `appliance_custody` | `drain_pump_repair` | 记录进出场的同一序列号关联及客户保管交接。保管交接不携带既有洗衣机的制造、既往使用及其上游负荷。客户或车间提供的实际更换投入均应纳入。排除客户送机、取机、安装以及交还后的使用。 | unsd-cpc3-87151 |
| `residual_destinations` | `removed_pump_waste`, `repair_wastewater`, `pump_carton_waste` | 纳入可归属的现场分类、暂存及首次交接，即使批量交接发生在设备归还之后。记录实际持有人、路径和去向。建模至相连生命周期时，下游运输和处理各计一次。排入污水管网属于向接收系统转移；若场址直接向环境排放，依据证据分别核算实际基本流排放。 | |
| `scope_of_overhead` | `drain_pump_repair` | 纳入可归属的运行能耗和物料。单独披露固定车间和测试设备等资本品。如研究纳入资本品，应采用单独声明的模块。 | ghg-product-inventory |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| drain_pump_repair | 车间更换排水泵、检查和原机交还 | required | 已识别且符合范围的洗衣机、同一设备保管交接、确认故障、完成更换并有据通过检查和交还 | foreground_production | 每参考流 |

### 过程：车间更换排水泵、检查和原机交还（`drain_pump_repair`）

#### 输入

##### 产品流

###### 更换用排水泵（`replacement_pump`）

识别实际适配的排水泵总成并记录其为新件或回收件。对有实质差异的供应条件分别建模。

- 选定流：家用洗衣机更换用排水泵
- 流属性/单位：物品数量 / Item(s)
- 数量规则：统计相匹配维修事件中净耗用的泵数量。扣除未使用退库件，保留同一事件返工中耗用的更换泵。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-washer-ecodesign-2019`, `jrc-washer-repairability-2019`

###### 可归属的车间用电（`workshop_electricity`）

将诊断和检查运行的实测电量（含重复试验）作为独立小计保留。在同一个供电方交换中，此小计与其他直接用电和分配的车间电量分别记录。

- 选定流：车间低压电网电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总可归属的测试和非测试用电，以及有依据的剩余表计电量分配份额，各计一次。
- 数值来源模式：基于前景数据计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 车间检查用自来水（`test_tap_water`）

使用市政自来水进行诊断、排水及其他功能检查时，记录其供水量。其他实际水源分别记录为独立交换流。

- 选定流：市政自来水
- 流属性/单位：体积 / m3
- 数量规则：汇总实测供水（包括重复测试），必要时从升换算。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 更换泵的瓦楞纸箱（`pump_carton`）

实际随所装泵提供且未计入所链接的零件供应负荷时，记录该包装箱投入。实物丢弃所产生的废物仍应计入。

- 选定流：瓦楞纸板包装箱
- 流属性/单位：质量 / kg
- 数量规则：采用称量或经过核实的供应商包装记录，取得可归属群组用泵的实际包装净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

#### 输出

##### 产品流

###### 已完成的车间维修服务（`completed_repair`）

交付产出为已完成的维修服务。根据验收记录计一次服务，并在保管交接台账中记录洗衣机交还。

- 选定流：已完成的家用洗衣机排水泵更换服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-87151`, `eu-washer-ecodesign-2019`, `ghg-product-inventory`

##### 废物流

###### 废弃排水泵（`removed_pump_waste`）

跟踪各拆下泵的保管交接。废弃泵交给废物接收方时记录该交换。交还客户或退给供应商时，记录实际交接路径，并在去向可核实时关联下游路径。

- 选定流：废弃家用洗衣机排水泵
- 流属性/单位：质量 / kg
- 数量规则：采用可归属废弃泵的净质量，扣除包装和单独计量的残液。返工拆下且归入该废物流的泵应一并纳入。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 排入污水管网的车间洗衣机废水（`repair_wastewater`）

纳入洗衣机测试废水，以及流入同一污水管网且经识别的进场残液。若流向不同接收路径，应分别记录为独立交换流。

- 选定流：排入污水管网的家用洗衣机维修废水
- 流属性/单位：体积 / m3
- 数量规则：采用实测排水量，或披露依据实测维修供水、进场残液、滞留、溢流及其他有关量项编制的水量平衡。各次排水只计一次。
- 数值来源模式：基于前景数据计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 废弃瓦楞纸箱（`pump_carton_waste`）

仅纳入可归属于排水泵更换的废弃瓦楞包装。不同包装材料或接收路径应分列记录。

- 选定流：废弃瓦楞纸板包装箱
- 流属性/单位：质量 / kg
- 数量规则：采用可归属的废弃净质量，并结合纸箱处置观测值及有据的重复使用或退回情况核对。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

其他观测到的可归属交换（如单独供应的一种密封垫）应分列为具体交换流。以场址证据分别标记未发生、实测为零及数据缺失的交换。本车间数据画像不设默认数量范围、废水组成或测试用量因子。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `direct_assignment` | `drain_pump_repair` | 先拆分组合工项，将实测量、耗用部件、可归属废物及检查运行直接归至各事件。独立诊断、失败、尚未闭合或无关工单的负荷应分别留存。将最终交还前的相关试验和返工计入已验收事件。披露观测工单结果构成及该画像的成功服务范围。 | ghg-product-inventory, jrc-washer-repairability-2019 |
| `shared_workshop` | `workshop_electricity` | 从匹配的车间表计总量中扣除已单列且可归属的用电后，分配余量。使用有据的因果驱动因素（如工位占用时长足以解释的工位负荷），覆盖该表计的全部用电方，包括不合格工单和有单独证据的闲置或非维修份额。披露依据及未分配余量。 | ghg-product-inventory |
| `no_coproduct_credit` | `completed_repair`, `removed_pump_waste` | 将维修资源归入服务。交还给客户的设备及有据交接的废物或退回部件属于保管交接或残余物转移。保留实物数量和实际去向。单独的回收分配或反事实情景需另行界定边界并提供证据。 | ghg-product-inventory |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

使用以下场址记录方法采集与审计数量。清单流卡片引用的是选择所需证据的规则。确认具体交换流身份后再建立正式的交换级采集协议关联。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | drain_pump_repair | 维修事件和保管交接台账 | work_order | 受保护的序列号索引、事件及关联单据、型号和设备类型、接收及所有权、故障诊断、更换件确认、检查准则及结果、状态及交还接收方和日期 | 核对接收、技术人员签认、完整检查证据与原机交还记录。保留各类结果数量和交还工单群组。 | Item(s) | 每个事件及每次状态变更 | 所声明的交还期及完整事件历史，适用时纳入报告期前的活动 | 已识别车间 | 对声明群组中合格且验收后交还的唯一工单计数 | 关联工单、完成检查的记录及交接凭证样本 |
| cp_parts | drain_pump_repair | 部件和包装台账 | material_record | 事件标识、部件号和状态、领用、装上、报废或退回的件数、来源、纸箱质量及供应端负荷已含情况 | 将库存领退与技术人员和供应商记录匹配。称量包装或使用可追溯的供应商净重记录。 | Item(s), kg | 每次配件变动或逐个计量批次 | 与匹配交还事件关联的实际活动 | 车间库存和有据的部件供应方 | 汇总匹配工单的净耗用零件及单列包装 | 领退单、最终安装件标识、凭证和秤的记录 |
| cp_utilities | drain_pump_repair | 公用资源和分配驱动因素台账 | meter_record | 事件及测试运行标识、时间、仪表编号和时段、车间负荷和驱动因素、kWh、供水体积及来源、排水体积或平衡量项 | 记录每次实际运行读数，匹配现场表计并识别互不重叠的表计量，核实水量和排水路径。采用校准仪表或可追溯的体积记录。 | kWh, L 或 m3，驱动因素单位 | 每次运行和每一相关车间计量时段 | 匹配事件的全部用量及其所在的完整共用表计时段 | 指定车间及相关提供方 | 汇总同一群组的直接用量及有据的剩余量份额 | 计量校核、时间戳和单位核对、分配计算表及提供方记录 |
| cp_residuals | drain_pump_repair | 残余物及保管交接台账 | transfer_record | 事件或可归属批次、废物流标识、状态、净质量或体积、暂存量、持有人、接收方、去向及交接日期 | 将实测残余物与交接量、期初及期末库存核对。有证据时关联接收方和最终处理。 | kg, L 或 m3 | 各事件或有据的转移批次 | 实际事件产生至首次有据交接或有证据支持的期末库存 | 车间、污水管网运营方及已识别的接收方 | 按原子流及有据去向汇总群组产生量 | 称重和体积记录、库存台账、退回单、交接凭证及路径证据 |

### 计算规则

| rule_id | 适用对象 | 规则 | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `cohort_normalization` | 所有清单行 | 各交换以匹配群组总量除以验收及交还的维修事件正数 N，仅归一一次。完整事件历史归入最终交还群组。如只覆盖部分表计或库存时段，按事件明细或有据分配规则匹配。尚未闭合、被拒绝或未成功的事件已完成产出为零，其单独负荷不计入成功服务分子。保留匹配的交还前返工。 | cp_order, cp_parts, cp_utilities, cp_residuals | 每参考流的交换数量 | ghg-product-inventory |
| `electricity_reconciliation` | workshop_electricity | 按各表计时段保留直接归属的诊断与检查电量小计，加上其他直接用电量以及匹配的剩余电量乘以群组的因果驱动份额。分配余量前扣除已分列的全部电量。该供电方的核对后总量仅报告一次。 | cp_order, cp_utilities | 归一前的可归属 kWh | ghg-product-inventory |
| `liquid_reconciliation` | test_tap_water, repair_wastewater | 可获得供水和排水的实测量时均应保留。若采用计算排水量，应核对同一事件中供水及排出的进场残液，以及实测的滞留、损失或另行收集量。记录未能核实的差额和接收路径。 | cp_order, cp_utilities, cp_residuals | 归一前分别记录的供水量和排水量 | |
| `part_and_waste_reconciliation` | replacement_pump, removed_pump_waste, pump_carton, pump_carton_waste | 将泵的领用量与安装量、返工耗用量和未使用退回量核对。将各拆下的泵按废弃、退回或保留保管的去向核对。批量废物在剔除有据的外来加入量后，按转出量加期末库存减期初库存核对可归属产生量。确认泵和纸箱的称量互不重叠。 | cp_order, cp_parts, cp_residuals | 归一前匹配的部件数量和废物净质量 | |

### 数据质量要求

| requirement_id | 适用对象 | requirement | evidence |
| --- | --- | --- | --- |
| dq_release | completed_repair | 工单计数前保留可追溯的故障确认、安装件身份、排水和渗漏及其他必需检查的通过结果，以及原机交还证据。 | cp_order, cp_parts |
| dq_utility_windows | workshop_electricity, test_tap_water, repair_wastewater | 披露仪表覆盖、时段、校准及有据的分配或平衡过程。标明未覆盖时段，区分有据的零值与缺失数据。产品能效标签或生态设计测试值不代表维修测试用量。 | cp_utilities, cp_residuals |
| dq_custody | removed_pump_waste, repair_wastewater, pump_carton_waste | 记录保管交接和接收路径，或明确标记去向缺口。区分转入接收系统的废水与直接环境基本流排放。 | cp_residuals |
| dq_comparability | 所有清单行 | 对具有实质差异的洗衣机类型、泵的状态、测试规程、车间及公用资源或处理条件分别建模，或说明合并理由。声明抽样覆盖及排除项。 | 事件台账、提供方记录和数据质量评价 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_completed_service` | `completed_repair` | 核对每个唯一合格工单仅计一次，进场和交还均为同一台客户自有家用洗衣机，并有确认排水泵故障、适配更换件、排水和渗漏检查通过以及其他必需检查在最终交还前完成的证据。独立诊断、不合格及未成功工单不计入。 | unsd-cpc3-87151, eu-washer-ecodesign-2019, jrc-washer-repairability-2019 |
| `validate_cohort` | 所有清单行 | 核对 N 为正数，交换量汇总与 N 对应同一合格交还群组，记录覆盖完整工单，重复作业未重复计数，且各共用驱动因素覆盖对应的表计电量。标记缺失分母或未解决的剩余量分配。 | ghg-product-inventory |
| `validate_physical_balance` | replacement_pump, removed_pump_waste, test_tap_water, repair_wastewater, pump_carton_waste | 按独立的接收、领用、计量和废物记录核对泵数量及废物净质量、水量平衡与交接。审查实际接收方和所有未知处理路径。 | |
| `validate_model_claims` | `drain_pump_repair` | 报告已执行的检查、排除项及尚未确认的流身份、提供方、适用交换和接收去向。证据缺失时不得将关联清单声明为完整。验收记录支持该维修服务边界。产品认证、寿命延长、避免制造、持续使用或整个子类的声明均需另行提供证据和研究边界。 | unsd-cpc3-87151, eu-washer-ecodesign-2019, jrc-washer-repairability-2019 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | household_washing_machine_drain_pump_replacement_service |
| downstream_use | 作为设备使用阶段或维护情景中的特定维修服务投入 |
| allowed_use | 一次匹配设备和泵状态、适用验收、地域、公用资源和残余物路径的车间排水泵更换 |
| excluded_use | 全部家用电器维修、独立诊断、失败维修、洗衣机或泵的制造、现场安装、设备整个生命周期、产品认证或寿命延长声明 |
| required_metadata | 必需限定信息、已交还工单群组及状态构成、采集和分配基准、场址和提供方及接收方关联、已覆盖与尚未解决的范围及数据质量证据 |
| required_quality_disclosure | 场址和报告期覆盖、不确定性和缺失范围、交换流及提供方身份的证据状态、实测和计算份额、排除的资源及未知处理路径 |
| update_trigger | 洗衣机配置、泵的状态或供应、测试及交还准则、车间表计或分配、废水排放或废物去向发生变化，或新证据改变适用路线 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87151 | official_guidance | 联合国统计司，《中央产品分类（CPC）3.0 版解释性说明》，2025 年 6 月 30 日，印刷页第 468 页，子类 87151。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 明确家用洗衣机维修及所属子类的范围 |
| eu-washer-ecodesign-2019 | official_guidance | 欧盟委员会条例（EU）2019/2023，第 2 条及附件 II 第 8 点第 (1)、(3) 项。 https://eur-lex.europa.eu/eli/reg/2019/2023/oj/eng | 家用洗衣机与洗烘一体机的定义、泵作为备件，以及专业维修的型号专用信息。欧盟规定仅为本画像提供技术背景。 |
| jrc-washer-repairability-2019 | literature | 欧盟委员会联合研究中心，《产品维修与升级评分体系的分析和开发》，JRC114337，2019 年，第 3.4.2、3.4.3.3 节。 https://publications.jrc.ec.europa.eu/repository/bitstream/JRC114337/jrc114337_report_repair_scoring_system_final_report_v3.2_pubsy_clean.pdf | 家用洗衣机排水泵故障与诊断证据背景。不采用该研究的维修频率、测试量或性能估计。 |
| ghg-product-inventory | standard | 世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算和报告标准》，第 8 章第 8.2、8.3.1 节及第 9 章表 9.1 和 9.2。 https://ghgprotocol.org/product-standard | 场址特定的活动记录及数据质量资料、过程拆分、物理因果分配及单独的回收建模 |
