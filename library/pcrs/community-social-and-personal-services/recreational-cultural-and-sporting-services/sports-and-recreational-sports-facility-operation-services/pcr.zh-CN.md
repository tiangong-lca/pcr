---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.sports-and-recreational-sports-facility-operation-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 公共室内加热泳池开放泳道游泳服务

## 1. 范围与适用性

适用于泳池运营方以室内加热、循环处理的公共池体及指派泳道提供一次实际散客游泳。泳道须开放并处于声明的运行状态，参与者须在该次到访中实际入池使用泳道游泳。普通日票、通行证或预订使用，以及有记录的入馆分别是不同事件。合格游泳结束后，每名公众泳客计一件。同次到访再进入原或其他合格泳道不增加产出。

纳入可归属的池体运营、泳池大厅及更衣设施、运营方监督及清洁、补水、处理及加热和空气系统，以及公众开放时段之外的归属备勤。排除俱乐部专用时段、竞赛及训练、游泳课、漩涡池或戏水池等其他娱乐用途、作为产出的观众、健身和零售及单独物业访问。对服务于其他用途的实物用量单列，或将有据共用负荷在所有受益者间分配。所公布课表或购证不能作参访实测。 (unsd-pool-operation, portland-lap-schedule, portland-heated-config, sport-england-pool-services)

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.sports-and-recreational-sports-facility-operation-services |
| classification_refs | CPC 3.0 `96520` 体育与休闲体育设施运营服务（范围较窄）。 |
| covered_products | 运行的室内加热循环泳池中实际散客泳道游泳访问。 |
| excluded_products | 物业管理、体育赛事组织、俱乐部或队伍训练、教学、水上戏乐、水疗或没有实际散客泳道游泳的其他设施。 |
| representative_product | 在市营室内泳池水况经监测的指定泳道上进行的公众自主游泳。 |
| production_route | 维护整备池体及设施，划配开放泳道，接待并观测实际泳客，对账运行及收尾。 |
| market_state | 已实际完成的个人参访，含付费、免费及核实核销的合格多次通行证。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一人在一次完整到访中实际入池使用一处室内加热泳池的指定散客泳道游泳。 |
| How much | 一件已实际完成的合格游泳参访。游过趟数、泳道小时、到访小时及出票或扫码通行分别记录。 |
| How well | 实际泳道可用性、运营方开池及水温和水况类别等实测服务条件与声明的常规公众泳道游泳相符。记录场馆准则及偏差或关闭。本 PCR 不规定默认趟数、温度、时长或化学参数。 |
| How long or cycle | 自合格参与者获准进行声明的泳道参访起，至实际使用结束后闭合。纳入属于匹配服务期的开放前、换衣淋浴及收尾活动，实测待机及备勤衔接其支持的运营组。 |
| reference_flow_link | `completed_public_lap_visit` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的公共室内加热泳池散客泳道游泳参访 |
| 参考流属性 | 件数（01846770-4cfe-4a25-8ad9-919d8d378345） |
| 参考单位组 | 件数单位组（5beb6eed-33a9-47b8-9ede-1dfe8f679159） |
| 参考单位 | 件 |
| 必需限定信息 | 场馆与池体编号; 室内加热循环池体及实际水温与状态; 公共泳道布局及同期用途; 实际准入和下水使用及去重办法; 实际开放时段与游泳时长及关闭; 热源与机组、空气及公用设施边界; 期间及处理和分配覆盖。 |

按次记录或加权对账观察核实实际泳道使用，以证明合格游泳。爽约、未游泳的陪同或来访人员、尚未使用泳道即关闭，或仅参加课程、水疗、俱乐部或健身活动不计。实际在要求运行状态下使用声明的公共泳道时，提前结束仍合格。记录实际使用时长或区间作为限定。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_wet_visits | 合格公众泳客参访 | 件数 | 件 | 每次实际下水且完成的参访只计一次。预约场次、进馆、其他活动及实际泳客小时分开记录。 |
| m_heat | 供电、有效供热及燃料 | 能量 | 按载体分列 kWh 或 MJ | 分别记录购入电网电力、按核实热量口径计的燃料及外购热。实测受热支路的有效供热，并区分内部回收热。仅换算单位时采用 1 kWh = 3.6 MJ。 |
| m_water | 新鲜补水、循环水及排放 | 体积 | m³ | 计量采购水，以实物区分循环、反冲洗、回池溅水、泄漏、大气蒸发及回用。循环属内部活动，按能源与处理计实耗一次，不作为新鲜取水。 |
| m_mass_assets | 药剂、滤料、可复用资产及废物 | 按交换分列质量或件数 | kg 或归属件当量 | 核实购买的实际材料及适用浓度。关联清单要求净质量时称量排出物，安装资产整件数量按所有用户寿命份额计算。商品溶液质量与活性物质质量分别记录。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一处声明的室内加热泳池及其循环系统，有运营方控制水况、指派公共泳道、公开开放窗口及相应观测和实物供应覆盖。 |
| starting_condition_role | 合格付费或免费公众访问的池体、建筑与服务备勤前提。 |
| product_classification_scope | CPC 96520 下的实际散客泳道游泳设施运营及访问。 |
| recursive_input_rule | 按实际途径及受益份额连接外部能源、供水、处理产品、适用建筑与机组寿命负荷及下游处置，各计一次。 |
| upstream_dataset_requirement | 匹配实际公用事业载体、当地供应技术及时段、设备、实际水溶药剂规格及处理。衔接前确认电力、外购热及热回收覆盖。 |
| disclosure | 披露实际泳道用户、泳池状况和时段、池体及配套空间、服务及计量与热力拓扑、共用基荷及增量、遗漏和不确定性。 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| b_wet_plant | 池体运行及环境备勤 | 纳入归属的泵送与循环水处理、消毒剂、补水、供热以及维持合格池体的共用除湿或通风。在匹配组内，即使无人下水也纳入保温、常规待机、水质控制及收尾复位。记录真实启停及盖膜状态，并采用相容退役处理。 | sport-england-pool-services; doe-pool-efficiency; seattle-municipal-recovery |
| b_visit_support | 接待、监督与配套服务 | 纳入实际指定泳池接待及巡视、照明、归属更衣及淋浴或卫生使用、清洁及公共泳道游泳适用的机组或建筑寿命份额。共用建筑、公共大厅及公用设施只计有实物依据的部分，包括由其他设施运营方提供时。 | portland-lap-schedule; portland-heated-config; ec-pef-pool-allocation |
| b_other_uses | 同址其他池体及运营服务 | 分开水疗、戏水及教学池、室内体育场地、俱乐部和赛事与观众的实际机组和水路。它们是共用水路、建筑供暖或通风及更衣资产的独立受益者。排除到馆外部交通及个人游泳装备。任何现场处理、场外排水处理及回收均只计一次。 | sport-england-pool-services; portland-pool-refurbishment; ec-pef-pool-allocation |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| condition_public_pool | 调控及养护水体与泳池大厅 | required | 归属的池体、用水、热及通风备勤，含计时的待机及补水。 | foreground_production | 每件完成合格游泳的归属交换。 |
| deliver_public_lap_access | 接待实际泳客及运营支撑场所 | required | 识别公共指定泳道、直接归属监督及配套设施与实际到访。 | foreground_production | `completed_public_lap_visit` |

清单卡逐项列示实物不同的交换。其他实际能源载体、消毒化学品、滤料、环境设备及处理途径按各材料或服务据证分列。采购公用事业或维修清单含适用活动时，只补核实未覆盖成分，或完整互斥重建。回收热、循环水及现场收集冷凝水记内部平衡，确按真实身份穿越声明边界时才列边界交换。

### 过程：调控及养护水体与泳池大厅（`condition_public_pool`）

#### 输入

##### 产品流

###### 池体机组与池厅空气系统电网电力（`pool_plant_grid_electricity`）

采用归属水泵、过滤或加药、盖膜驱动、现场热泵及池厅空气处理除湿支路实测 kWh。先拆分共用成分并记录开放、盖膜覆盖及待机模式。池水热量或空气侧回收热不另作购入投入。

- 选定流：室内泳池机组采购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_pool_plant_grid_electricity`
- 来源：sport-england-pool-services; seattle-municipal-recovery; doe-pool-metering

###### 泳池系统燃烧的天然气（`pool_boiler_gas`）

现场锅炉以实测天然气燃烧提供加热泳池服务时适用。转至有据的低位热值基准，并按各受热支路所获热量分摊采购燃料，含房间或其他池体职责的有据份额。锅炉损耗及直接排放只计一次。

- 选定流：交付室内泳池锅炉的天然气
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_pool_boiler_gas`
- 来源：seattle-municipal-recovery; sport-england-pool-services; ec-pef-pool-allocation

###### 合格池体饮用级补水（`pool_makeup_water`）

记录合格池体实际新鲜初填及补水，并归入运行、库存及损耗项。自动循环及内部回用分开。实际使用其他水源时单列。

- 选定流：室内泳池池体采购的饮用级补水
- 流属性/单位：体积 / m³
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_pool_makeup_water`
- 来源：sport-england-pool-services; doe-pool-efficiency; doe-pool-metering

###### 采购次氯酸钠溶液（`sodium_hypochlorite_solution`）

仅运营方核实使用该商品时计量或按库存对账其实际净溶液用量。保留供方浓度及质量口径。以活性质量报告时明示换算并用兼容清单，不将溶液与活性部分均计为投入。盐氯发生系统采用其实测电量和实物投入身份。

- 选定流：泳池处理用次氯酸钠水溶液
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_sodium_hypochlorite_solution`
- 来源：sport-england-pool-services; ec-pef-pool-allocation

###### 安装的泳池砂滤设备资产（`pool_sand_filter`）

只在实际机组有此罐型时采用设备凭证。按核实全寿命服务分摊罐体及含有部件，按水路分摊共用工作。可更换滤料仅在关联全寿命清单不含时单列。历史更换通知不足以判定现有更换技术。

- 选定流：室内泳池可复用压力砂滤罐
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_pool_sand_filter`
- 来源：portland-pool-refurbishment; sport-england-pool-services; ec-pef-pool-allocation

#### 输出

##### 废物流

###### 排放的过滤器反冲洗水（`pool_backwash_effluent`）

采用适用系统净排放反冲洗实测量。记录服务间隔、实测质量或体积及实际处理方所需特性。内部复用和回流反冲洗水不作排放。其他池水排放或淋浴排水在有不同交换依据时分开计。

- 选定流：室内泳池水处理反冲洗废水
- 流属性/单位：体积 / m³
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_pool_backwash_effluent`
- 来源：sport-england-pool-services; ec-pef-pool-allocation

###### 废弃砂滤料（`spent_pool_filter_sand`）

仅记录经核实的失效砂更换及实际处理。采用接收清单的质量口径，适用时记录含水率。匹配过滤器生命周期或维护清单已含处理时不重复计。

- 选定流：废弃的泳池过滤砂
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_spent_pool_filter_sand`
- 来源：sport-england-pool-services; portland-pool-refurbishment; ec-pef-pool-allocation

##### 基本流

###### 现场泳池锅炉燃料产生的化石 CO₂（`pool_boiler_fossil_co2`）

仅纳入已核实的归属直接化石燃烧排放，以适用实测或推算燃料碳证据计算。采用与燃料相同的实证支撑分配。关联燃烧清单已含同一排放时只采用一次，本行保留观测而不再计交换。

- 选定流：二氧化碳，化石来源，排向空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_pool_boiler_fossil_co2`
- 来源：seattle-municipal-recovery; ec-pef-pool-allocation

###### 泳池水蒸气向空气的净排出（`evaporated_pool_vapor`）

将实测或验证的蒸发记入实物水平衡，区分实际净水蒸气排出与捕集冷凝水及液态排水。所用清单表示进入大气的水时，只计核实的边界外排一次。未检验漏水、工作人员用水及存量前，不可将不明补水差额全当蒸发。

- 选定流：加热泳池向周围空气释放的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_evaporated_pool_vapor`
- 来源：doe-pool-efficiency; seattle-municipal-recovery; sport-england-pool-services

### 过程：接待实际泳客及运营支撑场所（`deliver_public_lap_access`）

#### 输入

##### 产品流

###### 归属接待与配套空间电力（`lap_support_electricity`）

采用尚未由池体机组清单表示的接待照明、运营与更衣室支路归属负荷。观众或大厅设施共用负荷仅按有据份额纳入。实际使用区域供热或燃料时单列，按用热方计内部交付热。

- 选定流：室内泳池接待及更衣设施采购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_lap_support_electricity`
- 来源：sport-england-pool-services; portland-heated-config; doe-pool-metering

###### 公众游泳更衣设施饮用级用水（`changing_mains_water`）

实际计量并归属淋浴、洗手间与指派清洁供水一次。与池体补水互斥，共用洁具按实测职责或使用量分摊。相应热水由真实机组记录分给热负荷。

- 选定流：泳池更衣设施市政自来水
- 流属性/单位：体积 / m³
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_changing_mains_water`
- 来源：sport-england-pool-services; portland-heated-config; doe-pool-metering

#### 输出

##### 产品流

###### 已完成的实际公众泳道游泳（`completed_public_lap_visit`）

一次到访实际在开放指定泳道游泳者计一件。核实运营方准入、实际游泳及结束；重复扫码或更换泳道不增加产出。

- 选定流：已完成的公共室内加热泳池散客泳道游泳参访
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_completed_public_lap_visit`
- 来源：unsd-pool-operation; portland-lap-schedule; portland-heated-config

##### 废物流

###### 更衣区卫生污水（`changing_sanitary_effluent`）

采用实测排水或经平衡估计的合格更衣区污水体积，扣除蒸发、回用或溢流至其他途径。处理与反冲洗分开；合并到经核实的共同边界时仍保留组件平衡。

- 选定流：公众泳池更衣设施生活类污水
- 流属性/单位：体积 / m³
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_changing_sanitary_effluent`
- 来源：sport-england-pool-services; doe-pool-metering

## 7. 分配与共产品处理

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| a_tank_controls | 独立池体、水路与建筑回路 | 将实测饮用补水、过滤周期及处理直分实际池体或服务。独立管路的漩涡池、教学或戏水池、封闭竞赛或俱乐部及建筑其他用途不归公共泳道投入。机组共用时先分离互不重叠的支路负荷，再仅分摊有据受益者的对账余量。保留场馆及外包设备的一手覆盖，采用供应模型加已核实遗漏，或用互斥物理成分完整重建服务。 | portland-lap-schedule; portland-pool-refurbishment; sport-england-pool-services; ec-pef-pool-allocation |
| a_shared_baseline | 空载、同期使用及支撑负荷 | 采用池体特定供热及水流或风量观察分离待机及有人使用职责。共用池体同时服务多用途时，可按实际保留的水面时或可用泳道容量时分配备勤，但须有实物关系记录。不同温度池体或房间负荷共用系统时用实测交付热、通风流量与运行表现或经验证的匹配机组权重。淋浴水及泳客相关补水等使用增量，按实际观察及经验证的物理驱动量分摊，如各用户类别人数或泳客时。将关闭与机组启动区间保留在实测备勤运营组，逐项保留各服务及非泳道使用的有据份额。票数不适用于各项混合负荷的统一分摊。 | sport-england-pool-services; portland-lap-schedule; doe-pool-metering; ec-pef-pool-allocation |
| a_cohort | 报告窗口、短期关闭和失效入场 | 逐池体及模式记录实际整备和复位、关闭备勤、失败运行及修补。未用泳道参访或被阻断场次的合格游泳计零。相关例行作业纳入所服务的同一可比运营组。未完工作按任务仅结转一次到受服务组或资产寿命。无关异常恢复、未获服务活动或其他设施重新分配分别记。无完成合格参访时报告作业量和无法归一。不得以付费预约或错误季节作分母。 | portland-lap-schedule; seattle-municipal-recovery; ec-pef-pool-allocation |
| a_life | 建筑、池体及机组生命周期份额 | 逐件记录实物支撑的资产号、归属、用途、实际已用寿命及有据剩余寿命。按设备因果功能采用匹配有效服务量，如归属罐体容量或使用时长、表面或调控面积时、实际循环或空气处理能力。各期纳入全部受益者，维护或翻新与处理各分摊一次，并披露未来剩余份额及敏感性。确认退役时全部受益者及时期已分寿命份额总和为 1。更换项目或设施成本不作为运营因子。 | portland-pool-refurbishment; sport-england-pool-services; ec-pef-pool-allocation |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_pool_plant_grid_electricity | condition_public_pool | pool_plant_grid_electricity | 时段电表或匹配设备状态 | 主子表 kWh、实有池体及暖通服务范围、设备状态及功率与回收源、盖膜覆盖及运营区间 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_pool_boiler_gas | condition_public_pool | pool_boiler_gas | 可追溯订单或供应商记录 | 燃气表读数与能量基准、锅炉运行、受热支路、效率涵盖范围及其他受益者 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | MJ | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_pool_makeup_water | condition_public_pool | pool_makeup_water | 可追溯订单或供应商记录 | 初填及补水接口、期初期末水位、实际初填 m³ 及期间、已知漏水、重叠及回用 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | m³ | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_sodium_hypochlorite_solution | condition_public_pool | sodium_hypochlorite_solution | 可追溯订单或供应商记录 | 药剂用途或批次、供货浓度及所需密度、加料表计或期初期末及收货、归属池体 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_pool_sand_filter | condition_public_pool | pool_sand_filter | 可追溯订单或供应商记录 | 资产编号与设计、水路及服役期、实际材料与已含滤料、按受益者划分已用及剩余寿命 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_pool_backwash_effluent | condition_public_pool | pool_backwash_effluent | 可追溯订单或供应商记录 | 反冲洗工单及时点、实测体积及罐管、化学状态、去向、回收份额及处理覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | m³ | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_spent_pool_filter_sand | condition_public_pool | spent_pool_filter_sand | 可追溯订单或供应商记录 | 换砂工单、实有滤料及湿重或干重、收运与去向、关联处理覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_pool_boiler_fossil_co2 | condition_public_pool | pool_boiler_fossil_co2 | 可追溯订单或供应商记录 | 实际燃料报告及热分配、直接排放或燃料碳基准、关联清单已含排放确认 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_evaporated_pool_vapor | condition_public_pool | evaporated_pool_vapor | 可追溯订单或供应商记录 | 湿度风量或经验证池体质量平衡、盖膜状态及水位、冷凝回收或移除及漏水检测 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_lap_support_electricity | deliver_public_lap_access | lap_support_electricity | 时段电表或匹配设备状态 | 前后支路编号、电量时段及 kWh、配套及共用负荷范围与实物分摊、无重叠确认 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_changing_mains_water | deliver_public_lap_access | changing_mains_water | 可追溯订单或供应商记录 | 市政供水表、更衣洁具或支路实耗及边界、泳池淋浴共用支撑安排、实际运营组 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | m³ | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_completed_public_lap_visit | deliver_public_lap_access | completed_public_lap_visit | 可追溯订单或供应商记录 | 到访及泳道时段或编号、实际观测下水及结束、公共使用类别有别于俱乐部或课程、去重及关闭 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_changing_sanitary_effluent | deliver_public_lap_access | changing_sanitary_effluent | 可追溯订单或供应商记录 | 排水或实测供水平衡、卫生排水路径、服务期及实际下游处理 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | m³ | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_actual_visit | 公众泳道游泳实际计数 | N 为场馆或池体及运行场次互斥分层下已完成公众实际泳道参访的不同到访之和。采用保护隐私的逐场记录，或实际进馆与观测游泳的代表性联合样本，对账入场或核销、实际泳道使用及参访完成。重复扫码与更换泳道去重。抽样估计时，以已核实该场次实际候选进馆者及互斥观测权重确认实际游泳及完成者，包括免费泳客。不得将独立假定份额相乘，或由通行证数量推断下水率。N > 0 时各交换以同一服务组归属量除以 N。 | 有据资格及实物使用、匿名参访或通行凭证、体育课表或场地条件及报告期限 | 特定场址及期间合格公众实际泳道游泳件数，以及归一化基准 N | unsd-pool-operation; portland-lap-schedule; portland-heated-config |
| c_energy_split | 电力、燃料与支路供热 | 有分支交付供热实测时直接采用。经校准水侧热表可将流体质量流率 × 比热 × 进出口温差按各交付支路实际运行时长积分。采用适用流体性质及一致流向。各实际外部能源载体的实测输入与所服务受热支路分别对账。转换及输送损耗按各支路实测交付热或经校准实物模型只分配一次。各供热源及其辅机分别可追踪至各自受益者。内部回收热仅在毛热与净热对账中扣除，勿再从已实测电网电力、燃料或外购热中扣除。仅在未被计量覆盖时补计热泵、辅助暖通及盖膜驱动电力。加总场址互斥时段，分别列实际外部载体并用 N 归一。 | 表计、时间戳与支路覆盖、实测温度及液流、验证运行模式及蒸发或冷凝和回收热、独立计量载体供给 | 每合格参访分载体的外部 kWh 或 MJ，适用时分列直接排放 | sport-england-pool-services; doe-pool-metering; seattle-municipal-recovery; nist-pool-energy |
| c_water_balance | 池体及设施水平衡 | 逐池体用期初存水加表计流入，对账期末存水与互斥的液态排出、总蒸发及其他损失。反冲洗水或冷凝水确认跨池体核算边界返回时才记入流入。再以外部流入及净流出对账完整场馆。回池溅水及其他内部回用不作新增购入水。按排放和回收份额分别核算反冲洗。设施水平衡按离开边界的液态排放和蒸气净排放计，统一蒸发冷凝项。以时段湿度风量或校准水平衡及漏水、水位和维护记录验证损耗估计。分别归属实际淋浴、厕用及清洁用水。各独立流以 N 归一。 | 期初期末水位、补水与实际排放、反冲洗与复用回收、有据蒸发量、实际洁具使用及处理途径 | 每合格参访按独立供给、蒸发或排放给出 m³ 或实测换算质量 | sport-england-pool-services; doe-pool-efficiency; doe-pool-metering |
| c_media_life | 实际药剂、废滤料及资本覆盖 | 药剂期初库存与收货之和同经核实的投料、转移、期末库存及损失对账。实测体积用供方或实测密度换为商品质量。匹配活性成分口径时仅乘一次核实质量分数，并说明关联溶液清单覆盖。实测废滤料及处理匹配实际途径。资产以有据全用户寿命份额乘以核实的实物清单，采用真实配置，再按独立交换加总并除以 N。排除另行衔接的供应商服务、改造、维修及废物清单重叠。 | 药剂存量及浓度和实有密度、实测加料、适用处置及服务凭证、实有资产类型与寿命投入 | 每件参访按实际质量交换的 kg，或件当量 | sport-england-pool-services; portland-pool-refurbishment; ec-pef-pool-allocation |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_wet_event | 使用、场馆与泳客证据 | 采用已核实场次和参访记录或经验证的联合样本，确认使用公众泳道服务者。仅进馆、观众、课程、俱乐部及温水水疗类别排除出 N。记录混合使用重叠、实际开放与水况、零产出期间、计量或抽样覆盖及不确定性。 | 运营方课表与实录、接待及泳道使用观测、水况及合格与其他类别人数 |
| dq_plant | 热力与用水覆盖 | 记录实际温度、循环模式及机组运行时间、水况、实际供热及回收途径和可核实的能源计量边界。跨重叠活动保留水及有效供热平衡。设计设置、百分比或他场址改造节能不能替代实测值。 | 水路与表计图、热力及通风日志、池体状况、外部供应和重叠审查 |
| dq_stock | 机组寿命、存量及处理 | 采用覆盖有代表性的实际场址运行与闭馆职责的期间。实际药剂或溶液替代与数量分开，核实去除介质及处理去向和资产有据寿命。回收、资产或共用资源依赖估算时报告敏感性。 | 供应台账与浓度、运营工单及处理记录、机组及建筑使用台账、基准报告和不确定性标记 |

## 9. 校验规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| v_lap_visit | 声明单位中 N 的使用 | 核查合格场次、实际使用公众泳道游泳并完成，不计爽约、未下水进馆者或单独服务活动。跨泳道或关口不重复计人。实际分到的失败或空场例行支撑归匹配组，保留 N = 0 时段。 | portland-lap-schedule; unsd-pool-operation |
| v_heat_water | 载体、热与水平衡报告 | 按实际池体与时段核对互斥计量及供方边界、载体、交付及内部回收热，反冲洗、排水和补水分开。解释不明的负余量、回收抵扣重复及将平衡缺口未经核实归为蒸发均不符合。 | doe-pool-metering; sport-england-pool-services; doe-pool-efficiency |
| v_comparability | 清单及适用比较 | 查验合格服务期间及分母一致、加热池体配置及用途、水机组或空气曲线、资产全寿命及已知共用受益者。重要实测边界或兼容流与覆盖未解决时不提出可比结论。 | ec-pef-pool-allocation; portland-heated-config; portland-pool-refurbishment |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 覆盖实际公共室内泳道游泳的候选单元过程。 |
| downstream_use | 用于实际室内加热池体与泳道使用参考匹配的水上设施研究。 |
| required_metadata | 场址及运营方、实际池体与下水参访限定、处理及供热支路、开放时段及关闭、实测覆盖及份额、资产基准。 |
| required_quality_disclosure | 披露场址实测值与建模分摊、水热覆盖、准入与实际下水匹配、处理限制及不确定性与身份缺口。 |
| allowed_use | 可比加热泳池泳道的散客使用，并含相应基荷及访客支撑边界。 |
| excluded_use | 仅观众服务、俱乐部训练、仅进馆、公共浴池或水疗及赛事运营清单。 |
| update_trigger | 实际游泳访问、池体热或水路、回收热、其他池体用途、设施共享或重大改造变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-pool-operation | official_guidance | [联合国统计司 CPC 3.0 说明，PDF 第 528 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 96520 含泳池等室内体育设施运营和访问。 |
| portland-lap-schedule | official_guidance | [波特兰市公园与娱乐局 Matt Dishman 室内泳池，时段及运营说明](https://www.portland.gov/parks/matt-dishman-indoor-pool) | 运营方提供散客泳道游泳及其他独立活动、共享或限量泳道和通行资格。未公布逐场及逐次真实参与者。 |
| portland-heated-config | official_guidance | [波特兰市公园与娱乐局 2025 夏季活动指南，PDF 第 122 页，Matt Dishman 设施](https://www.portland.gov/parks/documents/ppr-summer-2025-activities-guide/download) | 已识别室内加热泳道池，以及单独列明漩涡池及更衣支撑。不将数值配置用作默认。 |
| portland-pool-refurbishment | literature | [波特兰市公园与娱乐局，Matt Dishman 泳池整修完成与重新开放，2016 年 10 月](https://www.portland.gov/parks/news/2016/10/19/renovations-complete-second-parks-replacement-bond-project-matt-dishman-pool) | 区分游泳池与水疗池的已实做过滤器及壳体工作。不推断新滤料、不采用期间分摊或转用运行估计。 |
| sport-england-pool-services | extension_guidance | [Sport England《游泳池设计指导说明》，2011 修订 003，第 5 章，PDF 第 58–64 页](https://sportengland-production-files.s3.eu-west-2.amazonaws.com/s3fs-public/swimming-pools-design-2011-rev3.pdf) | 为实际存在的水加热、泵、过滤、反冲洗、加药及通风提供建模系统范围。不采用性能、公用量及设定值设计系数。 |
| seattle-municipal-recovery | literature | [西雅图市《室内外公共泳池节能升级》，2025 年 9 月，盖膜及通风系统](https://parkways.seattle.gov/2025/09/18/city-of-seattle-makes-a-splash-with-energy-saving-upgrades-to-indoor-and-outdoor-public-pools/) | 盖膜与通风实际运行模式，热回收按设计与投运阶段有别。结果不套至此建模池体。 |
| doe-pool-efficiency | official_guidance | [美国能源部 Better Buildings《泳池效率》，PDF 第 1 页，技术措施](https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/Pool%20efficiency__0.pdf) | 直接关联蒸发到室内泳池池水供热与空气除湿负荷。不采用节省数值或温度范围。 |
| ec-pef-pool-allocation | official_guidance | [欧盟委员会建议 (EU) 2021/2279，更正版附件 I §§3.2.1、4.4.4 及 4.5，PDF 第 32、59 及 87 页](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | 适配功能基准、重要设备与共同负荷物理分配层级。 |
| doe-pool-metering | official_guidance | [美国能源部 FEMP 运维最佳实践指南，第 8 章 §§8.3–8.4 及 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | 场址主分表层级，保持已分配供给及重叠可追溯。 |
| nist-pool-energy | official_guidance | [NIST SP 811，附录 B.9，能量](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | kWh 与 MJ 换算。 |
