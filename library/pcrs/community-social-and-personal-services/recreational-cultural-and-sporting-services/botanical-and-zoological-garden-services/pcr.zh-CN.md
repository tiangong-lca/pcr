---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.botanical-and-zoological-garden-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 热带植物展示温室公众访问服务

## 1. 范围与适用性

经营方在植物园一座既有固定室内热带展示温室接待一次实体入场访问。普通公众按指定游线和通常解说参观活体植物。服务包括展区就绪、温室实际进入、约定展区安全开放，以及温室运行、植物照护和复位。温室围护可用玻璃或其他经核材料。方法既归访客使用，也归持续维护活体展示的实物需求。

联合国解释说明将植物园运营、准入参访、保育及维护列入该子类，自然保护区另列。Eden Rainforest Biome 是实际的室内公众展示。Eden 通票覆盖多个建筑和体验并可重复进园，持票不能证明进入这座温室。经营方 2024 年 5 月报告实际地热供应两温室、苗圃、教育及办公；其 2010/11 年报记录雨水用于雨林温室灌溉及加湿，同页水表数据涵盖多水源及全园用途。园艺资料区分活体收藏维护与育苗作业，其建筑资料载明 ETFE 围护气枕。访问、供水、供热及保育均匹配现场实际和职责。实例数据、历史水源组合及设备设计值均不直接采用。[unsd-cpc-botanical-visits, eden-rainforest-display, eden-general-access, eden-geothermal-supply, eden-historic-water, eden-living-landscapes, eden-nursery, eden-envelope]

普通游线排除独立购买的高阶导览、访客交通、线上参观、餐饮及植物销售、仅室外花园或其他展区访问、动物园和水族馆、自然保护区访问、商业种植及非公开育苗科研作为产出。展品正常养护及其所需气候条件即使闭馆时运行，仍提供活体展示并入界；专用科研、非展出收藏、作物零售植物及独立教育须划开。育苗供应的展品按实际来源及使用归属一次。只归实际供应参观展区的苗圃产出。如园内附带动物，实际动物专门照养、饲喂或独售观赏服务应另归属。参考访问以活体植物展示为对象。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.botanical-and-zoological-garden-services |
| classification_refs | CPC 3.0 96421 植物园及动物园服务，较窄候选范围 |
| covered_products | 由经营方提供的、进入一座指定室内热带植物温室参观活体展示的公众访问 |
| excluded_products | 无实际温室入门证据的全园访问、仅户外参观、零售树木花卉、独立苗圃或研究、动物园及水族馆运营、自然保护区和独立导览 |
| representative_product | 真实进入、可访问已声明可用温室展示的访客一次 |
| production_route | 展示环境调节及准备、实际入门及游线、养护与开闭馆运行、资源残余追溯 |
| market_state | 普通游线可用且活体展示开放时已实际交付的温室公众访问 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在指定室内热带温室和有记录工况，为一位入场访客提供安全可达的指定活体植物展示 |
| How much | 一次已交付的指定温室入场访问 |
| How well | 真实入场及使用可归指定的开放可用公众游线，提供通行、可识别活体展览、通常解说和经核入场管理。任何限制区、所接受游线应在计入前声明。记录闭馆及拒绝入场。 |
| How long or cycle | 从实体温室入门追踪访客至离场，准备、开前操作、闭馆植物支持及复位按同一运行期归属。记录出口抽样与同访重入如何核实。 |
| reference_flow_link | accepted_greenhouse_visit |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已交付的热带植物展示温室入场访问 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 场所和指定围护, 可达游线与展示类, 公众组及访问窗, 入场证据与方向或再入控制, 准入和闭馆状态, 场所观测温湿, 实际计量与运行时间, 水能共享支路, 植物维护受益方, 物料残余流与不确定度 |

每名访客在定义的同次访问窗有实际入场时计一次，同窗重入不增加。其他独立符合条件的窗口可据实计下一次。旅行团以实入人数计数，不等于一笔预约；员工、科研人员、仅持票未到、其他温室访问以及未经核的计数器穿越均不符合。计数器的方向和反复通过用抽样观察或直接入场记录验证。整园票量及建议参观时长不能用作分母。逗留时和参观分区用于可比性，不另计输出。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_greenhouse_visits | accepted_greenhouse_visit | 物品数量 | 件 | 按唯一适用访问窗核实体准入。须有可用公众游线和真实访问状态证据，校正重复、员工及未受理入场。 |
| measure_site_energy | geothermal_heat, grid_climate, grid_irrigation, grid_humid_mist, grid_public_route, grid_shared_site | 能量 | 各行列 kWh 或送达热 MJ | 匹配时段配对实测。保留交界送达热和交流电为不同载体，另分功率 kW、机组容量和能量 kWh 或 MJ。 |
| water_ledger_units | supply_rainwater, supply_mains_display_water, supply_mains_route_water, sewer_drainage, evaporated_display_water | 按行所列体积或质量 | 按行列 m3 或 kg | 核同窗容器或栽培介质变化、实际分供或排放净体积、损失和接收水路。需要时以实际或有据密度只换质量一次。系统内回收循环仅计该门内泵送处理。 |
| solid_material_units | media_peatfree, npk_display_feed, spent_growth_medium, green_prunings | 质量 | kg | 保持实际配方、实用或收集状态含水及范围。废物容器去皮，记留存、退料、交接及处置。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 既有植物展示围护和由经营方管理的指定公众游线，具备公用连接、活体库存、控制设施和测量运行期。 |
| starting_condition_role | 既有活体展示及空间为服务支撑库存。服务其他功能的恢复、长期收藏和苗木繁殖分别归属。 |
| product_classification_scope | 实体公众入场访问及持续运营的热带植物展示温室 |
| recursive_input_rule | 关联现场或供方公用工程、园艺投入、归属活体存量、受控气候、收集处理与资本设备。内部循环及共用供方只计一次。 |
| upstream_dataset_requirement | 匹配实际供应运输及地区、供热泵送交界、灌溉及园艺物资、经核围护配置、维保期与实际废物接收方。 |
| disclosure | 记场组、开放范围、实入凭证、运行关闭期、养护受益、场内外水能来源、蓄水及排放去向、分配与缺项。 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| boundary_public_visit | open_and_visit | 归属运行从展区准备和开放前活动起；访问只计实际进入可用展示。核实体入场、闭馆或局限、普通条件及离场窗。全园通票、付费附加项或温室宣传都不足以推入场。 | unsd-cpc-botanical-visits, eden-rainforest-display, eden-general-access |
| boundary_heat | control_climate, share_assets | 分外供或共用装置实际交热、风机控制取电及场内备用。在供应和分区交界按实际时段及来源计量，从适用实测份额中划出零售、办公室、教育区及其他非研究供区。生产热及交付热不重复。 | eden-geothermal-supply, pef-physical-allocation |
| boundary_living_collections | control_climate, care_display | 与可访问展示关联的例行环境调节、准备、养护和更换，即使闭馆也归属。记录独立科研、苗圃及保育收藏和真实共用作业。按责任分区、批次或干预细分，余下物理共用量按支路或区量及有据栽培单位分配，未知份额保留未核。 | eden-living-landscapes, eden-nursery, pef-physical-allocation |
| boundary_water | care_display, control_climate | 记雨水、市供或其他水源、处理、供给和终端实量。分加湿、土灌、排水、留存及回用。按真实去向接废液废物处理；水蒸气及其他有关直排以文件化物理平衡实测或估计。原件不规定当前雨水工艺或零负担。 | eden-historic-water, eden-living-landscapes |
| boundary_assets | share_assets | 按研究范围计活体库存、建筑系统、围护和相关终末。科研专用库存、零售商品、仅长期保育、商业苗圃产出、其他访客设施及不服务此展示的独立养护分开。若截断基本建筑构架须有依据。 | unsd-cpc-botanical-visits, eden-envelope, eden-nursery, pef-physical-allocation |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `open_and_visit` | 温室开放、实体入场及游览 | required | 确认就绪运行和有效入退出，记局部限制及拒绝准入。 | 参考访问服务 | 每参考流 |
| `control_climate` | 展示环境调节与加湿 | required | 计实供独立热及机械电力调节，含闭馆植物支持与共享受益控制。 | 环境条件与热水保障 | 每参考流 |
| `care_display` | 活体展示养护、给水及分流残余 | required | 追踪服务展区实供、用量、苗木及废水物料处置，辨其他苗圃、陈列、科研及全园用途。 | 活体库存及耗材养护 | 每参考流 |
| `share_assets` | 资本、共用通行及场址保障 | required | 核共表公用受益方与实际植物资产设备寿命及终末废物。 | 共用服务与耐用资产 | 每参考流 |

下列卡片列出代表交换。仅按实际发生的条件采用各行，并按来源和流向确认实际单一交换。

### 过程：温室开放、实体入场及游览（`open_and_visit`）

#### 输入

##### 产品流

###### 温室公众准入及游线用到场电网电力（`grid_public_route`）

计实用门禁、无障碍游线、路径灯及适用展示保障设备。分无关活动及其他参观游线，核对共表。

- 选定流：温室公众准入及游线用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_route_power 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_route_power`
- 来源：`eden-rainforest-display`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

###### 已交付的热带植物展示温室入场访问（`accepted_greenhouse_visit`）

一名入场者在合格同访窗口经核只计一次交付。核实际指定温室准入及通常可用路线。去员工作业、科研、反复穿越及未到，单凭整园票不足。

- 选定流：已交付的热带植物展示温室入场访问
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_visits`
- 来源：`unsd-cpc-botanical-visits`; `eden-rainforest-display`; `eden-general-access`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：展示环境调节与加湿（`control_climate`）

#### 输入

##### 产品流

###### 供应植物展示温室的地热热量（`geothermal_heat`）

存在时在经营方交界用供回热表或有据供热网份额记录实供地热。生产井产热、热损、输送及计量购热须核对，不得与供方已含锅炉或机组能耗重复。

- 选定流：供应植物展示温室的地热热量
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_geo 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_geo`
- 来源：`eden-geothermal-supply`

###### 温室机械环境调节用到场电网电力（`grid_climate`）

测量实用风机、泵、控制、热泵及需要时的制冷。按真实服务区分归闭馆必要的展品保护。已计购热组件范围不再列电。

- 选定流：温室机械环境调节用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_climate 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_climate`
- 来源：`eden-geothermal-supply`; `eden-living-landscapes`

###### 温室动力喷雾加湿用到场电网电力（`grid_humid_mist`）

计独立供电且未含环境和灌溉表的湿化器或喷雾压力供应。进水与电量分记，保留开放期和养护期实际湿度控制。

- 选定流：温室动力喷雾加湿用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_mist 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_mist`
- 来源：`eden-historic-water`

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

###### 植物展示温室蒸散至空气的水（`evaporated_display_water`）

仅指跨边界实际释放到空气的水。仅对涵盖加湿损失、植被蒸散及其他入出水的同口径有据平衡作估计。内部凝析及返流不能算已逸出水蒸气。

- 选定流：植物展示温室蒸散至空气的水
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_vapour 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_vapour`
- 来源：`eden-historic-water`

### 过程：活体展示养护、给水及分流残余（`care_display`）

#### 输入

##### 产品流

###### 场地收集后供温室灌溉和加湿的雨水（`supply_rainwater`）

仅实送本温室的集雨用。计入实供份额，灌溉及加湿分支有记录，地下水与市供水独列，适用时关联收集、储存及处理能耗。内部回收水对账但不作新增。

- 选定流：场地收集后供温室灌溉和加湿的雨水
- 流属性/单位：体积 / m3
- 数量规则：依据 cp_rain 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_rain`
- 来源：`eden-historic-water`

###### 温室展品养护用市政供水（`supply_mains_display_water`）

可饮用市供进入植物区或加湿时记实际取水并核独立计量。现场另用处理水或非饮用源时按实物流另立行。

- 选定流：温室展品养护用市政供水
- 流属性/单位：体积 / m3
- 数量规则：依据 cp_mains_plants 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_mains_plants`
- 来源：`eden-living-landscapes`

###### 温室公众游线清洁用市政供水（`supply_mains_route_water`）

仅公众游线和必要入界设施实际用饮用供水时计。用实测事件和服务区归属，排除范围外餐饮、零售及全园设施。

- 选定流：温室公众游线清洁用市政供水
- 流属性/单位：体积 / m3
- 数量规则：依据 cp_mains_route 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_mains_route`

###### 植物展示温室灌溉泵送用到场电网电力（`grid_irrigation`）

按声明温室灌溉范围实测水泵及关联处理电，含内部循环用电。不重复来源集水或加湿供方已计的电。

- 选定流：植物展示温室灌溉泵送用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_watering 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_watering`
- 来源：`eden-historic-water`; `eden-living-landscapes`

###### 交付展示温室的热带盆栽活体植物（`display_tropical_plant`）

采购或接收的适用实物展株按品种或大小组及繁育负荷关联。分开借入、复用和内部移栽。按有据植物展示使用寿命归多次展示服务，外部设施仅计该库存实用份额。

- 选定流：交付展示温室的热带盆栽活体植物
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_living_plants 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_living_plants`
- 来源：`eden-nursery`; `eden-living-landscapes`

###### 温室展示用无泥炭栽培介质（`media_peatfree`）

仅实际投入该类型时记实际配方及净领用。追踪换料、留存及采购带盆植物已含介质防复计。

- 选定流：温室展示用无泥炭栽培介质
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_soil_media 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_soil_media`
- 来源：`eden-nursery`; `eden-living-landscapes`

###### 植物展示用颗粒氮磷钾复合肥（`npk_display_feed`）

仅实际施用且确认该配方时采用。记产品配方净质量，不加总养分元素量，并保留真实补料。其他实用配方另列。

- 选定流：植物展示用颗粒氮磷钾复合肥
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_plant_feed 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_plant_feed`
- 来源：`eden-living-landscapes`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

###### 交接至污水管网的温室废水（`sewer_drainage`）

记确实进入污水网废水。分开处理回用、留存、溢流、独立处理的出水和实际其他出路。确定交接体积及具证组分，全园耗水不能证明去向。

- 选定流：交接至污水管网的温室废水
- 流属性/单位：体积 / m3
- 数量规则：依据 cp_drain 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_drain`
- 来源：`eden-historic-water`

###### 温室单独收集的园艺修剪物（`green_prunings`）

仅实收并移出植被按实际采用，记干湿状况及经核接收方。内铺复用和保留活体另记。不默认堆肥或短期固碳抵扣。

- 选定流：温室单独收集的园艺修剪物
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_prunings 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_prunings`
- 来源：`eden-living-landscapes`

###### 交废物处理方的废温室栽培介质（`spent_growth_medium`）

计实发退役介质净量，分开仍使用、回收退回部分。若和剪枝混转，按一股实际混废建模，不重复分流。

- 选定流：交废物处理方的废温室栽培介质
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_spent_media 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_spent_media`
- 来源：`eden-living-landscapes`

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：资本、共用通行及场址保障（`share_assets`）

#### 输入

##### 产品流

###### 归属的植物园共用功能用到场电网电力（`grid_shared_site`）

从公用总表扣各直接归属回路及他用，只有实测或有据使温室得以运营的共有功能才归属。记接待、公共通路和票务实耗及所有受用方。

- 选定流：归属的植物园共用功能用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_shared 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_shared`
- 来源：`pef-physical-allocation`

###### 植物展示围护的实装 ETFE 气枕（`etfe_cushion_asset`）

实装封闭围护含可识别 ETFE 气枕时用。记录覆盖面积、寿命及维修更换。按同口径寿命工况或覆盖服务分使用，再分真实温室份额。其他材料配置另立有据流。

- 选定流：植物展示围护的实装 ETFE 气枕
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_envelope_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_envelope_life`
- 来源：`eden-envelope`; `pef-physical-allocation`

###### 实装温室通风风机（`ventilation_asset`）

按有据通风工况及可比完全寿命归实际实装动力设备。匹配地区、实装叶轮与电机组合、维修处置。仅开窗的通风不能无据增风机。

- 选定流：实装温室通风风机
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_fan_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_fan_life`
- 来源：`eden-living-landscapes`; `pef-physical-allocation`

###### 展示温室灌溉用独立实装水泵（`garden_pump_asset`）

按实际泵寿命同口径工况的持续使用时长或过水量分摊。供方雨水系统清单已含该设备时不重复。

- 选定流：展示温室灌溉用独立实装水泵
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_pump_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_pump_life`
- 来源：`eden-living-landscapes`; `pef-physical-allocation`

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

## 7. 分配与多功能性

| rule_id | 适用对象 | 规则 | 证据 | source_ids |
| --- | --- | --- | --- | --- |
| allocate_subdivide | open_and_visit, control_climate, care_display, share_assets | 先按实测馈线及水阀、责任工单和库存批次切分公众准入、展株养护及独立服务，再分配确实共同发生的负荷。保留计量总量和各受益功能的分配记录。物理驱动量无法代表共同过程及受益方时，列出未分配量并暂停受影响的比较。 | 同期分表、工单、库存批次与全受益方台账 | pef-physical-allocation |
| allocate_delivered_heat | geothermal_heat, grid_climate | 先直归可识别的热量和电气支路。按同期实际向房间交付的净热量在温室、苗圃、教育及办公室等实际使用方间分摊公共供热，适用时分别计两个温室。按有据管网边界处理共同输配损耗。未分表支路采用通过核对的物理需热模型，输入实际流量、温度、时段和运行约束。人员或访客数与票务收入均不用于分配环境控制用热。 | 供回焓差、分区热表、运行日程、管网损耗及分配对账 | eden-geothermal-supply, pef-physical-allocation |
| allocate_display_care | care_display, display_tropical_plant, supply_rainwater | 为公众展示维持活体展株时归入浇灌、冠层护理、防护调节及替换，含闭馆必要期。分开独立科研、保藏、育苗、作物或销售株及非展区操作。剩余确实共用工作按相应投入选实送体积、相似养护需求下有覆盖的栽培面积乘时间，或不重叠的有据操作量。苗圃实际活动按交付批次关联，保留所有目的地及实际栽培需求。 | 支路水量、植床日程、活体标签、目的地调拨、工单及分配核对 | unsd-cpc-botanical-visits, eden-living-landscapes, eden-nursery, pef-physical-allocation |
| allocate_gate_and_care_assets | grid_shared_site, etfe_cushion_asset, ventilation_asset, garden_pump_asset | 先保留直接服务区和设备归属。剩余共同负荷按实测运行量、可比照明游线面积乘时间，或确能驱动相应负荷的实测通行量分配。固定设备和围护按物理服务面积、风量、水力负荷或其他有据寿命基准分配。访客运营与独立植物功能共用空间时，先标明服务工况或运行时段，再以共同物理驱动量归属。 | 运行模式、设备和分表台账、设备技术资料、有据有效负荷及全用途分母 | eden-envelope, eden-geothermal-supply, pef-physical-allocation |

## 8. 前景数据采集、计算和质量规则

用一致的园址、温室及运行期关联入场、养护干预、计量、调拨和残余物流记录。运行和植物养护统计期应覆盖季节性工作。披露开放规律、天气、实际环境和准入条件及持续限制。数量尚未证实须列数据缺口。只有确证分支或事件未发生时，才单列有据零值。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_route_power` | `open_and_visit` | 温室公众准入及游线用到场电网电力 | 游线回路与开放台账 | 温室入口、标注回路、耗电、占用时间、预启动或复位、互动设施范围 | 对适用访问及其准备复位实用回路读表。分全园票务、独立设施和特殊导览。 | kWh | 逐开放周期及回路计量窗 | 匹配公众访问及相关空闲复位 | 指定温室游线及归属活动 | 每参考流 | 实运行规程、回路图、电表证明 |
| `cp_visits` | `open_and_visit` | 已交付的热带植物展示温室入场访问 | 门控、方向及访问核对 | 匿名事件、游线、起止及方向、角色、团实入、游线可用、重入及覆盖 | 清点真实入场和访问并连适用游线时间及工况。用计数器时记双向校验及实测游客覆盖，解释区分与不确定度，拒绝无据量。 | item | 逐公众访问场或经核抽样窗 | 开放变动、关门或限行及正常访问 | 仅指定温室实体入口 | 每参考流 | 实观察计数、门禁人流核对及路线状态 |
| `cp_geo` | `control_climate` | 供应植物展示温室的地热热量 | 供热交接及分区表计 | 表计 MJ 或换算、水热源、时点、适用时供回、实供各区 | 读交界净热量，独立分区测量或与供热及真实受用核验证物理分割。分外部生产及供热方责任。 | MJ | 逐同期计量或供热窗 | 含季节、蓄热变化、开闭馆保持 | 建筑供热交界及全部用户 | 每参考流 | 热表校准、供应凭单、拓扑及份额 |
| `cp_climate` | `control_climate` | 温室机械环境调节用到场电网电力 | 电气及环境控制计量 | 回路、设备、设定、供区、气候、运行待机及供应界面 | 实测辅助电，按实际混合植物和各用况说明物理分摊。提供热及各共用方分开。 | kWh | 逐计量周期及真实设定观测 | 实冷暖、关闭运行及周期变动 | 指定在用温室回路和分区 | 每参考流 | 控制器温湿核查、工艺拓扑及公用匹配 |
| `cp_mist` | `control_climate` | 温室动力喷雾加湿用到场电网电力 | 加湿器及泵送回路 | 表、工况、启用设备、加湿区设定、供水及电表范围 | 单计加湿器真实机械运行，并核与环境及水泵的范围，记实控状态及供应已含。 | kWh | 逐运行与停用加湿周期 | 天气及开闭馆季节变化 | 实装加湿设备及供应 | 每参考流 | 实际功能、控制记录及排除范围 |
| `cp_vapour` | `control_climate` | 植物展示温室蒸散至空气的水 | 水量平衡及边界空气交换 | 总水源、凝露返用、基质含水及蓄水、其他流向和环境证据 | 用实测水汽边界交换或有空气交换和存量证据的水量平衡，保留余量不确定。适用时报告实际水体及空气受体。 | kg | 逐代表控制及观测周期 | 匹配气候与蓄水状态 | 指定温室外部空气交界 | 每参考流 | 水及环境配对实测依据和换算 |
| `cp_rain` | `care_display` | 场地收集后供温室灌溉和加湿的雨水 | 水源及供应计量 | 罐及进出口、采集实供、处理、加湿土灌、回用及存量 | 计真实集供净量并分支路，对其他用户、回用及适用实际输送电量。 | m3 | 逐供应计量窗 | 各代表季节及闭馆支持 | 场址集雨到适用展示及约定支路 | 每参考流 | 水表及蓄水平衡、实源及分支 |
| `cp_mains_plants` | `care_display` | 温室展品养护用市政供水 | 表计及灌溉加湿活动 | 来源、管表、实际注入、循环及用区 | 计进入展示实际净市供，分真实用水需求及供水途径并核公用总量。 | m3 | 逐供水事件及表期 | 实际同一需求及公用周期 | 仅植物养护供水 | 每参考流 | 有日校准表读、供应凭据及支路图 |
| `cp_mains_route` | `care_display` | 温室公众游线清洁用市政供水 | 游线清洁耗水 | 水源、设备面积、清洁周期、计时取水及表计 | 所辖清洁水直表计或以现场实证流量时长经验证估，排除约定游线以外的耗用。 | m3 | 逐清洁批或表期 | 匹配复位及实际访问周期 | 指定温室游线清洁点 | 每参考流 | 取水试验、实清面积及审核分摊 |
| `cp_watering` | `care_display` | 植物展示温室灌溉泵送用到场电网电力 | 泵耗电与灌溉循环台账 | 泵与状态、水批、控制、归属资源范围及工况用电 | 用实泵和处理表计，按支路实作校核分担。回用泵负荷与新增供水分账。 | kWh | 逐灌或回路窗 | 配对水与机具观测周期 | 灌溉与关联装置 | 每参考流 | 校准表、工况周期及无重复负荷 |
| `cp_living_plants` | `care_display` | 交付展示温室的热带盆栽活体植物 | 植株采购调拨及寿命台账 | 批株、供商、繁育和位置、规格、寿命及实际展示用途 | 识别实购或调拨库存，活体终生需求归本展一次。核苗圃交接及非展览使用。 | item | 逐株批移交和定期查库 | 档案、库存及有据使用期 | 适用展示实用活体植物 | 每参考流 | 收藏登记、育苗清单及寿命依据 |
| `cp_soil_media` | `care_display` | 温室展示用无泥炭栽培介质 | 采购介质及耗量 | 库存、配方、实耗或持有干湿、包装及既有调拨 | 通过去皮量实际净耗介质，保留库存变动并剔除苗木清单已含。 | kg | 逐上盆或更换批 | 实发生换料和后续留存 | 仅适用温室展示实投入 | 每参考流 | 供方配方、批净量、植物边界及退回 |
| `cp_plant_feed` | `care_display` | 植物展示用颗粒氮磷钾复合肥 | 真实肥料标签及净领用 | 配方、施用记录、浓度、作物或床、净量及余料 | 按实际配方产品扣包称净重并记录种植床分配。显著营养成分负荷和去向据有据条件关联。 | kg | 逐施用批 | 相关栽培周期和结转 | 实际仅展示用选定肥料 | 每参考流 | 供应标签、秤校准及真实施用 |
| `cp_drain` | `care_display` | 交接至污水管网的温室废水 | 排水表及污水接口 | 排口、实物体积、处理方、其他灌溉排水出路、凝露及暂存 | 计实入污水或用同口径物理平衡及路线验证。直排环境的独立流适用时另列。 | m3 | 逐实际收集排放期 | 配对供水、库存及运行期 | 服务适用展示的已核污水网出口 | 每参考流 | 排口图、计量与实际接收方 |
| `cp_prunings` | `care_display` | 温室单独收集的园艺修剪物 | 绿废收集净重及处置 | 来源、暂存含水、弃置或堆肥、交接量和接收方 | 实称独收剪枝净质量，核原位覆盖、暂存及下游收件或实做自处理。 | kg | 逐收集及实运 | 养护、留存及移出事件窗 | 温室展览实收剪枝 | 每参考流 | 去皮记录及废物管理去向 |
| `cp_spent_media` | `care_display` | 交废物处理方的废温室栽培介质 | 退役基质与处理追踪 | 介质类别质量含水、保留或移出份额、实际接收及混合组成 | 废物实物分离批净称，混处置只走联系一途，复用和实存分记。 | kg | 逐换介质或收运 | 实用介质周期及交接 | 归属展示床或容器介质 | 每参考流 | 采购、质量平衡和处置凭单 |
| `cp_shared` | `share_assets` | 归属的植物园共用功能用到场电网电力 | 总表与受用方物理分配 | 场所共用界面、已直归量、实际共用需求及受用时窗 | 含其他场所核全部分表，再识别归属公用活动并以同窗验证资源关系。 | kWh | 逐全场表期及事件窗 | 正常参访、闭门养护及同时作业 | 仅真实公共展览共用保障 | 每参考流 | 总分表平衡及物理驱动证据 |
| `cp_envelope_life` | `share_assets` | 植物展示围护的实装 ETFE 气枕 | 围护资产及使用历史 | 围护材料和号、覆盖、安装、技术寿命、更新及实况 | 跟实装构造、有据寿命和共用支持，核覆盖份额及分计更换和终末。 | item | 逐安装维保或换新 | 实际寿命环境与相容历史 | 指定围护，不假定通用材料 | 每参考流 | 供应及构成状况和退役依据 |
| `cp_fan_life` | `share_assets` | 实装温室通风风机 | 通风资产及工况 | 风机组合、服务区、维护时数负荷、安装及退役 | 用实测通风及同口径留存寿命证据分有据份额，防部件和处置重复。 | item | 逐核资产工况及更新 | 归属参与及寿命工况 | 实际使用的实装机械通风系统 | 每参考流 | 设备号、清单及维修记录 |
| `cp_pump_life` | `share_assets` | 展示温室灌溉用独立实装水泵 | 泵送资产及可用历史 | 设备型号、实用工况、匹配寿命依据、供商及已含安装 | 按实际泵物理使用及有用寿命归实供水，核供应组件和前序已计负担。 | item | 逐观测及修换 | 记录寿命全量或披露可比情景 | 适用温室独立泵 | 每参考流 | 机具供应、工况、维修及退役记录 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| eligible_visits | accepted_greenhouse_visit | N 为已完成对账的报告期内实际合格访问窗口总数，取整数。每名访客在每个经核物理入场且可用的合格窗口仅计一次。归一化要求 N 大于零。 | 同期出入记录、抽样核对、停开及失败记录、同访窗口去重条件 | N 次已完成访问 | unsd-cpc-botanical-visits, eden-rainforest-display, eden-general-access |
| normalization | 所有清单行 | 每项可单独归属的前景活动及相连供方活动量各除以 N。相同服务的开场准备、已发生的失败及例行养护按代表期内直接量和有据分配量计。异常闭馆期有据时与受益服务跨期对齐，其他按实际存在的功能分开。没有合格访问且无法核证相匹配的交付窗口时，报告尚待归属的活动或独立功能，不计算单次访问结果。 | 交换台账、合格访问、近期准备和持续养护、闭馆判定、物理分配 | 每次交付访问的实物量 | pef-physical-allocation |
| joint_reconciliation | geothermal_heat, grid_climate, grid_humid_mist, grid_irrigation, grid_public_route, grid_shared_site | 从同口径实测总量扣除已直归或隔离的量。对实际共用余量乘合格用途驱动量除以所有用途驱动总量，量纲和时段一致。驱动总量须为正，核对直接、已分配、排除及未归属量。热水管网按同期实测流量及供回状态计算净交付热量。另记现场所用燃料或替代购热。 | 实际热和电计量、负荷时段、各用区和各受益方、温度和流量、经过校验的边界假设 | 分来源净交付热量及不重叠的设备和场址电量 | eden-geothermal-supply, pef-physical-allocation |
| water_stock_fate | supply_rainwater, supply_mains_display_water, supply_mains_route_water, sewer_drainage, evaporated_display_water | 外来水和液体及开期水箱和相关植物与基质水存量，与入管废水实流量、存在时按受纳环境计的直排、移出物所带水分、有据蒸散排放及期末存量核对。存在时分列地下水、水处理和相关水污染物的实际交换。现场集雨须有边界独立的集供水过程才作为供水产品。关联过程与园址取水和集水能耗核对，资源基准只列一次。内部循环和凝析返流水不作新增供水或直接排放。不得把平衡差强记为某项排放。前景废水匹配真实处理方并去除重叠处理清单。 | 源水、内循环和排水计量，期初和期末库存，喷雾及蒸散证据，含水量资料，处理及受纳方核验 | 实际净进水、分别计量的残余转移和排放、平衡闭合或有据不确定性 | eden-historic-water, pef-physical-allocation |
| lifetime_shares | display_tropical_plant, etfe_cushion_asset, ventilation_asset, garden_pump_asset | 各实际供应件或固定资产负荷乘覆盖时段合格贡献除以该件有据全寿命总贡献，分子分母同基准。按相应项目采用展示株日、等效围护面积时或实际运行量。核正值寿命分母、实际调拨及寿命依据。供方过程的生产和处理边界须一致，每项采购或内部繁育替换及各报废去向仅归一次。 | 供方及植物入库、使用历史、期初与期末库存、部件清单、负荷和更换记录 | 研究期内按寿命归属的活体或设备份额 | eden-nursery, eden-envelope, pef-physical-allocation |
| materials_residuals | media_peatfree, npk_display_feed, green_prunings, spent_growth_medium | 按实际去向和处理核对留用、新增、内部复用及移出存量。耗材、移出有机残余及所带水、环境直接排放分别确证。配方与现场证据显示实际有显著环境排放时，按物质和清单基准逐项记录。不得用默认生物碳移除、肥料损失、堆肥占比或避免处理抵扣代替实证。 | 产品与库存记录、容器去皮及数据基准、实际相关排放测量、目的地凭证 | 归一前的报告期实物投入及残余交换 | eden-living-landscapes, pef-physical-allocation |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| visits_and_display | 入场访客及围护空间 | 留存声明入口和合格路线、可用条件、实际接触活体展示、关闭或拒绝原因及去重验证。以观察通行核对计数，披露误差及缺失日期。 | 路线图、开闭记录、经校准准入或抽样、日期和条件覆盖 |
| representative_period | 养护、环境及公用设施 | 证实覆盖的季节、开放和闭馆必要植物维护、计量与统计期一致及异常限制。记录实际微环境和游线工况及缺用或补用的水热来源。 | 环境控制及观察记录、公用设施和运营日志、当地季节记录 |
| living_collections_and_assets | 活体植物及耐用资产 | 分公众展示、独立保藏、苗圃各调拨目的地及场址业务。记录实际状态、有影响的物种或大小、与过程相配的库存和寿命、跨区负荷、维护范围和资产边界。对账存量及替换。 | 作业单、调拨单、设备寿命与天气影响、库存和维护记录、截断说明 |
| residuals | 水和材料的直接及上游影响 | 核实际转移去向、水源、自处理和外部处理界面及适用环境排放。标识未核实身份、低把握量及未闭合平衡。 | 同期计量、样品、实物核对、废物单和运营方证据 |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| verify_visit_boundary | open_and_visit, accepted_greenhouse_visit | 核实实际入场的活体植物展区、游线可用和计数控制。拒绝无温室实访证据的整园售票计数、重复、独立导览、闭馆期间、不能满足已声明路线条件的参观及员工通行。 | unsd-cpc-botanical-visits, eden-rainforest-display, eden-general-access |
| verify_plant_beneficiaries | care_display, display_tropical_plant, share_assets | 核实实际入出株、闭馆期间支持展品的例行养护和有据同口径寿命正分母。另核独立保藏、科研、销售生产及供其他设施的苗圃产出。无法拆分时保留未证实归属。 | eden-nursery, eden-living-landscapes, eden-envelope, pef-physical-allocation |
| verify_heat_delivery | geothermal_heat, grid_climate, grid_shared_site | 核同期热和电量边界唯一、燃料类型、实供热和全部用方；确认共同输配损失及供方重叠均已核对。不得以运营宣传节省值、设计量或参观温度提示替代实耗证据。 | eden-geothermal-supply, eden-rainforest-display, pef-physical-allocation |
| verify_water_recipient | supply_rainwater, supply_mains_display_water, supply_mains_route_water, evaporated_display_water, sewer_drainage, green_prunings, spent_growth_medium | 核各水源、内循环、水箱和基质存量变化、入管处理，以及实际受纳大气或水体。保持实物基准及实测排放可追。场地自行处理与输出至场外处理分别记录。历史全园用水表及未解释的平衡差不得证明温室水源配比或排放。 | eden-historic-water, eden-living-landscapes, pef-physical-allocation |
| verify_comparability | 结果 | 比较前要求说明并核对围护和活体展品类型、游线可达性及介绍、季节和环境调节、运行状态、合格访客及可分共同活动。可得时披露实访时长和服务条件。 | unsd-cpc-botanical-visits, eden-rainforest-display, eden-general-access, pef-physical-allocation |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 园区运营方提供的热带温室活体植物展示和公众实际访问 |
| downstream_use | 对已独立识别的访问环节建模，或在已声明条件下比较同类展示访问 |
| allowed_use | 围护、活体展品、准入、时间及服务条件相同或可比且物理交换有据 |
| excluded_use | 通用动物园或保护区、全园票、苗圃销售、独立保藏研究、收费体验及来访出行 |
| required_metadata | 场址和围护、游线、统计期及准入证据、气候和实际水源、养护受益方、计量边界、寿命范围及处理 |
| required_quality_disclosure | 缺失实际活动或身份、计量和计数质量、分摊依据及全受益范围、未匹配数据、时间及季节条件 |
| update_trigger | 实际准入、围护或活体展品、供方、灌溉或环境控制、保藏用途或研究范围发生实质改变 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-botanical-visits | official_guidance | 联合国统计司《CPC 3.0解释性说明》，2025年6月30日，PDF 第527页（96421–96422）。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 植物园和动物园经营、访问准入、保藏或养护，以及自然保护区单列。 |
| eden-rainforest-display | literature | Eden Project《Rainforest Biome》，内部体验、无障碍及访客条件。 https://www.edenproject.com/whats-here/rainforest-biome | 实际室内温室、活体植物及适用游线条件。访客提示不能作为通用环境设定或实际访问量。 |
| eden-general-access | literature | Eden Project《Book》，入场和雨林温室附加体验条件。 https://www.edenproject.com/book | 园区通票及独立付费体验，不证明单温室访问次数或普遍客流条件。 |
| eden-geothermal-supply | literature | Eden Project《Geothermal energy heats the Eden Project in UK first since 1986》，2024年5月22日，首冬运行及管网用热方。 https://www.edenproject.com/media-relations/geothermal-energy-heats-the-eden-project-in-uk-first-since-1986 | 同一系统给不同明确用途实际供热。无通用用能、排放因子或可移用的用热份额。 |
| eden-historic-water | literature | Eden Project《Sustainability Report 2010/11》，PDF 第32页，水源和用途。 https://www.edenproject.com/sites/default/files/2021-06/eden-project-sustainability-report-2010-11.pdf | 该温室曾用雨水灌溉和加湿。全园表和历史水源不代表当前实际量。 |
| eden-living-landscapes | literature | Eden Project 园艺总监招聘包，2024年11月，PDF 第14页，园艺区域和作业职责。 https://www.edenproject.com/sites/default/files/2024-11/Director%20of%20Horticulture%20Nov%202024%20Final.pdf | 一家机构实际养护和独立系统与作业区域。无工序频次、介质或肥料配方及消耗因子。 |
| eden-nursery | literature | Eden Project《Growing Point plant nursery》，用热及苗圃输出去向。 https://www.edenproject.com/projects/nature-and-conservation/growing-point-plant-nursery | 养护替换与输送到多处展区和其他用途。不推定该温室所得份额或植株使用寿命。 |
| eden-envelope | literature | Eden Project《Architecture》，温室与围护装置说明。 https://www.edenproject.com/about-us/architecture | 供适用时记录资本清单的 ETFE 围护实案。无强制材质、数量或寿命。 |
| pef-physical-allocation | method_factor | 欧盟委员会建议 (EU) 2021/2279 修正合并文本，附件一 §4.5，PDF 第87–88页。 https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 优先拆分共用过程，对余下多受益用途使用有据物理关系分配。 |
