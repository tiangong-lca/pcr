---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-performing-arts-and-live-entertainment-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 单场现场戏剧演出受托舞台灯光操作

## 1. 范围与适用性

适用于一处场馆内一场已识别现场戏剧演出的对外受托舞台灯光执行。操作方接收批准的灯光图和舞台管理指令，准备和测试指派器材，在现场演出中用数字控制台执行灯光提示及约定的手动调整，并按约撤场或归还指派器材、恢复场馆灯光配置。场馆提供自有技术人员时，灯光服务及设备、电力归属可单独追溯方可纳入。综合技术合同只有在灯光操作、活动量及共同负荷可分离时才适用本数据集。

CPC 3.0 子类 96290 明列演艺灯光设备操作。本路线排除单独销售的创意灯光设计、无操作服务的设备租赁、音响及投影、作为独立产出的舞台管理发令、权利管理、推广、场馆经营及艺人表演。已有案例支持可单独辨识的职责及实际灯光提示执行，未披露某一案例同时具有独立灯光计量与单独签收记录。 (unsd-stage-lighting, massey-lighting-duties, massey-technical-rates, lyceum-lighting-work, adlib-stage-operations)

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-performing-arts-and-live-entertainment-services |
| classification_refs | CPC 3.0 `96290` 其他演艺及现场娱乐服务（narrower，范围较窄）。 |
| covered_products | 受托执行一场戏剧演出的现场舞台灯光，含指派的灯光准备及收尾。 |
| excluded_products | 独立灯光创意设计、仅设备出租、场馆服务、其他技术专业及整场活动呈现。 |
| representative_product | 以数字灯光控制台及可控舞台灯具完成的灯光提示表式戏剧演出。 |
| production_route | 核准输入，整备、装设、调焦并排练指派系统，执行演出，撤场或复位后交付执行记录。 |
| market_state | 已执行的服务，完成约定复位与实际交付后由客户验收。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一场已识别现场戏剧演出的舞台灯光操作服务，自商定的经批准技术交接起至完成经核实。 |
| How much | 一件经验收的单场演出灯光操作服务；连演中每场分别保存执行记录。 |
| How well | 证据表明使用商定提示表或其批准修订、在已完成演出中执行约定灯光提示或经认可的变更，并完成约定归还或复位及技术签认。 |
| How long or cycle | 纳入指派的整备及排练时段、实际演出灯光及中场待机、合同撤场或复位，以及直至实际交付与书面验收均发生所需的修正。全部条件达到方可闭合。 |
| reference_flow_link | `operated_stage_lighting` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经验收的现场戏剧舞台灯光操作服务 |
| 参考流属性 | 件数（01846770-4cfe-4a25-8ad9-919d8d378345） |
| 参考单位组 | 件数单位组（5beb6eed-33a9-47b8-9ede-1dfe8f679159） |
| 参考单位 | 件 |
| 必需限定信息 | 受托灯光范围及演出标识; 场馆; 器材与电力归属; 灯具及控制台配置; 批准的提示表与变更权限; 排练及实际演出时段; 共用情况与地域; 交付验收及排除范围。 |

在数据集元数据、过程说明或参考流备注中声明各项必需限定信息。合同包含连演时，识别验收场次及各场验收所覆盖的共同整备或撤场工作。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_output | 经验收服务 | 件数 | 件 | 只计满足资格并验收的演出。提示次数、人员班次、观众及票数只作限定或观测量。 |
| m_energy | 电力 | 能量 | kWh | 采用不重叠的计量区间，或经校准的实际设备状态功率乘观测时长。必要时按 1 kWh = 3.6 MJ 换算一次。控制台设置值、灯具铭牌功率及提示数不足以代表实耗。 |
| m_kit | 可复用灯光器材 | 件数 | 归属件当量 | 记录实物设备件数，按每件有记录的有效服务摊分生命周期清单。分摊的设备件与验收产出件分开。 |
| m_freight | 有凭证的货运及弃置设备 | 按不同交换分用运输功或质量 | 按不同交换分用 t·km 或 kg | 分别使用实际装载质量与线路距离，或有交接记录的实测净废物质量。各交换与处理分别记录。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一处场馆内已识别的演出，已有供应的经批准灯光设计、提示规格与舞台发令联系人。操作方着手受托整备前确认指派灯光人员、灯具控制、设施及电力归属。 |
| starting_condition_role | 作业服务输入与资格条件。 |
| product_classification_scope | CPC 96290 中指派灯光执行及单场技术收尾。 |
| recursive_input_rule | 为本合同提供工况、地域匹配的供电、装备、实际运输及处理的上游或下游清单，分别衔接一次。 |
| upstream_dataset_requirement | 重建归属装备、运输及 kWh 前，记录场馆器材和电力或供方服务所覆盖的内容。采用明确区分场址及技术的匹配清单。 |
| disclosure | 记录各纳入与排除项、装备类型、电力地域与时期、供应商划分、暂存或归还、分摊基准与未决范围。 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| b_prepare | 自授权整备起 | 纳入订单专用预编、设备移动、器材整备、接线配置及调焦、设备检查和所覆盖排练。创意设计及场馆常态开放视为既有输入条件。 | lyceum-lighting-work; adlib-stage-operations |
| b_live | 执行及技术收尾 | 纳入操作方执行的灯光、通电备用及各时段维持可用的设备、实际技术重试与属于范围的协同追光操作、商定撤场与归还或复位。实际交付委托方经核实且验收有记录前，纳入所覆盖的修正。取消或未完成的演出不计产出。 | massey-lighting-duties; lyceum-lighting-work |
| b_split | 场馆负荷或打包技术服务 | 无论由谁付款，纳入可证实归属的场馆灯光器材、电力及确受影响的额外设施电力。排除建筑常规照明、应急照明、常规暖通空调、音响、媒体投影、单独提供的舞台发令、票务及观众出行。无法拆分的组合清单不得用于本参考流。 | massey-lighting-duties; adlib-stage-operations; doe-metering-2010; ec-pef-allocation-2021 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| prepare_lighting | 整备、测试及排练 | required | 需要受托整备时，含委托范围内虚拟预编。 | foreground_production | 每场验收演出的归属活动。 |
| operate_and_reset | 执行演出并收尾 | required | 各闭合订单，含实际所需重试、复位与修正。 | foreground_production | `operated_stage_lighting` |

清单卡列示代表性原子交换，按实际场址和时段归入过程。其他重要设备类型、能源供给、耗材、运输路段、因演出新增的人员交通及废物有据时分别增列。日常通勤排除。相同物理交换只在核对场址、时段、角色及归属后合并。已链接清单经证实覆盖的等量资本或服务负荷不得重复计入。

### 过程：整备、测试及排练（`prepare_lighting`）

#### 输入

##### 产品流

###### 灯光准备期间的电网电力（`prep_grid_electricity`）

采用各整备设施归属电力，自预编或器材测试至整备交接演出操作的记录时点，包含指派的排练。保留设备及设施分表的覆盖边界。

- 选定流：灯光整备采购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_prep_grid_electricity`
- 来源：lyceum-lighting-work; doe-metering-2010; nist-si-energy

###### 采购柴油货车灯光器材运输（`lighting_freight`）

只计有记录且摊至本套器材及灯光作业的演出专用发运或归还。将发运及归还分别按真实时点记录，所有归属路段在此运输交换中汇总一次。其他运输区段以另行识别的方式计量。

- 选定流：柴油货车灯光器材货运服务
- 流属性/单位：运输功 / t·km
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_lighting_freight`
- 来源：adlib-stage-operations; ec-pef-allocation-2021

### 过程：执行演出并收尾（`operate_and_reset`）

#### 输入

##### 产品流

###### 现场操作及复位期间的电网电力（`show_grid_electricity`）

测量演出阶段归属的操作、待机、所覆盖维护与撤场复位用电。操作工作站、控制设备和舞台灯具各计一次，有独立证据时并入归属的额外设施用电。

- 选定流：现场舞台灯光操作采购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_show_grid_electricity`
- 来源：lyceum-lighting-work; doe-metering-2010; nist-si-energy

###### 数字舞台灯光控制台使用（`lighting_console`）

纳入控制台在整备、排练与操作全程的生命周期份额，实际预留的同类备用控制台分件计。共用时分开视频与灯光。实际使用备用计算机时另建流。

- 选定流：数字舞台灯光控制台
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_lighting_console`
- 来源：lyceum-lighting-work; adlib-stage-operations; ec-pef-allocation-2021

###### 摇头 LED 染色灯使用（`moving_led_wash`）

作为代表性可控染色灯，分件记录实际接入的灯具，按配置表与排练核对使用或预留时间。计入适用的设备生命周期份额，不把每件安装灯具按整件更新计算。

- 选定流：摇头 LED 舞台染色灯
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_moving_led_wash`
- 来源：adlib-stage-operations; lyceum-lighting-work; ec-pef-allocation-2021

###### 固定式 LED 条形灯使用（`fixed_led_batten`）

本类条形灯单列，按实际供方清单或技术匹配资产及生命周期份额建模。其他相关灯具技术分别建立原子交换并分摊；所选清单按质量计时保留实测灯具质量。

- 选定流：固定式 LED 舞台条形灯
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_fixed_led_batten`
- 来源：adlib-stage-operations; lyceum-lighting-work; ec-pef-allocation-2021

#### 输出

##### 产品流

###### 经验收的戏剧舞台灯光操作（`operated_stage_lighting`）

在完整的现场演出、约定复位或归还，以及技术交接实际交付经核实并获客户验收后，计为一件。逐场记录结果。

- 选定流：经验收的现场戏剧舞台灯光操作服务
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_operated_stage_lighting`
- 来源：massey-lighting-duties; unsd-stage-lighting; ec-pef-allocation-2021

##### 废物流

###### 故障弃置 LED 舞台灯具（`discarded_stage_led`）

可复用或可维修器材退回资产台账。实际移交处理的 LED 舞台灯具记录所测净质量与处理途径。处理仅分摊一次，经资产生命周期台账纳入，或计有记录的台账外合同专属增量残余处理。

- 选定流：废 LED 舞台灯具
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_discarded_stage_led`
- 来源：massey-lighting-duties; ec-pef-allocation-2021

## 7. 分配与共产品处理

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| a_subdivide | 班次、场址或综合技术合同 | 按电路、归属器材、人员活动及实际场址与时段将直接记录分给灯光。可采用匹配的打包供方清单并补全未覆盖的灯光组成，或用互斥且合计完整的物理组成重建灯光。每项投入只映射和计入一次，包括客户支付或场馆提供的装备。两种路线都无法将灯光从其他产出中拆出时，披露缺口且不声称是完整可比服务。 | ec-pef-allocation-2021; adlib-stage-operations; massey-lighting-duties |
| a_shared | 共用电路、控制台或共同整备 | 优先使用灯光专用实测负荷。分摊共用表剩余量前扣除互不重叠的实测子回路量，再按有证据的物理驱动分至所有同期受益者。共同整备及复位按实测强度与时长或归属的技术工作量分到有记录的受益演出。仅当同等提示范围、指派器材及工作记录证实受益相同时才按场数均分。各划分环节核对所有购买方及其他服务份额。 | doe-metering-2010; adlib-stage-operations; ec-pef-allocation-2021 |
| a_life | 场馆、供应商及操作方的可复用资产 | 按件建立全使用者生命周期台账，含戏剧灯光以外的用途。采用有因果关系的服务量，如负荷加权工作时数，或占用产能较重要时采用核实过的预留与使用时段。以一致边界纳入制造、适用维修和退役。计入已知实际使用及有据的预估剩余可用寿命。公开型号与基准、未来未分摊份额以及退役不确定性敏感性。资产经核实退役时，所有使用者和时期累计份额为 1。不得以价格替代或计入资本全额。对变更进行对账，避免场馆、租赁服务或操作方重复分配。 | ec-pef-allocation-2021; lyceum-lighting-work |
| a_wip | 复测、取消场次及未结委托 | 复测或修正执行计至实际指派订单。逐订单与阶段将期初期末在制活动仅结转一次至最终验收或失败组。取消场次产出为零，但保留实际灯光整备、撤场及修正负荷。单独记录孤立失败。对可比且闭合的经常性组合，存在有因果依据且仍需归属的失败负荷时计入该组分子，以其验收演出为分母。不得采用混有无关活动的演季系数，N = 0 时不得发布逐场结果。 | ec-pef-allocation-2021; massey-lighting-duties |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_prep_grid_electricity | prepare_lighting | prep_grid_electricity | 时段电表或匹配设备状态 | 电路与覆盖范围、电表时段 kWh 或匹配实测 W 及时长、场馆及批次与场址识别 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_lighting_freight | prepare_lighting | lighting_freight | 可追溯订单或供应商记录 | 货单编号、实际运输方式及线路 km、实测发货质量与全拼载质量、其他核实覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | t·km | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_show_grid_electricity | operate_and_reset | show_grid_electricity | 时段电表或匹配设备状态 | 电路/计量映射、无重叠时段 kWh、灯具与控制台实测状态功率、提示或状态和待机时段 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_lighting_console | operate_and_reset | lighting_console | 可追溯订单或供应商记录 | 资产编号与类型、所有人、实用或预留状态、灯光与视频共用拆分、全使用者已用及剩余寿命 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_moving_led_wash | operate_and_reset | moving_led_wash | 可追溯订单或供应商记录 | 灯具、型号和归属、数量、电路、指派灯光活动、全使用者使用寿命及上游已含部件 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_fixed_led_batten | operate_and_reset | fixed_led_batten | 可追溯订单或供应商记录 | 灯具类型、型号或归属、实际件数及必要时质量、归属工作或预留时段、累计使用 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_operated_stage_lighting | operate_and_reset | operated_stage_lighting | 可追溯订单或供应商记录 | 演出编号和日期、灯光提示签认或获准例外、复位或归还记录、交接收讫、书面验收 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_discarded_stage_led | operate_and_reset | discarded_stage_led | 可追溯订单或供应商记录 | 资产编号、实际弃置授权、称重或匹配实测质量、交接单及处理途径、资产清单覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_service | 灯光提示执行与共同收尾 | N = 现场灯光已执行并验收、约定技术交接已实际收讫且相关归还复位义务已清的不同演出场数。对规定的闭合组，分别加总验收及有据失败活动的各项归属物理交换，再除以同一个 N。N = 0 时报告零且不作除法。采用期初加当期活动再扣期末在制活动，重开时核对冲回。 | 闭合合同范围、批准提示表与偏差、实际时长、归还复位记录、交接凭证与验收签认、在制台账 | 件及每件各交换数量 | massey-lighting-duties; lyceum-lighting-work; ec-pef-allocation-2021 |
| c_power | 灯光及支撑用电 kWh | 合计互不重叠的灯光实测 kWh 与有据剩余份额。时段缺表计数据时，按灯光通道或灯具及控制台状态组积分匹配的实际 W × 观测小时 ÷ 1000，含通电备用及中场待机。匹配通电阶段、灯光亮度或功率工况及控制配置。整备和自演出至收尾的计量区间不重叠，除以 N 前核对主表子表。采用场址特定电网供电。需要时只换算一次 MJ。 | 场址、电路层级与计量时间戳、相关提示负荷功率谱和时长、所影响的设施实测负荷、受益者驱动量 | 分电力地域的 kWh 每件验收服务 | doe-metering-2010; nist-si-energy; lyceum-lighting-work |
| c_equipment | 可复用器材及真实弃置 | 逐件资产的组使用份额 = 有依据的归属有效用量 ÷ 有记录的全寿命有效用量。乘以一件实物的匹配生命周期清单，按独立技术类型汇总并除以 N。匹配质量基准设备数据时方使用实测单件质量。对实退、实修及报废对账。已链接资产清单包含废物处理时，保留实际交接作证，处理负荷不再重复计入。 | 资产号、归属、全使用者实测或登记用量、剩余寿命、所需质量称量、适用的废物途径与清单边界 | 按适用交换给出每项服务的件当量或质量 | ec-pef-allocation-2021; massey-lighting-duties; lyceum-lighting-work |
| c_logistics | 货运与其他受托交通 | 按实际方式分别累加所托运灯光份额的实际载荷吨数 × 路段 km。纳入核实的回程，分摊到的空载段只由对应供方清单或匹配车辆运行清单另计一次。质量不能反映载荷能力使用时，要求供方给出有据分配与匹配活动单位。只归属已链接器材或供方清单尚未包含的运输，最后除以 N。 | 路段运单、归属货物重量、距离、空载返程与覆盖记录 | 货运 t·km 每件验收服务，其他独立据证交通采用其适用单位 | adlib-stage-operations; ec-pef-allocation-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_operated | 服务资格和验收 | 记录发令主体、实际执行的操作方及器材和电力供给方。保留现场提示执行或演出报告及客户验收。不能由费率表或灯光设计署名单独推断该场作业产出。 | 合同灯光附件、人员指派、提示与复位记录、客户验收 |
| dq_intervals | 电表及器材边界 | 保留实际连接与配置图、电表编号及区间覆盖、校准或可比实测状态谱、场馆与供方覆盖表。铭牌最大值只作工程上界，按提示估算仍需要真实状态时长。 | 灯具名单、电力及提示日志、计量重叠检查、资产台账 |
| dq_comparable | 适用限制 | 不同场馆、器材作业强度、实际执行演出时长及质量先分别保留，只有可比性有据时才合并。本 PCR 所引公开来源未提供可转用数量范围或本限定路线的服务验收。 | 投入来源、统一限定字段、可比覆盖及不确定性记录 |

## 9. 校验规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| v_gate | 计参考件前 | 要求戏剧演出完成、灯光服务验收、实际交付及合同归还复位有凭证。部分完成及取消工作不入分母，其物理负荷可追踪至适用的最终对账。 | massey-lighting-duties; unsd-stage-lighting |
| v_energy | 各时段和场址 | 查验舞台灯光和场馆常规用电成分不重叠、主子表总量对账且供应商电量不重复。扣除得到负数或无据余量时，先复核边界、时钟与单位再选用结果。 | doe-metering-2010; nist-si-energy |
| v_use | 器材归属、货运与失败情况 | 核查各已计资产、废物交接只计一次、器材全用户寿命对账、共同分摊质量或时间守恒及 N。数据集覆盖未匹配或流未经核实时以明确缺口保留审阅。 | ec-pef-allocation-2021; massey-lighting-duties; adlib-stage-operations |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 候选单元过程，表示受托舞台灯光操作。 |
| downstream_use | 采购投入所用验收戏剧舞台灯光操作服务的候选次级数据集规则。合格使用前确认兼容性并解决身份缺口。 |
| declared_unit | 1 场演出的完整经验收灯光操作服务。 |
| required_metadata | 场馆、合同与剧目、参考流限定项、报告期、电力地域、清单覆盖及供方、设备与场馆责任划分。 |
| required_quality_disclosure | 验收证据、现场计量与计算区别、已纳入生命周期、边界缺口与合理分摊变化的影响。 |
| allowed_use | 可比的操作方执行灯光且含提示控制及技术收尾。 |
| excluded_use | 灯光设计、灯具租赁、场馆经营、整场演出呈现及无法拆出灯光部分的产出。 |
| update_trigger | 器材技术、场馆或电网、提示结构及时长、验收边界、分摊或供应商覆盖发生改变。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-stage-lighting | official_guidance | [联合国统计司 CPC 3.0 说明，PDF 第 526 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 96290 纳入演艺灯光设备操作。 |
| massey-lighting-duties | extension_guidance | [Massey 剧院《专业人员与服务》，PDF 第 1–2 页，灯光操作员及舞台监督](https://www.masseytheatre.com/wp-content/uploads/2015/10/Professional_Staff-Services.pdf) | 合同岗位含设备装设、操作、撤场、复位及损坏报告。发令人与灯光操作员职责有别。 |
| massey-technical-rates | extension_guidance | [Eighth & Eight《租赁费率及人员费用》，PDF 第 4 页，人员费用](https://www.masseytheatre.com/wp-content/uploads/2025/04/MTS-Rental-Rates-2024-to-2026.pdf) | 用于识别独立技术灯光岗位的采购证据。费率不确定用量或能耗。 |
| lyceum-lighting-work | literature | [皇家 Lyceum 剧院《舞台幕后》装设与灯控台访谈](https://lyceum.org.uk/news/behind-stage-door-meet-our-lighting-team) | 技术人员描述灯光整备、测试及逐提示执行和实际使用场馆及租赁装备。自营演出用于佐证工艺。 |
| adlib-stage-operations | literature | [Adlib《John Barrowman 英国巡演》，技术制作概览与 Glorious Lighting 节](https://www.adlib.co.uk/case-studies/john-barrowman-uk-tour) | 混合巡演技术供方证实排练、现场操作、备用及共用控制台。未转用单独用量或客户验收。 |
| ec-pef-allocation-2021 | official_guidance | [欧盟委员会建议 (EU) 2021/2279，更正版附件 I §§3.2.1、4.4.4 及 4.5，PDF 第 32、59 及 87 页](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | 将功能单位、资本相关性和有物理依据的细分及分配层级适配于灯光操作。 |
| doe-metering-2010 | official_guidance | [美国能源部 FEMP 运维最佳实践指南，第 8 章 §§8.3–8.4 及 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | 用于避免重复计量的测量与分表层级，按实际技术及设施计量边界。 |
| nist-si-energy | official_guidance | [NIST SP 811，附录 B.9，能量](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | kWh 与 MJ 换算。 |
