---
pcr_id: pcr.community-social-and-personal-services.other-services.cosmetic-treatment-manicuring-and-pedicuring-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 美甲店双手自然甲传统甲油美甲服务

## 1. 范围与适用性

适用于美甲店为一位顾客修整双手自然指甲，依次涂布传统溶剂型底油、色漆及面油的美容服务。甲油在环境空气中自然干燥，无需灯照固化，按记录移交时达到约定的干燥或稳定程度。商业美甲服务示例包含锉磨、抛光、甲缘护理和依次涂布底油、色漆、面油。按产品记录实际涂布遍数及净耗用量，包含重复涂布和纠正用量。制造商说明甲油属溶剂型且无需灯照固化。双手服务、实际移交及表面要求由本方法界定，相关时长采用实测，不移用发布实例。（unsd-manicure-cpc、paint-nails-classic、opi-conventional-lacquer）

纳入服务专属卫生、工位使用与清洁、可归属的局部或房间通风、合格同次旧传统甲油卸除，以及美甲店边界内的准备废物和空气释放。排除凝胶、UV/LED 固化、丙烯酸及延长甲、足部护理、替代自然干燥的强化干燥技术、临床治疗、独立购买的美容商品及卸甲、饮品、顾客出行和后续居家护理。相容返工资源仍保留，不另计新的预约。（paint-nails-classic、epa-salon-physical-flows、hse-salon-ventilation）

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.cosmetic-treatment-manicuring-and-pedicuring-services |
| classification_refs | CPC 3.0 `97220` 美容护理、美甲及足部护理服务（范围较窄）。 |
| covered_products | 美甲店完成的双手自然甲美容服务，以传统溶剂型甲油自然干燥作表面涂饰。 |
| excluded_products | 凝胶、人工甲和延长甲、足部护理、医疗或治疗、独立卸甲及零售商品。 |
| representative_product | 一位顾客双手自然甲的一次获接受传统甲油美甲。 |
| production_route | 准备工位及自然甲并进行卫生准备；锉磨抛光；美容性甲缘护理；依次涂布底油、色漆及面油；自然干燥；移交及完成归属重置。 |
| market_state | 顾客在店内接受双手服务，并达到约定的实际表面及移交条件。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一位顾客双手自然指甲在美甲店实际完成的一次美容服务，以传统甲油自然干燥完成涂饰。 |
| How much | 双手服务计一件。单个指甲、涂层、时段、先前预约或包含在内的纠正涂布均不计产出。 |
| How well | 采用约定甲形、涂层覆盖及表面质量，并核实移交时实际稳定性。记录有关剔除或无法覆盖的指甲；中止或失败的服务不合格，除非在声明范围内完成合格双手服务。不采用默认表面耐用期、干燥时长或化学配方。 |
| How long or cycle | 从可归属的工位准备及实际自然甲预处理，到已干燥或已够稳定的表面完成并获接受移交，包含归属重置及服务材料和废物处理。与另一预约重叠的干燥按任务和负荷只计一次。 |
| reference_flow_link | `completed_natural_nail_manicure` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的双手自然甲传统甲油自然干燥美甲服务 |
| 参考流属性 | 件数（01846770-4cfe-4a25-8ad9-919d8d378345） |
| 参考单位组 | 件数单位组（5beb6eed-33a9-47b8-9ede-1dfe8f679159） |
| 参考单位 | 件 |
| 必需限定信息 | 美甲店、实际到访及运营期间; 双手自然甲覆盖及新表面; 传统溶剂型底油、色漆、面油产品及批次、实际涂布遍数和耗用量; 有据空气干燥条件及实际完成移交; 同次卸甲或返工范围及旧涂层类型; 水能、通风及人员或清洁覆盖; 物质释放与废物去向的边界及不确定性。 |

同次卸甲仅在核实为传统甲油且作为该次已交付美甲的准备步骤时纳入。记录实用产品、数量，并分辨其时长、空气释放及收集废物。单独预约、事后或居家卸甲，以及凝胶或人工甲的卸除均在路线外。合格移交前的纠正改变原订单清单，但不新增参考产出。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_items | 合格美甲及实用用品 | 件数 | 件 | 每次已完成且获接受的双手服务计一次。一次性工具及擦拭片按实领和实废件数追踪，需要时用匹配实测单件质量换算。 |
| m_wet_mass | 涂料、卸甲液、甲缘油、卫生用品与废物 | 质量 | kg | 各已识别配方采用实发净质量。体积换算质量时采用实测或核对匹配批次在相应温度下的密度。干膜、残留载体、分流废物和释放分别追踪。 |
| m_utilities | 电力及公用水 | 按载体分列能量或体积 | kWh 或 m³ | 照明、通风及卫生装置采用实际匹配表计，或实测负载与工况。尽可能用独立支路计洗手或工具用水及排出路线。核实实际供热供水系统，并在适用时分列。 |
| m_speciation | 物种释放、随服务交付的甲膜与废物去向 | 按实际化学物和受体分列质量 | kg | 依据实际配方与服务期间物种测量或可靠的产品专属有界平衡确定身份及环境区室。室内浓度并非排放质量；相关时在可归属运行与干燥时间窗实测边界传输。不明质量或组分明确列为不确定性。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际运行的美容美甲工位，具界定的双手自然甲委托、实用传统涂料、用品、房间设置及干燥方式。 |
| starting_condition_role | 无论单项服务或实测运营组，均纳入实际工位备勤、可归属卫生及日常重置。 |
| product_classification_scope | CPC 97220 内的双手店内传统自然干燥美容美甲，为范围较窄路线。 |
| recursive_input_rule | 按相符边界关联实物耗材、公用设施、适当资产份额、归属的过滤或下游处理及采购服务，各计一次。 |
| upstream_dataset_requirement | 匹配实物产品配方、批次或安全数据表，公用设施地域及负荷，工具和滤件清单覆盖，以及按有据实物去向的废物和空气区室。 |
| disclosure | 区分产品成分和实测释放。披露甲膜残留、空气路线及开放或捕集控制、废物和清洁及附属作业范围、实测与有界份额及未核成分。 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| b_onsite_service | 工位、顾客与工具 | 纳入归属准备、服务与重置，含自然甲及甲缘作业、卫生、锉具、支持用水或照明、实际干燥和接受前的必要重做。润肤品或干燥辅助仅在实供且属约定自然空气干燥路线时纳入，按独立产品或作业披露。房间辅助服务仅按实物归属纳入。 | paint-nails-classic; opi-conventional-lacquer; epa-salon-physical-flows; hse-salon-ventilation |
| b_remover | 既有涂层及额外卸甲 | 同次约定服务实际含传统甲油卸除时，实测卸甲液、擦片、时长、蒸气及废物。既有涂层过去的涂布及制造不重计；带入旧甲膜是可识别的物质平衡项，新处理废物归纳入的卸甲。分开的事后卸甲预约及无关护理和产出置于界外。 | paint-nails-classic; opi-conventional-lacquer; epa-salon-physical-flows |
| b_release | 实际空气跨界与收集 | 纳入可追溯的从建模室内服务边界到环境的净释放及实有捕获或收集流。区分室外排风、被动交换及循环。仅将溶剂污染转移室外的抽排不代表去除；吸附份额及后续处置只计一次。记录未明存货或释放，不将其改作未经核实的基本流。 | epa-salon-physical-flows; opi-base-coat-sds; hse-salon-ventilation |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare_manicure | 准备双手、工具与工位 | required | 自然甲及约定服务的准备，若卸甲明确属该次任务则纳入。 | foreground_production | 每完成服务归属的准备交换。 |
| apply_dry_and_reset | 涂布并自然干燥甲油及工位收尾 | required | 依次涂布传统底油、色漆及面油。按产品记录实际涂布遍数及净耗用量，自然干燥，记录移交并分列相关释放和废物去向。 | foreground_production | `completed_natural_nail_manicure` |

按身份与路线采集实物流。代表性卡不预设品牌、涂层成分、通风滤件、废物分类或实用丙酮。其他配方或化学组分、排放区室、废物去向、水能和配件材料仅在观测有据时分列。要求化学明确的 VOC 组分，或明列未核缺口，不用总 VOC 替代已命名化合物。

### 过程：准备双手、工具与工位（`prepare_manicure`）

#### 输入

##### 产品流

###### 手部及工具卫生用购入饮用水（`mani_hygiene_water`）

区分顾客手部、工具及归属会后重置的实际卫生进水。不预设泡手。温水制备及回收纳入实测公用投入，不再加作水量。

- 选定流：手部及工具卫生用购入饮用水
- 流属性/单位：体积 / m³
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_hygiene_water`
- 来源：paint-nails-classic; hse-salon-ventilation

###### 液体洗手皂液（`mani_hand_soap`）

对实供洗手皂液记录匹配的商品质量及服务与重置份额。不同配方及其他清洁和消毒产品分开。关联包装供应仅计一次。

- 选定流：液体洗手皂液
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_hand_soap`
- 来源：hse-salon-ventilation

###### 指甲工具使用的商品液体消毒剂（`mani_tool_disinfectant`）

核实实际商品、实物浓度和归属清洁或卫生的外购净质量。现场稀释时只计一次购入的浓缩品，所用水分列。记录实耗、剩余、回收及排出量，不推定具名门店的卫生要求。

- 选定流：指甲工具使用的商品液体消毒剂
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_tool_disinfectant`
- 来源：paint-nails-classic; hse-salon-ventilation

###### 一次性指甲磨锉（`mani_disposable_file`）

计服务实耗磨锉及相关准备报废。可复用磨锉或另供可换磨料的，采用其独立已核身份及匹配有效使用或一次性边界。不可假设每客耗锉量。

- 选定流：一次性指甲磨锉
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_disposable_file`
- 来源：paint-nails-classic; epa-salon-physical-flows

###### 可复用不锈钢甲缘钳（`mani_reusable_nipper`）

实际采用可复用甲缘钳护理时使用核实商品。按全部归属用途分配安装及更换工具。抛光具、其他工具或异材工具用单独匹配品一次，不重复列入同一商品。实际清洁未由其他供应范围覆盖时单独关联负荷。

- 选定流：可复用不锈钢甲缘钳
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_reusable_nipper`
- 来源：paint-nails-classic; hse-salon-ventilation

###### 美甲一次性干棉片（`mani_prep_cotton`）

记录准备及合格卸甲实际耗用的干棉片，在加入液体或附着旧甲膜前计量。异材片或预浸一次性用品按其有据商品和实际内容记；内含液不得重列。

- 选定流：美甲一次性干棉片
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_prep_cotton`
- 来源：opi-conventional-lacquer; epa-salon-physical-flows

###### 美容甲缘护理油（`mani_cuticle_oil`）

实测顾客使用的甲缘护理油取量。实例供应护理油，未给出质量、成分或其他预处理产品。实际独立提供的相关产品单列。

- 选定流：美容甲缘护理油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_cuticle_oil`
- 来源：paint-nails-classic

###### 丙酮基商品传统甲油卸除液（`mani_remover`）

仅在同次卸甲纳入且实际核实为丙酮基时用。记商品配制品，不把液体体积当纯丙酮。采用实测量和匹配成分或安全数据，以及实际干燥、擦片及空气数据。如用其他卸甲剂，该用量以实有独立配方替换本卡。

- 选定流：丙酮基商品传统甲油卸除液
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_remover`
- 来源：opi-conventional-lacquer; epa-salon-physical-flows; hse-salon-ventilation

### 过程：涂布并自然干燥甲油及工位收尾（`apply_dry_and_reset`）

#### 输入

##### 产品流

###### 传统溶剂型透明底油（`mani_clear_base`）

实测净取量或瓶质量减量并查明确切涂料身份。区分退库、施工膜、纠正及留存挥发载体。匹配安全数据表作身份凭据而非实测分配。

- 选定流：传统溶剂型透明底油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_clear_base`
- 来源：paint-nails-classic; opi-conventional-lacquer; opi-base-coat-sds

###### 传统溶剂型有颜料色漆（`mani_colour_lacquer`）

按实际色漆商品及涂布称取量，含有据纠正、供应损失、捕集洒漏。必要时按实际配方分列其他颜色。不把底油成分套用于色漆。

- 选定流：传统溶剂型有颜料色漆
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_colour_lacquer`
- 来源：paint-nails-classic; opi-conventional-lacquer

###### 传统溶剂型透明面油（`mani_clear_top`）

使用时按实际透明面油净质量和其配方或所记缺口建模。与色漆和底油分开计。无预设持久期或受控固化。

- 选定流：传统溶剂型透明面油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_clear_top`
- 来源：paint-nails-classic; opi-conventional-lacquer

###### 美甲工位与通风用购入电网电力（`mani_station_electricity`）

实测计准备、涂布、干燥、重置及有据后运行的工位照明、局部抽排、室内送排风、工具清洁及可分配温控或空气处理。区分机械捕集、共用温控或补风及运行状态。共用按同期服务和有据送风支路、风量或占用分配。本路线无灯固化电耗。

- 选定流：美甲工位与通风用购入电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_station_electricity`
- 来源：epa-salon-physical-flows; hse-salon-ventilation

###### 美甲店局部蒸气处理用活性炭滤筒（`mani_carbon_filter`）

仅在确有核实活性炭滤筒时，以核实运行或传输份额分摊实际使用寿命。炭载体只证明有捕集设备，不能证明效率或实际 VOC 留量。独立记录实测或另有据负载质量及终去向。

- 选定流：美甲店局部蒸气处理用活性炭滤筒
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_carbon_filter`
- 来源：epa-salon-physical-flows; hse-salon-ventilation

#### 输出

##### 产品流

###### 已完成的双手自然甲传统甲油自然干燥美甲服务（`completed_natural_nail_manicure`）

按双手自然甲在店内实际完成且声明自然干燥表面获接受移交计一件。不发布顾客身份或私密凭证。随顾客指甲带出的甲膜是服务物质平衡一部分，不另作商品产出。

- 选定流：已完成的双手自然甲传统甲油自然干燥美甲服务
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_completed_natural_nail_manicure`
- 来源：unsd-manicure-cpc; paint-nails-classic; opi-conventional-lacquer

##### 废物流

###### 美甲店洗手及工具卫生废水（`mani_hygiene_wastewater`）

记录实际移交至有据接收路线的卫生废水。按实测或进水用水平衡纳入留存量、外送水、分收化学液及损失。不得假定擦片溶剂残留或特意分收的液体进入排水。

- 选定流：美甲店洗手及工具卫生废水
- 流属性/单位：体积 / m³
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_hygiene_wastewater`
- 来源：epa-salon-physical-flows; hse-salon-ventilation

###### 收集的含溶剂或甲油残留棉片（`mani_solvent_wipes_waste`）

实测单独收集的含可识别湿态残留棉片，扣除容器，核实处置或移交。擦片弃置前已挥发后剩余者计留存，销毁或其他处置份额分开。若以混合材料收集，则按实测组成关联一匹配流且不重叠。

- 选定流：收集的含溶剂或甲油残留棉片
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_solvent_wipes_waste`
- 来源：opi-conventional-lacquer; epa-salon-physical-flows

###### 收集的自然甲锉屑及磨尘（`mani_filings_waste`）

称量服务中实际分收的自然甲或磨料屑尘。若已混在单一滤件、擦布或市政固废中，不把干质量又列为同一路处理的单独废物投入。实测向外排出颗粒按实际组分、粒径及受体区分，不假定颗粒比例。

- 选定流：收集的自然甲锉屑及磨尘
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_filings_waste`
- 来源：paint-nails-classic; epa-salon-physical-flows; hse-salon-ventilation

###### 废弃含溶剂活性炭滤筒（`mani_spent_carbon_waste`）

确有捕集装备时，在有据更换及去向条件下计分收废介质质量。区分实际捕集物和基材；同一炭载负荷不叠加现场空气排放或重复下游处理。核查移交前是否有脱附排出。

- 选定流：废弃含溶剂活性炭滤筒
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_spent_carbon_waste`
- 来源：epa-salon-physical-flows; hse-salon-ventilation

##### 基本流

###### 实际美甲作业向空气排放乙酸乙酯（`mani_ethyl_acetate_air`）

使用实际美甲店空气边界外排该化学物净质量，含有据排风或其他释放。须核实产品含乙酸乙酯，并采用实测或化学平衡约束下的有据分配。排除甲膜残留、已捕集或外送废物质量。选择适用实际空气环境区室。

- 选定流：乙酸乙酯，向空气排放
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_ethyl_acetate_air`
- 来源：epa-salon-physical-flows; opi-base-coat-sds; hse-salon-ventilation

###### 实际美甲作业向空气排放丙酮（`mani_acetone_air`）

仅用于独立核实为实际纳入配方中的丙酮，适用时包括实用卸甲液。报向核实空气区室的净释放质量，其他路线及留存单列平衡。商品成分标签不提供空气释放量。

- 选定流：丙酮，向空气排放
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_mani_acetone_air`
- 来源：opi-conventional-lacquer; epa-salon-physical-flows; hse-salon-ventilation

## 7. 分配与共产品处理

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct | 服务耗材、准备、空气及重置 | 优先直接归属可辨识瓶料、卸甲剂、擦片、卫生介质及表计电路或风路。实际工位占用、服务所需等候与备勤、无固化灯等干、重置及实测后运行按服务归属。不能仅用销售总额或预约分配资源。 | paint-nails-classic; opi-conventional-lacquer; epa-salon-physical-flows; hse-salon-ventilation |
| a_space | 共用房间通风、处理与卫生支持 | 将专属局部排风与房间共用送回风及另购温控或清洁服务分开。表计风机及温控负荷按实测使用、运行及服务气流份额或相容有据的因果面积时间代理分配。受益者涵盖全部其他护理和预约。相关服务承担房间备勤，并披露实际风量、体积或热量未核变化。 | epa-salon-physical-flows; hse-salon-ventilation |
| a_life_coverage | 工具、工位硬件、处理设备和滤件 | 每项可复用工具或通风资产以服务归属使用量或容量时间占其相容全用户寿命份额计。含以往及剩余使用、替换及实际下游覆盖，退役累计份额对账为一，追踪未来剩余不确定性。采用匹配实测供应套餐并补未覆盖，或以互斥组件完成实物重建。零售或承包费总额不能作交换量。 | paint-nails-classic; epa-salon-physical-flows; hse-salon-ventilation |
| a_failed | 返工、后续闭合及不相容服务 | 同次未完成服务的准备、重复涂层或清理归该次。未结到访及物料收集可追溯结转至核实闭合；移交后归属重置和实废只计一次。仅当常规服务总体有因果证据时，归永久终止作业未回收负荷到可比完成组。否则单列披露。另约卸甲及其他护理分别核算活动，不计额外合格美甲产出。 | paint-nails-classic; opi-conventional-lacquer; epa-salon-physical-flows |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_mani_hygiene_water | prepare_manicure | mani_hygiene_water | 可追溯订单或供应商记录 | 水源、仪表及时间窗、手部或工具及无关份额、所服务作业、循环和实际热水来源 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | m³ | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_hand_soap | prepare_manicure | mani_hand_soap | 可追溯订单或供应商记录 | 产品与批号、分配器进料及期末平衡或实测取量、合格作业及实际排水去向 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_tool_disinfectant | prepare_manicure | mani_tool_disinfectant | 可追溯订单或供应商记录 | 产品标签、浓度、批次与场址作业记录、期初期末在用量、稀释及终去向 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_disposable_file | prepare_manicure | mani_disposable_file | 可追溯订单或供应商记录 | 领用形态及包装状态、实际用锉工序、存货及处置计数、复用或单次 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_reusable_nipper | prepare_manicure | mani_reusable_nipper | 可追溯订单或供应商记录 | 商品型号或材料、在用件数、实际复用维护、期间存货及工具寿命记录 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_prep_cotton | prepare_manicure | mani_prep_cotton | 可追溯订单或供应商记录 | 辅材类型、数量与原质量、湿或干状态、活动及实际收集去向 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_cuticle_oil | prepare_manicure | mani_cuticle_oil | 可追溯订单或供应商记录 | 产品及瓶前后质量或校准剂量、实际用量和残留 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_remover | prepare_manicure | mani_remover | 可追溯订单或供应商记录 | 凭单、确切品项与批次、取量前后质量或密度、旧涂层和擦片重量、时长接触与排放状态 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_clear_base | apply_dry_and_reset | mani_clear_base | 可追溯订单或供应商记录 | 实际品项和批次、含纠正在内的涂布遍数、前后称量、配方版本、相关份额及未核成分 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_colour_lacquer | apply_dry_and_reset | mani_colour_lacquer | 可追溯订单或供应商记录 | 实有色号、品项及批次、含纠正在内的涂布遍数、实测取量与纠正量、材料文件及去向 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_clear_top | apply_dry_and_reset | mani_clear_top | 可追溯订单或供应商记录 | 实际品项、批次与方法、含纠正在内的涂布遍数、实测取量、成分匹配与废物 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_station_electricity | apply_dry_and_reset | mani_station_electricity | 时段电表或匹配设备状态 | 回路和期间、当地表计 kWh 或适当实测功率与时间、排风状态及其支路或服务区、同期其他服务 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_carbon_filter | apply_dry_and_reset | mani_carbon_filter | 可追溯订单或供应商记录 | 实有滤筒、介质类别、实测使用及服务风量、运行和更换周期、有据检测与处理 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_completed_natural_nail_manicure | apply_dry_and_reset | completed_natural_nail_manicure | 可追溯订单或供应商记录 | 不透明订单及到访码、双手及自然甲状况、涂布路线、实际范围和获接受完成情况、纠正或卸甲标志 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_hygiene_wastewater | apply_dry_and_reset | mani_hygiene_wastewater | 可追溯订单或供应商记录 | 出口或匹配进水量、净残余和其他去向、接收方及处理覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | m³ | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_solvent_wipes_waste | apply_dry_and_reset | mani_solvent_wipes_waste | 可追溯订单或供应商记录 | 棉片和残余观测质量、皮重及时间、配方和化学物转移、废物类别及实际授权去向 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_filings_waste | apply_dry_and_reset | mani_filings_waste | 可追溯订单或供应商记录 | 收集点、皮重与干质量、混合物构成、观测空气支路及未明份额、接收路线 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_spent_carbon_waste | apply_dry_and_reset | mani_spent_carbon_waste | 可追溯订单或供应商记录 | 已核介质类型、皮重与负载质量、捕集测试或平衡、换件日期及处理 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_ethyl_acetate_air | apply_dry_and_reset | mani_ethyl_acetate_air | 可追溯订单或供应商记录 | CAS 141-78-6、源配方与数量、时窗配对浓度风量、背景、释放捕集与残留分配 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_mani_acetone_air | apply_dry_and_reset | mani_acetone_air | 可追溯订单或供应商记录 | CAS 67-64-1、批次与实测物耗、实际通风或逸散转移、捕集留存及末端处理 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_close | 已完成双手护理的分母 | 关联唯一实际到访、双手范围、传统自然干燥产品及约定条件与获接受移交。医疗护理及仅一手即中止的作业排除。合格到访各计一次，追踪期初未结加本期新发生减期末未结一次归入已成或失败组；未闭合归属重置及处理关联原组。实物分摊遵循实际活动期间及组，即使处理较晚。 | cp_completed_natural_nail_manicure、预约及观测完成、接受凭证、未结及清理或处理台账 | 为正的合格双手已完成服务数 | unsd-manicure-cpc; paint-nails-classic; opi-conventional-lacquer |
| c_coating_balance | 涂料、卸甲剂、既有甲膜及废物总平衡 | 扣除退库后平衡可归属底油、色漆、面油及所用护理或卸除液净取量；仅为物质平衡将移除旧甲膜列带入物。与交付干膜和残留载体、含交接时留存溶剂的收集净废物、实有释放或排出、存储变动及已解释损失对账。以瓶减量测定时，不重计存货挥发。要求配对测量或有据情景并报告实质未闭合差。 | cp_mani_clear_base、cp_mani_colour_lacquer、cp_mani_clear_top、cp_mani_remover、甲膜去向观测和平衡瓶或槽记录 | 按工序及实物去向记录实有配方质量和物料分配 | paint-nails-classic; opi-conventional-lacquer; epa-salon-physical-flows; opi-base-coat-sds |
| c_species | 已识别空气溶剂及其他损失 | 用匹配的组分浓度、实有出入风体积或流量与时长对观察窗积分求向外净组分质量。若向外净结果仍含独立实测的非服务净背景，应扣一次，并与甲膜及室内存量、吸附、擦片转移、废水及其他实测或有据损失合闭。也可用已核配方实耗和其他路线约束排放，不将全部溶剂归为空气。进出、再循环及炭载残留互不重叠。记录抽样、单位、未匹配组分和剩余排放及不确定性。空气排放不叠加同一吸附或带废物份额。 | cp_mani_ethyl_acetate_air、cp_mani_acetone_air、换气及过滤测试、实际产品文件及场址边界实测净释放 | 按实际受体列净组分质量，捕集或废物质量另计 | epa-salon-physical-flows; opi-base-coat-sds; hse-salon-ventilation |
| c_meter | 公用投入、废物去向及共用负荷 | 电力使用表计区间差，或各实测状态功率乘观测时长，不能再叠加同一总表负荷。对账准备、涂布、干燥、同时占用及清理工况。卫生用水采用实测量或追踪实际出口及捕集溶液的有据水平衡。实际覆盖的下游处理采用观测分流的干湿物，并按实测重叠匹配各额外外购服务。 | cp_mani_station_electricity、cp_mani_hygiene_water、cp_mani_hygiene_wastewater、cp_mani_spent_carbon_waste 及实际废物交接 | 不重复的归属 kWh、m³ 及处理去向实物量 | epa-salon-physical-flows; hse-salon-ventilation |
| c_normalize | 每项归属交换 | 完成材料与服务活动对账并核实路线相容后，每项归属数量仅除一次同组符合获接受条件的双手服务件数。保留分离的失败订单组、单独购买的卸甲或无关房间负荷。没有核实为正的合格产出则不出单次结果。 | 匹配已闭合数量及合格服务计数、转移废物与异常、签核或观测完成 | 每参考流的归属清单 | unsd-manicure-cpc; paint-nails-classic; opi-conventional-lacquer; epa-salon-physical-flows |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_case | 商业证据及实际到访 | 核实完成实有交易包含双手自然甲、约定末层涂布，并证明常规自然干燥表面稳定移交。实例时长和制造商耐久表述不产生质量阈值或现场参数。 | 匿名订单及实际移交与纠正观测 |
| q_form | 实际材料及化学身份 | 记录各底油、色漆、面油及选用卸甲剂品项与批次和实用卫生捕集投入。匹配安全数据表只证实成分及范围。独立报告配方缺口、实测密度及排放模型不确定性。留液和甲膜以相容状态和边界抽测。 | 供应商与批次，以及两个独立边界中匹配的释放与去向证据 |
| q_coverage | 设施、操作准备及下游去向覆盖 | 核实工位、备勤、房间送风或局部抽排负荷，记录工作日和同期服务。确认收集与实际处理覆盖，特别是用后捕集介质、擦片及卫生废水。分列清洁耗材、水与处置环节且无重复。 | 表计、风量及真实供应商或承包作业或处理凭证及不确定性 |

## 9. 校验规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| v_scope | 范围与计数 | 核查双手自然甲自然干燥护理，以及纠正后所交付表面。检验另购商品、失败到访、凝胶或延长甲、预约和单独卸甲为分项。匹配时间、产出组、纠正及废物记录。 | unsd-manicure-cpc; paint-nails-classic; opi-conventional-lacquer |
| v_fate | 物质及化学组分路径一致性 | 核查已取配方、成分及基准、干膜相对于湿态或留存、实际至室外的挥发、用后擦片或滤件的留存质量、收集及下游覆盖。记录有据排放方法及任何残留或闭合缺口。仅 SDS 范围不能确定个别化学物实际释放或分配。 | epa-salon-physical-flows; opi-base-coat-sds; hse-salon-ventilation |
| v_comparability | 公用设施、关系与报告 | 核对一致准备及干燥、实有附属和卸甲纳入范围、相配通风设施与设备全用户寿命基准、空气边界和处理途径。重要质量闭合、排放凭证或共用负荷未核时不声称量值可比。披露实测参数、模型范围及数量或身份缺口。 | paint-nails-classic; opi-conventional-lacquer; epa-salon-physical-flows; opi-base-coat-sds; hse-salon-ventilation |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 双手自然甲店内传统自然干燥美甲一次完成服务的候选单元过程。 |
| downstream_use | 可用于需美甲店实测实际服务及环境活动的相容美容服务研究。 |
| required_metadata | 场址及服务期、双手范围和品项或批次、表面及完成、实有装置或用水及空气与处理途径、选用卸甲和纠正、匹配分摊。 |
| required_quality_disclosure | 报告实测及归属量、替代或未核来源、实际排放及处置方法、用后材料覆盖，并明示未绑定项。 |
| allowed_use | 相容双手自然甲店内美容服务，采用传统甲油在环境空气中自然干燥。 |
| excluded_use | 凝胶或 UV、LED 固化、人工甲、足部护理、临床护理、单独卸甲、个人零售及后续居家卸甲。 |
| update_trigger | 核实路线或产品变更、排放或通风策略不同、卫生边界或废物受体实质变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-manicure-cpc | official_guidance | [联合国统计司，CPC 3.0 解释性说明，PDF 第532页，子类97220](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 列入手部与足部美甲并区分医疗服务。仅覆盖自然双手传统甲油服务。 |
| paint-nails-classic | literature | [Paint Nails London，Classic Manicure，服务概述](https://paintnailslondon.co.uk/treatments/classic-manicure/) | 商业示例包括修形抛光、甲缘护理及依次涂布传统底油、色漆、面油，并区分凝胶和居家卸甲。涂布遍数及耗用量取自实际服务。 |
| opi-conventional-lacquer | extension_guidance | [OPI Professional Nail Lacquer，第 1、2、4 课](https://www.opi.com/professionals/nail-lacquer) | 不需灯固化的传统溶剂甲油。亮片去除示例只说明可能的卸甲液步骤。不推定具体服务条件。 |
| epa-salon-physical-flows | official_guidance | [美国环保署，美甲店社区信息页，PDF 第1–2页，溶剂、局部排风、尘屑与废物](https://www.epa.gov/sites/default/files/2017-06/documents/nail_salons_comm_info.pdf) | 溶剂蒸气、通风、锉屑及接触化学品擦片的定性实物关系。不推定场址量、现行处置要求及捕集效率。 |
| opi-base-coat-sds | literature | [OPI Natural Nail Base Coat（美国），安全数据表 PDF 第2页 §3 成分](https://sds.opi.com/sdENG092028_-_OPI%20Nail%20Lacquer%20Natural%20Nail%20Base%20Coat_%28US%29.pdf) | 仅确定一个产品版本的可识别组分，含乙酸乙酯及乙醇。成分并非工序净释放或其他产品配方。 |
| hse-salon-ventilation | official_guidance | [英国健康与安全执行局，COSHH and beauticians，要点](https://www.hse.gov.uk/coshh/industry/beauty.htm) | 控制措施示例支持按实有任务区分溶剂处理、一般通风和局部排风。不采用通风运行时间、负荷、安全阈值或废物路线。 |
