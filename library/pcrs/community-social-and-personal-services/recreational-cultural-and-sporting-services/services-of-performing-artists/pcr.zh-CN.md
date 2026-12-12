---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.services-of-performing-artists
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 独立钢琴演奏家受托现场独奏服务

## 1. 范围与适用性

本 PCR 覆盖独立受托的钢琴演奏家，在既有室内场馆使用驻场原声三角钢琴，准备并交付一场现场独奏会。委托可直接下达，或由经纪人代表演奏者接受。纳入演奏者的曲目专项准备、出行及必要住宿、在指定钢琴上彩排及现场表演。所供琴、该场专项调律及其他履约资源仅计有据的归属部分。由承接方供给和支付的设备仍可形成投入。场馆整体运营、公共活动制作、宣传、售票、其他演出者、观众交通、播出或录制及独立委托教学或作曲均在本演奏者服务之外。

英国音乐家工会 L2 合同模板区分受托独奏音乐家与聘用者。Tilford Bach Society 公布有偿独奏聘用、约定曲目及排练交通条款，另有 Mishka Rushdie Momen 完成舒伯特与肖邦独奏的演后记录。Hillsdale College 记录 Robin Spielberg 实际完成的具名演出；其经纪方后来 2025–26 年技术附件分别说明驻场原声三角钢琴、调律、排练、技术支持及住宿职责。上述过往演出的实际协议、琴资产和计量资源未公开。Galway Steinway Trust 独立说明驻场琴、调律及单独安排彩排的规则。具体建模委托和实物投入均应另行核实。来源为 `mu-l2`、`tbs-booking`、`tbs-event`、`hillsdale-solo`、`spielberg-rider` 和 `galway-piano`。

冻结版联合国 CPC 3.0 的 96310 包括音乐家及其他表演者。本方法针对演奏者的实际贡献，区别整场活动制作呈现（96220）、宣传组织（96210）、独立艺术支持或设计（96320）、租用或运营场馆及视听作品制作发行。排除合奏、乐团伴奏、电钢琴替代及为该场另行把三角钢琴运至场地。来源为 `unsd-96310` 和 `mu-l2`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.services-of-performing-artists |
| classification_refs | CPC 3.0 96310，较窄。独立钢琴演奏家受托现场独奏。 |
| covered_products | 在室内场馆，用所供驻场原声三角钢琴面向观众演奏约定的一场钢琴独奏，含可归属演奏准备及乐器使用。 |
| excluded_products | 整场音乐会制作或推广；仅场地服务；其他表演者；电钢琴；另运琴至场馆；录制和工作坊。 |
| representative_product | 使用场馆驻场琴、声明曲目且乐器配套有证据的一场完成并验收的付费现场独奏。 |
| production_route | 确认曲目和琴 → 准备及出行 → 核查、彩排及约定调律 → 表演并完成现场委托。 |
| market_state | 聘用方实际验收在约定地点及时间完成的一次独奏。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 钢琴演奏家在指定承接场地现场交付一项受托独奏曲目。 |
| How much | 一场交付并验收的演奏，与唯一订场或演出标识、实际地点、演奏者和最终曲目相联。分开记录有效演奏分钟及间歇。 |
| How well | 验证具名现场独奏者、约定原声琴及可用状态、批准曲目和实际场次区间。记录重大替换、中断及聘用者实际验收。艺术优劣、掌声和门票量不作计量。 |
| How long or cycle | 从确认后节目专项准备至现场交付和验收，含实际归属出行和回程。共用路段无论何时发生均只计一次。记录失败或改期尝试，于结案时归属其负担。 |
| reference_flow_link | `accepted_solo_piano_recital` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的受托钢琴独奏表演 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 演奏者及聘用方和场馆; 场次及曲目版本; 驻场琴身份及供应; 实际演奏时长和环境; 必要准备及实际调律; 交通方式及住宿; 有据验收和重试或取消状态; 公用工程及资产分配。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_count` | 已完成的独奏场次 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每一场唯一且已完成验收的演奏只计一次。多场合同按实际交付场次拆开并保留共用投入。准备、取消尝试、间歇、返场曲目和门票量不增加产出。按真实演奏区间记录时长。 |
| `travel_and_nights` | 演奏者出行及留宿 | 距离、旅客距离或入住数量 | vehicle-km; passenger-km; guest-night | 记录实际路线、方式、距离、相关车辆及能源或供方。独立客运的旅客公里用实际旅客人数乘距离。按相符住宿口径记录实际居住人夜，不叠加同一住宿的房夜清单。只纳入与演出相联的往返路段，分离其他活动。 |
| `instrument_and_rehearsal_measures` | 练习及驻场琴使用 | 时间、能量及件数 | h; kWh; item | 分别记录每次彩排和独奏的真实活动及设备身份。可归属用电采用实测 kWh，或实测瓦特乘小时除以 1,000。原声钢琴音源无直接电耗。只记录实际委托并实施的调律，不以附件、设备价或曲目时长推断。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 独立演奏者已与聘用方约定现场钢琴节目、日期和场馆，驻场原声三角琴及相关职责明确。 |
| starting_condition_role | 确立适用委托、资源及分工。既有曲目版权或创作另行处理，实际设备按可归属实物份额计。 |
| product_classification_scope | 独立现场钢琴独奏，含具因果关系的准备交通和约定表演资源。 |
| recursive_input_rule | 可归属准备、调律、出行和纠正或重试只归对应场次或取消组一次。替代演奏者或新合同须确认边界，已验收演出只计一次。 |
| upstream_dataset_requirement | 对接实际铁路或汽车、住宿、演奏准备电力、适配乐器或辅助设备、调律和维护，以及供应清单未含的实际退役。 |
| disclosure | 识别演奏者与承接方供给、驻场琴及作用、彩排验收、实际出行或住宿、实测及分配边界，以及排除的场地运营、宣传及录制。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `artist_vs_presenter` | 委托边界 | 纳入可归属的演奏准备及直接必需的琴、调律、无伴奏独奏和有理由的本地彩排或表演技术份额。按实际目的及覆盖在付款者、拥有人和操作方间明确资源，每项实物只计一次。排除观众运营、推广或制作方业务、无因果关系的场馆基载及独立录制或作曲。 | `unsd-96310`; `mu-l2`; `spielberg-rider`; `galway-piano` |
| `travel_and_practice_cut` | 准备和交通 | 纳入曲目专项准备和彩排、实际演奏者出行及必要住宿，实际相关回程只计一次。排除一般培训、无关出行和休闲。与其他聘用共用时按实际原因和运行记录核对；承接方安排的运输和住宿与支付方式分开。 | `tbs-booking`; `spielberg-rider`; `greenbook-travel` |
| `instrument_lifecycle_cut` | 原声三角琴及耗材 | 验证驻场琴的托管、真实使用及额外调律。若供方清单已含钢琴份额、维修或调律，与细分记录核对排重。仅采集可归属实际材料、退役和已核实处置。 | `galway-piano`; `spielberg-rider`; `greenbook-travel` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `prepare` | 曲目准备及演奏者交通 | required | 记录真实准备、交通及留宿与共用路段。 | 准备和移动 | 每参考流 |
| `recital` | 驻场琴核查、彩排和独奏交付 | required | 识别琴及调律或技术投入，确认实际完成的独奏。 | 参考演奏服务 | 每参考流 |
| `support` | 可归属乐器及残余处置 | required | 绑定实物、寿命份额及有据的退役或材料。 | 资本品及材料 | 每参考流 |

各清单行表示独立识别的产品、服务、电力或废物。在本场所使用的承接场馆设备仅对接一次。该路线有证据的其他重要交换按身份单列。

### 过程：曲目准备及演奏者交通（`prepare`）

#### 输入

##### 产品流

###### 铁路客运服务（`solo_rail_transport`）

记录演奏者为该委托独立乘用的铁路客运，含可归属的去回程。用实际铁路距离与其覆盖的实际乘员数计算，区分无关路段。接驳小客车或出租车另行记录。

- 选定流：铁路客运服务
- 流属性/单位：旅客运输距离 / passenger-km
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_travel`
- 来源：`tbs-booking`; `greenbook-travel`

###### 演奏者出行小客车运行（`solo_road_vehicle`）

只纳入以车辆为基准建模的实际小客车或出租车段。记录实际车辆类型、能源及里程。按物理原因计入相关接站、返回和空驶段。区分共乘和无关停站，不把同段演奏者另计为客运。

- 选定流：演奏者出行小客车运行
- 流属性/单位：距离 / vehicle-km
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_travel`
- 来源：`tbs-booking`; `greenbook-travel`

###### 酒店住宿服务（`artist_hotel`）

计入为本委托实际提供的住宿。按一人住一夜核对单位，并核对合住或多用途住宿，包括承接方提供或付款的房间。供应方按房夜计量时，须有相容的实际入住依据且不能重复计入客夜。

- 选定流：酒店住宿服务
- 流属性/单位：入住计数 / guest-night
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_travel`
- 来源：`spielberg-rider`; `greenbook-travel`

###### 专属曲目练习用电（`preparation_electricity`）

只记录可单独归属到委托曲目准备或练习的实耗电，如可实测的工作照明或使用的电子谱面。原声钢琴发声不耗电。排除一般练习和已计入现场彩排的用电。

- 选定流：专属曲目练习用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_prepare`
- 来源：`tbs-booking`; `spielberg-rider`

#### 输出

### 过程：驻场琴核查、彩排和独奏交付（`recital`）

#### 输入

##### 产品流

###### 驻场三角钢琴现场调律服务（`resident_piano_tuning`）

由具名技师完成一次调律计一件，在实有服务范围内纳入相应到场及投入。共用调律按可举证的服务对象分配。钢琴或维护清单已覆盖的调律不再单列。

- 选定流：驻场三角钢琴现场调律服务
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset_recital`
- 来源：`spielberg-rider`; `galway-piano`

###### 驻场钢琴彩排支持用电（`recital_rehearsal_electricity`）

对供给钢琴的独奏彩排直接需要的可识别电量实测或归属。按符合范围的回路或设备和相应时段记录，共用时用实际功率。场馆一般回路及单独演出时段不进本行。

- 选定流：驻场钢琴彩排支持用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_recital`
- 来源：`spielberg-rider`; `galway-piano`

###### 现场演奏者专属技术支持用电（`recital_artist_electricity`）

实际使用时记录可证明为演奏者专属设备的用电，如演奏说明的语音话筒系统或电子谱面。用实测功率和实际时段或相容的分表独立读数。参考产出仍是原声独奏，不含整观众厅、公共服务、另包灯效或录制用电。

- 选定流：现场演奏者专属技术支持用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_recital`
- 来源：`spielberg-rider`

#### 输出

##### 产品流

###### 已验收的受托钢琴独奏表演（`accepted_solo_piano_recital`）

只在实际完成并由委托方验收后计一场。留存约定及实际曲目、演奏时长、用琴、例外和任何中断、返场或重试。区分实际演奏者及场地和验收交付的合同方。

- 选定流：已验收的受托钢琴独奏表演
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：`fixed_value`
- 适用范围：`generic`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_engagement_recital`
- 来源：`unsd-96310`; `mu-l2`; `tbs-event`; `hillsdale-solo`

### 过程：可归属乐器及残余处置（`support`）

#### 输入

##### 产品流

###### 原声三角钢琴寿命份额（`acoustic_grand_piano_share`）

识别驻场实物及匹配的整琴清单，只计归属工况占有据全寿命工况的份额。有实物身份且可证明有实质使用时可纳入归属的准备用琴。同一乐器在彩排和演出中统筹用时，并核对维护及供方已建模阶段。

- 选定流：原声三角钢琴寿命份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset_support`
- 来源：`spielberg-rider`; `galway-piano`

#### 输出

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `assign_shared_resources` | `solo_rail_transport`; `solo_road_vehicle`; `artist_hotel`; `preparation_electricity`; `recital_rehearsal_electricity`; `recital_artist_electricity` | 将单独行程、住宿或互不重叠的电路负荷直接归给所服务的委托。多场或其他用途有共用资源时，列明全部受益者，先拆分可实物区分的活动；对无法拆分的剩余共同活动，按有据的占用时长或其他合理物理动因在全部受益活动间分配。相关空驶、回程及取消负担只计一次。通过承接方记录按回路和时段取可拆分的演奏者支持投入。费用、委托方和演奏者之间的支付及观众人数不能用来拆分物理负荷。 | `tbs-booking`; `spielberg-rider`; `greenbook-travel` |
| `allocate_instrument_support` | `acoustic_grand_piano_share`; `resident_piano_tuning` | 按同一量度计算该实物钢琴归属工况占整寿命全部用途的份额，包含实际使用此琴的其他彩排、录制或教学。按资产配置或磨损的有据动因，选用实际用琴或预留占用小时，并统一分子分母。核对既往、当期和有据的剩余工况，退役时份额合计为一。共用调律按实际支持的委托时段及全部使用者归属，与购买钢琴独立。同一清单阶段只计一次。存在独立建模和实物终态证据时，按同一合理寿命份额追溯真实去向及处置。继续使用或回用不计收益抵扣。 | `galway-piano`; `spielberg-rider` |
| `reconcile_cancelled_work` | `accepted_solo_piano_recital` 及相关准备、出行和现场清单行 | 记录所有尝试、取消、延期或重试及其实际物理资源。重试或结转作业只归入对应交付一次。无法避免的取消若有符合范围的共用资源，将负担保留在有记录的同服务、同时间基准作业池，再在核实的已验收产出之间分配。没有适用验收组时，单列未归属或未完工作，不得求每单位服务强度。 | `mu-l2`; `tbs-booking`; `tbs-event` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_engagement_prepare` | prepare | 以订单关联演出委托、准备、实际取消或替代记录 | 委托与准备台账 | 委托或订单编号、演奏者及节目、约定日期地点、排练窗口、取消或替换的准备活动 | 按实际演奏者委托及约定核对准备和尝试。按订单保存取消或替换并关联演奏记录，准备阶段不计产出。 | min; record | 在预约确认时登记，并逐次记录节目更改、准备或排练尝试、替换、延期或取消。 | 从委托确认至该节目专用准备结束并转入场馆排练或演奏；未关闭的尝试追踪至有据结果。 | 演奏者、预约或委托方，以及实际用于该节目练习和准备的地点。 | 每参考流 | 有日期的协议和约定节目、实际准备或排练台账，以及按预约编号可追溯的取消、替换或改期记录。 |
| `cp_engagement_recital` | recital | accepted_solo_piano_recital | 实际独奏及验收台账 | 订单编号、实际日期地点和演奏时长、节目及技术状态、中断、确认权限及验收证据 | 按订单核对实际合格独奏及参考质量。仅计唯一验收交付，关联同一预订的排练及变化但不增加另一笔产出。 | item; min | 逐次登记按计划或改期实际尝试的演奏、中断及委托方验收决定。 | 从场馆内使用指定乐器排练并就绪至实际现场演奏各时段，覆盖间歇或中止，直至确认验收或结束该次尝试。 | 现场实际演出场馆和驻场声学三角钢琴，记录来自独奏者及有权验收的委托方或其代表。 | 每参考流 | 互相匹配的预约及演奏记录、实演节目与实际演奏及中断时点，以及按场次号关联的委托方带日期确认或等效凭证。 |
| `cp_travel` | prepare | 演奏者交通和实际必要住宿 | 真实行程、出行及住宿记录 | 起讫、方式、相关车辆或牵引及能源、距离、使用人和活动原因、回程空驶、夜数、入住人数及交易覆盖 | 跟踪各实际独立行程和对应留宿，与订购人无关。区分车辆运行与购买的交通服务范围。 | vehicle-km; passenger-km; guest-night | 每个纳入路段及每夜 | 本曲目实际出发至返回 | 真实出发地、路线、服务商及承接方 | 每参考流 | 车辆资料、实际路线及记录、票据和供应单位明确的住宿记录。 |
| `cp_power_prepare` | prepare | preparation_electricity | 阶段设备表计及作业台账 | 场址、工单、供电来源和总分表编号、演奏者准备设备和有记录的相关使用状态的实测 kWh 或实测 W 及时长、待机及供应边界 | 对演奏者准备设备和有记录的相关使用状态用表计差值或在相符运行时段积分实测功率，记录实际用电。按总表和时段编号与其他活动核对以闭合，仅归属一次本支路，并排除供应方清单已计负荷。 | kWh; W; h | 各可归属准备场次及独立的表计时段或代表性实测设备工况记录。 | 从预约至移交给场馆的本节目专用练习期间，覆盖可归属的就绪、重复准备和待机。 | 演奏者实际练习场所及可直接归属的设备插座、回路或分表，标明供电区域。 | 每参考流 | 保留带时间戳的校准表计读数或设备工况实测功率与持续时间，标明采样依据和不确定性；将并行用途核对至对应总表时段并标明转入场馆排练的时点。 |
| `cp_power_recital` | recital | recital_rehearsal_electricity; recital_artist_electricity | 阶段设备表计及作业台账 | 场址、工单、供电来源和总分表编号、分别记录的场馆排练及实际演奏用电负荷与时段的实测 kWh 或实测 W 及时长、待机及供应边界 | 分别记录场馆排练及实际演奏的用电负荷与时段，按相符运行时段用表计差值或积分实测功率。按总表和时段编号与其他活动核对以闭合，仅归属一次本支路，并排除供应方清单已计负荷。 | kWh; W; h | 每次场馆排练和演奏的起止点，以及各独立实测时段或代表性运行工况记录。 | 覆盖在场馆使用指定乐器的独立排练与演奏窗口，以及归属的就绪、间歇、待机或中止活动，直到供电解除。 | 场馆内可辨识的独奏者排练及演奏支持回路或计量设备，标明共用供电。 | 每参考流 | 校准记录，和排练及现场流程单对时的负荷或设备工况记录，注明不确定性及其他同期用途；共用供电时将两个窗口的负荷核对至相同总表。 |
| `cp_asset_recital` | recital | resident_piano_tuning | 调律工单及乐器关联 | 持续钢琴和工单编号、调律供应方、实际调律活动及时间、演奏范围和供应边界 | 核对可归属独奏的实际调律委托。以持续资产号关联 cp_asset_support，将调律服务与安装乐器负荷区分，对所有者或供应方已纳入的维护去重。 | h; item | 逐次记录为该预约委托且已完成的调律，包括有据的返工或服务范围变化。 | 从实际调律作业开始至核实完成，覆盖该次调律支持的预约使用期；共用时纳入实际受益的其他委托。 | 场馆安装的驻场声学三角钢琴及实际在现场施工的调律师或服务商。 | 每参考流 | 有日期的已完工调律工单及所有人或场馆乐器记录，按钢琴编号关联 cp_asset_support；确认实际受益用户和已经捆绑覆盖的维修。 |
| `cp_asset_support` | support | acoustic_grand_piano_share | 钢琴资产及分摊台账 | 钢琴持久编号、实际地点及权属或保管关系、部件清单、准备及排练或演奏实际工况、全用户寿命单位、剩余及已分配份额、维护及所有者或供应方边界 | 将实际使用关联各台钢琴实物，按该琴全用户相容且有据的整寿命工况分摊。仅在证实乐器身份及其在本次委托中有实质使用时纳入准备用琴。同一台琴服务多个工序时，以同一编号核对实际工况。已分配及剩余份额核对至一。按工单号识别调律并排除已单计部分。 | item; h; cycle | 每次可归属准备、排练或演奏用琴均登记；用途、供应或寿命估计发生实质变化及移交或退役时更新。 | 将各具名钢琴的相关准备、排练和演奏工况关联该琴实际或有据的整寿命，覆盖所有用户的历史、当期及剩余使用。 | 实际演出场馆的驻场声学三角钢琴及实际练习地点可证实的准备用琴，分别匹配同一乐器的所有人、租用或维修记录。 | 每参考流 | 场馆、所有人或供应方清单与使用台账，按钢琴实物编号、实际地点、权属或保管关系及实质使用对应本次委托。保留每台琴全用户相容工况依据、剩余寿命不确定性、适用的保管权或处置凭证，以及与 cp_asset_recital 核对过的调律工单。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_recital_normalization` | `accepted_solo_piano_recital` 及对应投入行 | 每项匹配前景清单总量除以同组实际完成且经委托方验收的唯一场次正数。验收件数和表演时长分开。保留归属于本组的已结案失败或重试负担，可识别的未完作业结转至真实结案前不计产出。 | cp_engagement_prepare; cp_engagement_recital; 匹配的活动及在制记录 | 每一已验收服务项归属的交换量 | `mu-l2`; `tbs-booking`; `tbs-event`; `hillsdale-solo` |
| `reconcile_trip_stay_and_kwh` | `solo_rail_transport`; `solo_road_vehicle`; `artist_hotel`; `preparation_electricity`; `recital_rehearsal_electricity`; `recital_artist_electricity` | 对实际段距离按合理份额归属后分基准分别求和。旅客公里为各铁路区段距离乘实际覆盖乘员数，车公里为有记录的小客车运行距离，客夜为适用入住人数乘住夜数。用互不重复的实测 kWh 或在匹配设备和阶段内用各状态的实测 W 乘小时数之和除以 1,000。先核对共用总量再归一。 | cp_travel; cp_power_prepare; cp_power_recital; 相应实际共用母量 | 每验收项的相符旅客公里、车公里、客夜或 kWh | `tbs-booking`; `spielberg-rider`; `greenbook-travel` |
| `piano_life_and_tuning` | `acoustic_grand_piano_share`; `resident_piano_tuning` | 每台可识别整琴的归属工况除以相符全寿命工况。用所得件份额缩放声明覆盖的相符单台整琴清单。一次实际调律在物理支撑的用琴活动间分配，按验收件数归一前合计为一。分子中同一彩排或演出时段不得重复。 | cp_asset_recital; cp_asset_support; cp_engagement_prepare; cp_engagement_recital; 相符的所有人和供方覆盖 | 每验收项的钢琴件份额及分列可归属的调律件份额 | `spielberg-rider`; `galway-piano` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `show_order_and_completion` | `accepted_solo_piano_recital` | 核实独立演奏者服务、驻场原声三角钢琴、观众面前的实际现场演出、获批变更和委托方真实验收。后来的技术约定或演出预告不能证明已交付或安装设备。 | 实际协议、日期、演奏者及委托方记录、曲目与演后验收 |
| `traceable_operating_basis` | 相关交通、辅助用电、调律和钢琴行 | 识别实测和分配量以及实质性缺口。核查路线、表计、维修和设备的范围及时段，在演奏者、场馆、技师与住宿方之间逐项核对。披露寿命及预计实物使用的数据来源和不确定性。 | 运行观测、行程及计量、已完成作业、资产及寿命证据 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_solo_delivery` | `accepted_solo_piano_recital` | 拒绝仅场馆出租、整场制作、推广、伴奏或合奏、录制、临时运琴、仅彩排或未确认演出。每参考项核实一处匹配的真实现场及唯一实际完成的已验收演出。影响所交付曲目的变更应有同意，连同实际演出留档。 | `unsd-96310`; `mu-l2`; `tbs-event`; `spielberg-rider` |
| `validate_inventory_reconciliation` | 全部八条前景投入行 | 拒绝产出分母非正、用电或出行重叠、缺已完成调律证据或资产寿命依据。分别核验验收、尝试、共用资产及供应方的覆盖。比较时使用实际曲目时长及必要彩排、出行范围、场馆支持、整琴清单及未完和共用工作处理。 | `spielberg-rider`; `galway-piano`; `greenbook-travel` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 建模单独采购的独立钢琴演奏者使用室内驻场原声三角钢琴交付并已验收的一场现场独奏。 |
| allowed_use | 对具真实委托、演奏者边界、实际演出记录及可追溯的供琴和演出专属支持范围作归属建模。 |
| excluded_use | 整场音乐会或场馆足迹、活动推广、观众出行、录制、教学、合奏或临时运琴的服务。 |
| required_metadata | 演奏者、委托方、场馆、日期、实际曲目及演奏时间、用琴及作业条件、技术和出行安排、取消或重试以及验收证据。 |
| required_quality_disclosure | 演奏者、承接方和其他供应方边界和分配、部分运行缺口、剩余寿命或退役证据及取消与共用行程处理。 |
| update_trigger | 演奏工艺、驻场乐器或现场支持、合约交付和验收界面、出行或住宿变更，以及所匹配研究实质差异。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-96310 | official_guidance | UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 525–526, 96210, 96220, 96310 and 96320. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 演艺人员包括音乐家，区别整场活动制作呈现、推广及技术设计。 |
| hillsdale-solo | dataset | Hillsdale College, Hillsdale College Hosts Pianist & Composer Robin Spielberg, host report following the Jan. 28 concert in Markel Auditorium. https://www.hillsdale.edu/news-and-media/press-releases/hillsdale-college-hosts-pianist-composer-robin-spielberg/ | 具名承接方、场地、已完成独奏艺术家演出及演奏曲目，不提供该场实际技术附件、账单或资源。 |
| spielberg-rider | handbook | Kosson Talent, Robin Spielberg Technical/Hospitality Rider 2025–2026, Items 2–5, 7 and 9, pp. 1–3. https://kossontalent.com/wp-content/uploads/RS-Solo-Tech-Rider-Stage-Plot-2.pdf | 界定承接方供给、既有三角钢琴或专门运送、调律及演奏者彩排、技术及住宿和独立录制。这是约定而非过往演出运行证明。 |
| mu-l2 | handbook | Musicians’ Union, Standard Live Engagement Contract L2, Hiring a Solo Musician, 06/25, p.1 Agreement and Conditions. https://musiciansunion.org.uk/MusiciansUnion/media/resource/Specimens%20and%20templates/L2-Contract-Hiring-a-Solo-Musician-contract-with-Access-Rider-2025.pdf?ext=.pdf | 独奏音乐家与聘用者、分场日期、时长、费用、场馆责任及独立录制许可。模板支持交易边界，不代表案例合同。 |
| tbs-booking | dataset | Tilford Bach Society, A Word to our Musicians, How we choose performers and what we pay, Contractual Terms, Programmes and travel notes. https://www.tilbach.org.uk/a-word-to-our-musicians | 承接者说明有偿独奏委托及经约定场次、曲目和彩排与场地费用，记录交通可能已含方式。无费率或活动值可通用。 |
| tbs-event | dataset | Tilford Bach Society, Schubert and Chopin – Mishka Rushdie Momen, March 2014 past concert report. https://www.tilbach.org.uk/2014-03-mishka-rushdie-momen | 承接方对过去完成的钢琴独奏、实际曲目和到场观众的记录。没有该场账单及设备活动证据。 |
| galway-piano | official_guidance | Galway Steinway Trust, Conditions of Use, piano allocation, tuning and one arranged rehearsal. https://galwaysteinwaytrust.ie/conditions-of-use/ | 场地及所有人供台上钢琴、安排实际必要的调律并区分彩排与场地预约。当地限制和费用不可通用。 |
| greenbook-travel | handbook | Theatre Green Book v2, Sustainable Productions, June 2024, Show Management and Chapter 11 Touring, pp. 17–18. https://theatregreenbook.com/wp-content/uploads/2024/03/TGB_v2_Productions.pdf | 为人员交通、单独货运、住宿和当地供应资产分账提供依据，不引入其他巡演强度到独奏。 |
