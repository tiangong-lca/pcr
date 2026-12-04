---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.hunting-services-on-resources-owned-by-others
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 商业食品供应的野生猎物单元委托运营服务

## 1. 范围与适用性

本规则适用于供人食用的商业供应中已完成的野生猎物单元委托运营合同，用于事后编制环境清单。受托运营方代表野生动物资源权利持有人，承担一个已申报单元的全部合同运营责任，直至首个接收方验收，包括委托分包方完成的工作。已签署合同或同期形成的等效记录须识别资源权利持有人、运营方承担的完整职责、独立的获准食品接收方，以及货权和保管权的移交方式，并证明已单独支付运营服务报酬。资源权利持有人在覆盖期内继续掌握原有野生动物资源的支配权。运营方代表其履约，仅临时保管物料。接收方也可以是委托和付款方。服务结算记录和首次验收的正净质量须对应同一已完成的服务批次集合。[unsd-cpc3-2025; namibia-game-payment-2010; namibia-game-value-chain; victoria-game-receipt]

CPC 86131 涵盖有偿或按合同运营他人拥有资源的狩猎单元。本规则仅覆盖其中的商业食品供应。纳米比亚关于实际商业做法的公开资料记载，资源权利持有人与负责向独立接收方交付的受托团队分别取得报酬。该国行业价值链研究也记载食品接收企业实际委托运营团队的情况。维多利亚州政府指导独立佐证了资源管理方委托的角色与获许可食品接收设施之间的区别。只有在提交记录同时证实整个单元的运营职责时，才计入有偿运营服务。这些资料证明服务类型和角色，具体批次是否符合要求仍依据前景记录判断。[unsd-cpc3-2025; namibia-game-payment-2010; namibia-game-value-chain; victoria-game-receipt]

排除 CPC 86132 所涵盖的种群控制或扑杀辅助服务，即使物料随后由食品接收方验收。还应排除休闲狩猎向导、单项委托辅助作业、自营获取、人工养殖猎物、野生动物资源权或土地使用权的取得，以及验收后的运输和加工。资源权购买、土地付款、许可或胴体购买均不足以证明存在独立运营服务。对于混合目的合同，仅纳入能够完整识别、独立计费且可区分资源用量与物料批次的商业食品供应运营范围。[unsd-cpc3-2025; namibia-game-payment-2010; victoria-game-receipt]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.hunting-services-on-resources-owned-by-others |
| classification_refs | CPC 3.0 他人拥有资源的狩猎服务，范围较窄。见清单元数据和 unsd-cpc3-2025。 |
| covered_products | 为商业食品供应有偿运营一个已申报的完整野生猎物单元，并由独立的获准接收方首次验收。 |
| excluded_products | 种群控制或扑杀辅助、休闲向导、单项辅助、自营活动、人工养殖猎物、土地或野生动物资源权交易、验收后运输及加工。 |
| representative_product | 已验收的委托运营服务，按首个食品接收方验收的单一申报胴体类别和状态计量，采用去重后的正净质量。 |
| production_route | 完成委托运营，保留授权及服务结算记录，并与合格结项和接收方验收记录核对。 |
| market_state | 已申报范围内的有偿服务完成结项。接收方的物料验收作为独立保管权交接记录。 |

## 3. 参考流

### 功能单位

| 字段 | 值 |
| --- | --- |
| What | 代表野生动物资源权利持有人，为供人食用的商业供应完整运营一个已申报野生猎物单元的委托服务。 |
| How much | 对应 1 千克唯一计入的已验收野生猎物胴体净质量的服务。 |
| How well | 独立的获准食品接收方记录申报胴体类别及状态、身份、书面验收与净质量。合同及结算记录证明同一批次集合的约定运营服务。 |
| How long or cycle | 合同有效期内的一个已关闭核算批次集合，包含归属于本项委托运营且已有记录的失败或重复工作。 |
| reference_flow_link | contracted_wild_game_unit_operation |

### 参考流定义

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 商业食品供应的野生猎物单元委托运营服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 合同标识及已结项批次集合期间; 资源权利持有人及其有据的持续权限; 独立运营方及完整委托职责; 商业人类食用目的; 独立获准的首个接收方; 申报胴体类别与状态; 验收净质量及其称量基准; 独立已付款服务结算及资源归属; 货权与保管权及残余物去向; 缺失观测与核实限制 |

在数据集元数据、过程说明、参考流备注或等效字段中披露上述限定信息。依据匹配的接收方记录用质量度量服务产出。实体胴体作为单独的物料交接记录。在链接原生参考交换前，核实服务产品流的原生标识及其与质量属性和 kg 的兼容性。[namibia-game-payment-2010; victoria-game-receipt]

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| receiver_net_mass | contracted_wild_game_unit_operation | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 使用获准接收方核实的称量记录，按唯一批次计算已验收部分。采用记录净质量，或在同一称量基准下以毛质量减去皮重。核对批次标识、申报胴体类别与状态、验收、称量版本和保管权记录。排除包装、拒收部分、非食品分流及接收环节加工的产出质量。[namibia-game-payment-2010; victoria-game-receipt] |
| closed_cohort_mass | contracted_wild_game_unit_operation | 质量 | kg | 完成最终核对后汇总各独立验收批次的净质量，得到一个已关闭服务批次集合的正值 Q。重复收据、修订、退回或重新提交仅更新原有批次记录，不能新增有效质量。仅在职责、资源及验收记录可独立归属时，才拆分不相容的胴体状态或服务委托。否则暂缓归一化结果。 |
| record_unit_conversion | 前景观测记录 | 记录的交换属性 | 原观测单位 | 保留原始记录及单位。链接交换需要时，t 乘以 1000 换算为 kg，kWh 乘以 3.6 换算为 MJ。仅采用能够对应实际燃料和计量基准的有据密度。各交换的分子单位应与服务分母 kg 分开记录。[eu-ef-2021] |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已存在的野生猎物资源，权利持有人保留持续支配权，并有书面授权委托独立运营方为商业食品供应运营该单元。 |
| starting_condition_role | 有偿服务的申报起点和保管权背景。单独记录野生动物资源及其权利与服务报酬。 |
| product_classification_scope | 在他方控制的资源上承担完整委托运营，限于截至首次验收的单一已关闭商业食品供应范围。 |
| recursive_input_rule | 对完成同一工作的分包投入拆分为可归属记录，或作为已记录的供应环节链接一次。防止同时计入分包清单及已含相同交换的数据集。不得递归链接同一完整下游服务。 |
| upstream_dataset_requirement | 按实际类型、等级、地区和单位链接相容的物料资源数据集。说明数据覆盖、缺口和分包数据集边界。既有野生动物资源权及单纯所有权无默认上游生产代理数据。 |
| disclosure | 披露角色和授权链、申报批次集合期间、纳入判断、清单覆盖、独立结算、首个接收方验收和残余物保管权。各数据集使用编码证据标识和汇总观测。 |

### 边界规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| bd_service_gate | 委托运营及首次接收 | 从合同有据的起始授权及已完成的归属工作开始。纳入运营方和分包方的资源以及截至首个食品接收方核实验收的验收前合同物流。接收方后续运营及验收后的运输在产品边界之外。单独核对拒收流或向有据处置方的移交。 | unsd-cpc3-2025; namibia-game-payment-2010; victoria-game-receipt |
| bd_cohort | 可归属的服务清单 | 将实际可归属的所有交换对应到同一已关闭服务批次集合，包括失败或重复工作、批次拒收部分以及集合内已完成但无合格产出的工作。修正行政记录时不得重复计入资源总量。若无正的验收质量，仅单独报告活动，不给出归一化结果。 | eu-ef-2021 |
| bd_observed_environment | 环境交换及背景 | 仅在有据基准和重要性评估支持时纳入观测的资源及排放交换。对有证据且可归属服务的土地或生态变化及未确定影响分别披露。权限、验收质量或宽泛的资源背景本身不能确定土地占用量、生物多样性效应、野生动物生物质取用量或碳储量变化。 | eu-ef-2021 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| closed_operation | 截至首个接收方验收的已完成委托运营 | required | 已完成且符合要求的商业食品供应合同范围，包括运营方负责的资源及交接 | 单独列明物料保管权与废物输出的服务前景过程 | 以合格的正验收净质量为基准的 1 千克委托运营服务 |

### 过程：截至首个接收方验收的已完成委托运营（`closed_operation`）

下列条件交换行代表完成之后的观测。其他重要交换应明确其具体身份、数量、方向及适用的环境介质或去向。不同物料及排放分别逐项列示。缺少证据时明确标记未确定的数量和身份。

#### 输入

##### 产品流

###### 可归属的石油柴油投入（`petroleum_diesel`）

按申报的批次集合及实际燃料等级，记录已燃柴油与有据的可归属未燃装卸或库存损失。核对期初期末库存、领用、调拨及未用退回量，排除可用于其他批次集合的燃料。记录损失的有据去向并披露未解释差额。燃烧排放计算仅使用已燃部分。

- 选定流：石油柴油
- 流属性/单位：质量 / kg
- 数量规则：可归属的已燃柴油与有据的可归属未燃柴油损失之和除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eu-ef-2021`

###### 外购电网电力（`grid_electricity`）

仅当已记录的合同边界含对应的可归属电力消耗时计入。记录供应及计量边界。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：可归属观测电量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eu-ef-2021`

###### 供水管网供水（`mains_water`）

仅当可归属本服务的记录明确表明其在所定边界内供应和消耗时，计入外购管网水。

- 选定流：供水管网供水
- 流属性/单位：体积 / m3
- 数量规则：可归属观测管网供水量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eu-ef-2021`

#### 输出

##### 产品流

###### 已验收的委托运营服务（`contracted_wild_game_unit_operation`）

在合同结项且首个接收方已核实验收匹配批次集合后计入服务。

- 选定流：商业食品供应的野生猎物单元委托运营服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-2025`；`namibia-game-payment-2010`；`victoria-game-receipt`

###### 移交保管权的野生猎物胴体（`accepted_carcass_custody`）

在保管权台账中记录实际验收的实体批次。标识与接收方采用的相同胴体类别及状态，并独立于服务付款记录有据的货权移交。

- 选定流：经食品接收方验收的野生猎物胴体
- 流属性/单位：质量 / kg
- 数量规则：核实的已验收移交物料质量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`namibia-game-payment-2010`；`victoria-game-receipt`

##### 废物流

###### 送处置的拒收野生猎物胴体（`rejected_carcass_waste`）

仅当有据的分类和最终保管权证明按废物处置时，才将拒收胴体质量记为废物。获准移交的非食品物料有据时另行跟踪。

- 选定流：拒收的野生猎物胴体废物
- 流属性/单位：质量 / kg
- 数量规则：可归属观测拒收废物净质量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`victoria-game-receipt`；`eu-ef-2021`

##### 基本流

###### 向空气排放的化石源二氧化碳（`co2_fossil_air`）

报告截至首个接收方验收时点的可归属燃烧直接化石源 CO2。采用区分碳来源的实测值，或以实际已燃燃料经核实的化石源碳份额结合相容因子估算。已核实的调和燃料另记生物源 CO2。燃料碳来源待核实时，保留已知总量并披露分源缺口。

- 选定流：排入空气的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归属观测或可追溯计算的化石源二氧化碳直接排放量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ipcc-mobile-combustion`; `eu-ef-2021`

###### 柴油燃烧排入空气的甲烷（`diesel_methane_air`）

按排放源与时段记录适用的直接排气甲烷质量。采用单独实测或由匹配因子推算的 CH4 数值。

- 选定流：柴油燃烧排入空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属物质质量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ipcc-mobile-combustion

###### 柴油燃烧排入空气的一氧化二氮（`diesel_n2o_air`）

按匹配发动机及排放控制基准记录适用的直接排气 N2O 质量。N2O 与 NOx 分开。

- 选定流：柴油燃烧排入空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属物质质量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ipcc-mobile-combustion

###### 柴油燃烧排入空气的一氧化碳（`diesel_co_air`）

按适用的排放源工况及时段记录直接排气 CO。采用实际测量值或与设备和已记录活动量基准相容的因子。

- 选定流：柴油燃烧排入空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属物质质量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-moves-nonroad; epa-moves6-overview

###### 柴油燃烧排入空气的氮氧化物（`diesel_nox_air`）

按照观测或因子支持的质量口径记录直接排气 NOx，例如以 NO2 当量计的质量。核实选定流的口径。同一覆盖范围的 NOx 总量与组分互斥。

- 选定流：柴油燃烧排入空气的氮氧化物
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属物质质量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-moves-nonroad; epa-moves6-overview

###### 柴油一次排气细颗粒物（≤ 2.5 µm）排入空气（`diesel_exhaust_pm25_air`）

采用与测量值或因子相容的粒径切割口径计算一次排气 PM2.5 质量。非排气扬尘另计，同一颗粒物质量只通过一个粒级或总量计入。

- 选定流：柴油一次排气细颗粒物（≤ 2.5 µm）排入空气
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属物质质量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-moves-nonroad; epa-moves6-overview

###### 柴油燃烧排入空气的二氧化硫（`diesel_so2_air`）

采用匹配的排气实测、相容的 SO2 因子，或具有气态硫份额证据并已从 S 换算为 SO2 的燃料硫平衡。用因子或平衡估算时核实实际燃料硫含量口径，区分被截留或已计入颗粒物的硫。

- 选定流：柴油燃烧排入空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属物质质量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-moves-nonroad

###### 调和柴油燃烧排入空气的生物源二氧化碳（`diesel_biogenic_co2_air`）

已燃燃料含有据的生物源碳时，记录直接二氧化碳中匹配的生物源份额。采用有据的碳含量及碳来源，或按来源区分的相容排气结果。缺少分源证据时保留二氧化碳总量及碳来源缺口。

- 选定流：调和柴油燃烧排入空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属物质质量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ipcc-mobile-combustion

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| alloc_direct_first | 资源及共享交换记录 | 专用活动直接归属。可以拆分时按期间或计量表细分。对其余共享资源采用可证明的实测因果基准，例如分表消耗或可比负载条件下记录的汇总设备使用量。分配份额与总量核对且互不重叠。若重要共享交换无法可靠归属，则不出具归一化结果。 | eu-ef-2021 |
| alloc_payment_custody | 服务、野生动物资源与实体物料接收 | 将运营服务结算与物料款或资源权款在不同账项或凭证中记录。资源权利持有人或其指定买方持有货权的保管权交接，运营方无需共产品分配。若合同另含运营方可出售的产出，须以证据拆分，否则暂停纳入混合范围并复核。在连接独立胴体产品系统时，避免重复计入委托服务清单。 | namibia-game-payment-2010; eu-ef-2021 |
| alloc_residual_fate | 批次的拒收或分流部分 | 单独记录质量、获准的最终接收方、去向及可归属的废物处理负担。不计替代、避免处置、种群控制、生物多样性或碳抵扣。去向不明确时披露未核清的差额，并暂缓依赖该去向的结果。 | victoria-game-receipt; eu-ef-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_contract_closeout | closed_operation | 资格、权限和报酬 | 已签合同或等效记录、签认结项、服务费结算 | 合同、资源权利持有人、运营方和接收方编码标识，完整职责和食品目的，授权及货权状态，期间与批次集合标识，独立服务账项，结项签认或修订标识 | 核对责任各方同期形成的记录及其与已完成物料批次的凭证关联。区分运营服务费与货权、配额、土地及产品款。 | 编码记录 | 每份合同、批次集合结项及修订各一次 | 合同有效期内和账目关闭时 | 一个已申报单元和其独立获准接收方 | 每个合格批次集合保留一条已核清的结算链。分开记录非服务付款和排除的工作。 | 已签署文书、权限证明、结项、独立已付款服务账项及其与收据的核实链接 |
| cp_receiver_mass | closed_operation | 合格验收净质量 | 获准接收方验收与归档称重记录 | 批次及接收方编码标识、类别及状态、原单位、毛质量和皮重或核实净质量、验收及拒收部分、称量证据、验收决定及修订 | 按批次和服务批次集合核对归档验收及称量记录。核实同期衡器校准记录与相容的皮重或经确认的净质量凭证。 | kg | 每次验收及修订 | 包括例外处理核对的已关闭批次集合 | 独立的首个食品接收方验收交接点 | 按 receiver_net_mass 为每个物料批次选择一个最终合格的验收净质量，并核定匹配的正质量基准。 | 匹配的验收凭证、衡器记录和核对轨迹 |
| cp_aggregate_resources | closed_operation | 资源、分包及直接交换观测 | 计量、领用、供应商和服务记录 | 批次集合、资产或服务编码标识，汇总观测、有记录时填报可归属的总体工作量、资源等级，单位，来源，直接或共享归属，已纳入的供应商交换凭证 | 只使用已完成的记录，并按批次集合职责核对归属。所记录的汇总工作量仅用于检查覆盖和归属。识别直接交换的实测量或有据因子，并查明已纳入该交换的链接数据集。 | 原交换单位 | 按每次记录的观测或结算，结项时核对 | 含可归属重复及失败工作的完整已关闭批次集合 | 合同前景边界及有据的验收前分包环节 | 去重并区分其他合同活动后，按相容单位逐项汇总交换。以匹配质量归一化。 | 保留的计量记录、可用时的汇总工作量核对、分配依据及数据集边界证据 |
| cp_engine_and_handoff | closed_operation | 燃烧、纳入的物料转运与接收关口 | 已完结服务、资产、燃料、运输与供应方记录 | 批次集合和资产编码、验收关口、覆盖的工况时段、排放源类别、燃料等级、燃烧量及库存量、体积与质量或能量换算基准、适用时的含硫量及碳来源、排放控制、实际接收关口、供应方数据集覆盖范围 | 将排放源时段匹配至已完结批次集合及实际接收记录。区分服务中有据的道路运输、非道路设备及固定辅助设备。使直接实测或适用因子与排放源相符。合同关口内有据活动产生水性残余物时，将其关联至实际收集或排放去向。 | kg 燃料、与排放源相容的活动量单位和 kg 排放物 | 每笔记录、运输区段或有据时段及结算时 | 已完结批次集合及核实的验收前时段 | 至首个独立获准接收方验收的实际合同前景及有据的外购作业 | 每 1 kg 参考流 | 领用、作业及验收记录、实际供应方边界、燃料规格、排口或接收方记录（如有）及排放计算过程 |
| cp_custody_and_fate | closed_operation | 实体物料批次及残余物去向 | 保管权台账、接收记录和获准去向凭证 | 批次和修订编码标识、申报质量及单位、物料分类、保管权或货权事件、接收者和去向 | 将验收、拒收、分流及待定部分与已记录的物料移交核对。区分权利持有人移交货权和运营方临时保管。 | kg | 每项有据去向及最终核对时 | 已关闭批次集合及相关处理证据 | 合同边界、接收方验收交接点及获准处置交接点 | 每项物料交接及其去向仅保留一条记录。分别标记未核清的平衡和未知去向。 | 接收或处理收据、权限记录及经签署的质量核对记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_qualified_mass | contracted_wild_game_unit_operation | 每个唯一合格批次采用最终记录的验收净质量 kg。若验收部分仅记录毛质量和皮重，统一单位后从同一称量基准的毛质量扣除皮重。Q 等于上述正验收净质量之和。Q 不可得或非正时，不出具归一化结果。 | cp_contract_closeout; cp_receiver_mass | 合格的首次接收方验收质量 Q，单位 kg | namibia-game-payment-2010; victoria-game-receipt |
| normalize_observation | petroleum_diesel, grid_electricity, mains_water, rejected_carcass_waste, co2_fossil_air, diesel_methane_air, diesel_n2o_air, diesel_co_air, diesel_nox_air, diesel_exhaust_pm25_air, diesel_so2_air, diesel_biogenic_co2_air | 以各交换按相容观测单位记录的批次集合总量除以 Q。纳入可归属同一集合的失败或修正工作资源。区分未知量与有证据的零量。 | Q; cp_aggregate_resources; cp_engine_and_handoff; cp_custody_and_fate | 每 1 kg 参考流的可归属交换量 | eu-ef-2021 |
| calculate_engine_air | co2_fossil_air, diesel_methane_air, diesel_n2o_air, diesel_co_air, diesel_nox_air, diesel_exhaust_pm25_air, diesel_so2_air, diesel_biogenic_co2_air | 按实际排放源和物质，采用相容的实际释放质量，或对互不重叠的排放源时段汇总有据的已燃燃料量或其他适用活动量乘以匹配因子所得结果。保留活动量及因子原始单位、换算和覆盖范围。依据有据的源类别及排放控制条件，区分道路工况、非道路工况及固定辅助设备。核实燃料碳来源，涉及硫修正时须有实际基准证据。使用完整的燃料及使用阶段活动数据集核算某一区段时，避免重复添加已覆盖的燃料供应及直接排气。分开建模时使用仅含供应的上游燃料数据。可能存在而未量化的排放作为缺项保留，仅在有证据证明不存在时报告零。 | cp_engine_and_handoff; cp_aggregate_resources | 以 Q 除算前按物质及实际空气环境介质分列的有据排放量，单位 kg | ipcc-mobile-combustion; epa-moves-nonroad; epa-moves6-overview; eu-ef-2021 |
| reconcile_custody | accepted_carcass_custody, rejected_carcass_waste | 在每个共同质量边界内，将已记录实体质量与验收、拒收、单独分流及待定部分核对，结合有据的核对允差报告差额并保留原始数量及单位。Q 仅包含最终验收质量。未经有据换算，不得相加不同物料状态下计得的质量。 | cp_receiver_mass; cp_custody_and_fate | 已核对的物料交接与残余物流向台账，标记未核清差额 | victoria-game-receipt; eu-ef-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_service_role | 完整运营、权限及付款 | 核实全部实际运营范围、原有资源权利持有人的持续支配权、有据的保管权或货权及已完成运营的付款。确认独立获准接收方。 | 匹配的权限记录、已签署合同或等效记录、服务发票和核实结算、结项及接收记录 |
| dq_mass_gate | 参考分母 | 核对相容胴体类别及状态、归档校准称量、验收正净量、每批一条当前记录及修订核对。 | 接收方匹配的称量和验收记录、修订轨迹和批次集合质量合计 |
| dq_resource_coverage | 前景清单及不确定性 | 对照整个已关闭批次集合核查资源与保管权记录覆盖情况。分别报告直接、共享和分包数量、不确定性、已确认无相关活动和数据缺口。资源使用、拒收、直接排放及生态影响均无可转用的默认范围。 | 原始读数、不确定性披露、有据的过程细分及交换核对 |
| dq_custody | 物料交接及残余物 | 各实际去向均须记录可追溯授权与保管权。披露争议或未知去向及未确认的流身份。 | 编码清单、核实的最终去向收据和核对记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| val_contract_and_receipt | 适用性及服务产出 | 要求可靠证据证明完整有偿运营、资源权利持有人和运营方的独立角色、独立获准接收方以及结项、服务结算和验收批次之间的关联。仅有土地、资源权或胴体购买、单独供应的辅助服务或种群控制的情形不通过。 | unsd-cpc3-2025; namibia-game-payment-2010; namibia-game-value-chain; victoria-game-receipt |
| val_mass_and_effort | 分母与前景交换 | 核实唯一计入的验收净质量 kg、Q 为正、共同期间及申报胴体状态、单位相容、修订无重复计入、有产出及零产出的归属工作均完整覆盖。分母缺失或不可靠，或重要清单平衡未核清时，暂缓给出归一化结果。 | victoria-game-receipt; eu-ef-2021 |
| val_engine_handoff | 燃烧源与保管权交接匹配 | 按排放源及覆盖时段，将辅助活动量与有据的接收关口、验收批次集合及适用时的实际废物或水性残余物去向核对。排放行须有相容的量值及身份依据，保留核算缺口。排除下游加工及选定建模方式已涵盖的供应方交换。 | ipcc-mobile-combustion; epa-moves-nonroad; epa-moves6-overview; victoria-game-receipt; eu-ef-2021 |
| val_exchange_coverage | 原生数据集使用 | 在绑定各原生交换前核实身份、流类型、方向、单位、环境介质和来源链接。披露每项遗漏流或未核实流、未核清的保管权和不可得的观测。 | eu-ef-2021 |
| val_claim_limits | 解释和复用 | 结论限于合格已完成合同范围的事后环境清单。排除运营规划、食品安全认证、合法性判定和野生动物或生境成效声明。 | victoria-game-receipt; eu-ef-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 用于已记录且等效的委托食品供应服务截至首个接收方验收的清单。 |
| allowed_use | 用于事后环境评估，或在相容下游产品模型中将委托运营服务链接一次，并独立核算胴体保管权。 |
| excluded_use | 运营规划、种群控制服务、食品安全认证、法律授权、环境抵扣、通用胴体产品数据集，或跨不兼容保管权及质量基准的比较。 |
| required_metadata | 合同与权限凭证、职责、批次集合期间、胴体类别与状态、首个接收方与称量基准、正值 Q、独立账项和物料保管权决定。 |
| required_quality_disclosure | 记录与交换覆盖范围、纳入资源及直接排放所用方法、未解决的身份、不确定性、去向覆盖范围及重要排除项。 |
| update_trigger | 责任、资源权限、货权或保管权、验收状态、接收方验收交接点、重要分配基准或已核实前景证据的覆盖发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [联合国统计司《CPC 3.0 解释性说明》，PDF 第 464 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=464) | 有偿或合同制的完整单元运营及独立分类的种群控制辅助服务。 |
| namibia-game-payment-2010 | official_guidance | [Van Schalkwyk 和 Hoffman 2010 年《出口猎物肉的采收指南》，第 2.3 至 2.4 节，印刷页码 15 至 17，由纳米比亚环境与旅游部和德国技术合作机构 GTZ 支持](https://the-eis.com/elibrary/sites/default/files/downloads/literature/Guidelines%20for%20the%20harvesting%20of%20game%20for%20meat%20export.pdf) | 有据的实际商业委托做法、资源权利保留、资源方与运营团队分别收款及独立的食品接收方。 |
| namibia-game-value-chain | official_guidance | [纳米比亚工业化、贸易和中小企业发展部《猎物肉行业及相关价值链发展战略》，第 18 至 19 页](https://mit.gov.na/documents/41692/64347/Game%2BMeat_Strategies_Web.pdf/6d135994-e74f-2e01-2a27-6d236e94cff0?download=true&t=1600687407555) | 在商业价值链中观察到的独立受托运营方和食品接收方角色。 |
| victoria-game-receipt | official_guidance | [维多利亚州就业、技能、工业与区域发展部《野生鹿加工》，商业用途部分](https://djsir.vic.gov.au/game-hunting/processing-of-wild-deer) | 委托权限、获准运营方、获许可食品接收方的验收边界和非食品去向区分。 |
| eu-ef-2021 | official_guidance | [欧盟委员会建议 (EU) 2021/2279，附件一第 3.2.2、4.3、4.5、4.6 节](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A02021H2279-20211230) | 前景边界、过程细分、物理归属、清单和数据质量核算原则。 |
| ipcc-mobile-combustion | method_factor | [IPCC《2006 年指南》，第 2 卷第 3 章第 3.2–3.3 节（含第 3.2.1.1 节）](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | 有据排放源类别对应的活动量、化石源及生物源碳核算与分别计算 CH4 和 N2O。 |
| epa-moves-nonroad | method_factor | [美国 EPA，MOVES3.0.2 非道路压燃式发动机排气及曲轴箱排放因子，EPA-420-R-21-021，第 2–9 及 11 节](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | 实际非道路压燃式发动机的范围、工况及污染物基准，包括排气 PM2.5 及硫分配。 |
| epa-moves6-overview | official_guidance | [美国 EPA，MOVES6 概述（EPA-420-R-26-005），第 3.1 及 4.1 节](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | 区分移动源类别及道路与非道路模型范围。采用与实际源匹配的适用地区排放方法。 |
