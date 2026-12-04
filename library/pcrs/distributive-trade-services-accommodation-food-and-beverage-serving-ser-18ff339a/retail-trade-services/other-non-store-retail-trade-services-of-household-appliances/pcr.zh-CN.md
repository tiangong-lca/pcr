---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-household-appliances
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含商品上游的入户直销全新完整市电家用吸尘器零售

## 1. 范围与适用性

可复用类别方法；执行所有投影交接点及采集规则。不从来源案例推断零售实测数量、合规门槛或产品寿命。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-household-appliances |
| classification_refs | CPC 3.0 62444; narrower |
| covered_products | 通过逐人入户直销交易销售的全新完整市电家用吸尘器，实际演示时采用干式抽吸。本类别涵盖跨品牌、型号、尺寸和额定功率的立式与卧式、有尘袋与无尘袋配置。声明配置g：实际电机、机身、过滤/集尘容器、电线、电压/频率、随售吸头/软管/附件、材料组成及验收条件。完整指具备承诺的全部组件。可选随售湿式清洁附件仍属于商品材料清单及上游负担，即使其使用不在本干式演示路线内。不得以品牌、SKU、精确容量或任意尺寸限制资格。 |
| excluded_products | 排除纯电池和自主机器人设备、工业危险粉尘抽取设备、湿式/洗地毯演示、二手/翻新品、租赁、单独替换组件及现场制造/维修。这些需要不同的电池/控制、危险介质、液体/试剂或加工方法。本路线排除商店、互联网/邮购、市场摊位及自动售货交易；线上预约不改变实际入户逐人交易。排除权益关闭后的消费者使用及后期处置；纳入销售方出行、失败拜访、演示、责任退货及废物。不声称某厂商的全部交易均属于此路线。 |
| representative_product | 跨品牌与配置g的完整市电家用吸尘器 |
| production_route | 原料/组件制造 -> 完整吸尘器组装 -> 供应商发运 -> 运输/储存/代表拜访 -> 入户干式演示/销售 -> 保留交付与责任退货/废物关闭 |
| market_state | 全新完整市电家用吸尘器；g声明全部随售附件；交付时未接电 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含商品上游的入户直销全新完整市电家用吸尘器零售 |
| How much | 一项完整吸尘器g的已履行原始交付权益 |
| How well | 完整、原验收合格及声明电气配置，记录原始验收条件 |
| How long or cycle | 原始队列至原始资格及责任废物完成关闭 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含商品上游的入户直销全新完整市电家用吸尘器零售 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | g及材料/电气/组件配置；供应商/批次/原始吸尘器ID；实际入户直销路线、场址、责任人和队列期间；验收及原始退换资格关闭；分别记录总交付/实物退回/退款；吸尘器数及实测净/毛质量；上游交接点和固定阶段分配；全部组件归属和寿命驱动量；来源合同/哈希；实际废物链阶段；身份及不确定性 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | 物品数量 | Item(s) | 一个Item(s)为一项原始权益的最终合格完整吸尘器履行；Q按c_output，不是实物交付、单吸尘器、退款或订单计数。 |
| m_units | all inventory rows |  |  | 仅按c_normalize归一化一次；独立采集全部原生活动及实际净/毛质量。不假定每套固定质量或材料密度。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 携带完整上游向量的供应商发运吸尘器 |
| starting_condition_role | 含商品上游的零售交接 |
| product_classification_scope | CPC3.0 62444 narrower |
| recursive_input_rule | 内部退回保留原ID与向量；不重复零售递归 |
| upstream_dataset_requirement | 精确g/交接点/哈希及固定上游阶段合同；只有需要质量修正时才须精确已审查测量记录 |
| disclosure | g及材料/电气/组件配置；供应商/批次/原始吸尘器ID；实际入户直销路线、场址、责任人和队列期间；验收及原始退换资格关闭；分别记录总交付/实物退回/退款；吸尘器数及实测净/毛质量；上游交接点和固定阶段分配；全部组件归属和寿命驱动量；来源合同/哈希；实际废物链阶段；身份及不确定性 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 通过逐人入户直销交易销售的全新完整市电家用吸尘器，实际演示时采用干式抽吸。本类别涵盖跨品牌、型号、尺寸和额定功率的立式与卧式、有尘袋与无尘袋配置。声明配置g：实际电机、机身、过滤/集尘容器、电线、电压/频率、随售吸头/软管/附件、材料组成及验收条件。完整指具备承诺的全部组件。可选随售湿式清洁附件仍属于商品材料清单及上游负担，即使其使用不在本干式演示路线内。不得以品牌、SKU、精确容量或任意尺寸限制资格。 排除纯电池和自主机器人设备、工业危险粉尘抽取设备、湿式/洗地毯演示、二手/翻新品、租赁、单独替换组件及现场制造/维修。这些需要不同的电池/控制、危险介质、液体/试剂或加工方法。本路线排除商店、互联网/邮购、市场摊位及自动售货交易；线上预约不改变实际入户逐人交易。排除权益关闭后的消费者使用及后期处置；纳入销售方出行、失败拜访、演示、责任退货及废物。不声称某厂商的全部交易均属于此路线。 UNSD确定家用器具零售及直销渠道；Kirby原站证明实际入户吸尘器演示路线，不确定类别资格、性能因子或实测数量。现有渠道扩展原文禁止将品牌等同于路线。以下方法为拟定前景采集合同。 来源所述演示包含湿式/洗地毯附件使用，未证明已观测完整仅干式演示。本干式子路线须逐交易核实；实际发生湿式演示的交易不能删去液体/清洁剂/废水负担后套用。 | unsd-624; unsd-62444; kirby-direct; kirby-demo; kirby-channels |
| reference_gate | retail_service | 一个Item(s)指一项针对一套完整吸尘器g的原始商业权益e得到履行，恰连接一个在该权益关闭后最终保留且原验收合格的实物p。替换履行同一e；额外免费补偿实物携带负担，但不增加Q。仅退款既不取消原验收也不改变实物保留。一个最终实物不能履行两个e；在新e下转售前，将较早退回/拒收权益以未履行关闭。拒收、丢失、未决或销毁实物不得履行e。记录原始完整性、声明电气配置、状态及约定验收；不得规定虚构合规门槛。功能、清洁能力、寿命及配置不同，不因各计一套而功能等价。 |  |
| demonstration | goods; electricity; handling; vacuum_waste; vacuum_chain | 逐g记录原始验收，不虚构性能门槛。以校准插座电表、时间戳及实际回路归属计量演示用电，含待机/失败拜访；不得以额定瓦数乘名义时间。待售演示实物保留原向量及实际演示负担。永久指定演示实物以T一次转出原始与累计向量至K_demo；操作服务拥有该资产，按目标演示小时占全部用户全寿命演示小时分配完整K_demo并执行capital追补，不再采购一次商品。资产后续出售只转出未分配残余负担、关闭资本台账，且为本范围外二手状态。逐次实际干式演示中，有界操作来源负责从顾客表面抽吸至集尘、滤件/尘袋维护、实际方向释放及最终尘处理。顾客原有灰尘为继承废物，绝非新制造商品，且不给清洁共产品抵扣。按occurrence/c_waste保留精确载体组成/状态、抽吸事件、原顾客尘托管、捕集尘/容器ID、独立测量的输入/捕集/释放变化、实际滤件/尘袋添加、库存及链记录。内含灰尘不等于基本流排放。同一灰尘不得既在整袋载体内又单独计数。来源必须声明由主人或演示者接管残尘及其未结向量。不得假定全部尘均进入尘袋、抽吸制造灰尘或尘袋净重证明无排放。实际测量须使用已独立审查的精确干式抽吸/载体/条件方法，固定背景/空白、含水及滤件皮重变化、校准质量及气流/组分方法、持续时间、检出界限及不确定性；缺记录阻止完整，不虚构例行试验。操作服务未含的主人电力只计于电力卡。已含于操作服务的演示尘处理链排除在三项商户废物链卡外。单独售卖清洁在范围外；附带无偿清洁保留为销售负担，包括失败演示。 |  |
| demo_dust | handling | 在精确操作来源内，按c_waste分别核对顾客灰尘和每个实际载体。顾客原有灰尘J_dust=0；I_dust为从顾客表面跨入销售方抽吸保管的实测尘，继承处置责任但无制造商品负担。核对W_open_dust+I_dust+receiver_returns_dust+T_in_dust+M_in_dust=gross_dispatch_dust+W_close_dust+T_out_dust+M_out_dust。M_in/M_out为独立确定的方向空气尘交换，不得由配平残差推断；未跨托管边界的表面尘不进入本账。捕集尘为内部库存/转移，不是新产生。每个载体独立记录空载体制造、当前实测皮重/含水和内含尘质量；内部拆分质量核算但不得同时收取整载体及内含物。E_dust是唯一首次处理链进入，F_dust证明最终处理；重新发运不新增E。操作B负责每个尘阶段资源及释放一次，含失败或零捕集运行。逐匹配来源队列采实际人员h及包含全部尘阶段的互斥完整向量B_handling，D_handling=sum全部同边界人员h；B_handling/D_handling仅为供应商对账诊断。按pool准确组件/事件成员确定实际目标V_handling，含各尘阶段组件；对独立实测目标H_handling>0，仅用V_handling/H_handling或互斥绝对向量路径。正资源零小时责任保留于原因果队列。零售层不再叠加尘向量。缺方向、载体修正、最终去向或精确方法时来源不完整。 |  |
| gates | all inventory rows | 商品始于原料开采/种植，包含实际金属/聚合物/电子/纺织加工、电机与滤件制造、组装、整理、全部承诺组件（含未使用湿式附件）、原包装、资本及截至供应商发运的运输。零售由此开始，含进货货运、销售代表及交付/退回出行、储存、办公管理与实际主人演示空间、干式演示/销售/支付、失败拜访、索赔和责任废物。边界无缺口或重叠。转入/期初库存保留原始累计向量。内部顾客退回不产生新采购。排除消费者使用电力；纳入全部销售演示电力。 |  |
| source_gate | source-linked cards | 只有实际供应商或自营操作合同、配置、起止交接点、原生输出D>0、同期间完整资源向量B及哈希齐全时才准入有界商品/服务来源。B包括全部搭设/空闲/失败活动、人员、空间、设备制造/寿命/维护/报废、能源、水、实际材料/排放和废物。保留所有受益方驱动量。发票金额不是活动模型。缺少供应商资源时不能完整。实际确需委托试验时须使用方法/配置/运行特定原生输出，并完整计入人员/仪器/空间/能源/水/试剂/快递/残余物；不虚构例行实验发生。 D>0仅为原生比率因子的要求。真实零产出责任来源保留原组件ID及准确绝对向量，排除于全部正产出比率分子之外并归属具名原因果队列，不相除、不虚造产出、不静默省略。归属或原Q未知时保留绝对量/不完整。 |  |
| ownership | all inventory rows | 道路任务来源同时负责商品及代表的每个实际车辆/司机/燃料/道路组件一次；不得为同一车辆路段再叠加客运与货运来源。储存负责商品存储空间。场所负责实际非存储办公管理及主人演示占用空间和已含公用资源。操作负责销售方人工、演示设备、精确耗材、抽吸释放和演示尘处理；操作不含出行司机时间和场所空间。支付负责互斥终端/远程组件。商品内已有电机/滤件/尘袋/吸头/附件不得额外采购；演示实际消耗的替换耗材只归操作一次。计量演示及其他零售电力只有在其他全部来源均未含时才独立计。原包装属于商品；商户包装废物与操作负责的演示尘分开。同时存在的独立资产可共计；每个实物组件只有一个归属。 |  |
| packaging | goods; bag; board_waste; paper_waste | 逐未涂层牛皮纸袋原ID p，用校准秤确定未使用接收状态袋净质量m0_p：袋与称量容器的实测毛质量减去另行实测同一空容器皮重。提手及其他随袋组件属于m0_p；袋本身不是容器皮重。记录时刻、状态、含水状态、秤和容器ID；不作干基换算或假定皮重。此后保留m0_p为原未用质量当量，与当前m_p(t)、吸湿、污染、内含物和磨损分开。当前变化及其实际材料/废物交换另行测量，不能从用后袋质量变化推断制造。定义互斥未用转入ID集合S_BO（期初）、S_BP（新收）、S_BI（外部未用转入）；定义互斥去向集合S_BF（首次投入使用）、S_BZ（任何使用前丢弃）、S_BC（期末未用）、S_BT（其他未用转出）。转入ID自然可以成为去向ID。核对sum_in m0_p=sum_(S_BF union S_BZ union S_BC union S_BT) m0_p；K_bag=sum_(S_BF union S_BZ) m0_p为首次消耗的原未用质量当量kg，不是当前用后袋kg。队列内退回/复用袋不再次进入转入或首次消耗集合。既往已用转入袋具有独立S_BU ID、原m0_p凭证、既往使用次数和剩余向量托管；既不进入K_bag，也不产生新的制造采购。逐袋保留其原制造至袋接收向量U_p（排除废物链卡已经负责的处理）及所有用户全寿命实际投入使用次数L_p。退役前用有证据的已观察加预测L_p，按capital更新并追补；不默认复用次数。每次实际投入使用有唯一ID和归属。首次投入使用的袋只将U_p/L_p计入V_first，即使之后再次复用；S_BZ中未用即废弃袋因寿命使用为零，将完整U_p计入V_first。V_first=sum_(S_BF) U_p/L_p+sum_(S_BZ) U_p。每次后续使用（包括S_BU的使用）依据原台账仅将U_p/L_p计入V_reuse一次，不再收取完整U_p。最终L_p=1时首份即完整U_p，不另设一次性路径。K_bag>0时精确首次消耗来源因子f_first=V_first/K_bag，袋卡仅贡献(K_bag/Q)*f_first一次。后续使用制造份额直接贡献V_reuse/Q，即使K_bag=0；其作为已归属资源明确保留在V_cur，不是另一kg流，也不再乘f_first。逐原ID记录A_prior+A_current+R_next=U_p，其中A为累计已分配制造向量，R_next为剩余未分配制造托管；用后袋转移时携带R_next，寿命估计变更通过明确追补核对，不能再次制造该袋。实际清洁/修复/运输资源在唯一当前来源下计一次，不进入这些仅含制造的份额。历史保管资源及其剩余责任与U_p和本期资源分别保留。未用流出库存保留完整U_p；用后流出库存只携带R_next及实际未结保管资源。缺原始质量、原U、寿命使用证据或分配台账时，复用归属不完整。供应商原包装仍仅在商品U内，不是商户袋采购；最终袋废物处理仅归实际废物链来源。 |  |
| occurrence | retail | 关闭前按场址、g、状态及暴露历史审计实际公用资源、包装、演示耗材、清洁物质及释放。声称实测发生或有界未发生，只能依据现有、独立审查通过且同范围的原始测量/方法记录：保留精确方法/版本、对象/材料/条件适用性、方向物种/介质、原生单位、时间/暴露基准、仪器/校准、采样/调理、检出或定量界限及不确定性。累计界限对匹配且互不重叠暴露只应用一次；速率按其声明时间基准积分一次，不重复面积/时间因子。未知交换不等于零。库存/电表/归属记录可证明某采购活动未发生，但不能仅凭净质量不变证明相反方向材料释放均不存在。不预设新增实验或例行实验室活动。缺少这些记录时，条件特定发生状况保持不完整，直到精确审查方法准入。实际新增材料、废物、排放或损坏/不完整组件/组件移动在完整生产前须有状态特定原子卡与协议。 精确有界操作来源内已完整列账的演示尘、滤袋和方向释放可保留在来源，须保留原子身份/数量/方法/全部链谱系且不在零售层再计；若不在已核实来源内，则增建各自独立卡后才能完整。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 含商品上游的入户直销全新完整市电家用吸尘器零售 | required | scope_gate | foreground | retail_service |

### 过程：含商品上游的入户直销全新完整市电家用吸尘器零售 (`retail`)

#### 输入

##### 产品流

###### 配置g的全新完整市电家用吸尘器 (`goods`)

供应商实物收货P/Q；一个计数项为一套完整吸尘器，其原包装来源已含。须符合gates/upstream的实际g特定上游来源。

- 选定流：配置g的全新完整市电家用吸尘器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：P / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 配置g的结转完整吸尘器库存 (`opening`)

期初库存O/Q及原累计向量凭证；不赋予新生产因子。损坏库存采用实际记录状态和谱系，不使用此完好库存卡。

- 选定流：配置g的结转完整吸尘器库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：O / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 外部转入的配置g完整吸尘器库存 (`incoming`)

外部转入完整吸尘器I/Q，携带逐原ID商品及累计向量，不是新增制造，也不是队列内顾客退回。损坏或不完整组件转入须状态特定卡才能完整。

- 选定流：外部转入的配置g完整吸尘器库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：I / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 商品及销售代表道路车辆任务服务 (`freight`)

按c_road计归属封闭车辆行程L_target/Q车辆公里，含进货、代表、交付、退回和失败拜访；每个实际车辆路段只有一个来源。

- 选定流：商品及销售代表道路车辆任务服务
- 流属性/单位：长度 / km
- 数量规则：L_target / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_freight`
- 来源：

###### 库存吸尘器储存空间服务 (`storage`)

指定储存交接点实际占用面积小时/Q及有界资源来源，与场所分开。

- 选定流：库存吸尘器储存空间服务
- 流属性/单位：面积乘时间 / m2*h
- 数量规则：A_storage / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_activity`
- 来源：

###### 办公及主人演示场所占用服务 (`premises`)

实际非储存办公和主人演示占用面积小时/Q，含搭设与清理；精确组件及公用资源按ownership归属。

- 选定流：办公及主人演示场所占用服务
- 流属性/单位：面积乘时间 / m2*h
- 数量规则：A_premises / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_activity`
- 来源：

###### 吸尘器干式演示及零售操作服务 (`handling`)

检查、配置核验、演示、陈列、销售及索赔的责任人小时/Q；来源内工具按ownership界定。

- 选定流：吸尘器干式演示及零售操作服务
- 流属性/单位：时间 / h
- 数量规则：H_handling / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_activity`
- 来源：

###### 商户支付终端运行服务 (`payment`)


每个已履行权益的实际H_pay终端小时。本有界卡按c_services使用整个终端加远程V_payment/H_pay因子；零小时责任绝对向量仍明确保留。

- 选定流：商户支付终端运行服务
- 流属性/单位：时间 / h
- 数量规则：H_pay / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_activity`
- 来源：

###### 计量低压电力 (`electricity`)

仅被全部有界服务来源明确排除的独立计量归属电力/Q。

- 选定流：计量低压电力
- 流属性/单位：能量 / kWh
- 数量规则：E_electricity / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_activity`
- 来源：

###### 未涂布牛皮纸购物袋 (`bag`)

K_bag/Q为packaging定义的首次消耗原未用袋质量当量，源自原接收毛重减实测容器皮重，非当前湿污袋质量。制造来源仅带V_first/K_bag，绝不同时带完整原制造和寿命使用份额；后续复用不新增kg，V_reuse/Q作为同一来源明确已归属向量另记一次。没有袋发生须有证据。

- 选定流：未涂布牛皮纸购物袋
- 流属性/单位：质量 / kg
- 数量规则：K_bag / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_packing`
- 来源：

###### 废弃完整吸尘器处理链服务 (`vacuum_chain`)

每个唯一首次入链千克/Q计一次经核实精确复合吸尘器处理链；固定组成/配置及接收合同。按c_waste保留部分/失败资源；不机械拆分经核实完整吸尘器载体。

- 选定流：废弃完整吸尘器处理链服务
- 流属性/单位：质量 / kg
- 数量规则：E_vacuum / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃纸板处理链服务 (`board_chain`)

移除吸尘器盒纸板的唯一首次入链千克/Q及精确接收链；与吸尘器处理分开。

- 选定流：废弃纸板处理链服务
- 流属性/单位：质量 / kg
- 数量规则：E_board / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃牛皮纸处理链服务 (`paper_chain`)

仅实际产生时按c_waste计废牛皮纸袋唯一首次入链千克/Q。

- 选定流：废弃牛皮纸处理链服务
- 流属性/单位：质量 / kg
- 数量规则：E_paper / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

#### 输出

##### 产品流

###### 含商品上游的入户直销全新完整市电家用吸尘器零售 (`retail_service`)


按reference_gate/c_output履行的一项原始权益，对应一套g的最终验收保留完整吸尘器。替换和免费补偿移动留在G/R及全部负担内，不增加Q。

- 选定流：含商品上游的入户直销全新完整市电家用吸尘器零售
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_stock`
- 来源：

###### 配置g的期末完整吸尘器库存 (`carry`)

C/Q及其精确原始和累计向量；期末库存不计Q，与其他转出互斥。

- 选定流：配置g的期末完整吸尘器库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：C / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 配置g的转出完整吸尘器库存 (`transfer`)

其他流出完好吸尘器T/Q，排除期末C及顾客G；保留原向量。实际损坏/组件转出须先有状态特定卡才能完整。

- 选定流：配置g的转出完整吸尘器库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：T / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

##### 废物流

###### 废弃完整家用吸尘器 (`vacuum_waste`)


N_vacuum为实际废弃完整吸尘器（完好或损坏，记录实际状态/组成）的净外部交接，实测总发运减同交接点接收方退回。产生J_vacuum独立，绝不因退回减少。实物废物输出不带处理向量。

- 选定流：废弃完整家用吸尘器
- 流属性/单位：质量 / kg
- 数量规则：N_vacuum / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃纸板吸尘器盒 (`board_waste`)


N_board为移除纸板吸尘器盒的净外部交接，即总发运减同交接点接收方退回。顾客保留包装不属于此废物；父子质量互斥。产生J_board另行记录。

- 选定流：废弃纸板吸尘器盒
- 流属性/单位：质量 / kg
- 数量规则：N_board / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃牛皮纸购物袋 (`paper_waste`)


N_paper为废牛皮纸袋净外部交接，即总发运减同交接点接收方退回；顾客保留袋不是废物。产生J_paper另行记录。

- 选定流：废弃牛皮纸购物袋
- 流属性/单位：质量 / kg
- 数量规则：N_paper / Q
- 数值来源模式：采集后计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| pool | all resource pools | 逐准确组件k在分配前固定原来源/版本/关口/期间、全部受益者I、目标成员及capital/c_road实际原生驱动。F仅含完整直接观测向量Full及匹配全部物理需求一起移出的受益者；J=I减F保留部分直接受益者，其互斥部分直接向量为T_j。毛池R=B-sum_F Full-sum_J T；已有剩余模式凭原扣除及需求移除回执直接用同一R，不能再扣。对J内j独立实测同一组件/覆盖区间d_remaining,j=d_total,j-d_covered,j，再X_j=T_j+R*d_remaining,j/sum_J d_remaining；完整直接受益者只获Full。另一组件直接作业不移除本组件需求，不能由资源金额比例推覆盖需求。已归属准确目标X直接用，不另加直接量或份额。要求数量非负、全用户/闲置覆盖及sum_all X=B。R=0不除法，正R但剩余需求零/未知时保留具名原因果绝对责任及分配不完整。完整原生服务A仍独立观测，不以d_remaining替代；目标因子V_target/A乘A/Q只得一次V_target/Q，A=0的正X直接保留V_target/Q不虚造活动。保留来源版本及原队列更正，不转嫁无关后期队列。 共用人工用实际人小时、空间用占用面积小时、设备用占用资产小时，组件寿命驱动按capital。支付以c_services为准确权威实施，本规则不恢复全服务方均值。目标本期向量先组装再按goods_vector结转，继承组件向量分开保留；已有净来源须准确结转回执或重建转出前状态，绝不再次扣C/T。 V_target为实际目标X_j组件向量之和，不是额外资源或第二次分配。 | ghg-product-2011 |
| goods_vector | goods; opening; incoming; carry; transfer | 定义互斥转入原ID集合S_O、S_P、S_I分别为期初、新购、外部转入；每个ID仅入其中一个集合，内部退回不得重复进入。流出集合S_C与S_T相互互斥，但不与转入ID互斥。逐原实物p保留U_p（原制造至供应商发运向量，含承诺组件/包装）及H_p（本队列开始前继承历史保管向量）。V_orig=sum_(p in S_O union S_P union S_I) U_p；V_hist为同集合H_p之和。新购P的H_p仅有交接点证据时可为零。V_cur=sum_i X_i为其他全部已归属输入的独立本期零售向量，含失败和尘处理，不含U/H。按实际直接活动加剩余库存特定占用面积小时分配存储/场所、操作人分钟及c_road任务分配确定当前库存保管份额C_p，保留全部用户分母。V_out=sum_(p in S_C union S_T)(U_p+H_p+C_p)。V_service=V_orig+V_hist+V_cur-V_out；结果=V_service/Q。各C_p已在V_cur内，仅通过V_out扣一次，不得同时从输入省略。消耗的替换/补偿/废物商品保留于V_service，不增加Q。内部G/R携带ID及向量，不产生U/H。不给避免生产/回收抵扣。 S_C/S_T仅含可恢复原库存或实际状态特定组件转出，须有匹配接收方及向量回执；顾客履行、销毁或不可恢复失败不得抵扣。先组装V_cur，各C_p仅通过V_out扣一次。若准确证据表明本期来源已扣C_p，则原样保留净来源或重建转出前毛向量再单扣，不在组件及整体重复结转。原U/H、包装寿命份额和本期服务向量保持不同台账。 | ghg-product-2011 |
| upstream | goods | 优先按直接计量输入细分实际材料/电子制造及组装阶段。逐实际资源组件选择固定键。同完整配置g的有用完整实物计数，仅在独立证据证明该组件需求在同状态/过程关口与这些同功能实物成正比时准入。不同配置实际加工机器分钟是容量/占用键，仅在独立机理/受控证据证明实际配置/周期下组件因果强度可用时，才能代表特定运行组件。同g标签或占用时间均不证明电力、热、材料或其他组件需求相同。强度不同组件先直接计量/细分，否则按physical_source_basis使用唯一可用实际物理需求，须有实际材料/装载/物态/温度/周期、完整基础/闲置/损耗/蓄积覆盖及独立验证。热/能量适用时包含实际显热/潜热/相变需求，不能假定每机器分钟等热量。同状态/共同关口有用产出质量键须材料功能相同且可比，且组件确受守恒共同材料吞吐或独立证实等组件强度控制；仅同材料不够。另行负责水/溶剂不得进入该材料分母。不符合门的组件按physical_source_basis或仅固有不可用时整池economic_source_pool处理；可取得但缺失组件证据仍为missing_field_evidence。全部准入分支纳入有用成品库存，保留搭设/空闲/失败责任。这些是有界候选阶段约定，不表示任意异质产出因果相同。仅上述组件适用门通过后，生产池按R=B-sum_all Direct_j；X_j=Direct_j+R*d_j/sum_all useful d_j，使用该固定计数/时间/质量键。共同机理外的产品专属直接作业不使产品退出共同分母。R=0不除法；正R但有效分母缺失/零时保留绝对量及不完整。废物不占分母份额，其产生阶段负责处理。采矿/冶金、化工、不同材料、热/电及其他异功能剩余产出，仅在实际物理贡献唯一识别且可用时按physical_source_basis处理，不相加异种原生单位，不将总过程定律本身当各产出贡献。整剩余池物理关系固有不能建立或不能使用时，使用已固定整池economic_source_pool。可取得但缺失的计量/产出/库存/价格/验证证据为现场证据缺口，不能切换经济法；未决分支为allocation_basis_unresolved并绑定准确证据。来源质量干基/组成修正须有现有独立审查通过、精确材料/状态选择性分析方法/版本、采样估计量、调理、原生基准、校准和不确定性，不虚构试验/默认值。全部分支携带原在制品/期初向量，按原批次/组件核对实际有用生产、实际发运、成品期末库存、其他转出及责任损失。只有V_actual_dispatch除以同关口匹配实际原生D_dispatch，不能用完整生产除更小发运量、重分继承库存或以损失转出抵扣。原始B为直接扣除前完整责任来源；有证已有剩余R保留原扣除/受益者回执不变，或先重建B再扣一次。准确完整已分配产出向量保留原范围/版本/库存谱系，不再施加份额。 | ghg-product-2011 |
| capital | freight; storage; premises; handling; payment | 每个实物独立组件c的完整制造/报废向量K_c按全部实际受益方寿命使用总量L_c分配，不按可用容量。寿命结束前使用有证据的全寿命估计，包括已观察和预计剩余使用；记录不确定性，每期更新并在退役时追补累计份额，使sum_j allocated K_cj=K_c。不得摊销掉未用容量：完整K_c及全部空闲/搭设运行资源按固定驱动量分给实际受益方。全寿命使用为零时将完整向量直接归属责任服务队列。驱动量：车辆为包括空驶的全寿命所有用户车辆公里（仅道路任务来源负责车辆资本、司机、燃料和维护）；建筑/遮棚/地面为全寿命所有用户占用平方米小时；各桌/架/终端为全寿命所有用户占用资产小时。整台服务器含内部部件按实测所有用户活跃CPU核小时；每个独立网络路由器/交换机按实测所有用户传输字节；独立存储设备按实测所有用户存储字节小时；单独归属机架/设施按占用机架位小时。这些为独立组件分母，绝不跨不同单位求和；整台服务器及已含部件不得同时计入。每个组件期间在按pool扣除直接归属后，使用相同组件特定全部受益方驱动量分配完整运行、空闲/搭设及维护向量。在同质事件池聚合前，将实际目标事件/处理区间连接每个组件驱动量；驱动量无法说明或取得时阻止来源准入。 道路基础设施是每个实际行驶路段及车道分配下由道路任务独立负责的组件，包含载货及空驶。须有路段特定原始来源合同，包含建设/报废向量K_road、实际路段长度及所含结构层/构筑物、使用寿命和全部用户全寿命车辆公里L_road（全部车辆类别，不能仅目标车流）。此处target_vehicle_km及目标等效轴公里指分配给货批之前整辆行程车辆在该路段的使用，绝非货物吨公里或已预分配货批份额。按K_road*target_vehicle_km/L_road分配，依据本资本规则使用已观察交通及有记录的剩余寿命预测并在退役时追补，完整保留未用容量。期间维护/修复按road_components，以实际工程作业/原因/组件拆分及适用独立经验证载荷响应或明确非载荷服务驱动执行。道路向量先加入完整任务B一次，再分给任务，不留给未指定未来方法合同。缺清单/载荷/用户证据仍不完整。 各演示机器用全用户全寿命实际演示小时；场所涵盖实际非储存办公和主人演示空间，以全用户占用面积小时计，不能省略私人住宅资产或重复储存区域。 | fhwa-hcas-1997; fhwa-tmg-esal-2022 |
| road_components | freight | 实际路段建设/报废资本、匹配完整服务寿命全用户车公里及目标路段车公里，保留既有候选共同道路服务分配约定，并有剩余寿命预测/不确定性/调整；这不是通用轴载损伤定律。实际使用且其他来源未含桥/隧保留在责任分子。期间维护/修复先按实际工程作业/原因/组件清单拆分并直接归属可分工作。载荷相关路面/结构组件采用独立有据适用路段路面/病害/结构载荷响应或轴当量模型，校准实际车辆加货载轴重/轴组与通行次数，匹配同路段/车道/方向/期间和完整全用户类别/载荷谱。准入ESAL模型的驱动为sum_axle_groups(实际通行次数*适用LEF*路段实驶km)，各LEF须匹配实际轴组、路面类型/厚度或结构数及终端服务能力/有效域，不用通用指数或示例因子。非载荷/天气/共同服务维护采用全用户实测同路段车公里，作为声明的候选服务约定。载荷/非载荷清单拆分须来自实际工程作业/原因记录或独立有据物理组件模型，不以建模者自选总费用/资源B百分比拆分。逐组件向量核至完整道路责任，再将目标车辆资源只入闭合趟次一次，随后按pool/c_road分给任务。缺组件拆分、载荷模型/数据、用户覆盖或原关口时保留具名绝对责任及不完整，不能省道路或把未知载荷组件改称非载荷。FHWA HCAS支持载荷/容量/病害区分，TMG支持实际轴载/LEF观测；两者不直接建立此全清单约定或验证实际道路模型。 | fhwa-hcas-1997; fhwa-tmg-esal-2022 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | 库存与合格输出 | 原始前景记录 | 原吸尘器/组件ID；g/材料/电机/过滤/额定电压频率/连接/批次；O/P/I/G/R/C/T/retired；数量及净毛kg；原始权益e/实物p/验收/关闭；替换/补偿；退款与实物退回；原向量；状态/位置；组件实际拆分/移动；方向材料交换; S_O; S_P; S_I; S_C; S_T; U_p; H_p; C_p；继承原始及历史向量；本期组件向量；匹配C/T回执；carry_applied_status；子件组成谱系；父级剩余责任；实际共同接收 | 库存责任人逐原ID扫描并核验已声明完整配置、状态和原验收证据，使用校准秤独立称无包装吸尘器与货批毛重；将签字交付及实物退回连接e和原ID，退款另记。逐事件执行c_output/c_stock/c_vector，组件移动不重复父级负担。拒收但保留实物按实际状态列库存。外部转入必须有原向量托管凭证。 按goods_vector逐原ID分开原制造U、历史保管H、本期X及流出U+H+C；同一最终实物只履行一个原权益。 按实际目标组件归属及原子件/库存回执执行固定pool/goods_vector/road_components；全供应商均值仅作诊断。 | Item(s); kg | 每次收货/交付/退回/转出/关闭 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_sources | retail | 来源边界及资本 | 原始前景记录 | 供应商/合同/g/交接点/哈希；B/D/单位；直接/剩余驱动量；全部受益方；组件ID；寿命实际及预计使用/维护/退役追补；固定阶段分配合同；远程组件事件驱动连接；适用时精确质量/组成测量方法/审查/哈希；source_mode；complete_Full_all；partial_direct_vectors；独立实测同组件全部/已覆盖/剩余需求；全部受益ID；target_membership；actual_target_X；carry_applied_status；转出前或已有净回执；原期间版本；子件原组成向量；父级剩余共同向量；实际拆件工作；真实整组共同接收回执；实际资源组件ID；同功能计数因果证据；容量与能源功能区分；实际材料装载物态温度周期；独立组件需求或等强度证据；显热潜热相变蓄积损耗基础项；可比材料功能；守恒共同材料吞吐；匹配已覆盖及剩余物理需求 | 模型责任人核对原供应商资源分子/原生分母及每个组件交接点，按source_gate、upstream、capital准入；核对全用户寿命、完整资本守恒及未用容量归属。质量修正仅采用upstream要求的原始审查记录；不预设试验发生。 按实际目标组件归属及原子件/库存回执执行固定pool/goods_vector/road_components；全供应商均值仅作诊断。 计数/时间/质量分份前审查upstream组件适用门；标签/占用本身不证明能源或材料因果，缺实际证据不准切换经济法。 | 原生来源单位 | 每次供应商/配置/来源期间变化 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_upstream | retail | goods | 上游来源分支/库存原件 | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts | 来源工程师及保管者逐实际共同阶段记录全部有用产出功能/状态、原向量、upstream固定分支和一手物理证据或固有不可用；实测全部实际有用产出数、加工时间或适用同材料质量及适用水分和economic_source_pool同年关口价值、直接组件及原在制/成品/实际发运向量。核全部产出资源及供接回执，可用输入暂缺仍为现场缺口，不是未来选法。 | 实际产出/组件原生单位；kg；kg干物质；货币/原生产出 | 逐来源/阶段变化及期间/库存闭合 | 完整原生产队列及库存 | 实际供应阶段及全部有用接收者 | per reference flow | 一手方程/校准、全产出/向量/库存及量价闭合 |
| cp_freight | retail | 道路运输 | 原始前景记录 | 行程/车辆/全部商品及代表任务ID；委托及预约任务人分钟；逐路段GPS/里程表/载货空驶/失败；L_tour；各受益方服务人员/起止分钟d_j；B/Direct_j；路段/车道/建设组成/寿命/所有用户车辆公里；实测轴载及已审查维护等效轴公里方法；来源哈希/归属；source_mode；complete_Full_all；partial_direct_vectors；同组件全部/已覆盖/剩余任务分钟；全任务成员；工程作业原因组件向量；载荷非载荷拆分证据；全用户轴组载荷次数；LEF适用域验证 | 物流责任人逐行程连接校准里程/GPS、签字交接和拜访记录，含失败/空驶；逐任务采集服务人分钟，司机行驶时间归车辆一次。按c_road固定全任务分配，核对同车同路段无客货重复来源。路段建设及维护按capital核验原始资源、所有用户交通和独立轴载方法，缺证据保持不完整。 按实际目标组件归属及原子件/库存回执执行固定pool/goods_vector/road_components；全供应商均值仅作诊断。 | km; vehicle-km; person-min; equivalent-axle-km | 每段路程及货批 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_activity | retail | 空间、人工、电力及支付 | 原始前景记录 | 场址/组件；占用平方米；起止小时；人员分钟；资产小时；电表千瓦时；类型授权/扣款/退款/失败ID/次数；远程B/n; H_pay；I_dust；M_in_dust；M_out_dust；E_dust；F_dust；B_handling；D_handling；V_terminal；组件驱动量归属B_e；n_e；V_remote；整个V_payment/H_pay；零小时绝对向量；演示实物ID/资产或库存归属/去向；演示回路/待机/失败/其他用户；校准读表起止时刻；办公/主人演示占用面积及时间/全用户；实际干吸任务/表面尘托管/捕集尘和滤袋载体ID/含水与皮重变化/方向释放/原方法/最终尘去向；全部组件受益ID；目标成员；准确目标X；匹配组件已覆盖和剩余需求；source_mode；转出前或已有净回执；零活动归属；原队列Q | 运营责任人记录全部搭设/空闲/清场/索赔时间及实测面积，使用校准电表边界读数。支付责任人取得同类型事件资源池及次数；不得用手续费替代。应用pool/c_services前明确组件归属，保留条件电力/支付的明确未发生证据。 对与卡完全相同H_pay队列构建整个支付来源；远程向量只纳入一次，H_pay=0时保留绝对向量。事件聚合前保留完整组件空闲/搭设资源及独立物理驱动记录。 按demonstration计量演示用电，不能用铭牌功率替代；核对演示资产寿命与后续销售的互斥归属。 操作来源按demonstration保留完整尘质量平衡及处理链，最终尘托管与其他废物卡互斥；量测方法和界限无证据则不完整。 逐交易记录干/湿实际模式，湿式发生则本路线不适用，不能删去其负荷。 按实际目标组件归属及原子件/库存回执执行固定pool/goods_vector/road_components；全供应商均值仅作诊断。 | m2*h; h; kWh | 每个班次和事件；边界时读表 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_packing | retail | 商户纸袋 | 原始前景记录 | 原袋ID/材料/批次/状态；S_BO/S_BP/S_BI/S_BF/S_BZ/S_BC/S_BT/S_BU；原未用m0_p；称量容器ID/实测空皮重/袋加容器毛重/秤校准/含水状态；当前m_p(t)/污染/内含物/磨损及交换；原U_p/历史保管；逐次使用ID/所有用户实际及预测L_p；A_prior/A_current/R_next；V_first/V_reuse/f_first；清洁修复运输唯一归属 | 零售包装责任人接收未用袋时逐原ID以校准秤测袋加容器毛重和同容器空皮重，差值记原未用接收状态m0_p；保留该值，不用当前用后质量、默认皮重或干基换算替代。每次接收/使用/退回/转出/报废记录原ID及实际状态，按packaging核对未用质量当量集合，并独立测当前质量及材料变化。既往用过的S_BU核验原m0_p、原U_p、全部用户使用历史及剩余向量，不能视为新收未用袋。按packaging计算唯一首次制造份额V_first及后续份额V_reuse，逐ID核对A_prior+A_current+R_next=U_p，取得原始来源和寿命证据并在退役追补；缺证据不能完整。清洁/修复/运输及最终废物链各有唯一来源，不能重复制造或处理。 | kg原未用当量；kg当前实测；使用次数 | 每个原未用袋接收及每次使用/移动/退役；每期寿命更新 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_waste | retail | 废物产生及服务链进入 | 原始前景记录 | 废物/父/子ID；组成/状态；产生J；首次进入E；总发运/接收方退回；阶段接收/完成；W_open/W_close；千克；处理B/D; 外部转入I；转化T_in/T_out；父退役与子质量；方向M_in/M_out物种/介质/方法/界限；净交接N；最终剩余责任；电机/滤件/机壳组成及内含物证据；整套破损载体接收条件；移除组件/碎片/实际释放 | 废物责任人用校准秤分别称完整废吸尘器、移除纸板和牛皮纸，并核对接收记录与合同阶段交接点。分离子质量计入前停止父级质量计数。经核实有界复合吸尘器不必人工拆分。零接收时仍保留失败/部分处理资源；执行c_waste。 独立称每次实际转化/转入，核对完整c_waste等式，不把标记退役当实物质量消失。外部交换按occurrence使用精确现有审查条件特定记录；交换未知阻止完成。净交接输出N与J及E分开报告。实际中间保管移交仅用于核对场址库存并携带剩余向量/责任。完整生产前须逐原链取得最终处理去向证据及全部下游资源；中间保管不能替代，无法解释的期末库存仍是不完整。 按demonstration核对复合吸尘器及已拆电机/滤件/电子部件的独占质量与实际释放，不从内含物质量推定排放。 | kg | 每次产生/发运/退回/接收/完成 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | retail_service | Q为已履行原始权益ID e逐一加1之和，各连接一个最终验收保留完整吸尘器p；Q>0。替换及免费补偿保留全部负担和总移动ID，不新增e。真正独立新购买需要不同最终实物；仅退款既不改变实物R也不改变履行。非Q补偿输出记入实物台账。 | entitlement_IDs; final_vacuum_IDs; replacement_and_compensation_IDs; original_acceptance; cp_stock | Q |  |
| c_stock | goods; opening; incoming; carry; transfer; vacuum_waste | 每个完整实物父ID按O+P+I+R=G+C+T+retired核对；I为外部转入库存，G/R为含替换/补偿的顾客总移动。保留拒收品仍按实际状态列C，不自动算损失。退役标记实际移至废物/损失或拆解，并须有去向证据；子级转移后不得再记另一实物流出。拆解后逐实际组件分别核对数量和实测质量，记录T_in/T_out及外部材料添加/释放；同一实物不得仍留父级台账。完整库存卡只接纳完好完整已声明g；损坏/不完整库存及独立组件须先有实际状态特定卡及原向量谱系才能完整。标记退役不产生商品制造或Q；scope_gate排除现场重装/制造。吸尘器净质量与包装及货运毛质量分别核对；未知移动或外部交换仍不完整。 | O; P; I; R; G; C; T; retired; component_IDs; T_in; T_out; material_exchanges; cp_stock | reconciled_parent_child_and_mass_ledgers |  |
| c_vector | goods; opening; incoming; carry; transfer | 按goods_vector：V_orig=sum_in U_p；V_hist=sum_in H_p；V_cur=sum_i X_i；V_out=sum_(S_C union S_T)(U_p+H_p+C_p)；V_service=V_orig+V_hist+V_cur-V_out；结果=V_service/Q。P/Q、O/Q、I/Q仅附原U和继承H因子，排除本期X_i。本期服务卡仅附X_i一次。流出凭证携带原ID和U+H+C一次。结果向量为这些卡的核对，不是第二次交换。 | S_O; S_P; S_I; S_C; S_T; U_p; H_p; C_p; X_i; Q; cp_stock; cp_sources | V_service/Q |  |
| c_normalize | all inventory rows | 独立采集原生活动A_i（吸尘器、h、m2*h、kWh、车辆公里或kg）；卡活动为a_i=A_i/Q。V_i表示经pool分配的归属资源向量。对原生D_i>0及匹配资源B_i的精确来源，仅当B_i/D_i已经是精确适用因子时V_i=A_i*(B_i/D_i)；否则先分配组件向量，再于A_i>0时使用V_i/A_i。已归属V_i直接贡献V_i/Q，不再乘B_i/D_i。A_i=0时仍保留责任V_i/Q。卡原生总量为P、O、I、C、T吸尘器；L_target车辆公里；A_storage、A_premises平方米小时；H_handling、H_pay小时；E_electricity千瓦时；K_bag千克；E_vacuum、E_board、E_paper唯一首次入链千克；N_vacuum、N_board、N_paper净外部废物交接千克。Q为已履行原始权益。g/1000转换为kg，minutes/60为h，若需吸尘器转千克，必须使用实际匹配净千克及吸尘器数，绝不用默认重量。 | A_i; V_i; Q; B_i; D_i; matched_mass; cp_stock; cp_sources | a_i and V_i/Q |  |
| c_road | freight | 分配前固定实际闭合车辆行程及每个商品/代表任务。L_tour为全部载货/空驶/失败路段的实际车辆公里。逐任务实测提货/交付/拜访完整服务人分钟d_total,j，含失败及并发工作人员分钟各一次，排除出行司机分钟。原生卡活动始终为全部任务L_target=L_tour*d_total,target/sum_all d_total，独立于资源直接归属；此固定任务约定不等于逐货批实测路线距离。B为完整车辆/司机/燃料/资本/道路行程向量；road_components只加一次。逐资源组件按pool处理：完整直接受益者与匹配完整任务需求一起移除；部分直接资源仅移除独立追溯已覆盖同组件任务分钟。R按同组件剩余分钟分，不得扣直接量后仍按原完整d分；目标V累加其组件X。另一组件工作不移除此处需求。L_target>0时V_target/L_target乘L_target/Q一次；准确绝对V_target/Q为互斥路径，含零公里责任组件。已有剩余/目标来源凭原回执保留不变。中止任务sum_all d_total=0时，完整L_tour与责任归有记录委托队列；多委托者按出发前固定预约任务人分钟分，缺预约或总预约为零时保留绝对量/不完整。全部实际任务队列、其他货物/非目标演示及失败拜访参加。道路寿命/维护先用全道路用户，再分一次任务份额；同一路段不得重复客货来源，不预设通勤，不以费用/单独距离作第三方来源。 | L_tour; d_j; Direct_j; B; commissioned_task_bookings; Q; cp_freight; d_total_j; complete_Full_all; partial_direct_vectors; matching_component_covered_remaining_task_minutes; original_task_membership; road_component_cause_models | L_target/Q and V_target/Q | ghg-product-2011; fhwa-hcas-1997; fhwa-tmg-esal-2022 |
| c_services | storage; premises; handling; payment; electricity | A_storage和A_premises=sum独立关口占用平方米*小时；H_handling=sum人小时；E_electricity为互不重叠归属电表千瓦时；H_pay=sum准确目标队列占用终端小时。逐互斥终端/远程组件保留准确来源/版本/关口/期间、全部实际受益事件/运行ID及目标成员。先capital再pool，使用各组件固定物理驱动及匹配完整/部分已覆盖需求；V_remote仅累加实际目标X_j，绝不用target_count_e*(B_e/n_e)。全服务方事件均值B_e/n_e及次数仅为对账诊断，即使事件标签看似同质也不是目标资源因子。不相加不同物理驱动，每组件只出现一次。V_payment=V_terminal+V_remote。目标组件组装后按goods_vector只结转一次本期资源，保留准确转出前/已有净回执。准确目标H_pay>0时f_payment=V_payment/H_pay，再f_payment*(H_pay/Q)=V_payment/Q一次；绝对向量是互斥等价路径，不能追加。H_pay=0保留原原因果队列责任V_payment/Q，不虚造小时；归属/Q未知或组件证据缺失时保留绝对量/不完整。全部组件空闲/搭设/失败及寿命资源保持归属。 | A_storage; A_premises; H_handling; H_pay; E_electricity; target_count_e; B_e; n_e; V_terminal; Q; cp_activity; cp_sources; all_component_beneficiary_IDs; target_membership; actual_target_X; matching_covered_remaining_demand; carry_applied_status; exact_outgoing_vectors; original_cohort_Q; exclusive_path | native_activities/Q and V_payment/Q |  |
| c_waste | vacuum_waste; board_waste; paper_waste; vacuum_chain; board_chain; paper_chain | 逐实物流s测量W_open_s+J_s+I_s+receiver_returns_s+T_in_s+M_in_s=gross_dispatch_s+W_close_s+T_out_s+M_out_s。J为商品新产生废物，I为带继承向量的外部转入废物，T_in/T_out为边界内实际转化或分离转移，M_in/M_out为按occurrence独立测量或精确方法限定的方向外部质量交换，具名物种/介质及归属；未知项不为零。父级退役是标记事件：发生实际分离时，父质量通过T_out向互不重叠子T_in转移一次，不再将子质量加进J。经核实完整吸尘器载体不必机械拆分。废物输出卡是净外部交接N_s=gross_dispatch_s-receiver_returns_s，不是产生J_s；退回绝不从J扣除。N为同一交接点/期间实际重复移动相抵，E_s则为唯一首次入链质量。完整链因子B/D只对E_s应用一次；重发/内部阶段不重新触发。额外失败/部分V_s/Q仅在证明完整链因子未含时计入，接收质量为零也如此。按原ID记录阶段接收和最终完成F；场址库存关闭要求W_close=0，或有记录的实际库存转移并携带精确剩余向量及未结责任；这仅是场址库存核对。完整链关闭另须逐原链ID取得最终处理去向证据，并纳入全部下游处理资源和剩余义务；保管移交不能替代该证据。缺最终去向、下游资源或剩余责任归属时不能完整生产。输出仅携带实物N_s/Q，不带第二次处理向量。 中间保管交接只核对实物库存，不证明最终处理完成且不消除未结责任。完整队列仍须逐原链ID取得最终处理凭证并计入剩余完整链资源；缺证据为明确不完整，不能凭移交判为完整。同一规则用于操作来源内演示尘链，且与商户废物卡互斥。 | W_open_s; J_s; I_s; receiver_returns_s; T_in_s; T_out_s; M_in_s; M_out_s; gross_dispatch_s; W_close_s; E_s; F; B; D; V_s; Q; cp_waste; cp_sources | N_s/Q and chain_resource_vectors/Q |  |
| economic_source_pool | 物理不可分剩余有用来源全部产出 | 仅在upstream的physical_allocation_unusable准入，不能因可取得记录缺失而用。结果前固定实际共同生产关口/期间、全部有用产出及功能/本征单位、直接组件及受益者。R_k=B_k-sum_all D_ik；产品i价值v_i=sum_l q_il*p_il，采用同关口实测有用批量（含有用库存）及同币种/基准日期有据非负可比净关口价，按匹配完整生产年度数量加权。从真实独立合同或同产品/状态可比市场扣实测下游成本建立关口价值，拒绝任意关联/品牌影响或将吸尘器零售价套材料/能源共产品。已售/转移/未售有用产出同样计价。X_ik=D_ik+R_k*v_i/sum_all v，全部有用产品参加整个剩余池。不混用不同用户物理/经济权重，不以处置费计价值、不将有用产出改废物、不默认零值或替代信用。R=0不除法，正R但总价值缺失/非正时保留绝对量/不完整，数量或剩余负值须更正。分离后直接作业仍保留产品于共同分母。要求sum_all X=B、准确原生量/同关口值和upstream原库存/实际发运闭合；原期间量价/资源更正须更新全部同原始已售/持有受益者。对相同完整有用产出集披露年度实测关口价最低/最高敏感性，不以较低敏感性结果选其他基准方法。此全向量政策采用GHG先物理后经济逻辑，不是通用因果证明。 独立证实真实零关口价值的有用产出仍明确留在全产出集合，v_i=0且总分母为正时经济权重为零；不得虚构正价格或删产出。缺失/不可靠值不是真零。 | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | X_ik; economic_pool_closure; actual_dispatch_vectors | ghg-product-2011 |
| physical_source_basis | 货物上游来源池 | 在upstream固定计数/时间/同材料质量分支及独立细分之后，只有一手机理方程或独立受控证据能在实测工况下唯一确定各实际产出j的非负同组件原生需求d_total,kj时，才准入物理来源依据。加性d_total,kj=a_kj*q_j是一种形式，a单位为组件原生资源/产出原生单位；非线性方程仅在无需建模者另选交互/基础份额即可确定贡献时准入。固定联产比或仅总量非线性定律不能识别各需求。独立U_k须在事前固定计量/模型不确定性内与sum_all d_total,kj对账，包含全部有用产出、库存、失败及基础/闲置组件。系数/函数须一手方程定位、单位、实际有效域及独立验证，只有观察拟合不够。守恒不能唯一确定时须受控独立变化识别，不能虚构独立观察。实体服务组件按pool完整/部分直接覆盖和匹配剩余同组件原生需求处理，不把负担向量比例当已覆盖实体工作。剩余J采用X_kj=D_kj+R_k*d_remaining,kj/sum_J d_remaining,kj，完整直接覆盖者仅获Full；要求数量/剩余非负且sum_all X_kj=B_k。组件/单位分开，R=0不相除，正R但需求缺失/零则保留绝对量/不完整。共同生产池中的产品专属直接作业，不使产品退出仍共同的机理；供方过程工程师记录实际机理/约束及独立证据，来源保管人提供原始产出/表计/库存/价格，数据作者绑定准确来源哈希，记录physical_basis_usable、physical_allocation_unusable或allocation_basis_unresolved。固有共同交互或受限联产使产出专属物理贡献不可用时触发已固定整池economic_source_pool，通常可用计量缺失仍属现场证据缺口。供方签名、缺方便表计或结果偏好不能选择分支。 | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | source_branch; physical_target_vectors; actual_dispatch_vector | ghg-product-2011 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all inventory rows | 不声称任何具体流UUID。参考物品数量及数量单位组支持已由留存官方直接记录核实；历史state100不代表新鲜远程状态。绑定每个实际流前须有官方直接响应及哈希绑定凭证；核实精确对象/状态/配置、方向/类型、参考属性/单位及存在时的基本流环境隔室。有官方中文名时须匹配。检索命中或历史批准不绑定身份。完成前全部具体卡及参考产品流身份均明确未核实。 | 官方原响应及凭证，或逐实例未核实完成清单 |
| q_measure | all protocols | 保留具名记录责任人、校准仪器量程/分辨率、原记录、重复测量和独立核对。将计数/质量/时间/来源不确定性及相关分配分母传播到结果；不虚构容差。依据实际测量不确定性核对差异，不强制残差归零。 | 签字日志、校准、不确定性及核对记录 |
| q_complete | all sources | 覆盖原完整队列及责任内索赔/废物关闭，包括搭设/空闲/失败。记录场址/时间/配置匹配、来源哈希、分配方法合同及明确发生/未发生证据。缺少资源、上游分配、身份或实际释放时明确保留缺口；候选方法不等于完整实测数据集。 | 来源与组件归属矩阵；完整性登记 |

## 9. 校验规则

| rule_id | Applies to | Rule |
| --- | --- | --- |
| v_scope | retail | 要求实际入户逐人直销交易与scope_gate内g；来源案例仅证明路线，预约不等于互联网销售。 |
| v_reference | retail_service | 要求Q为正、原始合格交付及权益关闭、每个e恰一套最终完整吸尘器且每套最多履行一个e。替换/免费补偿留在实物台账及责任负担内，不增Q。父标记和子实物独立核对；拒收持有不作为废物移除。 |
| v_resources | all inventory rows | 要求完整来源交接点、固定阶段分配及寿命驱动量、每组件唯一归属、原向量计数、实际废物阶段及一次归一化。父子质量不可同时计数。缺失数据使生产不完整，不是零或通过。 |
| v_identity | all inventory rows | 声称流身份已核实前完成官方直读绑定及双语身份检查；未绑定方法不允许虚构UUID或声称完整TIDAS验证。 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 含商品上游的吸尘器入户直销零售服务 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 精确g及已准入入户干式演示直销路线的完整数据生产 |
| excluded_use | 单纯零售差额；整个CPC叶类；吸尘器寿命等价；未采集默认数据集 |
| required_metadata | g及材料/电气/组件配置；供应商/批次/原始吸尘器ID；实际入户直销路线、场址、责任人和队列期间；验收及原始退换资格关闭；分别记录总交付/实物退回/退款；吸尘器数及实测净/毛质量；上游交接点和固定阶段分配；全部组件归属和寿命驱动量；来源合同/哈希；实际废物链阶段；身份及不确定性 |
| required_quality_disclosure | 未绑定身份、不完整来源、队列核对及不确定性；不代表发布批准 |
| update_trigger | 配置、路线、供应商、交接点、方法、发生状况或寿命证据改变 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC 3.0 group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 上门/直销路线包含；无数量因子 |
| unsd-62444 | official_guidance | UNSD CPC 3.0 subclass 62444; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62444 | 家用器具零售分类；本PCR较窄 |
| kirby-direct | handbook | Kirby Company; https://kirby.com/pages/about-the-kirby-company | 实际入户吸尘器直销案例；不限定品牌或因子 |
| kirby-demo | handbook | Kirby distributor demonstration; https://kirby.com/pages/find-a-distributor | 实际家中演示及可选湿式附件；本路线仅干演示但保留全部商品组件 |
| kirby-channels | handbook | Kirby FAQ; https://kirby.com/pages/frequently-asked-questions-for-kirby-owners | 渠道扩展反证：品牌不等于直销交易 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard（2011），第8–9章；https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 分配/细分/可用物理后经济层级；固定计数/时间/同材料约定及全清单实施为候选PCR政策，不是通用物理因果、GHG背书或实际来源验证。 |
| fhwa-hcas-1997 | official_guidance | FHWA1997 Highway Cost Allocation Study, Executive Summary, Allocation of2000 Federal Highway Program Costs — https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | 基础容量与载荷增量、维护/修复病害贡献区分；原文为费用责任指南，不是全清单标准。本PCR明确要求实际工程组件拆分，非载荷车公里全清单法为候选约定，不以费用份额换资源。 |
| fhwa-tmg-esal-2022 | official_guidance | FHWA2022 Traffic Monitoring Guide, AppendixF §§F.1–F.3.2 — https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | 实际轴组/载荷谱/动态称重及有效域匹配ESAL/LEF输入；轴重含车辆与货物，匹配车道/方向覆盖。不采用表中示例、通用幂指数或未验证路面模型。 |
