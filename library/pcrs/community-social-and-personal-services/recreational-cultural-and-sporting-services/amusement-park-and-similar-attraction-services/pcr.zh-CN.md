---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.amusement-park-and-similar-attraction-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 园内通票所含的单人旋转木马骑乘服务

## 1. 范围与适用性

本 PCR 覆盖由游乐园运行且已含于入园通票的一人一次电驱平台式旋转木马骑乘。计入设备专属准备、发车、实际转动和离场、可归属的待命和维护，以及以实测依据归属的共用设施份额。从形成园内准入并由经营者准备已识别设备起，乘客依适用条件实际完成运转并离开机台时交付。范围外包括其他园内游乐或娱乐项目、单独售票的旋转木马、独立投币游戏、博彩、单独制造或出租游乐设备，以及游客自理交通。来源为 `unsd-96910`、`unsd-96930`、`holiday-admission`、`holiday-carousel` 和 `glen-echo`。

Holiday World 的 Star Spangled Carousel 是园内已安装的具名 Chance Rides 设施，有上下移动的动物骑位和车厢。园票包含已营业且符合乘坐条件的项目。经营者无障碍指南明确该设备的陪乘安排，并允许使用轮椅乘坐。逐人计入符合适用条件且已完成运转的人员，含获准登乘且随设备运转的陪乘者，依据经营活动记录核实登乘及完成。将静止熟悉环境与周边娱乐活动分开。Glen Echo 记录了设备静止时可入内以及旋转木马单独售票，说明另一服务边界。来源为 `holiday-admission`、`holiday-carousel`、`holiday-access` 和 `glen-echo`。

Chance Rides 现有商业设备规格分别列出电驱、照明和控制系统。额定功率、座位和建议的轮次时长是该规格产品数据。研究使用实际安装配置、运营记录和分时计量。Holiday World 的 2020 年 2 月维护记录描述了灯光、电气和重新涂装，以及面板和动物部件的分期整修安排，可确认相关工序类别。研究期间的真实配置、耗材、材质、换装部件、寿命及处置须另核。来源为 `chance-platform`、`chance-spec` 和 `holiday-maintenance`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.amusement-park-and-similar-attraction-services |
| classification_refs | CPC 3.0 96910，较窄。游乐园通票包含的一名乘客完成的旋转木马骑乘。 |
| covered_products | 一位登乘人员实际完成一轮运转，及可归属准备、运行、发车前的待命、维护和共用场地支持。 |
| excluded_products | 整次园游、无运转参观、单独购买骑乘、投币设备、博彩、无关娱乐及单独制造或出租游乐设备。 |
| representative_product | 一人在园票所含、经营者调度的电驱平台旋转木马上完成一轮运转。 |
| production_route | 核对园内准入并准备设备 → 接纳符合条件者登乘 → 发车并完成转动 → 离场 → 结清当轮经营记录。 |
| market_state | 经营者已实际向适格乘客交付所定骑乘。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一位适格乘客凭园内通票实际登乘电驱平台式旋转木马并完成一轮。 |
| How much | 每位实际完成一轮的适格乘客计一件。重复骑乘在各实际完成轮次中分别计。获准的陪乘人实际登乘且完成运转才计件。 |
| How well | 核实设备、园内准入、允许登乘及真实乘坐位置、转动完成、安全离场和当轮状态。分别记录实际缩短、中止和重复运行。只比较实质相容的运行及准入条件。 |
| How long or cycle | 自登乘至实际完成转动及离场的一轮。分别记录运动时间和整轮时间。准备、待命和轮次后的活动按分配及采集规则归属。 |
| reference_flow_link | `completed_carousel_ride` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一人已完成的园内通票旋转木马骑乘 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 场地和已安装机台配置; 园内通票准入; 轮次日期和匹配报告期; 逐轮实际所用乘位和完成人数; 陪乘和无障碍登乘规定; 实测运动与整轮时间; 运转方式和中断; 用电计量范围; 共用区域分配因子及资产寿命; 维护及废物去向。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `observed_passenger_cycle` | `completed_carousel_ride` | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每人每一实际调度并完成的轮次只计一次。使用核实为实际登乘的观察人数及实际离场或等效结案凭据。按配置分别报告可用乘位和占用率。队列、空乘位、入园、测试空转以及失败和取消均不产生合格交付。暂停后重新运行的轮次仅在经营者核实为同一轮合格完成且离场时计产出。 |
| `disjoint_ride_power` | `ride_drive_electricity`; `ride_lighting_electricity`; `ride_control_electricity`; `ride_sound_electricity`; `ride_feed_electricity`; `shared_area_electricity` | 能量 | kWh | 使用经核对的分时 kWh 或实测有功功率 W 和持续小时。总表量只计一次，并标明覆盖负荷。分别记录负荷和运行状态，包括共用服务。额定 kW、视在功率 kVA 和公开的时长不能表征实际电耗。 |
| `asset_and_care_units` | `installed_carousel_asset`; `replacement_carousel_motor`; `replacement_carousel_light`; `carousel_coating`; `carousel_lubricant`; `carousel_cleaning_water`; `carousel_cleaning_wastewater`; `discarded_carousel_led_fixture`; `carousel_coating_residue`; `spent_carousel_lubricating_oil` | 物品数量、质量和体积 | item; kg; m3 | 设备按有据的件数份额计。按实际配方或称量物料质量计 kg，供水和废水计 m3。升转质量时采用相容的实测密度。识别或分开交接责任或去向不同的材料、库存和残料。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 通票使适格游客可乘营业中的旋转木马，园方分配已安装的设备及人员交付骑乘。 |
| starting_condition_role | 准入确定进入资格。有据的实际登乘、设备运行和离场定义产出。前景包括可归属的准备和使用，也计满足边界而无产出的工作。 |
| product_classification_scope | 园票所含游乐设施的运转服务。排除其他园票权益、独立游乐、博彩和以设备生产作服务产出。 |
| recursive_input_rule | 衔接实际用电、设备部件、耗材、处置和可追溯外购维护。拆分共用来源并避免重计供应商覆盖，识别上游实物交换所处环节。 |
| upstream_dataset_requirement | 采用报告期的场地供电、对应设备安装及维护覆盖、有据的更换件和耗材规格，以及实际接收和处理记录。 |
| disclosure | 声明责任和运行分配边界、实际占用和轮次结果、供电计量、共用设施分配、历年及预计用量、维护作业、处置去向及缺口。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `park_ride_gate` | `completed_carousel_ride`; `shared_area_electricity` | 自专属准备和园票准入至当轮结案评估本设备骑乘及有据支持。票内其他权益由各自服务承担。单独售票或投币设备不在所选路线内。 | `unsd-96910`; `unsd-96930`; `holiday-admission`; `holiday-carousel`; `glen-echo` |
| `actual_dispatch_and_availability` | `completed_carousel_ride`; `ride_drive_electricity`; `ride_lighting_electricity`; `ride_control_electricity`; `ride_sound_electricity`; `ride_feed_electricity` | 在相容运营中记可归属开场准备、运转、待命、结案、检查和失败轮次。计实际使用的灯光、音乐及控制，区分静止参观、试车、故障、取消及实际完成的安静或缩短模式。 | `holiday-access`; `holiday-rules`; `chance-spec`; `glen-echo` |
| `tracked_care_and_assets` | `installed_carousel_asset`; `replacement_carousel_motor`; `replacement_carousel_light`; `carousel_coating`; `carousel_lubricant`; `carousel_cleaning_water`; `carousel_cleaning_wastewater`; `discarded_carousel_led_fixture`; `carousel_coating_residue`; `spent_carousel_lubricating_oil` | 纳入上游已核实的可归属安装投运及耐用设备、实际修理和表面维护，以及单列废物的实际去向。外包维护须记录供应商和工单边界，使用已覆盖的完整外购服务或互不重叠的实物交换。另有显著实际废物或排放时单列有据的身份及受纳区室或处置。 | `chance-platform`; `chance-spec`; `holiday-maintenance`; `holiday-handbook` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `ride` | 旋转木马调度和实际交付骑乘 | required | 可归属专属电耗和运行状态，以及实际乘客、转动和离场。 | 参考服务 | 每参考流 |
| `site` | 支持骑乘的园区共用服务 | conditional | 仅归属具备无重叠计量边界及有据归属因子的共用准入或场地负荷。 | 实测共用支持 | 每参考流 |
| `care` | 骑乘设备、维护及实物废物 | required | 计有效寿命分配及可归属维护、实际退役、废物及处理。 | 资产和维护 | 每参考流 |

### 过程：旋转木马调度和实际交付骑乘（`ride`）

#### 输入

##### 产品流

###### 旋转木马驱动用电（`ride_drive_electricity`）

按已核实的驱动线路计实际归属用电，包括归属载客转动、空转、启动、测试及待机。匹配所在地供电。无法分表时使用独立的整机馈线行。

- 选定流：旋转木马驱动用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：`chance-spec`; `holiday-carousel`

###### 旋转木马灯光用电（`ride_lighting_electricity`）

用本设备实际灯光线路分表量或有据子负荷，含停转期间仍亮灯的耗电。记录回路及已纳入上级馈线的范围。

- 选定流：旋转木马灯光用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：`chance-spec`; `holiday-maintenance`

###### 旋转木马控制系统用电（`ride_control_electricity`）

计控制柜实际用电，包括核实的通电待命与检查。表计有上下级关系时先核对电量再计子表值。

- 选定流：旋转木马控制系统用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：`chance-spec`

###### 旋转木马音响用电（`ride_sound_electricity`）

实际使用专属音响时列实测或有据有功负荷，区分外部共用背景演出和静音运行。已计于设备总表时不另列音响用电。

- 选定流：旋转木马音响用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：`glen-echo`

###### 旋转木马合并回路用电（`ride_feed_electricity`）

不能拆分子负荷时使用整机实际表计。识别已覆盖回路，其他行只纳入互不重叠的独立量，显著未计量余量作数据缺口。

- 选定流：旋转木马合并回路用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：`chance-spec`

#### 输出

##### 产品流

###### 一人已完成的园内通票旋转木马骑乘（`completed_carousel_ride`）

每位实际依规登乘、完成运转并离场的乘客计一件。按许可在机台上陪乘并实际完成运转的人员也计一件。空位、队列旁观、仅进入未转动、中止运行或入园凭证均不计件。

- 选定流：一人已完成的园内通票旋转木马骑乘
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：`fixed_value`
- 适用范围：`generic`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_dispatch`
- 来源：`unsd-96910`; `holiday-carousel`; `holiday-access`; `holiday-admission`

### 过程：支持骑乘的园区共用服务（`site`）

#### 输入

##### 产品流

###### 支持旋转木马的园区共用区域用电（`shared_area_electricity`）

计有因果证据的共用入口以及通行或照明实际份额。对共用回路先扣明确已归属设备的电量，分配分母计全体有据使用方。

- 选定流：支持旋转木马的园区共用区域用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_shared`
- 来源：`holiday-admission`; `holiday-carousel`

#### 输出

### 过程：骑乘设备、维护及实物废物（`care`）

#### 输入

##### 产品流

###### 已安装的电驱平台式旋转木马（`installed_carousel_asset`）

对核实的已安装设备分配有据寿命清单，记录实有配置、所含电机灯组和控制系统，以及保留或更新的部件。整修时核对历史运用。目录新品不能替代已核实的构成或在役身份。

- 选定流：已安装的电驱平台式旋转木马
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`holiday-carousel`; `chance-spec`; `holiday-maintenance`

###### 旋转木马驱动替换电机（`replacement_carousel_motor`）

核实独立采购替换电机及其独立上游覆盖时计入。按实际运用及有据部件总寿命分配。原装电机已在安装清单中则按该清单核算。

- 选定流：旋转木马驱动替换电机
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`chance-spec`

###### 旋转木马替换 LED 灯具（`replacement_carousel_light`）

独立核实灯具替换时按实际安装量、部件凭据及有据部件寿命计。实际废灯具去向仅在已有产品或维护清单未覆盖时单列。

- 选定流：旋转木马替换 LED 灯具
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`chance-spec`; `holiday-maintenance`

###### 旋转木马表面涂饰用涂料（`carousel_coating`）

用实际涂料品种、配方及领用湿质量，扣除未开封或可重复使用的归还料。区分工场与园内涂装。按产品与作业记录计有据损失、实有排放物质及残料。资本化整修按有据受益周期分配。

- 选定流：旋转木马表面涂饰用涂料
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`holiday-maintenance`

###### 驱动总成用润滑油（`carousel_lubricant`）

仅在适用电驱设备有实际液态润滑油补充或更换记录时单列，记录产品及领用质量，量取体积时用实有密度。现场另有润滑脂则分辨，核对采购总成或维修包中已覆盖量。

- 选定流：驱动总成用润滑油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`chance-platform`; `chance-spec`

###### 旋转木马表面湿式清洁用自来水（`carousel_cleaning_water`）

仅园方确有设备湿式清洁且用量有实测或证据时计入。区分场地其他用途、员工使用及已由外购完整清洁服务覆盖的供水。

- 选定流：旋转木马表面湿式清洁用自来水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`holiday-handbook`

#### 输出

##### 废物流

###### 收集的旋转木马表面清洗废水（`carousel_cleaning_wastewater`）

只计分开实测或有据且进入已记录处理方或管网的液体。区分滞留、蒸发用水和其他混入水。直接环境排放须提供真实成分及受纳区室证据。

- 选定流：收集的旋转木马表面清洗废水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`holiday-handbook`

###### 废旋转木马 LED 灯具（`discarded_carousel_led_fixture`）

退役时称量明确废件，或据接收方相同范围的称重。记录收运与接收方。保留、再用及退回供应商另列交接凭据。

- 选定流：废旋转木马 LED 灯具
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`holiday-maintenance`

###### 收集的旋转木马涂饰残料（`carousel_coating_residue`）

以实际质量和有据产品成分计收集涂饰残料，记录产生方和处理接收方。能识别时把剥除旧膜与本次新涂料投入分开。空气损失、可重复使用的退库料不计为收集残料。

- 选定流：收集的旋转木马涂饰残料
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`holiday-maintenance`

###### 旋转木马驱动废润滑油（`spent_carousel_lubricating_oil`）

按真实质量和转运或场内处理范围计有据排出的废油。区分机内留存油、洒漏、退库及维修包已覆盖的部分。制造商规格并不证明个别设备用油。

- 选定流：旋转木马驱动废润滑油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`chance-platform`; `chance-spec`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `attributed_states_and_retries` | `completed_carousel_ride`; `ride_drive_electricity`; `ride_lighting_electricity`; `ride_control_electricity`; `ride_sound_electricity`; `ride_feed_electricity` | 按实测用途细分计量时段和工单。保留该设备开场、停机、空转或试车、中止及重试的实际负荷。可归属的常规待命和无法对应的中止或取消活动留在相容运营组内。能直接追溯且结转的重试负荷只随对应后续合格交付一次，在原组扣除结转。报告期无交付时，实际负荷和零产出单列，等待有据结转。 | `holiday-carousel`; `holiday-rules`; `chance-spec`; `glen-echo` |
| `split_common_park_sources` | `shared_area_electricity` | 先从总表量扣除单独计量的直接负荷。仅按实际共同功能和表计边界下的相容观察活动、占用时间或所服务面积时间分配可归属余量。分母纳入所有受益方，已归属及未归属份额合计等于上级余量。实质影响可比性时报告假设及灵敏度，并保留任何未分配量。售票收入、全园入场人数和各项目平分不能单独作为依据。 | `holiday-admission`; `holiday-carousel`; `holiday-rules` |
| `asset_life_and_repair` | `installed_carousel_asset`; `replacement_carousel_motor`; `replacement_carousel_light`; `discarded_carousel_led_fixture`; `carousel_coating`; `carousel_coating_residue` | 先归属实际资产或作业，再以全寿命内相容有据工况分配。现有设备以前用过或改建的，计此前工况并区分实物保留及新安装部件。核实的更换设备及重大整修按数量和使用寿命份额计。常规维修直接归属匹配时期或设备。再用及重新安装的部件保留处置和剩余服役记录。仅在已有完整数据集未含时单列有据处置。 | `holiday-carousel`; `chance-spec`; `holiday-maintenance` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_dispatch` | ride | 实际合格骑乘和运行状态 | 调度、计数、中断及同步观察记录 | 设备及轮次标识、准入类型、起止时间、转动时间、允许容量、实际登乘含陪乘、离场、结果、中断或重试编号、相关模式 | 将带时间戳的计数或抽样登乘与离场观察，同调度及准入记录核对。分辨真实人数和被占乘位。抽样须按运营模式及载人结构分层，记录覆盖、推算及不确定性，核实真实的完成状态。 | item; min; h; cycles | 每轮或按模式验证代表性抽样并记录例外 | 开场准备至闭场及检查，含有记录的跨期重试 | 实际场地的设备和登乘区 | 每参考流 | 当轮记录与相符观察、允许配置和异常结案 |
| `cp_power` | ride | 设备实际用电负荷 | 分时电表、电测、回路覆盖及调度记录 | kWh 或有功 W、时间段、回路和表编号、上下级关系、运转状态、灯光、控制、转动、声音、启动、待机、测试和停止 | 读取校准电能表。拆分具实质意义但尚不清楚的负荷时，取得不重叠回路计量或已验证各运行状态有功功率与配对时长。核对子表与总表用电并记录未解释差异或无法拆分的情况。 | kWh; W; h | 各匹配计量间隔或有据状态抽样 | 代表性运行、待命、检查及结案 | 机台电气线路和可明确归属的上级表 | 每参考流 | 表计记录、回路范围、与观察相符的核实时间 |
| `cp_shared` | site | 共用设施可归属电量 | 总表、设施覆盖图、共用空间实测或等效台账 | 上级供电、直接分表、时间、功能、含其他项目的受益者、实测归属分子分母、通行或服务面积、排除项 | 识别实物服务及需求关系。选择适用场地观测或相容工程分配，与总表核对并报告不确定量及未分配量。追踪改变设施使用的班次或天气状态。 | kWh; person-h; m²·h | 各共用表或按服务设经核实的采样间隔 | 与骑乘组同一或代表性匹配期间 | 共用设施及其实际支持的全部产品 | 每参考流 | 上级及余量核对、因子理由、实际活动凭证、替代因子敏感性 |
| `cp_assets` | care | 资产安装、部件运用和处置 | 在役配置或现场调查、采购及历史使用、维护及接收凭证 | 设备部件号、实际安装配置、寿命起点、既往工况、实有及预计剩余相容工况、工单、采购、保留、再用、处理和废物质量 | 将资产和部件来源、整修库存和更换时机对齐至同一经核实的寿命工况。核对机台、外包作业和实有替代部件的供应范围。称量单独列出的实际退役废件并核对去向。 | item; h; cycles; kg | 采购、实质整修、退役及报告期核对 | 整寿命及研究期实际工况 | 该机台和有据供货或处置地点 | 每参考流 | 序列号或等效凭据、工单及接收记录、寿命情景及不确定性 |
| `cp_care` | care | 常规维护或整修实际材料及单列归属废物 | 工单、台账、水表、耗材资料和废物交接 | 部件、阶段、实际用品、湿涂料与余料、旧漆、润滑剂供给及库存差、清洁用品或冲洗水、残料、分列实际物质及质量、水排放、去向及服务覆盖 | 仅采实际作业的实测或经核对物量。将净使用、排放、废水和残料按场地、批次和实际受纳核对。区分库存转移、既有漆层剥除、洒漏、干燥及可用余料。经营责任及上游覆盖可匹配时计入对应外场作业。 | kg; m3; h | 各实际维护、部件更换作业或液体批次 | 实际维修维护期，含准备与清场 | 机台、工场及核实接收者 | 每参考流 | 实际工单、采购和台账、实量或有据估计及接收处理凭据 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_completed_rides` | `completed_carousel_ride` 及各归属交换行 | 将匹配组内每一合格轮次的实际完成人数加总为 N。采用抽样时说明外推。仅 N 为正，以 N 除各归属且基准相符的交换量。占用率在乘位基准相容且轮次可比的条件下用占用乘位总和除常规可用乘位总和。无障碍配置和获准站立陪乘另有乘位基准时单列。追踪低占用、故障及无产出消耗，不以容量作产出。 | cp_dispatch; 对应运营组、作业及重试结转记录 | 一人完成的骑乘，以及每参考流的 kWh、kg、m3 或设备件份额 | `holiday-carousel`; `holiday-access`; `holiday-admission`; `holiday-rules` |
| `reconcile_ride_and_shared_power` | `ride_drive_electricity`; `ride_lighting_electricity`; `ride_control_electricity`; `ride_sound_electricity`; `ride_feed_electricity`; `shared_area_electricity` | 累加不重叠校准电表分时 kWh，或加总实测有功 W 乘对应小时再除 1,000。记录直接负荷、共用余量及各受益份额。有相容共用实测因子时，将可分配余量乘本设备实测因子量，再除同一因子的全体服务对象之量。不能拆表时整机实际电量以一条标明覆盖的不重叠负荷保留，无据的共用比例作为缺口。仅已归属量用 N 归一。 | cp_power; cp_shared; cp_dispatch; 对应时段及运营模式 | 每完成一人次的 kWh 及经对账的总表余量 | `chance-spec`; `holiday-admission`; `holiday-rules`; `glen-echo` |
| `apportion_asset_life` | `installed_carousel_asset`; `replacement_carousel_motor`; `replacement_carousel_light`; `discarded_carousel_led_fixture` | 设备数量乘本用途的报告期归属工况，再除覆盖全部用途的有据相容整寿命工况。退役处置独立建模时对核实处理质量应用相同相容份额，并与设备全生命清单去重。采用真实寿命或有据的累计和剩余工况，包括既往安装或再用。 | cp_assets; cp_dispatch; 整修及制造商数据范围 | 每完成一人次的资产件份额及另行处理的质量 kg | `holiday-carousel`; `chance-spec`; `holiday-maintenance` |
| `balance_maintenance_materials` | `carousel_coating`; `carousel_lubricant`; `carousel_cleaning_water`; `carousel_cleaning_wastewater`; `carousel_coating_residue`; `spent_carousel_lubricating_oil` | 在相容单物料范围内用期初及收料量核对期末、可用转移及作业净领用量。再对作业中的净领用与实际保留或敷设、弃置及排放量核对。设备原有涂层或润滑油单列期初存量或剥离清册。把分开实测的排水与新水及其他进水、滞留、蒸发和可留用结转核对。记录换算、接收人及差异，重大整修按有据工况分配后用 N 除归属物量。 | cp_care; cp_assets; cp_dispatch; 接收方和物料记录 | 每完成一人次的物料进出 kg 或 m3 及平衡记录 | `holiday-maintenance`; `holiday-handbook`; `chance-platform` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `observed_eligible_rides` | `completed_carousel_ride` | 核实园票权益、实际占用、实际完成、适用辅助准入、运行方式、同期间负荷池、失败重试及观测来源。设施规格、入园售票及计划轮次不能单独作为完成依据。 | 园方规则及票务、实测计数或已验证抽样、调度及结案 |
| `separated_and_complete_resources` | 运营、共用场地及维护交换行 | 核对启动、载客、无产出、待命和闭场的测量间隔及表计边界，并核实共用因子、寿命、维护用量、再用和接收。披露在地运营和新旧资产的缺口、不确定性和代表性。 | 回路和表计、工况及范围核算、场地经营和资产记录、工单及接收记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_eligible_delivery` | `completed_carousel_ride` | 须有已识别的电驱平台设备、园票准入、实际登乘者和已完成运转及离场记录。门票、空乘位、未转动参观、试车和失败轮次不可作产出。存在实质差异时区分安静或缩短模式。 | `unsd-96910`; `unsd-96930`; `holiday-admission`; `holiday-carousel`; `holiday-access`; `glen-echo` |
| `validate_meter_and_shares` | `ride_drive_electricity`; `ride_lighting_electricity`; `ride_control_electricity`; `ride_sound_electricity`; `ride_feed_electricity`; `shared_area_electricity` | 归一结果须有相容正数分母，检查独立、共用及无产出的时段。拒绝重叠表计、未说明的功率电量换算、无据共用份额和以制造商额定值代替现场活动量。 | `chance-spec`; `holiday-admission`; `holiday-rules` |
| `validate_care_and_asset_trace` | 全部资产、维护及废物交换行 | 核实实有身份、组成、相应寿命及接收方证据。拒绝无据耗材、在完整清单已计的更换件、仅由购置量推断的弃置量、以及归入其他机台或项目负担。条件行按实有活动使用，活动实际发生但物量未获时应标识。 | `chance-platform`; `chance-spec`; `holiday-maintenance`; `holiday-handbook` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 园内通票电驱旋转木马实际完成一人次骑乘的归因评价。 |
| allowed_use | 以实际完成人次和相容运营模式、资产、报告和共用服务边界比较类似旋转木马。 |
| excluded_use | 整园准入或全园访问、独立付费或投币设施、静止参观、无关娱乐及单独制造或租赁。 |
| required_metadata | 场地、在役配置、准入、实际运行时长及乘客数、运行模式、无障碍条件、计量范围、资产使用史、维护和去向。 |
| required_quality_disclosure | 占用率和抽样不确定性、停运、未完及重试、共用设施边界、寿命情景、未计量的负荷或材料及处理。 |
| update_trigger | 准入收费、设备、运行轮次或无障碍条件、电路或班次、重大整修及处置或分配边界变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-96910 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, p. 529, 96910. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 原类含游乐园、游乐场及保留铁路。方法只覆盖所定骑乘。 |
| unsd-96930 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, p. 530, 96930. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 区分独立投币游乐和游乐设备。案注排除入园捆绑的项目，并指向 96910。 |
| holiday-admission | extension_guidance | Holiday World, Pick Your Date FAQ, included rides and changes. https://holidayworld.com/tickets-passes/pick-your-date-faq/ | 真实园票对正常开放的适格乘坐准入及另有园内权益。未给实际登乘或共用分配量。 |
| holiday-carousel | extension_guidance | Holiday World, Star Spangled Carousel, More Ride Details and Attraction Access. https://holidayworld.com/rides/star-spangled-carousel/ | 具名在役旋转木马、动物位和车厢、供应商及经营规程。未给实测产出或在役电耗。 |
| holiday-access | handbook | Holiday World, 2026 Accessibility Guide, physical p. 19, right column Star Spangled Carousel. https://holidayworld.com/wp-content/uploads/2026/04/2026-Accessibility-Guide-v260326.pdf | 该机台登乘、陪乘和轮椅准入。左栏为其他设备。 |
| holiday-rules | extension_guidance | Holiday World, Rules & Services, Rain & Storms, Ride Closures and Rides at Closing. https://holidayworld.com/park-info/rules-services/ | 园方规定说明有效门票与项目闭场、短时中断和可能重开并存。无单个轮次实绩数据。 |
| holiday-handbook | handbook | Holiday World & Splashin’ Safari, 2025 Seasonal Handbook, physical p. 9, Cornerstone #4. https://jobs.holidayworld.com/wp-content/uploads/sites/2/2025/03/2025-Seasonal-Handbook.pdf | 工作范围及周边的清洁责任。实际湿式工艺、材料及排水均需工单。 |
| chance-platform | extension_guidance | Chance Rides, 36-Foot Carousel, Standard Features. https://chancerides.com/rides/carousels/36-foot-carousel/ | 商业变速电驱平台及灯光。所列无脂轴承说明不能推定各部件用油或脂。仅是可比的当期产品，未证明案例的安装规格。 |
| chance-spec | handbook | Chance Rides, 36-Foot Carousel 2025 specification sheet, p. 2 specifications and power requirements. https://chancerides.com/wpcms/wp-content/uploads/2026/08/36-ft-Carousel-Spec-Sheet_2025.pdf | 分列驱动、照明和控制额定值。数值仅适用该规格，现地实际配置应核对工程凭证。 |
| holiday-maintenance | extension_guidance | Holiday World Podcast, S2E6, 17 February 2020, All the King’s Horses, 16:18–16:28, 16:34–16:39 and 16:57–17:19. https://traffic.libsyn.com/secure/holidayworld/S2E6_-_The_One_with_the_Voyaging_Cheetah_Carousel.mp3 | 当期报道的灯光电气、重漆及面板与动物整修。无当前配置、实测量或废物去向。 |
| glen-echo | extension_guidance | Glen Echo Park, Dentzel Carousel, Admission and Sensory-Friendly Hours. https://glenechopark.org/carousel | 单独售票，以及未转动时段和转动、灯光及音乐方式的区分。仅为邻接案例。 |
