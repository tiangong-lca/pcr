---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.nature-reserve-services-including-wildlife-preservation-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 自然保护地标记步道管理与日间步行参访

## 1. 范围与适用性

适用于指定自然保护区、国家公园或自然公园内，一处已声明有标记的步道或相连步行路线所提供的一次实际日间步行参访。保护地运营方或有记录的受托方维持步道、管理开放访问与封闭，提供包括监测、标识、维护及步道设施运营的归属访客支持。一人实际获得声明的合格步行访问并结束此次参访，即完成一件，可回到原入口或由另一获准出口离开。折返须实际走过声明的合格路段，且所声明服务允许该到访长度，才计一件。不设固定徒步距离。

产出为保护地访问运营服务。合格访客虽由另外采购的导游陪同，仍可计运营方提供的独立访问服务。排除导游合同、机动观光和接驳车票、骑乘或骑行、付费活动、过夜露营及无关保藏、历史修复或野生动物项目。共用实物支撑须有依据地分摊。只有公园门口计数、通行证、预约、路标照片、计数器事件或时长估计不足以认定合格参访。 (unsd-nature-reserve, nps-bright-angel, nps-corridor-maintenance)

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.nature-reserve-services-including-wildlife-preservation-services |
| classification_refs | CPC 3.0 `96422` 自然保护区服务（含野生动物保护服务，范围较窄）。 |
| covered_products | 运营方提供的开放标记保护地路线日间步行参访，含归属养护。 |
| excluded_products | 独立向导、车辆观光、体育赛事、无关生态或遗产修复、取得保护地土地或野生动物、露营或仅签发访问资格。 |
| representative_product | 在管理方维护并运营沿途设施的有标记步道上开展的一次实际日间步行访问。 |
| production_route | 检查及维护路线与设施，管理获准访问，提供步行支撑，采集计量的进入或通行数据并在核对记录后闭合参访。 |
| market_state | 在声明路线及服务组中已完成实际访客服务，不受免费或收费影响。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一人在一处指定保护地一次到访中实际使用获准的日间步道步行服务。 |
| How much | 一个已完成的合格到访。同次到访重复通过一处传感器及多处传感器或相连子路段，不增加产出。 |
| How well | 所声明标记路段按运营方实际条件开放，有进入或通行记录可证参访，所声明必要访客支撑实际可用。记录支持的折返选项或穿行路线及局部封闭。 |
| How long or cycle | 自实际从获准的范围内入口开始合格步行起，至同日日间步行结束并离开范围内路线。连续参访中的另一出口不增加计数。例行巡检、整备、当日复位及实测闭路养护归到所支持的运营报告组。 |
| reference_flow_link | `completed_trail_walk` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的受管理自然保护地标记步道日间步行参访 |
| 参考流属性 | 件数（01846770-4cfe-4a25-8ad9-919d8d378345） |
| 参考单位组 | 件数单位组（5beb6eed-33a9-47b8-9ede-1dfe8f679159） |
| 参考单位 | 件 |
| 必需限定信息 | 保护地及实际管理单位; 声明步道及地图所示路线或路段边界; 获准进出口及折返条件; 开放和封闭时段与实际步道状况; 计数设备假设、人工核验及单次到访去重; 活动方式、共同使用者及实测用量或时长; 设施服务、本地期间及排除项。 |

爽约、封闭导致未获得任何合格访问、仅使用入口设施、工作人员巡查、非人为传感器事件和越出声明路线的活动，合格参访计零。各日记录与实物清单采用同一路线及本地运营范围。到访时长、距离及路线强度保留为可比性限定项或有据的活动驱动。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_visits | 参考参访与计数观测 | 件数 | 件 | 按声明端点记录已去重的合格到访。原始过点、实际合格过点、同时在场人数及记录的日间参访分开计。 |
| m_time | 参访停留及步道使用 | 每次实际到访的时长或距离 | h 或 km，分别计 | 采用有记录的实际历时和行走路段。静止停留读数或分时客流图不足以单独推断个人时长。有依据作物理驱动时才用人小时或人公里。 |
| m_utilities | 步道公共事业、填筑物料及废物 | 按交换分列能量、体积或质量 | 按交换分列 kWh、m³ 或 kg | 各采购能源载体、供水、骨料及废物类型分别计量。仅必要时按 1 kWh = 3.6 MJ 换算。实测新补材料及实际清运材料，不将天然步道表面当成采购库存。 |
| m_assets | 可复用设施及访客计数器 | 件数 | 归属件当量 | 记录实物资产整件数，按真实全寿命使用者分摊有效服务。实际采购货运按实有运输方式单列归属 t·km。 |
| m_trail_land | `marked_trail_occupation` 及场地状况指标 | 占用用面积时间，长度、面积及状态指标分开 | 占用用 m2-year，另适用 m、m2、覆盖率百分比或每实测公里分支数 | 按土地覆盖类型测绘踏面实际占地及其时间。宽度和下切深度计 m，单测受扰地面计 m2，覆盖率按同一样方基准计量，非正式路径按条数或实测公里计。步道踩踏和邻近生境观测与已养护踏面占用分列。仅相容可归属面积时间计入土地占用交换。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 指定保护地或自然地内所声明的受管护标记路线，有管理方确认可用的出入口或路段、支撑步道设施及可论证访客观测边界。 |
| starting_condition_role | 既有保护地及步道条件，为本访问服务运营前提。 |
| product_classification_scope | CPC 96422 范围内受管理的步行访问及路线养护。 |
| recursive_input_rule | 将实测资源与归属步道基础设施寿命份额连接至技术匹配的上游及处置过程，各计一次。 |
| upstream_dataset_requirement | 匹配实供公共事业及维修材料、场址与设施管理覆盖、物料采购及运输方式、资本更新与处置途径。 |
| disclosure | 以图示交代物理范围、封闭段、出入口、表计和观测点、公共设施及其他用户种类。分别报告缺失、未匹配或失败观测。 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| b_operate | 访问及支撑运营 | 纳入访问点运营、实际巡查或授权及监测、提示或标识、休息处、步道卫生间、实供饮水及清洁，含工作人员场所的归属共用份额。自支持本路线访问的整备起计。合格访问完成时该次参访闭合。实际步道收尾、归属备勤及后续例行养护归至受支持运营组，包括访客离开之后的作业。 | unsd-nature-reserve; nps-bright-angel; nps-corridor-visits |
| b_upkeep | 例行路线及访客设施养护 | 纳入服务于安全开放的养护与检查，如实际清障、踏面边缘及排水修整、因运营而产生的侵蚀管理、所用设施的常规更换与清洁。历史遗址实物保全、重大异常恢复、野生动物管理及栖息地工作分别作为其他职能；能证实为本路线服务的实际增量除外。较重要耐用资产按寿命单独跟踪。 | nps-corridor-maintenance; nps-bright-angel; ec-pef-trail-allocation |
| b_trail_land_pressure | 界内标记踏面与邻近使用压力 | 按空间区段和当地季节筛查踏面持续占用、直接踩踏、非正式路径及敏感生境扰动。区分有实测界线的养护踏面、毗邻观察到的效应、其他游憩、恢复或维修施工迹地和自然扰动。界内实际物理占用仅入一次。现场指标筛查及披露与任何影响表征分开。不得仅因保护地身份纳入周边全部土地。 | ivumc-trail-monitoring; nps-corridor-maintenance |
| b_shared | 共用场址及相邻活动 | 排除往返保护地交通、作为游客产出的车辆或骑乘游览、营地运营、无关商业活动及独立向导交付。纳入养护运输与实际服务于该路线的公共事业或设施份额，即使过夜或骑乘客流也共用。不按步道到访人数分摊整个保护地土地、野生动物保育、停车或办公负荷。 | nps-corridor-visits; nps-administrative-trail-work; ec-pef-trail-allocation |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| maintain_marked_trail | 巡查、养护并恢复可用状态 | required | 直接服务声明的标记步道及相连设施的工作与耗材。 | foreground_production | 每件完成的合格参访的归属量。 |
| deliver_walking_access | 管理访客访问与日常步道设施 | required | 经核实的开放访问、使用、监测及纳入设施运行。 | foreground_production | `completed_trail_walk` |

采用互不重复的物理交换。维修物料、离网燃料或电力、消毒用品、运输方式及排放物种仅在实际运营确有需要时据证分列。采购看护或养护服务须匹配供方清单并补足未覆盖数量，或以完整互斥的实物交换重建。保护地全域生态系统及无关趋势保留为背景说明。计量实际路线范围内土地占用，相关游客压力指标保留为独立现场观测。只有土地分类相容才将实测占用连接至基本流身份。

### 过程：巡查、养护并恢复可用状态（`maintain_marked_trail`）

#### 输入

##### 产品流

###### 踏面或排水修补用角砾石（`replacement_drainage_stone`）

实测碎石实际越过边界投入修复踏面、排水凹槽或边缘时计一次。原有石块归位只记录作业及实际搬运，不作新品。实际场址取材与外购碎石分别记录来源、取材活动及扰动。

- 选定流：自然步道修整用无结合料碎石骨料
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_replacement_drainage_stone`
- 来源：nps-corridor-maintenance; ec-pef-trail-allocation

###### 步道养护骡驮物资运输（`maint_pack_mule`）

养护物资或材料确有驮运并进入建模路线或相连设施时适用。逐段查明称量承运实载质量及实际距离。与游客骑乘游览、公路段或用其他方式运送人员分开。

- 选定流：步道养护用骡驮货运服务
- 流属性/单位：运输功 / t·km
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_maint_pack_mule`
- 来源：nps-administrative-trail-work; ec-pef-trail-allocation

###### 可复用金属步道标牌（`trail_sign_panel`）

只对经核实服务声明步道的金属路向标牌使用。记录实际归属、面板材料、关联清单按质量计时的实测质量、设置时段及共用路线。有效寿命份额仅计一次，适用时含退役部件。

- 选定流：耐用金属步道路向标牌
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trail_sign_panel`
- 来源：nps-corridor-visits; nps-bright-angel; ec-pef-trail-allocation

### 过程：管理访客访问与日常步道设施（`deliver_walking_access`）

#### 输入

##### 产品流

###### 访问管理及步道设施电网电力（`trail_facility_electricity`）

仅当电网电力支持可追溯步道运营及其相关物理活动时计。实际计量照明、小型设备与归属供排水设备。已通过采购公用资源或服务清单覆盖的 kWh 不再计。偏远计数器或设施离网时选取其实有的独立能源。

- 选定流：自然保护地步道访问设施采购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trail_facility_electricity`
- 来源：doe-trail-metering; nps-bright-angel; nist-trail-energy

###### 红外步道过点计数器（`infrared_counter`）

实际布设使用红外测量设备时纳入其寿命份额。电源、损坏设备和邻接路线布设分别记录。设备提供观测，不是产出或假定参访计数。

- 选定流：红外步道行人过点计数器
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_infrared_counter`
- 来源：nps-corridor-visits; nps-bartlett-counting; ec-pef-trail-allocation

###### 管供访客饮用水（`trail_potable_water`）

记录归属饮水点及相关步道设施运营的真实供给或取用量。区分供水、关闭及无供水的路段，以及从共用管路取水的其他用户。访客自带瓶装水不作为服务投入。

- 选定流：自然保护地步道访客设施管供饮用水
- 流属性/单位：体积 / m³
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trail_potable_water`
- 来源：nps-bright-angel; doe-trail-metering

##### 基本流

###### 养护标记步道踏面占用（`marked_trail_occupation`）

按相容的土地覆盖类型和服务份额记录研究时段内实测踏面。分别记录既有土地占用面积时间、有据实际土地转变及踩踏叠加观测。不能从地图缓冲区、保护地划定或维修本身推算清除面积或生态损失。与生命周期影响评价对接前须核实具体土地基本流身份，本筛查行不预设任一土地类型。

- 选定流：养护标记步道踏面占用
- 流属性/单位：面积时间 / m2-year
- 数量规则：归属的实测或计算面积时间每参考流。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_trail_land_pressure`
- 来源：ivumc-trail-monitoring; ec-pef-trail-allocation; nps-corridor-maintenance

#### 输出

##### 产品流

###### 已完成的保护地实际日间步行（`completed_trail_walk`）

范围内开放路线的个人实际且已完成步行只计一次。有据的合格折返计一次。连续到访中的复入、过点及多路段传感是待对账观测。人员或到访资格未确定时不入确定计数。

- 选定流：已完成的受管理自然保护地标记步道日间步行参访
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_completed_trail_walk`
- 来源：unsd-nature-reserve; nps-corridor-visits; nps-bartlett-counting; nps-yellowstone-dwell

##### 废物流

###### 收集的步道残余混合废物（`trail_residual_solid_waste`）

计量实际服务声明路线的混合残余收集，排除或单收可回收及特殊废物。区分步道清捡与保护地全域收运，合并收运时核对路线份额质量。须有实际接收处理记录。

- 选定流：步道访客设施残余混合市政固体废物
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trail_residual_solid_waste`
- 来源：nps-corridor-visits; ec-pef-trail-allocation

###### 抽运的步道储污厕内容物（`vault_toilet_waste`）

仅在密闭储污仓实际抽运且运营方核实污物去向匹配时计。不可将储污仓排出当成冲水厕所污水，也不假定堆肥厕排入下水道。记录实际累积量以及清运间隔与参访或设施运营组的对应。

- 选定流：步道储污厕抽运污物
- 流属性/单位：体积 / m³
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_vault_toilet_waste`
- 来源：nps-bright-angel; nps-administrative-trail-work; ec-pef-trail-allocation

## 7. 分配与共产品处理

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| a_access_split | 共用步道入口、沿途设施及公共机组 | 采用独立计量及工单将实测能源、标识及服务作业直分实际路线或受益者。设施也服务导游、过夜访客、其他路线或保护地职能时，采用互不重叠的实测用量，或以洁具使用、归属服务面积或实测运行驱动量分配共同剩余。相应资源经验证后，参访次数方可驱动增量。共同资源分母纳入其他非合格用户的单独记录份额。 | nps-bright-angel; doe-trail-metering; ec-pef-trail-allocation |
| a_maintenance | 服务于多使用群体或路线的养护 | 按实物路段、作业原因和受益者细分工作，再划分剩余支撑。证据表明与该修补相关时，按实际过段距离或强度归属磨损修复。排险、排水及开放准备基荷用实际维持的服务范围与全部受益者的可用时间或能力分摊，含物理需求不同的用途。不得假定步行、极端天气与骑乘或过夜影响之间有默认关系。采用购入养护或公共事业清单并补足未覆盖的实物组成，或完整重建相关互斥组成各一次。 | nps-corridor-maintenance; nps-administrative-trail-work; ec-pef-trail-allocation |
| a_trail_land | `marked_trail_occupation` 及可归属实测压力 | 逐不重叠路段及时段归实际经营和服务受益方。共用踏面按实测分类型人公里、占用时间或其他本地有据的因果指标分配，分母包括相关所有类别。独占服务直接归属，各份额及未分明余量与实物总量核对。归入同一踏面或新增观测量前先识别维修和恢复的独立用地核算。排除可确认仅由其他用途或自然作用造成的扰动。原因无法拆分时保留联合观测并披露归属缺口。 | ivumc-trail-monitoring; ec-pef-trail-allocation; nps-corridor-maintenance |
| a_capital | 步道基础设施与可复用运营设备 | 逐件安装资产以归属服务除以其各用途及时期的全寿命有据有效服务。采用实际有效能力，如指派设施服务、标牌设置日或具有已知多步道份额的路线支撑。纳入相关材料、更换及匹配退役处理。记录已耗用、剩余服务量及依据、未来未分份额和天气或作业变化敏感性。确认退役时，全部受益者及期间累计归属份额为 1。 | nps-corridor-maintenance; nps-corridor-visits; ec-pef-trail-allocation |
| a_cohort | 期间运营、暂时封闭及未闭合记录 | 将实际工作归至受支持的运营组，必要巡查、封闭、阻断入路及例行养护有记录时保留零参访区间。独立事故应对或修复分开记录。按路线记录未完工作的实物活动，只在接受其服务的期间或建模寿命计入一次。失败监测或中断访问支撑计入所属组，只将实际合格完成参访计为产出。重新开放或返工须对账，封路活动不得转分给无关访客组。 | nps-bright-angel; nps-corridor-visits; ec-pef-trail-allocation |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_replacement_drainage_stone | maintain_marked_trail | replacement_drainage_stone | 可追溯订单或供应商记录 | 实际工单及段落、新增实测干 kg 或有据水分换算、来源及运输覆盖、保留原生材料 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_maint_pack_mule | maintain_marked_trail | maint_pack_mule | 可追溯订单或供应商记录 | 驮运清单含净重 t、实际路段 km、动物运输服务覆盖及返程、受益工单 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | t·km | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_trail_sign_panel | maintain_marked_trail | trail_sign_panel | 可追溯订单或供应商记录 | 已装标牌资产号、管理者、实测材料或质量、设置时段及预计或核实的全用途寿命、退役 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_trail_facility_electricity | deliver_walking_access | trail_facility_electricity | 时段电表或匹配设备状态 | 供电位置及供电类型、表计或支路 kWh、模式和时长、归属设施供水及运营边界、供方覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_infrared_counter | deliver_walking_access | infrared_counter | 可追溯订单或供应商记录 | 计数器序号或资产号、安装与拆除、技术与电能供应、路线及运行期、寿命和多场址登记 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_trail_potable_water | deliver_walking_access | trail_potable_water | 可追溯订单或供应商记录 | 计量表或分水支路、饮水点日期和实际可用性、用户种类、实测 m³ 或核实容积、供水方及共用覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | m³ | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_completed_trail_walk | deliver_walking_access | completed_trail_walk | 可追溯订单或供应商记录 | 路线及计数窗口、校准传感事件与人工观测、用户种类与方向或端点、匿名单次记录或联合路线估计、封闭及排除标志 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_trail_land_pressure | deliver_walking_access | `marked_trail_occupation` 及当地游憩压力筛查 | 地理定位踏面及路段记录、重复调查、场地管理日志 | 唯一区段及踏面边界或实测样本宽度和长度、来源及土地覆盖、实际持续占用和开放封闭日期、访客方式及区段使用、季节和生境敏感性及当地限制、离道范围或非正式分支、实有下切或覆盖率、可得相配基线/对照、天气及牲畜施工与其扰动、调查范围方法 | 用实测多边形，或同一相容区段有据代表性宽度乘实测长度，实施可复测的固定样点或有统计依据抽样。另测不重叠的受扰地面，按敏感性及用途选本地指标。比较可比时期样地，记录其他可能成因及测量和归属缺口。敏感生境坐标按适当精度披露。 | m2; year; m2-year; m; km; 覆盖率百分比; 每调查公里分支数 | 踏面界线或使用改变时及相关场地季节或使用分层重复观测 | 同一声明组及实际占用时段，可得时匹配前后或参照条件 | 所声明踏面及邻接受扰调查区，按地点季节分层 | 每参考流 | 地图或测量、重复日期、访客模式及工单日志、分配依据、覆盖及不确定性 |
| cp_trail_residual_solid_waste | deliver_walking_access | trail_residual_solid_waste | 可追溯订单或供应商记录 | 路线及箱点、该实物收集抽样或实测净 kg、实际收运及处理记录、其他服务收集质量 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_vault_toilet_waste | deliver_walking_access | vault_toilet_waste | 可追溯订单或供应商记录 | 储污设施编号、实际清运量或服务质量及有据密度、累积日期、其他使用责任、接收设施 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | m³ | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_eligible_episodes | 实际完成的合格路线参访 | N 为互斥路线及时段各分层的不同合格完成到访之和。优先采用直接对账记录。抽样估计时，将匹配的实际入路到访与联合抽样的合格完成相结合，纠正覆盖、观察或设备误差、跨点重叠及不同活动方式。如由过点估计，用校准后的真实合格过点数除以同一分层每次合格完成参访的本地实测同范围平均过点数。平均数已包含零覆盖过点的合格参访时，所得为该分层总参访估计。平均数仅适用于有观测过点的到访时，采用有代表性的出入口观测另估零过点数并只加一次。声明采用的基准。无方向记录不能默认除以二。无解释的缺口或并行调查的重叠须认定为未完备，并报告不确定性。N = 0 时保留活动实录，不出每件结果。 | 联合抽样与加权路线到访记录、人工或对账后的分向计数、设备窗口、其他方式及用户、短程折返、数据覆盖 | 不同合格完成参访计数，以及各归属交换按 N 归一的每件量 | nps-parkwide-observation; nps-corridor-visits; nps-bartlett-counting |
| c_exposure | 真实到访时长与路段使用 | 采用同次参访对应的合格进出记录，或范围内历时的经验证样本，保留位置与时间、方向及停留或返回信息。仅存在因果关系时，在共用投入相同范围内汇总实际受益人小时或人公里。区分活动方式、短程、相邻线路及使用强度。将这些数量及同时在场量与 N 分开。 | 观测时间戳或路线、已验证方向及时长、不同共用者、已核实方式及使用量 | 每匹配受益群体及时段的实物驱动量 | nps-corridor-visits; nps-yellowstone-dwell; ec-pef-trail-allocation |
| c_trail_land | `marked_trail_occupation`、游客踩踏及敏感生境筛查 | 每一不重叠土地类型、区段及时段的实测踏面 m2，乘按声明时间约定换算成年的实际占用时长，再乘有据本步行服务份额。叠加的场地时段先求并集。封闭期间仅在实物占用仍服务于所定组时计入。按土地类别汇总并在相符实际完成参访数 N 为正时用其归一。可归属新受扰地面单列 m2，覆盖及归因均有据时可另报归属 m2 除 N，作为诊断。宽度、下切深度、植被覆盖和非正式路径密度均保留实测地点和季节基准。单独的状态、次数及缓冲带不能推定受扰面积或转变。各观测重叠不累加，也不直接转为影响评价结果。 | cp_trail_land_pressure; cp_completed_trail_walk; 具日期不重叠踏面、受益份额及相符 N | 按土地分类每合格参访可归属的 m2-year，及独立场地观测或缺口 | ivumc-trail-monitoring; ec-pef-trail-allocation |
| c_resources | 实测支撑、养护物料及处理 | 加总专用电力和供水，并在从总读数扣除所有互不重叠的分表读数后，计入共同余量的有据份额。匹配实测场址及期间，分别按需换算。骨料用期初库存和实收对账期末可用存量、安装量及所测弃置。自然基底单独保留，仅将实际补充或采购、取材物作为清单投入。核查管供水损耗、蓄存及排放路径。卫生间及固废以期初积存、产生量及期末未收运库存核对实际处理交接及已链接处理，各交换除以 N。 | 实际电水表计及覆盖、场址边界、物料质量及存量记录、路线作业凭证、废物收运与实际去向 | 每合格参访各独立实物交换的 kWh、m³ 或 kg | doe-trail-metering; nist-trail-energy; nps-bright-angel; nps-corridor-maintenance |
| c_support | 自营或购入运输及资产 | 匹配以载荷为基准的运输清单时，运输功为载货路段有据吨数 × 实际 km。供应商清单未覆盖空载返程、另有的工作人员运输、运输资产或支撑活动时，按兼容实物单位另对账。运输方式与载荷按实际动向归属。资本份额为本组有据服务量除以该资产全部受益者的全寿命服务量。乘匹配单件寿命清单，再将各交换除以 N。清单按质量或面积计时，按实测配置兼容换算一次。 | 净载荷及实测线路按方式记录、返程和供应商覆盖、逐件资产实测配置、归属与全寿命使用台账 | 每合格参访分方式 t·km 及资本件当量，或独立兼容实物基准 | nps-administrative-trail-work; nps-corridor-maintenance; ec-pef-trail-allocation |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_route | 路线及使用资格 | 记录管理单位、正式路线图、出入口、实际开放和封闭段与启用设施。分别核实完成合格步行者、公园门口车辆客流、未到合格路段先折返者、工作人员和骑乘客流。 | 有日期地图与记录、管理方通知及有代表性的进路、通行与退出凭证 |
| dq_count | 重复、覆盖及分类误差 | 变更或故障后用人工定点计数及复入匹配核验设备。有代表性样本涵盖日期、时段、方向、相关天气、成组到访及交通方式。设备漏计儿童、密集团体、提前折返或替代入口时，披露并核算偏差，保留未解决覆盖。 | 传感布设与现场记录、异常排除、对照样本、路线观测交叉核对及计数置信 |
| dq_resources | 实物场址与养护清单 | 直分及分摊资源采用同一已识别路线、实际运营组及兼容设施职责。拆分贡献时记录当地天气损坏及客流磨损、实测量和存量处理，并包含明显封闭及范围缺口。案例访客研究不提供通用能耗、材料或历时范围。 | 分向计数核查、工单、实测存量与设施份额、遗漏或不匹配资源说明 |
| dq_trail_pressure | 土地占用、踩踏与生境敏感性 | 记录实物边界、在地季节、敏感生境及使用构成、基线与实际观测覆盖、可能成因、实测及推断区别。面积、时长、归因、土地类或适用表征未获时，区分有据不适用、未测得及不能归属。不得用零值或外地阈值掩盖缺口。 | 区段和季节实测、地图及当地导则、其他扰动来源及覆盖适用说明 |

## 9. 校验规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| v_eligible | 合格参考到访计数前 | 查验声明开放窗口内实际走过步道路段及参访结束，校正重复、其他用户及封闭。双次过点有验证才作一个到访。穿越式步行不得两端重复计。无法论证对账时报告未决计数，不把过点机械换算为参访。 | nps-corridor-visits; nps-bartlett-counting; nps-parkwide-observation |
| v_balance | 共用服务、资产与封路作业 | 以实物单位及实际受益者对账场址直接和剩余活动。分摊不得为负或重叠。对可比结果先核验资本全寿命分配、部分封闭与零参访作业归属及下游处理凭证。 | ec-pef-trail-allocation; doe-trail-metering; nps-corridor-maintenance |
| v_compare | 解释及复用有效性 | 比较指定步道范围、合格访客方式、路线选项、开放关闭制度、可用设施、保护地运营方监管及实际步行时长或距离。披露计数不确定性及间接估计范围。保护地全域人数、游团、周边住宿及未经资格核实游憩量分开保留。 | unsd-nature-reserve; nps-parkwide-observation; nps-yellowstone-dwell |
| v_trail_land | `marked_trail_occupation` 和场地环境观测 | 核对地段、实际占用时段、相容土地类型、全部受益份额、同组 N，以及与施工维修、恢复或其他访客服务的重复面积时间。比较路线或客流备选时用当地可比监测及筛查，包括敏感生境的时段重叠。宽度、裸地及非正式路径指标只作观测。仅经独立核实并与基本流适配的生命周期影响评价方法可作表征。不能核实分类或归因时只披露，不报表征结果。 | ivumc-trail-monitoring; nps-corridor-maintenance; ec-pef-trail-allocation |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 可识别保护地步行访问服务的候选单元过程。 |
| downstream_use | 范围匹配所管路线与实际日间步行的研究中的步道到访投入或报告参考。 |
| required_metadata | 保护地指定情况、运营方、路线与场址进出拓扑、实际窗口和方式、计数与验证、连续资源覆盖及运营组边界。 |
| required_quality_disclosure | 未核实身份、事件与单次到访计数规则、抽样偏差、封闭、天然与采购材料及处理覆盖、步道占用、场地季节压力筛查、用地归属缺口和不确定性。 |
| allowed_use | 可比的受管理标记日游路线，含归属休息处、公用资源及养护清单。 |
| excluded_use | 旅行或独立销售导览、整个保护地到访、过夜服务及无关保育和历史遗址修复。 |
| update_trigger | 路线配置、获准用途或封闭、运营方或设施、计量覆盖、施工养护历史或资源来源改变。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-nature-reserve | official_guidance | [联合国统计司 CPC 3.0 说明，PDF 第 527 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 96422 包含自然保护区或国家公园的监督、访问、参访及维护。 |
| nps-bright-angel | official_guidance | [美国国家公园管理局 Bright Angel 步道，设施与步道状态](https://www.nps.gov/places/000/bright-angel-trail.htm) | 公开路线状况、实有访客设施与封闭，含饮用水可用性及步道作业。状态为时点记录。 |
| nps-corridor-maintenance | official_guidance | [美国国家公园管理局 Bright Angel 与 River 步道文化景观清单，PDF 第 17、134–135 页](https://irma.nps.gov/DataStore/FileSource/Get/2289978?filename=GRCA_Bright-Angel-Trail-and-River-Trail-Corridor_CLIParkReport_main.pdf) | 管理职责及实际持续的踏面、排水和休息处维护，区别其他历史修复或保育活动。 |
| nps-administrative-trail-work | official_guidance | [美国国家公园管理局《骡队运营与牲畜使用环境评估》，第 1 章，PDF 第 12 页](https://parkplanning.nps.gov/showFile.cfm?projectID=26166&sfid=79102) | 2010 年记录的班组监督、步道与卫生间养护及行政用牲畜运送物资。备选方案及成本不作为研究用量。 |
| nps-corridor-visits | literature | [Pettengill《走廊步道延长日间使用研究》，Park Science 33(1)，方法、结果及讨论](https://www.nps.gov/articles/parkscience33-1_84-90_pettengill_3862.htm) | 实际指名路段传感、定时观测及访客混合。过点事件或感知拥挤不等于唯一日间步行。有实设步道提示证据。 |
| nps-parkwide-observation | official_guidance | [美国国家公园管理局《全园访客使用建模经验》，访客使用水平及时空尺度](https://www.nps.gov/articles/000/ips-visitor-use-modeling-lessons.htm) | 区别车辆大门、步道计数、观测快照及时空尺度。 |
| nps-bartlett-counting | literature | [美国国家公园管理局《冰川湾国家公园 Bartlett River 步道使用 2012–2015》，PDF 第 15–16 页](https://irma.nps.gov/DataStore/FileSource/Get/2251800?filename=BRT_Trail_Use_Final_508.pdf) | 当地往返重复过点及经目测核实的测量误差。逐日系数或季节参访量均不移用至其他路线。 |
| nps-yellowstone-dwell | literature | [Sidder 与 D’Antonio《黄石国家公园重点景点和步道的夏季访客使用及资源监测》，PDF 第 35 页，表 13](https://www.nps.gov/yell/learn/management/upload/SVURI_2018_Final_Report_508C-3.pdf) | 区分 Fairy Falls 步道实际抽样历时及入口次数。样本历时不作为默认要求或因子。 |
| ec-pef-trail-allocation | official_guidance | [欧盟委员会建议 (EU) 2021/2279，更正版附件 I §§3.2.1、4.4.4 及 4.5，PDF 第 32、59 及 87 页](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | 将功能单位、有依据的实物分摊及资本分配适配于本服务。 |
| doe-trail-metering | official_guidance | [美国能源部 FEMP 运维最佳实践指南，第 8 章 §§8.3–8.4 及 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | 设施电力与供水实测，分表覆盖互不重叠及区间对账。 |
| nist-trail-energy | official_guidance | [NIST SP 811，附录 B.9，能量](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | kWh 与 MJ 换算。 |
| ivumc-trail-monitoring | official_guidance | [Interagency Visitor Use Management Council, Monitoring Guidebook, Edition One, June 2019, PDF pp. 44, 58, 73 and 92](https://visitorusemanagement.nps.gov/Content/documents/508_final_Monitoring_Guidebook_Edition_One_IVUMC.pdf) | 在地选取并重复观察踏面状况及敏感生境内非正式路径，筛查植被踩踏、土壤压实及生境扰动。示例阈值并非通用值，亦不提供生命周期影响评价因子。 |
