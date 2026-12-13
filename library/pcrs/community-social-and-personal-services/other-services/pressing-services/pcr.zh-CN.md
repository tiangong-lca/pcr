---
pcr_id: pcr.community-social-and-personal-services.other-services.pressing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 机织长裤独立蒸汽压烫服务

## 1. 范围与适用性

本规则适用于独立下单的专业蒸汽压烫服务，处理一条交入时已经清洁且处于干态的普通机织长裤。衣物护理说明须允许选择的蒸汽及接触处理。工作人员用专业蒸汽熨斗和加热吸风烫台消除不需要的褶皱，仅按要求形成或保留裤线。适用配置采用经证实的电力制汽或相容且有计量的蒸汽管接。Ajit's Laundry 分别为长裤提供蒸汽压烫和干洗。White Collar Cleaners 单列西裤压烫服务，并要求衣物清洁交入。经营者的资料证明服务可独立购买。Electrolux Professional 的 FIT2A 及 FIT2B 技术资料支持所声明的设备链；经营者服务信息本身不能确定其安装设备。来源：`unsd-cpc3-pressing`、`ajit-press-only`、`whitecollar-press-only`、`electrolux-fit2`。

纳入接收及状况记录、在烫面摆放、局部蒸汽或接触压烫、吸风去除表面水分、冷却、检查、实际需要的返烫、暂存及在声明的交接点实物交还。排除此前洗涤或干洗、去渍、在水浴中整理、改制、染色、褶裥重建、粘合衬修补、永久性后整理、居家或自助压烫。干洗或洗涤订单已包含的压烫属于相应产品系统。排除交入时潮湿、有污物或护理依据有待核实的衣物。专用整理柜、人台式整形机及单独滚筒干燥超出本压烫路线。来源：`unsd-cpc3-pressing`、`ginetex-care`、`niosh-pressing`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.pressing-services |
| classification_refs | CPC 3.0 97140，范围较窄（narrower）。冻结的解释性说明包括服装及其他纺织物的压烫。 |
| covered_products | 对允许蒸汽处理且交入时清洁干燥的机织长裤，在加热吸风烫台上由工作人员独立提供的蒸汽接触压烫服务，含实际交接。 |
| excluded_products | 清洗所附的整理、洗涤、溶剂干洗、去渍、家具覆盖织物、专门或不适用的衣物、仅干烫及其他衣物整理技术。 |
| representative_product | 一条顾客长裤按记录的外观、裤线及状态压烫并交还一次。 |
| production_route | 独立压烫订单及衣物检查 → 摆放及蒸汽接触压烫 → 吸风脱湿及冷却 → 检查或返烫 → 暂存并交还。 |
| market_state | 已达到独立约定终态、验收合格且实物交还顾客或指定取件方。仍由场所保管的衣物为在制服务。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 通过独立蒸汽压烫，使一条适用长裤恢复约定的表面外观和形态。 |
| How much | 一条长裤为一件衣物和一项服务。无论裤腿、裁片、压烫次数、裤线数量、衣物质量或账单行数，均按整条计数。 |
| How well | 冷却后及实际放行时，按约定平整度和裤线样式及记录的交入状态检查裤腰、裤腿及裤脚。采用记录的终点方法核对干态，并检查新增亮斑、印痕、色变、双裤线、变形、透印或损伤。纳入缺陷返工，记录接受的原有缺陷及任何剩余限制。此服务无清洗或去渍性能声明。 |
| How long or cycle | 从实物接收到记录交还的一条可追溯服装订单，记录压烫准备、接触加热和吸风时长、重做或失败及实际保管时段。分开记录声明交接点之后的运输。 |
| reference_flow_link | `accepted_press_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的一条机织长裤独立蒸汽压烫服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 独立压烫订单和唯一衣物标识; 场址及报告期; 衣物结构和纤维类别; 清洁干态交入和护理许可; 指定的裤线和可见外观; 不予接收及原有缺陷; 实际熨斗或吸风配置和蒸汽源; 适用衣物的处理方式和实测负荷; 成功及重做历史; 干态和完整性验收; 实际保管终点及交还; 公用工程边界及寿命归属。 |

单位别名 item 对应“数量”组中的一个 Item(s)。实测衣物质量可用于比较衣物类别或分析表面含水，但参考数量仅取验收通过且实际交还的长裤件数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `one_garment_basis` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 在验收通过并实物交接时对每条唯一长裤只计一次。按标识追踪组成和服务尝试，结转待交件。熨斗接触次数和报出的批量均不能确立参考产出。 |
| `steam_energy_basis` | 蒸汽及冷凝水计量 | 能量 | MJ | 记录实际供给和回流边界的质量及状态。求物性时将表压换算为绝对压力，区分液态、干饱和、湿蒸汽和过热状态，必要时采用干度。采用 IAPWS-IF97 或有据的等效表在同一基准求比焓；保留原值。单位换算不替代蒸汽状态证据。 |
| `electricity_and_water_basis` | 公用工程表计及液体转移 | 能量和质量 | MJ 和 kg | 实测电量按 1 kWh 恰等于 3.6 MJ 换算。保留实际用水、排水和冷凝水的体积或质量，换算时测定或证明适用条件下的密度。制汽用电有独立计量时分开采集，否则在同一确定的进线与熨斗和烫台共计，仅在有实证的物理归属时拆分。 |
| `finish_state_basis` | 衣物状态 | 单件状态及相态 | item | 在相容光照及观察位置记录衣物前后状态。约定裤线位置及与纤维和结构相适应的干态标准。若用质量或含水判定，应保留可比调湿条件和方法，包括冷却和经过时间。仅有温度、蒸汽及接触记录不足以证明整理合格。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 顾客拥有的普通机织长裤已清洁、干燥并获准接受声明的蒸汽接触工艺，在实物接收时核查。 |
| starting_condition_role | 关联衣物托管及护理、裤线要求、原有缺陷和数量。上游纺织品制造和既往清洗不属于本压烫服务。 |
| product_classification_scope | 单独供应的蒸汽接触压烫，包含热处理、吸风整理及实际交接，与洗涤工序独立。 |
| recursive_input_rule | 同一长裤的追加压烫及修正尝试留在同一订单内。区分外部独立整理，本路线要求声明场所能追踪主要压烫活动和一手公用工程用量。 |
| upstream_dataset_requirement | 连接实际电力、适用的外购蒸汽、外供补水、材料和处理供应、所发放或回收的载具、设备制造和实际处置。识别外部供热技术及热量和冷凝水边界。 |
| disclosure | 场址、期间、衣物及边界证据、蒸汽拓扑及焓基准、水的去向、设备和吸风、托管及重做记录、覆盖、分配及排除项。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `standalone_service_cut` | 所有适用订单 | 追踪独立服务项目、交入清洁状态和唯一衣物至实际现场。不得将清洗负担分配到仅压烫订单。必要的准备、搬运、冷却、悬挂及实际交接前的暂存均在边界内。场地辅助和失败或重做归入相应订单组。顾客运输及单独建模的下游运输不在此边界内。 | `unsd-cpc3-pressing`；`ajit-press-only`；`whitecollar-press-only` |
| `steam_supply_boundary` | 电制汽及外供蒸汽 | 验证供给、实际冷热循环及排水。场内电制汽计入实测电力、补水、实际辅助投入及归属的排放。在设备边界追踪内部蒸汽和冷凝水，在总体服务中抵消匹配的转移。外购蒸汽记录计量质量、热力状态、供应商及有据回流，再采用一个边界相容的上游供热表示。适用时单列场内设备用电及额外取水。防止重复计入供应商的燃料或供水。来源未解决、不在声明电制汽或外购路线内的现场热源、无根据假定回流的情况，不能得出完整结果。 | `electrolux-fit2`；`doe-condensate`；`iapws-if97` |
| `water_and_air_fate` | 锅炉、熨斗、吸风及冷却 | 按实测支路核对制汽补水、外购蒸汽、场内蒸汽使用、冷凝水再用或返还、喷用新水、实际排污、存量变化、衣物含水及蒸发。把实际存留或排放的冷凝水和假定回流区分开。有可归属水量证据时纳入湿空气中的水量，区分排风量和排放质量。按实际路线连接排水、锅炉杂质或耗用化学品的污水或收集处理。吸风风量本身不是蒸发水量。 | `electrolux-fit2`；`doe-condensate` |
| `finish_and_asset_cut` | 衣物处理及辅助资产 | 纳入实际底板加热、吸风、已核实的气动装置、台面罩及压布和耗材、搬运器具、照明、通风及有据的维护。纳入应归属的设备和场所制造、安装、维修、更换和退役。保留重复检查和失败负担。各实际发放或更换的材料逐项计入，补列示例未含的已识别物料及各接收环境介质交换。设备清单已包含的供料和退役不得重复计入。 | `niosh-pressing`；`electrolux-fit2`；`ginetex-care`；`ilcd-allocation` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `receive` | 独立订单接收和状况检查 | required | 核对衣物标识、清洁干态、压烫适配及裤线要求。 | 前景准备 | 每参考流 |
| `steam` | 供汽和冷凝水边界 | required | 采用有计量的场内电制汽或经确认的外供蒸汽，并记录补水和回流。 | 前景公用工程 | 每参考流 |
| `press` | 蒸汽接触压烫、吸风与冷却 | required | 采用适合衣物的蒸汽熨斗及加热吸风烫台，计入实际重做。 | 前景衣物处理 | 每参考流 |
| `handover` | 整理验收、托管及交接 | required | 关联实际通过的状态及实物交接，记录失败和期末留置。 | 参考服务产出 | 每参考流 |
| `assets` | 场址辅助及设备寿命 | required | 对声明作业物理归属公用工程、辅助资产和维护。 | 前景资本品及辅助 | 每参考流 |

每卡标识一项单独交换，按适用路线及实际活动确定纳入的条件行。同一前景范围内部独立的实物转移成对核对，并在整体汇总时抵消。

### 过程：独立订单接收和状况检查（`receive`）

#### 输入

##### 产品流

###### 顾客拥有的清洁干态机织长裤（`customer_trousers`）

清点并识别交入长裤，记录状态、所有权、标识、约定裤线及不予接收的衣物。纺织品制造不归入本服务。

- 选定流：顾客拥有的清洁干态机织长裤
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_items 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_items`
- 来源：`unsd-cpc3-pressing`; `whitecollar-press-only`

###### 纸质衣物识别签（`paper_job_tag`）

称量实用纸签或取得供应商净质量。适用时按实际使用分配可再用标识；其他基材和固定件单列。

- 选定流：纸质衣物识别签
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_materials 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_materials`
- 来源：`niosh-pressing`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

#### 输出

##### 产品流

###### 获准蒸汽压烫的机织长裤（`cleared_trousers_out`）

仅转移经确认适用蒸汽和接触处理的衣物，保留独立压烫订单标识和交入状态。

- 选定流：获准蒸汽压烫的机织长裤
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_items 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_items`
- 来源：`ginetex-care`; `whitecollar-press-only`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

### 过程：供汽和冷凝水边界（`steam`）

#### 输入

##### 产品流

###### 送达的电网电力（`boiler_power`）

单独计量时使用独立或内置电制汽的实测电量。若统一进线覆盖压烫设备用电，则只在设备合计电量行表示一次并保留表计范围。

- 选定流：送达的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_power 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_power`
- 来源：`electrolux-fit2`

###### 送入蒸汽发生器的补给水（`boiler_makeup`）

按供水边界计入实际外部补水，并声明水源及预处理。回入同一蒸汽发生器的冷凝水是转移，不计为新增取水。

- 选定流：送入蒸汽发生器的补给水
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_water 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water`
- 来源：`electrolux-fit2`; `doe-condensate`

###### 软水装置再生用氯化钠（`softener_salt`）

仅用于实际装备离子交换再生并明确记录用盐时。归属有记录的化学品及排液；不能仅从装有制汽设备推定存在预处理。

- 选定流：软水装置再生用氯化钠
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_materials 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_materials`
- 来源：`doe-condensate`

###### 送至压烫路线的外购工艺蒸汽（`imported_steam`）

按声明进线边界测量外供蒸汽总量。记录回流、状态及净焓以匹配供应数据。若供方数据以净 MJ 提供，对同一项交换作对应换算，不另加入第二项热能投入。

- 选定流：送至压烫路线的外购工艺蒸汽
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_water 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water`
- 来源：`electrolux-fit2`; `doe-condensate`; `iapws-if97`

###### 蒸汽系统冷凝水（`steam_reused_condensate`）

测量工位回至制汽子系统的液体，边界在其进入锅炉、增加存量或返还外部之前。只在声明的内部边界匹配 press_condensate_out。

- 选定流：蒸汽系统冷凝水
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_water 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water`
- 来源：`doe-condensate`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

#### 输出

##### 产品流

###### 场内送至压烫工位的蒸汽（`station_steam_out`）

记录送至压烫工位的计量或经核对蒸汽。通过状态、损失及分配将其与外购蒸汽总量或制汽负荷区分。

- 选定流：场内送至压烫工位的蒸汽
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_water 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water`
- 来源：`electrolux-fit2`; `iapws-if97`

###### 返还外部供应商的蒸汽系统冷凝水（`supplier_condensate`）

仅在实际送回供应商时适用。记录匹配状态和质量作为实际返还，并依据供应方建模处理，不重复计入避免用水或热量抵扣。

- 选定流：返还外部供应商的蒸汽系统冷凝水
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_water 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water`
- 来源：`doe-condensate`; `iapws-if97`

##### 废物流

###### 电蒸汽锅炉排污水（`plant_blowdown`）

按路线测量排污或锅炉泄水并识别实际去向。与无回流冷凝排水分开。

- 选定流：电蒸汽锅炉排污水
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_water 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water`
- 来源：`electrolux-fit2`; `doe-condensate`

###### 未返还而送处理的压烫系统冷凝水（`discarded_condensate`）

记录实物收集并排向污水或处理、未返还供方或发生器的冷凝水，以及实际排出及处理边界。

- 选定流：未返还而送处理的压烫系统冷凝水
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_water 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water`
- 来源：`doe-condensate`

###### 废氯化钠再生液（`softener_effluent`）

实际进行软化器再生且发生此流时，计量收集的再生废盐水并追踪去向；必要时记录实际浓度作为诊断。

- 选定流：废氯化钠再生液
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_water 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water`
- 来源：`doe-condensate`

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

### 过程：蒸汽接触压烫、吸风与冷却（`press`）

#### 输入

##### 产品流

###### 获准蒸汽压烫的机织长裤（`cleared_trousers_in`）

按实物将衣物关联到 cleared_trousers_out，在所有处理次数中保持托管追踪。重做不得计为新增接收。

- 选定流：获准蒸汽压烫的机织长裤
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_items 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_items`
- 来源：`ginetex-care`; `niosh-pressing`

###### 场内送至压烫工位的蒸汽（`station_steam_in`）

在记录的计量和压力及状态边界匹配 station_steam_out，分开追踪直接接触喷布和形成冷凝水的热交换。

- 选定流：场内送至压烫工位的蒸汽
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_water 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water`
- 来源：`electrolux-fit2`; `iapws-if97`

###### 送达的电网电力（`station_electricity`）

计量实际熨斗底板、台面加热、吸风机、控制和待机用电。锅炉与其同进线且无法单独计量时，在此行合计一次，不重复计入分表量。现场压缩机可独立计量时分开。

- 选定流：送达的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_power 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_power`
- 来源：`electrolux-fit2`

###### 外供压缩空气（`purchased_compressed_air`）

仅在经确认的装置使用外购气时计入，按声明的压力、温度及体积基准计量或计费。场内制气采用压缩机投入，压缩空气作内部流。

- 选定流：外供压缩空气
- 流属性/单位：体积 / m3
- 数量规则：依据 cp_power 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_power`
- 来源：`electrolux-fit2`

###### 外供自来水（`spray_water`）

称量或计量实际单独用于局部润湿或调节压布湿度的水。衣物交入必须为清洁干态。设备制汽补水另行记录。

- 选定流：外供自来水
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_water 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water`
- 来源：`ginetex-care`

###### 棉压布（`cotton_press_cloth`）

若用棉压布保护衣物，按可验证的实际使用次数归属材料并纳入有据清洗或报废。其他布料身份分别列流。

- 选定流：棉压布
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_materials 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_materials`
- 来源：`ginetex-care`; `niosh-pressing`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

#### 输出

##### 产品流

###### 蒸汽压烫后的机织长裤（`pressed_trousers_out`）

实际作业和冷却后按唯一衣物标识转出，在交接环节完成检查及返还确认。

- 选定流：蒸汽压烫后的机织长裤
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_items 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_items`
- 来源：`niosh-pressing`; `electrolux-fit2`

###### 蒸汽系统冷凝水（`press_condensate_out`）

测量工位收集并转移给制汽子系统的液体。与 steam_reused_condensate 匹配，单独追踪另有的工位直接排水。

- 选定流：蒸汽系统冷凝水
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_water 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water`
- 来源：`electrolux-fit2`; `doe-condensate`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

###### 排入空气的水蒸气（`press_water_vapour`）

采用设备边界经独立核对的净除水量或实际排风测得的净水分通量。不得以排风体积替代、将房间背景算入新增水蒸气或在此流重复计入冷凝水和衣物滞留水。

- 选定流：排入空气的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_water 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water`
- 来源：`electrolux-fit2`; `doe-condensate`

### 过程：整理验收、托管及交接（`handover`）

#### 输入

##### 产品流

###### 蒸汽压烫后的机织长裤（`pressed_trousers_in`）

匹配 pressed_trousers_out。纳入实际交还前，核对冷却、干态及无损检查结果和衣物托管状态。

- 选定流：蒸汽压烫后的机织长裤
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_items 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_items`
- 来源：`niosh-pressing`

###### 低密度聚乙烯衣物防护套（`polyethylene_protective_sleeve`）

仅纳入实际发放且可验证聚合物身份及净质量的防护套。分列其他聚合物或辅材，记录可再用物件的发放和归还。

- 选定流：低密度聚乙烯衣物防护套
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_materials 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_materials`
- 来源：`niosh-pressing`

###### 钢丝衣架（`trouser_hanger`）

计量实际发放或按观察归属于托管使用的衣架质量；回收再用时，按实际循环核对丢失、退回和淘汰量。

- 选定流：钢丝衣架
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_materials 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_materials`
- 来源：`niosh-pressing`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

#### 输出

##### 产品流

###### 已完成的一条机织长裤独立蒸汽压烫服务（`accepted_press_service`）

参考量为 1 件，即已实物交还的验收合格长裤，记录最终外观、裤线及干态。

- 选定流：已完成的一条机织长裤独立蒸汽压烫服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：通用（`generic`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_items`
- 来源：`unsd-cpc3-pressing`; `ajit-press-only`; `whitecollar-press-only`

##### 废物流

###### 废纸质衣物识别签（`discarded_paper_tag`）

在店内废弃时按称量或有据单件纸质量及实际处理计入，不得把随顾客离开的纸签计为店内废物。

- 选定流：废纸质衣物识别签
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_materials 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_materials`
- 来源：`niosh-pressing`

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

### 过程：场址辅助及设备寿命（`assets`）

#### 输入

##### 产品流

###### 送达的电网电力（`site_support_power`）

计量可物理归属的照明、店面通风、订单设备及实际共用电力设施，扣除已单独计量的工艺负荷。

- 选定流：送达的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_power 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_power`
- 来源：`ilcd-allocation`

###### 送达的电网电力（`air_compressor_power`）

场内制压缩空气时，按匹配风量及负荷归属实测压缩机用电和实际供气损失，只计一次。同一供应不得同时记录为外购空气。

- 选定流：送达的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_power 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_power`
- 来源：`electrolux-fit2`

###### 加热吸风烫台（`vacuum_table_asset`）

采用安装配置实测或有据质量及核对后的寿命活动份额。若供应商清单已含集成发生器、熨斗或吸风组件，归入同一资产。

- 选定流：加热吸风烫台
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_assets 得到每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`electrolux-fit2`; `ilcd-allocation`

###### 专业蒸汽熨斗（`steam_iron_asset`）

仅在实测配置或供方资产边界明确区分时计入独立购置或更换的熨斗，按实际寿命压烫负荷归属。

- 选定流：专业蒸汽熨斗
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_assets 得到每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`electrolux-fit2`; `ilcd-allocation`

###### 独立电蒸汽发生器（`external_electric_steam_gen_asset`）

场内制汽且独立安装时采用实际场地资产，按寿命供汽负荷分配。烫台内置或已计入外购蒸汽供应时不纳入此行。

- 选定流：独立电蒸汽发生器
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_assets 得到每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`electrolux-fit2`; `ilcd-allocation`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

#### 输出

##### 产品流

该过程组中实际发生的交换须分别列为原子流行。

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `attribute_at_point_of_use` | 店面及工艺共用 | 按订单、衣物、蒸汽支路及设备分表进行细分。有计量时按实际归入供汽、排水和损失。剩余共用热量用净能量或同基准实测负荷；吸风、烫面加热及压缩机采用与物理情况相符的实测功率、负荷或气量；留置及店面用能采用有因果关系的实测时间、需求或占用面积。洗涤、其他衣物类型、待机或已知损失共用同一池时纳入其分母。说明各份额如何总和为同一计量量。订单价格、销售件数及设备额定容量不是因果分配证据。 | `ilcd-allocation`；`electrolux-fit2`；`doe-condensate` |
| `one_service_and_no_credit` | 衣物托管、重做及共产品 | 衣物返还所有人，不计新纺织品共产品抵扣。适用验收组之外的各独立压烫夹克或长裤订单保留其自身资源追踪。失败的调整、试烫、返烫或中止尝试消耗投入，归于导致这些活动的服务组，即使不产生合格衣物。内部冷凝水减少实测补水，不另计避免用水或供热抵扣。场外返还作为可识别供方接口，须与选用的上游供应系统相容。 | `ilcd-allocation`；`doe-condensate` |
| `whole_life_asset_share` | 烫台、熨斗、发生器及辅助资产 | 按报告期内路线驱动量除以同边界、同单位的全寿命驱动量归属逐项资产。例如按与磨耗有据关联的烫台或熨斗通电小时、发生器的输送蒸汽或制汽负荷、独立压缩机的气量，以及适用场所设施的占用时间或面积。纳入范围外衣物、附带清洗及真实共用非生产状态，区分可直接归属的维修。核对制造或安装、维修或换件及退役。记录期初累计、当期及有据剩余活动，时段不重叠，各时段和路线份额在退役时累计为 1，并以实测更新以前的估计。寿命估计或分母无据、或嵌套清单重复时，不能得出完整资本品结果。 | `ilcd-allocation`；`electrolux-fit2` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_items` | handover | 交入、尝试、状态及已交服务 | 托管凭据、工序和检查日志 | 唯一订单及衣物标识、独立服务、所有者或代理类别、机织结构和护理或蒸汽许可、交入状态及缺陷、指定裤线、实际压烫次数、选择及结果、检查、重做及失败、交接时间及保管方 | 在各工位验证衣物标识、托管记录及实物返还，并核对各期间的期初及期末留置。按交入和约定协议检查最终外观及干态；保留重做或失败记录。每条唯一通过验收并实际交还的长裤仅计一次，按验收组归一归属交换。 | 件、min 及选用 kg 的观察量 | 各服装及实际事件 | 同一作业期并跨期核对未完成件 | 声明场地、验收通过的独立压烫衣物组及交接点 | 每参考流 | 匹配订单、护理标签或经验证的服装规格、检查条件及签字或电子交接证明。 |
| `cp_water` | steam | 供汽、冷凝水、用水、排水及蒸气 | 流量、压力温度及状态日志、供应商和排水记录 | 表号和物理边界、来源和拓扑、蒸汽质量、绝对压力和温度、必要时干度或品质、冷凝水回流质量和状态、补水及喷用水、真实冷凝水路线、锅炉排污、存量变化、织物含水和适用的净排风湿度及体积量 | 在时间对齐的边界计量或核对，记录物性表版本及适用范围。追踪独立废物出口、实物返还供应商、外部补水及存量。直接测量或在有不确定性边界的平衡中求含水变化及实际蒸发量，不能假定全部未返还蒸汽进入空气。物理归属并按验收件数归一。 | kg、MJ、m³、°C 及 kPa | 各计量间隔、返还事件及场址存量闭合；代表性含水检测 | 共同运行期间，包含启动、待机及重做 | 各场址供回支路以及衣物和环境空气边界 | 每参考流 | 有效流量仪表、固定边界及状态、有据冷凝水去向、不重叠及注明不确定性的平衡。 |
| `cp_power` | press | 电力、待机及可选供气 | 电气分表、压力时间及供料记录 | 仪表或支路编号、负荷和设备状态、运行或待机时间、实测 kWh、相关压缩空气体积和状态、来源及全店账单 | 映射工位、发生器、加热板、排风及压缩机。直接计量或用实证对同一进线表分量并核对总量。外购供气与场内制气分开。按验收件数分配同期间的负担。 | kWh、MJ、min、m³、温度及压力 | 记录事件或间隔及报告期账单 | 同期完成及匹配运行 | 各设备、可物理归属的服务池和场址边界 | 每参考流 | 表计校准、总表及支路核对、披露分配驱动量及不确定性。 |
| `cp_materials` | receive | 压布或台面罩、标记、化学品及废物 | 收料、称量、使用或处置记录 | 经核实材料、毛量和皮重、供应商和单位、实际发放或再用及累计使用量、废物及实际转移路线、适用的水处理化学品及剂量 | 称量或核实供应商净量。核对购入及存量、顾客发放、再用、淘汰和供应商边界。各实际材料及对应废物分别处理。逐项按验收件归属。 | kg、数量及使用循环 | 接收、发放事件、维护及移除 | 作业期，可再用时含完整寿命 | 各衣物工位、场址辅助及实际处理接收方 | 每参考流 | 发放或返还配对量、材料身份、实际化学品和废物资料。 |
| `cp_assets` | assets | 物理设备服务寿命 | 资产台账、运行计数器和供应商配置资料 | 序号及配置质量、集成部件、安装及退役日期、维修、匹配的寿命及当期驱动量、期初累计和有据剩余负荷、排除用途及报废路线 | 记录完整配置及独立更换或接口边界。对相同驱动量使用实测负荷、实际清单和有据剩余寿命。分配及归一前对完整寿命份额核对。 | kg 及物理活动单位 | 投运、各事件、报告结算及退役 | 全寿命，各报告时段不重叠 | 声明场址和各压烫及共用资产 | 每参考流 | 安装配置、有记录分配份额和证据、累计和先前预测核对及边界一致。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_item_normalization` | 全部清单行 | 各匹配路线量除以同一场址和服务组唯一验收并实物交还的长裤件数。核对悬挂、未识别、留置、重做及失败订单；已完成留置衣物的前期负担按同一截止条件转入。抽样外推只在有实际件数、覆盖及不确定性证据时使用。 | cp_items; 匹配的活动及数量记录 | 每参考流的交换量 | `ajit-press-only`；`whitecollar-press-only` |
| `supply_return_enthalpy` | 外购蒸汽及内部热能分配 | 将供应蒸汽各段质量乘各自比焓并求和，扣除在同一供给系统边界和同一焓基准下匹配的实际返还液量乘其比焓，得到跨界的输送流焓。kJ 除以 1,000 换算成 MJ。为表征压烫有效需热，按需另记其他转移、输配热损及存量变化。结果可用于将唯一实测蒸汽交换换算到相容净热供方数据，或分配实测场内制汽。已按质量连接蒸汽或计入制汽用电时，不能叠加该热投入。扣减回流须有实际回流数据。 | cp_water; cp_power; 所用物性方法 | 供回质量和状态及同基准净焓 MJ | `doe-condensate`；`iapws-if97` |
| `water_paths_balance` | 设备及场址水量 | 在相容时段，将外购蒸汽、新补水或喷用水及设备和衣物期初水存量，与实测场外返还、单独排放和排污、直接实测或有据的净蒸气、带出水分及期末存量比较。各转移中所保留的水仅计一次。工位上的供汽与收集回流、进入空气的净水量及滞留或排出水量核对。全场址平衡抵消内部回用。保留有符号未解释差额和不确定性并调查；不得自动划归水蒸气或纳管排放。 | cp_water; cp_items; cp_materials | 按实际源和出口列分用水及冷凝水量 | `doe-condensate`；`electrolux-fit2` |
| `asset_lifetime_normalization` | 资产和反复使用的物品 | 用相同的有实证物理驱动量，将各匹配设备或物料质量或供应商清单乘以当期归属用量占整个寿命用量的份额。有观察记录时直接归属实际维修和损失，按验收件数归一前保留各用户的完整寿命闭合。 | cp_assets; cp_materials; cp_power; cp_water | 可归属服务的资产量和寿命核对记录 | `ilcd-allocation` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `ticket_condition_match` | 衣物及参考产出 | 各验收衣物须有可追溯的一条交入及交还记录，含实际护理、质量及托管证据。报告实际失败、重做、损伤和未处理留置件。区分包含清洗服务、不相容衣物、报称但未观察的取件及原有缺陷。 | 订单链、检查判据和实际验收及匹配的终态和报告期。 |
| `steam_meter_match` | 热能及水 | 记录真实蒸汽源和状态、回流及处置路径和不确定性。共用表计需用实测证明所分配负荷。计量边界、回流、压力基准、蒸气质量或水去向未解决且重要时标为缺失。使用有核对的匹配供应商证据。 | 计量及热力基准、安装示意及实际回流或排放、独立核实覆盖、不重复分配。 |
| `assets_match` | 资本品及维护 | 要求寿命驱动量总范围、对应实际设备基准及归一后的运行、空闲和待机处理。核对共用、记录的维修及发放或归还载具。披露全部估计量、缺失量、数据缺口和处理去向。 | 资产序号，投运及退役或有据的预测，活动台账，以及使用和处理的物理证据。 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `verify_independent_scope` | 各数据包 | 拒绝没有独立订单、未证实清洁干态交入、护理不允许、工艺无文档，或合并与洗涤及干洗有关服务的情况。排除其他衣物类别或无据外部路线。 | `unsd-cpc3-pressing`；`ajit-press-only`；`whitecollar-press-only`；`ginetex-care` |
| `verify_handback` | 参考件数及服务结果 | 拒绝验收数为零或非有限值、重复产出、质量或实物交接未经验证、将拒收作为已完成、返工未追踪及报告期不匹配的归属。核查所定裤线、表面、干态、损伤及托管。一次压烫完成但没有最终交接时，订单仍未完成。 | `whitecollar-press-only`；`ginetex-care`；`niosh-pressing` |
| `verify_steam_and_water` | 场址公用工程和环境产出 | 拒绝缺失或不相容的质量或状态边界、重复计入来源蒸汽和净热、重复发生器电力或上游水、无据的冷凝水回收假定，或回流大于对应供汽而无任何有据外部跨界或存量差说明。使用实测存量及单列清洗负荷作核对，无解释差额超出有据不确定性时拒绝。未检出或未知数据不得自动置零。 | `electrolux-fit2`；`doe-condensate`；`iapws-if97` |
| `verify_asset_and_pool` | 已分配场所及设备 | 拒绝寿命驱动量或时间窗口不匹配、内置资产和维修重复计入、无据负份额或超额、分配分母遗漏其他使用者、或验收分母未关联。验证闭合，否则标为不完整。 | `ilcd-allocation` |
| `verify_comparable_finish` | 数据集比较 | 仅比较长裤结构、适用护理与裤线结果、干态、托管和包装终点以及热、水、资产覆盖等效的案例。一件计数本身不确立相同外观或可比的衣物尺码。 | `ginetex-care`；`electrolux-fit2` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 提供按实际交还的一条适用机织长裤计量且有据的独立专业蒸汽压烫服务。 |
| allowed_use | 在衣物结构、条件、压烫配置、流边界和终态匹配的声明背景中用于服务建模。 |
| excluded_use | 清洗包含的整理、其他纺织品、质量认证、假定衣物复原或延寿收益，或设备、公用工程、处理及托管覆盖不相容的比较。 |
| required_metadata | 场址和期间、供回汽系统来源及类型、设备、独立售出订单及件数、衣物护理、裤线、实测状态及交还、重做及实际分配。 |
| required_quality_disclosure | 缺失或估计交换、未解决路径与不确定性、处置及供应商代表性、实际计量和订单关联覆盖以及资产寿命基准。 |
| update_trigger | 衣物类别、约定整理、托管边界、工位、热源或回流系统、实测重做或损伤，或设备及上游供给条件变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-pressing | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, printed p. 531, 97120, 97130 and 97140. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=531 | 将服装及纺织品压烫与干洗和其他纺织品清洁区分。适用衣物、服务方式和设备属于限定子集。 |
| ajit-press-only | dataset | Ajit's Laundry, Price List, “Gentlemen” and “Ladies” trouser line items under Steam Press and Dry Clean, accessed 3 December 2026. https://ajitslaundry.com/prices/ | 经营者单独提供长裤蒸汽压烫，与干洗分开。所列价格、实际设备和公用工程量不能据此确认为代表清单。 |
| whitecollar-press-only | dataset | White Collar Cleaners, Press-Only Price List, p. 1, slacks row and clean-item condition, accessed 3 December 2026. https://www.whitecollarcleaner.com/assets/docs/white-collar-press-only-price-list.pdf | 独立提供清洁西裤的仅压烫服务。本规则分开处理声明场址交接之后的运输。实际设备及压烫质量需在场址核实。 |
| electrolux-fit2 | handbook | Electrolux Professional, Vacuum Ironing Tables FIT2A / FIT2B, 438913101EN, pp. 1–2, features, connections and configuration. https://tools.electroluxprofessional.com/Mirror/Doc/ELS/PDS/PS_438913101EN_FIT2A_FIT2B_EN.pdf?version=1751162229 | 加热吸风台面、蒸汽熨斗、内置锅炉或供汽冷凝水连接、排水及依配置的压缩空气的原始技术说明。额定量和设计特征不是实测用量。 |
| ginetex-care | official_guidance | GINETEX, Care symbols, “Ironing care instructions and symbols,” accessed 3 December 2026. https://www.ginetex.net/GB/labelling/care-symbols.asp | 支持基于护理标签的温度、蒸汽限制、压力敏感性及保护用压布。按实际衣物护理说明，不采用通用温度、时长或质量阈值。 |
| niosh-pressing | literature | NIOSH, Control of health and safety hazards in commercial drycleaners, DHHS (NIOSH) 97-150, 1997, “Typical Drycleaning Process” (§ Pressing) and “Control of Ergonomic Risk Factors” (§ Pressing Operations and § Garment Bagging). https://archive.cdc.gov/www_cdc_gov/niosh/docs/97-150/default.html | 观察长裤和衣物整理、悬挂、蒸汽接触、手工修正和搬运的作业。仅用于物理工序，研究不证明单独销售或代表性消耗因子。 |
| doe-condensate | official_guidance | U.S. Department of Energy, Steam Tip Sheet #8, Return Condensate to the Boiler, DOE/GO-102012-3410, January 2012, pp. 1–2. https://www.energy.gov/sites/prod/files/2014/05/f16/steam8_boiler.pdf | 支持供汽、冷凝、补水和能源分别保留边界。示例给水基准、温度及节约量不作为默认值。 |
| iapws-if97 | standard | IAPWS R7-97(2012), Revised Release on the IAPWS Industrial Formulation 1997 for the Thermodynamic Properties of Water and Steam, Table of Quantities and §§3–8. https://iapws.org/public/documents/UWTF-/IF97-Rev.pdf | 定义供汽及冷凝水比焓的适用区间及计算基准。蒸汽状态、品质及边界须来自实际路线。 |
| ilcd-allocation | official_guidance | European Commission JRC, ILCD Handbook General Guide for Life Cycle Assessment, detailed guidance, March 2010, §§7.9.2–7.9.3, printed pp. 255–257, 263–268. https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf#page=275 | 归属型建模中先细分后物理分配。场址驱动量和设备寿命须按实际证据确定并核对。 |
