---
pcr_id: pcr.community-social-and-personal-services.other-services.coin-operated-laundry-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 家用纺织品投币式自助洗衣服务

## 1. 范围与适用性

本规则适用于到店式商用自助洗衣房。顾客使用硬币或类硬币代币付费，自行装入普通可水洗家用纺织品，启动和卸载间歇式洗衣机，并可自行使用现场排风式滚筒烘干机。工作人员可维护场所、协助付费或说明操作界面。顾客实际操作纺织品清洗路线。Orange Laundry Company 公开说明了实际投币启动的洗衣和烘干服务，包括由顾客添加洗涤剂及选择洗衣机规格。其公布的额定容量和周期时长为场址实例。来源：`unsd-cpc3-laundry`、`orange-laundry-self-service`、`epa-watersense-laundry`。

分别建模仅洗涤和洗涤加现场滚筒烘干。仅洗涤在漂洗、离心脱水后由顾客取出并结束。洗涤加烘干在达到记录的干燥终点并取出衣物时结束，纳入追加烘干时段。范围限于交入时处于干态的家用衣物和适用的家用布草、外供饮用级自来水，以及经确认接入市政处理厂的污水管网排放。声明洗涤用水加热方式（不加热、电加热或管道天然气加热）和排风式烘干技术（电加热或管道天然气加热）。排除仅用预付卡或应用程序启动、由工作人员替顾客接收及清洗纺织品的服务（其他纺织品清洁，97130）、溶剂干洗（97120）、独立熨烫（97140）、医院或工业负载及有危险污染的负载、居家洗衣、单独烘干、专门后整理，以及未经处理排放、化粪设施处置、热泵烘干或其他热源的装置。在混合经营场所分离纳入与排除的业务。来源：`unsd-cpc3-laundry`、`pwd-laundry-pretreatment`、`pwd-treatment-train`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.coin-operated-laundry-services |
| classification_refs | CPC 3.0 97110，范围较窄（narrower）。解释性说明涵盖使用投币式自助设备进行的纺织品清洁。 |
| covered_products | 顾客在用硬币或代币启动的商用机器中自行对干态交入的家用纺织品进行间歇式水洗，可仅洗涤或连同现场排风式烘干。 |
| excluded_products | 工作人员承担的纺织品洗涤、干洗、单独熨烫、单独烘干、商用纺织品合同服务、直接排放或现场入地处置，以及采用排除的负载、设备或热源的路线。 |
| representative_product | 完成一次日常家用衣物的投币式自助洗涤，可单独声明与之关联的现场滚筒烘干。 |
| production_route | 适用负载交入 → 顾客选择程序并添加洗涤剂 → 水洗、漂洗及离心脱水 → 湿态取出或关联的排风式滚筒烘干和取出。两条路线均采集废水及残余物。 |
| market_state | 在明确的洗衣房完成并达到实际交付状态的现场服务。纺织品所有权仍归顾客。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 按所声明的自助路线清洗顾客的家用纺织品。 |
| How much | 按实测交入时干态净质量计，为 1 kg 已完成服务的家用纺织品提供洗衣服务。 |
| How well | 按记录采用适合纺织品的程序，完成洗涤、漂洗和脱水，并记录已取出及声明的终态。现场烘干须达到经该纺织品类别验证并记录的干燥判据。不得推断具有消毒功效。 |
| How long or cycle | 一条从称量和装入到成功取出的关联负载记录，包括归属于该路线的重做、中止周期及追加烘干时间。采用实际历时及处理条件。 |
| reference_flow_link | `completed_laundry_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的投币式家用纺织品洗衣服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 场址及报告期; 硬币或代币启动; 顾客自主操作; 纺织品类别; 污渍等级及干态交入条件; 实测净交入量和采集覆盖; 设备型号和可用容量; 实际负载及程序; 温度和脱水; 洗涤剂配方及投加量; 仅洗涤或关联的排风式烘干; 热源及实测终态; 完成和未完成的负载数; 重洗和追加烘干率; 外供水源; 回用配置; 污水管网及接收处理厂; 运行和资本品归属的覆盖情况。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_basis` | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 在交入时使用经校准的秤。扣除实测篮筐或袋子的皮重，在投加洗涤剂和打湿之前称量处于交入干态的纺织品。记录场址干态筛查及环境条件或调湿约定，排除明显潮湿或预浸泡的负载，并声明允许残留的污渍或非游离水分。每个成功完成的负载仅计一次交入质量。 |
| `wet_state` | 洗涤后进入烘干或取出 | 纺织品负载净质量 | kg | 在离心脱水后称量，烘干时在每次关联烘干前后以相同皮重约定称量。记录转移延迟、拆分合并及绒屑或缺失的衣物件。湿态或烘干后质量用于表征交付状态和水分，参考量采用交入干态质量。仅在服务终态等效时比较，或显式补入单独建模的烘干环节。 |
| `water_meter_basis` | 外供自来水、内部回用和纳管排放 | 体积 | L | 保留每个仪表的量值及单位。进行水质量平衡时，按与温度和水流组成相符且不确定性有记录的密度将实测体积换算成质量，并保留计量原值。计入储罐存量变化和纺织品带出的水分。 |
| `energy_fuel_basis` | 能源行及燃烧 | 能量 | MJ | 电量按 1 kWh 恰等于 3.6 MJ 换算。按燃气计量参比条件和同基准的报告期供应商低位热值换算实测体积，或以有据可查的供应商因子换算按高位热值计费的量值。分别记录加热洗涤用水及烘干机的实际燃气活动。 |
| `dose_basis` | 洗涤产品及处理助剂 | 质量 | kg | 测量每种产品使用质量。依据该配方密度将实测体积换算成质量。分别记录配方产品质量及有资料的组分质量，同一投加量只核算一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 属于顾客且可水洗的纺织品，在现场预处理、称量、装入或投加前处于声明的交入干态。 |
| starting_condition_role | 确定接受服务的纺织品净质量，识别应返还的顾客物品。洗衣服务本身不归入纺织品制造负担。 |
| product_classification_scope | 投币启动的家用纺织品自助水洗，并在有关联时纳入现场排风式滚筒烘干。 |
| recursive_input_rule | 将重复洗涤或烘干、漂洗水回流作为可追溯服务系统内的物理活动或转移。仅单独委托且可追溯的步骤可能涉及外部洗衣服务，并使该负载超出本自助服务范围。 |
| upstream_dataset_requirement | 连接地域、技术及时间相容的电力、燃气、供水、洗涤剂、助剂、设备制造安装及更换、污水纳管处理和残余物实际处理数据。 |
| disclosure | 纺织品交入及交付状态、范围和计量边界、污染物去向及处理覆盖、重做和失败处理、设备寿命归属、辅助公用工程、数据缺口和排除项。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_operating_route` | 洗涤、烘干和店面 | 纳入实际在场分拣或预处理、投料、洗涤和漂洗进水、离心脱水、顾客取出、有关联的可选烘干、设备待机、可归属的照明、通风、调温、支付设备、清洁及维护。各路线组内纳入失败及重做所耗资源。排除顾客出行、纺织品原制造以及之后的居家烘干、熨烫或穿用。 | `orange-laundry-self-service`；`epa-watersense-laundry`；`dexter-vended-dryer` |
| `boundary_sewer` | 实际洗衣设施下水至市政处理 | 追踪洗衣机排水进入实际下水设施和接收管网。纳入实际存在的现场拦截装置、筛网和泵送，含筛出固体。记录现场回用或处理后的计量纳管量，含旁路和排污；连接实际处理厂技术及处理、出水和残余物范围。初沉、生物处理、消毒、用电及污泥处理因厂而异。纳管废水作为待处理废物，只有处理链在环境出口的实际排放才计入水体基本流。纳入拦截筛渣及处理污泥的运输和最终处置，避免重复计入处理厂数据已包含的部分。 | `pwd-laundry-pretreatment`；`pwd-treatment-train` |
| `boundary_reuse` | 有记录的场内漂洗水回收 | 若安装系统回收漂洗水，计量回用回流、新水补给、溢流、排污、旁路和存量变化，纳入实际泵送、滤材更换、处理所用化学品及产生的废物。声明接收的洗涤或漂洗阶段和实测运行维护状态。回用水作为内部转移。适用本范围前，须有实际过滤或化学处理流程及污水纳管连接证据。 | `epa-watersense-laundry`；`rwqcb-laundromat-recovery` |
| `boundary_environment` | 洗涤剂、纳管污染负荷和烘干排风 | 按实际配方记录洗涤剂投入；若上游采用组分模型，逐项拆分有资料的物质，含配方的载体水，并与同一投加量核对。将实测或有理据估计的化学需氧量、生化需氧量、悬浮物、相关表面活性剂及其他重要物质作为纳管负荷属性，注明采样点、分析基准及去向。两类需氧量为耗氧指标，不作为单一化学物质排放，也不得根据投加量推导直接排放。排风式设备区分截留绒屑、检出或低于检出限的入空气排放及水分。燃气设备须区分燃料供应和现场废气，采用适用机型的实测或相容因子，每种实际物质分别列行。 | `epa-safer-choice-ingredients`；`pwd-treatment-train`；`lant-dryer-microfibres`；`epa-ap42-gas` |
| `boundary_asset_and_extensions` | 场址、资本品和未列明交换 | 纳入应归属的洗衣机、适用的烘干机、热水器、处理设备及店面辅助系统的制造、安装、修理、更换及退役。清单示例未列出的实际物质、耗材、单独废弃的包装组件、更换部件、废物和环境排放各列单独行。区分外来产品、内部转移、待处理废物和排入明确环境介质的基本流。披露遗漏及路线覆盖。 | `ilcd-allocation` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `wash` | 投料、水洗、漂洗和脱水 | required | 所有适用负载，含归属的重做及中止程序；仅在实际使用时纳入热能。 | 前景单元过程 | 每参考流 |
| `dry` | 关联的排风式滚筒烘干 | conditional | 现场滚筒烘干且与相同水洗纺织品有实测关联，已确认用电或管道天然气加热。 | 前景单元过程 | 每参考流 |
| `drain` | 洗衣排水、预处理及水回用 | required | 追踪所有洗涤废水；筛分、回收或泵送仅在经确认的实际路线中纳入。 | 前景单元过程 | 每参考流 |
| `site` | 场所、设备及服务完成 | required | 实际运营场址和报告期、已完成的路线组、辅助运行及设备寿命归属。 | 前景辅助及参考输出 | 每参考流 |

每卡代表一项流。行数量按对应路线采用相同参考基准。内部转移保留数量相等的对应行，并在汇总服务清单中抵消。有证据表明相关路线或物质存在时应用条件卡。

### 过程：投料、水洗、漂洗和脱水（`wash`）

#### 输入

##### 产品流

###### 顾客交入的干态待洗纺织品（`wash_textiles_in`）

可识别的顾客纺织品交入净质量；作为物理边界记录，不计纺织品上游制造。

- 选定流：顾客交入的干态待洗纺织品
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_load 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_load`
- 来源：`unsd-cpc3-laundry`; `orange-laundry-self-service`

###### 外供饮用级自来水（`wash_water`）

按洗衣机程序计量冷水及热水进水，含失败及重复注水；按实测供水量分配共用供水。

- 选定流：外供饮用级自来水
- 流属性/单位：体积 / L
- 数量规则：依据 cp_water 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water`
- 来源：`epa-watersense-laundry`

###### 回收的洗衣漂洗水（`wash_reuse_in`）

仅适用于经确认的运行回用回路。计量进入洗涤或漂洗阶段的水量，与 drain_reuse_out 匹配。

- 选定流：回收的洗衣漂洗水
- 流属性/单位：体积 / L
- 数量规则：依据 cp_drain 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_drain`
- 来源：`epa-watersense-laundry`; `rwqcb-laundromat-recovery`

###### 电网供电（`wash_electricity`）

实测电机、控制、机载投加和脱水，以及适用的集成电加热；分离中央热水器用电。

- 选定流：电网供电
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_power 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_power`
- 来源：`epa-watersense-laundry`

###### 电网供电（`wash_heater_electricity`）

独立电热水器适用。计量归属于洗涤的再加热及待机耗电，与 wash_electricity 分开。

- 选定流：电网供电
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_power 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_power`
- 来源：`epa-watersense-laundry`

###### 管道天然气（`wash_heater_gas`）

仅适用于洗涤用水燃气加热器，计量燃烧燃料，含应归属的恢复加热和待机。

- 选定流：管道天然气
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_power 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_power`
- 来源：`epa-watersense-laundry`; `epa-ap42-gas`

###### 家用液体洗衣剂（`wash_detergent_liquid`）

对每种液体单品计量投加的产品质量，含顾客自带剂量。采用匹配的上游数据或拆分有资料的组分，同一剂量只核算一次。

- 选定流：家用液体洗衣剂
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_dose 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_dose`
- 来源：`orange-laundry-self-service`; `epa-safer-choice-ingredients`

###### 家用粉状洗衣剂（`wash_detergent_powder`）

对实际投加的每种粉状单品测量配方干质量，纳入实际投加、损失和重复投加。

- 选定流：家用粉状洗衣剂
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_dose 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_dose`
- 来源：`epa-watersense-laundry`; `epa-safer-choice-ingredients`

###### 次氯酸钠洗衣漂白液（`wash_bleach`）

使用时分开记录溶液质量及供应商给出的有效成分比例。其他漂白品单列其流。

- 选定流：次氯酸钠洗衣漂白液
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_dose 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_dose`
- 来源：`rwqcb-laundromat-recovery`; `epa-safer-choice-ingredients`

###### 液态洗衣柔顺剂（`wash_conditioner`）

使用时，记录漂洗中加入的每个柔顺剂配方质量，并按关联负载拆分剂量。

- 选定流：液态洗衣柔顺剂
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_dose 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_dose`
- 来源：`epa-safer-choice-ingredients`; `lant-dryer-microfibres`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

#### 输出

##### 产品流

###### 离心脱水后的家用纺织品（`wash_damp_textiles`）

脱水后称量；追踪至湿态取出或 dry_textiles_in。拆分负载时用实测转移质量。

- 选定流：离心脱水后的家用纺织品
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_load 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_load`
- 来源：`epa-watersense-laundry`

##### 废物流

###### 家用纺织品洗涤原废水（`wash_effluent`）

分流前计量洗衣机排水，覆盖漂洗及离心脱水排水，连接 drain_effluent_in。不得列为直接排放。

- 选定流：家用纺织品洗涤原废水
- 流属性/单位：体积 / L
- 数量规则：依据 cp_drain 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_drain`
- 来源：`pwd-laundry-pretreatment`; `rwqcb-laundromat-recovery`

##### 基本流

###### 排入室外空气的化石二氧化碳（`wash_gas_co2`）

对燃气热水器实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

- 选定流：排入室外空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_air 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：`epa-ap42-gas`

###### 排入室外空气的甲烷（`wash_gas_ch4`）

对燃气热水器实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

- 选定流：排入室外空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_air 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：`epa-ap42-gas`

###### 排入室外空气的氧化亚氮（`wash_gas_n2o`）

对燃气热水器实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

- 选定流：排入室外空气的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_air 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：`epa-ap42-gas`

###### 排入室外空气的氮氧化物（以二氧化氮计）（`wash_gas_nox`）

对燃气热水器实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

- 选定流：排入室外空气的氮氧化物（以二氧化氮计）
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_air 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：`epa-ap42-gas`

###### 排入室外空气的一氧化碳（`wash_gas_co`）

对燃气热水器实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

- 选定流：排入室外空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_air 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：`epa-ap42-gas`

###### 排入室外空气的二氧化硫（`wash_gas_so2`）

对燃气热水器实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

- 选定流：排入室外空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_air 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：`epa-ap42-gas`

###### 排入室外空气的燃烧细颗粒物（小于2.5微米）（`wash_gas_pm25`）

对燃气热水器实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

- 选定流：排入室外空气的燃烧细颗粒物（小于2.5微米）
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_air 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：`epa-ap42-gas`

### 过程：关联的排风式滚筒烘干（`dry`）

#### 输入

##### 产品流

###### 离心脱水后的家用纺织品（`dry_textiles_in`）

只纳入转入现场烘干机的对应纺织品质量。与 wash_damp_textiles 核对并记录水分变化或拆分合并。

- 选定流：离心脱水后的家用纺织品
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_load 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_load`
- 来源：`dexter-vended-dryer`

###### 电网供电（`dry_electricity`）

计量风机、滚筒、控制、电加热设备实际加热耗电及相应待机用电。纳入追加烘干时间。

- 选定流：电网供电
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_power 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_power`
- 来源：`dexter-vended-dryer`; `alliance-vended-electric`

###### 管道天然气（`dry_gas`）

燃气烘干机适用，单独实测燃料量，与用电及中央洗水加热区分；归入实测追加烘干活动。

- 选定流：管道天然气
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_power 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_power`
- 来源：`dexter-vended-dryer`; `epa-ap42-gas`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

#### 输出

##### 产品流

###### 滚筒烘干后的家用纺织品（`dry_finished_textiles`）

取出前称量并检查所声明的终态，关联烘干路线并将原始交入基准传递至完成环节。

- 选定流：滚筒烘干后的家用纺织品
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_load 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_load`
- 来源：`dexter-vended-dryer`

##### 废物流

###### 烘干机滤网上的纺织绒屑（`dry_lint`）

将截留绒屑与废水筛渣分开称量，识别滤网清理时段及残余物实际去向。

- 选定流：烘干机滤网上的纺织绒屑
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_waste 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：`dexter-vended-dryer`; `lant-dryer-microfibres`

##### 基本流

###### 排入空气的水蒸气（`dry_water_air`）

排风式烘干时确定实测去除的纺织品净水分，校正绒屑、取走的衣物及其他质量变化。若定量燃烧生成水，须单列。

- 选定流：排入空气的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_load 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_load`
- 来源：`lant-dryer-microfibres`

###### 排入室外空气的聚酯微纤维（`dry_polyester_air`）

依据同聚合物、同设备排风实测或有据可核的方法；记录排出未捕集的部分，不计已收集绒屑或仅有总根数的纤维。其他已定量聚合物需分别列流。

- 选定流：排入室外空气的聚酯微纤维
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_air 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：`lant-dryer-microfibres`

###### 排入室外空气的化石二氧化碳（`dry_gas_co2`）

对燃气烘干机实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

- 选定流：排入室外空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_air 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：`epa-ap42-gas`

###### 排入室外空气的甲烷（`dry_gas_ch4`）

对燃气烘干机实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

- 选定流：排入室外空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_air 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：`epa-ap42-gas`

###### 排入室外空气的氧化亚氮（`dry_gas_n2o`）

对燃气烘干机实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

- 选定流：排入室外空气的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_air 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：`epa-ap42-gas`

###### 排入室外空气的氮氧化物（以二氧化氮计）（`dry_gas_nox`）

对燃气烘干机实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

- 选定流：排入室外空气的氮氧化物（以二氧化氮计）
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_air 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：`epa-ap42-gas`

###### 排入室外空气的一氧化碳（`dry_gas_co`）

对燃气烘干机实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

- 选定流：排入室外空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_air 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：`epa-ap42-gas`

###### 排入室外空气的二氧化硫（`dry_gas_so2`）

对燃气烘干机实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

- 选定流：排入室外空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_air 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：`epa-ap42-gas`

###### 排入室外空气的燃烧细颗粒物（小于2.5微米）（`dry_gas_pm25`）

对燃气烘干机实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

- 选定流：排入室外空气的燃烧细颗粒物（小于2.5微米）
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_air 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：`epa-ap42-gas`

### 过程：洗衣排水、预处理及水回用（`drain`）

#### 输入

##### 产品流

###### 电网供电（`drain_electricity`）

计量实际为本路线安装的集水泵、漂洗水回用泵或场内处理设施用电。

- 选定流：电网供电
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_power 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_power`
- 来源：`epa-watersense-laundry`; `rwqcb-laundromat-recovery`

##### 废物流

###### 家用纺织品洗涤原废水（`drain_effluent_in`）

与 wash_effluent 匹配，包含各来水及预处理前有直接追踪的旁路。

- 选定流：家用纺织品洗涤原废水
- 流属性/单位：体积 / L
- 数量规则：依据 cp_drain 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_drain`
- 来源：`pwd-laundry-pretreatment`

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

#### 输出

##### 产品流

###### 回收的洗衣漂洗水（`drain_reuse_out`）

计量筛分或处理后实际返回水量，与 wash_reuse_in 匹配，核对缓冲存量变化及单列弃水。

- 选定流：回收的洗衣漂洗水
- 流属性/单位：体积 / L
- 数量规则：依据 cp_drain 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_drain`
- 来源：`epa-watersense-laundry`; `rwqcb-laundromat-recovery`

##### 废物流

###### 排入污水管网的家用纺织品洗涤废水（`drain_sewer`）

在现场回用和处理后交接处计量纳管流量，纳管排污及旁路仅计一次。关联处理数据和浓度记录。

- 选定流：排入污水管网的家用纺织品洗涤废水
- 流属性/单位：体积 / L
- 数量规则：依据 cp_drain 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_drain`
- 来源：`pwd-laundry-pretreatment`; `pwd-treatment-train`

###### 洗衣废水筛渣（`drain_screenings`）

称量由排水筛网或绒屑拦截器去除的物质，记录干湿基准和实际收运或处理去向。

- 选定流：洗衣废水筛渣
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_waste 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：`pwd-laundry-pretreatment`; `rwqcb-laundromat-recovery`

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

### 过程：场所、设备及服务完成（`site`）

#### 输入

##### 产品流

###### 电网供电（`site_electricity`）

先扣除分阶段独立计量用电，再计入照明、通风、支付设备等可归属于服务的专用或共用设施实测用电。

- 选定流：电网供电
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_power 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_power`
- 来源：`ilcd-allocation`

###### 外供饮用级自来水（`site_clean_water`）

分开测量可归属的设备和场所清洁用水及洗涤注水，追踪清洁水排放去向。

- 选定流：外供饮用级自来水
- 流属性/单位：体积 / L
- 数量规则：依据 cp_water 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water`
- 来源：`ilcd-allocation`

###### 商用间歇式洗衣机（`washer_asset`）

依据实际配置洗衣机的质量和有证据的寿命服务份额核算；安装、维护和退役按实际清单计入一次。

- 选定流：商用间歇式洗衣机
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_assets 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`epa-watersense-laundry`; `ilcd-allocation`

###### 排风式商用滚筒烘干机（`dryer_asset`）

按实际匹配的烘干机质量及对应寿命份额归于关联烘干。逐台区分设备，维护及退役只计一次。

- 选定流：排风式商用滚筒烘干机
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_assets 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`dexter-vended-dryer`; `alliance-vended-electric`; `ilcd-allocation`

###### 洗涤用水加热器（`heater_asset`）

独立加热器按实际输送热水热量计入制造及寿命份额；集成式加热器随洗衣机计入，单独更换的除外。

- 选定流：洗涤用水加热器
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_assets 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`epa-watersense-laundry`; `ilcd-allocation`

###### 洗衣漂洗水回收泵（`reuse_pump_asset`）

实际安装时按回收泵的真实配置及寿命累计处理水量计入；单独的储罐或处理模块逐项记录。

- 选定流：洗衣漂洗水回收泵
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_assets 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`rwqcb-laundromat-recovery`; `ilcd-allocation`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

#### 输出

##### 产品流

###### 已完成的投币式家用纺织品洗衣服务（`completed_laundry_service`）

对应声明路线成功完成服务的纺织品交入干态净质量参考量为 1 千克，取出时核实。

- 选定流：已完成的投币式家用纺织品洗衣服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：通用（`generic`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_load`
- 来源：`unsd-cpc3-laundry`; `orange-laundry-self-service`

##### 废物流

###### 排入污水管网的设备清洁废水（`site_clean_effluent`）

计入归属于运行且单独排放、未计入 drain_sewer 的实际清洁废水。识别接收处理环节。

- 选定流：排入污水管网的设备清洁废水
- 流属性/单位：体积 / L
- 数量规则：依据 cp_drain 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_drain`
- 来源：`pwd-treatment-train`

###### 废弃高密度聚乙烯洗涤剂瓶（`detergent_hdpe_pack`）

采用此包装时称量或记录有据的皮重及分配用量，并采用实际去向。瓶盖、其他聚合物和纸盒按实际分别列项。

- 选定流：废弃高密度聚乙烯洗涤剂瓶
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_waste 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：`epa-safer-choice-ingredients`

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `direct_route_attribution` | 资源及共用运行量 | 优先将计量用量或观察事件归给实际洗衣机、烘干机、回收设施和关联负载组。对共用供应进行细分。无法避免的剩余共用量采用逐项独立验证的物理驱动：加热器可用实际能耗或输送热量，已有资料的处理模型可按其驱动量采用计量处理量或污染负荷，共用烘干和排风可采用经负载需求验证的开启时间，共用一般公用设施可用子系统需求或服务面积和占用时间。列明纳入路线、排除业务和已知损失的归属。份额覆盖整个边界内共用量，不得以支付金额或仅凭机器额定容量分配。 | `ilcd-allocation`；`epa-watersense-laundry` |
| `no_coproduct_credit` | 纺织品返还、重做、内部回用水和废物 | 顾客保有纺织品，完成的是一项服务产品。现场返还的漂洗水不计避免供水抵扣，因为实际补给水已计量。截留绒屑、送出废水或假设有益的残余物不抵扣。保留未完成、失败或重复运行的负担，并归于实际观察的路线和报告期。重洗后成功完成的负载计一次；放弃的负载不贡献分母。负载拆分或合并时，依据可追溯的原始干态成分质量或匹配的实测子负载质量，将其一次性归给实际完成的各部分。 | `ilcd-allocation`；`epa-watersense-laundry` |
| `lifetime_asset_share` | 设备、建筑和辅助设施 | 逐个实物资产使用一致测量的寿命驱动量，份额为纳入路线在报告期的驱动量除以资产全部纳入和排除用途的寿命驱动总量。洗衣机磨耗用实测运行周期或服务小时，烘干机用烘干时长，热水器用输送热量，污水或回用设施用计量处理量，共用建筑设施用实际时空使用。将配套制造及报废清单乘以此份额。记录序列号及配置、安装维修和更换的边界、损耗原因、累计驱动量以及已逝和预计剩余用量及其证据。核对累计实测、当期及估计剩余分配，避免期间重叠或替换设备重复计算。随数据完善更新预测，在退役时全部时间和路线份额须合计为 1。分母缺失或最后剩余份额无边界使清单不完整。 | `ilcd-allocation` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_load` | site | 交入、转移、水分及成功服务 | 秤和周期日志 | 匿名负载标识、关联洗衣机和烘干机编号、硬币或代币事件、纺织品类别及污渍和状态、皮重、交入总重、脱水后总重、烘干前后总重、完成、重做或失败状态、拆分、温度、程序及分钟数 | 称量并追踪同一负载或已称量的部分，观察并用设备日志验证实际完成及路线终态；无法全量采集时，采用有记录的分层观察外推。 按路线合计唯一完成负载交入时的干态净质量 kg；匹配的归属交换量除以该质量，得到每参考流数量。 | kg 和 min | 每个被监测的负载、阶段及事件 | 各记录覆盖共同运行期 | 各场址及其路线、机型组 | 每 1 kg 参考流 | 秤校准、匹配的周期数、分母覆盖、负载差异及不确定性。 |
| `cp_water` | wash | 外供自来水及清洁用水 | 水表读数 | 进水表、读数间隔、路线及程序、冷水和加热支路、水量、供应地点、温度、泄漏及清洁取水 | 使用支路水表或以水表校准的注水日志，验证时段及负载覆盖，和总进水表核对。 合计每参考流可归属的新鲜水，不叠加内部回用水。 | L 和 °C | 各计量周期或具代表性的程序和间隔 | 同 cp_load | 各水源、设备和店面清洁供水 | 每 1 kg 参考流 | 仪表准确度、支路及供水账单核对、泄漏或存量证据。 |
| `cp_power` | site | 分工序电力和燃料 | 分表、供应商账单及设备日志 | 表号、单位、设备或支路及工况、间隔、kWh、燃气体积和参比条件、报告期低位热值、待机、其他用途 | 用分表采集对应时序或有证据的运行与用热曲线，和全店账单核对，保留分配及换算记录。 将归属能源换算为 MJ 后除以同一路线的完成质量，得到每参考流用量。 | kWh、m³ 或 MJ、min | 各计量间隔及账单，关联设备记录 | 报告期及匹配负载 | 场址内洗衣机、热水器、烘干机、排水及辅助支路 | 每 1 kg 参考流 | 仪表核验、供应商热值基准、剩余公用量物理核对及不确定性。 |
| `cp_dose` | wash | 配方洗涤剂及添加剂 | 投加、库存和供应记录 | 负载、配方及批次、剂量质量、容器皮重、必要时的剂量实测密度、有效组分比例、洒漏及换品 | 称量各次实际投加或校准泵；进行代表性分层观察或有理据计量估计顾客自行投加量；适用时对库存投入核对。 将各路线组含重做的配方质量总量除以完成质量 kg，得到每参考流用量；组分模型受配方平衡约束。 | kg、L 和质量分数 | 各监测负载及供应品变更 | 共同负载及报告期 | 洗衣机的实际投加设备、人员及顾客 | 每 1 kg 参考流 | 产品标签或组分表、密度或供应数据、剂量差异及未覆盖的顾客量。 |
| `cp_drain` | drain | 废水、回用及纳管负荷 | 流量表、样品及接收记录 | 流程图及仪表编号、原废水、回流、排污、旁路、筛网、存量、纳管流量表、接收厂、样品时点、流量、温度、分析物、方法、浓度、检出限及接收厂数据边界 | 计量原排水及实际各支路，在相应预处理后纳管交接点采集有代表性的完整周期或流量加权时段样品；验证管网连通关系及接收处理。 合计每参考流纳管 L 及各分析物质量；比对支路平衡并抵消内部回流。 | L、kg 和 mg/L | 各计量周期或间隔和代表性负载样品；改道时更新 | 同一报告期和有代表性的厂端基准 | 洗衣排水、全部回用单元和实际纳管交接点 | 每 1 kg 参考流 | 采样点、检出限、排水路径、回收运行及处理能力和实际下游去向。 |
| `cp_air` | dry | 纺织来源纤维及现场燃烧 | 排风观察、试验和有记录的因子 | 燃料、技术、设备编号、采样风量及时段、分析物、聚合物或污染物、滤网、出口、体积、浓度、不确定性、因子版本及分母 | 采集排风样品或使用经验证的代表性设备证据。缺少采样时，将因子匹配到实测燃料、燃烧器、运行状态、控制和热值基准。 按物质分别合计归属的具名环境排放并归一为每参考流。 | kg、m³ 及单位燃料活动质量 | 各代表工况及因子或设备变更 | 匹配负载及公用工程时段；代表间歇运行及待机 | 各烘干机和燃气热水器排气口 | 每 1 kg 参考流 | 分析回收率、检出处理、燃料与因子匹配；分列因子不确定性，避免重复计入废气。 |
| `cp_waste` | drain | 筛渣、绒屑和废弃产品 | 称量及清运记录 | 流名称、点位、总重、皮重、含水基准、日期、收集量、处理及运输方 | 各次清理和各物流分别称量，与场外接收和处置记录对应；仅用实测或有文件的转换关系换算体积、质量。 汇总各归属残余物流，按每参考流归一。 | kg | 各次清理、废弃或包装库存核对 | 报告期及匹配的运行活动 | 各废物流的产生点和处置链 | 每 1 kg 参考流 | 秤及皮重验证，截留固体与空气或水相排放分离，单据匹配。 |
| `cp_assets` | site | 设备和店面寿命 | 资产和维护台账 | 编号、配置、质量或供应商清单、安装和废弃、维修和替换、磨耗驱动量、实测和估计剩余驱动量、全部路线组 | 使用设备和场所记录、成对设备仪表和有据寿命预测，保留实际安装及退役记录。 以完整核对的寿命份额归属本期清单，再将服务归属量按每参考流归一。 | kg 及物理驱动量单位 | 安装时、相关事件及报告期结束时 | 全寿命，时段不重合 | 各资产或能证明同质的资产组 | 每 1 kg 参考流 | 分母证据、供应商资产型号、各份额、剩余不确定性及退役核对。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `service_normalization` | 所有清单行 | 各组实际归属的各项交换总量除以组内成功完成且未重复计数的交入干态净质量总量 kg。归一前关联重做、中止和失败操作，包括按其类别归入仅失败所耗资源。若使用抽样的负载质量，在平衡前按设备、负载类别、程序及路线用经核实的观测数和组总数外推；报告覆盖及不确定性。 | cp_load、场址和时段及路线匹配的交换计量值 | 以实际交换单位表示的每 1 kg 参考流交换量 | `epa-watersense-laundry` |
| `water_reconciliation` | 洗涤、烘干和排水用水 | 在洗衣机，以同一平衡边界比较进入的新鲜水、回用水及纺织品或供料引入净水分，以及由体积换算的排水质量、滞留及携带水分、其他有据的水损失。在排水过程，比较计量原废水和处理补给，与回流水、纳管排放（含进入管网的排污及旁路）、截留废物含水、蒸发及存量变化。烘干机比较经非水分转移校正的进出实测质量。无法识别的不平衡标记为未解决缺口，并用表计或抽样不确定性评估闭合。 | cp_water、cp_load、cp_dose、cp_drain、cp_waste | 分开的场址用水、净纳管量和内部核对 | `epa-watersense-laundry`；`rwqcb-laundromat-recovery` |
| `sewer_analyte_load` | drain_sewer | 每个匹配的计量时段，将流量加权浓度 mg/L 乘以纳管 L，再除以 1,000,000，得到 kg。保留接收点的计量值、检出限及不确定性，比对相容的处理输入。采用实际处理过程确定残余出水和废物处置，不能从投加剂量或去除量推断未经处理的直接排放。 | cp_drain | 各时段按分析物的纳管负荷和单独有来源的处理边界 | `pwd-treatment-train` |
| `gas_exhaust` | 具名现场燃烧行 | 汇总经独立验证的实测排放，或将对应设备实际燃料活动量乘以采用相同燃料及热值基准的相容物质因子。分离热水器与烘干机活动。燃气供应数据只提供上游排放；若明确已含该现场燃烧，只采用一种现场燃烧表示。 | cp_power、cp_air | 按设备和环境介质的物质质量 | `epa-ap42-gas` |
| `asset_attribution` | 寿命资产行 | 将设备质量或匹配的供应商清单乘以报告期路线组有据的驱动量占完整寿命驱动量的比例。若设备数据未包含维护和处置，对其单独计量。 | cp_assets | 分配后的物理设备和相关寿命清单 | `ilcd-allocation` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `matched_load_chain` | 路线产出和资源投入 | 匹配时段、场址、路线和观察的纺织品质量基准。显式记录未完成程序、重做、拆分负载和不同终态。避免假设完成、路线识别缺失或用额定容量或销售笔数推断分母。 | cp_load 关联记录及仪表时段和核对。 |
| `distinct_pollutant_paths` | 废物及环境排放 | 绘制全部去向，定义分别计量或估计的物流。记录不确定性及检出限；调查空气和液体污染物缺失，不得将未监测介质的排放置零。 | 样品和排风条件、污水处理运营方数据、固体去向，以及适用时不存在的证据。 |
| `matched_site_coverage` | 前景及供应商关联 | 记录水电分表完整性、观察的洗涤剂及负载覆盖、湿重和温度或热源的实际采集、设备组合及完整资产分母。替用数据须限定适用路线，或声明清单不完整。 | 校准及证据覆盖、预期负载分层及不确定性、数据说明及资产台账。 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `verify_applicability` | 所有数据集 | 拒绝无据的支付或操作方式、范围外负载、超出供热或纳管范围的路线，以及缺少完成与取出状态证据的情况。混合场址拒绝在一个参考记录内合并工作人员承担与顾客自助的活动、或仅洗涤与关联烘干的终态。 | `unsd-cpc3-laundry`；`orange-laundry-self-service` |
| `verify_quantity` | 前景数量及计算 | 拒绝缺失、非有限或非正的组分母、未知交入皮重、以洗涤后质量替代交入质量、或完成或重做次数未经证明的情况。验证交换总量非负、明确的质量和体积基准、匹配时段，并以测量不确定性核对合理的水量、存量及终态差异。消除失配或标记不完整；存量变化可带正负号。 | `epa-watersense-laundry` |
| `verify_inputs_and_destinations` | 化学品、能源、纳管及处理 | 拒绝未知或重复计入的重要剂量、内部转移失配、未连接的处理、将适用交换无据置零、重复计入公用工程、燃料或燃烧，以及将纳管视作直接排放。加入透明的处理边界并核实实际流向。缺乏代表性证据的估计仍不完整。 | `epa-safer-choice-ingredients`；`pwd-laundry-pretreatment`；`pwd-treatment-train`；`epa-ap42-gas` |
| `verify_assets_and_closure` | 共用及寿命分配 | 拒绝资产配置或驱动边界不一致、寿命分母为零或无据、负值或超额份额、重叠、分母缺少排除的用途、资产或维修或退役重复分配。证明共用运行量及寿命资产台账在有据的测量不确定性内累计闭合。 | `ilcd-allocation` |
| `verify_comparability` | 比较使用 | 只在交入条件、纺织品及污渍分组、质量和含水终态、烘干覆盖、分配及截断、上游和废物处理覆盖一致时比较。声明所有可比的外加过程及证据。 | `epa-watersense-laundry`；`lant-dryer-microfibres` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 为声明的地区、场址和时段提供每千克已完成服务、交入时处于干态的纺织品所接受的实证、分路线投币式洗衣服务。 |
| allowed_use | 服务终态一致且数据覆盖可比的相符家用纺织品负载；必要时连接已披露的外部过程。 |
| excluded_use | 外推至所有商用洗衣、卫生或法律认证、仅预付卡或应用程序启动、干洗或专门清洗、不相符的烘干或市政处理情景，或未连接相容上游数据却声称从摇篮到出厂。 |
| required_metadata | 参考限定信息、场址和报告期、实际洗衣机和烘干机及公用工程组合、负载测量法和完成质量、重洗及待机处理、各归属的物理驱动、供应商及污水和废物处置链。 |
| required_quality_disclosure | 数据完整度及缺失流、剂量和检出限不确定性、模型数据源及代表的条件、样本和阶段覆盖、平衡和寿命份额核对、截断及排除项。 |
| update_trigger | 操作或付费方式、纺织品或代表性负载及配方、供热或烘干技术、污水处理或回用、服务终态、设备更替或影响声明清单的源数据变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-laundry | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF and printed pp. 530–531, 97110, 97120, 97130 and 97140. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=530 | 界定顾客操作投币机器的纺织品清洗，并区分干洗、其他纺织品清洁和熨烫。 |
| orange-laundry-self-service | dataset | Orange Laundry Company, Self-Service Laundry in Orange, CA, “Self-Service Laundry Clean Your Clothes Fast” and “Frequently Asked Questions,” accessed 3 December 2026. https://www.orangelaundryco.com/self-service-laundromat-orange-ca | 实际自助投币付费以及顾客操作洗衣机、投加洗涤剂和进行烘干；仅为场址观察。 |
| epa-watersense-laundry | official_guidance | U.S. EPA, WaterSense at Work §3.5 Laundry Equipment, May 2023, EPA 832-F-23-003, printed pp. 1, 3–5, 7–8, 11–12, 15. https://www.epa.gov/system/files/documents/2023-06/ws-commercial-watersense-at-work_Section_3.5_Laundry_Equipment.pdf | 设备区分，洗涤、漂洗及脱水，分表计量，对实际负载的依赖，洗水加热活动分离，以及适用的监测回用特征。 |
| pwd-laundry-pretreatment | official_guidance | Philadelphia Water Department, Industrial Waste Pretreatment Guidelines, 21 October 2013, “Laundromat” and “Commercial Laundry,” PDF pp. 4–6. https://water.phila.gov/wp-content/uploads/files/industrial-wastes-pretreatment-guidelines.pdf#page=4 | 当地污水管网采用绒屑拦截器或槽式筛网并截留固体的实例。不设通用预处理要求或去除率。 |
| pwd-treatment-train | official_guidance | Philadelphia Water Department, Wastewater, “Separate Sewer System” and “Wastewater Treatment Process,” accessed 3 December 2026. https://water.phila.gov/wastewater/ | 污水管网收集后进行筛分、沉降、生物处理、消毒及固体处理的实际运营方案示例。须记录适用于本场址的接收处理厂。 |
| rwqcb-laundromat-recovery | official_guidance | California Regional Water Quality Control Board, Colorado River Basin Region, Order R7-2019-0008, Attachment B, site schematic A–F and L–N, PDF p. 6. https://www.waterboards.ca.gov/coloradoriver/board_decisions/adopted_orders/orders/2019/0008laundry.pdf#page=6 | 该自助洗衣房的设施示意图列出洗衣机排水筛分、泵送、旁路和分开的处置路径。图中的洗衣水回用系统（LWRS）仅供参考，不能证明该系统已运行。图示化粪处置及所列量值不适用于本规则。 |
| epa-safer-choice-ingredients | official_guidance | U.S. EPA, Safer Choice Standard and Criteria, “Criteria for Safer Chemical Ingredients,” accessed 3 December 2026. https://www.epa.gov/saferchoice/standard | 区分配方组分及其功能和环境归趋，用于识别；不推定配方认证或污染物因子。 |
| dexter-vended-dryer | handbook | Dexter Laundry, C-Series T-30, T-50, T-80 Vended Dryer Operator’s Manual, 8514-234-001 REV F, pp. 3, 16–19 and 31–32. https://www.dexter.com/upl/downloads/coin-products/documents/t-30-express-c-series-vended-single-dryer-operators-manual.pdf | 实际天然气或液化石油气商用设备的投币操作、通风、绒屑收集及维护示例。本规则仅涵盖其中管道天然气路线；不得将额定值用作电力、燃料或空气排放默认值。 |
| lant-dryer-microfibres | literature | Lant et al., PLOS ONE 17(4), e0265912, 2022, Materials and Methods and Results, comparison of washing/drying stages and filter conditions. https://doi.org/10.1371/journal.pone.0265912 | 试验证实洗涤废水、烘干滤网和排气均有纤维。受控家用纺织品及设备试验用于识别路径，其测量值不作为商用排放因子。 |
| epa-ap42-gas | method_factor | U.S. EPA AP-42, 5th ed., Vol. 1, §1.4 Natural Gas Combustion, October 2026, §§1.4.1–1.4.3 and Tables 1.4-1–1.4-3. https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf | 说明燃烧物质因子需匹配设备类别和燃料基准。锅炉因子不自动转用于滚筒烘干机。 |
| ilcd-allocation | official_guidance | European Commission JRC, ILCD Handbook General Guide for Life Cycle Assessment, detailed guidance, March 2010, §7.9.2 and §7.9.3, printed pp. 255–257 and 263–268. https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf#page=275 | 先细分后分配，使用相关物理关系；场址运行和设备寿命驱动量是本规则要求从实际记录验证的方法选择。 |
| alliance-vended-electric | handbook | Alliance Laundry Systems, Speed Queen Vended Coin/Card-Operated Single Pocket Tumble Dryers, AC10-0627, ST050/ST075 specifications, PDF p. 1. https://docs.alliancelaundry.com/adv_pdf/ac10-0627.pdf#page=1 | 给出具有明确排风口及独立电加热配置的商用付费滚筒烘干机实例。额定值不作为每单位服务的实测能耗；蒸汽配置超出范围。 |
