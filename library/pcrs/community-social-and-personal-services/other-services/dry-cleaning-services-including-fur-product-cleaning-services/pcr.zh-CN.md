---
pcr_id: pcr.community-social-and-personal-services.other-services.dry-cleaning-services-including-fur-product-cleaning-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 普通服装的闭路四氯乙烯干洗

## 1. 范围与适用性

本规则涵盖由工作人员提供的商用服装护理服务，适用于护理说明及衣物状态允许四氯乙烯清洗的普通织物服装。同一闭路全封闭干进干出设备完成溶剂清洗、离心脱液和烘干。路线配备冷冻冷凝器及处理滚筒残余蒸气的内置无排风活性炭装置，并验证溶剂过滤、蒸馏和液态分水。工作人员检查衣物并在适用时局部去渍，清洗后检查并整理待交衣物。美国职业安全卫生研究所（NIOSH）的现场研究记录了美国多家实际营业门店的此类设备；Dry Cleaning Depot 调查记录了实际服装负载、干进干出设备、经营者报告的活性炭回流处理以及去渍和压烫排气罩。另一项现场研究记录了实际闭路四氯乙烯服装干洗中的预去渍、过滤及蒸馏和蒸汽压烫。来源：`niosh-depot`、`habib-pce-field`、`epa-pce-technology`。

路线仅适用于该溶剂及操作路线在记录的场址及时段具备适用资格的情况。声明报告期的法规和设备背景，包括影响再使用数据的逐步淘汰及场址限制。美国已实施四氯乙烯干洗逐步淘汰安排。不得据本规则或场址实例推断未来可用性或当前合规。要求密闭收集含四氯乙烯的工艺废物及分离水，交有记录的场外处理。排除毛皮和皮革、家具覆盖织物及工业擦拭布、专业水介质湿洗（97130）、单独压烫订单（97140）、自助投币洗衣（97110）、开放、排风型及转移式设备路线，以及烃类或硅氧烷等其他清洗溶剂。适用干洗订单中的少量水性去渍助剂或整理压烫属于该溶剂干洗服务。来源：`unsd-cpc3-drycleaning`、`epa-pce-phaseout`、`epa-pce-waste`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.dry-cleaning-services-including-fur-product-cleaning-services |
| classification_refs | CPC 3.0 97120，范围较窄（narrower）。联合国统计司解释包括服装及其他纺织品、毛皮和皮革制品的干洗。 |
| covered_products | 由工作人员在配备冷冻冷凝及无排风二级活性炭吸附的单台闭路设备中使用四氯乙烯提供的服装干洗服务。 |
| excluded_products | 水介质湿洗、独立压烫、其他溶剂或设备控制配置、毛皮或皮革及其他超出范围的物品、未经处理而排放工艺接触水、独立场外清洗或配送。 |
| representative_product | 一个采用四氯乙烯清洗普通织物服装且按记录的工艺和放行判据验收的服务组，例如符合条件的机织长裤和夹克。 |
| production_route | 接收及护理条件和状态检查 → 适用衣物分拣和实际去渍 → 闭路四氯乙烯清洗、离心脱液及烘干 → 溶剂回收及残余物处理 → 质量检查、必要整理和衣物交还。 |
| market_state | 在经营者交接点完成顾客服装的护理服务，已交还顾客或指定代理。尚待取走的服装作未完成存量追踪。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在经营者声明的交接点交还达到约定护理状态的已用四氯乙烯清洗的服装。 |
| How much | 在处理前观测的交入干态质量基准上，为 1 kg 已验收服装提供服务，扣除衣架及载具。 |
| How well | 作业前确认护理方式相容。完成后检查约定的去渍结果、干态、服装完整性以及必要的外观整形，记录接受的例外情况及实际放行。按单件衣物要求实施检查，并控制材料和辅件变化的判定基准。周期末的蒸气信号反映设备控制状态，不能作为衣物洁净度或溶剂残留的判据。 |
| How long or cycle | 一条从检查称量至放行的订单记录，纳入实际预处理、烘干及整理、重洗和现场留置时间。将中止或失败的订单归入同期路线的负担，不计入服务产出。 |
| reference_flow_link | `accepted_apparel_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的闭路四氯乙烯服装干洗服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 场址及运行时段; 衣物类别及纤维类型; 护理及污渍条件; 交入干态质量及扣皮方法; 批次及订单追踪; 四氯乙烯等级及交付数量; 设备型号及制冷剂; 冷凝器及活性炭控制状态; 运行和重复处理周期; 实际去渍及整理; 衣物放行状态及留置时间; 空气出口及衣物溶剂残留测量; 接触水和残余物去向; 资产寿命归属及数据覆盖。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `intake_and_acceptance` | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 使用经校准的秤，在溶剂、蒸汽或局部处理前测量，扣除实测载具及纳入皮重的标记。采用符合有记录的环境或调湿约定的干态交入服装。识别期末留置的在制衣物，使用与实际放行的相同衣物关联的交入质量，且仅计一次。打湿、预浸泡或不可追溯的交入物不纳入验收组。 |
| `liquid_identity_and_mass` | 溶剂、去渍化学品、分离水及残余物 | 质量 | kg | 将四氯乙烯（PCE，CAS 127-18-4）作为物质标识。仅有体积时，采用与测量条件相符且有记录的液体密度换算。废物按实测质量或实测体积与匹配的组成和密度，按同一湿基下有代表性的浓度计算其四氯乙烯含量。不得将废物总重作为溶剂质量，或将四氯乙烯与三氯乙烯合并。 |
| `air_basis` | 溶剂及其他空气排放 | 质量 | kg | 以质量浓度对匹配的净排气量或其他证实的放散体积及时段积分。气体体积浓度按实际气体条件和物质身份换算。按质量归一，不使用 ppm 或人员暴露量。相关时扣除室外进气背景，保留不确定性及低于检出限的处理。 |
| `utility_basis` | 热能、蒸汽及用电设备 | 能量 | MJ | 送达的电量按 1 kWh 恰等于 3.6 MJ 换算。外供蒸汽按计量供汽和实测供回条件求净输送焓。场内制汽应计制汽所耗公用工程及水，内部热能仅用于分配或计量活动。记录实测公用工程量，不采用设备铭牌功率。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在接收时已识别的顾客所有的干态织物服装，已按所选四氯乙烯路线和记录的放行判据作适用性核查。 |
| starting_condition_role | 确认订单、衣物类别、交入净量及任何进入时携带的污染物或溶剂。清洗服务不将再用衣物的上游制造负担归入本服务。 |
| product_classification_scope | 工作人员按有据的无排风干进干出配置对适用服装提供溶剂干洗，含一体化准备和必要整理。 |
| recursive_input_rule | 同一件衣物的重洗是路线内重复加工。外部清洗的批次属于单独提供的服务；本规则要求核心周期由场内可追溯执行并将外包分离。 |
| upstream_dataset_requirement | 连接实际溶剂等级、处理添加剂、公用工程及材料供应、设备制造及更换、废物运输和有据的处置或回收。追踪随服装交还的四氯乙烯质量，以保持下游归趋一致。 |
| disclosure | 场址、时段、服装护理及交入和终态、溶剂回收和蒸气控制覆盖、净溶剂及存量基准、产品带出、空气和废物分析覆盖、接收处理、排除项及失败订单归属。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `garment_route_boundary` | 所有适用订单 | 纳入交入分拣、相容性及污渍检查、有记录的预去渍、人工搬运、一条封闭的清洗及脱液和烘干路线、回收、放行评估、实际必要的蒸汽处理或压烫、包装及交接前的场内留置。纳入归属的重做和失败。验证面料、染料、辅件及护理标签与溶剂相容。排除顾客出行、独立维修或改衣、衣物的生产和穿用以及单独压烫或湿洗。 | `unsd-cpc3-drycleaning`；`habib-pce-field`；`iso-pce-care` |
| `closed_loop_cut` | 工艺循环及公用工程 | 追踪设备内从清洗和脱液至过滤或蒸馏净化、从烘干至冷凝、从蒸气精处理或脱附至回收液及实际安装的分水器。核对内部回流点四氯乙烯质量及品质，确认各控制设备实际运行。分别声明蒸汽需求、冷却补水、制冷、待机及空载准备。循环溶剂总量仅作工艺处理量，服务清单消除对应的内部抽取和回流。 | `epa-pce-process`；`epa-pce-technology`；`niosh-depot` |
| `site_air_cut` | 去渍、设备、留置及整理产生的空气排放 | 追踪注液和转移、设备密封及门操作、蒸馏和废物操作、去渍、压烫及衣物留置导致的四氯乙烯至实际室外环境出口。纳入排气罩或房间围护排风、弥散出口和报告期实际发生的非正常排放。处理前的内部蒸气和作业场所及呼吸带浓度作为诊断观测。每种具名物质跨场址的空气质量只报一次，对可独立观测的不同出口分开记录。将放行衣物携带的残留四氯乙烯作为产品带出，与实测场内空气排放分开。 | `epa-pce-process`；`epa-pce-technology`；`niosh-depot`；`epa-fabric-retention` |
| `contained_residue_cut` | 含四氯乙烯接触水及残余物 | 产生时分别称量蒸馏釜底物、废滤芯、滤饼、炭介质、受污染绒屑及送出的液体溶剂。在实测接触水中只计入一次冷凝分水或活性炭再生来的水相四氯乙烯；实际密闭收集的去渍排水若另行处理则分列。将已分类废物及接收凭据连接至带运输的具体处理、再生或处置。分别记录废物总量和实测四氯乙烯含量。适用路线对含四氯乙烯接触水进行密闭收集并在场外处理。无控制的直接排放需记录实际接收介质，并重新评价适用性。 | `epa-pce-waste`；`epa-pce-process` |
| `ancillary_and_extension_cut` | 资本品、辅助材料及未列交换 | 纳入应分配的干洗机、冷凝设备、吸附及回收设施、整理设备和场址设施的制造、安装、维修、更换及退役，避免重复计入设备内置部件。纳入实际包装返还或报废、通风及工作耗材。清单示例未列出的实际重要溶剂、去渍组分、制冷剂、各包装部件和环境排放均单独列流及定量方法。符合范围的偶发四氯乙烯释放按环境介质分别追踪，并披露常规服务边界以外的污染或修复。 | `ilcd-allocation`；`epa-pce-technology`；`epa-pce-waste` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `receive` | 接收、检查及局部去渍 | required | 检查每个适用订单。去渍时需有污渍、衣物和实用产品的证据。 | 前景准备 | 每参考流 |
| `cycle` | 单滚筒四氯乙烯清洗、脱液及受控烘干 | required | 使用同一台适用闭路设备，冷凝器及活性炭装置处于运行状态。纳入重做及启动准备。 | 前景服装处理 | 每参考流 |
| `reclaim` | 溶剂净化回用及受控残余物交接 | required | 验证实际液相过滤、蒸馏、冷凝分水及回流。按处置边界表征残余物。 | 溶剂循环及废物分离 | 每参考流 |
| `finish` | 验收、整理及放行 | required | 验证实际放行；仅纳入实际蒸汽处理或整形，关联留置时间和带出四氯乙烯。 | 前景参考产出 | 每参考流 |
| `support` | 全场空气排放、辅助设施及资本品 | required | 将实际空气释放及场址公用工程归属于声明服务；记录资产寿命范围。 | 前景环境释放及资本品 | 每参考流 |

每卡仅表示一项材料、公用工程、废物或基本流。内部衣物及溶剂转移保留经实测匹配的两端。废物组成作为总量转移属性，不能重复计入环境释放。

### 过程：接收、检查及局部去渍（`receive`）

#### 输入

##### 产品流

###### 顾客干态交入的织物服装（`incoming_apparel`）

去渍或蒸汽处理前称量已识别的衣物并扣除载具。衣物具有可识别的四氯乙烯残留时单独记录带入量。

- 选定流：顾客干态交入的织物服装
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_orders 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_orders`
- 来源：`unsd-cpc3-drycleaning`; `habib-pce-field`

###### 外供自来水（`spot_water`）

仅计入实际局部去渍或垫材冲洗的实测水。追踪收集的冲洗液。

- 选定流：外供自来水
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_supplies 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_supplies`
- 来源：`habib-pce-field`

###### 水性纺织品去渍配方剂（`spot_aqueous_formulation`）

按供应商及产品记录实际施用的每种配方；若上游采用组分清单，按组成证据记录各已知物质并与同一剂量核对。

- 选定流：水性纺织品去渍配方剂
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_supplies 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_supplies`
- 来源：`habib-pce-field`

###### 去渍用四氯乙烯（`spot_pce`）

仅在实际去渍使用此已识别物质时适用。测量从供应库存的净转移，将内部投用与场址新购分开。

- 选定流：去渍用四氯乙烯
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_solvent 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_solvent`
- 来源：`epa-pce-phaseout`; `habib-pce-field`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

#### 输出

##### 产品流

###### 已确认可用四氯乙烯清洗的服装（`sorted_apparel_out`）

将可追溯的已预检或去渍衣物送入明确的适用批次，关联交入干态质量及实际测得的转移质量。

- 选定流：已确认可用四氯乙烯清洗的服装
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_orders 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_orders`
- 来源：`habib-pce-field`

##### 废物流

###### 含四氯乙烯的去渍冲洗废液（`spot_pce_rinse`）

与分离水分开收集时，计量该废液及四氯乙烯含量，验证密闭交接的处理去向。

- 选定流：含四氯乙烯的去渍冲洗废液
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_residue 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residue`
- 来源：`epa-pce-waste`

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

### 过程：单滚筒四氯乙烯清洗、脱液及受控烘干（`cycle`）

#### 输入

##### 产品流

###### 已确认可用四氯乙烯清洗的服装（`sorted_apparel_in`）

按同一衣物和批次匹配 sorted_apparel_out，记录再次处理标识，不重复交入质量。

- 选定流：已确认可用四氯乙烯清洗的服装
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_orders 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_orders`
- 来源：`habib-pce-field`

###### 回收的四氯乙烯（`recirculated_pce_in`）

将有唯一计量或其他记录的回流与 reclaim_pce_out 匹配。反复循环量不计为购入四氯乙烯。

- 选定流：回收的四氯乙烯
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_solvent 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_solvent`
- 来源：`epa-pce-process`

###### 送达的电网电力（`cycle_electricity`）

计量实际连接的滚筒、泵、控制、风机和冷冻冷凝设备，适用时含空载准备和待机。与其他设备分表计量。

- 选定流：送达的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_utility 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_utility`
- 来源：`epa-pce-technology`; `niosh-depot`

###### 外购工艺蒸汽（`cycle_steam`）

仅纳入供给同一滚筒实际加热的外购蒸汽。计及实测蒸汽状态及回流；场内制汽作为内部流。

- 选定流：外购工艺蒸汽
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_utility 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_utility`
- 来源：`epa-pce-process`

###### 外供自来水（`cycle_charge_water`）

测量作为溶剂配料实际投加的水。区分工艺水、冷却水及公用工程用水。

- 选定流：外供自来水
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_supplies 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_supplies`
- 来源：`epa-pce-process`

###### 四氯乙烯相容干洗配方洗涤剂（`cycle_detergent`）

测量各可识别配方的实际投加量，含后续补加。拆分配方中的水和溶剂组分，避免购入清单重复。

- 选定流：四氯乙烯相容干洗配方洗涤剂
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_supplies 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_supplies`
- 来源：`epa-pce-process`

###### 干洗级四氯乙烯（`pce_makeup_in`）

计入清洗设备实际领用的新溶剂，与去渍领用分开。核对各用途场址到货、分配领用及存量。上游来源不同的新液和外购回收液分别列流；内部回收溶剂不纳入此行。

- 选定流：干洗级四氯乙烯
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_solvent 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_solvent`
- 来源：`epa-pce-process`; `epa-pce-technology`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

#### 输出

##### 产品流

###### 脱液得到的四氯乙烯清洗液（`extracted_pce_out`）

在实际循环路线将脱出洗液追踪至计量或经核对的过滤和蒸馏进料。识别液相载体及四氯乙烯含量。

- 选定流：脱液得到的四氯乙烯清洗液
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_solvent 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_solvent`
- 来源：`epa-pce-process`; `habib-pce-field`

###### 含四氯乙烯的烘干回收冷凝液（`dryer_condensate_out`）

追踪送至分离流程的冷凝回收液。活性炭脱附冷凝液另行流转时，单独列流并记录实测溶剂含量。

- 选定流：含四氯乙烯的烘干回收冷凝液
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_solvent 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_solvent`
- 来源：`epa-pce-process`; `epa-pce-technology`

###### 滚筒卸出的四氯乙烯干洗服装（`dry_cleaned_apparel_out`）

在卸料时记录转出衣物数量及标识，含干燥周期、暂存或第二次处理。追踪物理质量，必要时关联溶剂采样。

- 选定流：滚筒卸出的四氯乙烯干洗服装
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_orders 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_orders`
- 来源：`habib-pce-field`; `epa-fabric-retention`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

### 过程：溶剂净化回用及受控残余物交接（`reclaim`）

#### 输入

##### 产品流

###### 脱液得到的四氯乙烯清洗液（`extracted_pce_in`）

在过滤或净化边界匹配 extracted_pce_out，计及容器短期存量。

- 选定流：脱液得到的四氯乙烯清洗液
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_solvent 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_solvent`
- 来源：`epa-pce-process`; `epa-pce-waste`

###### 含四氯乙烯的烘干回收冷凝液（`dryer_condensate_in`）

分水前匹配 dryer_condensate_out，分开核算游离溶剂相和水相的转移。

- 选定流：含四氯乙烯的烘干回收冷凝液
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_solvent 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_solvent`
- 来源：`epa-pce-process`

###### 送达的电网电力（`reclaim_power`）

计量回收及分离设备用电，包括独立供电的蒸馏或吸附器再生。不得重复计入集成的周期设备。

- 选定流：送达的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_utility 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_utility`
- 来源：`epa-pce-process`

###### 外购工艺蒸汽（`reclaim_steam`）

实际使用时识别蒸馏釜或活性炭再生的外购蒸汽，核对公用工程分配及冷凝液流向。

- 选定流：外购工艺蒸汽
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_utility 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_utility`
- 来源：`epa-pce-process`

###### 活性炭（`adsorber_carbon`）

采用有记录的更换新炭质量和安装时段。保留再生记录及适用的供应服务分配记录。

- 选定流：活性炭
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_supplies 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_supplies`
- 来源：`epa-pce-technology`; `epa-pce-waste`

###### 干洗溶剂过滤滤芯（`filter_cartridge_input`）

核对各安装滤芯的真实配置及称量或供应商净质量。单独供应的吸附剂或其他介质分别列流。

- 选定流：干洗溶剂过滤滤芯
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_supplies 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_supplies`
- 来源：`epa-pce-waste`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

#### 输出

##### 产品流

###### 回收的四氯乙烯（`reclaim_pce_out`）

按与 recirculated_pce_in 相同的四氯乙烯组分基准计量回到周期系统的净化溶剂；新购补充液另列归属。

- 选定流：回收的四氯乙烯
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_solvent 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_solvent`
- 来源：`epa-pce-process`; `epa-pce-waste`

##### 废物流

###### 含四氯乙烯的分离接触水（`pce_separator_water`）

计量分离器后的水相，纳入已确认流入的冷凝液。验证密闭场外交接并采用湿基四氯乙烯化验；单列游离溶剂相。

- 选定流：含四氯乙烯的分离接触水
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_residue 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residue`
- 来源：`epa-pce-process`; `epa-pce-waste`

###### 含四氯乙烯的蒸馏釜底物（`pce_still_residue`）

对抽出的釜底物称量，记录代表该批的组分结果、交接和处理。避免计入仍在釜内循环的物质。

- 选定流：含四氯乙烯的蒸馏釜底物
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_residue 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residue`
- 来源：`epa-pce-process`; `epa-pce-waste`

###### 含四氯乙烯的溶剂滤饼（`pce_filter_cake`）

计入实际单独排出收集的过滤泥渣或滤饼。收集前有回收时采用回收后的剩余物，并核对分出的溶剂。

- 选定流：含四氯乙烯的溶剂滤饼
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_residue 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residue`
- 来源：`epa-pce-waste`

###### 含四氯乙烯的废过滤滤芯（`pce_spent_filter`）

根据实际称量及四氯乙烯表征，将沥干的废滤芯与分离出的过滤固体分开记录。

- 选定流：含四氯乙烯的废过滤滤芯
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_residue 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residue`
- 来源：`epa-pce-waste`

###### 含四氯乙烯的废活性炭（`pce_spent_carbon`）

仅在废炭离开系统进行有据更换或回收时记录。经再生返用于作业的炭为内部循环。

- 选定流：含四氯乙烯的废活性炭
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_residue 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residue`
- 来源：`epa-pce-technology`; `epa-pce-waste`

###### 含四氯乙烯的衣物绒屑（`pce_contaminated_lint`）

绒屑从捕集器移出并单独分类时单独称量。保留测得的四氯乙烯比例，若与其他残余物同包装则记录归集。

- 选定流：含四氯乙烯的衣物绒屑
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_residue 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residue`
- 来源：`epa-pce-waste`

###### 废弃液态四氯乙烯清洗溶剂（`pce_spent_solvent`）

称量实际送场外处理或回收的液体，保留组分及回收去向。已记录的净化工艺溶剂仍属内部流。

- 选定流：废弃液态四氯乙烯清洗溶剂
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_residue 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residue`
- 来源：`epa-pce-waste`

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

### 过程：验收、整理及放行（`finish`）

#### 输入

##### 产品流

###### 滚筒卸出的四氯乙烯干洗服装（`dry_cleaned_apparel_in`）

按订单和工序历史与 dry_cleaned_apparel_out 匹配；将整理失败结果关联后续重做或拒收。

- 选定流：滚筒卸出的四氯乙烯干洗服装
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_orders 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_orders`
- 来源：`habib-pce-field`

###### 送达的电网电力（`press_power`）

计量实际使用设备、真空和压烫辅助设施用电。分配归属待机用电，排除独立销售的压烫。

- 选定流：送达的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_utility 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_utility`
- 来源：`habib-pce-field`; `niosh-depot`

###### 外购衣物整理蒸汽（`press_steam`）

计量与已清洗衣物关联的整理外购蒸汽。场内制汽作为内部量，制汽资源记在供应环节。

- 选定流：外购衣物整理蒸汽
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_utility 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_utility`
- 来源：`habib-pce-field`

###### 低密度聚乙烯衣物袋（`garment_bag`）

仅在物料身份经确认且实际交给顾客时纳入。计量发放净重，并按可证实的使用基准处理回收使用的包装。

- 选定流：低密度聚乙烯衣物袋
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_supplies 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_supplies`
- 来源：`habib-pce-field`

###### 钢丝衣架（`handover_hanger`）

根据发放的钢丝衣架实测质量和实际返还及再用基准建模；其他材料及部件分别列行。

- 选定流：钢丝衣架
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_supplies 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_supplies`
- 来源：`habib-pce-field`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

#### 输出

##### 产品流

###### 已完成的闭路四氯乙烯服装干洗服务（`accepted_apparel_service`）

参考量为按交入干态计量的关联已验收服装 1 千克。保留交接证据及服装随带的有记录的溶剂量属性。

- 选定流：已完成的闭路四氯乙烯服装干洗服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：通用（`generic`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_orders`
- 来源：`unsd-cpc3-drycleaning`; `iso-pce-care`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

### 过程：全场空气排放、辅助设施及资本品（`support`）

#### 输入

##### 产品流

###### 送达的电网电力（`facility_power`）

扣除设备独立计量量后，记录可归属的局部排风、整体通风、照明、冷却水泵和店面控制实测用电。

- 选定流：送达的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_utility 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_utility`
- 来源：`niosh-depot`; `ilcd-allocation`

###### 外供自来水（`plant_makeup_water`）

测量实际单列的冷却或制汽补水支路流量。核实洁净公用工程水流向并识别可能的交叉污染。

- 选定流：外供自来水
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_utility 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_utility`
- 来源：`epa-pce-process`

###### 闭路四氯乙烯干进干出干洗机（`dry_to_dry_asset`）

采用实际配置设备质量和有据的寿命驱动量。集成式冷凝器、溶剂蒸馏釜和炭容器计入同一资产边界，单独替换的除外。

- 选定流：闭路四氯乙烯干进干出干洗机
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_assets 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`epa-pce-technology`; `ilcd-allocation`

###### 商用服装蒸汽压烫机（`press_asset`）

采用实际设备清单和对应整理路线物理寿命份额，分母含其他用途。

- 选定流：商用服装蒸汽压烫机
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_assets 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`habib-pce-field`; `ilcd-allocation`

###### 独立干洗溶剂蒸馏釜（`separate_still_asset`）

单独安装时，按实际配置和有据的寿命溶剂处理量归属；与集成设备资产范围核对。

- 选定流：独立干洗溶剂蒸馏釜
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_assets 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`epa-pce-process`; `ilcd-allocation`

###### 送达的电网电力（`steam_generator_power`）

场内电制汽时，单独计量实际电量并分配供汽负荷，不重复将内部蒸汽计作外购。

- 选定流：送达的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_utility 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_utility`
- 来源：`epa-pce-process`

###### 管道天然气（`steam_generator_gas`）

场内以管道天然气制汽时，将实测燃料和计量条件匹配报告期供应商低位热值和声明的分配。燃烧排放与燃料供应分开。

- 选定流：管道天然气
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_utility 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_utility`
- 来源：`epa-pce-process`; `epa-ap42-gas`

##### 废物流

该过程组中实际发生的交换须分别列为原子流行。

##### 基本流

该过程组中实际发生的交换须分别列为原子流行。

#### 输出

##### 产品流

该过程组中实际发生的交换须分别列为原子流行。

##### 废物流

###### 排入污水管网的非接触式冷却排污水（`cooling_blowdown`）

在单独排放且证实无工艺接触时，计入实际冷却排污水及处理；分类前调查交叉污染。

- 选定流：排入污水管网的非接触式冷却排污水
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_utility 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_utility`
- 来源：`epa-pce-process`

##### 基本流

###### 排入室外空气的四氯乙烯（`pce_to_air`）

采用实测环境边界释放或有据的同路线场址模型。追踪工艺及服务事件来源，不将内部或人员浓度作为排放相加。纳入交接前的放散。

- 选定流：排入室外空气的四氯乙烯
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_air 得到每 1 kg 参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：`niosh-depot`; `epa-pce-technology`; `epa-pce-process`

###### 释放至土壤的四氯乙烯（`pce_to_soil`）

仅在声明作业期内实际发生并有单独证据时记录；已收集泄漏物和历史修复不计入此释放。

- 选定流：释放至土壤的四氯乙烯
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_residue 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residue`
- 来源：`epa-pce-waste`

###### 释放至地下水的四氯乙烯（`pce_to_groundwater`）

仅用于实测或有据的场址直接流入地下水的释放，不重复计入已归入土壤并在归趋中迁移的四氯乙烯。调查范围及历史归属。

- 选定流：释放至地下水的四氯乙烯
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_residue 得到每 1 kg 参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residue`
- 来源：`epa-pce-waste`

###### 排入室外空气的化石二氧化碳（`support_gas_co2`）

对燃气蒸汽发生器实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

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

###### 排入室外空气的甲烷（`support_gas_ch4`）

对燃气蒸汽发生器实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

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

###### 排入室外空气的氧化亚氮（`support_gas_n2o`）

对燃气蒸汽发生器实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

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

###### 排入室外空气的氮氧化物（以二氧化氮计）（`support_gas_nox`）

对燃气蒸汽发生器实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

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

###### 排入室外空气的一氧化碳（`support_gas_co`）

对燃气蒸汽发生器实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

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

###### 排入室外空气的二氧化硫（`support_gas_so2`）

对燃气蒸汽发生器实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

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

###### 排入室外空气的燃烧细颗粒物（小于2.5微米）（`support_gas_pm25`）

对燃气蒸汽发生器实测该具名物质，或采用与设备及燃料匹配的因子计算。保留因子及检出覆盖信息。其他实际重要物质分别列出。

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

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `physical_subdivision` | 共用场址及设备 | 优先按实际仪表、溶剂储罐、批次和订单关联进行细分。对剩余共用溶剂损失和回收，按溶剂或定量损失来源选择有据的活动量，例如各负载组实测开门事件、有计量的循环溶剂处理量或化验的残余四氯乙烯。共用供热采用实测热量或供汽负荷，通风采用实测风量和设备负荷。待机依据实测物理时长；仅在场所负荷实际由使用面积及占用时段驱动时采用面积和时间。将全部用途、损失及排除业务纳入分配池并合计核对。营业额、仅购入溶剂量和人员数不能确立物理分配。 | `ilcd-allocation`；`niosh-depot` |
| `attempts_and_recovery` | 失败订单、重复处理及回收溶剂 | 每次尝试与可追溯订单和衣物或明确的同质服务组关联。将全部清洁、重复去渍、再次压烫、失败或中止周期的投入与释放归属于造成这些活动的同一适用路线。每件最终验收交还的衣物只计一次参考分母，即使经过多次处理。内部回收四氯乙烯是物理回流，不形成销售共产品或避免生产抵扣。场外回收以有计量和实际去向的废物处理表示；如果使用相容计划的独立分配方法，应披露且不得重复计入避免溶剂。 | `ilcd-allocation`；`epa-pce-waste` |
| `capital_service_share` | 设备、蒸气回收、蒸馏釜、压烫及场所 | 逐个物理资产，将设备在同一使用边界内报告期归属的活动量除以其完整寿命活动量。干进干出设备采用有据周期数或运行小时，独立釜采用实测循环或蒸馏溶剂处理量，压烫设备采用实际压烫或蒸汽负荷，场所设施有因果依据时采用有记录的服务空间和时间。纳入其他产品、有关的待机或停机负荷、已发生和预测的剩余活动。将份额应用于同一配置的制造、安装及退役清单。核对各部件和维修事件及不重叠期间、不同路线份额，至寿命末累计归一。以投运、计数和有据服务历史支持剩余寿命估计，寿命总量未知属于证据不完整。 | `ilcd-allocation` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_orders` | finish | 交入、转移、交接及产品带出 | 校准称量、订单及受控采样 | 订单和单件标识、干态交入毛重及皮重、纤维及辅件、护理说明、污渍及先前处理、各次尝试和周期标识、终态、留置时间、验收与交接、交出净质量及抽测四氯乙烯含量 | 称量并关联实际服装或有明确标识的已称量子组。依据订单及状态检查评价验收结果。溶剂带入和放行带出重要时，采用经验证的方法及能代表纤维、整理或留置状态的分层采样。核对留置在制品并分开记录作业暴露及设备诊断。每件相符服装的交入干态质量只合计一次，将归属资源和产品属性按该总量归一。 | kg、min、mg/kg | 每个订单和转移；代表性的匹配服装化验 | 同一报告期并核对未完成组期初和期末量 | 单个有资料场址、服装和整理组及实际交接 | 每 1 kg 参考流 | 秤及化验校准、服装标识、通过的状态检查和实际交接证据。 |
| `cp_solvent` | reclaim | 纯溶剂购入及内部转移 | 供应凭据、库存和液相读数 | 溶剂等级及批次、接收及领用体积和温度、密度、纯度、罐和蒸馏釜存量、回流、去渍领用、活性炭装填及介质库存、冷凝器及回收设施状态 | 称量液体或将经校准的计量或液位与供应商密度和实际相组成匹配。游离液、介质及其他滞留溶剂采用同一物理边界记录期初和期末。核对新液接收、库存和实际工序或批组归属，抵消匹配的内部转移。按该服务分母归一实测四氯乙烯。 | kg、L、质量分数、°C | 各事件和计量时段，核对期初和期末库存 | 共同报告期和一致的截止点 | 干洗设备、储料处、去渍台、蒸馏釜、吸附和回收设施 | 每 1 kg 参考流 | 接收凭据与量具相符、不确定性、回收拓扑及四氯乙烯物质组成证明。 |
| `cp_supplies` | receive | 添加剂、包装、活性炭和滤芯采购 | 供料、投加或材料检查 | 产品及相关组分标识、有据组成、密度、皮重、样本剂量、包装单位及质量、补充及退回、滤芯或介质批号或序列号 | 按库存和发放量计量或核对实购实耗。匹配适用组分及批次，不重复计入完整配方和各上游成分。与返还和废物记录核对。采用声明路线耗用并按匹配的验收质量归一。 | kg、L、质量分数 | 接收、投加或变更及报告期末 | 匹配期间并核对库存变化 | 投加点、操作人员、设备或备件及包装 | 每 1 kg 参考流 | 安全数据表或其他供方组成证据、称量及校准投加装置、包装材料和返还记录。 |
| `cp_utility` | support | 热、制冷、通风及水 | 分表、运行记录、供应商说明 | 仪表及公用工程种类、蒸汽质量和状态、回流冷凝水和状态、电量、水流、天然气量和参比条件及低位热值、运行或待机、店内其他用途 | 将真实工艺、工序及回收设备匹配到分表或经验证的估计。分配待机后与购入总量核对；按路线计量实际公用工程使用和排出。外购蒸汽和场内制汽分开。按匹配验收质量归一物理归属。 | kWh、MJ、kg、m³、min、°C | 各负荷时段连同账单及服务事件 | 场址报告期及匹配负载 | 按场址分列设备、压烫、回收及共用供给或通风 | 每 1 kg 参考流 | 计量校准、供回记录、实测分配权重及平衡。 |
| `cp_air` | support | 净空气溶剂、燃烧或其他释放 | 出口实测、围护估计及支路事件日志 | 物质、室外背景、浓度及时间基准和捕集比例、气体体积及状态、出口、事件类型、局部排风重叠、控制状态、适用燃料、检出及不确定性 | 绘制所有实际排出点。测量同一运行状态下出口浓度与气量，或确证等效的场址实测或划分模型。覆盖装料、卸料放散、泄漏、维修、压烫、去渍和暂存及待机。共用出口下难以区分的事件须有合理的定量证据。只将实际出室外或明确环境边界的释放按匹配服务质量归一。 | kg、mg/m³、m³、min | 样本时段覆盖代表性的运行和异常事件 | 与报告事件、运行小时及服务组一致 | 场址围护及可独立识别的排放出口 | 每 1 kg 参考流 | 仪器校准、采样点和代表性、通风平衡、检出限、外推及不确定性。 |
| `cp_residue` | reclaim | 固体、水及液体溶剂外运和非空气事件 | 称量及化验、接收方和事件记录 | 废物流标识、毛重和皮重、湿质量或体积和密度、湿基四氯乙烯比例、分析方法及检出限、批次、日期、留置容器内量、运输和最终去向、发生释放时接收介质 | 逐项表征收集废物及处理和运输去向，核对积存和外运，同一批次不重复。分开收集的泄漏物及环境释放。采用匹配的四氯乙烯浓度和废物质量。将归属物流及物质量按相符的服装验收质量归一。 | kg、L、mg/L、mg/kg | 每次收集、代表性抽样或事件及各次运输 | 共同运行期及期末储存核对 | 固体容器、接触水罐、过滤或制冷维护环节、明确接收介质 | 每 1 kg 参考流 | 化验及不确定性、联单和场外接收、批次与接收介质的独立处理。 |
| `cp_assets` | support | 专用或共用设备和资本品 | 资产及维护历史 | 设备编号及配置、供应商清单、净质量、安装及退役日期、实测负荷和全部使用组、变更、估计剩余可用量及证据 | 验证设备物理边界、是否集成及维护更换件。在关联的周期、热量或通量记录中追踪因果活动，在各期间和服务使用一致寿命分母。先归属资产量，再按已验收质量归一。 | kg 及物理驱动量单位 | 投运、续用或修理事件、报告期结算和退役 | 整个寿命和不重叠的报告期分段 | 各场址设备、单独计量设备及有依据的共用基础设施 | 每 1 kg 参考流 | 历史实际负荷、有边界的预测及供方记录、路线和时段核对、防止重复。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_service` | 所有清单行 | 将各直接采集或物理分配的服务交换量除以同组内唯一验收并交还的衣物交入干态净质量总和 kg。使用一致的截止条件纳入失败、重复及跨期未完成存量的归属。实测子样本需外推时，先记录全部分层、实际订单数及允许的质量等效条件，再应用此比值。 | cp_orders; 同组的归属活动量 | 用各自单位表示的每 1 kg 参考流交换量 | `niosh-depot` |
| `site_pce_balance` | 场址四氯乙烯台账 | 期初四氯乙烯存量、接收纯四氯乙烯及有关的实测带入量之和，等于期末存量、送出废物及转移中的四氯乙烯、交出服装残留、按介质分列的现场环境释放和未解释的有符号差额之和。存量涵盖储罐、蒸馏釜、结合在介质中的溶剂、暂存废物及留置服装。边界内流包括来料混合物中的四氯乙烯。新到货、场外再生溶剂和随配方送达的四氯乙烯分列。内部回流与领用抵消。记录差额并与不确定性比对。差额可用于限制未知去向，但不能证明空气释放或其他路径。 | cp_solvent; cp_orders; cp_residue; cp_air; cp_supplies | 闭合的四氯乙烯质量台账、未解释差额及单独路径估值 | `epa-pce-process`；`epa-pce-waste`；`epa-fabric-retention` |
| `pce_waste_contents` | 各含四氯乙烯的残余物及接触水出口 | 将扣除容器后的物流总质量 kg 乘以化验所得湿基四氯乙烯质量分数。对实测液体体积及 mg/L 浓度，将匹配的 L 和 mg/L 相乘并除以 1,000,000 得四氯乙烯 kg，保留各相区分。整个废物流质量独立与实际转运和去向关联。 | cp_residue; cp_solvent | 废物总质量及守恒物质质量，以 kg 表示 | `epa-pce-waste`；`epa-pce-process` |
| `net_air_release` | 室外排放 | 对各独立出口，在相同时间内用扣除匹配背景的浓度乘以该点实际风量及间隔求和并换算 kg。使用有净释放、代表性及已知重叠途径证据的代表性测试或质量通量模型。覆盖同样出口范围一次的等效汇总估计可替代各分支测量。结果不含服装携带和声明时段内仍留在作业房间的累积量。 | cp_air; cp_orders; cp_utility | 按具名物质及环境出口列示的质量 | `niosh-depot`；`epa-pce-process` |
| `lifetime_attribution` | 资本品交换行 | 将不重叠的适用作业驱动量占比乘以同一资产系统的清单或实测质量。总寿命驱动量包括全部用途和因老化可归属的非生产状态；按参考量归一前核对寿命已分配和预计份额。 | cp_assets; cp_orders; cp_solvent; cp_utility | 归属于服务的设备质量或供应商清单，以及完整份额核对 | `ilcd-allocation` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `equipment_and_batch_binding` | 适用性和参考量 | 要求服装、溶剂、设备及批次证据相互关联；验证精确安装的闭路设备及运行的控制，不能仅凭设备代际标识。记录验收状态及实际交接；不得仅依滚筒传感器、污渍或凭据推断排放。 | 设备记录、控制状态、服装追踪及验收台账。 |
| `chemical_pathway_coverage` | 质量及介质完整性 | 完整呈现声明边界内全部具名四氯乙烯路径，包括衣物残留、实际内部转移两端、场内进入空气的排放、各外运废物流实际质量、任何偶发释放及库存变化。未检出须记录分析限和敏感性评估；未观测路径须有依据或标识缺口，不得置零。 | 精确化验或计量窗口、期初及期末台账、成对流、接收凭证及不确定性披露。 |
| `full_service_pool` | 共同驱动、作业尝试和资本品 | 核对匹配的场址记录及全部并行用途，包括失败尝试及辅助和资本品寿命份额。设备寿命预测需有证据并在退役时闭合；工厂数据须描述不确定性及相关时间、技术覆盖。 | 计量及负载追踪、因果归属总量核对、已安装资本品记录及寿命活动估计。 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_route` | 数据集适用性 | 拒绝未确认溶剂或无独立证据的混合溶剂、排除的服装护理、转移式或开路数据、错误蒸气控制、缺少实际密闭废物处理路线、或缺少场址及期间适用性原始证据。研究当代采用或未来适用性时需独立验证其情景。 | `unsd-cpc3-drycleaning`；`epa-pce-technology`；`epa-pce-phaseout`；`epa-pce-waste` |
| `validate_service` | 产出及全部交换 | 拒绝缺失、非有限或非正的验收质量分母、替用额定机重、无据皮重、缺少验收或交接以及输出中衣物标识重复。验证重做和失败数量、批次和期间对齐，并核对已验收的材料及终态。 | `habib-pce-field`；`iso-pce-care` |
| `validate_solvent_closure` | 四氯乙烯质量和去向 | 拒绝内部循环作新溶剂重复计入、遗漏期初或期末存量、仅按作业场所 ppm 确认空气释放、以废物总重作为纯四氯乙烯、遗漏去向或抵扣未经证实的避免生产。质量差超出实测不确定性且无处理依据时应拒绝；重要物质或介质证据缺失或未解决时，清单不完整。 | `epa-pce-process`；`epa-pce-waste`；`niosh-depot`；`epa-fabric-retention` |
| `validate_allocation` | 分配及资本品 | 拒绝全部归给声明路线而未将其他用途分离、无据驱动量、寿命分母非正、时段或组件清单重叠以及超出已核对总量的份额。在取得实测数据后重新核对剩余寿命活动估计。 | `ilcd-allocation` |
| `validate_comparison` | 比较及公开声明 | 只比较相容的衣物类别、清洗和整理结果、参考质量规则、排放和带出范围、处置地域、历史适用资格、资产边界及数据集。服装后续放散采用单列的声明归趋情景连接有记录的带出量。本方法不证明护理水平、作业暴露或法规合规。 | `iso-pce-care`；`epa-fabric-retention`；`epa-pce-phaseout` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 表征已证实的工作人员闭路四氯乙烯服装干洗，采用明确的设备、服务时段、终态和地域。 |
| allowed_use | 旨在建模的适用服装案例具有相符的溶剂、实际控制、声明交接、废水和残余物处理及四氯乙烯归趋边界时，可用于过程和产品系统建模。 |
| excluded_use | 适用性未经验证的预测或未来运营；工作场所或家庭安全声明；采用替代溶剂、湿洗或独立压烫，且未匹配实际约定功能或未补入独立有据的过程时的比较。 |
| required_metadata | 参考限定信息、报告期和场址、已安装的蒸气及溶剂回收控制范围、服装分母和护理状态、装载及周期和整理及回收证据、归趋及寿命分配。 |
| required_quality_disclosure | 记录四氯乙烯逐路径和存量闭合、所有重要遗漏或估计行及不确定性、截止和携带、处理数据、采样覆盖及适用时段的材料限制。 |
| update_trigger | 溶剂、设备、蒸气阻断和控制、回收或残余物及整理路线、场址或日期适用性、护理对象或四氯乙烯路径证据及资产边界变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-drycleaning | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, printed pp. 530–531, subclasses 97110, 97120, 97130 and 97140. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=531 | 界定服装干洗并区分水洗、投币洗衣及独立压烫。本规则进一步限定衣物和设备。 |
| niosh-depot | literature | Burroughs, NIOSH ECTB 240-15, In-depth survey report at Dry Cleaning Depot, New York, November 1999, printed pp. 1–4 and 5–7. https://doi.org/10.26616/NIOSHECTB24015 | 实际干进干出作业、经营者报告的炭处理再循环、去渍及压烫排风、衣物负载及排放事件追踪的现场证据。职业暴露浓度不能给出每千克的场址排放。 |
| habib-pce-field | literature | Habib, Ahmed, Al-Muhairi and Ziad, Journal of Environmental and Public Health, 2018, Article 1732906, §§2.1–2.3 and Fig. 1. https://doi.org/10.1155/2018/1732906 | 调查四家使用四氯乙烯的店面，说明实际检查、去渍、闭路清洁、蒸馏及蒸汽压烫。研究未测定质量排放、产品残留或具体二级活性炭配置。 |
| epa-pce-process | official_guidance | U.S. EPA, Locating and Estimating Air Emissions from Sources of Perchloroethylene and Trichloroethylene, EPA-450/2-89-013, August 1989, Dry Cleaning, printed pp. 85–89 and Fig. 12. https://www.epa.gov/sites/default/files/2020-11/documents/perchloroethylene-trichloroethylene.pdf#page=96 | 支持溶剂清洗、脱液、干燥、过滤或蒸馏回流、分相和多种排放途径。图中包含超出本范围的旧设备分支，不采用历史排放因子。 |
| epa-pce-technology | official_guidance | U.S. EPA, National Perchloroethylene Air Emission Standards for Dry Cleaning Facilities Technology Review, signed technical prepublication text 20 December 2024, pp. 9–10. https://www.epa.gov/system/files/documents/2024-12/san-8391_final-rule-perc_drycleaning-mact-gact-tr-12.09.2024.admin__1.pdf#page=10 | 区分采用冷冻冷凝与二级活性炭处理的闭路配置，以及有蒸气监测的变体。仅用于技术描述，不设统一浓度或合规假设。 |
| epa-pce-waste | official_guidance | U.S. EPA, RCRA in Focus: Dry Cleaning, EPA530-K-99-005, June 1999, printed pp. 4, 7 and 11–13. https://www.epa.gov/sites/default/files/2015-01/documents/dryclean.pdf#page=9 | 区分液态溶剂回流、受污染介质、釜底物、废水和受控处理物料。不外推历史法律代码和处理量。 |
| epa-fabric-retention | literature | U.S. EPA, Evaluation of Perchloroethylene Emissions from Dry Cleaned Fabrics, EPA-600/2-88-061, October 1988, §§3.A, 3.C and 5.B–E, printed pp. 10, 13 and 37. https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=9100C58S.TXT | 布样试验舱及试验房测量表明取衣后发生释放，并受布料和处理条件影响。该研究明确其直接萃取残留的数据不可靠。不套用残留量、留置时间或释放因子。 |
| epa-pce-phaseout | official_guidance | U.S. EPA, Risk Management for Perchloroethylene under TSCA, “Managing Risks from PCE” and dry-cleaning uses, accessed 3 December 2026. https://www.epa.gov/assessing-and-managing-chemicals-under-tsca/risk-management-perchloroethylene-pce | 记录美国四氯乙烯干洗逐步淘汰及变化的法规背景。须单独核对实际日期和地点是否适用，本规则不提供合规判定。 |
| iso-pce-care | standard | ISO 3175-2:2017，第 3 版，2019 年 12 月勘误版。ISO 标准页 https://www.iso.org/standard/65154.html?browse=tc ISO 官方公开摘要 https://committee.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/06/51/65154.html?browse=ics | 公开摘要仅用于确认范围：在商用干洗设备中使用四氯乙烯干洗普通及敏感材料的织物与服装；局部污渍和去渍不在该范围内。未核验标准全文，未采用试验数值，不作符合性声明。 |
| ilcd-allocation | official_guidance | European Commission JRC, ILCD Handbook General Guide for Life Cycle Assessment, detailed guidance, March 2010, §§7.9.2–7.9.3, printed pp. 255–257 and 263–268. https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf#page=275 | 为归属型研究先细分后物理分配提供依据。驱动量和寿命闭合仍须前景验证。 |
| epa-ap42-gas | method_factor | U.S. EPA AP-42, Fifth Edition, Vol. 1, §1.4 Natural Gas Combustion, October 2026, §§1.4.1–1.4.3 and Tables 1.4-1–1.4-3. https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf | 仅在设备类别及监测适用时，用于燃气制汽的物质和活动基准；不采用默认因子。 |
