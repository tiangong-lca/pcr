---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-sports-and-recreational-sports-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 持证客人两潜岸入休闲带潜服务

## 1. 范围与适用性

本 PCR 覆盖独立潜水经营者在可由岸进入的开放水域，为一名持证水肺潜水客人交付的两潜日休闲带潜。采用普通压缩呼吸空气和开式水肺。纳入预约和经营准备、向导作潜点说明、两次实际岸潜及水面休息、返回复盘，以及可归属的导潜人员和设备支持。分别识别实际气瓶、呼吸空气、配重、防寒装备及客人和向导用具。经营者为该次活动组织或采购时，计入从潜店或约定集合点至潜点的往返交通。排除客人自行安排出行、培训或体验潜水、单独充气或租赁、乘船潜水、混合气体和闭式循环呼吸路线及科研或作业潜水。来源为 `unsd-96590`、`nanaimo`、`ocean-quest` 和 `dive-manly`。

Nanaimo Dive Outfitters 为收费的一日服务安排向导，通常两次岸潜，包含两只普通空气铝瓶及铅配重。客人可自带适合的装备或另租，自行驾车至潜点。该经营者另有现场供气，租赁组合也可能带已充气瓶，清单须核对重合。Ocean Quest 独立列出两次个性化岸潜，并另供装备租赁和干式潜水服课程。Dive Centre Manly 列出含经营者交通及按需租赁的持证两潜。Buddy Dive 分列含与不含交通的岸潜报价。公开资料证明服务如何配置和采购，不能证明个别客人实际完成、气量、行驶距离、压缩设备或维护投入，应依实际运营和现场台账。来源为 `nanaimo`、`nanaimo-rentals`、`nanaimo-air`、`ocean-quest`、`dive-manly` 和 `buddy-dive`。

CPC 3.0 96590 明确包括水肺潜水服务。本方法覆盖实际交付的特定带潜服务，区别体育俱乐部会籍和设施运营。制造商资料区分压缩空气生产与容器，说明铭牌流量、瓶体规格及实际净充量是不同物理量。行业资料区分参与者自带设备、经营方控制的准备和实际归还后冲洗或消毒。技术原件支持活动及计量逻辑，不表示指定装备型号、场地认证、安全作业规程或临床结果。来源为 `unsd-96590`、`bauer-air`、`luxfer-cylinder`、`dan-care` 和 `diving-tia`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-sports-and-recreational-sports-services |
| classification_refs | CPC 3.0 96590，较窄。独立经营者为持证客人交付一天两轮开式水肺岸潜。 |
| covered_products | 导潜、查验、岸入、两次普通空气潜水、返回复盘和有据的气源、装备、维护及经营方控制的往来。 |
| excluded_products | 培训和体验、无向导租赁、单独供气、科研或作业、泳池或船潜、其他呼吸气体路线及客人自理交通。 |
| representative_product | 持证客人完成一项有指定向导及结案记录的两潜岸入休闲活动。 |
| production_route | 确认客人及条件 → 分配有据气体、气瓶、装备及相应经营交通 → 带潜两轮并设水面间隔 → 回岸、复盘并核对结案。 |
| market_state | 约定带潜已为持证客人实际交付两轮岸潜，有据返回并结案。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一位已预订且实际完成的持证客人休闲带潜，普通压缩空气开式水肺岸入两次，中间有水面休息。 |
| How much | 一名客人完成限定活动。两潜、两瓶、向导行程、座位和选租装备不增件数。团体中每人实际完成只记一次。 |
| How well | 核实适用证书、授权向导及潜点、实际两次带领岸入潜水、归岸及经营结案。记录替代场地、实有中断、参与者确认或等效交付证据。海洋生物目击或预订不作质量指标。 |
| How long or cycle | 从本次专门准备和装备发放到实际两次带潜及间隔、返回及经核对结案。另记潜水实际日期和时长、归还、后续清洁及可归属的潜店至潜点往返。 |
| reference_flow_link | `completed_guided_shore_day` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 持证客人已完成的两潜岸入带潜 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 实际经营者向导及活动; 客人持证及实际装备路线; 真实岸潜点及两潜时长; 普通空气供给及计量基准; 实配用具及权属; 交通责任及实有路段; 完成取消及设备工况基准; 清洗用水及处置。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `completed_certified_guest` | `completed_guided_shore_day` | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 具名适用客人实际完成两次带领岸潜并结案时只计一次。核对真实客人数及两潜参加与各自时长。只付款、预约、领到装备、完成一潜及随行向导不计本方法完成项。 |
| `gas_and_compression_measures` | `purchased_breathing_air`; `compressor_electricity`; `compressor_petrol`; `compressor_lubricant`; `air_purification_cartridge`; `spent_purification_cartridge`; `compressor_condensate`; `spent_compressor_oil` | 质量、能量及件数 | kg; kWh; item | 以质量计净气量，或在中间台账以相容且声明参考状态的自由空气体积记录，经核实换算至相符千克供给基准。分列实际压缩电或燃料、过滤件及润滑剂。采用库存及完工充填记录、表计和接收实量。瓶内水容积、铭牌自由空气容量及表压变化本身不能当作气体质量或电耗。 |
| `mobility_care_and_assets` | `operator_van_travel`; `purchased_transfer`; `gear_rinse_water`; `gear_disinfectant`; `rinse_wastewater`; `cylinder_life_share`; `retired_cylinder_aluminium` 以及各相关装备行 | 距离、旅客距离、质量、体积及件份额 | vehicle-km; passenger-km; kg; m3; item | 实有可纳入交通、实物使用及气量各计。分别量实际淡水和收集废水并声明实际废物托管。具名耐用装备以相容整寿命依据分摊实物件份额。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 独立经营者接受持证客人的普通空气休闲岸潜委托，确立人员、适用潜点和两潜服务。 |
| starting_condition_role | 授权及持证是准备的前置，实际交换用量需要活动和资源记录。已实际准备或前往但之后弃用的地点仍有实际负担。 |
| product_classification_scope | 已交付的两次岸入休闲带潜，含有据气源及设备供给、独立试配和护理及真实经营性岸点通行。 |
| recursive_input_rule | 核对采购充气、潜店库存、各方设备、实际返回和经营行程及失败重试。按真实未完成组保留负担，仅结转一次对应活动。 |
| upstream_dataset_requirement | 对接有据呼吸空气供给或实际压缩和耗材、电力或燃料和车辆路段、相符可复用设备及制造商覆盖、水或清洁产品和有据处置。 |
| disclosure | 识别实际路径、完成人数、实际供气、自带或领用装备、经营或自理交通、实际使用、残余气、处置、共用原因及精确边界。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `scope_and_actual_delivery` | `completed_guided_shore_day`; `operator_van_travel`; `purchased_transfer` | 对应向导和客人自有据准备经两次岸潜至结案。纳入潜点专属带潜、经营装备及其真实提供的可归属往返或路段。客人自行前往作为不同边界记录。拒绝以培训、船潜、俱乐部会籍或独立出租取代。 | `unsd-96590`; `nanaimo`; `ocean-quest`; `dive-manly`; `buddy-dive` |
| `separate_fill_and_bottles` | `purchased_breathing_air`; `cylinder_life_share`; `compressor_electricity`; `compressor_petrol` | 以相符上游覆盖计入采购净气，或计实际自充投入。分段供给按各次充填凭据核对，不能用瓶容积、价格或发瓶量替换。分开瓶器份额、普通呼吸空气及向导或客人实际使用。捆绑租赁或充气清单仅取代其完整有据覆盖的项目。 | `nanaimo-air`; `nanaimo-rentals`; `bauer-air`; `luxfer-cylinder` |
| `equipment_and_return_boundary` | `gear_rinse_water`; `gear_disinfectant`; `rinse_wastewater`; `retired_cylinder_aluminium` 及所有装备行 | 分别记录经营方供给、租用及客人自带，保留独立凭据及实际领取运用。计客人和向导所用必要设备可举证的本服务使用份额，以及经营方实际控制或采购的归属维护及清洁。排除其他用途或带潜外私下维护，披露客人所带设备缺项。处置按真实托管和处理。 | `nanaimo-rentals`; `nanaimo`; `dan-care`; `diving-tia` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `fill` | 呼吸空气采购、充填及气站资源核算 | required | 区分采购、自充和库存转移。气站能源、耗材及残余仅对分项范围计量。 | 压缩空气供给 | 每参考流 |
| `dive` | 行程物流及实际岸入带潜 | required | 核实实际潜点往来、向导与客人、两次岸潜及安全返回结案。 | 参考服务 | 每参考流 |
| `equipment` | 归属装备、清洗和归还 | required | 识别实用气瓶、向导和客人装备及使用份额，核实实际清洁和退役。 | 耐用装备与维护 | 每参考流 |

每条交换标识独立材料、装备类别、能量、废物或完成服务。组合租价及供气装备只可说明边界，缺实据时不可替代物理用量。

### 过程：呼吸空气采购、充填及气站资源核算（`fill`）

#### 输入

##### 产品流

###### 水肺用净供给压缩呼吸空气（`purchased_breathing_air`）

用外购或已另建清单的实际净充填质量，与交付气量基准及供应方覆盖匹配。库存发瓶不当作新采购。按次收费时须有实交量或有据换算，瓶器制造或租用仅在未覆盖时分列。

- 选定流：水肺用净供给压缩呼吸空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_air`
- 来源：`nanaimo`; `nanaimo-air`; `nanaimo-rentals`; `luxfer-cylinder`

###### 现场呼吸空气压缩实际用电（`compressor_electricity`）

确认为电机设备时用实际无重叠表计或实测工况和有功功率。按净产气、运行工况或气站用户实测分配充填、附属负荷及必要待机。已被供方充填清单覆盖的量不叠加本项用电。

- 选定流：现场呼吸空气压缩实际用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_air`
- 来源：`nanaimo-air`; `bauer-air`

###### 现场呼吸空气压缩机用汽油（`compressor_petrol`）

仅在范围内现场已识别设备实为汽油驱动时纳入。记录同期实际供耗、油品和体积换算所需实有密度。所选供油清单未含燃烧时另计实际固定源燃烧。电动工艺不推定汽油用量。

- 选定流：现场呼吸空气压缩机用汽油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_air`
- 来源：`bauer-air`

###### 压缩机润滑油（`compressor_lubricant`）

按有效补充或换油记录计所用设备批准油品，使用库存差或实测体积和密度求质量。未核实设备不推断润滑剂，维护包已含油则不重计。

- 选定流：压缩机润滑油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_air`
- 来源：`bauer-air`

###### 呼吸空气净化滤芯（`air_purification_cartridge`）

按实际更换及运用记录计换装滤芯，核对规格和工况。按该耗材实际寿命的全部有用充气量或有据负荷分配。不由铭牌寿命或发瓶数推算更换量。

- 选定流：呼吸空气净化滤芯
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_air`
- 来源：`bauer-air`

#### 输出

##### 废物流

###### 单独收集的废呼吸空气净化滤芯（`spent_purification_cartridge`）

记录同期或通过寿命归属实际废弃的滤芯与滤材实测质量，确定接收方及实际处理类别。可返还滤芯的交接或收集与弃置分开。

- 选定流：单独收集的废呼吸空气净化滤芯
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_air`
- 来源：`bauer-air`

###### 收集的含油压缩机冷凝液（`compressor_condensate`）

仅在已识别设备、经分析或核实的废物说明、实测净质量及处理凭证均相符时按本类别计入冷凝液。不推定所有气站油润滑、水质已知或排至普通污水管。

- 选定流：收集的含油压缩机冷凝液
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_air`
- 来源：`bauer-air`

###### 单独收集的压缩机废润滑油（`spent_compressor_oil`）

仅计实际维护或换油已单独收集且有记录的废油，与冷凝液及滤材独立计量。使用实际托管方和有据接收处理。在设备内存留的油不作即刻弃置。

- 选定流：单独收集的压缩机废润滑油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_air`
- 来源：`bauer-air`

### 过程：行程物流及实际岸入带潜（`dive`）

#### 输入

##### 产品流

###### 岸入带潜经营用小客车往来（`operator_van_travel`）

按实际运营车辆记录装备或向导运送以及实际供客人接送。可核实回运、调位或空驶只计一次。用真实车型、燃料或电力、用途及相关乘员，排除客人自行安排的旅行。

- 选定流：岸入带潜经营用小客车往来
- 流属性/单位：距离 / vehicle-km
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_trip`
- 来源：`nanaimo`; `dive-manly`; `buddy-dive`

###### 岸入带潜采购公路客运接送（`purchased_transfer`）

采购的路段按实际可归属客运时，以实际覆盖人数乘真实距离并匹配供应方单位。车辆回程按相符覆盖只计一次。若购买的是整车，采用车辆基准，不重复加入同段客运。

- 选定流：岸入带潜采购公路客运接送
- 流属性/单位：旅客运输距离 / passenger-km
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_trip`
- 来源：`dive-manly`; `buddy-dive`

#### 输出

##### 产品流

###### 持证客人已完成的两潜岸入带潜（`completed_guided_shore_day`）

仅在证实适用客人实际完成普通空气两潜、返回复盘时计一件。分开记录证书、条件、时长、经营者结案及服务确认，不能由商业预约推定完成。

- 选定流：持证客人已完成的两潜岸入带潜
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：`fixed_value`
- 适用范围：`generic`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_excursion_dive`
- 来源：`unsd-96590`; `nanaimo`; `ocean-quest`; `dive-manly`

### 过程：归属装备、清洗和归还（`equipment`）

#### 输入

##### 产品流

###### 可复用铝制水肺气瓶寿命份额（`cylinder_life_share`）

按实用铝瓶的识别、核查实物和归属工况除以匹配整寿命工况建模。气瓶生产及维护仅在完整供气及租赁清单未覆盖时单列。空气质量和供方气体额定能力保持独立。

- 选定流：可复用铝制水肺气瓶寿命份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`nanaimo`; `nanaimo-rentals`; `luxfer-cylinder`

###### 可复用水肺铅配重寿命份额（`lead_weight_life_share`）

用实配配重铅的质量以及实际工况除以有据整寿命工况。核实材质和用途，避免与综合配重袋重合。仅在有证据时另记真实遗失，不假定铅排放或遗失系数。

- 选定流：可复用水肺铅配重寿命份额
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`nanaimo`; `nanaimo-rentals`

###### 开式水肺呼吸调节器寿命份额（`scuba_regulator_life_share`）

核对开式呼吸调节器实物组合、供给及使用时长，区分维护覆盖、自带及租用并匹配寿命工况。已含的随附件不重复建模。

- 选定流：开式水肺呼吸调节器寿命份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`nanaimo-rentals`; `dan-care`

###### 水肺浮力控制装置寿命份额（`buoyancy_device_life_share`）

记录实际浮力装置标识、实配天数或相关下水时数，并用相同量度计算全部寿命活动。真实另更换的部件按独立寿命分列，避免与租赁清单或配重重叠。

- 选定流：水肺浮力控制装置寿命份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`nanaimo-rentals`; `dan-care`

###### 水肺干式潜水服寿命份额（`scuba_drysuit_life_share`）

仅计实际用干衣，分开披露租赁和客人自带。核实衣物身份、组件覆盖、匹配的整寿命活动及实际工况。未下水的试穿不构成用潜，但相关已发生的准备仍归属。

- 选定流：水肺干式潜水服寿命份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`nanaimo`; `nanaimo-rentals`; `ocean-quest`

###### 水肺湿式潜水服寿命份额（`scuba_wetsuit_life_share`）

实际使用湿衣时用一件实际湿衣或相符整体服装。核对组件界面及相符整寿命工况。干衣和湿衣仅按实际为不同客人或人员所用及核实情况区分，不设替代用量。

- 选定流：水肺湿式潜水服寿命份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`nanaimo`; `nanaimo-rentals`

###### 潜水电脑寿命份额（`dive_computer_life_share`）

识别实际自带或租用潜水电脑及可归属使用，包括向导适用使用。与供应方或设备清单无重叠且确属重要时才另计电池或维修。

- 选定流：潜水电脑寿命份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`nanaimo-rentals`; `ocean-quest`; `diving-tia`

###### 一对水肺脚蹼寿命份额（`fin_pair_life_share`）

按相符供方口径和使用时间，以一对为一项有据装备。如供给单位为单只，则记录并一致换算。区分实际用具和留店备品。

- 选定流：一对水肺脚蹼寿命份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`nanaimo-rentals`; `ocean-quest`

###### 水肺面镜寿命份额（`mask_life_share`）

记录面镜真实供应及权属与使用寿命份额。该面镜和其他装备的冲洗或实际消毒用同一清洁批次范围。含在组合和单列资产的同一实物不重复计入。

- 选定流：水肺面镜寿命份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`nanaimo-rentals`; `dan-care`

###### 已安装呼吸空气压缩机寿命份额（`compressor_asset_share`）

用实核的设备型号、匹配设备清单及有据寿命工况。未含在供方气体清单时，在气站全部相容用户和所述服务间分配自产份额。采用实际工时和寿命依据，不以铭牌流量替代。

- 选定流：已安装呼吸空气压缩机寿命份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`bauer-air`; `nanaimo-air`

###### 水肺装备护理淡水供给（`gear_rinse_water`）

计相符批次装备冲洗及卫生护理用的实际淡水，含初装、换水和补水。共用按实际装备作业或合理负载在各活动用户分配，并匹配实际去向。客人独立清洗不纳入运营方。

- 选定流：水肺装备护理淡水供给
- 流属性/单位：体积 / m3
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`dan-care`; `nanaimo-rentals`

###### 经营方水肺装备消毒剂（`gear_disinfectant`）

识别实际使用且相配的产品及实测产品质量。采购浓缩品和稀释水分开，或按相符基准记录预配产品。没有通用配方、稀释率、作用时长或用量。

- 选定流：经营方水肺装备消毒剂
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`dan-care`

#### 输出

##### 废物流

###### 水肺装备护理废水（`rinse_wastewater`）

按去向独立实测清洗废水和护理液，已知时记录实际化学品或污染物覆盖。核对批内库存变化、滞留或蒸发及独立浓缩残液。仅凭实际路线记录对接接收处理。

- 选定流：水肺装备护理废水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`dan-care`

###### 单列处置的退役水肺铝瓶材料（`retired_cylinder_aluminium`）

按实际退役并核实转交的铝瓶材料质量，区分已证明分离的瓶阀和其他组件。独立建模时用相符寿命份额。继续用、调拨和归还不代表废弃，无有据方法和路线不计替代抵扣。

- 选定流：单列处置的退役水肺铝瓶材料
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`luxfer-cylinder`; `nanaimo-rentals`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_air_and_station` | `purchased_breathing_air`; `compressor_electricity`; `compressor_petrol`; `compressor_lubricant`; `air_purification_cartridge`; `spent_purification_cartridge`; `compressor_condensate`; `spent_compressor_oil`; `compressor_asset_share` | 先直接匹配可识别的采购或独立充填。在实际共用气站记录全部带潜、租赁、课程和其他充气用户，先归属可实测的分批用电。余下适用压缩作业、待机、残余及耗材，按经证实的气量或合理可比工况划分，体现不同工作负荷。滤芯材料按实际寿命及有效负荷归属。记录适用的真实空闲、测试、筛退和排放活动，即使未产出可用气。先核对物理母量和气体台账再分配。不能将整个气站归带潜，也不能按报价分配。 | `nanaimo-air`; `nanaimo-rentals`; `bauer-air`; `luxfer-cylinder` |
| `allocate_kit_and_care` | `cylinder_life_share`; `lead_weight_life_share`; `scuba_regulator_life_share`; `buoyancy_device_life_share`; `scuba_drysuit_life_share`; `scuba_wetsuit_life_share`; `dive_computer_life_share`; `fin_pair_life_share`; `mask_life_share`; `compressor_asset_share`; `retired_cylinder_aluminium`; `gear_rinse_water`; `gear_disinfectant`; `rinse_wastewater` | 按实际耐用件或已知质量追溯使用、托管及经营供给、租用或客带。采用同口径周次、天数或时长，将服务归属工况除以该实物的既往、当期及有据剩余工况，在全使用者中核对总寿命份额。单次租用不承受整件设备负担。实际共用冲洗或消毒先归属可实测的专批，再使用有物理依据的装备负载或实测护理时间分至全部服务对象。记录废物收集和真实去向。单列终态用相容寿命基准，不假设回收抵扣。 | `nanaimo-rentals`; `luxfer-cylinder`; `bauer-air`; `dan-care`; `diving-tia` |
| `allocate_operator_trips` | `operator_van_travel`; `purchased_transfer` | 对必要的独立经营段分别归属，包括装备回运和有证空驶。查清实际车辆移动、供应责任及受益人。共乘或混用按实际区段或有据且相容的货载、人数或活动份额分至全部用途，各车辆路径只计一次。向导和客人同乘公司的车不算额外采购客运。客人自行到店或潜点不进入经营行程。 | `nanaimo`; `dive-manly`; `buddy-dive` |
| `reconcile_incomplete_excursions` | `completed_guided_shore_day` 及各关联交换行 | 记录取消、替代、单潜和中止及其实际准备、气损、清洗和行程。明确结转时，将直接相关活动只归对应获验收重试一次；其他归属份额留在有记录且实际有合格产出的同类组。未用气瓶及携带装备回库存不产生第二次供给。完成分母不为正时不归一。退款、迟到或全额收费不能更改实际完成产出。 | `nanaimo`; `ocean-quest`; `dive-manly` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_excursion_fill` | fill | 与预定活动和未成功准备关联的气瓶发放及检查 | 活动前气瓶放行检查 | 活动及气瓶编号、合格约定日期及路线、发放前检查、充装关联、发放状态及取消或失败准备 | 按实际计划活动日核对发放气瓶及适用性。由充装编号核对 cp_air 的外购或现场充装；失败准备关联同一活动且不计产出。 | item; record | 逐次记录气瓶实际发放前检查、放行或拒发；发生替换、准备取消或未用归还时更新。 | 从该路线专用准备及实际充装或库存分派至向领队发放气瓶；将失败准备及领用但未用气瓶追溯至替换、取消或归还。 | 责任潜店实际的气瓶发放和核查点，以及实际向该库存交付气瓶的外部充装方。 | 每参考流 | 带日期的发放前检查及放行或拒发台账，关联活动、气瓶和充装编号；与 cp_air 的站点记录或供应方充装回执及未用归还或替换记录核对。 |
| `cp_excursion_dive` | dive | completed_guided_shore_day | 领队潜水履约及完成台账 | 活动及独立交付编号、匿名客人标识、领队记录、实际场址及日期、出行物理范围、安全及合格完成、事件、重试关联和不合格结果 | 按约定路线和资格核对实际领队活动日。每个合格的匿名客人与独立岸潜活动交付组合计一次。原尝试和重试关联同一交付；同一客人分别完成的独立活动分别计数。由活动编号关联充装、装备回收和随访，并保留尝试但未完成的活动。 | item; min | 逐名客人、逐次实际活动或重试登记两次入水事件、水面间隔、返回及完成判定，保留中止和未完成活动。 | 从领队现场说明和首次实际岸边入水起，覆盖两潜、水面间隔至核实返回及关联结项；保留中断或改期活动的实际时点与结项记录。 | 实际运营的开放水域岸潜点及现场说明、入水与返回位置，包括有据的替代潜点。 | 每参考流 | 将有明确范围的预约、资格核查及领队安排匹配匿名客人及活动日志，保留实际入水和返回时点、潜点和任何中断，并将客人确认或等效履约凭证与结项关联。 保留每次重试与同一独立交付的关联；同一客人完成多个活动时，保留各独立交付的证明。 |
| `cp_excursion_equipment` | equipment | 与同一完成活动关联的设备回收、事件及结项记录 | 装备回收及活动结项台账 | 活动、归还装备及气瓶编号、归还状态、实际缺失或损坏、事件和未解决工作 | 将复盘、装备及气瓶回收关联同一活动与设备服务记录。核对领用、归还和缺失；用于结项确认，不另计服务。 | item; record | 每次归还、复盘或保管交接时记录损坏、缺失和未用物项，适用时更新实际解决情况。 | 从潜后返回至核对装备及复盘，覆盖实际交还或未决装备事项的关闭；延迟及未用归还关联原领用记录。 | 经营方实际装备回收和复盘地点，以及实核的租用或其他发放装备及气瓶交还点。 | 每参考流 | 关联同次活动的装备及气瓶领还台账、状态、未匹配数量或事件记录及实际归还回执；将未决物项与已落实的保管归属或适用的护理及资产记录核对，避免重复计活动产出或装备供给。 |
| `cp_air` | fill | 采购充填或现场压缩呼吸空气及分离残余 | 充填凭证、发瓶记录、气站计量、库存及废物接收 | 气种、供方或设备、气瓶和充填标识、储组及待发库存、实净气和余气、实测状态和参考状态、kWh 或实测 W 与 h、燃料品种及质量、真实更换耗材、可用库存和损失、处置覆盖 | 将有据净气转移与库存平衡核对。采用独立核实的相同皮重称量，或实测流量及供方净气数据。自由气量换算核实状态压力、温度及基准一致。计量气站各段，识别滤芯和油并追踪实有分列废物。 按同一气瓶和充装编号核对充装、站点投入及气瓶领还记录。区分购入气源与现场压缩，将已归属及其他站内负荷核对至计量总量，每次交付充装只计一次。 | kg; m3 at declared reference conditions; kWh; h; item | 每次实际补充、工单、批充和退回，每表计时段及维护 | 采购、充气、储存、实发和返回及有关损失 | 实供潜店或外购供应方及真实接收者 | 每参考流 | 供方工单及设备、气体及能源日志、库存核对和实际接收入量。 |
| `cp_trip` | dive | 实际经营行程或采购客运段 | 行驶记录、货载及接送台账 | 行程、车辆及能源、长度、实际乘员及装备、用途、接向导、储点运输、回程调位、多用途及范围 | 实有里程或真实路线与调度及预约对应。按车辆或相符采购客运单位分别核实供给，归属空载及共用段；核对经营方交接，并排除客人自行前往。 | vehicle-km; passenger-km; kg | 每个有车型范围凭证的真实路段 | 所声明潜店或集合点至实际潜点和归返 | 真实潜店和岸点路径，或客运方 | 每参考流 | 无重叠的行车记录、经营方或供应方确认及实际用途，适用时用车辆皮重和载重。 |
| `cp_assets` | equipment | 实物装备和整寿命分配 | 资产、租赁、领用归还及部件服务工单 | 序列或本地可识别装备号、租用者或权属类型、设备及材料、供方生命周期覆盖、领取及归还条件、相容工况、先前实际及预计用途、维修、去向、退役、废料质量及实际处理 | 核对向导、客人和租赁设备标识。声明工况依据并核实租赁及设备清单范围，避免双计制造或服务。核实交付，独立采购运输单列，记录使用状态及所单列终态。 将实际充装和潜水使用关联至同一设备、部件与状态记录。核对全部使用方及剩余份额至有据资产寿命，对第三方及运营方清单中的设备、部件和退役负荷去重。 | item; kg; h; cycles; used-days | 各次实际发还、使用分配时段、维修或退役 | 各服务设备整寿命及每次岸潜 | 经营方、实际租用及客带装备 | 每参考流 | 实物记录和供方数据、周期数及估计条件、适用的实际处置接收凭据。 |
| `cp_care` | equipment | 归属经营方的冲洗及护理 | 水量表、带日期的清洗批次、产品领用及接收者记录 | 受护理装备和使用方、作业方式和使用产品、真实投料、水源及新鲜和留用水量、批次时段、相关蒸发和滞留、实际获准去向、返工及废液浓度 | 计量独立批次及相应排水，并核对实际产品和储量差。按真实使用凭证区分稀释或浓缩废液和处理。无关客人清洗及供方外场作业各自保持独立边界。 | m3; kg; item; h | 每次冲洗、护理、换批或接收 | 实际归还后及经营方交接日 | 经营方护理点或归属供方及已核实去向 | 每参考流 | 实际工序及计量记录、废物去向及产品、库存和作业依据。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_actual_dive_guests` | `completed_guided_shore_day` 及全部可归属投入和废物流 | Q 为实际对应组内完成所定两潜动线的匿名客人与独立岸潜活动交付的唯一组合数。同一客人分别完成的独立活动分别计数，包括在不同日期复购完成的活动。原尝试和重试关联同一交付，仅计合格完成一次。仅 Q 为正才以其除匹配实际量。核对结转或重试、未完成、复盘和设备以及余气，仅结算一次。取消、无关用户或仅完成一潜不计 Q，但相应适用负荷仍入账。 | cp_excursion_fill; cp_excursion_dive; cp_excursion_equipment; 匹配活动、库存和未完成台账 | 每完成两潜的持证客人次归属交换量 | `nanaimo`; `ocean-quest`; `dive-manly` |
| `reconcile_compressed_air_and_station` | `purchased_breathing_air`; `compressor_electricity`; `compressor_petrol`; `compressor_lubricant`; `air_purification_cartridge`; `spent_purification_cartridge`; `compressor_condensate`; `spent_compressor_oil` | 用记录净转移气量、相同皮重的实测前后气体质量差、或自由气体积乘同一声明参考状态下核实的密度。将期初可用储组及瓶库存加过界新增气，与期末库存、净发气（发气减实测退回）及实际有据损失和其他出气核对。边界内转移及报废排气各只在相应物理台账中结算一次。归属 kWh 取实际表计或实测 W 乘小时累加后除以 1,000。依真实基准汇总净燃料、润滑油、废固体、冷凝液和滤芯件数及份额。 | cp_air; 真实共用供给和实测; cp_excursion_fill; cp_excursion_dive; cp_excursion_equipment | 每完成人次分列的气体 kg、电量 kWh、废物 kg 和耗材件数 | `nanaimo-air`; `nanaimo-rentals`; `bauer-air`; `luxfer-cylinder` |
| `sum_operator_legs` | `operator_van_travel`; `purchased_transfer` | 每个实有且不重复的运营段累计车辆公里，包括归属回程或空驶。实际采购客运使用相符路径实际距离乘实际覆盖人数，单独报告。以完成人次归一前先匹配共用份额。 | cp_trip; cp_excursion_fill; cp_excursion_dive; cp_excursion_equipment; 驾驶或供方行程界面 | 每完成人次经营车公里或采购旅客公里 | `nanaimo`; `dive-manly`; `buddy-dive` |
| `apportion_gear_and_retirement` | `cylinder_life_share`; `lead_weight_life_share`; `scuba_regulator_life_share`; `buoyancy_device_life_share`; `scuba_drysuit_life_share`; `scuba_wetsuit_life_share`; `dive_computer_life_share`; `fin_pair_life_share`; `mask_life_share`; `compressor_asset_share`; `retired_cylinder_aluminium` | 对每个具名装备实物以单位清单乘归属工况除以可比的实核或有据整寿命工况。按件或铅配重的实际质量份额累加。单列已观察退役时，用有据处理质量乘同一相容寿命份额，仅在设备或租赁清单未含时纳入。未分配库存和临时借用归还不计退役。 | cp_assets; cp_excursion_fill; cp_excursion_dive; cp_excursion_equipment; 资产及出租覆盖 | 每完成客人的设备件份额、配重 kg 及独立退役质量 | `nanaimo-rentals`; `luxfer-cylinder`; `bauer-air`; `diving-tia` |
| `reconcile_physical_care` | `gear_rinse_water`; `gear_disinfectant`; `rinse_wastewater` | 对各批新鲜水、另购溶液内水量及期初液体与实际滞留、蒸发、结转及已排放或收集液体作核对。不能只用进水推断废水。按经营边界归属后，分别汇总有据消毒品质量及实测相容流。 | cp_care; cp_assets; 相符实际接收者 | 每完成客人的淡水及废水 m3 和相容实际产品 kg | `dan-care`; `nanaimo-rentals` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `actual_qualifying_day` | `completed_guided_shore_day` | 须有持证客人和实际向导、岸入而非船入、两次实际带潜、返回、实时时长和完整结案。记录换潜点、天气取消、重试、不完整日及未用领用物。付款和公开报价不足以证明履约。 | 授权和预约、实际带潜及客人记录、交接复盘文档 |
| `chain_of_custody_and_bounds` | 各支持交换及废物 | 披露采购、供给或自带以及实际充填及行程范围、气站工况、交通关系、相容寿命和接收及废物去向。识别余气、活动分配、皮重及寿命的不确定性。移交前区分独立实量与估计。 | 表计及供气资料、资产工单和工况、实际行程、冲洗及废物接收量 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `check_shore_guest_delivery` | `completed_guided_shore_day` | 拒绝课程或体验、仅一潜、乘船、替代气种、独立租赁充气、未持证或仅预约，以及发瓶数或座位作分母。核实普通空气开式作业、两次潜水记录和实际返回。 | `unsd-96590`; `nanaimo`; `ocean-quest`; `dive-manly` |
| `check_loading_return_and_allocation` | 全部归属投入或废物 | 拒绝充填或资产覆盖重合、用瓶容或铭牌估实际净气、单位不相容、残余和接收去向不可追踪、以及非经营方提供却归入的客人交通。比较时须匹配领用装备与寿命份额、实际潜水时长、交通边界、供气及护理。 | `nanaimo-rentals`; `bauer-air`; `luxfer-cylinder`; `dan-care`; `buddy-dive` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 独立经营带潜的一位持证客人完成普通空气两次岸潜的归属建模。 |
| allowed_use | 比较具相符实际活动、装备、气源和接送范围、实际潜点与护理责任的已完成两潜服务。 |
| excluded_use | 初学课程、体验潜水、自助租赁或充气、船潜、专业水下作业、设备销售及客人自理出行。 |
| required_metadata | 真实经营方和潜点、持证查验、完成潜次和用时、气瓶及气源角色、向导和客用装备来源、经营行程和处置。 |
| required_quality_disclosure | 未完或天气影响工作、结转、装备权属、实际净气量和气站分配、寿命和处置条件及不确定性。 |
| update_trigger | 岸入或船入、产出质量、气源技术、供具、使用后护理和处置边界、向导说明及经营交通实质变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-96590 | official_guidance | UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, p.528, subclasses 96512, 96520 and 96590. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 水肺服务明确属于 96590，区别俱乐部及设施服务。 |
| nanaimo | official_guidance | Nanaimo Dive Outfitters, Guided Dives, What to Expect and Guided Dives FAQ, retained operator page. https://www.nanaimodiveoutfitters.ca/guided-dives/ | 商业带潜、持证客人、岸潜、普通空气瓶及铅、自带或租赁、自理交通与潜点替代或取消。服务条款和实例不是个别履约记录。 |
| nanaimo-rentals | official_guidance | Nanaimo Dive Outfitters, Scuba Diving Gear Rentals, What We Rent, Packages and FAQ. https://www.nanaimodiveoutfitters.ca/dive-gear-rentals/ | 识别租品、配套供给及充气、领取归还和滚动库存，无寿命、实测使用或废物去向。 |
| nanaimo-air | official_guidance | Nanaimo Dive Outfitters, SCUBA Dive Gear Sales, Why shop for dive gear. https://www.nanaimodiveoutfitters.ca/dive-gear/ | 该店实际提供现场普通气体供应，另有其他气种。未披露实装设备、净气量或电量。 |
| ocean-quest | official_guidance | Ocean Quest Dive Centre, Personalized Guided Shore Dives, Experience Overview and What’s Needed. https://diveoceanquest.com/experience/personalized-guided-shore-dives/ | 另一加拿大经营者的两潜、另租及独立干衣培训；未公开各客人履约史。 |
| dive-manly | official_guidance | Dive Centre Manly, Snorkeling and Scuba Diving Questions, Guided Shore Dives. https://divesydney.com.au/snorkeling-and-scuba-diving-questions/ | 持证商业带潜一种含潜点往返及按需装备的配置。该处条款不作行驶量或加拿大供给依据。 |
| buddy-dive | official_guidance | Buddy Dive Resort, Your Buddies on Bonaire, 2026–2027 brochure, PDF p.24, guided shore service options. https://buddydive.com/wp-content/uploads/2026/08/Brochure-2026-2027-WEB.pdf | 两次带领岸潜可配气瓶及装备，分含或不含交通。价目不支持负载、里程、容量和履约。 |
| bauer-air | handbook | BAUER KOMPRESSOREN, JUNIOR II Premium Line, Technical Data and Details and Features. https://www.bauer-kompressoren.de/en_en/junior-ii | 电动及汽油驱动、工况、油水分离、滤芯和冷凝液的制造商设计证据。不将名义值和配置套用现场。 |
| luxfer-cylinder | handbook | Luxfer Gas Cylinders, Scuba Applications Brochure, July 2025, PDF p.2, L6X Aluminum PED table. https://www.luxfercylinders.com/wp-content/uploads/2025/07/Scuba-application-A4-July-2025-USA-V11.pdf | 自由气额定容量、水容积、空瓶质量及额定参数是分别量测的。经营方 AL80 不证明 Luxfer 规格或净气。 |
| dan-care | handbook | Divers Alert Network, Dive Operation Safety, Infection Control, operator preparation, rinsing and storage. https://dan.org/safety-tips-for-dive-operators/dive-operation-safety/infection-control/ | 经营方冲洗、产品、干燥及处置的证据框架。不采用任何量、化学配方或排水去向。 |
| diving-tia | handbook | Tourism Industry Aotearoa, Diving Activity Safety Guideline, June 2016 v1.2, PDF p.34, Participant Equipment. https://www.supportadventure.co.nz/assets/Dive-ASG-v2.2.docx.pdf | 带潜与自带装备区分，及工况与发放的行业背景。不做加拿大法律结论或采纳临床指引。 |
