---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-consumer-electronics
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 消费级液晶电视车间电源模块更换服务

## 1. 范围与适用性

本方法适用于专业维修车间为一台身份明确、由客户所有且使用市电的消费级液晶电视更换已确认故障的内置电源模块，所用模块须为全新且兼容的部件。客户保留电视所有权。合格人员按适用的功能和交付安全准则签署验收后，首次有记录地交还同一序列号的电视，即完成参考服务。使用工单关联接收、诊断、实装部件、验收和交还记录。

联合国 CPC 3.0 解释性说明明确将消费级电视维修纳入子类 87155，将家用电器维修划归 87151。本路线是 87155 中电视维修的一个较窄子集。索尼区分电视无法通电的现象与确有维修需要的情形，并使用工单跟踪维修进度。仅凭供电症状无法判定工单是否符合本路线。欧盟电子显示器法规将内置电源列为供专业维修人员使用的备件，并区分不同功率测量工况。应记录车间实际执行的检查、测试工况和计量活动。上述来源用于说明路线及记录背景，实际适用性和数量由车间证据确定。[来源：`unsd-cpc3-87155`、`sony-tv-power`、`sony-repair-order`、`eu-display-ecodesign`]

排除整机调换、备货翻新后转售、外置电源适配器、板上元器件级维修、面板或主板更换、仅诊断的已完成服务、其他显示技术、电视发射设备维修（87153）、家用电器维修（87151）、独立的安装和设置、软件或固件变更、访问客户数据或变更内容、客户自行运输，以及电视后续使用和报废。本方法规定建模和留档要求。合格人员应按适用于实际电视型号及场址的交付程序作业。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-consumer-electronics |
| classification_refs | CPC 3.0 87155（较窄范围，`narrower`） |
| covered_products | 专业车间为一台身份明确、由客户所有且使用市电的消费级液晶电视更换故障内置电源模块，直至验收后首次交还同一台电视 |
| excluded_products | 整机调换、翻新转售、不同维修路线或显示技术、仅诊断、安装、内容或固件操作以及电视使用 |
| representative_product | 一次验收合格的车间电源模块更换及同一台客户电视交还服务 |
| production_route | 车间接收、合格人员确认故障、装配全新兼容模块、记录功能验收和适用的安全验收、交还同一台电视 |
| market_state | 向电视所有者交付的已完成维修服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为一台身份明确的消费级液晶电视更换已确认故障的内置电源模块，恢复供电和约定的电视功能 |
| How much | 一台电视的一次已完成且经接受的车间维修事件 |
| How well | 记录已确认的模块供电故障、实际装配且适用的替换模块、开机及显示恢复检查结果，以及适用于该型号及场址的其他功能和交付安全准则的验收结果。接收和交还时核对受保护的序列标识一致。 |
| How long or cycle | 一个维修周期，自车间接收到验收后首次有记录的交还。跟踪相关残余物至车间首次有记录的处置或有证据支持的期末库存。 |
| reference_flow_link | `completed_tv_repair` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的液晶电视车间电源模块更换服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 场址和报告期, 受保护的电视和维修事件标识, 制造商与型号, 液晶显示及市电供电配置, 客户所有权及同机保管关系, 确认的模块故障, 全新兼容模块标识及来源, 验收程序及实际检查工况与结果, 交还日期及接收方类别, 公用设施用量分配及拆下模块去向 |

原序列号对应关系由维修车间在受控记录中保存，共享数据集使用稳定的受保护标识。参考数量表示已交付的服务。客户电视的接收和交还应记入保管台账。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_release` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 每个符合条件的唯一事件在首次验收并交还同一台电视时计一次。将关联工单和重复检查合并到该事件，清单使用同一交付队列。 |
| `electricity_basis` | workshop_electricity | 能量 `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | 按供应方和计量时段保留实测 kWh。仅在关联数据集的单位需要时，将 kWh 乘以 3.6 换算为 MJ。 |
| `module_and_residual_basis` | replacement_power_module, discarded_power_module, module_carton, discarded_module_carton | 库存和保管记录中的模块以物品数量计，包装和废弃物以质量计 | Item(s), kg | 按件核对领用、装配、消耗、退回及拆下的模块。包装和废弃物使用实测净质量。仅在具备适用的单件净质量证据时才将件数换算为质量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 车间因报告的供电故障接收一台身份明确、由客户所有且使用市电的消费级液晶电视。保留接收证据，在确认内置模块故障后再划定维修路线。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 为一台身份明确的电视更换已故障内置电源模块，使用全新兼容模块，并在验收后交还同一台电视 |
| recursive_input_rule | 同一事件的继续作业计入原事件边界。识别实际分包的组成作业并仅关联一次。整体外包维修、先前已交付的维修服务和临时保管的客户电视分别作为独立事件或记录。 |
| upstream_dataset_requirement | 根据实际供应方及地域，关联全新模块供应、单独建模的包装、可归属的部件物流和电力。废物运输及处理在相连模型中按实际首个接收方和经证实的后续路线关联一次。未知关联应标为缺口。 |
| disclosure | 声明车间边界、维修事件总体、所有权、部件状态和来源、工作台及检查的实测电量、间接负荷分配动因、排除活动、残余物权属及其首个去向。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `intake_to_handback` | `tv_power_repair` | 纳入接收、故障确认、更换、最终验收前的重复试验和返工、检查及交还。计入直接归属的车间运行和首次残余物管理。保留合格人员签署记录、实际验收程序、检查结果和交还记录。 | unsd-cpc3-87155, sony-tv-power, sony-repair-order, eu-display-ecodesign |
| `customer_set` | `tv_power_repair` | 保留接收至交还的同机序列号和所有权关联。保管关系与交换量分别记录。排除电视制造、既往或后续使用和之后报废。客户提供全新模块时，其实际供应仍计入。 | unsd-cpc3-87155, ghg-product-standard |
| `metered_checks` | `workshop_electricity` | 按实际用电记录工作台和检查电量，包括运行模式、时段、测试设备覆盖范围及实际验收工况。使用适用于工单的当地合格人员验收准则。显示器法规的合规工况、开机功率限值、待机功率值及假定寿命均不作为维修清单数量或交付准则。 | eu-display-ecodesign, ghg-product-standard |
| `residual_gate` | `tv_power_repair` | 跟踪拆下模块和相关废弃物的分类、储存和首次有记录的移交。记录实际交还所有者、退回供应商、经核实的材料或旧件回收或废弃物移交。交还客户使用保管记录，有独立证据的非废物回收或各废物流实际接收方使用相应模型关联。保留最终处理未知的不确定性。 | ghg-product-standard |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| tv_power_repair | 液晶电视车间电源模块更换及同机交还 | required | 客户电视符合范围，确认模块故障，装配全新兼容模块，验收并首次授权交还有记录 | foreground_production | 每参考流 |

### 过程：液晶电视车间电源模块更换及同机交还（`tv_power_repair`）

#### 输入

##### 产品流

###### 全新兼容内置电源模块（`replacement_power_module`）

记录符合条件的事件中消耗的各全新兼容模块的型号和修订版，包括关联的交付前返工用量。记录未使用即退回的部件及库存变动。

- 选定流：消费级液晶电视用全新内置电源模块
- 流属性/单位：物品数量 / Item(s)
- 数量规则：依据领用、装配、判退和退回库存记录确定实际净消耗件数。最终装配的模块即使由客户提供，也应核对入账。
- 数值来源模式：使用采集结果计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 采集协议：
- 来源：`eu-display-ecodesign`、`ghg-product-standard`

###### 车间供电（`workshop_electricity`）

计量工作台用电和电视检查用电，包括重复检查。将同一供应方电量合为一个交换量时，保留可独立追溯的分项小计。

- 选定流：车间低压电网电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总直接归属的工作台、检查及其他车间用电，并加上计量余量中按因果动因分配的份额。存在其他供应方时，将其另列为独立交换量。
- 数值来源模式：使用采集结果计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 采集协议：
- 来源：`eu-display-ecodesign`、`ghg-product-standard`

###### 单独计入的替换模块纸箱（`module_carton`）

全新模块所用瓦楞纸箱在独立供应或经核实的部件供应数据集未覆盖时计作此输入。不论供应模型如何处理，均核对实物接收及去向。

- 选定流：瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：按称量或匹配的供应商包装记录，采用符合条件事件对应的实际净质量。关联的上游供应仅计一次。
- 数值来源模式：使用采集结果计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 采集协议：
- 来源：`ghg-product-standard`

#### 输出

##### 产品流

###### 通过验收的车间服务（`completed_tv_repair`）

交付交换量为一次完成且经接受的维修服务。同机交还记录作为保管证据。

- 选定流：已完成的液晶电视车间电源模块更换服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：通用（`generic`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 采集协议：
- 来源：`unsd-cpc3-87155`、`sony-repair-order`

##### 废物流

###### 废弃内置电源模块（`discarded_power_module`）

拆下的内置模块经判定为废物，并已移交或暂存待移交时计入此交换量。返工中废弃的替换模块仅在进入相同实物废物流及接收路线时计入此项。在去向台账中单列退回、经核实的非废物旧件移交及期末库存。

- 选定流：消费级液晶电视废弃内置电源模块
- 流属性/单位：质量 / kg
- 数量规则：实测扣除外包装的净质量，并将事件或批次质量与废物交接和库存记录核对。区分各实际接收路线。
- 数值来源模式：使用采集结果计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 采集协议：
- 来源：`ghg-product-standard`

###### 废弃替换模块纸箱（`discarded_module_carton`）

记录送至实际接收方的替换模块废弃瓦楞包装。纸箱再用、退回及实测废弃均按不同实物去向追踪。

- 选定流：废弃瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：采用称量所得的净废弃质量，与实际对外移交和库存变化核对。质量中应排除其他包装材料。
- 数值来源模式：使用采集结果计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 采集协议：
- 来源：`ghg-product-standard`

其他实际且可归属的投入、回收产品、废弃物或直接排放均按独立交换量记录并提供证据。车间经办的实际物流与后续处理应分别记录。区分零值实测、证实不存在及覆盖缺失。本路线尚无有代表性的数值范围。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `direct_assignment` | `tv_power_repair` | 先拆分捆绑作业，将计量活动、部件及残余物直接归属至维修事件。纳入首次验收交还前的全部关联尝试及返工。单独核对符合路线但未成功的尝试、客户拒修、尚未结案和无关作业，保留其实际负荷及零完成服务量。披露状态和负荷明细。在使用本数据集的更广泛情景中，应按明确的尝试基准将任何单独记录的失败尝试负荷计入一次。 | ghg-product-standard |
| `shared_load` | `workshop_electricity` | 从相应车间总表中先扣除该表覆盖且已单独计量的负荷，再分配余量。每个余量池均应采用有证据支持的因果动因，例如用带电工作台占用时长分配对应的剩余工作台负荷。覆盖余量池的所有使用者，包括未成功和范围外工单，并在可计量时识别空闲及无关负荷。披露动因证据及未解决余量。 | ghg-product-standard |
| `customer_custody_and_disposition` | `tv_power_repair` | 将维修资源归属于服务，交还的电视记录为保管事项。记录拆下模块的所有权、数量、移交和使用状态。旧件有证据表明属于非废物且移交后用于维修或再用时，须另行声明建模方法及分配依据。仅有废物移交或向供应商退回的记录不能产生回收抵扣。 | ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

使用以下独立场址台账确定并审计数量。正式的交换量级协议链接须以核实后的交换量身份为前提。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | tv_power_repair | 事件、验收及保管台账 | 工单 | 事件键、关联工单、受保护序列标识、所有权、型号和整机配置、接收时间、确认故障、实装模块标识、验收程序与检查结果、状态、验收和交还日期及接收方类别 | 核对接收、合格技术人员签署、关联尝试、实际检查和交还证据。保留其他工单状态，并识别重复及重新开启的工单。 | Item(s) | 每个事件、尝试及状态变化 | 声明的交还期及完整事件历史，含适用时段之前的作业 | 确定的车间和授权接收方 | 统计匹配队列中唯一的验收交付事件，并分列其他结果计数 | 故障确认和验收签署记录、同机保管证据链 |
| cp_parts | tv_power_repair | 库存、全新模块及包装台账 | 物料记录 | 事件和库存键、模块件号和修订版、兼容性确认、状态、供应方、领用、装配、消耗或退回数量、包装材料、净质量和上游覆盖范围 | 将供应商数据、库存领退单与车间实际记录核对。称量包装或使用适用的供应商净质量。 | Item(s), kg | 每次部件流转或可追溯包装批次 | 完整匹配事件及关联库存和包装批次 | 车间库存及有证据的供应方或客户自供部件 | 汇总模块净消耗件数，区分实际装配和返工用量，汇总独立包装供应 | 供应商或客户部件记录、兼容性和装配证据、领退单据、校准衡器记录及供应关联文件 |
| cp_energy | tv_power_repair | 工作台、检查及共用电表台账 | 计量记录 | 事件和检查运行键、设备或电表编号、时段和时间戳、运行和测试工况、积分 kWh 或起止读数、覆盖负荷、其他直接负荷、供应方及因果动因观测量 | 记录各工作台和检查时段中的实际电表读数或根据记录的功率积分所得电量，区分重叠范围并与车间记录核对。记录共用池的其他作业。 | kWh、实测动因单位 | 每次工作台运行、检查及相关车间计量时段 | 完整匹配事件历史及纳入事件核算的全部共用电表时段 | 实际车间电表及分供应方的负荷 | 汇总工作台、检查及其他直接用电，再在对应使用者之间对余量分配一次 | 电表校准及分辨率、读数日志、时间及覆盖范围对应表、电费单据和分配工作表 |
| cp_residuals | tv_power_repair | 拆下模块及包装去向台账 | 移交记录 | 事件或有记录的批次、实物标识、件数、净质量和状态、所有者、分类、存储、移交日期、接收方、实际路线和签收单 | 跟踪模块和物料批次从产生到首次有记录的移交或期末库存。将实测结果与接收方记录匹配，并区分处理方式未知的情况。 | Item(s), kg | 每次拆除、存储变动及承运人或接收方交接 | 完整匹配事件历史，跟踪至首次移交或有证据的期末库存 | 适用时覆盖车间、客户、部件供应商和具名接收方 | 按各实际去向和材料分别汇总，并与实物库存及移交记录核对 | 衡器记录、库存盘点、客户或供应商确认凭证、移交单据和接收方证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `cohort_normalization` | 所有清单行 | 统计交还期内首次验收并交付的符合条件的唯一维修事件数 N。各交换量以该批完整事件的归属总量除以正值 N，且仅除一次。其他结果的直接负荷单独保留，成功事件包含关联尝试的完整历史。分子中的服务输出量为 N。 | cp_order, cp_parts, cp_energy, cp_residuals | 每参考流一次验收维修服务及各交换量 | ghg-product-standard, sony-repair-order |
| `electricity_reconciliation` | workshop_electricity | 对每个匹配的供电时段，从覆盖该时段的总表中扣除已核算且互不重叠的各实测负荷。剩余池可按因果动因分配时，乘以队列的实测动因占该池实测动因总量的比例，再与队列的工作台、检查及其他直接 kWh 合计。保留各小计，验证余量池覆盖范围并明确记录无法配对的余量。 | cp_order, cp_energy | 归一化前按供应方归属的 kWh | ghg-product-standard |
| `module_reconciliation` | replacement_power_module, discarded_power_module | 将每件部件的领用量与最终实装、实测返工消耗、未使用退回和已记录库存变动核对。逐件核对拆下模块的客户退回、供应商移交、经核实的回收、废弃及暂存。批次混有多个事件时，在同一物料和路线下使用事件级实测净量或有记录的物理分配基准。按匹配移交量加期末库存减期初库存核对废弃产生量，并单独处理有证据的外部增减量。 | cp_order, cp_parts, cp_residuals | 归一化前匹配的消耗件数及单列的净废弃质量 | ghg-product-standard, eu-display-ecodesign |
| `carton_reconciliation` | module_carton, discarded_module_carton | 核实纸箱实物投入、已纳入的上游包装负荷和实测对外移交去向。废弃产生量按匹配移交量加期末库存减期初库存计算，并按记录调整外部无关增减量。可再用或退回的纸箱单独记入相应库存或保管记录。 | cp_order, cp_parts, cp_residuals | 归一化前单列的建模纸箱投入量与净废弃纸箱质量 | ghg-product-standard |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_acceptance | completed_tv_repair | 要求受保护序列标识相同、故障确认、已核实的全新兼容模块、功能及适用安全检查通过，并已完成验收和交付。核实首次交还凭证。 | cp_order, cp_parts |
| dq_electricity | workshop_electricity | 核实时间戳、电表精度和分辨率及工作台和受测电视的计量覆盖。记录相关运行工况，佐证共用表及动因总量。区分缺失时段、实际观测为零和证实不存在。 | cp_energy 及实际合格人员的检查记录 |
| dq_disposition | replacement_power_module, discarded_power_module, module_carton, discarded_module_carton | 用独立可追溯记录核对件数和质量。记录物料、持有人、状态、接收方、分类和后续路线不确定性。核实包装质量和上游重复覆盖。 | cp_parts, cp_residuals |
| dq_comparability | 所有清单行 | 按存在实质差异的电视配置、车间程序、替换件供应、地域和废物路线分组报告，或提供合并依据。报告不同结果构成、样本覆盖、不确定性和缺口。 | 匹配台账、交付和电表覆盖审查及供应方记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_release` | `completed_tv_repair` | 核实每次计数涉及符合范围的电视、已确认的内置模块故障、全新兼容模块、通过适用检查的记录及同一序列号电视验收后首次交还。确认调换整机、独立失败作业及重复工单的完成产出为零。 | unsd-cpc3-87155, sony-tv-power, sony-repair-order, eu-display-ecodesign |
| `validate_matching` | 所有清单行 | 核实队列 N 为正值，匹配事件具有完整历史和去向记录，计量时段与分配成员一致。核实单列的工作台电量和电视检查电量仅计一次，且保留失败和未结案工单。 | ghg-product-standard |
| `validate_links` | `tv_power_repair` | 将替换模块件数、各废弃净质量、纸箱数量和去向证据与原始台账核对。核实供应方兼容性及独立计量的包装是否已被上游数据覆盖。缺失交换量身份、供应方或路线证据，以及仍未解决的余量，均视为覆盖不完整。保存实际执行的检查、证据、缺口和解释边界。 | ghg-product-standard |
| `validate_claims` | `tv_power_repair` | 仅核查所声明的维修服务交付边界。后续使用、产品合规、寿命延长、避免制造或替代，以及跨边界或范围比较，均须有独立研究证据。 | unsd-cpc3-87155, eu-display-ecodesign, ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | lcd_television_power_module_replacement_service |
| downstream_use | 在已声明的电视维护或生命周期情景中作为一次可匹配的维修服务输入 |
| allowed_use | 配置、部件状态、交付基准、公用设施地域及废物去向匹配，且经接受的同机车间更换服务 |
| excluded_use | 仅诊断、所有消费电子维修、家用电器维修、整机更换、翻新、产品制造、使用电量、法规认证及避免更换声明 |
| required_metadata | 所需限定信息、完整的交付与结果核算、实测检查工况、分配动因、关联模块和电力供应方、残余物去向及经审计的覆盖范围 |
| required_quality_disclosure | 场址及日期覆盖、保留的排除项和失败工单结果、数据缺口和去向不确定性、实测和分配的电力份额、已确认或待核实交换量身份，以及无代表性数值范围的情况 |
| update_trigger | 电视配置、故障或模块状态、替换件供应、验收程序、计量范围、分配动因或处置路线发生重大变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87155 | official_guidance | 联合国统计司《CPC 3.0 版解释性说明》，2025 年 6 月 30 日，PDF 第 468 至 469 页，子类 87151 和 87155。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=469 | 消费级电视维修的明确范围及其与家用电器维修的区分 |
| sony-tv-power | handbook | 索尼支持，电视无法打开或无法通电。https://www.sony.com/electronics/support/televisions-projectors-lcd-tvs-android-/xbr-65x900e/articles/00023331 | 区分报告的无法供电症状与确有专业维修需要的情形 |
| sony-repair-order | handbook | 索尼支持，跟踪产品维修进度。https://www.sony.com/electronics/support/articles/00028053 | 专业产品维修的工单跟踪证据 |
| eu-display-ecodesign | official_guidance | 欧盟委员会法规 (EU) 2019/2021，2021 年 5 月 1 日合并文本，附件 II D.5 和附件 III。https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A02019R2021-20210501 | 内置电源作为专业维修备件的适用背景及显示器不同功率测量工况的区分 |
| ghg-product-standard | standard | 世界资源研究所和世界可持续发展工商理事会《产品生命周期核算与报告标准》，第 8 至 9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 活动数据质量、细分、具有物理因果依据的分配及回收边界的明确处理 |
