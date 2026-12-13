---
pcr_id: pcr.community-social-and-personal-services.other-services.physical-well-being-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 公用电热干式桑拿访问服务

## 1. 范围与适用性

本 PCR 覆盖一名顾客实际完成的一次公共共用电热干式桑拿访问。指定干房由电热元件升至场地已记录的运行条件。此路线的游客使用不包括向炉石浇水或发生蒸汽服务。纳入有据准入、真实使用、干房预热、恒温运行、无人待命、专属通风、闭场和实际干房护理。公共设施和淋浴仅计实际供给且可归属的部分。蒸汽房、泳池及热水池、非归属场地、木火或烟熏桑拿、私人包场、单独销售的水疗、医疗和自主出行均在范围外。来源为 `unsd-97230`、`nvrc-pools`、`nvrc-rules` 和 `nvrc-delbrook`。

北温哥华娱乐与文化委员会公布 Delbrook 为实际公共水上设施，内有干式桑拿及独立蒸汽房。设施规则说明电热元件和不得向炉石浇水。资料显示 Delbrook 热水池关闭时桑拿仍开放，Parkgate 则有独立的干房加热装置更换停业。公共水上设施费率说明可购单次或使用通票。干房实际服务应按真实使用追踪，连同有据免另购桑拿票的适格顾客。场馆进门记录及公告开放时段不足以确认干房到访、停留时长和用热量。来源为 `nvrc-pools`、`nvrc-rules`、`nvrc-fees`、`nvrc-delbrook` 和 `nvrc-parkgate`。

Harvia 关于恒温器的解释区分实际启停与铭牌功率，专业电加热器资料识别控制和炉石部件，所列是可供公用桑拿的装备示例。家用示例及商业铭牌均不给出游客运行条件、公共实际功耗和工况的默认值。Vantaa 市政整修及经营规则证明公用电桑拿可分期维护，并有与烟熏房分售的电热准入。不能据此推定 Delbrook 在役设备或湿度管理。座凳及炉石维护指引仅为有据实做时的物料类别提供依据。来源为 `harvia-duty`、`harvia-club`、`harvia-care`、`vantaa-repair` 和 `kuusijarvi-access`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.physical-well-being-services |
| classification_refs | CPC 3.0 97230，较窄。公共共用非医疗电热干式桑拿实际访问。 |
| covered_products | 一人完成的热干房实际使用及其可归属准备、运行、沐浴或更衣支持和护理。 |
| excluded_products | 整体水上场馆准入、仅游泳或蒸汽房、湿式或烟熏路线、私人包场、医疗、单独销售的休闲服务及自理出行。 |
| representative_product | 一位参与者在满足条件的公共干式电热桑拿房实际完成一次可核实访问。 |
| production_route | 核实可用及准入 → 实际预热控温 → 接待并观察合格使用 → 记录离场及运行状态 → 分配归属支持、清洁和维护。 |
| market_state | 经营者已实际向完成访问的参与者交付合格热干房服务。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一人实际完成一次公共共用非医疗电热干式桑拿访问。 |
| How much | 一名适格人员每个完成访问计一件。同一次访问多轮进房仍为一件，另记累计实际在房时间。 |
| How well | 核实在役电热干房、当地有据运行条件、获准且实际使用干房，以及有据结束或离场。仅到公共区域、热工路线不符、停机未成、取消或无人运行分列。 |
| How long or cycle | 从适格准入和进入到真实干房使用并最终离开。分别计在房时长、离开间歇和再次进入，以及实际开门、预热及清场各时段。 |
| reference_flow_link | `completed_public_dry_sauna_visit` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一人完成的公用电热干式桑拿访问 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 场地及干房标识; 实际公共准入及适格性; 电热和干房规则; 实有进房访问及停留; 热工范围和各状态时段; 专属及共用供给份额; 淋浴和清洁水边界; 设备寿命和维修; 实有废物去向与停机覆盖。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `actual_completed_dry_sauna_visit` | `completed_public_dry_sauna_visit` | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每人须在合格时段实际使用受评电热干房并完成访问才计一件。同访重复进房仍计一件，另测每位停留。门禁扫码、容积容量、理论吞吐及泳客人数不能代替实完成人次。 |
| `measure_disjoint_energy` | `dry_sauna_heater_electricity`; `dry_sauna_ventilation_electricity`; `dry_sauna_lighting_electricity`; `dry_sauna_combined_electricity`; `dry_sauna_shared_facility_electricity`; `dry_sauna_shower_electricity`; `dry_sauna_shower_thermal_energy` | 能量 | kWh; MJ | 用实测 kWh，或经验证有功功率和各状态实际时长。用实测热能 MJ 或实际供热范围内独立可验证的热量平衡。能量换算 1 kWh = 3.6 MJ。不能从额定热输出推算实耗，与现场用电所表征的同一供热不得重复计热能。 |
| `compatible_material_and_water_basis` | `dry_sauna_shower_mains_water`; `dry_sauna_room_cleaning_water`; `dry_sauna_bench_cleaner`; `dry_sauna_heater_asset`; `replacement_sauna_resistance_element`; `replacement_dry_sauna_heater_stones`; `replacement_dry_sauna_bench_board`; `collected_dry_sauna_wash_wastewater`; `discarded_dry_sauna_heater_stones`; `discarded_dry_sauna_resistance_element` | 体积、质量及物品数量 | m3; kg; item | 分别评估供水及可归属污水体积 m3，物料以实际相容产品或成分质量 kg，组件用有据件数份额。必要时用产品浓度或实测密度，分列维修、库存及接收凭据。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 公用电热干房已识别，由经营者按公共准入及记录的操作要求准备并开放。 |
| starting_condition_role | 准入允许进入，真实干房使用及完成访问才计参考流。准备、空档、闭场和护理即使无人完成也有适用实物活动。 |
| product_classification_scope | 公共共用电热干式桑拿的非医疗服务，较窄的保健服务子类。独立预约或同场地开放的其他水上、水疗产品分列。 |
| recursive_input_rule | 区分专属和共用电力、实有淋浴热水、归属耗材、外购维护或实物交换、实际设备及接收处置。相同实物覆盖只链接一次。 |
| upstream_dataset_requirement | 采用实际供电、相符热能与水源、确切加热器及部件覆盖、实际配方物料路径及核实处置。 |
| disclosure | 记录设备及控制方式、真实访问及采样依据、实有工况和功率状态、公用和干房流量、维护处置、数据范围及不确定性。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `main_dry_room_gate` | `completed_public_dry_sauna_visit` | 须公共电热干房真实使用、有据离场及匹配运行。区分独立蒸汽室、泳池和热水池、医疗及私用租房。场馆票仅是准入凭据。 | `unsd-97230`; `nvrc-rules`; `nvrc-pools`; `nvrc-fees`; `nvrc-delbrook`; `kuusijarvi-access` |
| `track_suitable_heat_and_shared_sources` | `dry_sauna_heater_electricity`; `dry_sauna_ventilation_electricity`; `dry_sauna_lighting_electricity`; `dry_sauna_combined_electricity`; `dry_sauna_shared_facility_electricity`; `dry_sauna_shower_electricity`; `dry_sauna_shower_thermal_energy` | 纳入适用的专属加热、实际热工状态及干房通风、正常开场闭场和护理。更衣淋浴支持由实有归属量计。干房组不承担蒸汽发生和泳池设备。有实测并能在研究模型中建立时才披露实际热回收及其分配。 | `nvrc-rules`; `nvrc-delbrook`; `nvrc-parkgate`; `harvia-duty`; `harvia-club` |
| `actual_maintenance_and_water_routes` | `dry_sauna_shower_mains_water`; `dry_sauna_room_cleaning_water`; `dry_sauna_bench_cleaner`; `dry_sauna_heater_asset`; `replacement_sauna_resistance_element`; `replacement_dry_sauna_heater_stones`; `replacement_dry_sauna_bench_board`; `collected_dry_sauna_wash_wastewater`; `discarded_dry_sauna_heater_stones`; `discarded_dry_sauna_resistance_element` | 须有实际淋浴和清洁、确切备件材料、湿作业处理及接收凭证。遵守实际场地炉石用水规则。外购服务采用相符完整上游或互不重叠实物交换。直接排放仅在物质和受纳区室有据时列入。 | `nvrc-rules`; `nvrc-parkgate`; `harvia-care`; `harvia-duty`; `vantaa-repair` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `room` | 公共干房运行和实际完成访问 | required | 追踪已付费或有相符权益的真实使用、加热设备、热状态和设备附属用电。 | 参考服务 | 每参考流 |
| `support` | 实际归属共同场地和淋浴 | conditional | 经营者实际供给或采购且可举证归属时，分列设施、用水及热能。 | 共用支持 | 每参考流 |
| `care` | 干式桑拿设备、维护和实际废水废物 | required | 衔接安装史、实有部件、护理工单及实际物量与分开处置。 | 设备和护理 | 每参考流 |

### 过程：公共干房运行和实际完成访问（`room`）

#### 输入

##### 产品流

###### 干式桑拿加热器用电（`dry_sauna_heater_electricity`）

计加热回路实际独立 kWh，覆盖预热、恒温启停、空档开放及实有故障恢复。无法拆分设备和辅助时使用干房合并回路行。状态变化按实际温度记录识别。

- 选定流：干式桑拿加热器用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：`nvrc-rules`; `harvia-club`; `harvia-duty`

###### 干式桑拿专属机械通风用电（`dry_sauna_ventilation_electricity`）

仅在独立计量或经有据拆分时计干房风机实际用电。观察开门前、使用、空档及干燥。共用通风先计量再分配，同回路仅计一次。

- 选定流：干式桑拿专属机械通风用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：`nvrc-rules`; `vantaa-repair`

###### 干式桑拿专属照明用电（`dry_sauna_lighting_electricity`）

识别实际灯具、回路和含清场时段的实际用灯。区分干房、淋浴和泳池照明。仅当不属于已列总表时列有据独立用量。

- 选定流：干式桑拿专属照明用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：`nvrc-pools`; `vantaa-repair`

###### 干式桑拿合并回路用电（`dry_sauna_combined_electricity`）

子回路无法拆分时，将实测干房馈线作为一项。标明覆盖的加热、控制、照明和通风。仅计计量范围无重叠的其他插口或回路负荷。

- 选定流：干式桑拿合并回路用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：`nvrc-rules`; `harvia-club`

#### 输出

##### 产品流

###### 一人完成的公用电热干式桑拿访问（`completed_public_dry_sauna_visit`）

同一访问中，在符合条件时段实际使用已加热干房且离场的合格人员计一次。核实准入和完成，单列同访多轮入房。预约、场馆门票、仅泳池或蒸汽房、进房未成及维护不作完成访问。

- 选定流：一人完成的公用电热干式桑拿访问
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：`fixed_value`
- 适用范围：`generic`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_visit`
- 来源：`unsd-97230`; `nvrc-rules`; `nvrc-pools`; `nvrc-delbrook`

### 过程：实际归属共同场地和淋浴（`support`）

#### 输入

##### 产品流

###### 支持干式桑拿的共用设施用电（`dry_sauna_shared_facility_electricity`）

仅归属有据共用通行、通风、更衣或其他实际辅助电量。剔除单列干房负荷和独立建模的热水电量。泳池循环及蒸汽设备由各自服务承担。

- 选定流：支持干式桑拿的共用设施用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_shared`
- 来源：`nvrc-pools`; `nvrc-delbrook`; `nvrc-rules`

###### 可归属干式桑拿访问的淋浴自来水（`dry_sauna_shower_mains_water`）

计实际可归属淋浴供水，含实际冷热水体积，与水加热能量分开。共用淋浴需分配，分记混合水和被加热用水。外购热水清单已含的水量不再计入。

- 选定流：可归属干式桑拿访问的淋浴自来水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water_support`
- 来源：`nvrc-rules`; `nvrc-pools`

###### 独立计量的桑拿淋浴水加热用电（`dry_sauna_shower_electricity`）

若现场以有据电设备供热水，计实际归属用电，包括有据储存和配给损失。记录热水设备计量范围。外购热能仅按实际无重叠份额另计。

- 选定流：独立计量的桑拿淋浴水加热用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water_support`
- 来源：`nvrc-rules`; `harvia-duty`

###### 供应桑拿淋浴水加热的外购热能（`dry_sauna_shower_thermal_energy`）

实际有独立热源供应时计相容的外购实交热量。依据实有水温和供给边界做有据热量核算。供方已覆盖的供热不叠加场内电力或燃料。

- 选定流：供应桑拿淋浴水加热的外购热能
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water_support`
- 来源：`nvrc-rules`; `harvia-duty`

#### 输出

### 过程：干式桑拿设备、维护和实际废水废物（`care`）

#### 输入

##### 产品流

###### 干式桑拿表面清洁用自来水（`dry_sauna_room_cleaning_water`）

按实测或核对的实际干房及归属周边湿式清洁供水计。区分泳池及池畔清洗。不可推定游客在加热器上浇水。

- 选定流：干式桑拿表面清洁用自来水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`nvrc-rules`; `harvia-care`

###### 干式桑拿座凳清洁剂（`dry_sauna_bench_cleaner`）

如实际使用，识别产品及浓度、配方品净质量、退库或耗量。按实际工单计。另有显著不同的清洁产品应按已识别品类另列。

- 选定流：干式桑拿座凳清洁剂
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`harvia-care`; `nvrc-rules`

###### 在役商用电热干式桑拿加热器（`dry_sauna_heater_asset`）

分配相符的商业已安装加热器，记录石料及控制器是否覆盖和实际配置。保留核实的既往使用与换件。Delbrook 不推定使用特定品牌机型或目录铭牌。

- 选定流：在役商用电热干式桑拿加热器
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`harvia-club`; `nvrc-parkgate`; `vantaa-repair`

###### 电桑拿替换电阻加热元件（`replacement_sauna_resistance_element`）

仅计有据安装部件、独立采购范围及有效工况。记录前后替换件覆盖，避免与整机包重计。停机或报价不能证明换件发生。

- 选定流：电桑拿替换电阻加热元件
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`nvrc-rules`; `nvrc-parkgate`; `harvia-club`

###### 核实干式桑拿加热器的替换炉石（`replacement_dry_sauna_heater_stones`）

识别实际购用的岩石类型及加装或更换质量。区分重摆再用、采购储存及实际装入。用相容工况或维护期分配，并避免与初始装填重计。

- 选定流：核实干式桑拿加热器的替换炉石
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`nvrc-rules`; `harvia-club`; `harvia-duty`

###### 干式桑拿替换木座凳板（`replacement_dry_sauna_bench_board`）

计真实作业中有据木材种类、质量和已装份额。再用件记录继续运用。若实际发生，区分另购饰面材料和另行处置的废木材。

- 选定流：干式桑拿替换木座凳板
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`harvia-care`; `vantaa-repair`

#### 输出

##### 废物流

###### 干式桑拿淋浴及清洁收集废水（`collected_dry_sauna_wash_wastewater`）

将实际归属的淋浴或护理废水追溯至有据管网或接收者。核对分量计量或有据水量平衡及结转损失。其他场地排水、单收浓缩液及有据直接排放物质不得混入该项排水。

- 选定流：干式桑拿淋浴及清洁收集废水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water_care`
- 来源：`nvrc-rules`; `harvia-care`

###### 废干式桑拿炉石（`discarded_dry_sauna_heater_stones`）

按实弃或送达接收者的石料质量及明确材质计。完好保留和再用石料延续库存，并记录转移。每次换石不得假定原装石料全量处置。

- 选定流：废干式桑拿炉石
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`harvia-duty`; `harvia-care`

###### 废干式桑拿电阻加热元件（`discarded_dry_sauna_resistance_element`）

识别拆下元件、称量质量和有据接收方。退件修理与废弃分开，换件或维护清单未含处置时才单列。

- 选定流：废干式桑拿电阻加热元件
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`nvrc-rules`; `nvrc-parkgate`; `harvia-club`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `attribute_room_ready_and_failed_periods` | `completed_public_dry_sauna_visit`; `dry_sauna_heater_electricity`; `dry_sauna_ventilation_electricity`; `dry_sauna_lighting_electricity`; `dry_sauna_combined_electricity` | 专属负荷先按实际房间及运营期归属。计开门预热、控温运行、有人和无人、待用、归属干燥和护理、检查及故障中断与恢复。可证转移的负担只随对应后续合格访次或运营组一次并从原组扣除。零产出期及其负担单列，分母不得为零。不同房间或模式共用且影响实质时，先以分表或有据实测工况拆分再归一。 | `nvrc-rules`; `nvrc-delbrook`; `nvrc-parkgate`; `harvia-duty` |
| `apportion_actual_common_uses` | `dry_sauna_shared_facility_electricity`; `dry_sauna_shower_mains_water`; `dry_sauna_shower_electricity`; `dry_sauna_shower_thermal_energy`; `collected_dry_sauna_wash_wastewater` | 单独列出实有专属回路和水支路。共用更衣、淋浴、进门和空气调节的余量，以适合资源的实测物理因子，如实际淋浴量、相容占用时段或所服务面积时段，分配至全部受益用途。记录兼顾多活动的用户，避免同一人的同一设施使用重复归属。各份额及明示未分配余量与总量对账。泳池和蒸汽房的独立负荷不进干房。票价、通票售出量和建筑面积不能单独决定用途。 | `nvrc-pools`; `nvrc-rules`; `nvrc-delbrook`; `nvrc-fees` |
| `allocate_life_and_upkeep` | `dry_sauna_heater_asset`; `replacement_sauna_resistance_element`; `replacement_dry_sauna_heater_stones`; `replacement_dry_sauna_bench_board`; `dry_sauna_room_cleaning_water`; `dry_sauna_bench_cleaner`; `discarded_dry_sauna_heater_stones`; `discarded_dry_sauna_resistance_element` | 采用安装设备范围和过去及未来用途，用实际本期归属工况除相容整寿命工况。换件及重大更新按可验证有效工况份额计算。保留资产及再用炉石留在服役清册，常规作业用量归实际支持的相容运营。仅设备或维修内容未已涵盖处置时另列。 | `harvia-club`; `harvia-care`; `harvia-duty`; `nvrc-parkgate`; `vantaa-repair` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_visit` | room | 真实公用干房合格访问 | 去识别进房观察、准入及故障记录 | 干房标识、准入凭据、唯一访问匹配、进出房、回次和在房时间、室内热工条件、管制停用、故障、失效或转换方式、取消及后续续作 | 将匿名开始、结束与在同一合格房间的使用及同时段条件核对。全面观察不可得时用已核实计数或分层样本，报告代表性和不确定性。 | item; min; h; °C | 每次访问或按房间和热状态验证的代表性时段 | 对应访问组及预热、用房、用后状态、适用继续交付 | 实际干房，不以整体场馆门厅作计数边界 | 每参考流 | 实有用房及完成、运行记录和观察涵盖 |
| `cp_power` | room | 干房加热及其他独立电量 | 校准分时表、回路和实际状态台账 | 设备与线路、匹配供电、电量或实测 W、时间戳、设定与实测温度、开场、预热、有人及无人恒温、停机、通风照明、维护、故障及恢复 | 用独立分时表或实际各有据状态有功功率及时长。把恒温需求和实际热量、功率分开记录，区分控制、加热、风机及灯具。对子表及总表对账，披露整房回路或未分配余量。 | kWh; W; h; °C | 每计量区间或有据匹配状态抽样 | 代表性运行、无产出及维护期间 | 被评干房及实际计量接口 | 每参考流 | 校准计量范围、状态和房间条件及真实计时 |
| `cp_shared` | support | 实际支持干房的共用场地需求 | 公用工程及用量范围、设施界面及实际观察 | 共用总负荷、干房或池水和蒸汽分表、区域和服务对象、各受益者实测因子、时长与面积、未分配用量 | 核实空间及机电界面与表计，选有实际因果的因子，核对归属余量及共用服务覆盖的全部用户。若通风或热回收服务其他区域，记录分开实物流量及对应关系。 | kWh; person-h; m²·h | 各适用区间或共用活动验证抽样 | 与干房组和其他共用受益活动工况相容 | 水上设施有据共用支持，其他区域只计合理份额 | 每参考流 | 实测、设施范围图、全体用量因子及分配对账 |
| `cp_water_support` | support | dry_sauna_shower_mains_water; dry_sauna_shower_electricity; dry_sauna_shower_thermal_energy | 淋浴给水及加热计量台账 | 淋浴支路、实际流量及表计和区间编号、购入自来水、分开实测本地 kWh 或热表读数、进出水温和使用量、供应覆盖 | 计量可归属实际淋浴给水及用电或购入热量。按表计及时段核对总表，各供给端只计一次；按支路和区间关联排水记录。 | L; kWh; MJ; °C | 逐次记录可归属的淋浴使用，或逐个匹配的供水和供热计量时段记录。采用使用抽样时，验证其对各淋浴支路和运行状态的代表性。 | 与干桑拿房访问队列匹配，自开场至闭场，涵盖正常运行以及影响共用支路的停用或清洁时段和实质性热水蓄量变化 | 实际服务于被评干桑拿房的专用或共用淋浴点，包括自来水进水或支路表、当地用电接口或购热表以及进出水温度测点 | 每参考流 | 核实供给来源和供方覆盖，保留经校准的支路表及温度仪器、带时间的读数，以及与实际受益用户关联的代表性观测。共用供水和供热与上级表计对账，区分供出的热量和已为该供热计量的能源，并与排水记录关联。 |
| `cp_water_care` | care | collected_dry_sauna_wash_wastewater | 收集废水及排水记录 | 排水口及支路编号、观测区间、实际直排与收集量、实测体积或有据平衡、来源贡献和最终接收方 | 在排水边界追踪实际处理或收集排水，按相符支路及时段核对淋浴和保洁输入、留存水及损失。排除无关排水，不重记管路内部转移。 | L; kg | 逐个淋浴或清洁排水记录时段以及每次实际收集或接收交接记录。对采用抽样观测的排水说明覆盖及代表性。 | 与淋浴及护理记录一致，覆盖开场至闭场及清洁或补救时段，包括停用期间的排水以及实质影响水平衡的期初或期末留存水量 | 经核实的淋浴及干桑拿房护理排水口和有因果归属的共用支路，以实际排口或收集交接边界及确认的处理接收方为准 | 每参考流 | 带日期的排水口及计量时段编号、经校准的排水读数或与淋浴和清洁记录匹配的有据平衡、蓄量和损失对账，以及经核实的接管或收集和处理凭证。确认排除无关排水口及内部转送。 |
| `cp_care` | care | 实际护理用水和清洁剂 | 清洁工单、领料回单、投用计量和作业记录 | 实际房间和时段、实用化学品及安全数据、配方品、用水、单计稀释用水、滞留、洒漏或收集和排放 | 记录工单、实测水及称量或对账材料。与 cp_water_support; cp_water_care 排水核对，排除独立池水及池畔清洁，分收浓缩液或真实直接物质排放须有实物依据。 | m3; kg; h | 每次适用或记录涵盖的代表性护理作业 | 清洁及补救与归属报告区间相符 | 干房及因果归属的共用支持区 | 每参考流 | 工单、产品和库存凭据、真实水及相应处置或回用 |
| `cp_asset` | care | 在役加热器及更换元件、炉石、木板和处置 | 采购及安装清册、工单及接收记录 | 真实加热器款型、原配及实有部件和石料、在役资产、更换及序列或其他标识、历史及预计相容整寿命工况、实有小时和维护、再用件、报废量及去向 | 验证安装和更新资产及供应覆盖，按历史和有据剩余工况为实有利用分配，对账备件。称实际退出废件或采用匹配的接收净量，分列处置且与前序服务去重。 | kg; item; h; cycles | 按安装、检修、更换或退役以及报告期核对 | 全寿命基准和包括既往运用的实际工况 | 实际干房或核实的工场及接收处 | 每参考流 | 资产及工单档案、有效工况、库存转移记录和接收凭证 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_completed_visits` | `completed_public_dry_sauna_visit` 及所有可归属交换 | N 为所评相容组有据且唯一的实际完成访问人次。同次重复进房仍计一件，另加总实际在房时分。抽样按运行状况分层并披露有据外推和不确定性。N 为正时用 N 除相容归属物量。零产出负荷或有据适用结转单列。 | cp_visit; 实际组别及干房运行日志 | 一次实际干房访问及每参考流归属量 | `nvrc-rules`; `nvrc-pools`; `nvrc-delbrook`; `nvrc-parkgate` |
| `meter_states_and_site_shares` | `dry_sauna_heater_electricity`; `dry_sauna_ventilation_electricity`; `dry_sauna_lighting_electricity`; `dry_sauna_combined_electricity`; `dry_sauna_shared_facility_electricity` | 累加互不重叠实测分时 kWh，或实测有功 W 乘状态真实小时并除 1,000。共用余量先从总表剥离直接量，再乘干房实测因子占同因子全部受益用途之比。加热、风机和照明已归属及未分配量只核一次。其他服务实有热回收时须记录物理转移和相容的计量范围。无通用减量或信用。 | cp_power; cp_shared; cp_visit; 同步运营状态 | 每完成访问的 kWh 及不重叠计量范围和能量核对 | `nvrc-rules`; `nvrc-pools`; `harvia-duty`; `harvia-club` |
| `balance_water_thermal_and_care` | `dry_sauna_shower_mains_water`; `dry_sauna_shower_electricity`; `dry_sauna_shower_thermal_energy`; `dry_sauna_room_cleaning_water`; `dry_sauna_bench_cleaner`; `collected_dry_sauna_wash_wastewater` | 相容供热估量采用实际热水质量乘对应单位水比热乘实测温升，说明实有损失、储量变更、来源及供应商范围。相同制热的实际能源供给已计时不再把产生热量相加。另作水量平衡，在同一实物范围内将供水及期初存量与实有收集排水、实质蒸发、滞留或转移及期末储量核对。淋浴和清洁的中间用水分别用于归属，但不重复扣减。直接排放须有物质、路径和数量。计可归属清洁剂实耗，各归属实物量以 N 为分母。 | cp_water_support; cp_water_care; cp_care; cp_shared; cp_visit; 水量、电热及接收范围记录 | 每完成访问 m3、kWh 或 MJ 及配方品 kg，并有范围平衡 | `nvrc-rules`; `harvia-duty`; `harvia-care` |
| `calculate_current_asset_and_treatment_share` | `dry_sauna_heater_asset`; `replacement_sauna_resistance_element`; `replacement_dry_sauna_heater_stones`; `replacement_dry_sauna_bench_board`; `discarded_dry_sauna_heater_stones`; `discarded_dry_sauna_resistance_element` | 核实设备或材料量乘本期归属工况与全部实际及有据预计用途的相容整寿命工况之比。常规更换依据实际装入量及与总成不同的有效期。本独立建模处置按相符实撤处理重量及对应设备有效寿命归属一次，完整维修或设备清单已覆盖的处置不再计。核对保留和退料，再以 N 归一。 | cp_asset; cp_visit; 工单及来源和接收范围 | 每完成访问的设备件份额、投入及另行处理质量 kg | `harvia-club`; `harvia-care`; `harvia-duty`; `nvrc-parkgate`; `vantaa-repair` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `actual_qualifying_dry_room_activity` | `completed_public_dry_sauna_visit` | 核实干房实际运行及适格访客进出，并匹配实际模式、温度和使用时段。共用场馆准入、蒸汽房或泳池使用不能代替。记录重试、失败、抽样和无产出期间。 | 场地房型及现地规则、行为观察、到访与状态记录 |
| `scope_matched_utility_and_service_evidence` | 干房、辅助和护理交换行 | 记录各表计覆盖、共用因子、实有水热平衡、维护及有效寿命、处置和未计量或待核来源。核实未使用家用或铭牌值及外场历史示例作实绩量。 | 表计及运行位置、供用和废物凭据、库存和运营或维修工单 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_room_and_visit` | `completed_public_dry_sauna_visit` | 要求已识别电热干房、非医疗的共享公共准入、在合格条件真实进入、完成访问并区分重复进房、停机及无产出。一般入场、蒸汽房及私用房不能替代。 | `unsd-97230`; `nvrc-pools`; `nvrc-rules`; `nvrc-fees`; `nvrc-delbrook` |
| `validate_heat_allocation_and_meter_coverage` | `dry_sauna_heater_electricity`; `dry_sauna_ventilation_electricity`; `dry_sauna_lighting_electricity`; `dry_sauna_combined_electricity`; `dry_sauna_shared_facility_electricity`; `dry_sauna_shower_electricity`; `dry_sauna_shower_thermal_energy` | 检查热状态边界、总电表和分表对同一 kWh 去重，拒绝无据替代减排或共用比例，以及仅凭额定值套用季节默认量。计算前核实热网或外购热、自产电热及各共用份额的相容性。 | `nvrc-rules`; `nvrc-pools`; `nvrc-parkgate`; `harvia-duty`; `harvia-club` |
| `validate_material_receiver_and_waste` | 全部用水、资产、护理及废物行 | 要求真实流身份和相容寿命。在有独立表计时区分清洁及淋浴，说明异常平衡和处理、分列接收者和再用部件。拒绝推定清洁、炉石浇水量或仅由家用指引推知的维护投放量。 | `nvrc-rules`; `harvia-care`; `harvia-duty`; `nvrc-parkgate`; `vantaa-repair` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 人均次完成的非医疗公共共用电热干式桑拿归因评价。 |
| allowed_use | 比较匹配场地干房条件及公共准入、实际时长及占用、相容场地和淋浴支持及设备寿命的真实干式电热使用。 |
| excluded_use | 整体场馆通行、泳池或蒸汽浴、烟熏或湿式加热、私人包场、无关水疗及医疗。 |
| required_metadata | 房间及场地、实际加热或其他回路及状态、实际访问及热状态条件、中断及失败结转、表计、淋浴共用范围、物料和实际去向。 |
| required_quality_disclosure | 可用及维修状态、未完成或重大运行区别、访次抽样、供用分配和报告期、设备真实历史及条件材料处置缺口。 |
| update_trigger | 准入方式、加热或湿度路线、部件更换或供给和通风、计量边界、共用范围或实际场内处理改变。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-97230 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, p. 532, 97230. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 保健服务含桑拿和蒸汽浴，排除医疗。本方法选公共电热干房。 |
| nvrc-pools | extension_guidance | NVRC, Pools, Delbrook and facility table under Waves, lanes, dry saunas, whirlpools & more! https://www.nvrc.ca/pools | 实有具名公共设施分列干式桑拿及蒸汽房。场馆准入不能证明实访、热工状态或实耗。 |
| nvrc-rules | extension_guidance | NVRC, Follow the rules to keep our aquatic facilities clean & safe, Respect the equipment and Keep it clean and safe. https://www.nvrc.ca/notices-events-blog/whats-new/follow-rules-keep-our-aquatic-facilities-clean-safe | 明确干房、电热元件和禁止炉石浇水，并描述共用淋浴与场地清洁。池畔冲水不能证明干房实用量。 |
| nvrc-fees | extension_guidance | NVRC, Fees effective January 5, 2026, swimming and Active/Flex admission. https://www.nvrc.ca/programs-memberships/register-program/fees | 场馆准入机制。泳池入场与费用类别不能证明干房访次或桑拿单独收费。 |
| nvrc-delbrook | extension_guidance | NVRC, Delbrook hot tub closed. https://www.nvrc.ca/notices-events-blog/notices/delbrook-hot-tub-closed | 热水池维护停机而桑拿、蒸汽房与泳池仍开放，各活动及运行状态不同。 |
| nvrc-parkgate | extension_guidance | NVRC, Parkgate steam room is now open. The sauna remains closed. https://www.nvrc.ca/notices-events-blog/notices/parkgate-steam-room-now-open-sauna-remains-closed | Parkgate 桑拿换炉待到货、蒸汽房独立重开，并列 Delbrook 为其他干房。不推定机型或计量损失。 |
| harvia-duty | extension_guidance | Harvia, FAQ about the energy consumption of sauna bathing, sections 1–2 and 4. https://www.harvia.com/en-US/ideas-and-trends/sustainability-and-safety/faq-about-the-energy-consumption-of-sauna-bathing/ | 恒温控制元件启停、空气与房体及炉石加热、维护。不能由家用运行时长、负荷比例、舒适条件和电耗示例推定公共运行。 |
| harvia-club | handbook | Harvia, Club K15G professional heater, HRKG150400, Technical Features and Weights. https://www.harvia.com/en/products/HRKG150400/club-k15g-150-kw-steel | 示例商用电加热器、独立控制器及炉石，不表示 Delbrook 实有该设备或采用其规格数值。 |
| harvia-care | extension_guidance | Harvia, 5 sauna maintenance tips, steps 2–5. https://www.harvia.com/en/ideas-and-trends/inspiration/5-sauna-maintenance-tips/ | 座凳清洁护理、清洁剂、理石或换石及座凳维护等工序举例。研究须有作业及物料记录。 |
| vantaa-repair | official_guidance | City of Vantaa, Kuusijärvi electric sauna refurbishment, planned scope and superseded schedule. https://www.vantaa.fi/en/topical/news/summer-season-passes-will-not-be-sold-kuusijarvi-electric-saunas-due-renovation | 另一个公共电桑拿的拟换炉、整修冲洗区、通风及照明。核实实装，不能照搬计划恢复的日期或设备实量。 |
| kuusijarvi-access | extension_guidance | Cafe Kuusijärvi, Saunat, Sähkösaunat. https://www.cafekuusijarvi.fi/saunat/ | 邻接公共电桑拿有独立票、沐浴更衣及另入烟熏房。不能证明 NVRC 干式操作规则或真实时长。 |
