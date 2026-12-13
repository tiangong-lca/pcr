---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.performing-arts-facility-operation-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 预约现场音乐会的室内音乐厅运营

## 1. 范围与适用性

既有固定室内音乐厅的经营方为一场有就座观众的已预约现场音乐会，运营一间指定主厅及约定的支持空间。经营方负责开厅准备和通行、基本大厅及通道照明、实际冷暖调节和通风、场地清洁、复位和事件处理。纳入运营服务的固定厅内器材计入其归属工况。区分场馆运营与主办方活动组织、艺术表演，以及由客户或承包商独立负责的技术制作。即使同一组织兼任多角色，也据合同、工况台账和表计图分界。

联合国明确将音乐厅运营纳入 96230，并与表演推广组织、活动制作呈现及另供灯光音响辅助区分。Glasgow Life 公布了实际可定时预约的音乐厅场所、座席、布置和时段，另供厅内器材，客户自带器材需核准，餐饮单独运营。其年报记载场所实际运营及厅内照明和固定音响投入。公开建筑控制采购文件确认有空气处理设备。Hamburg Kampnagel 研究独立记述以分时电表、供热账单匹配既有演出设施的活动及分区。这些资料说明服务与计量做法，案例座位、利用率、机组规格和能源用量均不作建模默认值。[unsd-cpc-concert-facility, glasgow-hire, glasgow-venue-operation, glasgow-bms, kampnagel-metering]

排除音乐会推广、艺人采购及表演、另供的创意舞台和灯光音响或录音服务、仅彩排、录音棚、影院放映、室外舞台、多用途场馆及体育场馆、住宿、独立餐饮或酒吧、观众出行、员工通勤及作为产出的建筑施工。所用建筑、固定系统及场所资产遵循下文的声明和寿命分配。同一主体另制作或推广音乐会时分开额外活动。入场人数、人工小时和售票不等于厅运营小时。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.performing-arts-facility-operation-services |
| classification_refs | CPC 3.0 96230 表演艺术设施运营服务，较窄候选范围 |
| covered_products | 为入场现场音乐观众运营一间既有固定室内就座音乐厅，含可追溯的开放、占用保障及复位 |
| excluded_products | 推广、活动制作、艺术表演、单独舞台技术、仅彩排、体育或多用途场馆、放映、餐饮及无运营的物业出租 |
| representative_product | 已预约现场音乐会的已验收占用厅运营 |
| production_route | 接收预约并划责任、准备调节、入场及占用运营、清场复位、归属残余处理 |
| market_state | 达到约定占用服务和结案要求的可用场馆已交付 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为一场预约现场音乐会的实际入场就座观众运营约定大厅及由提供方控制的建筑系统 |
| How much | 一小时已验收的占用音乐厅运营 |
| How well | 以记录证明音乐厅在约定观众和运营条件下可用，实际可通行、厅内系统可用、环境或技术检查有记录，并由经营方核准就绪与结案。记录中断及合同下是否继续提供占用服务。 |
| How long or cycle | 从首位观众实际进入大厅至末位离场计已验收的实际占用时长。音乐会中场如大厅继续运营且观众仍在场则计。纯空档、无观众彩排、开放前和末场复位从分母排除，其归属负荷仍计。 |
| reference_flow_link | accepted_occupied_hall_operation |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的室内音乐厅占用运营服务 |
| 参考流属性 | 持续时间 `c0447923-0e60-4b3c-97c2-a86dddd9eea5` |
| 参考单位组 | 时间单位 `af638906-3ec7-4314-8de7-f76039f2dd01` |
| 参考单位 | h |
| 必需限定信息 | 场所和大厅标识, 合同音乐会及供方角色, 占用起止和纯空档, 实到和可用座位, 设备及厅就绪与结案, 准备待机及复位时段, 分区计量边界, 空调与公用载体, 共用和客户负荷, 资产及残余范围 |

对研究的单厅，以十进制小时加总经核不重叠的适用占用窗。例如，先汇总实测分钟，再按 60 分钟每小时换算一次。使用实际经过时长，不用人数、供售座位或人工量。最后不足一小时按实折算，厅已清空后的延迟不计占用。同厅同一支持时间的并行或附带活动不可各计一次。保留实到水平、天气、分区及捆绑项目等可比限定。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| occupied_service_duration | accepted_occupied_hall_operation | 持续时间 | h | 采集带时间的实际入厅、空厅区间、末位出厅及履约状态。汇总唯一适用区间的经过小时。占用时长与照明或空调通电时段是两个不同物理量。 |
| energy_metering | setup_grid, house_lighting_grid, hvac_grid, fixed_audio_grid, common_grid, cleanup_grid, venue_outlet_grid, onsite_pv | 能量 | kWh | 使用交流实测电量，记录未匹配待机及预启动。保留原始 kWh、时间窗、回路和实际供电地。分别记录自发电、外购热、燃气及估计有用热。 |
| cleaning_quantity_basis | wash_water, sanitary_water, sewer_wastewater, discarded_audience_residuals, floor_cleaner | 按行所列质量或体积 | 按行所列 kg 或 m3 | 用实际物态及接收去向记净实物投入产出。库存变化、蒸发、分流排放及观众或餐饮供料不能强行纳入采购清洁剂平衡。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 既有受管理场馆有经核预约、提供方及客户职责、指定空间、预计公众时段及室内条件；前景自归属开厅、布置和预调节开始。 |
| starting_condition_role | 音乐会是场馆第三方预约活动。背景节目创作、推广和表演为厅运营外部的其他功能。 |
| product_classification_scope | 为现场音乐活动运营室内就座音乐厅，包括提供方控制的建筑及作业支持 |
| recursive_input_rule | 将实供公用工程、固定资产、例行物资、清洁及处置连接相应供方和处理。外协场馆服务须经核范围才连接，同一实作不与直接模型重复。 |
| upstream_dataset_requirement | 匹配地方电热及供水、设备及寿命、承包责任及实际废物处理，记录年份和不确定度。 |
| disclosure | 声明占用窗、预约责任、空间季节、保障区、厅方和客户负荷、实测载体、资产运输处理范围、截断及未解覆盖。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_start | prepare_hall | 计入归属委托的开厅、楼控、检查、布置及预调，即使入场前发生。也服务邻厅或其他活动的开厅和例行作业按适配实测关系分配。 | glasgow-hire, glasgow-bms, kampnagel-metering |
| boundary_role | deliver_hall, shared_assets | 按预约确定哪项厅内机具属常规运营，区分独立舞台、音响师工作、餐饮及主办或客户设备。划出排除负荷前，对客户回路在同一实物期间分表或估计并核总表。若电力由经营方作为入界服务真实交付并收费，只计一次，并披露客户侧配对供应边界。 | unsd-cpc-concert-facility, glasgow-hire, glasgow-venue-operation |
| boundary_time | deliver_hall, clean_reset | 实际入场观众在厅至末位离场用于产出计量，已核空厅或不可服务期间单独分出。离场后仍归集清场、清洁、安全停机及复位至经营方记录结案。共用清洁及废物收运可在较晚发生，并仍关联所服务场组。 | glasgow-hire, kampnagel-metering, pef-physical-allocation |
| boundary_capital | shared_assets | 计运营相关实装通风、照明和固定设施的使用份额，以及归属维护和退役。用供应边界防内置件或处置重复。若排除基本建筑结构，公开口径并说明重要性依据，否则记缺项。 | glasgow-bms, glasgow-venue-operation, pef-physical-allocation |
| boundary_exclusions | 研究范围 | 分开仅彩排、活动制作推广、公共吧台及独立零售。厅方管理、且合同或指定厅需要的大厅、相应门厅通道、无障碍设施及后场保障入界。观众与通勤运输不归提供方边界。 | unsd-cpc-concert-facility, glasgow-hire |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `prepare_hall` | 预约交底、开厅及准备 | required | 核可用空间、经营方客户分界、安全就绪和实际预调与召集流程。 | 服务准备 | 每参考流 |
| `deliver_hall` | 占用大厅与观众支持 | required | 运行提供方室内系统，追踪实际观众占用并记交付与最终结案。 | 参考服务产出 | 每参考流 |
| `clean_reset` | 离场、清洁及复位 | required | 计相关清场、关停及清洁，追踪实际材料及残余去向。 | 周转及残余 | 每参考流 |
| `shared_assets` | 共用设施运行和资产寿命 | required | 细分实测场址负荷，分客户及卖品用途，分摊机具、更替及相应处理。 | 共用服务及固定资本 | 每参考流 |

下列卡片列出代表交换。仅按实际发生的条件采用各行，并按来源和流向确认实际单一交换。

### 过程：预约交底、开厅及准备（`prepare_hall`）

#### 输入

##### 产品流

###### 音乐厅布置用到场电网电力（`setup_grid`）

计未含于照明、空调或公共机组台账的实际专用布置设备和开放前用电。发生消耗时含开厅检查并核场次台账。

- 选定流：音乐厅布置用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_setup 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_setup`
- 来源：`glasgow-hire`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：占用大厅与观众支持（`deliver_hall`）

#### 输入

##### 产品流

###### 音乐厅厅灯用到场电网电力（`house_lighting_grid`）

按真实工况计自有厅灯、通道及离场照明。可用但断电的回路经查无消耗。物理分出独立舞台制作灯光和共表零售。

- 选定流：音乐厅厅灯用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_lights 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_lights`
- 来源：`glasgow-venue-operation`

###### 音乐厅暖通空调用到场电网电力（`hvac_grid`）

计所供区域实用送排风机、泵及电冷暖机组，含归属的预调和回退运行。用分表或按有物理依据的分区需求分总机组量。非电燃料及外购热独列。

- 选定流：音乐厅暖通空调用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_hvac 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_hvac`
- 来源：`glasgow-bms`; `kampnagel-metering`

###### 送达音乐厅的外购区域供热（`district_heat`）

实际供应且在供热接口计量时采用。记公用服务区域、供区和口径。同一到场热不再计场内燃料或有用热投入。

- 选定流：送达音乐厅的外购区域供热
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_district 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_district`
- 来源：`kampnagel-metering`

###### 音乐厅场内锅炉用供应天然气（`boiler_gas`）

仅此场馆实际燃烧时计。记表量、所声明热值口径及供区。锅炉实排除同边界已含外另列。转换有用热不再作外购流。

- 选定流：音乐厅场内锅炉用供应天然气
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_gas 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_gas`

###### 入界固定厅内音响用到场电网电力（`fixed_audio_grid`）

仅归于场地运营的有据常规厅内音响。记预启动、待机、广播或约定运行与范围。艺术家制作设备及独立计价技术制作回路分出。

- 选定流：入界固定厅内音响用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_audio 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_audio`
- 来源：`glasgow-hire`; `glasgow-venue-operation`

###### 入界音乐厅卫生设施用自来水（`sanitary_water`）

按已覆盖区实际使用归属合格观众及工作人员的厅方洗手间用水。分开餐饮、吧台和预约范围外工作人员用途。

- 选定流：入界音乐厅卫生设施用自来水
- 流属性/单位：体积 / m3
- 数量规则：依据 cp_sanitary 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_sanitary`
- 来源：`glasgow-hire`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

###### 已验收的室内音乐厅占用运营服务（`accepted_occupied_hall_operation`）

履约适用大厅预约按实际观众在场经过时长汇总，每参考流一小时。关联实际首末位、空厅或不可用窗及经核结案。音乐表演、售票及人时不作该量。

- 选定流：已验收的室内音乐厅占用运营服务
- 流属性/单位：持续时间 / h
- 数量规则：1 h
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_occupied`
- 来源：`unsd-cpc-concert-facility`; `glasgow-hire`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

###### 入界锅炉向空气排放的化石二氧化碳（`boiler_fossil_co2`）

用于入界锅炉实际直接化石二氧化碳排放。采用实测排放，或用同批计量气的有据实用燃料碳及氧化率计量。供应过程已含燃烧时不重复；其余实测排放独立列项。

- 选定流：入界锅炉向空气排放的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_flue_co2 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_flue_co2`

### 过程：离场、清洁及复位（`clean_reset`）

#### 输入

##### 产品流

###### 音乐厅清洁及复位用到场电网电力（`cleanup_grid`）

计未含于既计回路的实用动力清洁及专用复位设备。外购清洁已含相同设备和能耗时先核边界再加组件估计。

- 选定流：音乐厅清洁及复位用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_cleanup 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_cleanup`

###### 音乐厅表面清洁用自来水（`wash_water`）

记适用地面和座席维护实际取水，与卫生间和排除设施物理划分。

- 选定流：音乐厅表面清洁用自来水
- 流属性/单位：体积 / m3
- 数量规则：依据 cp_wash 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_wash`

###### 供音乐厅地面的配方液体洗涤剂（`floor_cleaner`）

实际选择该形态时按使用配方净量计，扣包装。记库存和未用退回。显著时按不同配方及用后包装另立行。

- 选定流：供音乐厅地面的配方液体洗涤剂
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_cleaner 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_cleaner`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

###### 排入管网的音乐厅运行废水（`sewer_wastewater`）

记入界洗手间和清洁实际进管网废水。具据声明分排口及实际蒸发、留存或委外处理。不假定所有供水或化学质量入管网。

- 选定流：排入管网的音乐厅运行废水
- 流属性/单位：体积 / m3
- 数量规则：依据 cp_sewer 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_sewer`

###### 交处理的观众区混合废物（`discarded_audience_residuals`）

相关混合收集只称一遍，并核实际接收方。按产生区归属，包含观众带入物而分出独立酒吧或供商废物。另收组份只有独立交接才另记出口。

- 选定流：交处理的观众区混合废物
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_litter 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_litter`

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：共用设施运行和资产寿命（`shared_assets`）

#### 输入

##### 产品流

###### 音乐厅场所共享运行用到场电网电力（`common_grid`）

建筑总表与直归、租户客户及其他受用负荷核对。可归前场通道、控制和待机按已核物理联系分配，无解释余额保留而不置零。

- 选定流：音乐厅场所共享运行用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_common 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_common`
- 来源：`kampnagel-metering`; `pef-physical-allocation`

###### 音乐厅自用的场内光伏电力（`onsite_pv`）

场所实装光伏并向大厅供电时，将同期自用发电与上网、储能交互及外购分开。关联归属设备负担，不将上网或无关发电视为大厅取电。

- 选定流：音乐厅自用的场内光伏电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_pv 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_pv`
- 来源：`glasgow-venue-operation`

###### 经入界场馆活动插座交付的电网电力（`venue_outlet_grid`）

当客户设备实用计量电力属于馆方服务实际交付部分时采用。记交界和消费记录，并使上游负担仅挂一方清单。合同分给独立客户模型时从厅方分表剔除，而仍纳总表对账。

- 选定流：经入界场馆活动插座交付的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_outlet 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_outlet`
- 来源：`glasgow-hire`

###### 向音乐厅送排风的实装空气处理机组（`air_handler_asset`）

按实用工况和可比寿命分实装空气机组制造维护份额。内置驱动及更换滤材或维修按采购边界区分，避免重复计已含更换。

- 选定流：向音乐厅送排风的实装空气处理机组
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_ahu_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_ahu_life`
- 来源：`glasgow-bms`; `pef-physical-allocation`

###### 厅内照明用实装 LED 灯具（`house_led_asset`）

实际安装并归属时用，按可比亮灯时间分实装设备寿命。排除的演出制作或零售灯具另列。

- 选定流：厅内照明用实装 LED 灯具
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_led_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_led_life`
- 来源：`glasgow-venue-operation`; `pef-physical-allocation`

###### 大厅固定观众座椅（`audience_seat_asset`）

取固定座椅清单按可比寿命的场地使用比例分配，披露座位配置及翻修更换。座椅寿命驱动不改变参考分母仍为验收占用厅小时。

- 选定流：大厅固定观众座椅
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_seat_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_seat_life`
- 来源：`glasgow-hire`; `pef-physical-allocation`

###### 入界厅内音响的固定扬声器（`fixed_pa_asset`）

仅实装固定扬声器按入界场馆运营寿命份额计。独立承约制作套餐、另购处理器或功放不并入此单一物料，除非实际机具配置已包含。

- 选定流：入界厅内音响的固定扬声器
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_pa_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_pa_life`
- 来源：`glasgow-venue-operation`; `pef-physical-allocation`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

###### 送设备废物处理的退役厅内 LED 灯具（`retired_house_led`）

仅经营方记录独立设备退役及明确接收方且上游资产未含处理时用。按设备寿命用量归实际质量及合规去向。

- 选定流：送设备废物处理的退役厅内 LED 灯具
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_led_out 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_led_out`
- 来源：`glasgow-venue-operation`

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

## 7. 分配与联产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_operation | 音乐厅场次、未结及失败 | 实际完场用厅及可实测的归属器具、准备和复位优先直归。终止取消或不可服务时段无占用小时。适用的准备、空闲及重排实耗归该厅方相容的已结音乐会场组。重约或补救时段连先前场单，验收小时不重复。未完工作跨截点连续关联。 | glasgow-hire, pef-physical-allocation |
| allocate_facility | 场所专用和共有负荷 | 依实测终端分回路及分区。可共享但无分表的热负荷按有依据的受服务区域及需求时间份额，优先实测热或经核模型；已表征公用照明或通道用实供面积和通电时间，具物理关联时采用实测流动。分母含同负荷服务的全部受用方，含其他房间、客户及卖品。基础负荷按实测或验证的能力及控制驱动归属，披露空闲、超出或未分余额。 | glasgow-bms, kampnagel-metering, pef-physical-allocation |
| allocate_client_scope | 合同交界 | 对运营方、场馆承包、制作客户及卖品方的供应、采购和安装边界。客户分表资产或实际转供公用工程应只在付款或使用口径划定的一方归属。账单占比或票房不能代替物理份额。 | glasgow-hire, pef-physical-allocation |
| allocate_venue_assets | 固定建筑系统及座位 | 以适用音乐厅可比实用工况除完整或配对有据寿命工况，逐件记翻修和实际权属。风机运行小时、分区服务时间、可用座椅份额等驱动仅用于其能解释寿命消耗的子系统。制造、维护和终末在受用方间各计一次；纳入时专用与共用建筑构件另行划定。 | glasgow-bms, glasgow-venue-operation, pef-physical-allocation |
| allocate_reset | 清洁、供水及处置 | 按实服务面积、耗用实物或有受用关联的废物实重归清洁及处置。可按外购清洁实测服务边界或直接组件记录；场馆与餐饮分别归属。观测实际混合或独立处理路径。 | glasgow-hire, pef-physical-allocation |

## 8. 前景数据采集、计算与质量规则

用预约和场址唯一标识关联厅、合同、时间、回路、控制、作业及处理。声明时期时长、当地时间或 UTC 换算和表计粒度。除以验收占用时长前核分子守恒。实际场馆小时与合同可用、彩排、满座或售票分开。记录可比性及排除分区如何验证。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_setup` | `prepare_hall` | 音乐厅布置用到场电网电力 | 预约检查及设备表 | 预约、布置职责、表及时窗、设备、共表 | 把实际测耗与布置和就绪对应，核其他器材回路及供应活动。 | kWh | 逐音乐会准备 | 实际布置及归属开放前期间 | 指定大厅及约定区 | 每参考流 | 布置确认、计量范围和设备图 |
| `cp_lights` | `deliver_hall` | 音乐厅厅灯用到场电网电力 | 厅灯计量及控制台账 | 回路灯具、工况及时段、通电区、实测交流电及客户回路 | 各实际开启、演出、离场及复位段计灯回路，含变工况并物理分开舞台灯。 | kWh | 逐活动或表计时段 | 代表性实际照明工况 | 厅方所供照明回路 | 每参考流 | 投运设备图及表覆盖、实况控制台账 |
| `cp_hvac` | `deliver_hall` | 音乐厅暖通空调用到场电网电力 | 分区机组电表及楼控 | 机组、分区、回路、工作窗、天气、占用、暖通设定及输送量 | 先采楼控或电表和专用负荷。共用机组按可比输送、占用与天气下有据分区需求核对。 | kWh | 可行时按分时及各活动窗 | 准备、占用、停机及背景时段 | 机组及预约厅场组所供区 | 每参考流 | 账单、楼控趋势、回路图和配对物理分配 |
| `cp_district` | `deliver_hall` | 送达音乐厅的外购区域供热 | 区域热接口及账单 | 交付量及接口、表期、供热需求、气候及非大厅区 | 在交易供热接口读取并按匹配时空核实需求，场内燃料与损失除已核在含外不入外购交付账。 | kWh | 逐账期及计量窗 | 匹配季节及供热待机窗 | 实际区域热及买方边界 | 每参考流 | 公用账单、校准仪表和供应范围 |
| `cp_gas` | `deliver_hall` | 音乐厅场内锅炉用供应天然气 | 燃料表、组成和锅炉台账 | 气源及实物量、热值口径、期间和锅炉工况 | 计对应设备用气，能量换算一次，并平衡实际供区，否则披露未结。 | kWh | 逐公用工程周期和校验工况窗 | 匹配设备运行期，不重复外购热 | 可归属的场内锅炉 | 每参考流 | 表计、账单、实测组成或来源记录及分区归属 |
| `cp_audio` | `deliver_hall` | 入界固定厅内音响用到场电网电力 | 厅内器材使用与电表 | 资产号、所有方、回路、实用待机、套餐已含及供方边界 | 对入界固定音响分表，按责任和回路同期读数分开主办及技术承包。 | kWh | 逐活动及待机实测 | 已入场活动及归属准备使用 | 场馆运行所含，与创意舞台分开 | 每参考流 | 范围矩阵及设备读数 |
| `cp_sanitary` | `deliver_hall` | 入界音乐厅卫生设施用自来水 | 水流及使用时间台账 | 表或实测取水、实供厅与人、时点及留存或另出 | 计所供卫生设施实际占用用水，无法专计时按实用观测及可比器具分配实际总量。 | m3 | 逐活动或表期 | 代表性服务及同一离场证据 | 所供前场、无障碍及支持设施 | 每参考流 | 经核场方责任及废水边界 |
| `cp_occupied` | `deliver_hall` | 已验收的室内音乐厅占用运营服务 | 合同及带时的实际入厅记录 | 活动大厅号、观众首末在场、清空区间、入场结束、履约可用、复位与重试链接 | 关联实际场所门禁、观测厅使用及验收。唯一适用且可用的公众占用窗只计一次，实测分钟换 h。登记时区与经过时长基准。 | h | 逐门禁及活动结案 | 完整公众段、中断及清场 | 指定大厅，不含门厅及其他并行大厅 | 每参考流 | 责任时程、时间台账与活动后确认 |
| `cp_flue_co2` | `deliver_hall` | 入界锅炉向空气排放的化石二氧化碳 | 实排监测或燃料碳核算 | 供方或场所锅炉、排放样本、燃料及碳、实际周期和供方覆盖 | 采用实测或经核燃料专用燃烧碳排放，与锅炉相同边界及生命周期排除条件物理分配。 | kg | 逐供热窗或匹配燃烧观测 | 场内锅炉服务及燃料真实覆盖 | 同一归属适用分区的燃料流 | 每参考流 | 排放或核算凭单及去重核查 |
| `cp_cleanup` | `clean_reset` | 音乐厅清洁及复位用到场电网电力 | 清洁机具表及复位台账 | 机具工况、时段、复位范围、外协及共表 | 分表计实机活动空档，或在供应边界明确时归供应量。 | kWh | 逐复位和匹配批 | 较晚结案或所关联清洁批 | 指定大厅及物理归属共享区 | 每参考流 | 活动、账单和计量互核 |
| `cp_wash` | `clean_reset` | 音乐厅表面清洁用自来水 | 清洁作业及取水记录 | 水源、实测取水、表面及使用、期间和留存 | 用称重箱量或水表及实际工况，以实测作业分共享批。 | m3 | 逐次清洁复位批 | 活动后及实际参考场组用时 | 使用公用供水的大厅清洁点 | 每参考流 | 取水测试及实清区域 |
| `cp_cleaner` | `clean_reset` | 供音乐厅地面的配方液体洗涤剂 | 配方产品库存及投料 | 配方及浓度、领用和未用量、交付合计及包装 | 计包装外实用产品质量，或有记录密度换算后归清洁批。 | kg | 逐投料或供货批 | 实清及未耗退回 | 适用场馆或复位供商 | 每参考流 | 标签、计量及领退台账 |
| `cp_sewer` | `clean_reset` | 排入管网的音乐厅运行废水 | 废水去向、表计及核对 | 适用排口、实测估计、留存蒸发及处理 | 实测或按观测进水与显著实留存及另排量平衡，核真实管网排口。 | m3 | 逐水期及结案台账 | 与受用时间窗及实际处理配对 | 仅可归属实际管网路线 | 每参考流 | 管网证明与体积平衡 |
| `cp_litter` | `clean_reset` | 交处理的观众区混合废物 | 分收集区净废物及凭证 | 容器和区、皮重、实称、混合分拣、处置及外来量 | 称实际独收或混合批并关联接收方。废物来源区与受服务用途核查，不重复单独实测组分。 | kg | 逐清运及交接 | 排期及实际复位覆盖、弃置回收单周期 | 入界大厅和厅方控制前场 | 每参考流 | 去皮校准、构成及实际接收 |
| `cp_common` | `shared_assets` | 音乐厅场所共享运行用到场电网电力 | 建筑负荷与共用方台账 | 总表、直接扣除、客户及其他占用者、天气和物理驱动 | 对账总分表及边界时窗，随后对共享设备和空闲用经核可比驱动量。 | kWh | 逐公用计量区间及核算子期 | 运行待机及相关空场 | 所选总表及余额所辖全部用方 | 每参考流 | 表级、计量期、实核及余额证明 |
| `cp_pv` | `shared_assets` | 音乐厅自用的场内光伏电力 | 发电端及供电边界表 | 组件逆变器、发电、储能充放、上网外购、同期场所取用归属 | 同期核发电、进出网与消费。该行只计实供本地电份额，并核独立资产边界。 | kWh | 按同一公用工程周期各间隔 | 含现场运行及同期发电 | 实装发电及所辖计量边界 | 每参考流 | 逆变器表及全场进出网核对 |
| `cp_outlet` | `shared_assets` | 经入界场馆活动插座交付的电网电力 | 电力交付点及双方防重核对 | 合同、客户回路号、表计及供方、交付、转供他方模型及总范围 | 计实际经入界插座交付的电量，确认归属后入账。若客户已计则披露对应关系并去重。 | kWh | 逐适用预约活动及账单 | 时间重合的实际事件与计量边界 | 约定场馆客户交界 | 每参考流 | 回路图、合同及电量记录 |
| `cp_ahu_life` | `shared_assets` | 向音乐厅送排风的实装空气处理机组 | 资产寿命和维护台账 | 设备及实装清单、供区及实用工况、寿命、更替和退役 | 核实际供区及代表寿命工况，通风小时或供气工况与寿命分母和其他用户完全匹配。 | item | 逐观测、维修及换新 | 实际区间和完整可用寿命证据 | 实际厅方控制的空气处理机组 | 每参考流 | 采购、系统图与更换历史 |
| `cp_led_life` | `shared_assets` | 厅内照明用实装 LED 灯具 | 厅灯器材与使用历史 | 资产型号、实装能力、用途、运行时长、维修及寿命 | 采维护灯具记录，用同口径寿命并查换新维护重合。 | item | 逐换新及工况观测 | 实装厅灯及寿命 | 仅实装厅灯 | 每参考流 | 资产图及同口径寿命证据 |
| `cp_seat_life` | `shared_assets` | 大厅固定观众座椅 | 固定座椅清单及预约工况 | 座位数量型号、结构、翻修、可用时间及实际活动使用 | 跟踪各活动同一实装座椅，并按证据寿命核可比年化或观测工况。 | item | 逐预约及资产变化 | 同厅寿命内所供各路线 | 仅实际大厅与实装座椅 | 每参考流 | 场所座椅图及维护更换资料 |
| `cp_pa_life` | `shared_assets` | 入界厅内音响的固定扬声器 | 固定扬声器账 | 资产型号与所有人、入界用途、归属用量及寿命用量 | 核固定装置及单承音视频，按已记寿命工况并分部件边界。 | item | 逐工况记录及寿命事件 | 匹配声音服务与寿命覆盖 | 仅声明运营所含厅内音响 | 每参考流 | 安装及收据、运行维修台账 |
| `cp_led_out` | `shared_assets` | 送设备废物处理的退役厅内 LED 灯具 | 退役凭单及称重 | 退役设备、质量、暂存交接状态、承运接收及上游终末覆盖 | 实测单独退役件并查完整接收。供方资产未含则以可比寿命使用归属。 | kg | 逐有据交接 | 设备历史及实际终末处理 | 单独处理的灯具废物 | 每参考流 | 净重、责任单位及现场联单 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| occupied_hours | accepted_occupied_hall_operation | H 为适用且已验收的各实际观众在厅段不重叠的经过时长合计。实测分钟除以 60 换算小时一次。无观众的预约、布置及清洁不贡献小时。保留不足一小时的份额，H 须有限且为正。 | 起止时间及其时区, 已验收区间, 占用, 纯空档, 已结预约 | 经核总小时 H | glasgow-hire, kampnagel-metering |
| assign_shared | 非专用能源及水 | 每项实测总量只扣一次经核直归量。将对应共用负荷乘本适用受用方同期已验证物理需求量除以全部受用方正的需求总量。无解释量保留未分并披露。 | 同期总分表及范围, 建筑工况, 运行及待机资料 | 经过平衡的共用实物份额 | kampnagel-metering, pef-physical-allocation |
| normalize_occupied_hour | 所有清单行 | 各非参考行先直归和分配，再以归属总量除 H。计与提供方场组关联的已结可比失败作业。未解及未结作业只向匹配场组结转一次。 | 实物记录, 共用份额, 未完工作, H | 每占用小时服务的数量 | pef-physical-allocation |
| shared_life_share | air_handler_asset, house_led_asset, audience_seat_asset, fixed_pa_asset, retired_house_led | 逐设备类别和配置，以适用工况除以可比寿命总工况。适用时用实测厅内通电或运行负荷，支持设备另用相称证据。该份额对已划分制造或退役负担只施用一次，之后将归属量除 H。 | 活动实用工况, 寿命工况及维护退役边界, H | 每参考流设备当量或实入界退役量 | glasgow-venue-operation, pef-physical-allocation |
| keep_sources_separate | hvac_grid, boiler_gas, boiler_fossil_co2, district_heat, common_grid, venue_outlet_grid, onsite_pv | 场址交界核外购与自发电、上网、贮能及终端。实际燃气及对应直排与区域供热接口交付热分开；若热机组运行清单已含，热需求只作物理分配驱动。客户共表电力按责任去重一次。 | 同期公用工程, 燃气或能量口径, 拓扑及实际客户归属 | 互相独立且核平衡的能量及直排量 | glasgow-bms, kampnagel-metering, pef-physical-allocation |
| material_routes | wash_water, sanitary_water, floor_cleaner, sewer_wastewater, discarded_audience_residuals | 核具体实测取水与留存、蒸发、另处理及入管网量。净混合固体交接实重只记一遍，独立出料仅按实际另路线记录。 | 校准, 实际净流及交接重, 留存, 排口及接收单 | 核实的废水、耗材及固体流 | pef-physical-allocation |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| quality_fulfilment | 占用小时 | 核唯一实际大厅、实测占用窗、公众入场接待、厅内系统及安全管理实际质量检查。不可用时段另说明。 | 运行结案验收单、现场观察、时间与实装可用检查 |
| quality_measurement | 表计与分配 | 同口径时间窗核供给表、分表范围、合同及实际可解释物理驱动。记录不确定性、负荷分隔和场所气候工况。 | 账单、楼控历史、回路图及分区时间方法 |
| quality_capital | 固定场馆及维护 | 仅按所声明供货清单及实际使用纳整件、差量和独立换件负荷。公开任何被排除的建筑资产及重要性证据。 | 资产号、安装类型、供应及使用、寿命和更替记录 |
| quality_materials | 清洁、废物及排放 | 声明实际配方、供水及接收条件。实际显著制冷剂泄漏、卫生耗用及提供方物资据可追溯量计，各用相应原子流。 | 公用工程及库存、运输接收凭证、采样及缺项记录 |
| quality_completeness | 研究清单 | 适用行标为实测、已连接、有据代理、有据零、范围外或未测。保留重要假设及未知余额。 | 清单与合同、仪表、活动及终末数据对照 |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| verify_hour_denominator | accepted_occupied_hall_operation | H 为零或不有限、重叠时段重复、范围外场次、分钟误作小时、用人次售票时段或人工替代、或无实际验收占用和结案证据，均拒绝归一。 | unsd-cpc-concert-facility, glasgow-hire |
| verify_scope_and_interval | prepare_hall, deliver_hall, clean_reset | 核占用门限、房间职责、附属设备和外供范围。准备、停机及复位负担归属但不进时长分母。审空档、不可用时段、失败及重叠。 | glasgow-hire, kampnagel-metering |
| verify_separate_loads | deliver_hall, shared_assets | 核总分表、外购自发电的排他计量边界、真实热载体和用端、无客户用电重复及实用驱动依据。可用热、铭牌和合同额不得充作实测电耗。 | glasgow-bms, kampnagel-metering, pef-physical-allocation |
| verify_assets_and_waste | clean_reset, shared_assets | 要求真实装备寿命供应范围、可比资本份额、真实废物接收方和互不重叠处理路径，并解释损失或界限不明。重要缺项需标。 | glasgow-venue-operation, pef-physical-allocation |
| verify_comparability | 输出结果 | 仅比较厅类型、范围、占用、面积或可用座位、季节及通风舒适要求和调查边界匹配的服务。同为一小时本身不等效。 | kampnagel-metering, pef-physical-allocation |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 预约室内就座现场音乐会的占用音乐厅运营前景服务 |
| downstream_use | 建模相容预约音乐会的场地运营投入或比较口径匹配的设施运营 |
| allowed_use | 已声明提供方责任、经核运行分区及验收占用时长、实耗及复位覆盖 |
| excluded_use | 推广、创作或表演、独立舞台技术供商、净租赁、无关卖品、体育场馆或全文化中心默认 |
| required_metadata | 参考限定、合同和厅可用、实际经过占用、资源责任、表计及资本范围、实际废物流向 |
| required_quality_disclosure | 失败及重订、运行时窗及气候、客户场地负荷、资产寿命实际处理、未解决连接 |
| update_trigger | 运营方或建筑范围、占用规则、主要机组、供应或合同边界改变 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-concert-facility | official_guidance | 联合国统计司《CPC 3.0 解释说明》，2025 年 6 月 30 日，PDF 第 525 页（96210、96220、96230）及第 526 页（96290）。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 音乐厅设施与推广、演出制作以及灯光声音辅助服务分类。 |
| glasgow-hire | literature | Glasgow Life《Venue Hire at Glasgow Royal Concert Hall》，容量、餐饮、音乐会器材和订场条款。 https://www.glasgowlife.org.uk/venue-hire/glasgow-royal-concert-hall | 已识别的室内音乐厅及预约、器材套餐、客户设备及餐饮职责。无费用或可用性的代理量。 |
| glasgow-venue-operation | literature | Glasgow Life 年报《Arts and Music》，“Shaping Glasgow's cultural future”。 https://www.glasgowlife.org.uk/about-us/annual-review/arts-and-music | 大厅节目与固定音响、灯具及光伏实物投资。利用率包含其他用途，不提供逐场负荷。 |
| glasgow-bms | official_guidance | Glasgow Life 在 Public Contracts Scotland 的楼控采购结果 SEP459301，2022 年 9 月 16 日，II.2.4。 https://www.publiccontractsscotland.gov.uk/search/show/search_view.aspx?ID=SEP459301 | 实际场馆空气处理及控制更换范围。无实测功耗或成效用于本规则。 |
| kampnagel-metering | literature | 《Refurbishing the Kampnagel Theatre in Hamburg》，PDF 第 3 页，方法第 3 节。 https://atmoslab.io/media/pages/research-and-publications/plea-papers/refurbishing-the-kampnagel-theatre-in-hamburg/1ef310aaf1-1789135795/13-refurbishing-the-kampnagel-theatre-in-hamburg.pdf | 另一实际场所表计和供热账单关联日历与建筑分区，不借用消耗或系数。 |
| pef-physical-allocation | method_factor | 欧盟委员会建议 (EU) 2021/2279 校正合并版，附件 I §4.5，PDF 第 87–88 页。 https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 细分和实际物理分配的顺序。 |
