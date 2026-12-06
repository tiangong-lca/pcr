---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.tyre-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客户自有商用道路轮胎冷翻新服务

## 1. 范围与适用性

本规则适用于车间有偿冷翻新服务，每个数据集限定一种已声明的商用卡车或客车道路用充气轮胎。客户提供可识别的旧胎体，并始终保有胎体及成品轮胎的所有权。车间凭记录接管未装轮辋的胎体，筛查后用未硫化黏合层贴合预硫化胎面。同一胎体制成翻新胎，首次通过约定的验收检查并在约定的车间交接点交还给所有人或其授权代表时，服务完成。纳入该交接点之前发生的尝试、返工、拒收及可归属的搬运。本服务属于对他方所有投入开展的轮胎制造服务中的一个子集。见 unsd-cpc-2025 和 unsd-isic4-2211。

排除新胎制造、热模翻新、单独出售的轮胎修理或刻沟、车轮装配和轮辋服务、胎体买卖或置换、成品翻新胎采购、乘用车轮胎、航空轮胎和非公路轮胎、厂外提送、车辆使用和返还轮胎最终报废。纳入合格翻新订单中作为准备环节的必要补修。依据实际活动记录拆分捆绑的运输、车轮作业，以及另售的修理或处置服务。捆绑活动无法拆分，或首次合同验收须在厂外运输或车辆作业后才能完成时，需复核适用性。

迈阿密-戴德县授标表区别了县方与供应商自有胎体的预硫化胎面翻新。华盛顿州与米其林的框架合同明确购方保有胎体所有权，并要求返还经无损检测拒收的胎体，其合同范围还包括其他作业。韦克县招标文件要求采用预硫化胎面，并以唯一编码追踪原胎体返还，同时另列其他作业及替代条款。以上文件支持本规则的服务范围。数据集应以实际场址的权属、费用、保管交接、路线与验收记录证明适用性。招标估计、质保条款与投标性能陈述不能充当实际车间清单或寿命等效数据。见 miami-dade-retread-2014、washington-michelin-2021 和 wake-county-retread-2026。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.tyre-manufacturing-services |
| classification_refs | 具体窄范围服务见清单和正式分类映射。 |
| covered_products | 以客户自有旧胎体为投入，对一种已声明的商用卡车或客车道路用充气轮胎提供的有偿预硫化胎面冷翻新。 |
| excluded_products | 新胎、热模翻新、供应商胎体或置换胎体、成品轮胎销售、单独修理或刻沟、车轮作业、厂外运输及车辆使用。 |
| representative_product | 使用同一客户自有胎体、完成车间验收交还的一次翻新服务。 |
| production_route | 接收保管并筛查 → 打磨和检查 → 按需进行允许的配套补修 → 以未硫化缓冲胶贴合预硫化胎面 → 套包封套加压硫化 → 修整、检验并交还。 |
| market_state | 未装轮辋的成品翻新胎，按翻新订单在车间交接点完成验收交还。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成有偿预硫化胎面冷翻新，将同一客户自有胎体作为验收合格的商用道路用充气轮胎交还。 |
| How much | 为已声明轮胎类型的一条胎体完成一次服务。 |
| How well | 具有唯一标识的翻新胎依据适用验收规范，通过该订单规定的状态、配置和成品检查。 |
| How long or cycle | 每条合格胎体完成一次符合范围的订单作业及首次车间验收交还。 |
| reference_flow_link | retread_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 客户自有商用道路轮胎冷翻新服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 车间及报告时段, 工单和计费范围, 投入和产出所有权及胎体标识, 车辆用途, 轮胎规格, 结构, 装配规格, 负荷指数, 速度符号及规定胎面, 接收状态与已知胎体历史, 实际预硫化胎面工艺, 检验与硫化及交还证据, 接收与拒收胎体去向, 期初期末结转, 负荷归属与覆盖缺口 |

使用物品数量流属性和数量单位组表达计数基准。建立原生交换流之前，核实独立服务流及其与该基准的兼容性。在数据集或关联证据中保存必需限定信息。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_service | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每组不同的胎体及合格订单在首次完成车间验收交还时计一次。重复签认、拒收、替代胎、未领回工件与仅有发票的条目均不构成服务计数。 |
| measure_rubber | 胎体及材料平衡 | 质量 | kg | 分别保存数量与质量。按同一未装轮辋口径称量胎体和交还成品，扣除轮辋、包封套与皮重。称量匹配订单实际添加和移除的材料。质量用于实物平衡。 |
| convert_electricity | 可归属电量 | 能量 `f6811440-ee37-11de-8a39-0800200c9a66` | MJ | 保存原始 kWh、供电来源、电表及区间。按 1 kWh = 3.6 MJ 换算经核对可归属的电量。分列不同能源供给。在将 `route_electricity` 绑定至原生交换前，核实所选流声明的属性槽位，并记录其数量基准和单位如何保留可归属的实测电能。保留原生属性标识，待兼容性核实后再建立绑定。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在合格订单下，车间凭记录接管所有人交来待筛查的可识别、未装轮辋且不具废物属性的旧胎体，记录其进场状态及处置。 |
| starting_condition_role | 客户物料进入临时保管，记录实物数量、状态与权属。按关联所有人系统声明的方法归属胎体既有负荷。 |
| product_classification_scope | 对一种已声明的商用道路胎提供有偿预硫化胎面冷翻新并在车间首次验收交还。 |
| recursive_input_rule | 按原胎体与订单追踪内部移动、失败尝试和返工。若订单包含外购加工，须确认保管连续、实际接收状态及无重叠的上游环节。外购成品翻新胎或置换胎体另选方法。 |
| upstream_dataset_requirement | 将加工方实际投入、能源和处理路径关联到匹配数据集。说明所有人侧在哪里建模胎体原生产与先前使用，耦合模型只计一次继承负荷。 |
| disclosure | 声明交接点、适用类型、权属、计费范围、实际材料及能源、匹配批组和结转、分配、拒收和残余物去向、接收方与数据缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_title | 胎体及费用 | 核实客户在接收、加工和交还各阶段均保有所有权。将服务费用与合格作业对应，拆分捆绑服务。将交还的实物轮胎识别为保管交接。若交换流导致既有负荷重复计入，在关联保管台账保留计数和质量，并在所有人模型计一次胎体既有负荷。 | unsd-cpc-2025, miami-dade-retread-2014, washington-michelin-2021, wake-county-retread-2026 |
| boundary_gate | 车间作业 | 纳入接收筛查、暂存搬运、胎体准备和合格订单的配套补修、贴合、包封硫化、修整、检查、返工、交还及对应的控制和分流，关联由这些作业引起的处理一次。车间放行后待交还的工件仍在保管账内，相关负荷结转至交还。 | bandag-process, washington-michelin-2021, wake-county-retread-2026 |
| boundary_streams | 实物流及去向 | 分别记录实际采购材料和能源、非废物返还、获授权废弃胎体、捕集固体残余和各排放物质。注明每次交接的状态和去向。只有证实实际缺席方可记零。 | bandag-process, washington-michelin-2021 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| cold_retread | 车间冷翻新及交还 | required | 合格有偿订单、单一声明类型、胎体标识与客户所有权连续。 | 合并车间清单，关联按环节编制的活动、保管、材料、能源及拒收台账。 | 每 1 item 参考流 |

### 过程：车间冷翻新及交还（`cold_retread`）

工单与批次分段记录接收筛查、打磨检查、必要的配套补修、贴合、包封硫化、修整检查、暂存交还和残余物处理。对每项额外的实际材料、包装组件、能源、水、废物及排放物种分别列流。将已捕集的固体残余与直接向大气释放的物质区分。

#### 输入

##### 产品流

###### 客户自有旧充气轮胎胎体（`casing_in`）

按合格订单对带唯一标识的接收胎体逐条计数，含筛查未通过的胎体。核实所有人、进场状态和使用历史。

- 选定流：客户自有旧充气轮胎胎体
- 流属性/单位：物品数量 / item
- 数量规则：批组归属的不同进场胎体数，单位 item
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：washington-michelin-2021, wake-county-retread-2026

###### 预硫化橡胶胎面条（`precured_tread`）

记录胎面实际牌号和供应批次，称量净领用量，计入可归属的裁边料和失败贴合消耗。

- 选定流：预硫化橡胶胎面条
- 流属性/单位：质量 / kg
- 数量规则：核实的胎面净用量，单位 kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：bandag-process

###### 翻新用未硫化缓冲胶（`cushion_gum`）

按配方记录领用，称量用于黏合以及实际以同种材料进行填补的净用量，计入可归属损失。

- 选定流：翻新用未硫化缓冲胶
- 流属性/单位：质量 / kg
- 数量规则：核实的缓冲胶净用量，单位 kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：bandag-process

###### 轮胎胎体加强补片（`repair_patch`）

仅在翻新必需的配套补修实际使用该补片时记录。核实补片类型和实耗质量，排除另售的修理。

- 选定流：轮胎胎体加强补片
- 流属性/单位：质量 / kg
- 数量规则：实际使用时记录核实的补片净用量，单位 kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：unece-r109-2026

###### 配方型翻新用橡胶胶浆（`rubber_cement`）

仅在实际涂用该种胶浆时记录。追溯产品配方与库存调整后的质量，另列有证据的各组分释放。

- 选定流：配方型翻新用橡胶胶浆
- 流属性/单位：质量 / kg
- 数量规则：实际使用时记录核实的胶浆净用量，单位 kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：michelin-retread-process, unece-r109-2026

###### 可重复使用的橡胶硫化包封套（`curing_envelope`）

若使用包封套，按批次、使用循环和退役记录追踪购入的包封套，按实证使用寿命归属供应负荷。循环之间的移动和清洁不增加包封套消耗量。

- 选定流：可重复使用的橡胶硫化包封套
- 流属性/单位：物品数量 / item
- 数量规则：按实际使用和结转分摊的包封套量，单位 item
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：bandag-process, ec-pef-2021

###### 电网电力（`route_electricity`）

记录实际由电网供电的打磨、贴合、真空与压缩空气、硫化、检验、抽排及搬运负荷。计入归属的待机及失败循环，核对共享馈线，其他电源另列。

- 选定流：电网电力
- 流属性/单位：能量 / MJ
- 数量规则：可归属的实测电量，单位 MJ
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：bandag-process, ec-pef-2021

###### 天然气（`natural_gas`）

将实测燃气关联至符合条件的硫化设备在边界内实际燃烧的时段。保留实测或供气参比条件及供应商热值基准。单独核对其他表计负荷和未燃用量。电力或外购热量不产生本场址的天然气燃烧交换。采用 calc_cure_flue_air 中的燃料和燃烧覆盖规则。

- 选定流：天然气
- 流属性/单位：能量 / MJ
- 数量规则：实际使用时记录可归属天然气量，单位 MJ
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：ec-pef-2021

#### 输出

##### 产品流

###### 客户自有商用道路轮胎冷翻新服务（`retread_service`）

原胎体制成的翻新胎首次通过验收并在车间交接点交还时记录一项合格服务，两次事件须关联同一胎体标识和工单。

- 选定流：客户自有商用道路轮胎冷翻新服务
- 流属性/单位：物品数量 / item
- 数量规则：1 item
- 数值来源模式：`fixed_value`
- 适用范围：`generic`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：miami-dade-retread-2014, washington-michelin-2021, wake-county-retread-2026

###### 返还客户的成品翻新充气轮胎（`retread_casing_return`）

未装轮辋的同一胎体在保管台账中计一次实物返还，同时记录净质量。若实物流通过关联保管账表达以避免重复计入负荷，仍须保存交接证据。

- 选定流：返还客户的成品翻新充气轮胎
- 流属性/单位：物品数量 / item
- 数量规则：验收后实物返还数量，单位 item
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：washington-michelin-2021, wake-county-retread-2026

###### 退还所有人的拒收旧充气轮胎胎体（`rejected_casing_return`）

用于不经废物交接、直接实物返还的拒收胎体。记录拒收环节、原因及签收，所有人后续处置另行追踪。

- 选定流：退还所有人的拒收旧充气轮胎胎体
- 流属性/单位：物品数量 / item
- 数量规则：拒收后实物返还的不同胎体数，单位 item
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：washington-michelin-2021, wake-county-retread-2026

##### 废物流

###### 获授权弃置的拒收充气轮胎胎体（`authorized_casing_discard`）

仅在服务订单下实际完成获授权的废物交接后记录。记录胎体唯一标识和去皮净质量，并核实处理去向，与非废物返还分列。

- 选定流：获授权弃置的拒收充气轮胎胎体
- 流属性/单位：质量 / kg
- 数量规则：实际弃置时记录经称重的弃置胎体质量，单位 kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：wake-county-retread-2026

###### 捕集的废旧胎打磨胶屑（`captured_buffings`）

对分流的旧胎面打磨料和关联收集固体作扣皮称量。识别各捕集物流并记录其实际废弃或已核实的产品去向。料箱及抽排设施捕集物不计入实测对空可过滤颗粒物。物料经核实为单独销售产品时，采用实际产品身份及余料分配规则。

- 选定流：捕集的废旧胎打磨胶屑
- 流属性/单位：质量 / kg
- 数量规则：称重的废打磨胶屑质量，单位 kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：bandag-process, ec-pef-2021

###### 预硫化胎面胶边角废料（`precured_tread_offcuts`）

新预硫化胎面的裁边废料与旧胎面打磨物分列，也与经验证可回库再用的胎面余料分列。在分流时称量废料。

- 选定流：预硫化胎面胶边角废料
- 流属性/单位：质量 / kg
- 数量规则：实际发生时记录称重的胎面边角废料质量，单位 kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：bandag-process

###### 退役橡胶硫化包封套废物（`retired_curing_envelope_waste`）

适用于经识别、实际退役并作为管理废物移交的橡胶包封套。追踪包封套编号、使用历史、实际退役、废弃净质量及首个接收方。可维修包封套、可用备件和待处置物料留在各自实际库存或保管记录中。包封套服务多个匹配批组时，仅归集实测退役废物中与本批组使用相关的份额。

- 选定流：退役橡胶硫化包封套废物
- 流属性/单位：质量 / kg
- 数量规则：每 1 item 参考流的可归属记录质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_retired_envelope`
- 来源：bandag-process, ec-pef-2021

##### 基本流

###### 排入空气的化石二氧化碳（`direct_fossil_co2`）

仅用于车间设备为匹配硫化作业实际燃烧的可归属燃料中的化石部分。核实燃料身份和碳源，按 cp_cure_flue_air 定量化石排放。若确认有生物源碳，对有证据支持的释放按实际碳源单列记录。上游燃料供应采用供应数据集，已涵盖的燃烧排放只核算一次。

- 选定流：排入空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：实际发生时记录实测或有依据的化石二氧化碳直接排放质量，单位 kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_cure_flue_air`
- 来源：us-epa-ap42-1-4-gas, ec-pef-2021

###### 排入空气的化石甲烷（`direct_fossil_ch4`）

核实并记录实际归属本车间燃烧的化石天然气，包括方法涵盖的有据启停。供气泄漏和工艺化学品是独立来源。

- 选定流：排入空气的化石甲烷
- 流属性/单位：质量 / kg
- 数量规则：每 1 item 参考流的可归属记录质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_cure_flue_air`
- 来源：us-epa-ap42-1-4-gas, ec-pef-2021

###### 排入空气的一氧化二氮（`direct_n2o`）

核实并记录实际范围内燃气燃烧设备及工况的实测或有据估算 N2O 排放。

- 选定流：排入空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：每 1 item 参考流的可归属记录质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_cure_flue_air`
- 来源：us-epa-ap42-1-4-gas, ec-pef-2021

###### 排入空气的氮氧化物，以 NO2 计（`direct_nox`）

核实并记录适用的实测或因子支持的 NOx，以明确的 NO2 质量基准表示。按此基准报告的汇总量仅作为一个交换。

- 选定流：排入空气的氮氧化物，以 NO2 计
- 流属性/单位：质量 / kg
- 数量规则：每 1 item 参考流的可归属记录质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_cure_flue_air`
- 来源：us-epa-ap42-1-4-gas, ec-pef-2021

###### 排入空气的一氧化碳（`direct_co`）

核实并记录实际范围内燃烧产生的一氧化碳，按实测或匹配的设备及工况确定。

- 选定流：排入空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：每 1 item 参考流的可归属记录质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_cure_flue_air`
- 来源：us-epa-ap42-1-4-gas, ec-pef-2021

###### 排入空气的二氧化硫（`direct_so2`）

核实并记录适用且已核实的燃烧 SO2，采用场址实测或基于实际燃料硫含量与排放源条件的有据方法。明确处理硫含量或排放覆盖的未知部分。

- 选定流：排入空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：每 1 item 参考流的可归属记录质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_cure_flue_air`
- 来源：us-epa-ap42-1-4-gas, ec-pef-2021

###### 翻新打磨排入空气的可过滤颗粒物（`released_buffing_filterable_pm`）

适用于在装有治理设施时经其治理后，实际由实测打磨作业排入外部空气的可过滤颗粒物。保留管道排放及独立定量无组织排放的可追溯性，并分别记录。料箱中的打磨料和设施收集物按各自实物去向记录。只有测得相符粒径分级时才按该粒径分级登记。

- 选定流：翻新打磨排入空气的可过滤颗粒物
- 流属性/单位：质量 / kg
- 数量规则：每 1 item 参考流的可归属记录质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 item 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_buffing_pm`
- 来源：us-epa-retread-buffing, us-epa-method-5

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_direct | 订单活动和共用负荷 | 优先按工单直接归属计量到的投入和负荷。对共用能源先细分计量边界，再采用实证物理驱动量。经验证装载和耗能响应后，可按同批可比硫化负荷使用的工位数与占用时间，或按实测设备功率和运行时长归属。启动、待机、压缩空气和抽排负荷归于成因工单或有依据的共用池，核对分配总量并披露重要共享负荷的敏感性。 | ec-pef-2021 |
| allocate_failure | 拒收、待处置及返工 | 保留可归属的筛查、准备、材料损失、硫化、重复加工和失败尝试。有因果证据时，将不可避免的共同损失分摊至同质完成批组。待处置订单及其可归属数量一并结转。零合格服务时保留独立活动台账并暂停归一化。 | washington-michelin-2021, wake-county-retread-2026, ec-pef-2021 |
| allocate_fates | 保管交接和残余物 | 客户自有胎体实物返还不增加服务计数，也不作为共产品分配。将残余物处理和获授权弃置归于产生该流的活动。橡胶回收物另行销售时，应记录权属、状态、接收方及价值。先尝试细分，仍有多功能性时采用有依据的物理关系或论证其他分配方式。研究既定回收核算只应用一次，避免赋予默认替代收益。 | unsd-cpc-2025, washington-michelin-2021, ec-pef-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | cold_retread | 订单范围、接收和结案 | custody_and_order_ledger | 场址、工单、计费范围、权属条款、胎体标识、类型和状态、所有人、流转状态、时间戳、在制结转 | 扫描或抄录唯一胎体标识，将订单和权属与接收及每笔终结交接对应，保存暂存及拒收记录。 | item | 每次接收及流转，并在报告期末汇总 | 期初保管至交还或其他结案，包括带入带出 | 接收、暂存、在制及交还点 | 按相互排斥的去向统计不同胎体和工单组合，保留事件顺序。 | 工单、费用、权属证明、标识、签认的交接及期初期末台账 |
| cp_acceptance | cold_retread | 首次验收服务与对应实物返还 | inspection_and_handback_record | 工单、胎体标识、规定规范、筛查、补修、硫化循环与批次、检验方式及结果、最终放行、验收和交还时间、签认人、拒收原因 | 将筛查、硫化、检查及首次验收与签认的同胎体车间交还匹配，核对后续撤销记录后再确认资格。 | item | 每次检查及首次合格交还或拒收 | 同一订单各次尝试至首个合格交还或结案 | 检验点、硫化工位及约定的车间交接点 | 仅统计不同的合格交还；保留失败、取消及暂存作业记录。 | 适用规范、签认的验收和交接、试验与修正记录 |
| cp_material | cold_retread | 胎体及新增材料净质量 | weigh_and_stock_record | 胎体标识、进场及成品净质量、供应商、批次、配方、领用、余料返库、库存变动、秤、皮重、时间 | 用经校准设备称量未装轮辋的胎体及成品，以批次的领用、回库与残余称量核实实际净用量。 | kg | 每次胎体移动、每批发料及期末盘点 | 已匹配订单，含材料及在制结转 | 接收、料库、贴合作业点及交还 | 按材料及胎体结清库存、增加和移除数量后归一化。 | 校准和皮重、库存、供方与批次、关联保管与去向记录 |
| cp_utility | cold_retread | 电力、工艺热及共享用能活动 | meter_and_cycle_record | 供给、表计关系、读数时间区间、设备功率、启动待机、硫化负荷、工位及占用时间、胎体标识、工单 | 分时段读取表计，将分表与场址总表核对，并将硫化与辅助负荷关联到生产日志。各燃料分别计量并保存换算基准。 | kWh、MJ、适用时 m3、h | 各表计区间和硫化循环，并与报告期总量核对 | 可归属工序及控制活动至交还，含结转 | 翻新线及共用压缩空气、抽排和供热系统 | 区分直接用量与有依据的共用分摊，检查失败循环及未分配负荷。 | 校准、表计记录、发票、批次和运行记录、验证过的物理驱动量 |
| cp_envelope | cold_retread | 可重复使用硫化包封套的使用 | equipment_custody_record | 包封套标识及批次、采购量、投用和退役日期、实际载荷和循环、再使用、弃置和去向 | 按包封套追踪实际循环并关联工单和批次。尚在使用的包封套可参考同型同条件的已验证完整使用记录；随记录完备更新估计。 | item、循环次数 | 每次使用、盘点及退役时 | 包含期初期末包封套库存的可归属使用 | 硫化及包封套存放、清洁区 | 按归属使用循环占有依据的使用总循环数的份额计入包封套供应，核对剩余使用次数，另记实际报废处理。 | 采购及设备台账、匹配的硫化记录、退役及接收凭证 |
| cp_cure_flue_air | cold_retread | 可归属的实际燃烧燃料及排放 | 燃烧及表计台账、供气规格、排放检测或因子记录 | 设备和表计编号、燃料和碳源、体积参比条件或热值基准、实际燃烧时段、失败作业及待机、排放源和治理状态、实测物种或适用因子、单位及背景数据覆盖 | 将实际燃烧和燃料匹配到同一硫化批组。取得可归属的排口实测质量，或按匹配燃料基准计算。核实背景数据覆盖，保持燃料供应、燃烧烟气及单独外购热量的各自边界。 | kg、MJ 或实测燃气体积 | 按设备和工况获取各燃烧及测试时段 | 匹配车间作业及批组截点 | 燃料供应表计、燃烧设备和实际排放点 | 每 1 item 参考流 | 表计及燃料凭证、运行及治理记录、排放源测量或因子适用性及覆盖记录 |
| cp_buffing_pm | cold_retread | 打磨排入外部空气的可过滤颗粒物 | 作业、抽排、捕集及排口检测记录 | 打磨作业、胎体或时间段标识、治理和旁路状态、管道标识、匹配的浓度和气量基准、粒径或实测分级、不确定性和检出限、有据的无组织源及单独捕集质量 | 在适用治理后实际对外排口进行适用的场址检测。将同一条件下的浓度与实测气量匹配。以适用方法独立量化适用无组织排放，并在库存及去向记录中保留收集固体。 | kg、mg/m3、m3/h、h | 每处适用源、代表性工况及匹配时段 | 同一打磨与抽排时段及核实的胎体批组 | 打磨工位、实际对外排口及另有依据的无组织源 | 每 1 item 参考流 | 匹配的排口检测、覆盖度及检出限、设备及治理记录、捕集固体称量 |
| cp_retired_envelope | cold_retread | 实际退役的可重复使用硫化包封套废物 | 带编号设备历史、称量及首个处置接收凭证 | 编号、类型、批次、启用及退役、全使用次数和可归属工单使用次数、期初期末状态、废弃净重、日期及接收方 | 将退役包封套质量和接收方关联至其编号及真实使用记录。移交前继续计入库存，区分维修、再发放和实际废弃。 | kg、循环次数 | 每次实际退役及有据移交 | 匹配使用历史及实际处置 | 包封套台账、车间库存及首个接收方 | 每 1 item 参考流 | 编号、核实的使用次数、秤及皮重、去向及接收凭证 |
| cp_fate | cold_retread | 拒收、残余物和释放去向 | segregation_and_fate_record | 材料或物种、胎体标识或批次、质量或数量、原因、授权、状态、捕集、交接单号、接收方、释放估算或测量方法与介质 | 统计拒收胎体的标识，扣除容器皮重称量分开的打磨物和边角料。以获授权交接记录和接收方验证弃置。按物种记录实测排放或有依据的估计，并与捕集物区分。 | 胎体用 item，材料与释放用 kg | 每次拒收、流转、测量及外部交接 | 匹配订单及可追溯的处理 | 车间与首个经核实的外部目的地 | 各实物去向及控制路径仅结算一次，另列不确定性及未闭合量。 | 拒收及签认返还记录、称重、接收及处理记录、排放与捕集证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| close_casing | 保管和服务分母 | 期初保管数量加不同新增接收胎体，应等于首次验收交还的同一胎体、拒收返还、获授权弃置或另有记录的结案及期末保管数量之和。各去向互斥。N 为已声明类型在约定交接点首次验收交还原胎体的合格次数。处置重复、取消、替换及尚未完成的记录，不增加 N。 | cp_custody, cp_acceptance, cp_fate | 平衡后的胎体台账及完成数 N | washington-michelin-2021, wake-county-retread-2026 |
| normalize_inventory | 所有非参考交换 | 每种交换独立计算，将匹配批组的实测或归属新增量与期初带入活动相加，计入合格订单的失败尝试，扣留期末结转并剔除其他作业量。抵消内部流转，仅以正数 N 对该批组用量除一次。N 为零或重要闭合及归属未解决时暂停归一化。 | cp_custody, cp_acceptance, cp_material, cp_utility, cp_envelope, cp_fate | 每 1 item 参考流的交换量 | ec-pef-2021 |
| share_supply | 电力及工艺热 | 对每个不重叠区间与能源，从总表计量池扣除已直接归属的用量。按各活动经证明的物理驱动量占全部因果活动驱动量的比例分摊余量，纳入其他工单。对照分摊值及未归属量，明确待机和失败循环归属。归属完成后换算电量。 | cp_utility, cp_acceptance, cp_custody | 各区间的可归属能源用量 | ec-pef-2021 |
| calc_cure_flue_air | 场内化石 CO2 及适用的天然气燃烧物种 | 使用场址实测排放量，或将匹配时段实际燃烧的燃料用量乘以适用于实际设备、燃料、治理和工况的有据因子。统一因子与燃料单位，包括热值或标准体积基准，在同一表计下核对长明火、失败作业及共用燃烧量。有分表时拆分实际场址来源。采用仅上游供气与独立燃烧清单，或采用已核实的燃气使用背景数据覆盖相同物种。同一覆盖不得叠加。按正数 N 归一化，并披露无据的排放源、工况或物种覆盖。 | cp_cure_flue_air, cp_utility, cp_acceptance | 各有据燃烧物种的 kg 每参考流 | us-epa-ap42-1-4-gas, ec-pef-2021 |
| calc_buffing_pm | released_buffing_filterable_pm | 采用实测排放质量，或将同一参比条件下以 mg/m3 表示的匹配实测浓度乘以以 m3 表示的实际排气体积，求和后乘 10^-6 得 kg。适用时加入独立量化且不重叠的无组织释放质量，再除以正数 N。治理后测量不再次扣减捕集或治理效率。收集的打磨料不计入空气排放质量。 | cp_buffing_pm, cp_fate, cp_acceptance | 排入空气的可过滤颗粒物，kg 每参考流 | us-epa-retread-buffing, us-epa-method-5 |
| calc_retired_envelope_mass | retired_curing_envelope_waste | 对实际退役且废物移交已核实的每个包封套，将其实测废物净质量乘以本批组归属使用次数除以退役前经核实的实际总使用次数。使用寿命或处置不明则保留为未结项。各有关批组分配的废物合计应与实际实测退役量相符，并仅核算一次。将可归属废物质量除以正数 N。 | cp_retired_envelope, cp_envelope, cp_acceptance | 退役包封套废物，kg 每参考流 | bandag-process, ec-pef-2021 |
| assign_envelope | 可复用包封套供应 | 逐类以可归属的使用循环数除以该型每件包封套经核实的实际或有依据的使用总循环数。汇总分摊的包封套量，将批组合计量交给 normalize_inventory 归一化。记录预计剩余使用次数并核对提前失效。 | cp_envelope, cp_acceptance | 归一化之前归属于批组的包封套量 | bandag-process, ec-pef-2021 |
| reconcile_material | 胎体、材料及分流 | 核对期初库存、在制品加新入料与期末库存、在制品、未用返库量、进入成品量及有证据的残余和释放。核对进入的胎体质量和净施加材料与交还或拒收胎体质量、移除物和已证实释放。统一净质量基准，按计量不确定性确定合理容差，将未解释差额记为缺口。 | cp_material, cp_custody, cp_acceptance, cp_fate | 带不确定性的库存、胎体及残余物流平衡 | bandag-process, ec-pef-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_identity | 权属、交接点及首次验收 | 关联工单、所有人、胎体标识、进场状态、硫化循环、检查、首次验收及同胎体交还签认。声明实际订单适用规范，分别记录保有所有权和服务费用的依据。 | 权属条款、工单、费用记录、保管台账、硫化历史、签认的质检、交还或拒收凭据 |
| quality_inventory | 材料、能源及残余证据 | 声明测量覆盖、时间、实际场址和供应、秤的限制、皮重、表计层级、不确定性、残余物流向及截点、共享负荷敏感性。区分缺口与有依据的零值。 | 校准、发票及原始测量、批次记录、供方数据、平衡表及接收证据 |
| quality_native | 交换身份和背景适配性 | 核实各原生产品流、废物流、排放流及所需属性，核实服务的计数兼容性，并核实背景关联的地域、技术及供方，报告尚未解决项影响的范围。 | 原生直读记录、供应商证据和背景数据来源 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | 权属、收费及工艺 | 确认胎体和返回轮胎权属、加工费用、单一商用道路轮胎类型上的预硫化胎面及未硫化黏合层、车间交接点，以及有依据的捆绑活动拆分。标记供应商替换胎体、权属不明确及必须在厂外运输后才能验收的情形。 | unsd-cpc-2025, unsd-isic4-2211, miami-dade-retread-2014, washington-michelin-2021, wake-county-retread-2026 |
| validate_count | 参考流与处置结果 | 将唯一 1 item 服务流与 retread_service 对应。从首次验收交还原胎体的记录复算正数 N。以期初台账核对接收、各相斥返还或弃置去向及期末状态。重复签认、暂存及替换均不增加合格次数。 | washington-michelin-2021, wake-county-retread-2026 |
| validate_amounts | 前景清单 | 将实物量追溯至证据，核对工段、表计与材料台账，检查批组和分母一致。纳入可归属的损失、失败和重复循环、暂存及残余物处理。捕集流、排放及继承负荷各计一次。报告差异及影响范围。 | bandag-process, ec-pef-2021 |
| validate_firing_buffing_and_envelope | 实际燃烧、打磨排放及退役 | 确认实际燃烧设备及燃料、覆盖时段和互不重叠的背景覆盖。核实各燃烧物种、实测打磨分级及治理后边界。通过独立记录核对捕集废物、排放量、留存包封套以及实际退役和接收方。适用但未测的排放及未结清的退役作为证据缺口保留。 | us-epa-ap42-1-4-gas, us-epa-retread-buffing, bandag-process |
| validate_claims | 数据集资格与再使用 | 报告已做与跳过的检查、完整性、局限和未证实的关联。重要身份、权属、分母、归属或处理去向未解决时不得声明清单完整。验收记录用于确认服务事件。监管认可、轮胎安全比较、里程、寿命及替代效益均需另行提供证据。 | wake-county-retread-2026, unece-r109-2026 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 用于具有匹配范围的所有人车队或轮胎产品模型中的车间预硫化胎面冷翻新服务清单。 |
| allowed_use | 有规定类型、权属保留以及匹配的验收与车间交还条件的一次合格翻新服务，含可归属的车间作业残余处理。按需关联客户胎体模型。 |
| excluded_use | 独立成品轮胎供应、胎体买卖或置换、热模翻新、装胎、运输、滚动阻力、里程、寿命及避免更换新胎的主张。 |
| required_metadata | 场址、时期、单一轮胎类型、费用范围与权属证据、胎体及工单准入条件、工艺及验收规范、匹配的接收拒收交还量、在制截点、实际能源、保管交接与废物交接的状态和去向。 |
| required_quality_disclosure | 数据覆盖和缺口、代表性、保管与继承负荷归属、测量和平衡不确定性、分配及敏感性、能源及处理证据。 |
| update_trigger | 权属、类型、验收点或规范、投入、能源、设备、分配、处理路径、截点或覆盖变化时复核。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-2025 | official_guidance | 联合国统计司《产品总分类》第 3.0 版解释性说明，第 473、479 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 子类及第 88 部门关于委托制造、投入和产出权属及服务收费的界定。 |
| unsd-isic4-2211 | official_guidance | 联合国统计司《所有经济活动的国际标准产业分类》第 4 次修订版，第 2211 类。https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2211 | 将轮胎再制造和翻新归为制造业，并区分轮胎修理、安装和更换。 |
| miami-dade-retread-2014 | official_guidance | 迈阿密-戴德县 8889-1/24 授标表，第 7 节第 2 组 A 和 C 项，第 4 页。https://www.miamidade.gov/apps/isd/StratProc/ProcurementNAS/pdf_files/8889124/8889124_14.pdf | 区分县方与供应商胎体的预硫化胎面翻新，并单列修理。 |
| washington-michelin-2021 | official_guidance | 华盛顿州企业服务部及米其林 04020 框架合同，第 5.3 节和附件 A，第 16 页。https://apps.des.wa.gov/contracting/04020c.Michelin.pdf | 购方保有胎体所有权并收到有记录的拒收返还，宽范围的合同还将验收与付款区分。 |
| wake-county-retread-2026 | official_guidance | 韦克县公立学校 251-26-270 招标文件，第 7–9 页，北卡罗来纳州电子采购平台正式文件。https://evp.nc.gov/_entity/annotation/68eb25e3-6307-f111-8407-001dd80bcb64/863ea987-6d3e-ed11-9daf-001dd805ec0b?t=1772236800254 | 规定预硫化胎面工艺与原标识跟踪返还，并说明拒收、单独计费及合同专有的替换规定。 |
| bandag-process | handbook | Bandag《Bandag 轮胎翻新工艺》，第 1–7 步。https://www.bandag.eu/en/why-retread/the-bandag-retreading-process | 筛查、打磨、补修、预硫化胎面、未硫化黏合层、包封硫化及检验的制造方技术资料。 |
| michelin-retread-process | handbook | 米其林澳大利亚商用轮胎《轮胎翻新技术》，第 3–9 步。https://business.michelin.com.au/tyres/retreading-service/what-is-retread | 另一制造方关于适用时的胶浆、预制胎面、包封硫化及终检的技术证据，不采用其性能或节约陈述。 |
| unece-r109-2026 | standard | 联合国第 109 号法规《商用车辆翻新充气轮胎》，欧盟公布文本 2026/308，第 2–3 和第 6 节。http://data.europa.eu/eli/reg/2026/308/oj | 特定市场的标记、检验及符合性证据规范示例。采用实际订单与司法辖区适用的规范。 |
| us-epa-ap42-1-4-gas | official_guidance | [美国环保署，AP-42 第 1.4 节天然气燃烧，第 1.4.2 节及表 1.4-1 和 1.4-2](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf) | 天然气锅炉及炉窑的排放物种、质量报告基准，以及适用设备和治理条件。 |
| us-epa-retread-buffing | official_guidance | [美国环保署，AP-42 第 4.12 节排放因子技术资料，第 3.4.3 节](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100RGEV.TXT) | 翻胎打磨排放源试验记录固体橡胶颗粒、收集设施及排口。数量采用实际场址数据。 |
| us-epa-method-5 | official_guidance | [美国环保署，方法 5，第 1 和 2 节](https://www.epa.gov/sites/default/files/2021-05/documents/method_5_-_2020_12_07_0.pdf) | 在实际排口及浓度水平适用性得到确认时，作为固定源可过滤颗粒物测定的示例。 |
| ec-pef-2021 | official_guidance | 欧盟委员会建议 (EU) 2021/2279，附件一第 4.2 及 4.5 节。https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | 涵盖过程细分及物理分配的清单和多功能性核算指南。 |
