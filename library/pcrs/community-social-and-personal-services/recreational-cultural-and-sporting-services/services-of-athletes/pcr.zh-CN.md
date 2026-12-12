---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.services-of-athletes
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 自营运动员受约交付的竞技马拉松出场

## 1. 范围与适用性

个人运动员以自营身份，在有组织的公路马拉松中为明确的买方实际履行有偿出场约定。服务包含专属于履约的计划、准备及物流、纳入的技术检查、以竞赛者身份在官方比赛中实际出发，以及满足约定并经买方确认的竞技履约。授权代表可以代协商或归集支付，须识别实际提供服务者、付款方及承担履约责任的一方。领取雇佣薪金、受队伍雇用参赛或主办方雇员在职务内参赛均不适用。无合格出场约定、仅以获取奖金参赛也不在限定范围。[unsd-cpc-own-account-athlete, ottawa-elite-policy, wa-road-race-regulations]

Run Ottawa 2026年5月24日赛后报告证实精英马拉松实际举办，并链接 SportStats 的赛事145831。公开完赛、奖项及榜单支持真实赛事与成绩记录，不能独立确定运动员的自营身份或个人有偿出场合同。另有 Run Ottawa 公开精英政策，分列约定出场费、奖金、交通安排、未出发条件及某些取消补偿。其单独的精英参赛信息面向2027年赛事，不据两页反推2026年任一选手的合同或报销。留存的2022年世界田联标牌赛事规则提供历史合约、分别付款和技术安排的依据，适用规则及义务按所研究约定另核。[ottawa-2026-marathon, ottawa-actual-leaderboard, ottawa-result-definitions, ottawa-elite-policy, ottawa-elite-info, wa-road-race-regulations]

纳入运动员实际有据的准备与竞赛、实购或主办方供给的实物资源及其可归共用份额。普通个人锻炼、日常生活饮食与通勤、组委会道路和赛事运行、另售教练业务、可区分的赞助广告、媒体制作或宣传出席、奖金作为实物产出等不适用。必要技术会议和运动检查属于出场服务。组合合同含广告或媒体义务时，须逐项识别并实证分开清单或分割再比较。[ottawa-elite-info, wa-road-race-regulations, pef-physical-allocation]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.services-of-athletes |
| classification_refs | CPC 3.0 96610 运动员服务，较窄候选范围 |
| covered_products | 个体自营运动员为明确买方履行有偿约定的竞技公路马拉松出场 |
| excluded_products | 受雇参赛、单纯业余报名、仅奖金、独立教练及赛事推广运营、广告和赞助交付、自身训练、其他比赛距离及休闲健身 |
| representative_product | 实际竞赛并按约证实获准的一次已履行马拉松出场 |
| production_route | 核合同角色、专用准备和交通、正式竞赛实际出发、履行并核对条件及实物流、交付获确认结果 |
| market_state | 已实际出发且买方确认已履行竞技出场义务，并有相配交付证据 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为明确的官方公路马拉松提供一位自营运动员的一次已约定竞技出场 |
| How much | 一次实际履行且已获确认的竞技出场 |
| How well | 分别核自营服务方、约定出场费义务、实际出发和赛事裁定状态，以及买方按约确认竞技履约。合同要求完赛或达到其他赛况时须证实。 |
| How long or cycle | 从已能归属该约定的真实活动起，到竞技履行获确认且有关返程、设备与残余交接也完成后结案。按分配条件纳相关筹备和取消活动，付款日期另论。 |
| reference_flow_link | fulfilled_marathon_appearance |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 自营运动员已履行的竞技公路马拉松出场 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 运动员自营身份及买方, 约定出场与奖金广告分界, 赛事届次和竞技组别, 实际出发与最终参赛状态, 约定完赛或确认条件, 准备至结案期间, 实际行程方式和住宿, 训练与装备寿命归属, 失败或未结履约活动, 供方剩余物边界与不确定性 |

以主办正式出发记录、互证计时证据或足以证实同一人确有竞赛的官方成绩核实实际上赛道。发枪计时、芯片计时和报名表含义不同。报到未发（DNS）、邀请、名册、收费、已付的取消或延期报名均不计交付。已有参加但未完赛（DNF）只在证实实发、满足其他约定条件且买方确认履行该范围时纳入。取消资格、撤销及不明结果保留为未决或失败，除非实际适用规则下裁定状态和有据的合同接收足以证实符合条件。未交付事项实耗可独立追踪。一笔合格出场不因付款或名次记录增加为多次。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_fulfilled_appearance | fulfilled_marathon_appearance | 物品数量 | item | 按运动员、赛事届次及适用约定去重，核实发、买方确认、裁定及约定完赛。对账未发、未结与重复付款记录。 |
| measure_passenger_activity | air_passenger_service, rail_passenger_service | 运输周转量 | pkm | 按实际乘坐各段、舱位或车种及与数据集定义相符的有据距离计。若供方按实驶车辆量建模，须按实乘份额仅分一次并匹配单位与链路。 |
| measure_vehicle_activity | car_transfer_service | 长度 | km | 采用实际车辆各段实测或有据距离，匹配供方计量及实乘或专车状态。区分各方式，运输服务已含燃料时不重复。 |
| verify_rooms_and_training | hotel_room_service, indoor_facility_service, treadmill_grid | 按行列物品数量、时长或能量 | 按行列 item、h 或 kWh | 住宿一件为已供一间客房一夜，再按占用分。以小时记所声明设施实用。跑台与必要附属工况的实电量分支计。 |
| distinguish_material_quantities | training_shoe_asset, competition_shoe_asset, competition_singlet_asset, supplied_energy_gel, exercise_mains_water, bottled_drinking_water, collected_gel_wrapper, retired_shoe_waste | 按行列件数、体积或质量 | 按行列 item、L 或 kg | 鞋每可识别一双为一件，无用量记录不能按持有时长代替使用寿命。按各行实际基准记净体积、实收未用实用和可核残余去处。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 有明确自营运动员和买方，书面或可核的竞技出场条件、赛事届次和约定义务 |
| starting_condition_role | 适用协议确定竞技服务范围，不能独立证明实际竞赛和已履约。 |
| product_classification_scope | 自营个人运动员在竞技公路马拉松提供有偿约定出场 |
| recursive_input_rule | 实际可归属的赛前、装备、补给和物流及各供方过程按已核驱动量各计一次。运动员活动与赛会组织和另购广告分开。 |
| upstream_dataset_requirement | 实际路线、方式舱位、占用、住宿训练供应功能、区域实测电力、具体设备范围和寿命、产品组分包装和废物接收路径 |
| disclosure | 标明自营、雇用或代理的证据，合同、实际比赛和确认，财务角色、运动员或主办方实际供给、取消与资源范围及流身份缺失。 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| boundary_operator | arrange_and_travel, fulfilled_marathon_appearance | 对服务合同当事人及履约责任、自营经营或服务凭据、主办方与代理支付职责的互证确认。排除作为雇员为雇主执行业务的参赛。核俱乐部或中介分别是雇主、买家、代理或报销处理方。付款、赛事证件或赞助不能独立证明自营。 | unsd-cpc-own-account-athlete, ottawa-elite-policy, wa-road-race-regulations |
| boundary_financial_records | arrange_and_travel, reconcile_appearance | 分别核出场费约定、奖项、成绩奖励和费用报销，适用时核协议与后续实付或应付未付。各财务交易不作物理物流。实物供应按实际交接计。 | ottawa-elite-policy, ottawa-elite-info, wa-road-race-regulations |
| boundary_preparation | prepare_to_race, arrange_and_travel | 从有明确约定关系的实做活动起。区分专用训练检查、交通、物资和日常健身、私人绕路、独立教练及商业工作。仅专为该运动员履约购买的教练投入可按独立服务范围关联。 | ottawa-elite-info, wa-road-race-regulations, pef-physical-allocation |
| boundary_fulfilment | race_and_consume, reconcile_appearance, fulfilled_marathon_appearance | 要实际竞技出发及买方已确认的体育履约。覆盖相关返程、器材及废物交接至结案。比赛状态、履约确认及付款分别查证。赛会主办系统、后来宣传、未发及取消赛事费用不计产出。 | ottawa-2026-marathon, ottawa-actual-leaderboard, ottawa-result-definitions, ottawa-elite-policy |
| boundary_shared_supplies | arrange_and_travel, prepare_to_race, race_and_consume | 关联实际交通、临时住宿及训练设施包或分解后的不重叠分项。纳经证的主办方代供住宿或用品的实物份额。普通赛事基础设施和无关运动员业务边界外。 | ottawa-elite-policy, wa-road-race-regulations, pef-physical-allocation |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `arrange_and_travel` | 核约定职责与专用赛务交通 | required | 分别核实际经营角色及交付，记录约定所致实际交通、住宿和管理。 | 约定准备与物流 | 每参考流 |
| `prepare_to_race` | 开展可归属的竞赛准备 | required | 记录服务此出场的赛前训练及就绪实做，分开日常和其他商业活动。 | 竞技准备 | 每参考流 |
| `race_and_consume` | 交付约定竞技表现 | required | 核实已出发、马拉松类别、裁定及经确认实际履约，归相关赛具和补给。 | 参考运动员服务 | 每参考流 |
| `reconcile_appearance` | 核验交付与终末物料职责 | required | 经核实出场与相关返程、残余交接对账结案。后续财务及他项产品分开。 | 履约接收及真实废物路径 | 每参考流 |

下列卡片列出代表交换。仅按实际发生的条件采用各行，并按来源和流向确认实际单一交换。

### 过程：核约定职责与专用赛务交通（`arrange_and_travel`）

#### 输入

##### 产品流

###### 运动员专项备赛协调用到场电网电力（`admin_grid`）

显著时计专属与主办对接文书及协调电耗，隔离通用教练、营销及独立购买记录和平台。

- 选定流：运动员专项备赛协调用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_admin 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_admin`

###### 运动员定期航班客运（`air_passenger_service`）

仅实乘段计，匹配线路、舱位和单位。记入界去回及改道。按研究范围分同行人、单运货物及无关旅程。已计供方服务不叠通用燃料因子。

- 选定流：运动员定期航班客运
- 流属性/单位：客运周转量 / pkm
- 数量规则：依据 cp_air 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_air`
- 来源：`ottawa-elite-policy`; `wa-road-race-regulations`

###### 运动员铁路客运（`rail_passenger_service`）

仅实乘列车段，资料核路由及适用坐席和单位。以航班替代的未乘火车不列铁路服务。

- 选定流：运动员铁路客运
- 流属性/单位：客运周转量 / pkm
- 数量规则：依据 cp_rail 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_rail`
- 来源：`ottawa-elite-policy`

###### 以车公里计的运动员外购汽车接送服务（`car_transfer_service`）

以供方凭据计实驶接送距离和合格乘员或专车份额。其他交通基准适用时另用相符实际方式单一交换。车辆已按乘员分摊后不在已分人公里数据集重分。

- 选定流：以车公里计的运动员外购汽车接送服务
- 流属性/单位：长度 / km
- 数量规则：依据 cp_car 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_car`
- 来源：`ottawa-elite-policy`; `pef-physical-allocation`

###### 服务运动员的酒店住宿（`hotel_room_service`）

一件指分配前一间客房一夜。仅实际使用的合格住宿，含核实主办代供。共享客房向实际使用人仅分一次。洗衣早餐等只有未含在关联住宿服务时另列。

- 选定流：服务运动员的酒店住宿
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_hotel 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_hotel`
- 来源：`ottawa-elite-policy`; `ottawa-elite-info`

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

### 过程：开展可归属的竞赛准备（`prepare_to_race`）

#### 输入

##### 产品流

###### 为履约使用的外购室内训练设施准入（`indoor_facility_service`）

仅可证与履约有关的训练设施及实际占用保障时间，记录供方所含设备。已购场地与另测另购设备或公用能源不得交叉。

- 选定流：为履约使用的外购室内训练设施准入
- 流属性/单位：持续时间 / h
- 数量规则：依据 cp_gym 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_gym`
- 来源：`pef-physical-allocation`

###### 拆分核算的赛前跑台用到场电网电力（`treadmill_grid`）

仅为该履约使用且有独立实测跑台使用与待机时计。分训练机和适用充电及场地套餐。室外跑步不折算电量。

- 选定流：拆分核算的赛前跑台用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_treadmill 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_treadmill`
- 来源：`pef-physical-allocation`

###### 履约训练用跑鞋一双（`training_shoe_asset`）

按实际鞋对及有据训练工况计跑步里程或同口径其他使用基准。同鞋训练及比赛按不同实际场次共用一个寿命分母，不重复。不可虚设寿命、里程或内含量。

- 选定流：履约训练用跑鞋一双
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_training_shoes 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_training_shoes`
- 来源：`wa-road-race-regulations`; `pef-physical-allocation`

###### 运动员可归备赛用可饮用市政供水（`exercise_mains_water`）

归属成立时计入界训练实际补水和相关装置市供净量，分包装饮料和日常生活用水。重要存留和排水按实分路。

- 选定流：运动员可归备赛用可饮用市政供水
- 流属性/单位：体积 / L
- 数量规则：依据 cp_mains_water 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_mains_water`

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

### 过程：交付约定竞技表现（`race_and_consume`）

#### 输入

##### 产品流

###### 受约马拉松竞赛用跑鞋一双（`competition_shoe_asset`）

以实际鞋对及明确竞赛、入界热身里程计。对同鞋计造成磨损的各营业与非营业实用。制造、维保及退役与关联单件数据集核齐。

- 选定流：受约马拉松竞赛用跑鞋一双
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_competition_shoes 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_competition_shoes`
- 来源：`wa-road-race-regulations`; `pef-physical-allocation`

###### 竞技出场用可复用跑步背心（`competition_singlet_asset`）

记实用背心及其按实际有据穿着次数或含洗护的使用寿命划分的履约份额。分离独立约定赞助展示，洗护分项有实际且重要时只计一次。

- 选定流：竞技出场用可复用跑步背心
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_singlet 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_singlet`
- 来源：`wa-road-race-regulations`; `pef-physical-allocation`

###### 供马拉松运动员的包装碳水凝胶（`supplied_energy_gel`）

实际为竞技出场领用时用。记净内容物、实际包装、实用及留存弃置量和运动员或主办方来源。其他实供食品和补剂按品种另立实证流。

- 选定流：供马拉松运动员的包装碳水凝胶
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_gel 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_gel`
- 来源：`wa-road-race-regulations`

###### 竞技出场用包装饮用水（`bottled_drinking_water`）

核实际交接、使用量及退回或专属残余，按实际容器和供水范围接过程。水站公共容器供给时据物理量分运动员份额，改用适用流。

- 选定流：竞技出场用包装饮用水
- 流属性/单位：体积 / L
- 数量规则：依据 cp_bottle 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_bottle`
- 来源：`wa-road-race-regulations`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

###### 自营运动员已履行的竞技公路马拉松出场（`fulfilled_marathon_appearance`）

一次实际出发且竞技约定获确认的已履行服务。核实际自营服务方、官方成绩状态与确认凭证。买方费用、名册、奖金及已付取消均不足。

- 选定流：自营运动员已履行的竞技公路马拉松出场
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_appearance`
- 来源：`unsd-cpc-own-account-athlete`; `ottawa-elite-policy`; `ottawa-2026-marathon`; `ottawa-result-definitions`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：核验交付与终末物料职责（`reconcile_appearance`）

#### 输入

##### 产品流

###### 运动员出场履约和结案文档用到场电网电力（`closeout_grid`）

计独立成绩证据及主办确认等实际归属工作与结案期记录。分日常财务健身、独立赛后商业联系，去主办方计时电力。

- 选定流：运动员出场履约和结案文档用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_closure 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_closure`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

###### 运动员归属用凝胶软包装废物（`collected_gel_wrapper`）

仅按已核实际分收的包装净重和接收人。若已入会场联合收运，核实际份额和路径按对应物理废物流计一次。无据不默认乱弃。

- 选定流：运动员归属用凝胶软包装废物
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_gel_waste 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_gel_waste`
- 来源：`wa-road-race-regulations`; `pef-physical-allocation`

###### 交至已核废物处理方的废跑鞋（`retired_shoe_waste`）

追踪实退役及接收方，按该鞋归属的实际使用寿命份额与上游一致。区分捐赠和继续使用或转售与废弃交接。末场不承担全处置，复用不默认抵扣。

- 选定流：交至已核废物处理方的废跑鞋
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_shoe_waste 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_shoe_waste`
- 来源：`pef-physical-allocation`

###### 可归运动员的单独收集废 PET 饮水瓶（`collected_pet_bottle`）

仅核容器为 PET 且实分流时纳入。实收质量及接收机构须与供包装核对，不默认回收或全部收集，不同材质瓶盖不混入该流。

- 选定流：可归运动员的单独收集废 PET 饮水瓶
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_bottle_waste 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_bottle_waste`
- 来源：`pef-physical-allocation`

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

## 7. 分配与多功能性

| rule_id | applies_to | 规则 | 证据 | source_ids |
| --- | --- | --- | --- | --- |
| subdivide_roles_and_purposes | arrange_and_travel, prepare_to_race, race_and_consume, reconcile_appearance | 先细分运动员履约、赞助产出、日常健身和其他赛事，再按已记录的专属工作直接归属。买方供应或报销的实物活动如确为本约服务则只归一次，付款者不决定归属。独立组委职能及无关行程另列。 | 合同分项、装备发放和受益记录、实际计划及执行、实际行程和经核职责 | ottawa-elite-info, ottawa-elite-policy, wa-road-race-regulations, pef-physical-allocation |
| allocate_shared_travel | air_passenger_service, rail_passenger_service, car_transfer_service, hotel_room_service | 先按实旅段及住宿日期拆多用途行程。额外段落或住宿夜归触发其使用的实际用途，确实共用的部分按占用或实际用途等物理驱动，以正值全用途总量分割。供方数据集为人公里时直接用实乘人距。若计车辆或客房服务才按全部实际受益方分车或房活动。实际空移、租用待机和额外行程按真实触发及已含服务记。 | 票据及实乘、线路舱位、全乘员或入住和合格用途、合同范围及分摊对账 | ottawa-elite-policy, pef-physical-allocation |
| allocate_preparation | indoor_facility_service, treadmill_grid, training_shoe_asset, exercise_mains_water | 先用所研究履约有记录的专属训练。若实物准备可证为多个后续约定共同服务，选实际相关等效工况除以同单位所有适用及其他用途总量，验证是否确为该赛事提供支持。分别披露普通日常训练和未支持的赛事份额。训练计划名、费用或完赛成绩不能独立证明责任。 | 训练计划及实用日志、目标赛事及目的明确、服装及器材和供应记录、经总量校验的估计份额 | wa-road-race-regulations, pef-physical-allocation |
| allocate_wear_and_support | competition_shoe_asset, competition_singlet_asset, supplied_energy_gel, bottled_drinking_water, retired_shoe_waste | 追踪实际自有和供给的各物件及使用。实际消耗或专用废弃物经存量对账归合格用途。复用物资在一个寿命口径下区分实际竞技、训练、广告及其他用途。退役按该件实用份额及收运/处理范围一致。 | 批次、发放方、状况和使用记录、寿命资料及去向接收 | wa-road-race-regulations, pef-physical-allocation |
| allocate_failed_and_pending | arrange_and_travel, prepare_to_race, reconcile_appearance, fulfilled_marathon_appearance | 改期或取消约定的实交通等活动仍记录，即使已经付款报销。未结及独立失败项单列。共享准备、替代作业和取消段只有实证关联到同一已交付服务才归该出场。无核实交付的研究组不算单次出场结果。 | 实执行行程、供给、取消和范围变化，履约确认及已结归因 | ottawa-elite-policy, pef-physical-allocation |

## 8. 前景数据采集、计算和质量规则

用赛事届次、约定与运动员经营记录关联实发、按约履行及实物交接。核买方独立确认，并针对承诺的完赛或赛况另核。面向外部只报告必要发布资料。真实受益活动与财务结算分别核查，区分实证零、缺失及边界外。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_admin` | `arrange_and_travel` | 运动员专项备赛协调用到场电网电力 | 自营组织用电记录 | 活动键、仪表或设备、准备时段、电量及其他房间和共用活动 | 实际计专项工作，家庭办公共用据有证实设备或使用归。数字供方不重入电表边界。 | kWh | 每可归时段 | 实际专属筹办和沟通 | 声明的运动员实际工作点 | 每参考流 | 计量设备和时段划分质量记录 |
| `cp_air` | `arrange_and_travel` | 运动员定期航班客运 | 交通预订及实乘资料 | 机场及实乘段、乘员舱位、实距及票务覆盖证据 | 确认乘行、替代和返程。匹配供方距离定义，缺实航迹距离时披露代理。 | pkm | 逐实乘航段 | 去程、实改道及应归返程 | 所用机场对和舱位 | 每参考流 | 实飞凭据、分配及行李范围 |
| `cp_rail` | `arrange_and_travel` | 运动员铁路客运 | 铁路行程及实乘凭证 | 乘员键、车站、承运方、票种和有据距离 | 按确认基准记实乘区段及适用接续，去已取消替代和私人段。 | pkm | 每实乘段 | 专项行程及归属返程 | 声明路线实际铁路 | 每参考流 | 实乘验证及同口径距离资料 |
| `cp_car` | `arrange_and_travel` | 以车公里计的运动员外购汽车接送服务 | 汽车运输及乘员台账 | 逐车程实际公里、乘员及职责、承运计量和凭据 | 核实车实表、路线单或已核可用地图以及实际乘员。真实共乘才分，核等候及空返范围。 | km | 每车旅段 | 实际出场交通供给及返还 | 接驳、本地及其他适用汽车段 | 每参考流 | 供应基准、实乘、容量和不重复燃料链接 |
| `cp_hotel` | `arrange_and_travel` | 服务运动员的酒店住宿 | 住宿及实际占用记录 | 住所及房型、到离、实际夜数、私人部分、同住及已含服务 | 客房夜与实用及入界日程对账，分同住用途、未含餐洗及私人延住。 | item | 每实际房晚 | 从合格入住至合格退房 | 指定住宿客房及约定 | 每参考流 | 住所凭据、实住资料及附属范围 |
| `cp_gym` | `prepare_to_race` | 为履约使用的外购室内训练设施准入 | 训练设施准入及工况账 | 设施合同范围、实际时长、配套设备、共用时段、责任和服务身份 | 关联实际出席占用与入界训练计划，记专用就绪实耗及不重叠用量。会费不能推使用。 | h | 按实占或实供工况窗 | 竞赛相关训练和入界热身 | 实供设施及用途 | 每参考流 | 经核出席和实供功能范围 |
| `cp_treadmill` | `prepare_to_race` | 拆分核算的赛前跑台用到场电网电力 | 专用跑台用电台账 | 插座表和跑台、训练标识、设备分界、电量及时长 | 计归属准备、活动待机的实耗，去已按同活动关联的供应或会所总能耗。 | kWh | 逐训练场次或仪表窗 | 独立入界训练 | 室内跑台及关联分支 | 每参考流 | 校准电量与同期使用资料 |
| `cp_training_shoes` | `prepare_to_race` | 履约训练用跑鞋一双 | 训练鞋对使用及技术记录 | 鞋对编号、品型、替换、适用及全使用里程或有据时间、支持寿命 | 实际训练场次与唯一鞋对及时间表关联，寿命用跟踪里程状态或相关等效有据值，同鞋赛用只按非重叠场次计。 | item | 每次实际穿着及寿命更新 | 履约训练和全使用寿命含其他活动 | 运动员实用鞋对 | 每参考流 | 核鞋日志、状态及有据全使用分母 |
| `cp_mains_water` | `prepare_to_race` | 运动员可归备赛用可饮用市政供水 | 补水发放或体积账 | 水源类型、发放或实用合格体积、共用存量、装置及去向 | 计实际灌装或供水责任及适用未发共用损耗，分瓶水与其他接收人。 | L | 每领用或训练 | 实际归属准备 | 相符水源、龙头或存储 | 每参考流 | 核市供属性、体积基准和排水损失记录 |
| `cp_competition_shoes` | `race_and_consume` | 受约马拉松竞赛用跑鞋一双 | 竞赛鞋对工况台账 | 鞋对及寿命、入界热身竞赛实际里程、其他使用及状况 | 竞赛核所穿鞋对和实际工况。交叉核训练或练习实用不重复，保持同一寿命与终末。 | item | 每赛及实际热身段 | 归属热身竞赛及经核全寿命 | 经核实际鞋对或材料规格 | 每参考流 | 实用装备、磨损口径和退役仅一次 |
| `cp_singlet` | `race_and_consume` | 竞技出场用可复用跑步背心 | 赛服穿用、养护及更换账 | 服装身份材质、使用序次或时间、洗护和有据寿命 | 采实际运动员用途，划出另售宣传，按有支撑的穿用寿命。实际清洗或更换在已核范围中一次。 | item | 逐用洗和更换复核 | 各用途服装实况 | 已识别竞技出场用服装 | 每参考流 | 出库或自带证明、用洗记录及去重 |
| `cp_gel` | `race_and_consume` | 供马拉松运动员的包装碳水凝胶 | 赛中补给发用记录 | 实际货品和净含量、包装、发放方、发用返或弃量 | 核实领用凝胶净量及存量，关联包装责任，分可回用餐具和其他食品。 | kg | 按逐发放件或净合计 | 赛时实际补给及回收返还 | 竞技履约及相关补给点 | 每参考流 | 供货及自带发放证据、处理平衡 |
| `cp_bottle` | `race_and_consume` | 竞技出场用包装饮用水 | 包装饮水领用记录 | 水类、净体积、供方、赛会交接、包装及未用量 | 量该品类实际发放和领取净体积。核排水和包装是否分收或会场共有，不能归全场供水。 | L | 每实际发放批 | 赛时保障至已核处置 | 运动员专用及适用补给点 | 每参考流 | 包装及体积和供应或去向凭单 |
| `cp_appearance` | `race_and_consume` | 自营运动员已履行的竞技公路马拉松出场 | 自营、履约确认及赛事记录 | 分别记录供方买方、合同及出场费证据、届次、实发、裁定、确认及结案日期 | 关联已核自营运动员及实发、裁定与按约完成确认，另记取消、履约失败和未结记录。 | item | 每约定并于结案对账 | 归属准备至竞技确认及物理结案 | 运动员经营记录及买方主办凭据 | 每参考流 | 独立实际开赛或官方证据、角色、合同及竞技确认 |
| `cp_closure` | `reconcile_appearance` | 运动员出场履约和结案文档用到场电网电力 | 成绩交接及结案电量记录 | 使用设备和仪表、过程和批准时间、活动及其他工作 | 计为赛果和买方收件确认等活动实测，分隔以后财务、私人和广告工作。 | kWh | 每实际结案和可归支持活动 | 真实凭据交付至结案 | 运动员指定工作点及交付流程 | 每参考流 | 设备实耗、确认时间及范围分割 |
| `cp_gel_waste` | `reconcile_appearance` | 运动员归属用凝胶软包装废物 | 废包装收集及去向记录 | 包装材质质量、场地或自带回、分类范围及实际接收方 | 去皮量实分收质量及核处理方。混收按实际另列并去主办方重复处理。 | kg | 每经核交付事件 | 实际服务及相关废包装转交 | 已知赛道收集或有记录外运地 | 每参考流 | 实转接收、身份及包装对账 |
| `cp_shoe_waste` | `reconcile_appearance` | 交至已核废物处理方的废跑鞋 | 装备退役及处置记录 | 鞋对退出日、实质量、处置类型、处理方及关联寿命份额 | 独立建模时按实报废及同寿命份额归属。留存捐赠续用分列库存或调拨。 | kg | 每实际报废事件 | 核退役用于实际寿命分担 | 实际收鞋废物处理方 | 每参考流 | 接收凭证和全寿命去重 |
| `cp_bottle_waste` | `reconcile_appearance` | 可归运动员的单独收集废 PET 饮水瓶 | PET收集与重量记录 | 核PET空瓶、去皮净量、分出瓶盖和终点 | 追踪实收空瓶，不假定全返回。实际处理一次，已含供方处置不重列。 | kg | 逐实收及移交 | 实际入界赛用至收整转交 | 指定实有PET分收流 | 每参考流 | 实证材质、称重及去向 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calculate_delivered_count | fulfilled_marathon_appearance | N 为自营角色、实际出发及履约确认均经核实且按运动员、届次及覆盖出场键去重的合格个数，要求 N 大于零。付款、名次或奖项、已付取消、未证实按约履行的出发均不计。 | 身份职责、竞技出场费约定、比赛来源记录及受领确认 | 正值已交付出场个数，或无归一结果 | unsd-cpc-own-account-athlete, ottawa-elite-policy, ottawa-2026-marathon, ottawa-result-definitions |
| normalize_closed_service | 所有清单行 | 单笔已结或同类已结出场组的各笔单独可归实量除以 N。计实际直接适用、物理份额及已证相关替代活动。无关取消及未结项未产生交付，保持单列披露。比较前另披露归属不确定性和实际作废活动。 | 已归及未匹配实物记录、结案期间及 N | 每次经确认出场的各实际交换量 | pef-physical-allocation |
| compute_modes_and_nights | air_passenger_service, rail_passenger_service, car_transfer_service, hotel_room_service | 依人公里数据集，逐段经核实距乘可归本出场的乘员份额后求和。以车公里计汽车接送时，逐同口径路段的距离乘实证运动员车辆份额后累加。各客房夜乘适用入住工况除以实际正值全用途入住工况，再求和。排除未用预约、私留行程和已关联供方能水的重复。 | 实乘实旅、距离基准、实际乘住人员或占用、打包范围 | 分交通方式活动量和可归客房夜 | ottawa-elite-policy, pef-physical-allocation |
| reconcile_duty_pools | admin_grid, indoor_facility_service, treadmill_grid, closeout_grid | 从同期实测或实供总量扣不重叠的直归及排除量。可分共同量乘有实际关联的活动量除以采用同驱动的正值全受益方总工况。保留未配及欠记录量。所关联场地服务已含电时，不再计同一供应电量。 | 电表及运营窗、场地分组、供方清单链接和设备范围、各使用方实量 | 核对前景工作、电量及真实供应功能的分别归属 | pef-physical-allocation |
| share_actual_asset_life | training_shoe_asset, competition_shoe_asset, competition_singlet_asset, retired_shoe_waste | 实际资产件数或单独证实的退役清单量乘不重叠适用使用合计除以同资产有据正值全寿命用量。鞋用实测里程或已支持的等效工况，服装用穿用次或有据工况。同鞋赛训合用须按全寿命共同对账，也计入其他真实用途，制造全量不能两计。 | 实际鞋对和衣件使用、技术寿命或退役证据、各用途归属及同口径单位 | 分别归属的设备量及未含供方的实际废物流 | wa-road-race-regulations, pef-physical-allocation |
| reconcile_supplies_and_waste | exercise_mains_water, supplied_energy_gel, bottled_drinking_water, collected_gel_wrapper, collected_pet_bottle, retired_shoe_waste | 期开实物加实际领用与实用、归还或保留、实际弃物和收集量对账。净内容物与包装按本项单位核实。实际有重要排水或混合残余及对应处理时另列，并去赛会和供方处理重计。去向以凭证核定，无默认处置率。 | 实发、来源、体积或质量，废物或归还存量及接收凭证 | 归一前物料平衡和各实证归属流向 | wa-road-race-regulations, pef-physical-allocation |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| quality_contract_and_employment | 实际服务方与适用协议 | 识别自营执行者、买方、可能的雇主或代理。分核合同、实付或应付约定对价和不同补偿。私有原始记录在可授权环境保留，不公开姓名、私有记录或谈定款项。 | 服务约定及范围、责任证明和独立对应的报酬凭据 |
| quality_delivery | 正式出发和竞技实际履约 | 区分实发、官方状态、捆绑竞技条件、必要技术会议或义务以及独立的已受领证据。公开完赛能证实实际参赛但不证明合同。 | 主办赛事及计时记录、核对凭证、履约接收或等效证明及要求 |
| quality_resource_attribution | 交通住宿、训练及设备损耗 | 保有真实旅程、方式乘员供方及房间份额、时间与可比活动基准、独立支持目的、结算覆盖与资产寿命假设及不确定性。 | 实乘和占用、仪表或供方记录、使用职责及实负荷驱动、设备日志和公告 |
| quality_supply_and_residual | 供应实物和废物流 | 标明实量依据、测量或有据代理、实证零、缺失替代或出界。核实实收实用实废和接收方。供给组合或物料匹配不明时明确列项。 | 物料称重、发放及接收凭据、领用及交接时间和缺项 |

## 9. 验证规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| verify_independent_provider | arrange_and_travel, fulfilled_marathon_appearance | 必须有已核自营责任及竞技出场约定，明确买方、雇主或代理的身份，区分出场义务与参赛资格。仅从公开奖金、成绩及赞助标识推自营与报酬须拒。 | unsd-cpc-own-account-athlete, ottawa-elite-policy, ottawa-elite-info, wa-road-race-regulations |
| verify_actual_performance | race_and_consume, fulfilled_marathon_appearance | 核真实出发及官方状态、具体接收条件与已确认竞技履约。DNS 和已付取消都不计。未完赛、DQ或退出等须有适用履约条件、核实发状态及买方确认对应入界义务才计。实际出发、邀请、奖金或付款不能替代所要求的完赛。 | ottawa-2026-marathon, ottawa-actual-leaderboard, ottawa-result-definitions, ottawa-elite-policy |
| verify_trip_and_stock | arrange_and_travel, prepare_to_race, race_and_consume | 追实路线及必要辅助，共用驱动及范围，核供方套餐和分项的清单覆盖；检查器材、补给、费用和实物分界及实际废物交接。未核使用、未知量和寿命保留缺项。 | ottawa-elite-policy, wa-road-race-regulations, pef-physical-allocation |
| verify_closure_and_comparability | reconcile_appearance, closeout_grid | 结案须竞技履行已获确认且可归返程、装备与残余交接均完毕。竞技承诺、赛事类别和接收质量、交通训练及分配装备工况范围相容才比较。后来独立广告、协商和财务活动另列。 | ottawa-elite-info, ottawa-elite-policy, pef-physical-allocation |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 自营运动员受约竞技公路马拉松出场及运动员侧物理活动 |
| downstream_use | 为明确赛事归属单独已核实运动员竞技服务，或同类实际已确认出场比较 |
| allowed_use | 有已核独立执行者和竞技约定、实际交付以及资源影响边界匹配 |
| excluded_use | 奖金机会、整场运营、仅私人训练、受雇参赛、教练或赞助服务 |
| required_metadata | 角色合同及确认范围、赛事和实发、体育内容、相关行程、供方范围与寿命存量废物记录 |
| required_quality_disclosure | 未发未完被取消资格及候选取消情况、实际履约和缺项、资源分摊、出行住宿不确定性、寿命及复用 |
| update_trigger | 经营和竞技角色、确认与完赛条件、实际路线或教练和物资装备、关键原始记录变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-own-account-athlete | official_guidance | 联合国统计司《CPC 3.0解释性说明》，2025年6月30日，PDF 第528页（96610及96511–96512）。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 自营个人运动员服务，区别赛事组织或推广。 |
| ottawa-elite-policy | literature | Run Ottawa《Elite Athlete Policy & Guidelines》，交通预定和付款、住宿及出场费支付。 https://www.runottawa.ca/torw/runners/pro-policies/ | 真实公开规则将约定出场费、开支报销、奖金、DNS及取消规则分开，也涉及实际可能同住的住宿服务。 |
| ottawa-elite-info | literature | Run Ottawa《Elite Athlete Information: Tamarack Ottawa International Marathon》，2027届，预期及住宿。 https://www.runottawa.ca/elite-athlete-information-ottawa-marathon/ | 竞技主目的与技术会议、媒体及赞助义务有别，涉及交通住宿。不代表 2026 年特定选手已签合同。 |
| wa-road-race-regulations | standard | 世界田联《Label Road Races Regulations》，2022年8月历史版，PDF 第9页 §§6.4–6.5 与第12页 §§12.3–12.5。 https://worldathletics.org/download/download?filename=f6ed5a55-d8b5-44d3-a6a9-1333a0390536.pdf&urlslug=C1.6+-+Label+Road+Race+Regulations | 书面出场约定区别报销及奖金；有关参赛装备、技术检查和运动员补给。历史规则，无个人约定和清单实量。 |
| ottawa-2026-marathon | literature | Run Ottawa 2026年5月24日官方赛后文及“Results”。 https://www.runottawa.ca/news-item/cheboi-and-aregawi-take-top-prize-in-the-2026-ottawa-international-marathon/ | 实际举行竞技马拉松，成绩或获奖不能证明私人合同和出场费发生。 |
| ottawa-result-definitions | literature | Run Ottawa《Results》，可检索成绩及起终点计时定义。 https://www.runottawa.ca/torw/races/results/ | 组委区分发枪时间与芯片成绩，公开榜单之外未完赛的实际状态须更具体的官方计时或互证。 |
| ottawa-actual-leaderboard | literature | SportStats，主办方直链 2026 马拉松成绩，赛事145831。 https://sportstats.one/event/ottawa-race-weekend/leaderboard/145831 | 核真实赛事成绩源的来源，PCR未采个人、数量及费用。 |
| pef-physical-allocation | method_factor | 欧盟委员会建议(EU)2021/2279 修正合并文本，附件一§4.5，PDF 第87–88页。 https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 先拆分，共享用正的物理依据并保持系统边界及实物供给一致。 |
