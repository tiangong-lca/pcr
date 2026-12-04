---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-computers-and-peripheral-equipment
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# OptiPlex Tower 7020 台式机车间电源模块更换服务

## 1. 范围与适用性

本方法适用于在车间更换客户自有戴尔 OptiPlex Tower 7020 商用台式机中已确认故障的内置电源模块（PSU）。经授权的维修车间将制造商指定可现场更换的整个模块更换为经核实与设备配置相容的新品。原机通过有记录的硬件验收检查后，交还客户或其授权接收人。维修车间临时保管设备期间，所有权仍归客户。

联合国统计司在 CPC 3.0 子类 87130 中明确列入台式计算机维修和维护。本路线只覆盖该子类的一部分。戴尔用户手册说明了可更换模块，并为记录电源模块检查和机型专用硬件检查提供依据。每项工单的故障、实际用件、耗电和验收均以维修车间的记录为准。［来源：`unsd-cpc3-87130`、`dell-7020-owner-manual`、`dell-7020-hardware-diagnostics`、`dell-psu-bist`］

本路线排除单独诊断、其他零部件或机型（包括 Tower Plus 和小型机箱机型）、服务器和笔记本电脑维修、外设维修、模块或板件内部元件级大修、上门维修，以及为转售而进行的整机翻新或整机销售。新个人计算机和外设安装另归 CPC 87332。独立的电气装置维修（如电动机和变压器维修）另见 CPC 87152。服务范围也排除软件、固件和安全相关工作，以及访问客户数据。［来源：`unsd-cpc3-87130`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-computers-and-peripheral-equipment |
| classification_refs | CPC 3.0 87130 (narrower) |
| covered_products | 将客户自有戴尔 OptiPlex Tower 7020 的故障内置电源在车间更换为与设备配置相容的新整模块，并完成服务 |
| excluded_products | 单独诊断、其他机型或部件、元件级大修、外设维修、新电脑安装、软件或安全相关工作、翻新或转售 |
| representative_product | 一次已验收并交还原台式机的车间电源模块更换 |
| production_route | 经授权的车间接收与故障确认 → 整模块更换 → 电源和系统硬件检查 → 验收后交还原机，并记录旧模块去向 |
| market_state | 客户自有商用台式机的维修服务已经验收，原机已交还客户保管 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 通过车间更换模块恢复一台符合范围的台式机的供电功能 |
| How much | 一台已识别台式机的一次已验收并交还的维修事件 |
| How well | 记录核实内置电源故障的结果，新模块与记录的配置相容。台式机通过适用的电源检查，到达有记录的系统启动前硬件检查终点，并通过车间规定的机型专用检查后，才交还原机。 |
| How long or cycle | 从车间接收到有记录的交还为一个维修周期，涵盖交还前关联的作业，以及截至首次移交的可归属场内残余物管理 |
| reference_flow_link | `completed_psu_repair` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的 OptiPlex Tower 7020 车间电源模块更换服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 维修车间及交还期间、维修事件与受保护的资产键、准确机型与配置、客户所有权与保管情况、确认故障的电源模块、更换件标识与新品状态、验收标准和结果、接收与交还日期、用电计量与分配依据、旧模块持有人及去向 |

在数据包或关联证据中声明以上信息。通过受保护的资产键追踪同一台设备，序列号对应关系保留在经授权的维修车间记录中。计数对象为已交付的服务。台式机本体在保管台账中记录，车间不购买或出售该资产。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_event_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 同一设备通过验收检查且有原机交还记录后，符合条件的维修事件只计一次。将同一未解决故障的工单与多次尝试合并至同一事件。全程使用同一批交还事件。 |
| `electricity_basis` | workshop_electricity | 能量 `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | 保留实测千瓦时，仅当关联清单要求兆焦时乘以 3.6。与场址电表记录匹配前，声明表计边界，包括台式机和适用的工作台、测试仪器。铭牌额定功率不能作为用电量。 |
| `part_and_waste_basis` | replacement_psu, discarded_psu, replacement_carton, discarded_carton | 模块按件数，实际包装和废物按质量 | Item(s), kg | 按件数核对模块。纸箱及废物分别使用实测净质量。件数换算质量时使用可追溯的同类件单位质量，并区分部件质量和包装质量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 车间接收一台已识别、由客户拥有且报修电源故障的 OptiPlex Tower 7020 台式机。进入本路线须确认内置电源模块故障并获得客户授权。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 指定机型故障内置电源模块经车间整体更换，完成验收并交还原机 |
| recursive_input_rule | 同一故障的作业归于原维修事件。不得将本服务作为其自身的上游输入。拆分合约中无关的服务，完全外包的维修不属于本车间画像。 |
| upstream_dataset_requirement | 关联实际使用的相容新电源模块供应、可归属的供应运输和车间用电，适用时关联单独建模的包装，模型越过前景边界时关联有凭证的后续废物运输和处理。披露尚未核实的关联。 |
| disclosure | 说明资产与部件配置、交还边界、纳入的表计覆盖的用电范围、共用设备或资本品处理、排除项、残余物所有权和库存及实际去向。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `intake_to_handback` | workshop_psu_repair | 纳入设备接收、可归属的故障确认、整模块更换、验收及原机交还前的关联测试与返工，以及可归属的场内残余物管理。记录维修程序标识和硬件检查结果，不收集客户文件或凭证。 | unsd-cpc3-87130, dell-7020-owner-manual, dell-7020-hardware-diagnostics, dell-psu-bist |
| `desktop_custody` | workshop_psu_repair | 通过保管记录核对接收和交还时的同一台设备及所有者。现有台式机的制造、此前使用、客户送取和交还后使用均在服务边界之外。无论由谁购买，均纳入实际更换模块，并保留供应商和可归属供货物流证据。 | unsd-cpc3-87130, ghg-product-inventory |
| `removed_part_route` | discarded_psu, discarded_carton | 可归属的分类、暂存和首次移交须记录，即使首次移交发生于台式机交还之后。区分废弃和向客户或供应商返还财物。返还记录不能证明材料回收。保留持有人、接收方、日期、质量和预定去向，并将已核实的后续收运和处理只关联一次。披露去向未知和待移交库存。 | ghg-product-inventory |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| workshop_psu_repair | 车间电源模块更换、检查及原机交还 | required | 范围内客户自有台式机、确认的电源模块故障、经授权且相容的更换、检查通过及原机交还有记录 | foreground_production | 每参考流 |

### 过程：车间电源模块更换、检查及原机交还（`workshop_psu_repair`）

#### 输入

##### 产品流

###### 相容的新电源模块（`replacement_psu`）

纳入本服务实际使用的整模块，无论由哪一方采购。

- 选定流：OptiPlex Tower 7020 台式机用新内置电源模块
- 流属性/单位：物品数量 / Item(s)
- 数量规则：记录合格维修事件中实际装配或不可逆消耗的相容新模块，包括关联返工。扣除未使用而退回库存的模块，核对最终装配的部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`dell-7020-owner-manual`

###### 车间用电（`workshop_electricity`）

记录车间为受测台式机和运行中的工作台仪器消耗的电力，以及共用负荷的可归属份额。

- 选定流：维修车间低压电网电力
- 流属性/单位：能量 / kWh
- 数量规则：使用诊断、更换和检查（含重复测试）的实测电量，并加入从场址用电记录中扣除已计电量后分配的份额。其他实有供电来源分别建立交换。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 单独建模的电源模块纸箱（`replacement_carton`）

适用的瓦楞纸箱如未在部件数据集中纳入生产负荷，则使用本输入。

- 选定流：内置电源模块用瓦楞纸箱
- 流属性/单位：质量 / kg
- 数量规则：只有关联部件清单未纳入纸箱供应时，才将适用纸箱净质量作为独立输入。记录该输入前核对包装皮重及供应商清单边界。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

#### 输出

##### 产品流

###### 已完成的维修服务（`completed_psu_repair`）

硬件验收并交还原机后，计入已交付的维修服务。

- 选定流：已完成的 OptiPlex Tower 7020 车间电源模块更换服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`dell-7020-owner-manual`、`dell-7020-hardware-diagnostics`

##### 废物流

###### 废弃内置电源模块（`discarded_psu`）

拆下的整模块已按有凭证的去向确认为废物时，使用本输出。

- 选定流：OptiPlex Tower 7020 台式机废内置电源模块
- 流属性/单位：质量 / kg
- 数量规则：记录车间确认废弃的故障或试装完整模块的净质量。逐件追踪拆下模块的去向，包括废弃、返还保管方或去向待定。废物流只计有凭证的废弃模块。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 废弃电源模块纸箱（`discarded_carton`）

本输出仅用于范围内事件实际废弃的瓦楞纸箱。

- 选定流：废瓦楞纸箱
- 流属性/单位：质量 / kg
- 数量规则：记录可归属废弃纸箱的实测净质量，其中包括生产负荷已随部件供应计入的纸箱。对废物采用实际接收去向，并在保管记录中记录返还的包装。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

对其他观察到的可归属交换逐项记录具体流。区分有证据支持的不适用、实测为零和证据缺失。用场址记录确定用电、返工和废物数量。本路线没有可直接采用的通用维修耗能、部件质量、废物处理或故障率范围。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `direct_event_assignment` | workshop_psu_repair | 按事件细分作业，将部件、直接实测用电及残余物归于实际使用或产生的事件。计入与合格交还事件相关的所有试验和返工。另行记录无关、单独诊断、拒修、未结和维修失败的事件，披露其活动量和事件数，均不计入成功维修服务的分子或分母。 | ghg-product-inventory |
| `shared_electricity` | workshop_electricity | 核对直接计量与场址表计时间段后，从对应总量中扣除已经直接归属的用电。采用有证据的因果分配因子，例如分配工作台负荷可使用工作台占用时间。同一分配范围包含所有相关使用者（包括不合格工单），并核对非维修及空闲负荷。披露证据和未匹配的余量。 | ghg-product-inventory |
| `custody_and_residuals` | completed_psu_repair, discarded_psu, discarded_carton | 将本路线作业归于已交付服务。交还的原机及返还的故障电源模块记为保管移交，废弃物按实测质量对应有凭证的去向。交还或常规废物转移不得用来主张共产品、原生材料替代或避免生产台式机。 | ghg-product-inventory |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

使用以下台账采集场址数据。只有核实流身份以后才能建立正式的交换层级采集协议关联。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_repair | workshop_psu_repair | 适用性、检查结果及交还 | work_order | 事件及关联工单、受保护的资产键、机型及配置、授权与客户所有权、接收及故障证据、适用检查标准及结果、状态、交还日期和接收方 | 按相同事件和资产关联接收、维修报告、检查记录及接收确认。保留不合格、未结及单独诊断工单的状态。 | Item(s) | 每次事件和状态变化 | 已声明交还时间段及该批事件的完整历史，包括在此前发生而后续才交还的作业 | 已声明维修车间 | 在同批中去重计数符合条件并经接受的交还事件 | 关联的接收记录、诊断摘要、技师记录和交还回执 |
| cp_parts | workshop_psu_repair | 模块和纸箱台账 | material_record | 事件键、新旧部件标识、相容性证据、模块状态及供应商、供货物流、发料及装配、试装失败和未使用退料、纸箱皮重及供应商边界 | 将发退料单与维修记录及供应商记录匹配。分别称量有关纸箱或使用可追溯的对应供应商净质量。 | Item(s), kg | 每次库存或保管变化 | 匹配已交还事件的全部活动 | 维修车间及实际供应商 | 按同批事件汇总消耗的模块及单独建模的纸箱质量 | 部件发票、机型配置核对、库房记录及校准衡器证据 |
| cp_energy | workshop_psu_repair | 表计时间段和分配因子 | meter_record | 事件或测试键、时间戳、表计及其边界、千瓦时、供电方、共用表计时间段、直接计量负荷、全部使用者的因果分配因子总量 | 读取事件或设备实测电量，并与场址表计覆盖范围核对。记录测试协议、重复测试、计量检查以及非重叠时段的分配凭证。 | kWh 和已说明的因子单位 | 每次测试或有记录的抽样测试及每个相关共享表计时间段 | 事件完整历史及涵盖这些活动的完整场址表计时间段 | 已声明维修车间及供电方 | 汇总同批事件直接用电及有依据的剩余电量份额 | 表计读数和校准记录、抽样覆盖、时间记录与分配核对表 |
| cp_disposition | workshop_psu_repair | 拆下的模块和纸箱去向 | transfer_record | 事件或可追溯批次、部件键、残余物、净质量、负责的持有人、返还或废弃状态、期初期末库存、日期、接收方及去向证据 | 按拆件和包装记录核对各项称量、库存、接收凭证及下游路径资料。证据仅追踪至暂存或首次接收方时保留明确的待核状态。 | Item(s), kg | 每次拆件、库存变动或移交批次 | 从事件内产生至首次有记录的移交或已核对期末库存 | 维修车间及有记录的接收方 | 按物流和同批事件汇总可归属废物，核对全部拆除模块及残余物库存 | 净质量称重单、库存台账、供应商退货单或客户签收、废物移交及处理文件 |

### 计算规则

| rule_id | 适用对象 | 规则 | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_release_cohort` | 所有清单行 | 各项交换以同一合格事件批次总量除以已验收并交还的正事件数 N，只除一次。纳入每个事件的完整历史，包括交还报告期之前的接收或作业。同一故障的多次尝试追踪于相同事件。其他工单状态另行报告。 | cp_repair, cp_parts, cp_energy, cp_disposition | 每参考流的交换量 | ghg-product-inventory |
| `reconcile_energy` | workshop_electricity | 每个非重叠表计时间段内，将同批事件的直接用电与剩余电量乘以同批事件占全部相关使用者的因果因子份额相加。对已单独计量的用电，只从对应表计总量扣除一次，并分别披露核对所用的诊断、重复测试和验收检查中相互独立的用电小计。 | cp_repair, cp_energy | 归一化前可归属的用电量 | ghg-product-inventory |
| `reconcile_parts_and_discard` | replacement_psu, discarded_psu, replacement_carton, discarded_carton | 用装配模块、试装不可逆消耗、未用退料和未结库存核对电源模块发料。将拆件核对至有凭证的废弃、保管返还或去向未定。废物产生量按出库质量加期末库存减期初库存，再扣除无关流入，进行核对。供应包装与废物按各自的依据计量。 | cp_repair, cp_parts, cp_disposition | 归一化前可归属的部件净数量及各物流质量 | ghg-product-inventory |

### 数据质量要求

| requirement_id | 适用对象 | requirement | evidence |
| --- | --- | --- | --- |
| dq_accepted_gate | completed_psu_repair | 保留已核实的故障、相容新品、验收标准和成功硬件检查结果及原机交还证据。核对资产键且不暴露客户内容。 | cp_repair, cp_parts |
| dq_cohort_coverage | 所有清单行 | 说明期间、事件全程追踪、结果覆盖和测试用电量是全量计量还是抽样。披露缺口、抽样不确定性及合并不同配置、测试方法、供电方或废物处理方的情况。 | cp_repair, cp_energy, cp_disposition |
| dq_custody_routes | discarded_psu, discarded_carton | 区分有凭证的废弃、返还和去向未知。记录路径、场址、持有人与处理关联各一次，并标明未核实的环节。 | cp_disposition |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_service_gate` | completed_psu_repair | 要求唯一的合格事件，核实范围内客户自有台式机的身份、已确认的电源故障、与配置相容的完整新模块、成功的硬件检查记录及原机交还记录。仅凭测试结果不能证明已交还。 | unsd-cpc3-87130, dell-7020-owner-manual, dell-7020-hardware-diagnostics, dell-psu-bist |
| `validate_joint_cohort` | 所有清单行 | 核实 N 为正数、交还事件与清单使用同一批完整作业历史、重复尝试已去重，独立失败或单独诊断工单另行记录。核对每个表计覆盖的用电范围的因子、实测用电及余量。标明未知能耗，不从铭牌推断千瓦时。 | ghg-product-inventory |
| `validate_physical_disposition` | replacement_psu, discarded_psu, replacement_carton, discarded_carton | 将实有部件数量、净质量、无关转移及期初期末库存与出库和去向台账核对。拒绝无证据支持的抵扣主张或处理归属。依据部件供应商边界核实是否单独建立纸箱供应模型，依据移交记录核实纸箱去向。 | ghg-product-inventory |
| `validate_application_limits` | workshop_psu_repair | 报告已开展的检查、未核查的主张以及待核的交换、供应者与处理关联。存在这些缺口时，将关联清单完整性标为未确定。观测所得的验收记录支持已交付服务。使用寿命、避免制造和整个子类覆盖的主张另需证据和边界。 | unsd-cpc3-87130, ghg-product-inventory |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | optiplex_tower_7020_workshop_psu_replacement_service |
| downstream_use | 单独界定的商用台式机维护情景中的维修服务输入 |
| allowed_use | 范围内硬件配置、相容新模块供应、车间边界、实测用电及经核实的去向 |
| excluded_use | 通用电脑或外设维护、单独诊断和不成功工单、模块制造或元件级大修、台式机完整生命周期、安全服务或产品使用寿命主张 |
| required_metadata | 参考流限定信息、已声明场址与匹配的交还批次、结果分布、凭证、分配因子、部件及供应者关联和残余物去向状态 |
| required_quality_disclosure | 已知遗漏、计量和抽样覆盖、未知交换流和接收去向、尚未核实的供应关系，以及排除的使用与资本品负荷 |
| update_trigger | 机型或部件状态、场址或交还批次、硬件验收标准、供应、分配或残余物流向出现实质变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87130 | official_guidance | 联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日，第 466–467 页（87130）、第 468 页（87152）及第 472 页（87332）。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 台式计算机维修范围，并区分电气装置维修与新个人计算机安装 |
| dell-7020-owner-manual | handbook | 戴尔《OptiPlex Tower 7020 用户手册》的现场可更换单元及额定功率章节。https://www.dell.com/support/product-details/en-us/product/optiplex-7020t-desktop/resources/manuals | 可更换的完整内置模块及配置范围。铭牌功率不能确定事件用电量。 |
| dell-7020-hardware-diagnostics | handbook | 戴尔《OptiPlex Tower 7020 用户手册》的 SupportAssist 启动前系统性能检查诊断。https://www.dell.com/support/manuals/en-us/optiplex-7020t-desktop/optiplex-tower-7020-owners-manual/dell-supportassist-pre-boot-system-performance-check-diagnostics?guid=guid-ee9a5d95-88be-4ee7-983e-d97c680bdecd&lang=en-us | 机型专用硬件检查及结果记录。由维修车间提供验收标准和证据。 |
| dell-psu-bist | handbook | 戴尔知识库第 000125179 号文章，电源模块内置自检。https://www.dell.com/support/kbdoc/en-us/000125179/how-to-run-a-power-supply-unit-self-test-on-a-dell-desktop-or-all-in-one-computer | 电源模块级的诊断证据，并区分电源指示结果和维修的总体证据 |
| ghg-product-inventory | standard | 世界资源研究所和世界可持续发展工商理事会《产品生命周期核算与报告标准》第 7–9 章。https://ghgprotocol.org/product-standard | 边界和场址记录、过程细分与因果分配、单独记录废物处理证据 |
