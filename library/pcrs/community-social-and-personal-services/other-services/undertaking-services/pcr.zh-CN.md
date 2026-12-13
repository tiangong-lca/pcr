---
pcr_id: pcr.community-social-and-personal-services.other-services.undertaking-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 殡仪方在既有礼堂交付的有人到场仪式

## 1. 范围与适用性

本 PCR 覆盖殡仪服务方安排、在其经营或控制的既有礼堂实际交付的一场遗体在场且悼念人亲临的殡仪仪式。计入安排、仪程确认、场地准备及清场、场内真实运行和仪式支持，以及在同一委托中实供的处置前一般托管、整理及交接。合同覆盖时，纳入实际可归属运送及向独立下葬或火化提供方交接。技术火化、开墓或下葬、后续骨灰处理、墓园经营、纪念品、防腐处理、独立瞻仰及后续辅导、自理交通、单办招待或纯线上仪式在本界外。同一账单另含护理或遗体处置项目时先记录并拆开，再建模本路线。来源为 `unsd-97320`、`unsd-97310`、`gseller-chapel`、`gseller-service` 和 `cma-market`。

G. Seller & Co Ltd 的 Barsby 服务及实地观察记录证实 Hinckley 有既存独立仪式礼堂，区别瞻仰停灵室、毗邻的招待空间及下游提供方设施。业者描述实际安排、按需清洗及更衣、自营或采购接运、现场引导和抬棺及礼堂运行和机动灵车转运。2026 报价示例区分殡仪服务和礼堂、主持及火化场地的第三方收费，也分列另一种下葬费用。会前附送茶或咖啡与另外约定餐饮招待不同。资料证实真实商业安排及其收费、责任界面，实际流程、到场完成、棺木和护理、供应方、行程、位置和交接须用实绩。来源为 `gseller-disclosure`、`gseller-chapel`、`gseller-service`、`gseller-prices`、`gfg-hinckley` 和 `gseller-interview`。

CPC 97320 还包括安葬、起掘及殡仪馆服务，CPC 97310 包括火化及墓园经营。本方法选殡仪方交付的礼堂到场仪式，只计于所定遗体处置服务之前的受托支持。市政墓园和当地独立火化商证实存在分别经营的接收设施，不能推定为所评个案接收者。G. Seller 的标准 Attended Funeral 页面描述葬或火化同时到场的另一场地路线，与所选既有礼堂路线区分。来源为 `unsd-97320`、`unsd-97310`、`hinckley-cemetery`、`dignity-price`、`gseller-attended` 和 `cma-market`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.undertaking-services |
| classification_refs | CPC 3.0 97320，较窄。殡仪方在既有礼堂交付的遗体在场、有人到场的实际完成仪式。 |
| covered_products | 实际安排及已交付的到场仪式，及可归属的礼堂和仪式支持、有据受托的一般托管、整理及交接。 |
| excluded_products | 技术火化、下葬起掘或墓园经营、纪念品、后续骨灰处理、防腐处理、独立瞻仰、后续招待、辅导及自主出行。 |
| representative_product | 殡仪方经营或控制的既有礼堂内一次真实预约和完成的遗体在场仪式，有实际悼念人和有据结案。 |
| production_route | 确认委托仪式和责任 → 有供给时安排托管和整理 → 准备既有礼堂 → 举行实际到场的仪式 → 结案并确认受托向独立处置方的交接。 |
| market_state | 仪式真实举办并有完成记录。有受托托管转交时具备交接凭据。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一场殡仪方在既有礼堂实际安排并交付、遗体在场且有悼念人到场的仪式。 |
| How much | 每一已完成并留有结案记录的仪式计一件，不受人数、时长和独立交通路段数量影响。另计界内实际托管和运送活动。 |
| How well | 核实委托方确认的安排、去标识的实际到场人数、仪式约定环节、正确礼堂及真实完成。委托托管时核实妥善处理和有签收或等效可追溯证据的交接。记录实质偏离及确认或未完成状态。 |
| How long or cycle | 自受理后的仪式准备及真实受托支持至实际结束、结案。若受托接运，继续至一次责任交接完成。分别计一般托管、礼堂使用及运送实际时段，不纳入外部处置工序。 |
| reference_flow_link | `completed_attended_chapel_funeral` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 既有礼堂内完成的有人到场殡仪仪式 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 殡仪方和既有礼堂; 已确认仪式类型及服务范围; 真实到场和完成; 房间准备和实占时段; 普通托管时长或明确排除; 实际接运及灵车路段; 受托交接和独立处置; 电与热供给范围; 实有材料购用和去向; 失败、取消或改期。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_completed_attended_ceremony` | `completed_attended_chapel_funeral`; `contracted_funeral_officiant`; `printed_funeral_program` | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 核实仪式实际完成、遗体在场并有真实悼念人到场。主持和印品量单独辨识，含实际用量和余存。报价、预约、仪式时长及预报人数不能确定参考量。 |
| `separate_venue_and_refrigeration_energy` | `chapel_lighting_electricity`; `chapel_audio_electricity`; `chapel_hvac_electricity`; `chapel_combined_electricity`; `chapel_purchased_thermal_energy`; `funeral_custody_refrigeration_electricity` | 能量 | kWh; MJ | 用实际 kWh 或有据有功功率及时长，单列礼堂热源。实物外购或有独立分配记录才计对应热量。仅兼容能量基准按 1 kWh = 3.6 MJ 换算。不计已有表量或采购覆盖的重复负荷。 |
| `custody_mobility_and_material_basis` | `funeral_collection_vehicle_km`; `funeral_hearse_vehicle_km`; `funeral_purchase_oak_veneer_coffin`; `funeral_provider_cotton_gown`; `chapel_lighting_asset_share`; `existing_chapel_asset_share`; `funeral_pre_service_tea`; `funeral_pre_service_coffee`; `funeral_pre_service_drinking_water`; `funeral_hall_cleaning_water`; `funeral_hall_surface_cleaner`; `funeral_chapel_cleaning_wastewater`; `discarded_coffin_supply_cardboard` | 距离、件数、面积、质量和体积 | vehicle-km; item; m2; kg; m3 | 使用实有不重叠行程、相容件数及资产寿命份额、实用品质量和实际供出水体积。遗体仅以托管交接追踪，不是制造产品或清单废物。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 殡仪方接受既有礼堂的到场仪式委托，在遗体处置前确立所需流程和实际运营责任。 |
| starting_condition_role | 受理委托后计可归属工作。真实举办及到场并经核实结案才形成产出，受托托管还须有负责方接收凭据。 |
| product_classification_scope | 殡仪方安排并在既有礼堂运作、遗体在场的有人到场仪式。范围不包括技术火化或安葬、独立方的仪式、墓园经营及独立纪念、防腐和餐饮招待。 |
| recursive_input_rule | 归属自营或采购的礼堂、电热、适用普通托管及交通、仪式用品、维护和实际接收的废物。供应商覆盖与产品组件不重计。 |
| upstream_dataset_requirement | 礼堂真实范围及份额、已知热源和回路、设备、托管支持、有据棺木或衣物或纸品、一般清洁、真实交通与处置均须匹配。 |
| disclosure | 以匿名个案键连接安排和完成、受托/准备/交付差异、到场流程、托管及接收角色、实有负荷、工况寿命及废物去向。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `existing_attended_chapel_gate` | `completed_attended_chapel_funeral`; `contracted_funeral_officiant`; `printed_funeral_program`; `funeral_pre_service_tea`; `funeral_pre_service_coffee`; `funeral_pre_service_drinking_water` | 须按约定在既有礼堂实际举办遗体在场且有人到场的仪式并核实完成。所选仪式实供饮品或用品才计入。区分直播、单独瞻仰、无遗体的追思会、餐饮招待及火化场或墓地的另一仪式。 | `unsd-97320`; `gseller-chapel`; `gseller-service`; `gseller-prices`; `gseller-attended` |
| `custody_and_disposition_interface` | `funeral_custody_refrigeration_electricity`; `funeral_collection_vehicle_km`; `funeral_hearse_vehicle_km`; `funeral_purchase_oak_veneer_coffin`; `funeral_provider_cotton_gown` | 区分实际接运、受托一般停灵、非侵入整理、安放棺木或瞻视状态、赴仪式及实有接收。经手支付或实际送达均不把技术火化或下葬转为礼堂仪式。另委托的防腐、墓边作业和骨灰处理均排除。 | `unsd-97320`; `unsd-97310`; `gseller-service`; `gseller-prices`; `gfg-hinckley`; `hinckley-cemetery`; `dignity-price`; `cma-market` |
| `bounded_resource_and_care_scope` | `chapel_lighting_electricity`; `chapel_audio_electricity`; `chapel_hvac_electricity`; `chapel_combined_electricity`; `chapel_purchased_thermal_energy`; `chapel_lighting_asset_share`; `existing_chapel_asset_share`; `funeral_hall_cleaning_water`; `funeral_hall_surface_cleaner`; `funeral_chapel_cleaning_wastewater`; `discarded_coffin_supply_cardboard` | 实有归属辅助设施、预调节及清场按测量或分配。整体设施维持量、不同业务和采购范围保持无重叠。仅纳入本边界内实际普通废物和有据排放，说明介质或接收方。另有实质排放或废物时按身份分列。 | `gseller-chapel`; `gfg-hinckley`; `gseller-prices` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `chapel` | 礼堂仪式安排、场内运行和实际交付 | required | 核实实际约定流程、到场和结束，及相符礼堂负荷和实际支持。 | 参考服务 | 每参考流 |
| `custody` | 可归属处置前托管和一般整理 | conditional | 核实照护责任及真实分项范围，包括条件冷藏托管、棺木和着衣。 | 非侵入式托管支持 | 每参考流 |
| `transport` | 受托运送及向独立处置方交接 | conditional | 受托时仅归实际自营或采购的相容运输段及有据交接。 | 实有运输及托管界面 | 每参考流 |
| `care` | 归属实物保洁及单列废物 | conditional | 仅按选定边界计实际准备、清洁及有据处置。 | 场地护理及废物处理 | 每参考流 |

### 过程：礼堂仪式安排、场内运行和实际交付（`chapel`）

#### 输入

##### 产品流

###### 殡仪礼堂照明用电（`chapel_lighting_electricity`）

计礼堂布置、入场、仪式和清场实际使用的独立照明负荷。如已纳入核实的总馈线量，只用总量行一次。

- 选定流：殡仪礼堂照明用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_venue`
- 来源：`gseller-chapel`; `gfg-hinckley`

###### 殡仪礼堂音响用电（`chapel_audio_electricity`）

核实实际用于约定流程、试音及闭场的音响。将另订录制或直播范围分开，记录实际终端及房间设备覆盖，避免用电重计。

- 选定流：殡仪礼堂音响用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_venue`
- 来源：`gseller-chapel`; `gseller-prices`

###### 殡仪礼堂暖通空调用电（`chapel_hvac_electricity`）

计礼堂核实的电空调、电采暖或通风及真实前后空调时段。与停灵设备和非仪式设施分开。独立供热读数不作新增用电。

- 选定流：殡仪礼堂暖通空调用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_venue`
- 来源：`gfg-hinckley`; `gseller-chapel`

###### 殡仪礼堂合并回路用电（`chapel_combined_electricity`）

不能拆分专属电量时只列经核实总表。明确音响、灯光、无障碍升降设备及含于仪式的会前茶水用电范围。其他行只计有据且互不重叠负荷。

- 选定流：殡仪礼堂合并回路用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_venue`
- 来源：`gseller-chapel`; `gfg-hinckley`

###### 殡仪礼堂外购热能（`chapel_purchased_thermal_energy`）

仅在真实采购和计量的供热介质基础上计供礼堂用的热量及适用共用份额。声明介质和已覆盖损失。现场自产热量与已计供应电或燃料不能重计。

- 选定流：殡仪礼堂外购热能
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_venue`
- 来源：`gfg-hinckley`; `gseller-chapel`

###### 殡仪礼堂在役照明灯具（`chapel_lighting_asset_share`）

按实际在役灯具型号和相容整寿命服务次数或运用时长分配。建筑整体清单已包含的灯具不再单列，按记录区分再用、换装或退役。

- 选定流：殡仪礼堂在役照明灯具
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`gseller-chapel`; `gfg-hinckley`

###### 既有殡仪礼堂建筑空间（`existing_chapel_asset_share`）

使用真实可归属的既有礼堂面积，并按可比整寿命面积时间分配。核对相关既往建造或整修及建筑系统覆盖。其他业务场地和已覆盖同一资本投入的独立租赁不重复计。

- 选定流：既有殡仪礼堂建筑空间
- 流属性/单位：面积 / m2
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`gseller-chapel`; `gfg-hinckley`

###### 受托完成殡仪仪式的主持服务（`contracted_funeral_officiant`）

计殡仪服务方实际委托的第三方主持，核实约定节目、筹备和现场角色以及是否已由采购覆盖。委托方独立另请主持则不计入经营者采购，但在质量记录说明。

- 选定流：受托完成殡仪仪式的主持服务
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_ceremony`
- 来源：`gseller-service`; `gseller-prices`

###### 印制的殡仪仪式流程单（`printed_funeral_program`）

计实际归属本仪式的流程单印制数量，必要时追踪有据准备废张，记录供应商、基材和规格。外购已印品不再计为原纸，后续额外印制分列。

- 选定流：印制的殡仪仪式流程单
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care_chapel`
- 来源：`gseller-prices`

###### 殡仪仪式前供饮的干茶（`funeral_pre_service_tea`）

当礼堂仪式包括会前提供茶水时，只计实际茶料净用量。以有据未用退料和备饮记录为准，不凭预定到场人数。区分餐食、后续招待和外购成品饮料范围。

- 选定流：殡仪仪式前供饮的干茶
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care_chapel`
- 来源：`gseller-chapel`; `gseller-prices`

###### 殡仪仪式前供饮的咖啡粉（`funeral_pre_service_coffee`）

设施自制时按实际品种及用量。独立购入的即饮产品按实际供应范围。核对未使用原料和真实废料与领料记录。

- 选定流：殡仪仪式前供饮的咖啡粉
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care_chapel`
- 来源：`gseller-chapel`; `gseller-prices`

###### 殡仪仪式前供饮的饮用水（`funeral_pre_service_drinking_water`）

按仪式包含饮品实际分配的饮用水计。成品饮料自带水和分表实有清洁水不进此项。若显著，记录收集余液或备料废物。

- 选定流：殡仪仪式前供饮的饮用水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care_chapel`
- 来源：`gseller-chapel`; `gseller-prices`

#### 输出

##### 产品流

###### 既有礼堂内完成的有人到场殡仪仪式（`completed_attended_chapel_funeral`）

每场核实由殡仪方安排、遗体在场且至少一名悼念人实际到场并完成的仪式计一件。核实确认流程及结束，有约定则验证托管交接。额外到场者、线上观看和随后安葬不增件。

- 选定流：既有礼堂内完成的有人到场殡仪仪式
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：`fixed_value`
- 适用范围：`generic`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_ceremony`
- 来源：`unsd-97320`; `gseller-chapel`; `gseller-service`; `gseller-prices`

### 过程：可归属处置前托管和一般整理（`custody`）

#### 输入

##### 产品流

###### 殡仪停灵冷藏用电（`funeral_custody_refrigeration_electricity`）

实际供给冷藏时计冷设备实测用电及必需维持状态。按全部个案的相容冷藏位时长或实测占用和状态分配，区分独立服务。存放时间、铭牌和通用冷库工况不能单独当作实测耗电。

- 选定流：殡仪停灵冷藏用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_custody`
- 来源：`gfg-hinckley`; `gseller-service`; `cma-care`

###### 为仪式购入的橡木贴面棺木（`funeral_purchase_oak_veneer_coffin`）

仅实际供给为该结构棺木时按相符基材、内衬和把手等供应范围计。其他已核实材料用相应产品身份。棺木随托管交接移转，最终处置在边界外时也不作礼堂废物。

- 选定流：为仪式购入的橡木贴面棺木
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_custody`
- 来源：`gseller-service`; `gseller-prices`

###### 殡仪方实际供给的遗体穿着用棉制衣物（`funeral_provider_cotton_gown`）

仅计合同覆盖且实际由殡仪方新供、经核实棉制品身份并实际穿着的衣物。客户自带既有物注明出处，不推定经营者采购。已包含于完整棺木或护理清单时核对去重。

- 选定流：殡仪方实际供给的遗体穿着用棉制衣物
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_custody`
- 来源：`gseller-service`

#### 输出

### 过程：受托运送及向独立处置方交接（`transport`）

#### 输入

##### 产品流

###### 殡仪方负责的实有遗体接运厢式车运输（`funeral_collection_vehicle_km`）

按实际适用厢式车辆的路段计入接运托管，核实车辆运营、调位、回程及供方覆盖。其他实际车辆技术使用匹配运输清单。不能以公示服务半径代替实际距离。

- 选定流：殡仪方负责的实有遗体接运厢式车运输
- 流属性/单位：距离 / vehicle-km
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_trip`
- 来源：`gseller-service`; `gseller-prices`; `cma-market`

###### 殡仪礼堂仪式及交接用实际机动灵车运输（`funeral_hearse_vehicle_km`）

计实有仪式路线及适用末端接收行程。实际有归属的空返及载运各计一次，分开独立宾客轿车服务。以停车点和末端接收记录标界，技术火化或墓地作业在界外。

- 选定流：殡仪礼堂仪式及交接用实际机动灵车运输
- 流属性/单位：距离 / vehicle-km
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_trip`
- 来源：`gseller-service`; `gseller-prices`; `hinckley-cemetery`; `dignity-price`

#### 输出

### 过程：归属实物保洁及单列废物（`care`）

#### 输入

##### 产品流

###### 可归属礼堂及一般照护清洁用自来水（`funeral_hall_cleaning_water`）

计所涉场地实际保洁及委托一般照护实用水，与会前饮水不重叠。共用清洁按用途分配，排除独立托管护理或后续招待。

- 选定流：可归属礼堂及一般照护清洁用自来水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care_care`
- 来源：`gseller-service`; `gfg-hinckley`

###### 殡仪礼堂硬质表面使用的清洁剂（`funeral_hall_surface_cleaner`）

以真实工单计实际使用的配方品质量，核对所作用表面。不可由场地说明推定化学品和剂量。备体及医疗类产品独立处理。

- 选定流：殡仪礼堂硬质表面使用的清洁剂
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care_care`
- 来源：`gfg-hinckley`; `gseller-chapel`

#### 输出

##### 废物流

###### 殡仪礼堂常规清洁的收集废水（`funeral_chapel_cleaning_wastewater`）

计经有据污水管网或处置的实有分列非危普通清洁排水。不同处置的排水或专业护理废液须分列实际路径。不能以全部购水量直接推定收集排水。

- 选定流：殡仪礼堂常规清洁的收集废水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care_care`
- 来源：`gfg-hinckley`; `gseller-service`

###### 已供应棺木的废纸板包装（`discarded_coffin_supply_cardboard`）

仅所涉棺木实有明确的纸板包装且殡仪方接收并送有据处置时计入。核实材质及质量。区分供应商回收、留用和其他材料。

- 选定流：已供应棺木的废纸板包装
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care_care`
- 来源：`gseller-service`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `assign_cases_and_failed_work` | `completed_attended_chapel_funeral`; `contracted_funeral_officiant`; `printed_funeral_program`; `funeral_pre_service_tea`; `funeral_pre_service_coffee`; `funeral_pre_service_drinking_water` | 优先归属逐案记录，包括取消、未获确认变更、重约以及重复作业的真实准备和清理。可追溯的早期负担向后续合格完成只结转一次并从原组扣除。其他归属未完成负担留在相容服务组并披露件数。取消不产出，报价、定金和线上观看数不可表征实际到场完成。 | `gseller-service`; `gseller-prices`; `gseller-chapel`; `gseller-disclosure` |
| `allocate_shared_venue_and_ordinary_custody` | `chapel_lighting_electricity`; `chapel_audio_electricity`; `chapel_hvac_electricity`; `chapel_combined_electricity`; `chapel_purchased_thermal_energy`; `funeral_custody_refrigeration_electricity`; `funeral_hall_cleaning_water`; `funeral_hall_surface_cleaner`; `funeral_chapel_cleaning_wastewater` | 优先采用专表时段和实有工单量。合格共用建筑负荷按全部受益业务实际服务面积时长、房间使用时次、实测人时或其他相容观测量分配。共用冷藏优先按实测工况分辨变动负荷，并在全部真实受服务的相容冷藏位小时间分配必要共用量，含常态待机，其他分配基准须有据。独立供给的冷藏设施及其受托实物界面另列。收费比例、标示容量和全场开支均不能替代实物因子。 | `gseller-chapel`; `gfg-hinckley`; `cma-care`; `cma-market` |
| `apportion_chapel_assets_and_mobility` | `chapel_lighting_asset_share`; `existing_chapel_asset_share`; `funeral_collection_vehicle_km`; `funeral_hearse_vehicle_km`; `funeral_purchase_oak_veneer_coffin`; `funeral_provider_cotton_gown`; `discarded_coffin_supply_cardboard` | 用有据尺寸、寿命、历史使用和实际整修及全部受益用途。调位空驶和回程按真实支持活动归属，共用往返拆分真实路段和各方服务，纳入所有相关用途。已供私人物品及护理材料仅归匹配个案一次，记录实有剩余存货、留用物和包装去向。第三方遗体处置收费不作分配依据。 | `gseller-service`; `gseller-prices`; `gseller-chapel`; `gfg-hinckley`; `hinckley-cemetery` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_ceremony` | chapel | 受托实际到场仪式和验收 | 约定流程、匿名工单、实际活动及签收或等效结案 | 个案键、经营者、实际礼堂、委托确认、到场人数、遗体在场、主持责任、礼堂方式、流程和修改、实际起止、完成、选项、取消重试或交接 | 核对已确认安排和实际举行、到场及完成，使用无个人身份键记录偏差、第三方活动及受托实际交接。 | item; person; h | 各仪式、实质变更、取消或重试 | 自受理到完成，含受托托管责任 | 既有实际礼堂及实际殡仪方 | 每参考流 | 匿名委托、实绩、经营者或委托方完成确认 |
| `cp_venue` | chapel | 不重叠的礼堂电热及辅助负荷 | 回路及房间记录、电表和热表、真实场地时段表 | 源、边界、实际表计及实测负荷、日期及灯光通风音响或升降设备照护时长、预调节、占用及清场、相容空间和真实受益方 | 测专属用电及外购实交热，有功功率法用实测值及时长。注明总表和子表条件，识别现场前后热调节，分配共用负荷到有据同步使用者，标明无法追溯余量。 | kWh; MJ; W; h; m²·h; person-h | 各对应计量时段或有据状态采样 | 准备、入场、举办及清场，也含可归属失败或空档 | 实际礼堂、真正纳入的辅助场地及能源供方 | 每参考流 | 校准计量回路及热源界面、分开招待办公室及其他仪式、实占或面积工况 |
| `cp_custody` | custody | 普通托管辅助、棺木衣物及实有冷藏 | 托管收取、作业日志、表计、采购及交接 | 匿名键、房间责任、普通整理、实有托管时间、相容实际冷藏仓位及单位、冷设备电表、服务覆盖、棺木及衣物、供应方、独立服务和交接 | 匹配实有收管至放行或转交的时点、冷藏计量或确证采购范围、仓位使用及全体用途，以及另核的实有采购品。不能默认所有个案冷藏，亦不记录不必要的房间访问细节。 | item; kg; h; compartment-h; kWh | 各接收、释放、每段实有工况及各工单供应 | 自实际接受托管至放行或有据转交 | 受托经营场所或已分清的供方与实际接收者 | 每参考流 | 有据交接、实际工况与相容占用、供方范围和采购接收及有据退料 |
| `cp_trip` | transport | 殡仪方负责的实有运送 | 车辆行驶工单、供方运输及匿名签收 | 车辆方式和技术、实际遗体接运及入场返程路线里程、载运及空车、工况和其他用途、临时转运、实际接收及合同边界 | 从可追溯里程计或承运方凭证核实实际距离。按真实归属去回段及共用作业分摊。核对接运、灵车运输、外购覆盖、实际经办和终止点。 | vehicle-km; h | 各实际路段及交接 | 实际收取至仪式及授权释放，含真实归属回程 | 真实收取地点、礼堂、供应及接收路径 | 每参考流 | 不含不必要个人标识的真实行程和交接 |
| `cp_assets` | chapel | 保留利用的既有场地及资本份额 | 在役实测或安装、原有和更换清册、经营历史 | 实测空间面积，部件和供应方覆盖，投入、实际使用及整修经历、现用及预计相容寿命工况、其他运用、再用和终端处置 | 让房间及灯具覆盖匹配实际清册、历史实际使用、有据等效用途面积或资产号。寿命份额分配前核对灯具与空间资产范围。 | item; m2; h; m²·h | 实质整修或退役及每报告期核对 | 保留设备及本期份额的相容整寿命工况 | 实际运营场所及相关设备 | 每参考流 | 在役调查、实量基准、寿命维护假设及来源与不确定性 |
| `cp_care_chapel` | chapel | printed_funeral_program; funeral_pre_service_tea; funeral_pre_service_coffee; funeral_pre_service_drinking_water | 仪式物料发放与消耗台账 | 匿名活动编号、实际节目单和茶、咖啡及饮水发放、件数或实测质量体积、参与情境、退回库存及供应边界 | 按仪式追踪实际节目单及分项饮品消耗。按库存和活动编号核对领用与退回，仅将实际残余转给例行保洁，关联仪式结项且不重复计参加量或验收产出。 | item; kg; L | 逐宗记录采购或入库、节目单或茶点领用、实际消耗和未用物品退库 | 从采购或期初库存及仪式准备，经实际使用至个案结案，包括改期或重复仪式的可归属准备领用及有据结转 | 实际礼堂的印刷品储存和发放点、仪式范围内的仪式前茶水供应点，以及供方送达或退库点 | 每参考流 | 保留匿名活动和库存编号、分项供货及收货凭证、实际节目单数量以及茶、咖啡和水的分项实测用量，并核对领用、退库和期末库存。核查供方覆盖，仅把实际残余与对应清理记录关联。 |
| `cp_care_care` | care | funeral_hall_cleaning_water; funeral_hall_surface_cleaner; funeral_chapel_cleaning_wastewater; discarded_coffin_supply_cardboard | 保洁剂量和分拣废物接收台账 | 匿名活动、保洁及物料编号、实测水量和配方剂量、污水量及去向、废包装扣皮质量、实际供应及接收范围 | 测量实属于工单的保洁投入和排水，追踪实际分拣纸板及废物流至接收方。按仪式领用和供应范围核对库存及去向，将归属保洁和废物与饮品及供应方已计作业区分。 | L; kg | 逐项记录清洁或再次清理作业及实际投量、每次污水排放和每次分类纸板交接 | 从可归属护理用品的准备，经清理和任何补救作业，直至最终排放或收运，结案时核对期初、退回和结转库存 | 实际礼堂及符合范围的现场护理区域、清洁用水和投量测点、经核实的排水口及污水接收方，以及分类纸板收取或交付点 | 每参考流 | 保留带日期的匿名工单、配方和库存及退料记录、实测投量和用水、匹配的排水量或有记录的平衡、纸板去皮称量及实际处理或收运回执。与设施和供方范围对账，茶点和供方已覆盖的处理各只计一次。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_completed_attended_events` | `completed_attended_chapel_funeral` 及全部合格归属交换 | N 为相容服务组真实举办、遗体和悼念者在场且有据完成的仪式数。合同要求时核实责任方交接。分别识别可查结转或重办、只收费和弃办项目，已发生负担及保留物只结转一次。N 为正时用其除归属实物量。零完成期负担及零产出单列。 | cp_ceremony; cp_custody; cp_trip; 适用边界及真实结转 | 每实际完成一场仪式及每参考流所归属量 | `gseller-chapel`; `gseller-service`; `gseller-prices`; `gseller-disclosure` |
| `reconcile_venue_and_custody_energy` | `chapel_lighting_electricity`; `chapel_audio_electricity`; `chapel_hvac_electricity`; `chapel_combined_electricity`; `chapel_purchased_thermal_energy`; `funeral_custody_refrigeration_electricity` | 按实际工况累加独立实测 kWh，或实测有功 W 乘相应小时再除 1,000。实有另供热按相符外购热 MJ 及供商范围和配售证明。共用量先扣专属值，乘该案实测因子与全部用途相同因子之和的比例，有据的冷藏仓位小时可作其因子。待命、准备清场及实有托管清洁使用相容时间。相同的供热源及实交热量只计一次。 | cp_venue; cp_custody; cp_ceremony; 总表余量及共用参考因子 | 每完成仪式 kWh 和外部独立供热 MJ | `gseller-chapel`; `gfg-hinckley`; `cma-care` |
| `sum_actual_director_legs` | `funeral_collection_vehicle_km`; `funeral_hearse_vehicle_km` | 累计各适用实有经营路段距离，含可证需要的调位和空返。共用段按全部服务的有物理依据的相容份额拆分。用采购运输清单时匹配同一运营范围，不另加已覆盖驾驶或燃料。排除悼念人自理交通。 | cp_trip; cp_custody; cp_ceremony; 受托驾驶及路线范围 | 每完成仪式的接运车辆公里与灵车车辆公里 | `gseller-service`; `gseller-prices`; `hinckley-cemetery`; `cma-market` |
| `apportion_existing_asset_use` | `existing_chapel_asset_share`; `chapel_lighting_asset_share` | 各已核实房间建筑面积或独立安装灯具量，乘其归属个案或时期实际工况除全部用途的有据相容整寿命工况。按真实使用或同基准等效面积时间计算，不用账面残值或租席数。实际翻修或更换与已有建筑构件或灯具范围去重。每项归属物量用 N 归一。 | cp_assets; cp_venue; cp_ceremony; 实物范围和相容寿命依据 | 每完成仪式的 m2 和件数份额 | `gseller-chapel`; `gfg-hinckley` |
| `balance_actual_ceremony_materials` | `printed_funeral_program`; `funeral_pre_service_tea`; `funeral_pre_service_coffee`; `funeral_pre_service_drinking_water`; `funeral_purchase_oak_veneer_coffin`; `funeral_provider_cotton_gown`; `funeral_hall_cleaning_water`; `funeral_hall_surface_cleaner`; `funeral_chapel_cleaning_wastewater`; `discarded_coffin_supply_cardboard` | 将采购入库及期初与期末可用存货、个案领用或实际转移及有据调整核对。独立的实际消费段由已用、滞留、收集及另量排放对账。区分清楚的组件投入和接收处置与外购完整清单。按同一实物边界在计蒸发、滞留及其他流量后核对供排液，不能把全部进水作排水。说明成分、实际处理和不确定性并用 N 归一。 | cp_care_chapel; cp_care_care; cp_custody; cp_ceremony; 实际接收去向清单 | 每完成仪式的各物料和去向所对应 item、kg 和 m3 | `gseller-chapel`; `gseller-service`; `gseller-prices`; `gfg-hinckley` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `actual_completed_with_received_custody` | `completed_attended_chapel_funeral` | 核实实际完成且遗体和悼念者在场的仪式、匿名委托键、约定流程、实有完成节点和受托交接签收。改期、无遗体追思、独立瞻仰、只付款及独立处置分别记录。 | 委托安排及真实活动和到场证据，实际结案确认和相关交接 |
| `closed_reporting_period_and_coverage` | 全部礼堂、托管、运输及护理交换 | 记录个案参会及场地、实有设备和工况、实际冷藏及停灵时长、拆分行程、物料与用水库存、废物接收，对显著共用和寿命份额作敏感性检查。核实供应范围，并披露证据缺口。 | 场地及设备记录、电热及行程记录、供方覆盖和实有接收处置 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_event_and_handoff` | `completed_attended_chapel_funeral`; `funeral_collection_vehicle_km`; `funeral_hearse_vehicle_km`; `funeral_custody_refrigeration_electricity` | 核实既有礼堂由安排者经营或控制、实有有人到场的仪式和结案。托管、运输及独立接收责任依据真实交接，不能由分项账单推定。须核实受托交接，排除技术下葬或火化作为本参考服务。 | `unsd-97320`; `unsd-97310`; `gseller-chapel`; `gseller-service`; `gseller-attended`; `gseller-prices`; `cma-market`; `hinckley-cemetery` |
| `validate_resources_and_allocation` | 全部实物归属交换 | 核实电及热无重叠、礼堂与非礼堂、冷藏或招待的供应范围、资产寿命和实际用房时段、运送段份额、单列维护用料及处置。拒绝保留与处置重复、以报价或假设工时作实量，以及独立处置流混入。 | `gseller-chapel`; `gseller-prices`; `gfg-hinckley`; `dignity-price`; `cma-care` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 殡仪方在其控制的既有礼堂实际交付遗体在场且有悼念人到场仪式的归因评价。 |
| allowed_use | 比较委托责任、实际仪式及支持、场地电热、一般托管、供方和交接边界可比的活动。 |
| excluded_use | 以直接火化或下葬为产出、墓园维护、独立采购纪念或餐饮、无到场悼念人、纯线上、单独防腐、瞻仰或运输。 |
| required_metadata | 实际主体、礼堂、参与及起止、约定和完成、托管和接运、准备、工况寿命、共用及能量归属、用品与实际接收。 |
| required_quality_disclosure | 改期和未完整交付、实测及估计的量和范围、供方界面可分性、实际转交、共用及寿命分配、处置边界和不确定性及未解流身份。 |
| update_trigger | 实际仪式类型、礼堂主体或地点、受托托管、照护、运输和供应责任、独立接收方或处置改变。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-97320 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, p. 533, 97320. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 殡仪包括仪式安排、殡仪馆和遗体运输，也包括安葬及起掘。本方法限既有礼堂仪式和归属支持。 |
| unsd-97310 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, p. 533, 97310. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 分列墓园管理、维护及火化服务。 |
| gseller-disclosure | extension_guidance | G. Seller & Co Ltd, Disclosure of Interests and terms of business, p. 1. https://g-seller.lon1.digitaloceanspaces.com/page-files/Disclosure-of-Intertest-2026.pdf | 经营主体持有披露及条款分类，只由真实受理订单确定实际范围。 |
| gseller-chapel | extension_guidance | G. Seller, The Barsby Service Chapel, service and event facilities. https://www.gseller.co.uk/arranging-a-funeral/the-barsby-service-chapel | 具名既有场内礼堂、音响和无障碍，会前茶或咖啡以及可另购的招待。无实用电或到场清单。 |
| gseller-service | extension_guidance | G. Seller, The Barsby Service, Professional Services, Preparation & Presentation, Conveyance, Motor Hearse, Personalisation Options and Third-Party Charges. https://www.gseller.co.uk/arranging-a-funeral/the-barsby-service | 殡仪实际安排、接运采购、棺木选项、普通护理及可组合的各类房间、印品和交接。选项须按真实工单取量。 |
| gseller-prices | extension_guidance | G. Seller, 2026 funeral-services price list, physical pp. 2 and 5, The Barsby Service Chapel and illustrative cremation/burial examples. https://g-seller.lon1.digitaloceanspaces.com/page-files/G-Seller-Price-List-2026.pdf | 礼堂及安排、会前饮料、主持和灵车等有据提供项、接收方费用另列。价格及示例不能表征生命周期实量。 |
| gseller-interview | extension_guidance | Joseph Barsby interview, answer on service chapel and cremation or burial, published by Seker. https://seker.co.uk/interview-with-a-funeral-director-joseph-barsby-g-seller/ | 企业负责人一手叙述实有殡仪企业及自营礼堂。无逐案结案对账。 |
| gfg-hinckley | extension_guidance | Good Funeral Guide, G. Seller (Hinckley), firsthand observance of premises and their operation. https://directory.goodfuneralguide.co.uk/funeral-directors/g-seller/ | 实地记录礼堂、独立招待区、安排空间和历史托管冷藏设施。不表征当前实量或所有个案路线。 |
| gseller-attended | extension_guidance | G. Seller, Attended Funeral. https://www.gseller.co.uk/arranging-a-funeral/attended-funeral | 葬或火化同时到场、另有运送与瞻仰的另一安排，与本既有礼堂路线有别。 |
| cma-market | official_guidance | UK Competition and Markets Authority, Funeral directors and crematorium operators guidance, funeral director and crematorium categories. https://www.gov.uk/government/publications/working-with-the-funerals-market-investigation-order/funeral-directors-and-crematorium-operators-guidance | 区分殡仪服务方及火化经营方的各自责任、价格、到场及第三方服务，无具体物量。 |
| cma-care | literature | UK Competition and Markets Authority, The quality of back-of-house funeral director services, physical p. 27, paragraph 63(b). https://assets.publishing.service.gov.uk/media/5e32d27de5274a08ee6ac9d1/Back_of_house_FD_Quality.pdf | 经营者调查说明确有冷藏托管。无本案具体冷藏条件、时长或实耗。 |
| hinckley-cemetery | official_guidance | Hinckley & Bosworth Borough Council, About Hinckley Cemetery, Cemetery operator and Cars and parking. https://www.hinckley-bosworth.gov.uk/info/200403/cemeteries/390/about_hinckley_cemetery | 市政独立墓园及入园后的受托现场控制。实际受领及具体交接点不预设。 |
| dignity-price | extension_guidance | Heart of England Crematorium, operator Price Information, physical p. 1, Other Cremation Fees. https://assets.dignityfunerals.co.uk/cmg-price-list/Heart%20of%20England%20Price%20List.pdf | 具名火化设施的技术火化与自有礼堂为不同提供内容及责任。不确认研究个案接收者或具体费用。 |
