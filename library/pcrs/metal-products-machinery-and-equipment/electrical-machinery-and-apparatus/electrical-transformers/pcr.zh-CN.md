---
pcr_id: pcr.metal-products-machinery-and-equipment.electrical-machinery-and-apparatus.electrical-transformers
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 电力变压器

## 1. 范围与适用性

本 PCR 适用于完整电力变压器的制造，包括液浸式、干式、常规电工钢铁心和非晶合金铁心设计。对于输电、配电、仪用、隔离、控制、焊接、试验及其他用途的变压器，只要产品仍属于电力变压器，均采用统一的工厂大门前数据生产规则。

前景边界始于采购材料、采购变压器分总成、水、燃料、气体和电力进入制造场址，止于一台完成出厂试验、可离厂的成品变压器。静止式变流器、镇流器、独立电感器、独立变压器零件、安装、使用阶段电力损耗、维护、翻新和生命周期末端处理均不在此前景数据集内。研究可在下游单独建模这些阶段，但不得将其并入工厂制造清单。

产品专用物料清单与生产路线决定哪些条件行适用。前景数据包还必须增加实际跨越场址边界的其他具体原子交换；本 PCR 所列行是最低共同集合，不得用概括性名称替代。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.metal-products-machinery-and-equipment.electrical-machinery-and-apparatus.electrical-transformers |
| classification_refs | CPC 3.0：46121 Electrical transformers |
| covered_products | 通过电磁感应改变电压和电流的完整电力变压器，包括液浸式、干式及针对具体用途设计的变压器 |
| excluded_products | 静止式变流器、镇流器、独立电感器、独立变压器零件、变电站和建筑工程，以及不拥有变压器成品的来料加工服务 |
| representative_product | 按声明的额定容量、电压比、频率、相数、绝缘与冷却系统及用途配置，并完成出厂试验的一台完整电力变压器 |
| production_route | 采购材料与分总成接收；铁心和绕组制造；绝缘及外壳或油箱装配；路线特定的干燥、浇注、注液、清洗和表面处理；总装及出厂试验 |
| market_state | 制造商工厂大门处完成出厂试验、未包装的成品变压器，尚未进行出厂运输、安装、使用或生命周期末端处理 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 通过电磁感应，将一个交流电压和电流系统转换为另一个声明的交流电压和电流系统，用于输电、配电、供电、计量、控制、隔离、试验、焊接或其他声明用途 |
| How much | 在声明的运行与负载曲线下提供声明的额定视在功率（kVA） |
| How well | 满足声明的电压比、频率、相数、绝缘和冷却技术、空载损耗、负载损耗、阻抗、温升以及适用的性能或符合性要求 |
| How long or cycle | 在声明的参考使用寿命以及终身运行小时数或工作循环内运行；制造数据集本身止于工厂大门 |
| reference_flow_link | `transformer_product` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 变压器 `734249ea-34e6-471b-a05a-f5b26b818167` |
| 参考流属性 | 数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 变压器用途；额定视在功率；一次与二次额定电压；频率；相数；绕组导体金属；磁性铁心技术与牌号；液浸式或干式绝缘系统；冷却方式；空载与负载损耗及其试验条件；阻抗；产品总质量；工厂地点与生产期；参考使用寿命；终身运行与负载曲线；所含附件；未包装的工厂大门状态 |

构建前景数据包时，每项必需限定信息均须在数据集元数据、过程说明、参考流备注、产品说明或等效字段中声明。天工参考产品仅提供类别身份，不编码产品额定参数、技术、地理、性能或使用寿命。

产品及交付条件　为提供声明功能所需的一台完成出厂试验的变压器

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_item_count` | 变压器成品参考流 | 数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 以恰好一台通过验收并完成出厂试验的变压器作为定量参考；其实际测得总质量须另列为必需限定信息。 |
| `material_mass_balance` | 材料输入及固态或液态废物 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 通过可追溯收货、领料和退料记录称量或推导质量；按具体材料核对输入、产品含量、可回收废料、其他已记录损失与库存变化。 |
| `electricity_energy_basis` | 外购电力 | 净热值 `93a60a56-a3c8-11da-a746-0800200b9a66` | MJ | 保留电表记录；仅可用乘以 3.6 将 kWh 换算为 MJ；排除使用阶段损耗，并声明电表边界和损耗处理。 |
| `gas_volume_basis` | 天然气和工业氧气 | 体积 `93a60a56-a3c8-22da-a746-0800200c9a66` | m3 | 按声明参考温度和压力记录交付或计量体积；不得合并两种气体，未记录组成和换算依据时不得换算质量与体积。 |
| `factory_test_separation` | 出厂验收及例行试验 | 实测能量及电气试验结果 | MJ；W；kVA；V；Hz | 试验台电力计入制造电力；空载和负载损耗试验结果属于产品性能元数据，不得作为制造能耗重复加入。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 采购材料、采购变压器分总成、水、燃料、气体和电力按声明状态进入制造场址 |
| starting_condition_role | 上游生产由供应商或背景数据集表征；各项输入跨入制造场址边界时进入前景系统 |
| product_classification_scope | 完整电力变压器；不包括静止式变流器、镇流器、独立电感器、独立零件、变电站或来料加工服务 |
| recursive_input_rule | 采购的完整变压器仅在其被实际纳入或改造时作为上游产品记录；不得在本制造过程中递归重建，且须披露供应商数据集及处理方式 |
| upstream_dataset_requirement | 每项采购输入均采用地理、技术、时间和产品状态具有代表性的供应商或背景数据集，并明确再生含量和分配处理 |
| disclosure | 声明场址、生产期、变压器设计与额定参数、物料清单覆盖、铁心与绕组技术、绝缘与冷却系统、所含附件、出厂试验范围、计量边界、库存变化、废料去向、直接排放及全部排除项 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_factory_gate` | 前景制造 | 包括材料准备、铁心与绕组制造、绝缘与结构装配、适用的干燥或浇注或注液、清洗与表面处理、总装和出厂试验，直至成品在工厂大门被验收。 | `ec-transformer-impact-assessment-2014` |
| `boundary_variant_disclosure` | 产品与路线选择 | 区分液浸式和干式绝缘系统，以及常规电工钢和非晶合金铁心路线；仅当产品和场址记录证明路线时纳入相应条件原子交换。 | `eu-power-transformers-regulation-548-2014`, `ec-transformer-impact-assessment-2014` |
| `boundary_downstream_exclusion` | 下游生命周期阶段 | 排除出厂运输、安装、使用阶段电力损耗、维护、翻新及生命周期末端；研究目标需要时作为独立下游过程建模。 | `ec-transformer-impact-assessment-2014` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `transformer_manufacturing` | 电力变压器制造与出厂试验 | required | 工厂大门变压器数据集始终纳入 | 前景生产 | 1 台通过验收并完成出厂试验的变压器 |
| `transformer_use` | 变压器运行 | excluded_by_default | 仅当研究目标扩展至工厂大门之后时在下游建模 | 下游使用 | 声明的运行与负载曲线 |
| `transformer_end_of_life` | 变压器退役与处理 | excluded_by_default | 仅当研究目标扩展至工厂大门之后时在下游建模 | 下游生命周期末端 | 声明的处理情景 |

### 过程：电力变压器制造与出厂试验（`transformer_manufacturing`）

#### 输入

##### 产品流

###### 常规磁性铁心用取向电工钢（`grain_oriented_electrical_steel`）

仅常规取向电工钢铁心记录用于所制造铁心的一种具体取向电工钢板或钢带；非晶合金铁心省略本行。

- 选定流：取向电工钢板
- 流属性/单位：质量 / kg
- 数量规则：产品专用领用质量扣除可追溯未用退料，按一台合格变压器归一化
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_material_balance`
- 来源：

###### 非晶合金铁心带材（`amorphous_alloy_strip`）

仅非晶合金铁心设计记录本行；除非两者均实际纳入并分别记录，否则同一铁心不得同时记录取向电工钢。

- 选定流：非晶合金带材 `db4d6a66-a479-428f-b005-f5efbee3106d`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg；单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：产品专用领用质量扣除可追溯未用退料，按一台合格变压器归一化
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_material_balance`
- 来源：

###### 铜绕组导体（`copper_wire`）

变压器绕组采用铜导体时记录铜线材。本行不得用于铝导体或混合导体原料。

- 选定流：铜线材 `da2d966d-fe62-44dc-ba0f-b1cd7c7cf33e`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg；单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：铜线材领用质量扣除可追溯未用退料，按一台合格变压器归一化
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_material_balance`
- 来源：

###### 铝绕组导体（`aluminum_wire`）

仅实际采用铝导体时记录铝线。不得以未锻轧铝或金属种类不明的导体替代。

- 选定流：铝线 `89db8507-09bd-45f8-ba96-4e459058412c`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg；单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：铝线领用质量扣除可追溯未用退料，按一台合格变压器归一化
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_material_balance`
- 来源：

###### 浇注树脂绝缘系统用环氧树脂（`epoxy_resin`）

仅浇注树脂式或树脂包封式绝缘系统消耗配制环氧树脂时记录；其他树脂、固化剂、填料或溶剂须另设原子行。

- 选定流：环氧树脂
- 流属性/单位：质量 / kg
- 数量规则：浇注与固化工序净领用树脂质量，按一台合格变压器归一化
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_material_balance`
- 来源：

###### 电气绝缘纸（`electrical_insulation_paper`）

绝缘纸纳入匝间、层间、绕组间或铁心与线圈部件之间时记录；绝缘纸板或其他绝缘产品须另设具体行。

- 选定流：电气绝缘纸
- 流属性/单位：质量 / kg
- 数量规则：绝缘纸领用质量扣除可追溯未用退料，按一台合格变压器归一化
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_material_balance`
- 来源：

###### 变压器绝缘油（`transformer_insulating_oil`）

仅液浸式设计记录变压器绝缘油，并包括产品中保留的油及跨越场址边界的已记录制造损失。

- 选定流：变压器绝缘油 `252efad6-76d5-55f4-a338-0ed8d03cf335`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg；单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：交付或领用油质量扣除可追溯未用退回量及库存变化，按一台合格变压器归一化
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_material_balance`
- 来源：

###### 采购的变压器结构件及外壳（`transformer_structural_components`）

当变压器专用结构分总成以一个供应产品跨越前景边界时记录；若场址自行制造油箱或外壳，应以具体材料行替换，避免重复计算。

- 选定流：变压器结构件及外壳 `d4d9d3f9-9a57-4ca3-953c-f9bad98d5bc1`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg；单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：纳入一台合格变压器的产品专用接收分总成质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_material_balance`
- 来源：

###### 工厂电力（`electricity`）

记录交付至声明制造与出厂试验电表边界的电力，排除下游变压器运行的电力损耗。

- 选定流：电力 `890a70b7-b677-4e2a-8a1b-7d017e0a10ae`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200b9a66` / MJ；单位组 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：以可追溯分表或有记录因果分配归属制造与试验电力，按一台合格变压器归一化
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_utility_records`
- 来源：

###### 场址内热工操作用气态天然气（`natural_gas`）

仅在场址内为干燥、固化、加热或其他声明制造操作消耗天然气时记录，不计外购电力或材料中隐含的上游燃烧。

- 选定流：气态天然气 `4f19ca0e-7b3b-11dd-ad8b-0800200c9a66`
- 流属性/单位：体积 `93a60a56-a3c8-22da-a746-0800200c9a66` / m3；单位组 `93a60a57-a3c8-12da-a746-0800200c9a66`
- 数量规则：计量或发票记录的所含制造操作场址消耗量，按声明参考条件归一化至一台合格变压器
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_utility_records`
- 来源：

###### 场址内氧燃料切割用工业氧气（`industrial_oxygen`）

仅在氧燃料切割或其他已识别制造操作于场址边界内消耗外购氧气时记录。

- 选定流：工业氧气 `bd4b0f96-2090-4806-a648-335ab20ff401`
- 流属性/单位：体积 `93a60a56-a3c8-22da-a746-0800200c9a66` / m3；单位组 `93a60a57-a3c8-12da-a746-0800200c9a66`
- 数量规则：计量或气瓶交付的所含操作耗氧体积，按声明参考条件归一化至一台合格变压器
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_utility_records`
- 来源：

###### 清洗或试验用工艺用水（`process_water`）

仅当水为零件清洗、泄漏试验或其他已识别操作跨入场址边界时记录；冷却水如跨越边界须另设一行。

- 选定流：工艺用水 `94a04f7e-2d5c-41f0-b182-d54a3b373a02`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg；单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：计量或批次记录的所含操作工艺水消耗质量，按一台合格变压器归一化
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water_chemical_records`
- 来源：

###### 碱洗用氢氧化钠（`sodium_hydroxide`）

仅碱性清洗槽消耗氢氧化钠时记录。报告干基 NaOH 当量质量，并另行披露供应溶液浓度。

- 选定流：氢氧化钠 `e0abcced-0611-4c24-9290-5a2c5a0c4169`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg；单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：供应产品质量乘以有记录浓度，得到干基 NaOH 当量质量，按一台合格变压器归一化
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_water_chemical_records`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 验收合格的变压器成品（`transformer_product`）

记录完成出厂试验及通过验收所需返工后的合格参考产品；不合格产品不得计为参考输出。

产出计量　一台通过验收并完成出厂试验的变压器。

- 选定流：变压器 `734249ea-34e6-471b-a05a-f5b26b818167`
- 流属性/单位：数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：通用（`generic`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_product_acceptance`
- 来源：

##### 废物流

###### 生产后工业钢废料（`post_industrial_steel_scrap`）

记录作为生产后工业钢废料离场的含铁边角料和不合格钢制件，不得并入铜、铝、油或混合危险残余。

- 选定流：工业后钢废料 `c143745d-be4f-4d8f-b403-2dcbfe685349`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg；单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：称重出货质量加可归属于合格变压器的已记录库存变化
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste_records`
- 来源：

###### 铜绕组废料（`copper_scrap`）

记录作为废铜离场的铜边角料和不合格铜绕组材料；受污染或混合金属废物须分开记录。

- 选定流：废铜 `4fbbb5f1-560a-4052-ba0c-652c5dfc282e`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg；单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：称重出货质量加可归属于合格变压器的已记录库存变化
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste_records`
- 来源：

###### 铝绕组废料（`aluminum_scrap`）

仅铝导体路线适用时记录铝边角料和不合格铝绕组材料；受污染或混合金属废物须分开记录。

- 选定流：铝废料 `96c5f842-ea53-419b-b1cd-c02c479efb45`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg；单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：称重出货质量加可归属于合格变压器的已记录库存变化
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste_records`
- 来源：

###### 废变压器绝缘油（`waste_transformer_insulating_oil`）

记录离场处理的不合格、泄漏、排出或其他废弃矿物型变压器绝缘油；不得使用通用废润滑油身份或与水性清洗废液合并。

- 选定流：废变压器绝缘油
- 流属性/单位：质量 / kg
- 数量规则：称重或由体积换算质量的离场数量，归属于一台合格液浸式变压器，并记录密度与参考条件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste_records`
- 来源：

##### 基本流

###### 场址内天然气燃烧产生的直接化石源二氧化碳（`fossil_carbon_dioxide`）

仅场址内发生天然气燃烧时，记录从前景场址直接排放至空气的化石源二氧化碳；外购电力、燃料或材料的上游排放保留在上游数据集中。

- 选定流：二氧化碳（化石源） `08a91e70-3ddc-11dd-923d-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg；单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：所含天然气燃烧可归属的直接实测场址排放，按一台合格变压器归一化；如采用计算值，使用前须增加经审查规则和因子来源
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_direct_emissions`
- 来源：

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_subdivision_first` | 共用制造操作 | 通过产品专用物料清单、批次记录、试验记录和分表计量避免分配；记录允许时细分生产单元或时间段。 |  |
| `allocation_causal_shared_inputs` | 剩余共用公用工程与耗材 | 无法细分时采用反映消耗的设备时间、烘箱占用、试验时长或实测产量等有记录因果驱动因素；披露驱动因素并检验合理替代方案。 |  |
| `allocation_scrap_no_credit` | 废料与废物输出 | 将废料和废物作为工厂大门处物理输出报告；不得从前景清单中扣除避免原生材料负担或回收信用。 |  |
| `allocation_rework_and_rejects` | 返工与不合格品 | 使用同一生产期记录，将返工投入及不合格品材料和能源负担归属于合格输出；不得将不合格变压器计为参考输出。 |  |

## 8. 前景数据采集、计算与质量规则

将归属总量除以相同申报配置的合格单元数。已按此基准计量的交换量不再折算。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_material_balance` | `transformer_manufacturing` | 材料与采购分总成输入 | 采购、仓库领用、退料、库存及物料清单记录 | 材料身份；供应商；批次；接收质量；领用质量；未用退料；期初与期末库存；产品序列号或批次；路线适用性 | 将采购与仓储记录同产品专用物料清单及生产订单核对。净输入等于接收量加期初库存，减退料、期末库存和已记录转移量；按合格产品归一化 | kg | 每次收货及每份生产订单 | 有代表性的连续生产期，通常至少 12 个月，除非另有论证 | 声明场址内所有纳入建筑和仓库 | 每个参考流 | 校准秤记录；发票；材料证书；库存核对；物料清单版本 |
| `cp_utility_records` | `transformer_manufacturing` | 电力、天然气和工业氧气输入 | 仪表、发票及气瓶交付记录 | 仪表编号；起止读数；能量或气体数量；参考条件；交付数量；工艺区域；生产期；分配驱动因素 | 优先采用工艺或生产区域分表，并与场址发票及交付记录核对。扣除排除负荷，采用有记录因果分配，并除以合格变压器数量 | 电力 MJ；气体 m3 | 仪表周期或每次交付，按月汇总 | 与合格产品输出相同生产期 | 所有纳入生产与试验计量点 | 每个参考流 | 仪表校准；发票核对；计量点图；排除负荷日志 |
| `cp_water_chemical_records` | `transformer_manufacturing` | 工艺用水与氢氧化钠输入 | 水表、配槽及化学品领用记录 | 水体积或质量；化学品质量；NaOH 浓度；配槽；槽液处置；生产订单；密度换算 | 读取仪表和清洗槽记录；由供应产品质量和浓度计算干基 NaOH 当量。汇总净输入，记录回用与库存变化，并按合格产品归一化 | kg | 每批或计量周期，按月汇总 | 与合格产品输出相同生产期 | 纳入的清洗与试验操作 | 每个参考流 | 仪表校准；浓度证书；批次表；库存核对 |
| `cp_product_acceptance` | `transformer_manufacturing` | 合格变压器输出 | 生产订单及出厂验收试验记录 | 序列号；型号；验收状态；额定容量；电压；频率；相数；损耗；阻抗；绝缘与冷却系统；总质量；附件 | 仅计数具有完整验收记录的产品，并关联至产品配置 | Item(s) 和 kg | 每台 | 与清单记录相同生产期 | 声明工厂和试验区 | 计数合格产品，保留产品级限定信息；清单归一化至一台合格产品 | 签署验收记录；校准试验设备；称重记录；配置发布文件 |
| `cp_waste_records` | `transformer_manufacturing` | 钢、铜、铝及废绝缘油输出 | 废物容器、称重、出货、库存及处理记录 | 废物身份；来源操作；容器；毛重与皮重；库存变化；出货日期；去向；处理路线 | 称量每次出货或容器，并核对期初与期末废物库存。净废物等于出货量加期末库存，减期初库存及已记录转入量；按来源分配并归一化 | kg | 每个容器或每次出货，按月汇总 | 与合格产品输出相同生产期 | 所有纳入生产与废物储存区域 | 每个参考流 | 秤校准；废物联单；承运方收据；库存核对；照片或污染分类 |
| `cp_direct_emissions` | `transformer_manufacturing` | 直接化石源二氧化碳输出 | 烟道或排气实测记录 | 排放源编号；耗燃料操作；浓度；流量；采样时长；运行小时；化石源归属；生产期 | 使用覆盖所含燃烧的校准直接测量；计算值须另有经审查规则及因子来源。对实测质量随运行时间积分，采用有记录生产分配，并按合格产品归一化 | kg | 按监测系统对每次试验或连续区间记录 | 与生产相符的代表性运行期 | 每个纳入燃烧源 | 每个参考流 | 校准；采样报告；运行日志；排放源清单；化石来源证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_normalize_per_transformer` | 所有前景交换 | 归一化数量等于归属于产品配置的净交换量除以记录覆盖的合格变压器数量。 | 净交换量；合格变压器数量 | 每 1 台合格变压器的交换量 |  |
| `calc_electricity_conversion` | 以 kWh 报告的电力 | 电能（MJ）等于电表 kWh 乘以 3.6；保留原始值和换算过程。 | 电表 kWh | 电力 MJ |  |
| `calc_naoh_dry_equivalent` | 氢氧化钠溶液 | 干基 NaOH 当量质量等于供应溶液质量乘以供应商认证 NaOH 质量分数。 | 溶液质量；认证 NaOH 质量分数 | kg 干基 NaOH 当量 |  |
| `calc_inventory_reconciliation` | 各材料族 | 净材料输入须与产品纳入量、同类材料废物、其他已记录损失及库存变化核对；调查并披露残差，不得归入概括性流。 | 净输入；产品纳入质量；废物质量；其他损失；库存变化 | 材料特定核对残差 |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_product_identity` | 参考产品 | 每台合格产品关联序列号或生产订单，并保留全部必需参考流限定信息。 | 产品配置、铭牌数据、验收记录及物料清单版本 |
| `dq_temporal_alignment` | 所有前景记录 | 输入、输出和合格产品采用同一代表性生产期；披露停产、调试、异常返工及短于 12 个月期间。 | 带日期的仪表、采购、库存、生产、试验及废物记录 |
| `dq_completeness` | 场址边界 | 核对采购、公用工程、产品和废物总量；披露缺失仪表、估算、排除建筑及超出最低行的实际原子流。 | 场址流图、核对工作表及签署的完整性审查 |
| `dq_variant_consistency` | 条件路线 | 按实际物料清单应用互斥或组合的铁心、导体和绝缘行；不得由类别名称推断路线。 | 物料清单、图纸、材料证书及生产流转卡 |
| `dq_source_representativeness` | 上游数据集 | 尽可能选择与材料牌号、产品状态、供应商技术、地理和期间相符的上游数据集；披露代理及敏感性。 | 供应商声明、数据集元数据及代理日志 |
| `dq_performance_metadata` | 下游解释 | 保留额定容量、电压比、频率、相数、空载与负载损耗、试验条件、阻抗、冷却与绝缘系统、参考寿命及负载曲线。 | 铭牌、型式或例行试验报告、技术规范及声明使用情景 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validation_reference_flow` | 参考产品 | 除非输出恰为一台使用所列产品、属性和单位组 UUID 的合格“变压器”，且每项必需限定信息均已填写，否则校验失败。 | `eu-power-transformers-regulation-548-2014` |
| `validation_inventory_identity` | 清单行 | 选定流合并多种材料、公用工程、废物或排放，未解决行被分配代理 UUID，或条件行缺少路线适用性时，校验失败。 |  |
| `validation_mass_reconciliation` | 各材料族 | 要求有记录的材料特定核对并调查非零残差；不得用一种材料平衡另一种材料或将残差归入“其他废物”。 |  |
| `validation_boundary_separation` | 制造能源与排放 | 若将使用阶段变压器损耗，或外购电力、燃料、材料的上游排放计为工厂直接交换，则校验失败。 | `ec-transformer-impact-assessment-2014` |
| `validation_bilingual_identity` | 本地化流显示 | 要求两种语言的行 ID、UUID 和受控值完全一致，并要求每个带 UUID 的流使用天工直读的准确中文 baseName。 |  |
| `validation_unresolved_evidence` | 发布就绪性 | 四项未解决流 UUID 及每项未解决外部范围证据需求均为发布前审查阻断项，但候选状态下保留前景采集要求。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一台通过验收的电力变压器的产品特定工厂大门前景制造数据集 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 当设计、额定参数、技术、地理、期间和边界匹配时用于供应商特定或代表性变压器制造产品系统，并连接至单独建模的下游阶段 |
| excluded_use | 在额定参数、损耗、负载、寿命及下游情景不兼容时直接比较效率或全生命周期影响；表征静止式变流器、电感器、零件、变电站或来料加工服务 |
| required_metadata | 规范 PCR id；产品及 UUID 身份；全部参考流限定信息；场址与生产期；物料清单版本；路线适用性；采集协议；分配驱动因素；合格产品数量；总质量；上游数据集；排除项及未解决证据 |
| required_quality_disclosure | 时间与场址覆盖；仪表和秤校准；记录完整性；材料核对残差；数据缺口与估算；上游代理数据集；条件行；库存变化；废料去向；直接排放测量覆盖；不确定性及审查状态 |
| update_trigger | 设计、额定容量系列、铁心或导体技术、绝缘或冷却系统、工厂或生产线、物料清单、能源供应、清洗或表面处理路线、分配驱动、上游数据集、性能规范或证据发生实质变化 |

## 11. 数据源

| 来源 id | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| `un-cpc-3-0-structure-2025` | 数据集（`dataset`） | 联合国统计司，CPC Version 3.0 Structure，2025-06-30，https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Structure_30Jun2025.csv，检索日期 2026-09-04 | CPC 46121 官方产品分类身份及相邻 CPC 产品排除范围 |
| `eu-power-transformers-regulation-548-2014` | 标准（`standard`） | 欧盟委员会，Commission Regulation (EU) No 548/2014 of 21 May 2014，https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32014R0548，检索日期 2026-09-04 | 电力变压器定义；额定容量、电压、频率、液浸式与干式限定信息；性能披露背景 |
| `ec-transformer-impact-assessment-2014` | 官方指南（`official_guidance`） | 欧盟委员会，Commission Staff Working Document Impact Assessment，SWD(2014) 162，https://ec.europa.eu/smart-regulation/impact/ia_carried_out/docs/ia_2014/swd_2014_0162_en.pdf，检索日期 2026-09-04 | 变压器变型与生命周期背景；磁性钢、铜或铝、树脂和油；出厂损耗试验及下游阶段分离 |
| `gbt-1094-1-2013` | 标准（`standard`） | 国家市场监督管理总局、国家标准化管理委员会，GB/T 1094.1-2013《电力变压器 第1部分：总则》，https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=C3539A02733314553221D30BB7A2A0DF，检索日期 2026-09-04 | 专业中文产品名称“电力变压器”及术语对齐 |
