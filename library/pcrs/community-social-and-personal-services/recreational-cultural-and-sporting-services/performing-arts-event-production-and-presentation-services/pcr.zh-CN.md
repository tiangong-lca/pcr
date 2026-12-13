---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.performing-arts-event-production-and-presentation-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 室内承接场馆的巡演木偶剧制作与现场演出

## 1. 范围与适用性

本 PCR 覆盖受托巡演剧团在承接方室内剧场组织上演现有剧目的一场现场木偶剧。剧团提供和操作木偶及巡演布景，与场地技术人员协调，搭建并彩排技术提示并给出约定现场演出。共同交付中的舞台设备和实际用电依剧团与承接方约定纳入。承接方宣传和售票、观众出行及独立购买的工作坊在本制作服务外。

Réseau Ontario 巡演报告记录了 Théâtre de l’Œil 的《176 pas》于 2026 年 3 月 19 日由 MIFO 在 Harold-Shenkman 厅呈现，以及观众到场和演员团费，团费包含交通、住宿或津贴中的至少一项；木偶工作坊另报。剧团英语版《176 Steps》技术附件区分巡演自带木偶及布景与场馆技术人员、吊挂及音响扩声，并记载卡车、布台、全黑、演出及拆台要求。该附件支持同一剧目系列的工序。法语演出具体设备、人员、时长、燃料和表计资源须另外核实。技术附件所列计划时数、尺寸、负载或灯具额定功率不作为通用活动量。来源为 `mifo-performance`、`tdo-rider` 和 `greenbook-tour`。

冻结版联合国 CPC 3.0 的 96220 包括木偶剧的制作及呈现。本规则排除独立演出宣传组织（96210）、无剧团制作交付的单独演员聘用（96310）、独立布景或灯光设计（96320）、仅租用或经营场馆及预录或线上演出。实际受托物流住宿及约定承接方制作投入如适用，为分过程投入而不形成新增场次。来源为 `unsd-96220`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.performing-arts-event-production-and-presentation-services |
| classification_refs | CPC 3.0 96220，较窄。受托制作并现场上演一场巡演木偶剧。 |
| covered_products | 在室内场地搭建并现场交付一场受托木偶剧，使用巡演剧团资产及有证据的承接方制作投入。 |
| excluded_products | 独立宣传、仅租用场地、单独聘用表演者、宣传及观众运营、工作坊和预录演出。 |
| representative_product | 巡演剧团用自备木偶、布景及约定场馆灯光和音响交付的一场已验收公开木偶剧。 |
| production_route | 约定场馆和巡演方案 → 运抵人员及设备并安装 → 灯光调焦及音响和提示检查 → 演出确认 → 拆台、退回或移交物资并核对。 |
| market_state | 在合同场地对预定观众完成的约定剧目现场呈现，并由承接方证实履约。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在指定室内承接场馆制作并现场上演受托既有木偶剧目。 |
| How much | 一场完成并验收的演出，与单独场次、声明剧目及版本、场地及开始和结束关联。多场合同记录不同完成场次。 |
| How well | 验证约定剧目版本、木偶布景运行、约定的安全布置及全黑状态、真实灯光及声音条件下的提示准备、约定时长及现场观众演出，并记录承接方认可偏差。只应用真实条件及客户要求。观众与座位为背景描述。 |
| How long or cycle | 纳入关联巡演发运、进场布置及必要彩排、完成演出、拆台，以及去下一站或返指定基地的可归属运输。每段实际移动只在受益场次间归属一次。 |
| reference_flow_link | `accepted_live_puppet_show` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的巡演木偶剧现场演出 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 剧团及承接方和场地; 剧目和场次及版本; 实际成功演出时长及观众情形; 带日期的可演证据及验收; 技术附件分工与实际替换; 巡演分段及乘员和载荷; 场地舞台表计和工序; 设备寿命和处置; 重做及取消和期间截止。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `completed_performance` | 验收现场制作 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 对有记录的观众现场完成演出各计一次。彩排、中止、门票和工作坊报名均不计。以分钟记录实际演出起止和重要暂停，与搭台占用时长分开。 |
| `road_and_lodging` | 剧团交通及住宿 | 交通活动及数量 | vehicle-km; passenger-km; guest-night | 采用里程表或可核实运营分段距离以及实际乘员或净货、车辆及燃料和巡演或其他用途。客公里用于单独建模且有实际人数和距离的客运。按实际住客夜及相符的住宿方按人或按房基准。整车运输或能耗及运营清单替代同车重复单列的客货运输服务。 |
| `stage_energy_and_masses` | 场馆设施、维修及退役布景 | 能量及质量 | kWh; kg | 按负荷和阶段实测电量，或以相符实测 W × h 积分再除以 1,000。对不同实物记录供方或净物理量。扣除容器皮重，完好留用和可复用设备不计废物。灯具额定功耗和附件要求数量不代表实际能耗或制造资产量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已签约巡演、已知演职人员和现有巡演布景、已接受的运营室内场馆技术安排及明确发运回程或巡演分段。 |
| starting_condition_role | 确立场次、物资托管、剧团及承接方分工和有因果关系的运输。纳入既有设备物质的使用份额；实际更换活动分列。 |
| product_classification_scope | 巡演剧团现场呈现，含其合约制作投入及与场馆的技术界面。 |
| recursive_input_rule | 计同场导致的额外调焦或彩排和技术恢复以及中断尝试和实际巡演返程或改道；独立签订的额外演出或工作坊分列。 |
| upstream_dataset_requirement | 对接实用场地公用工程、剧团货运和分离的客运或住宿、设备生产修理、消耗维修材料及实际废弃残余物或设备。 |
| disclosure | 声明各项供给、付款和操作单位、场地及巡演期、装载及舞台范围、工作或待机状态、资源清单及合同排除。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `tour_resource_boundary` | 基地及合同路线 | 纳入剧团人员和舞台物资移动、实际技术勘验或有必要的过夜、以及归属发运和后续段或回程。共用或未满载移动只计一次。观众出行、其他无关制作运输或工作坊按真实路线和目的分开。 | `mifo-performance`; `tdo-rider`; `greenbook-tour` |
| `physical_stage_and_host` | 场馆及技术提示 | 按责任记录自备布景和木偶、场馆舞台和技术人员、灯光和控制、扩声及实际公用工程。计入导致资源使用的预吊挂、调焦、试音彩排、现场提示及拆台。实际承接方技术投入只计一次，即使另行供给或收费。不纳入前厅和无关场馆运营。 | `tdo-rider`; `mifo-performance`; `unsd-96220` |
| `used_made_and_discarded` | 物资、场馆装置与废物 | 纳入归属制作资产、实际维修、独立更换及已证实的场馆或供应设备。核实回用归还、退役部件和真实处置。保留巡演物资随台账结转，仅将实际永久摒弃物在相符边界计废物。 | `tdo-rider`; `greenbook-tour` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `tour` | 巡演货运及剧团出行 | required | 使用相符路线及实际往返舞台场址的分段或运输服务。 | 物流 | 每参考流 |
| `stage` | 进场装卸、布台及技术彩排 | required | 核实实物、承接方投入、舞台准入、调焦及提示。 | 技术准备 | 每参考流 |
| `perform` | 现场木偶演出及承接方验收 | required | 采集真实提示、完成演出及承接确认，保留未完成历史。 | 参考制作及呈现 | 每参考流 |
| `strike` | 撤场、设备归属和材料去向 | required | 追踪拆卸返还和资产及实际维修或废物。 | 支撑及运行结束 | 每参考流 |

物理交换和相配过程按实际方式、材料、权属及边界分列。服务内剧团与承接者之间的转移保留两方作业依据，相同实物交换只计一次。

### 过程：巡演货运及剧团出行（`tour`）

#### 输入

##### 产品流

###### 巡演木偶设备厢式卡车道路运输（`tour_box_truck_operation`）

采用实际厢式卡车里程、类别、能源、载荷及完整归属路线，含相关回程或空车段。附件尺寸不能决定真实动力、能耗或载荷。采用相符整车运营与燃料清单，或用有据前景记录细分同一范围。整车、燃料及适用运营各计一次。

- 选定流：巡演木偶设备厢式卡车道路运输
- 流属性/单位：车辆距离 / vehicle-km
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_route`
- 来源：`tdo-rider`; `greenbook-tour`

###### 巡演人员独立道路客运（`separate_crew_road_transport`）

仅在独立车辆或有记录客运实际发生时采用实际距离和人数。其他方式另列；同一货车搭乘时整车运营只计一次。

- 选定流：巡演人员独立道路客运
- 流属性/单位：旅客距离 / passenger-km
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_route`
- 来源：`mifo-performance`; `greenbook-tour`

###### 巡演人员酒店住宿（`tour_crew_accommodation`）

实际可归属酒店留宿时，用住客夜凭证并核实供应单位及边界。合同团费或住宿字样不能确定住客夜。

- 选定流：巡演人员酒店住宿
- 流属性/单位：入住数量 / guest-night
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_route`
- 来源：`mifo-performance`; `greenbook-tour`

#### 输出

### 过程：进场装卸、布台及技术彩排（`stage`）

#### 输入

##### 产品流

###### 进场、灯光调焦及技术彩排用电（`setup_stage_electricity`）

实测演出专属舞台及声光调试用电，含归属预吊挂和复位。记录回路及准备与演出边界；失败导致的额外准备仍计入服务负担。

- 选定流：进场、灯光调焦及技术彩排用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_stage_power_stage`
- 来源：`tdo-rider`

###### 演出更换用乙烯基舞台地面卷材（`replacement_vinyl_floor_covering`）

称量确实交付或使用且已识别等级的更换卷材，区分形成新资产与补片消耗；既有地材除归属份额外不另计。匹配树脂数据集前核实组成。

- 选定流：演出更换用乙烯基舞台地面卷材
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets_stage`
- 来源：`tdo-rider`; `greenbook-tour`

#### 输出

### 过程：现场木偶演出及承接方验收（`perform`）

#### 输入

##### 产品流

###### 现场木偶剧舞台灯光用电（`live_stage_lighting_electricity`）

用实际演出灯光回路或整合表计有据份额，含已识别灯光及未另计控制。按提示与时长日志区分待机及运行。

- 选定流：现场木偶剧舞台灯光用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_stage_power_perform`
- 来源：`tdo-rider`

###### 现场木偶剧声音播放和扩声用电（`live_stage_sound_electricity`）

记录真实舞台播放、扩声及明确关联设备电量。剔除与灯光回路或综合表计的重叠。场馆和剧团回路各计一次。

- 选定流：现场木偶剧声音播放和扩声用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_stage_power_perform`
- 来源：`tdo-rider`

#### 输出

##### 产品流

###### 已验收的巡演木偶剧现场演出（`accepted_live_puppet_show`）

对所识别场次，一场完成的现场制作经承接方验收后计一次。座位、观众、彩排及副本不作为完成场数。

- 选定流：已验收的巡演木偶剧现场演出
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：`fixed_value`
- 适用范围：`generic`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_show_perform`
- 来源：`unsd-96220`; `mifo-performance`; `tdo-rider`

### 过程：撤场、设备归属和材料去向（`strike`）

#### 输入

##### 产品流

###### 演出拆台和装车用电（`strike_stage_electricity`）

计量可归属的拆台照明、吊挂或控制及其他真实电荷，在共用同一拆台的各场间计一次并分离更大设施用途。

- 选定流：演出拆台和装车用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_stage_power_strike`
- 来源：`tdo-rider`

###### 实体巡演木偶资产份额（`touring_puppet_asset_share`）

对不同木偶配置或经验证同组设备登记实际全寿命。按相符案例范围和因果演出或工况分配制造、更换和退役，不套用附件木偶数。

- 选定流：实体巡演木偶资产份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets_strike`
- 来源：`tdo-rider`; `greenbook-tour`

###### 巡演铝质布景支承组件份额（`touring_aluminium_set_support_share`）

采用实际相符的已装巡演组件和剩余寿命。组件数据已含钢制增强件和其他部件时不得重复。

- 选定流：巡演铝质布景支承组件份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets_strike`
- 来源：`tdo-rider`; `greenbook-tour`

###### 承接场馆舞台灯具资产份额（`host_stage_light_share`）

识别实际灯具类型及包括所有用户的舞台使用小时。按不同实际设备拆分；资产清单不含运行电力时用独立表计。

- 选定流：承接场馆舞台灯具资产份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets_strike`
- 来源：`tdo-rider`; `greenbook-tour`

###### 承接场馆舞台扬声器资产份额（`host_stage_sound_share`）

采用独立实际扬声器及其配置。物理独立的舞台设备分列；不能用一种设备代替全部。

- 选定流：承接场馆舞台扬声器资产份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets_strike`
- 来源：`tdo-rider`; `greenbook-tour`

#### 输出

##### 废物流

###### 维修或退役产生的废弃乙烯基舞台地材（`discarded_vinyl_stage_covering`）

仅计实际丢弃的净材料，扣除可留用部分和皮重。核实组成、接收处理及资本清单覆盖；不能以可回收性代替实际回收。

- 选定流：维修或退役产生的废弃乙烯基舞台地材
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets_strike`
- 来源：`tdo-rider`; `greenbook-tour`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `tour_and_venue_shares` | 巡演段及承接方共用资源 | 先归属单独舞台回路、场地占用及独立旅程。对共用段确定所有受益场次或站点及其他用途，可拆分时采用有物理依据的车辆、货载或运送人员活动；不可拆分的整车作业在相符完成场次组中只分配一次。保留取消造成的里程，在行程层核对回程及空载。用实测活动在实际受益场次中只分配一次共用预吊、搭台及拆台；仅在共享作业的实质等效场次间可均分。单独采购场馆清单凭实际覆盖取代已含分项。团费、售票额和乘员数均不能单独作为燃料或舞台电量依据。 | `mifo-performance`; `tdo-rider`; `greenbook-tour` |
| `attempts_and_assets` | 取消、重做、未完及耐用设施 | 记录彩排失败、重复安装及中止或替代情况。取消负担按真实巡演台账归适用同组，不计演出。用期初期末在制台账，在结案时将累计负担只结转一次。木偶、布景件及技术资产各以归属工况除以其全用途整寿命工况，乘相符生命周期清单。保留先前、当前和有据剩余用途，退役时份额合计为一。保留回用和归还，退役与当期运营分开，不计无据的避免制造或回收抵扣。 | `tdo-rider`; `greenbook-tour`; `mifo-performance` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_show_stage` | stage | 实际布置窗口、舞台方案与技术要求、准备尝试及供应方交接 | 布置及技术责任台账 | 活动及合同编号、批准技术要求、布置时点、实际技术核查、准备尝试、场方和制作方职责及交接 | 按约定职责核对真实布置与试验。按活动委托编号关联演出并保留实际尝试，完成布置不表示演出交付。 | min; record | 每次进场、布置尝试、技术试验或重试及就绪交接时记录。 | 从抵场获准进场装台至提示排练、实际就绪或布置中止，覆盖结转的准备活动。 | 场馆装台进场处和舞台，以及巡演团队与场馆技术人员的实际交接点。 | 每参考流 | 有日期的舞台日志、经批准的技术要求或有据变更、技术职责分工、实际班组检查及已有的就绪确认。 |
| `cp_show_perform` | perform | accepted_live_puppet_show | 演出及验收记录 | 活动编号、实际演出窗口和观众进入、场地和节目、打断及尝试、客户认可 | 按委托节目核对实际面向观众完成的演出，核实实质性中断，仅计一次合格验收。以委托编号关联布置和撤场。 | item; min | 每次计划演出的尝试均登记实际交付或中断，并记录场方委约人的验收。 | 从首个实际现场演出提示至演毕或中止，并跟踪至确认完成、重演或记录为未结。 | 约定节目实际使用的室内场馆舞台和面向观众的观演厅。 | 每参考流 | 关联演出编号的实际流程单、提示点和事件记录，以及场方委约人签认或等效验收凭据和获准偏差证明。 |
| `cp_show_strike` | strike | 同一委托的实际撤场、技术交还及未解决例外 | 撤场及场地交还记录 | 活动和场址编号、实际撤场窗口、延后及设备退回、技术交还及未决异常 | 按同一活动追踪实际撤场及剩余责任。按约登记交还并关联演出验收，单独交还不计另一次演出。 | min; record | 每次实际拆台、设备退回或技术交还均登记，滞留物项逐次跟踪。 | 从演毕或中止后转入撤场，覆盖出场、保管权转交和未决例外的关闭或结转。 | 场馆舞台、撤场出场点和场馆班组、巡演团队与实际接收方的交接处。 | 每参考流 | 撤场及班组台账、设备退回或保管权回执，以及关联同一委托和演出结果的交还或未决例外记录。 |
| `cp_route` | tour | 巡演货运、独立客运及住宿 | 旅程及住宿记录 | 日期、起讫、停站、路线、方式、燃料或运输合同、真实距离、人员、实载净重、用途、共用空载段、按人或房的夜数 | 按合同和车辆绘制真实相连路段。把共车设备及人员运动归同一车，含多用途及回程。确认证实的住宿供应单位。 | vehicle-km; passenger-km; kg; guest-night | 每段或实际留宿 | 相关完整巡演、实际基地出发及定义返回范围 | 提供方、剧团、承接场馆及住宿 | 每参考流 | 里程表、旅行凭证、票据或等效证据及行程匹配。 |
| `cp_stage_power_stage` | stage | setup_stage_electricity | 阶段设备表计及作业台账 | 场址、工单、供电来源和总分表编号、实际布置、技术测试及场方和演出方舞台设备的实测 kWh 或实测 W 及时长、待机及供应边界 | 对实际布置、技术测试及场方和演出方舞台设备用表计差值或在相符运行时段积分实测功率，记录实际用电。按总表和时段编号与其他活动核对以闭合，仅归属一次本支路，并排除供应方清单已计负荷。 区分必需的基础及附加技术设备，记录布置试验中实际的设备和调光设置。仅凭实测或其他有据记录核实布置阶段演出专属的供热或制冷，与舞台设备用电分开。 | kWh; W; h | 在工序切换点和各实测时段，或各代表性实测布置和测试工况记录。 | 从进场布置首次可归属通电至就绪交接，覆盖实际测试、重复检查及待机。 | 现场布置使用的场馆技术供电回路，及接入该回路或独立计量的巡演设备。 将有据的演出专属供热或制冷对应到实际供给边界。 | 每参考流 | 保留校准记录、时间对齐的技术检查与表计读数，或工况实测功率、持续时间和采样覆盖；将归属负荷和其他用途核对至同一总表时段。 |
| `cp_stage_power_perform` | perform | live_stage_lighting_electricity; live_stage_sound_electricity | 阶段设备表计及作业台账 | 场址、工单、供电来源和总分表编号、互不重叠的实际演出照明、音响支路及提示时点的实测 kWh 或实测 W 及时长、待机及供应边界 | 对互不重叠的实际演出照明、音响支路及提示时点用表计差值或在相符运行时段积分实测功率，记录实际用电。按总表和时段编号与其他活动核对以闭合，仅归属一次本支路，并排除供应方清单已计负荷。 使用实际调光及设备设置，区分必需的基础和附加技术负荷。仅凭实测或其他有据记录核实演出专属的供热或制冷，在其独立供给边界记录，与照明和音响 kWh 分开。 | kWh; W; h | 在演出工序表计起止点及各记录时段，或代表性的实测灯光或音响工况记录。 | 从演出阶段就绪或预置负荷起，覆盖现场提示、中断和可归属待机，直至转入撤场。 | 场馆舞台和观演厅内分别归属的照明和音响支路，巡演设备对应至实际取电点。 有据的演出专属供热或制冷与上述回路分开核实。 | 每参考流 | 校准且带时间戳的读数或实测工况负荷、提示点和调光器及设备日志，以及同一时钟窗口的总分表核对，标明捆绑覆盖负荷。 |
| `cp_stage_power_strike` | strike | strike_stage_electricity | 阶段设备表计及作业台账 | 场址、工单、供电来源和总分表编号、实际撤场、关停及场地交还检查的实测 kWh 或实测 W 及时长、待机及供应边界 | 对实际撤场、关停及场地交还检查用表计差值或在相符运行时段积分实测功率，记录实际用电。按总表和时段编号与其他活动核对以闭合，仅归属一次本支路，并排除供应方清单已计负荷。 记录至关停为止的实际设备工况及适用的调光设置，区分必需的基础设备与撤场增用设备。只有实测或其他有据记录能将供热或制冷归属撤场时，才在其独立供给边界分开记录。 | kWh; W; h | 转入撤场、各实测撤场时段或相关用电状态改变及解除供电时记录。 | 从演毕或中止后的撤场交接起，覆盖拆卸、可归属等候或交还检查至最终断电。 | 用于拆卸、关停和技术交还的场馆舞台与出场点回路，以及实际接入的巡演设备。 仍用于撤场的有据演出专属供热或制冷按其独立供给边界核实。 | 每参考流 | 校准记录、与拆卸及解除供电时间对齐的表计记录或工况日志，核对共用供电与其他工序并确认供应方覆盖。 对已核实的暖冷负荷，核对工序交接和场馆捆绑覆盖，确保最多入账一次。 |
| `cp_assets_stage` | stage | replacement_vinyl_floor_covering | 舞台地面材料领用和更换台账 | 工单和物料批号、铺装乙烯基地材及更换部分、扣皮实测 kg、供应范围、退回库存 | 按库存批次称量或核对实际布置更换用地材。以物料及工单关联撤场拆除物，区分维修投入与耐用设备供应清单。 | kg | 布置期间每次实际领料、局部更换、维修或地材批次退库均记录。 | 从初次领用及铺装量记录至实际更换和退库，拆除物按批次跟踪至撤场。 | 供领料的巡演方或场馆库存、舞台实际地材铺装点和退库处。 | 每参考流 | 按批次匹配的领退料单、扣皮称量记录或经核对的库存数量，以及区分该材料与供应方资产清单的维修记录。 |
| `cp_assets_strike` | strike | touring_puppet_asset_share; touring_aluminium_set_support_share; host_stage_light_share; host_stage_sound_share; discarded_vinyl_stage_covering | 共用设备结项及舞台废物台账 | 活动、持续资产或部件及供应方编号、按工序实际使用时段、全用户寿命活动、剩余使用量、废弃地材扣皮 kg 和接收方 | 以同一寿命及复用维修台账核对主办和巡演硬件份额。称量实际废弃地材，按批次关联布置进料并核对接收方；退回材料及供应方已计处理均不重计。 | item; h; cycle; kg | 逐次登记归属使用或维修；资产结项、寿命估计改变或退役时更新，逐次记录实际退回或废弃地材。 | 将本次委托的布置、演出和撤场与资产整寿命的历史、当期及有据剩余使用衔接；跟踪拆除乙烯基地材至退回或接收。 | 具名的巡演木偶与布景支架、场馆灯光与音响设备以及实际库存或废物接收地点。 | 每参考流 | 所有方或供应方资产及生命周期记录、全用户工况与维修复用台账、剩余寿命依据，及废弃时批次对应的扣皮质量和接收回执。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_accepted_shows` | 归属清单 | 各实际归属活动除以同组唯一完成且验收场数的正数。纳入归属的失败或重跑及共用布台。期初累积活动按匹配结案只计一次，未完成演出不计产出。 | cp_show_stage; cp_show_perform; cp_show_strike; 匹配巡演及技术活动 | 每参考流的交换量 | `mifo-performance`; `tdo-rider`; `greenbook-tour` |
| `route_and_energy_reconcile` | 车辆、独立客运和舞台用电 | 合计各实际车辆独立路径，含相关回程和空载，共车人员不另计。实际采用独立客运时，以实际参加人数乘相应距离。舞台按实测 W × 小时积分除以 1,000，或累计无重叠实测 kWh。各实际共用母量在各方间只分配一次。 | cp_route; cp_stage_power_stage; cp_stage_power_perform; cp_stage_power_strike; 实际共用总量 | 分阶段车公里、相容旅客公里及 kWh 和来源 | `tdo-rider`; `greenbook-tour` |
| `whole_life_allocation` | 耐用资产和分列废物 | 观测资产件或清单及退役质量乘归属工况占相符整寿命工况的比例。场馆灯具采用实际舞台工况；木偶布景纳入引起适用磨损、容量或更换的所有用途。归一前核对各用户、期间及退役。 | cp_assets_stage; cp_assets_strike; cp_show_stage; cp_show_perform; cp_show_strike; cp_stage_power_stage; cp_stage_power_perform; cp_stage_power_strike | 每参考流的归属资产或物质质量 | `greenbook-tour` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `verified_live_delivery` | 适用性及分母 | 核实受托既有剧目、剧团与承接方分工、真实场馆演出起止及完成结果。保留中止、已接受变更及验收。 | 约定、对应技术、实际演出及完成记录。 |
| `operating_coverage` | 前景和分配 | 匹配路线距离与方式、单独实测的场馆及剧团活动、设备及真实材料及退回或处置；记录开放巡演或持续资产寿命的假设及缺口。 | 表计、驱动记录、实际场馆和舞台职责、资产及处置凭证。 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_show_and_scope` | 制作及场馆界面 | 拒绝仅租场馆或宣传、单个演员供给、工作坊或录制、缺真实现场演出和承接验收，以及将售票或彩排作为参考产出。核实实际舞台配置和承接职责。 | `unsd-96220`; `mifo-performance`; `tdo-rider` |
| `validate_ledger_and_comparison` | 资源证据及比较 | 拒绝非正完成场数、无据采用附件数量、重复场馆及捆绑投入、遗漏失败或运输段、单位不相容、寿命份额不能核对。只比较匹配剧目或规模、时长、巡演及场馆舞台边界、技术分工及验收。 | `tdo-rider`; `greenbook-tour` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 建模有合约制作及承接场馆技术服务的室内巡演木偶剧。 |
| allowed_use | 对有证据已完成演出及其运输、舞台、分配和材料边界的归属研究。 |
| excluded_use | 观众足迹、宣传或场馆运营、独立演员费用、只彩排，或跨表演艺术通用基准。 |
| required_metadata | 真实演出及验收、巡演和地点、剧团与场馆名单、技术阶段、表计及资产假设。 |
| required_quality_disclosure | 共用旅程及演出、未明场馆范围、失败、部分计量及资产证据和真实回用处理。 |
| update_trigger | 剧目版本、巡演或技术路线、设备权属或工况、地点或数据可比性实质变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-96220 | official_guidance | UN Statistics Division, Central Product Classification 3.0 Explanatory Notes, 30 June 2025, pp. 525–526, 96210, 96220, 96310 and 96320. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 木偶剧制作与呈现，区分宣传组织、演艺人员供给或舞台设计。 |
| mifo-performance | dataset | Scènes francophones / Réseau Ontario, Théâtre de l’Œil – 176 pas – MIFO (2026-03-19), touring report fields for presentation, venue, audience, expense and separate workshop. https://scenesfrancophones.ca/node/75/spectacles/rapports/12751 | 记录实际承接方、剧团、场地、观众、费用，并区分工作坊。缺表计、行程和精确工程及寿命数据。 |
| tdo-rider | handbook | Théâtre de l’Œil, 176 Steps Technical Rider (Quebec), pp. 1–4, venue/route; timing and staffing; set and lighting; sound, unloading and truck. https://www.theatredeloeil.qc.ca/wp-content/uploads/2023/08/Tech-Rider-176-Steps.pdf | 剧团记录的该剧目英语版本工艺与剧团及场馆职责。计划装备额定值、场地尺寸、时长及车辆尺寸不能用作法语演出实测或通用默认。 |
| greenbook-tour | handbook | Theatre Green Book v2, Sustainable Productions, June 2024, chapter 6, Show Management and chapter 11, printed pp. 11–12 and 17–18. https://theatregreenbook.com/wp-content/uploads/2024/03/TGB_v2_Productions.pdf | 实体布景、回用、演出管理、分列货运与人员移动及接待场馆资产的行业指南。无适用强度或代表案例实测值。 |
