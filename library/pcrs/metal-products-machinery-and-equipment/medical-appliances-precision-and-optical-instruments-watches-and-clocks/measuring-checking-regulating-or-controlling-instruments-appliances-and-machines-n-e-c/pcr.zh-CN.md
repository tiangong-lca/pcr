---
pcr_id: pcr.metal-products-machinery-and-equipment.medical-appliances-precision-and-optical-instruments-watches-and-clocks.measuring-checking-regulating-or-controlling-instruments-appliances-and-machines-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 未另列明的测量、检验、调节或控制仪器、器械和机器

## 1. 范围与适用性

本 PCR 用于指导生产 CPC 3.0 子类 48269 所涵盖的测量、检验、调节或控制仪器、器械和机器成品的工厂门前景数据包。数据包应针对已声明的产品型号或同质产品系列及其实际制造路线，涵盖装配与集成、适用路线的表面处理与清洗、配置、性能验证或校准、最终测试以及工厂门放行包装。

该类别是一个剩余类别（`n.e.c.`），不能在未披露差异的情况下把功能不同的仪器合并。合规数据包应识别被测量或受控量、工作原理、测量范围、适用时的准确度等级或不确定度规范、产品配置、所含附件、供电形式、校准或验证状态、制造路线、场址、地理范围和报告期。电气/电子、机械、气动、液压、光学或混合实现方式仅在成品仍属于 CPC 48269 时纳入。

前景边界止于工厂门放行。采购材料、部件、子组件、能源载体和包装的上游生产用链接的上游数据集表示。分销、安装、使用、维护、售后再校准和报废阶段不属于本前景数据包，可在下游生命周期模型中补充。归入 CPC 48261、48262、48263、48264 或 48266 的产品，以及单独供应且归入 CPC 48284 的零件和附件不在范围内。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.metal-products-machinery-and-equipment.medical-appliances-precision-and-optical-instruments-watches-and-clocks.measuring-checking-regulating-or-controlling-instruments-appliances-and-machines-n-e-c |
| classification_refs | CPC 3.0：48269（精确分类语境；本 PCR 不声称仓库中已存在被接受的映射） |
| covered_products | 归入 CPC 48269 的测量、检验、调节或控制仪器、器械和机器成品，以一个已声明型号或经证明同质的产品系列表示 |
| excluded_products | 归入 CPC 48261、48262、48263、48264 或 48266 的产品；归入 CPC 48284 的单独供应零件和附件；安装、使用、维护、售后再校准和报废服务 |
| representative_product | 一个已声明的仪器成品型号，或在功能、性能规范、物料清单结构、制造路线和工厂门状态方面一致的、按产量加权的同质产品系列 |
| production_route | 采购材料和部件接收；适用时的机械/电子子组件与集成；总装；适用路线的表面处理与清洗；配置；性能验证或校准；最终测试；包装和工厂门放行 |
| market_state | 已制造、测试并在工厂门放行的成品；声明校准或验证状态及所含附件 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 已声明仪器成品型号或同质产品系列的工厂门制造 |
| How much | 1 kg 成品净质量 |
| How well | 满足已声明功能、被测量或受控量、工作原理、测量范围、适用时的准确度等级或不确定度规范、配置、验证或校准状态以及放行准则 |
| How long or cycle | 一个已声明生产批次或报告期，按合格工厂门产出归一化；不含使用阶段服务时长 |
| reference_flow_link | `reference_product_output` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 未另列明的测量、检验、调节或控制仪器、器械和机器 `a4e0f811-b832-4e6b-8360-3c32184b14a0` |
| 参考流属性 | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 产品型号或系列；被测量或受控量；工作原理；测量范围；适用时的准确度等级或不确定度规范；电气/机械/气动/液压/光学实现方式；适用时的配置和固件；所含附件；产品净质量；包装排除方式；校准或验证状态；放行准则；生产路线；制造场址和地理范围；报告期 |

构建前景数据包时，`必需限定信息` 中列出的信息应在数据集元数据、过程说明、参考流备注、产品说明或等效数据包字段中明确声明。缺失必需限定信息的数据包视为参考流定义不完整。

产品及交付条件　定量参考为下表识别的 Tiangong CPC 48269 成品流

计量口径　1 kg 成品净质量

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_mass` | 参考产品 | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 将全部清单结果归一化到 1 kg 已放行成品净质量。排除单独报告的运输包装；声明可拆卸附件是否计入产品质量。 |
| `count_to_mass` | 按件计数的生产记录 | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 按型号和批次使用实测净质量或其他有文件记录的代表性抽样方案进行件数到质量的转换，不得使用未经核实的目录标称质量。 |
| `intermediate_mass_continuity` | 中间仪器和子组件 | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 测量或计算前景过程间的转移，并保留不合格、返工、废料和库存变化记录；不得假设质量一比一传递。 |
| `energy_unit_preservation` | 电力、燃料、热、压缩空气及其他公用工程 | 原始计量属性 | 原始仪表单位及有文件记录的换算 | 保留仪表或发票原始单位和换算因子。仅通过有文件记录的单位链换算，并将不同载能品种分别记录。 |
| `calibration_record_separation` | 校准和性能验证 | 已声明被测量及不确定度或验收结果 | 与已声明被测量相适应的单位 | 将校准或验证结果作为产品质量证据。将消耗的标准器、标准物质、能源和外部服务记录为独立清单投入；校准本身不增加产品质量。 |

## 5. 系统边界

### 边界规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_factory_gate` | 前景制造边界 | 纳入从采购材料、部件和子组件接收到合格成品放行并在工厂门完成包装的现场过程。 | `un-cpc-3-48269`; `eu-pef-2021-2279`; `iec-63366-2025` |
| `boundary_upstream_links` | 采购投入 | 对进入前景边界的每种材料、部件、子组件、公用工程、包装材料以及外包制造或校准服务链接相应上游数据集。 | `eu-pef-2021-2279`; `iec-63366-2025` |
| `boundary_route_conditions` | 条件过程 | 仅在已声明产品实际实施时纳入表面处理、涂覆、清洗、固件写入、校准、环境调理、老化及其他路线特定步骤，并披露不适用而排除的步骤。 | `eu-pef-2021-2279`; `bipm-jcgm-200-2012` |
| `boundary_downstream_exclusion` | 下游生命周期阶段 | 本工厂门前景数据包排除分销、安装、使用、维护、售后再校准和报废；仅在已声明下游生命周期模型中补充，并避免重复计算。 | `eu-pef-2021-2279`; `iec-63366-2025` |
| `boundary_no_silent_cutoff` | 完整性与排除 | 不得仅因质量小而省略流。记录缺失覆盖的实测或估算量、排除理由及用于证明排除合理性的敏感性或重要性检查。 | `eu-pef-2021-2279` |

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 采购材料、部件、子组件、能源载体、包装和外部服务在已声明制造场址边界接收时的状态 |
| starting_condition_role | 仪器制造的前景进入门 |
| product_classification_scope | 仅 CPC 3.0 子类 48269 成品；排除同级子类 48261、48262、48263、48264、48266 及零件子类 48284 |
| recursive_input_rule | 当投入的仪器或子组件本身属于 CPC 48269 时，将其作为独立上游产品投入记录一次，注明产品身份、数量、供应商边界和数据集引用；不得把同一前景数据包递归展开到自身。 |
| upstream_dataset_requirement | 对跨越起始边界的每种采购投入使用在地理、时间、技术和功能上有代表性的上游数据集；披露代理、聚合、供应商覆盖和缺失数据集。 |
| disclosure | 声明产品型号或系列、路线、场址、地理范围、期间、边界起止点、外包步骤、所含附件、校准或验证状态、包装处理、上游代理、排除项以及任何同类别递归投入。 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `instrument_assembly` | 仪器子组件、集成和总装 | required | 始终纳入；按已声明产品适配机械、电气/电子、气动、液压、光学或混合路线 | 前景生产 | 向后续过程转移的已装配未验证仪器质量（kg） |
| `finishing_cleaning` | 表面处理、涂覆和清洗 | conditional | 已声明路线在现场实施或受报告生产者控制时纳入 | 前景调理 | 向后续过程转移的已调理仪器质量（kg） |
| `configuration_verification` | 配置、校准或性能验证以及最终测试 | required | 始终纳入放行测试；已声明产品实际实施时纳入校准、固件写入、环境调理或老化 | 前景质量放行 | 满足放行准则的已验证仪器质量（kg） |
| `packaging_release` | 包装和工厂门放行 | required | 始终纳入；分别声明所含附件和从净质量中排除的运输包装 | 前景放行 | 1 kg 已放行成品净质量 |

### 过程：仪器子组件、集成和总装（`instrument_assembly`）

#### 输入

##### 产品流

###### 物料清单中的材料、部件和子组件（`bom_inputs`）

记录跨越前景边界的每种采购材料、电子或机械部件、传感器、换能器、外壳、电缆、紧固件、光学件、气动或液压件以及子组件。保留物项身份和供应商数据集引用，不得把物料清单合并为未指明质量。

- 选定流：针对每个实际物项，从经确认的 Tiangong `state_code=100` Product flow 中选择产品特定采购流
- 流属性/单位：Mass / kg，或按件计数并用实测数据换算质量
- 数量规则：已声明生产产出的净领用量，加可归属损耗和库存变化
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_bom_and_component_records`
- 来源：`eu-pef-2021-2279`; `iec-63366-2025`

###### 装配公用工程和耗材（`assembly_utilities_consumables`）

记录装配与集成使用的电力、燃料、热、压缩空气、工艺气体、焊料、胶黏剂、润滑剂、清洗剂、消耗性测试夹具及其他公用工程或耗材。物质或载能品种存在实质差异时，应作为独立交换记录。

- 选定流：场址和载能品种特定产品流；数据集发布前确认 Tiangong 身份
- 流属性/单位：原始仪表或采购属性与单位；保留换算记录
- 数量规则：可归属于已声明装配产出的仪表、发票或库房领用量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_utility_and_consumable_records`
- 来源：`eu-pef-2021-2279`; `iec-63366-2025`

##### 废物流

本 PCR 不规定废物投入。退回或回用投入流应根据实际法律和物理状态作为产品流或废物流记录，并披露选择。

##### 基本流

仅当资源从环境边界进入制造场址技术系统时记录直接资源获取；采购水和能源仍作为产品流。

#### 输出

##### 产品流

###### 转移到下一前景步骤的已装配未验证仪器（`assembled_unverified_output`）

记录适用路线的表面处理和放行验证之前，已装配仪器的实测转移质量。

- 选定流：产品特定中间仪器流；除非中间品具有相同放行状态和限定信息，不得用 CPC 48269 最终参考流替代
- 流属性/单位：Mass / kg
- 数量规则：实测转移质量，并按有文件记录的在制品库存变化调整
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_intermediate_and_output_mass`
- 来源：`eu-pef-2021-2279`

##### 废物流

###### 装配废料、不合格品和移除材料（`assembly_waste`）

按材料和处理去向记录每个废物流，区分可回收废料、危险废物、电子废物和混合残余物。前景路线内返回的返工应单独跟踪，除非离开该路线，否则不计为最终废物。

- 选定流：数据集发布前，针对实际材料和去向选择废物特定 Tiangong 流
- 流属性/单位：Mass / kg
- 数量规则：离开装配过程的称重或核算量，扣除有文件记录的内部返工返回量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste_and_rework_records`
- 来源：`eu-pef-2021-2279`; `iec-63366-2025`

##### 基本流

###### 装配过程向空气、水或土壤的直接排放（`assembly_direct_releases`）

记录现场装配作业造成的实测、许可报告或计算得到的直接排放，并使用物质和环境介质特定基本流身份。不得把采购电力或材料的上游排放复制到前景场址清单。

- 选定流：物质和环境介质特定、经确认的 Tiangong Elementary flow
- 流属性/单位：所选基本流的属性和单位
- 数量规则：场址监测或有文件记录的计算结果，分配给已声明装配产出
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_direct_release_records`
- 来源：`eu-pef-2021-2279`

### 过程：表面处理、涂覆和清洗（`finishing_cleaning`）

#### 输入

##### 产品流

###### 仪器和表面处理投入（`finishing_inputs`）

本条件过程适用时，将进入的仪器以及涂层材料、溶剂、清洗剂、工艺水、公用工程和其他表面处理投入作为独立交换记录。

- 选定流：产品特定中间仪器以及经确认的材料、水、能源和耗材流
- 流属性/单位：材料流用 Mass / kg；公用工程用原始仪表属性和单位
- 数量规则：可归属于已声明调理后产出的实测转移量、库房领用量、发票量或仪表量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_finishing_records`
- 来源：`eu-pef-2021-2279`

##### 废物流

本 PCR 不规定废物投入。

##### 基本流

仅在资源从环境边界进入场址时记录直接资源获取。

#### 输出

##### 产品流

###### 转移到验证过程的已调理仪器（`conditioned_instrument_output`）

记录向后续过程转移的仪器实测质量和已声明表面或清洁状态。

- 选定流：具有已声明表面处理状态的产品特定中间仪器流
- 流属性/单位：Mass / kg
- 数量规则：实测转移质量，并按有文件记录的在制品库存变化调整
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_intermediate_and_output_mass`
- 来源：`eu-pef-2021-2279`

##### 废物流

###### 表面处理废物和废水（`finishing_waste`）

记录产生的废槽液、溶剂、涂层残余、废水、污泥、过滤器、擦拭物及其他废物，并区分材料和去向。

- 选定流：针对实际流和处理去向选择废物特定 Tiangong 流
- 流属性/单位：Mass / kg，或实测液体体积并采用有文件记录的密度换算
- 数量规则：可归属于已声明调理后产出的称重、计量或处理联单数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_finishing_records`
- 来源：`eu-pef-2021-2279`

##### 基本流

###### 表面处理直接排放（`finishing_direct_releases`）

记录在运行控制下由涂覆、清洗、固化或废水处理产生的物质和环境介质特定直接排放。

- 选定流：物质和环境介质特定、经确认的 Tiangong Elementary flow
- 流属性/单位：所选基本流的属性和单位
- 数量规则：场址监测或有文件记录的计算结果，可归属于已声明调理后产出
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_direct_release_records`
- 来源：`eu-pef-2021-2279`

### 过程：配置、校准或性能验证以及最终测试（`configuration_verification`）

#### 输入

##### 产品流

###### 仪器、参考标准、测试介质、公用工程和外部服务（`verification_inputs`）

记录进入的仪器以及全部消耗的能源、测试介质、标准物质、可更换标准器、测试夹具和外购校准或测试服务。只有当已声明资本设备政策将资本性参考标准纳入范围时才计入。

- 选定流：产品特定中间仪器以及经确认的公用工程、耗材、标准物质和服务流
- 流属性/单位：仪器和耗材用 Mass / kg；公用工程和服务用原始单位
- 数量规则：可归属于合格放行产出的实测转移、仪表、库房、服务和校准记录量，包括测试失败和返工循环
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_configuration_calibration_test_records`
- 来源：`bipm-jcgm-200-2012`; `eu-pef-2021-2279`; `iec-63366-2025`

##### 废物流

本 PCR 不规定废物投入。

##### 基本流

仅当测试或调理在场址产生跨越环境边界的交换时记录直接排放。

#### 输出

##### 产品流

###### 满足放行准则的已验证仪器（`verified_instrument_output`）

仅记录满足已声明配置、功能测试、适用时的准确度或不确定度规范、校准或验证状态和放行准则的产出。

- 选定流：产品特定已验证中间仪器；只有在声明包装和放行状态后才使用最终参考流
- 流属性/单位：Mass / kg
- 数量规则：实测合格产出质量，并与测试失败、返工和库存变化核对
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_configuration_calibration_test_records`
- 来源：`bipm-jcgm-200-2012`; `eu-pef-2021-2279`

##### 废物流

###### 测试失败不合格品和未返回测试耗材（`verification_waste`）

按去向记录离开返工循环的不合格单元以及消耗的试件、标准物质、过滤器、电池、流体或其他废物。

- 选定流：针对实际流和去向选择废物特定 Tiangong 流
- 流属性/单位：Mass / kg，或所选废物流的原始属性
- 数量规则：核对后的不合格和处置记录，排除返回内部返工的单元
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste_and_rework_records`
- 来源：`bipm-jcgm-200-2012`; `eu-pef-2021-2279`

##### 基本流

本 PCR 不规定通用直接基本流产出。存在直接排放时，按物质和环境介质记录。

### 过程：包装和工厂门放行（`packaging_release`）

#### 输入

##### 产品流

###### 已验证仪器和包装材料（`packaging_inputs`）

将已验证仪器、防护材料、零售包装、运输包装、标签、说明书、所含附件和包装公用工程作为独立交换记录。说明哪些附件属于参考产品，并将包装质量排除在净参考质量之外。

- 选定流：产品特定已验证仪器，以及材料特定、经确认的包装和附件流
- 流属性/单位：Mass / kg，或按件计数并采用有文件记录的质量换算
- 数量规则：可归属于已放行产出的实测包装 BOM 和领用量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_packaging_and_release_records`
- 来源：`eu-pef-2021-2279`; `iec-63366-2025`

##### 废物流

本 PCR 不规定废物投入。

##### 基本流

本 PCR 不规定通用直接基本流投入。

#### 输出

##### 产品流

###### 已放行的 CPC 48269 仪器成品（`reference_product_output`）

使用精确 Tiangong 产品流和质量参考链记录合格成品产出。产出为产品净质量；包装单独报告，并声明所含附件。

产出计量　按参考流定义，1 kg 合格成品净产出。

- 选定流：未另列明的测量、检验、调节或控制仪器、器械和机器 `a4e0f811-b832-4e6b-8360-3c32184b14a0`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66`；Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：1 kg
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：身份引用（`identity_reference`）
- 来源：`un-cpc-3-48269`

##### 废物流

###### 包装和放行废物（`packaging_release_waste`）

按材料和去向记录包装步骤产生的破损包装、标签底纸、边角料、废弃说明书、未退回托盘及其他废物。

- 选定流：针对实际材料和去向选择废物特定 Tiangong 流
- 流属性/单位：Mass / kg
- 数量规则：可归属于已放行产出的包装废物称重或核算量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_packaging_and_release_records`
- 来源：`eu-pef-2021-2279`

##### 基本流

本 PCR 不规定通用直接基本流产出。存在场址特定排放时应记录。

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_avoid_by_subdivision` | 多产品及共享前景过程 | 首先通过过程、仪表、工单和物料领用细分来避免分配，使产品特定投入、产出、废物和排放可直接归属。 | `eu-pef-2021-2279` |
| `allocation_physical_causality` | 细分后剩余共享负荷 | 无法实际细分时，使用能反映资源使用的有文件记录物理因果驱动，如机器时间、测试时间、能源需求、质量通量或占用生产时间；当产品质量不具有因果性时不得默认按质量分配。 | `eu-pef-2021-2279` |
| `allocation_economic_fallback` | 无可辩护物理关系的共享负荷 | 仅在无法细分且无可辩护物理因果关系时采用经济分配。记录价格、期间、币种、来源、分配份额和敏感性检查。 | `eu-pef-2021-2279` |
| `allocation_rework_and_rejects` | 返工循环和失败单元 | 将内部返工和测试失败的负荷保留给合格产出；只有离开前景路线的不合格品才计为废物，并防止同一单元或投入重复计算。 | `eu-pef-2021-2279` |
| `allocation_recovery_no_double_credit` | 可回收废料和回收材料 | 记录输出废物或回收材料流及处理去向。除非已声明下游方法要求，不在本工厂门前景数据包内给予避免产品信用；使用时披露方法并防止与下游回收建模重复计入。 | `eu-pef-2021-2279`; `iec-63366-2025` |

## 8. 前景数据采集、计算与质量规则

按 1 kg 申报时，归属总量除以同期对应的合格产量（kg）。已按此基准计量的交换量不再折算。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_bom_and_component_records` | `instrument_assembly` | 材料、部件、子组件、所含附件 | 已批准 BOM、采购、库房领用、供应商和库存记录 | 物项 id；版本；描述；供应商；Tiangong flow id；数量；单位；实测单位质量；领用量；退料；期初期末库存；批次；产品型号 | 按产品和批次将已批准 BOM 与实际库房领用及供应商收货核对。净领用量加可归属库存变化求和，再通过 `calc_reference_normalization` 归一化 | 原始采购单位及有文件记录换算后的 kg | 每个生产批次或工单，汇总到已声明期间 | 覆盖完整已声明报告期并记录起止日期 | 范围内每个场址和外包装配步骤 | 每 1 kg 参考流 | 已批准 BOM 版本、领退料记录、供应商身份、质量测量记录、核对签字 |
| `cp_utility_and_consumable_records` | `instrument_assembly` | 公用工程和装配耗材 | 仪表、发票、库房领用、设备日志 | 载能品种或材料；仪表 id；起止读数；发票数量；单位；换算因子；分配驱动；停机；产品产出 | 优先读取专用仪表；否则将发票或库房领用与有文件记录的因果驱动核对。扣除非生产和范围外使用；按有文件记录因果驱动分配；通过 `calc_reference_normalization` 归一化 | 原始仪表或发票单位及归一化单位 | 仪表或发票周期，汇总到已声明期间 | 与合格生产相同期间，并识别缺口 | 范围内每个受控生产区域 | 每 1 kg 参考流 | 仪表校准或验证记录、发票、库房记录、驱动计算、覆盖说明 |
| `cp_intermediate_and_output_mass` | `instrument_assembly`; `finishing_cleaning`; `configuration_verification`; `packaging_release` | 中间和合格产出转移 | 秤、生产计数器、转移记录、放行记录 | 产品型号；批次；毛重；皮重；净重；件数；实测单位质量；转移状态；期初期末在制品；合格/不合格状态 | 按批次或有效抽样方案测量净质量，并与在制品核对转移。计算净合格转移和库存调整后产出；通过 `calc_reference_normalization` 归一化 | kg | 每批或每次转移，汇总到已声明期间 | 完整已声明报告期 | 全部前景步骤和受控外包转移 | 每 1 kg 参考流 | 秤状态、抽样方案、转移记录、放行授权、库存核对 |
| `cp_waste_and_rework_records` | `instrument_assembly`; `configuration_verification` | 废料、不合格、返工和处置 | 废物秤、联单、不合格和返工日志 | 废物类型；材料；质量；去向；危险属性；批次；不合格原因；返工进入；返工退出；最终去向 | 将称重废物和处置单据与不合格及返工记录核对。仅计离开路线的废物；返工负荷保留给合格产出；通过 `calc_reference_normalization` 归一化 | kg 或所选废物流原始单位 | 每次清运、不合格或返工事件，汇总到已声明期间 | 与合格生产相同期间 | 全部前景场址和受控承包商 | 每 1 kg 参考流 | 秤记录、废物联单、处理回执、不合格日志、返工关闭记录 |
| `cp_direct_release_records` | `instrument_assembly`; `finishing_cleaning` | 向空气、水或土壤的直接排放 | 连续或定期监测、许可报告、质量平衡计算 | 物质；介质；采样点；浓度；体积；时长；检出限；计算因子；运行状态；产品分配驱动 | 对运行控制下排放使用场址监测或有文件记录的工程计算。根据实测浓度和体积或批准公式计算排放量；按有文件记录因果驱动分配 | 所选基本流的属性和单位 | 监测或许可周期，汇总到已声明期间 | 与合格生产相同期间，并披露未检出和缺口 | 服务于范围内运行的每个排放点 | 每 1 kg 参考流 | 实验室结果、仪器状态、许可报告、公式和因子来源、QA 复核 |
| `cp_finishing_records` | `finishing_cleaning` | 表面处理投入、产出、废物和废水 | 批记录、仪表、库房领用、处理联单 | 路线；槽液或涂层 id；材料；领用量；回收量；水；能源；进出产品质量；废物；废水；排放 | 将路线特定批记录与材料领用、公用工程、产出和处理记录核对。按路线汇总净消耗和排放；通过 `calc_reference_normalization` 归一化 | 原始单位及有文件记录换算后的 kg | 每个表面处理批次，汇总到已声明期间 | 已声明期间内全部适用表面处理批次 | 范围内每条表面处理线和受控承包商 | 每 1 kg 参考流 | 批记录、仪表或发票、化学品领用、废物回执、质量平衡复核 |
| `cp_configuration_calibration_test_records` | `configuration_verification` | 配置、校准、验证、测试、失败和合格产出 | 配置日志、校准证书、测试记录、设备日志、服务发票 | 产品序列号或批次；固件或配置；被测量；范围；验收限值；结果；适用时测量不确定度；参考标准；溯源链；证书；测试时长；能源；耗材；合格/不合格；返工；最终放行 | 将每个合格单元或统计受控批次链接到配置和放行证据，并将公用工程和耗材与测试活动核对。仅放行后计入合格产出；纳入测试失败和返工负荷；通过 `calc_reference_normalization` 归一化 | 适用时的已声明被测量单位、时间、能源、质量和服务单位 | 每个单元、批次或测试活动，汇总到已声明期间 | 已声明期间全部合格产出以及全部失败或返工测试 | 每个受控测试工位和外包校准或测试服务 | 每 1 kg 参考流 | 签字测试结果、校准证书、溯源证据、设备状态、服务发票、放行授权 |
| `cp_packaging_and_release_records` | `packaging_release` | 包装材料、所含附件、最终产品和包装废物 | 包装 BOM、库房领用、秤、放行和发运准备记录 | 产品型号；包装物项；材料；领用量；退料量；单位质量；所含附件；产品净质量；包装质量；废物；批次；放行状态 | 将包装 BOM 和领用与已放行产品净质量及单独称重的包装核对。汇总包装净领用和废物；包装不计入产品净质量；通过 `calc_reference_normalization` 归一化 | 件和 kg | 每个放行批次，汇总到已声明期间 | 已声明期间全部合格放行 | 每个范围内包装场址 | 每 1 kg 参考流 | 已批准包装 BOM、领退料记录、秤记录、放行记录、核对签字 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_reference_normalization` | 每个清单数量 | 归一化数量 = 已声明期间的可归属数量 / 同期间 CPC 48269 合格放行产品净质量（kg） | 可归属投入、产出、废物或排放；合格净产出质量；匹配的时间、场址、型号和路线边界 | 每 1 kg 合格成品净质量的数量 | `eu-pef-2021-2279` |
| `calc_count_to_mass` | 按件记录 | 换算质量 = 件数 × 实测代表性单件净质量；按型号或配置分层并保留抽样结果 | 件数；实测单件质量；型号或批次层 | kg | `eu-pef-2021-2279` |
| `calc_mass_reconciliation` | 每个含质量流的前景过程 | 残差 = 库存调整后的材料投入 − 产品转移 − 废物产出 − 实测直接质量排放；调查并披露残差，不得强制归零 | 期初期末库存；材料投入；产品产出；废物；直接排放 | 质量平衡残差和核对状态 | `eu-pef-2021-2279` |
| `calc_shared_utility_allocation` | 共享公用工程和服务 | 可归属数量 = 共享总量 × 有文件记录的因果驱动份额；优先细分，只有在已声明回退条件下才使用经济分配 | 共享总量；产品特定驱动；总驱动；分配方法和期间 | 已分配公用工程或服务量 | `eu-pef-2021-2279` |
| `calc_rework_accounting` | 测试失败和返工循环 | 期间分子纳入返工造成的全部额外材料、公用工程、测试和废物；分母仅纳入最终合格产出，最终不合格品只计一次 | 返工进入和退出；额外投入；最终去向；合格产出 | 经返工调整的归一化清单 | `eu-pef-2021-2279` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_product_identity` | 参考产品和每个产品特定行 | 匹配已声明型号或同质系列、CPC 48269 范围、Tiangong 参考流 UUID、功能、范围、适用时的准确度或不确定度规范、配置、附件和放行状态。 | 产品规范、已批准 BOM 及版本、分类记录、流查询确认、放行记录 |
| `dq_temporal_alignment` | 全部前景记录 | 使用覆盖同一已声明生产期间的记录，并识别起止日期、停产、爬坡、异常批次、数据缺口和任何外推。 | 仪表和生产时间戳、发票、工单、缺口和代表性评估 |
| `dq_geographic_technology` | 场址和供应商覆盖 | 识别每个制造和受控外包场址、路线、技术和供应商数据集地理范围；披露聚合和代理。 | 场址清单、路线图、供应商记录、数据集元数据、代理登记表 |
| `dq_completeness` | BOM、公用工程、废物、排放和外包步骤 | 将物料清单、公用工程、产出、废物、直接排放和外包运行与生产记录核对。量化缺失覆盖，并记录每项排除及重要性或敏感性检查。 | 核对表、缺失数据登记、排除理由、敏感性结果 |
| `dq_measurement_traceability` | 秤、仪表、测试和校准记录 | 保留设备身份、测量方法、状态、分辨率、适用时的不确定度、校准或验证证据，以及用于产品放行测量的溯源链。 | 设备登记、校准证书、验证记录、测量程序、不确定度说明 |
| `dq_allocation_transparency` | 共享过程和多产品运行 | 报告细分决定、因果驱动、使用时的经济回退数据、分配份额、期间和敏感性；确保份额与共享总量核对一致。 | 仪表图、工单时间、驱动计算、价格记录、敏感性分析 |
| `dq_source_and_conversion_traceability` | 全部映射流和换算 | 对每个映射保留原始记录单位、换算因子、所选 Tiangong 流身份、来源或供应商数据集以及审核批准。 | 原始记录、换算表、UUID 查询确认、映射日志、复核签字 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validation_identity_and_scope` | 产品身份 | 若无法证明参考产品属于 CPC 48269、表示的是同级子类或单独供应零件，或缺少型号/系列、功能、范围、性能规范、配置、放行状态、路线、场址、地理范围或期间，则失败。 | `un-cpc-3-48269` |
| `validation_reference_uuid_chain` | 参考流 | 除非参考产品流为 `a4e0f811-b832-4e6b-8360-3c32184b14a0`、参考流属性为 `93a60a56-a3c8-11da-a746-0800200b9a66`、单位组为 `93a60a57-a4c8-11da-a746-0800200c9a66` 且参考单位为 kg，否则失败。 | `un-cpc-3-48269` |
| `validation_qualifiers_and_mass` | 定量参考 | 若合格净产出质量未测量或记录、包装处理或所含附件不明确，或件数到质量换算缺少型号或批次特定证据，则失败。 | `eu-pef-2021-2279` |
| `validation_process_and_protocol_coverage` | 过程清单 | 若 required 过程缺少详细清单、适用的 conditional 过程未披露即省略，或采集/计算行缺少已命名采集协议及匹配的期间和场址边界，则失败。 | `eu-pef-2021-2279`; `iec-63366-2025` |
| `validation_mass_reconciliation` | 含质量流的过程 | 无法解释的质量平衡残差或无记录支持的一比一中间质量假设应作为错误；报告实测库存变化、返工、不合格、废物和直接排放。 | `eu-pef-2021-2279` |
| `validation_calibration_release` | 配置、校准、验证和最终测试 | 若已声明校准或验证状态无放行记录支持，或声称校准但缺少参考、程序、结果、适用时的不确定度和计量溯源证据，则失败。 | `bipm-jcgm-200-2012` |
| `validation_allocation_and_recycling` | 共享负荷、不合格品和回收材料 | 若共享负荷缺少细分或明确分配方法和驱动、分配份额无法核对、内部返工同时计作废物和产品，或回收信用重复计算，则失败。 | `eu-pef-2021-2279`; `iec-63366-2025` |
| `validation_completeness_and_sources` | 数据包质量 | 若 BOM、公用工程、废物、直接排放、外包步骤、上游数据集、单位换算、排除、缺失覆盖、代理或来源引用不能追溯到证据和已声明完整性复核，则失败。 | `eu-pef-2021-2279` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 前景制造数据包，经复核后可作为 `secondary_dataset` 和/或 `background_dataset` 发布 |
| downstream_use | 构建已声明 CPC 48269 仪器制造的产品特定或代表性 `process` 数据集及下游 `lifecyclemodel` 投影 |
| allowed_use | 对已声明型号或同质系列、功能、性能规范、配置、路线、场址、地理范围、期间、校准或验证状态、附件范围和包装处理进行工厂门建模 |
| excluded_use | 未补充下游阶段即作为从摇篮到坟墓结果；在没有额外功能等价基准时比较功能、测量范围、准确度或不确定度性能、使用寿命或配置不同的产品；自动用于同级 CPC 子类或单独供应零件 |
| required_metadata | canonical PCR id；CPC 引用；产品型号/系列及同质性理由；功能；被测量或受控量；工作原理；范围；适用时的准确度等级或不确定度规范；实现类型；适用时的配置和固件；所含附件；净质量；包装处理；校准/验证状态；放行准则；路线；场址；地理范围；报告期；外包步骤；上游数据集链接；分配；排除；代理；采集协议；source ids |
| required_quality_disclosure | 记录覆盖；BOM 和质量核对；时间、地理和技术代表性；仪表和秤状态；适用时的校准和计量溯源证据；分配驱动；返工和不合格处理；缺失数据；代理；排除；敏感性/重要性检查；不确定度和审核局限 |
| update_trigger | 当产品功能或性能规范、BOM、所含附件、配置或固件、制造路线或场址、供应商组合、公用工程来源、表面处理或测试技术、校准或放行方法、分配驱动、包装、分类范围、Tiangong UUID 身份或数据代表性发生实质变化时重新评估并更新。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `un-cpc-3-48269` | official_guidance | United Nations Statistics Division, *CPC Ver. 3.0 Explanatory Notes*, 30 June 2025, p. 267, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf（检索日期 2026-08-09） | CPC 48269 名称、层级、类别边界、同级类别和零件排除 |
| `iec-63366-2025` | standard | IEC 63366:2025, *Product category rules for life cycle assessment of electrical and electronic products and systems*, https://webstore.iec.ch/en/publication/67691（检索日期 2026-08-09） | 电气/电子实现的横向 PCR 语境、生命周期建模、报告，以及没有更窄 PSR 时记录产品特定规范的必要性 |
| `eu-pef-2021-2279` | official_guidance | European Commission Recommendation (EU) 2021/2279, Annexes I-II, Product Environmental Footprint method, https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng（检索日期 2026-08-09） | 功能单位、系统边界、企业特定数据、过程覆盖、分配层级、重要性、数据质量、报告和验证规则 |
| `bipm-jcgm-200-2012` | standard | JCGM 200:2012, *International vocabulary of metrology - Basic and general concepts and associated terms (VIM), 3rd edition*, sections 2.39-2.42, https://www.bipm.org/documents/20126/2071204/JCGM_200_2012.pdf（检索日期 2026-08-09） | 校准、校准层级、计量溯源及放行证据的溯源链要求 |
