---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-pharmaceutical-products
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 工厂密封非处方口服片剂包装的自动售货零售

## 1. 范围与适用性

本规则适用于跨品牌实体自动售货服务：以生产商完整原装标签零售包装提供成品人用非处方口服片剂。可涵盖不同活性成分、规格、片数、瓶装或泡罩配置及供应商，但必须核实实际所在地销售类别、包装、储存和机器交付条件。每个数据集按实际药品配方、规格、剂量单位数量、包装及机器场址配置分层；包装计数不表示治疗、剂量、质量或容量等效。固体成品密封包装边界避免配制、散装调剂和补充装换算，是方法差异而非单一商品规格。排除处方或受管制产品、疫苗、要求冷链的货物、液体、气雾剂、乳膏、散片、重新包装、临床调剂及商店或网络销售。为维持实际片剂标签条件而运行的冷却系统纳入并核算；常温商品不意味着没有制冷资源。已记录的运营商提供更广产品范围及多种机器；运营商或品牌均不是准入条件，公开机器尺寸、容量或营销节约值均不得作为默认清单系数。WHO储存及退货指南支持交付前保管，并明确不能据此确定患者调剂规范或当地自动售药合法性。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-pharmaceutical-products |
| classification_refs | CPC3.0 62473；已接受narrower映射，不是全叶覆盖；映射接受不等于方法、翻译或发布批准 |
| covered_products | 跨品牌工厂密封非处方成品人用口服片剂包装自动售货服务 |
| excluded_products | 处方受管制冷链商品、液体气雾剂、散片补充或重新包装片剂、商店网络或临床调剂 |
| representative_product | 一件由配置机器交付、当地准入、密封带标签口服片剂零售包装；无默认片数 |
| production_route | 安全放行储存；实际补货；自动出货取货；异常隔离退回；核实最终废物链 |
| market_state | 原装标签成品包装；储存历史满足实际标签限值；合格且顾客留存交付 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 声明原装片剂包装的合格自动零售交付 |
| How much | 一件留存原装包装服务，1 Item(s) |
| How well | 核实当地自动售货类别、身份数量、密封效期、实际标签储存、取货及最终权益；不声称治疗等效 |
| How long or cycle | 声明闭合批群，具有实际接收到取货驻留及明确退货随访截止日；无默认持续期 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 留存原装非处方口服片剂包装自动售货零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 药品配方规格；片数；原装瓶泡罩纸盒配置；批号效期；实际标签储存；当地自动售货准入；机器场址提供者；保管期间；取货退货随访；资源来源归属；最终废物完成 |

必需限定信息须在数据包声明。计数支持身份不能绑定具体参考产品流。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | reference product | 物品数量 | Item(s) | 1 Item(s)表示一件留存原装包装服务；Q为计数，不是金额、片剂剂量数或净质量。所有卡均按每参考流。 |
| m_native | 所有清单行 | 原生可测活动 | 各卡原生单位 | 保留原生h、m2*h、tkm及kg；仅运输中gross_kg/1000换算吨。API mg每片及包装片数为限定信息，不是完整商品质量。原始A_j为活动；K_j为资源每活动；A_j/Q*K_j仅将资源除Q一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 具有U_i/H_i及状态记录、在已标识零售保管中的具放行条件原装成品包装 |
| starting_condition_role | 前景接收门槛；继承制造及保管仍计入 |
| product_classification_scope | CPC3.0 62473内较窄的药品自动售货 |
| recursive_input_rule | 原始ID来源向量携带一次；内部装货卡货退回不得递归调用零售服务 |
| upstream_dataset_requirement | 确切成品及完整有界服务来源，核实实际资源覆盖并明确缺口 |
| disclosure | 原始配置、当地准入、储存保管门槛、批群退货随访、全部来源排除结转及未完成废物 |

| rule_id | 适用对象 | 规则 |
| --- | --- | --- |
| b_gates | retail | 起点为进入已标识零售保管批群、具备放行条件的原装包装；记录原始制造及进入批群前继承的资源，不重新制造。包括机外储存、补货、自动售货、冷却、支付、遥测、清洁、维护、失败、退回、召回及零售废物最终处理。终点为最终合格交付及声明的库存截止和退货随访日，同时保留废物链最终责任。消费者用药及正常交付后消费者废物在本零售服务范围外。 |
| b_accept | retail | 仅当原装包装的身份、规格、剂型、数量、批号效期、防拆完整性、授权来源、标签要求的储存历史及顾客实际取货均经核实，方为合格。须保留先到期先出及隔离记录。尝试出货、支付授权、卡货、退款、内部移动、过期、召回、隔离包装或破坏性样品均不是合格产出。不假定例行实验室检测。必要安全或身份记录缺失时阻断放行，不得计零。 |
| b_returns | retail | 保留闭合原始包装台账：O+P=G-R+C+T+W+L；O为期初来自此前保管的库存，P为新增接收，两者互斥；G为向顾客实际发出包装总数；R为这些G实际物理退回；C为期末库存，T为其他向外保管转移，W为已记录移出废弃包装ID，L为遗失或未核平原始ID。终态C/T/W/L及最终留存ID互斥；输入ID当然可成为输出终态。退款本身不改变物理状态。若原始最终权益交付满足验收门槛且包装仍留存顾客，则计入Q；仅因货币退款不得追溯判为不合格。每个留存实体包装仅对应一个最终原始权益。由这些G退回的包装属于闭合批群内部移动，不作为外部制造退回包装输入。 |
| b_return_gate | retail | 顾客退回包装立即隔离，维持所需储存并记录状态和决定。本窄范围方法不将顾客曾持有的包装重新上架，须转至有记录的供应商保管或最终处理。这是作者设定的保守边界；WHO仅在确认质量满意并经过授权严格评估后才允许重新销售，并非WHO绝对禁止。顾客未持有的卡货包装仅在储存、密封、身份复检并放行后方可重新进入库存。受损退回包装不得继承完整商品输入卡。 |
| b_services | retail | 允许的三项有界服务为确切自动售货机运行（h）、机外安全药品储存（m2*h）及闭合行程公路货运（tkm）。内部或外购服务数据集必须绑定实际签署的核算或服务规格、组件ID、机器、场址、提供者、期间、原生活动、完整源资源台账、起止门槛及独立覆盖核查。货币价格不是活动量。不得以未定义件数服务、目录检索结果或营销声明替代。完整服务覆盖不可得时数据集保持不完整，不得以零替代缺失资源。 |
| b_atomic | retail | 原装包装制造包含完整来源已负责的确切药品、瓶或泡罩、纸盒、封闭件、说明书及防拆组件，不再添加其中API、辅料或包装。不假定额外购物袋。废物为废弃原装药品包装，作为包含内容物及原装包装的一项可测安全载体；额外围护纳入废物链来源。载体外泄漏、分离组分、溢洒或清洁残余须先以独立身份和计量扩展后方可声称完整；不得忽略环境释放或以通用混合垃圾替代。 |
| b_waste | retail | 废物产生、首次服务链进入E、各次物理再派送或接收方退回及最终处理完成验收分立台账。确切获授权承运接收处理合同可覆盖完整安全包装链；每个原始链进入仅收费E/Q一次，不因拒收、再送或内部阶段重复计费。记录未解决保管库存及全部失败或部分阶段资源。供应商保管转移可在物理上闭合T，但不能证明销毁或解除尚未完成的最终处理责任。 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 工厂密封非处方口服片剂包装的自动售货零售 | required | 实际准入密封片剂包装自动售货批群 | foreground | retail_service |

### 过程：工厂密封非处方口服片剂包装的自动售货零售 （`retail`）

#### 输入

##### 产品流

###### 消耗原装片剂包装 （`goods`）

已消耗原始制造等效完整包装仅跨来源边界一次。数量按calc_stock，确切K_goods携带原始制造及此前保管负担，含W/L责任，排除当前零售向量。

- 选定流: 工厂密封非处方口服片剂零售包装
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_cons/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: cp_goods
- 来源: dailymed-tablet; who-storage2020

###### 确切售货机运行服务 （`vending`）

这是一个有界机器场址期间配置服务，不是未定义公用工程集合。cp_vending核实a_vend、a_remote、a_lifetime完整资源及calc_current确切批群K_vend；实际运行时间形成A_gross,vend，a_carry固定剩余A_vend。

- 选定流: 密封片剂包装自动售货机运行
- 流属性/单位: 时间 / h
- 数量规则: A_vend/Q h
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: cp_vending
- 来源: pharmabox-models; ghg-product2011

###### 确切机外药品储存服务 （`storage`）

仅实际机外安全保管；a_storage排除售货机负责场地并包括隔离。计量原始面积时间A_gross,store，按a_carry结转向外活动后得到A_store，并经calc_pool及calc_current核实完整确切K_store。

- 选定流: 机外密封片剂包装安全储存
- 流属性/单位: 面积时间 / m2*h
- 数量规则: A_store/Q m2*h
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: cp_storage
- 来源: who-storage2020; ghg-product2011

###### 确切闭合行程公路货运服务 （`freight`）

仅实际目标货载移动，且商品及废物链来源未含。cp_freight和calc_freight计量A_gross,freight；a_carry得到剩余A_freight；calc_current前a_freight固定空载、运行直接剩余分配及独立资本一次相加后，再经calc_current形成完整K_freight。

- 选定流: 密封片剂包装闭合行程公路货运
- 流属性/单位: 运输功 / tkm
- 数量规则: A_freight/Q tkm
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: cp_freight
- 来源: ghg-product2011

###### 确切废弃药品包装全链处理 （`waste_chain`）

该产品服务输入按原始链进入质量E计量，按a_waste配确切完整K_chain。其负责整个实际处理链；废物输出仍为实体载体，不再分配第二次处理负担。

- 选定流: 废弃口服片剂零售包装全链处理
- 流属性/单位: 质量 / kg
- 数量规则: E/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: cp_waste
- 来源: who-storage2020

#### 输出

##### 产品流

###### 合格留存包装零售服务 （`retail_service`）

一次满足最终原始权益且在声明随访时留存的合格包装交付；计数为Q。逐实例声明药品、规格、片数、原装包装、标签条件、地点及机器配置；不同包装不具剂量等效性。

- 选定流: 留存原装非处方口服片剂包装自动售货零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `fixed_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `method_formula`
- 采集协议: cp_stock
- 来源: unsd-cpc62473; unsd-cpc624

##### 废物流

###### 废弃原装药品包装载体 （`waste`）

产生时实际废弃包装净载体质量W_kg，包括所含片剂及原装包装，排除称重容器皮重。完整或受损但全量留存状态须匹配接收合同；它不是完整药品产品输入。

- 选定流: 废弃口服片剂零售包装
- 流属性/单位: 质量 / kg
- 数量规则: W_kg/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: cp_waste
- 来源: who-storage2020

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 |
| --- | --- | --- |
| a_goods | retail | N_cons=O+P-C-T计最终留存或因果消耗于W/L的原始ID，C/T互斥且仅扣一次。原始完整包装来源终止于实际制造派发放行门槛：同一声明配方、规格、片数及包装配置的g件合格完整原装包装；覆盖实际核实的上游材料、API、辅料路线、实际制片阶段、包装、质量放行资源及派发门槛，不假定配方工艺。每个实际阶段s具有不可变路线、阶段、生产活动、共同门槛身份及自身输入输出原生单位、状态组成、验收及放行条件。首先按实际物理因果细分资源组件；独立保留中间体、API、材料数量、转移库存、收率及返工循环。不可避免的共享组件按a_pool分配，使用共同阶段门槛下合格产品材料按实际放行条件的净质量m_s_k，单位kg，扣除全部互斥的外部称重器皿皮重及其余产品包装皮重，逐皮重ID不得重叠；分母包括该门槛按同一声明调节基准放行的全部合格受益者k。D_s_k 仅为合格受益者独立追踪直接资源，按 a_pool 与精确同组件覆盖需求配对扣除；直接服务合格产出仍保留未匹配共享组件需求。拒品、失败、返工专属向量保留于预定义因果生产活动B_s的剩余池，不得作为合格产出直接向量扣除并遗失责任。仅在有独立证据证明准确阶段组件每 kg 资源通量可比，且材料状态／组成／调节条件／功能相容时准入质量池。仅相似成分／状态不证明反应／分散／干燥／资源需求；否则执行下文固定来源因果／固有不适用层级，不用最终零售 Q、包装数、API 规格或未审质量代理。本方法固定实际放行条件，不进行干基换算或假定烘干状态；仅干基来源系数缺少匹配实际放行记录时不可用。任何拟议干基换算须另行审查来源方法变更，具备经验证的基质特定水分及其他挥发物方法、调节条件及样品归属，不得由建模者替换。不合格及返工不计合格分母；全部失败、重试、闲置资源仍由预定义同路线、阶段、门槛、配方的因果生产活动负责。首次结果前声明并记录生产活动、重试及零产出后继关联时间戳；不得重置到成功尝试或选择无关后续生产。合格质量为零时保留绝对向量及预先关联同配置活动责任，直到出现正合格产出；否则不得形成系数。各验收阶段份额经独立计量中间转移滚入合格派发包装一次；U_i为按实际g>0形成的完整原装包装份额，含此前损失及组成包装一次。H_i为此前保管继承资源。K_goods=sum_consumed(U_i+H_i)/N_cons；商品数量N_cons/Q。当前零售向量不得进入K_goods；C/T按原始ID携带U_i/H_i，不按当前湿质量或价格。 本候选 PCR 固定 GHG Product 第9章来源准入：先直归／细分，再以实际因果资源／产出关系、公式／单位、全部实际有用产出量／状态／功能及独立审查适用性的来源特定既有物理模型，对全部来源产出／购买者／版本在准入前固定。不可分异功能共同池若固有无法建立或使用代表性物理关系，则对整个剩余池经济分配：X_k=Direct_k+R*q_k*p_k/sum_all(q*p)，采用实际共同关口非负有用产量及匹配生产年度十二个月已核实非负数量加权净共同关口单位价值、统一币种／基准日期及有据后续成本扣减。已确认有用且可靠零价产出／库存留完整登记中为零权重；未知／未分类零或负值须证据，负价处置保留废物／处理责任而无产品信用。R=0 用直接向量不计算分数，正 R 而总价值非正／未知时绝对且不完整，不造价格／等份。可取得物理记录、q 或价值缺失是实例缺证，不是回退许可。来源工程师／保管人与独立审查者绑定方法、一手因果／不适用证据、有效期／版本及不确定性／敏感性；准确窗口／全向量实施为 PCR 政策，不是药品实证模型。各分支在全部实际合格生产量含保留成品库存分完活动资源后，均按互斥原阶段／关口／状态／版本库存核 V_dispatch_stage=V_open_stage+V_current_stage-V_close_stage-V_WIP_stage-V_transfer_stage。仅实际对应正 D_dispatch_stage 除该向量；最终完整包装发运为同批原包装 ID g。不以整生产分子除较小发运分母，不重分期初库存，不用当前质量代理。保留既有结果前阶段／重试／后继关联、损失／返工及全零活动责任。 |
| a_pool | retail | 各来源组件的B为实际完整资源向量；D_k为互斥且独立追踪的直接受益向量；R_pool=B-sum_all(D_k)。X_target=D_target+R_pool*d_target/sum_all(d_k)。所有受益者、闲置、设置、失败资源及废弃库存仍在B及驱动总体中。直接与剩余路径互斥。提供者已归属向量直接使用X_target，不再分配驱动份额。无法解释的余额、资源为正而驱动为零或全受益者记录缺失均为不完整。 各剩余 d 均为物理剩余需求 d_remaining=d_total-d_covered，须有独立同组件直接覆盖作业／容量证据。完全覆盖范围移出剩余需求，部分直接保留未匹配需求；已直接计量作业仍用独立基础／资本时保留其组件驱动。资源／费用份额不是覆盖需求证据。保留全部毛量／直接／剩余记录及完整剩余受益总体；已为剩余的来源不再扣。R=0 用直接向量不除法，正 R 而剩余分母零／未知时保留绝对责任及分配不完整。 |
| a_vend | retail | 售货服务覆盖确切机器运行及生命周期：含冷却照明待机的电力、实际制冷剂充注泄漏回收、完整机器BOM、场址安装退役、维护、人员时间、清洁用水及各药剂、废物、占用场地，以及终端和远端遥测支付资源。每个实际组件具有唯一覆盖归属ID。先细分事件专属直接工作。机上固定共享运行及占用场地按所有商品配置货道体积乘驻留时间分配；闭合活动中空置闲置体积时间按全部占用商品的占用体积时间分配。电机循环运行按实际日志循环含失败分配。远端网络、服务器、储存、人员和房舍组件按a_remote物理驱动及全部受益者分配，不得用货道占用或通用机器经过时间。原生A_gross,vend为按货道体积时间驱动归属的实际机器小时；a_carry得到剩余A_vend，而K_vend=V_vend/A_vend是独立归属组件向量组装形成的确切匹配批群强度，不表示全部组件采用小时驱动。不得用额定功率价格捷径；组件覆盖缺失即不完整。 共享冷却／条件控制能源及耗材仅在有独立证据证明实际分区、装载状态及控制配置下组件需求同质时准入货道体积驻留。实际可归属组件计量能源／资源优先，否则采用声明控制区间内实际经验证组件负载记录，结果前固定实测全部受益者需求。经过小时／体积标签不证明冷却负荷相等。原生机器小时、资本／空间容量时间及 a_remote 驱动分别保留。 |
| a_remote | retail | 逐来源组件采集覆盖全部事件类型、遥测服务及其他非支付用户的完整总池B_c，含失败事件及闲置设置资源。终端远端每个独立组件仅映射一次，保留确切活动及来源版本。全部独立追踪直接向量D_c_u仅从剩余中扣除：R_c=B_c-sum_all(D_c_u)；X_c_target=D_c_target+R_c*d_c_target/sum_all(d_c_u)。直接工作受益者若同时消耗剩余服务，仍保留在匹配d分母。分配前按实际组件固定d：实测计算工作用执行核心小时；配置闲置计算用预留核心小时；储存运行用已存储字节小时；网络运行用实际传输字节含重传控制流量；人员用实际人员小时；房舍用实际设备占用面积小时。执行与预留资源池分开，同一组件不得两条路径计费。房舍先按实测占地时间归至设备，再按相同已核实组件容量时间份额归至设备全部用户。硬件制造安装退役采用全用户终身已配置组件容量时间：处理器核心小时、内存储存字节小时、网络带宽容量小时，附完整BOM归属细分映射；整机包含BOM及储存，不得再计已含零件。整机来源仅可使用已核实同质固定CPU内存储存配置槽及全用户终身槽小时；异质配置须有实际独立核实组件来源细分，否则覆盖不完整。不得用价格或任意权重替代。仅在物理组件分配后，方可确定确切分类事件集合E_c_t的剩余份额：R_c_t=R_c*sum_E_c_t(d_c_u)/sum_all(d_c_u)；全部非事件及其他类型用户仍在全分母中。仅当实际测量证明逐事件剩余物理工作同质、分子覆盖与该事件集合完全一致、所有受益事件含使用剩余工作的直接服务事件均进入n_all_c_t时，才可用事件费率R_c_t/n_all_c_t。其他事件类型及非事件服务保留各自物理归属份额。否则直接使用物理X_c_target，不用事件费率。授权捕获拒绝撤销退款分立，不得跨类型计数作分母。资源为正而驱动为零时，保留预定义因果组件活动的绝对责任，不计零。完整终端远端X仅组装一次，再作a_carry的C/T扣除；售货h仅为其确切匹配服务强度参考。提供者资源、同质性或受益者证据缺失时阻断可用性。 |
| a_storage | retail | 机外安全储存为独立实测面积时间服务，含房舍资本、实际温湿度控制和监测设备、能源、清洁、虫害安保运行、搬运人员时间、维护及储存废物。其机器占地及资源与售货服务互斥。原生A_gross,store=sum(occupied floor area*h)为批群归属量；共享通道及闲置面积按所有占用者的占用面积时间使用a_pool分配。包括隔离及过期库存驻留。不虚构商店，不因同时发生而将独立资产视为重复。 |
| a_freight | retail | 闭合每次实际场站到场站公路行程，保留全部装载、空载、失败、退回及调位路段和全部货载受益者。A_gross,freight=sum(actual target gross tonnes*loaded leg km)。计算前拆分互斥组件归属。行程运行B_op含燃料及上游燃料、司机工作、实际磨损维护及其他确切负责运行组件；排除车辆道路制造安装退役资本。运行资源R_op=B_op-sum_all(D_op_k)；X_op_target=D_op_target+R_op*d_target/sum_all(d_k)，d 为下文固定闭合行程全部受益者容量归一化剩余装载作业。已归属运行来源直接用其X_op_target，不再乘份额。资本独立按全用户终身车辆公里归属：逐装载路段目标车辆公里按下文固定实际限制维度容量份额；可追踪目标专用路段直接归属。共享空载调位路段先追踪因果目标直接路段，再仅将剩余路段车辆公里按全部闭合行程受益者该资本组件实测容量归一化剩余作业分配，不二次用运行资源份额。保留分路段目标道路车辆公里。这些份额与全部实际车辆公里核平，不重复直接剩余路段。C_vehicle_target=V_vehicle_life*k_target/L_vehicle_all；C_road_target=sum_segments(V_road_life_s*k_target_s/L_road_all_s)。终身分母含全部车辆道路用户，不仅本次行程。X_freight_target=X_op_target+C_vehicle_target+C_road_target；在行程运行分配后将已归属资本向量仅相加一次，不再按装载tkm分配资本。归属图将每个维护组件仅归一个运行来源；资本或组合来源已含的维护须细分或先从另一分子移除后再计费。组合来源仅在确切组件细分及匹配运行终身驱动覆盖下可用，不能对同一向量分配两次。保留来源行程路段向量直到汇总，排除废物链负责运输及U_i/H_i已含运输，并对完整X仅作一次a_carry扣除。空载或零产出行程在无正匹配分母时保留绝对因果资源；不得假定距离或通用轴重幂指数。 资本货物归属保留寿命车辆／道路 km 分母。逐装载段用直接移除前固定的完整载荷限制维度，w_jl 为该资本组件剩余归一化占用／预留质量或体积（m_remaining,jl/M_cap,l 或 v_remaining,jl/V_cap,l）。独立追踪直接车辆公里与精确覆盖资本作业配对移出同一剩余范围：k_jl=k_direct_jl+(km_l-sum_all k_direct_jl)*w_jl/sum_all w_jl。共享空载／调位段用其剩余车辆公里乘各全行程受益者 sum_l d_jl/sum_all_jl d_jl，先配对移除资本直接覆盖范围。不因其燃油已计量就移除货物资本驱动。保留准确装载／空载直接 km、全部受益者及分段成员，每段 sum_j k_jl=km_l，全部目标分段 km 仅一次进入既有 C_vehicle/C_road 寿命式。正剩余车辆公里而剩余需求零／未知时绝对且不完整；未决容量完整情景在运行及相关资本归属采用相同全部受益者约束并保留来源相关性，不挑较低端点。 GHG Product 框9.1支持按实际限制承载因素选质量或体积；以下跨路段算法为本候选 PCR 政策，不是 GHG 已实证验证公式。来源期间前固定车辆／载货配置、有据可用载荷质量容量 M_cap（kg）、有效可预留装载体积 V_cap（m3）、装载／堆叠约束和测量不确定性；每次装载／配置改变均核适用性。逐载货段 l 保留全部受益者实际承运毛质量 m_jl 及互不重叠有效占用／预留体积 v_jl，含有理由的实体不可用装载空间、责任人及原预留记录；不能用通用密度或标称药品包装包络替代。直接资源移除前以完整载货计算 r_m,l=sum_j m_jl/M_cap,l 及 r_v,l=sum_j v_jl/V_cap,l。不确定性区间可区分较大比值时，该比值固定该段主约束，未满载段同样处理，绝不按较低结果选择。质量主约束段 d_jl=(m_remaining,jl/M_cap,l)*km_l；体积主约束段 d_jl=(v_remaining,jl/V_cap,l)*km_l。覆盖质量／体积须为同组件／直接覆盖货物作业范围的独立证据；部分直接仅扣其匹配覆盖作业，完全覆盖不留剩余作业，独立共享车辆／基础容量仍用时保留自身驱动。不能由负担／费用份额推覆盖作业，也不能在移除直接切片后改变原完整载货主约束。d_capacity_j=sum_l d_jl，两分支均为容量归一化 km，绝不相加 kg*km 与 m3*km。空驶将实际资源留在固定闭合车次，不造货物驱动。两约束同时限制或不确定性内无法区分时，对每个有关路段均计算完整质量与体积约束分配：各受益者份额全部一致则采用同份额，否则固定保留全部一致路段情景的有限集合及结果界限，作为约束不确定性输出。每情景对全部受益者使用相同路段约束，并逐组件满足 sum_j X_j=B；购买者不能选端点、不任意50/50混合、不将未解析约束影响宣称唯一标量。已知未满载本身不是缺数；容量／预留／覆盖缺失或载货配置不被质量／体积记录表示，明确为实例缺证。不相容或重叠容量／载荷记录须对账，不捏造利用率。零载货责任车次保留既有绝对向量／归属规则。容量规则仅分配 B_op 运行剩余。每完整情景先加独立寿命归属车辆／道路资本，再仅一次执行 a_carry，保留不变本征 A_gross,freight 及准确 calc_current 服务换算；传播联合界限并对全部购买者保留来源版本／期间。每个情景是一套完整全车次分配，保留跨路段、产出及受益者共同来源／测量协方差和相关性。不能把不同情景逐产品或逐路段有利端点拼成一套可行分配。两套完整约束情景须两者测量完整；普通缺测不是情景不确定性。 |
| a_lifetime | retail | 对机器、房舍、监测、服务器、车辆及道路，分开保留资本制造安装退役向量与实际运行维护向量；其他来源已负责的维护组件不得再计。任何来源已含维护均须确切组件细分排除后方可考虑第二来源。资本按其有记录的全用户终身物理分母仅分配一次：机器占用货道体积小时、房舍面积小时、a_remote固定的远端组件容量时间及a_freight独立固定的车辆道路车辆公里。容量归一化行程驱动分配货运运行剩余，本征装载 tkm 仅为活动，不再分配已归属终身资本向量。记录购置能力及预计实际配置寿命利用率；保留闲置设置资源，至少每年及退役时更新。终身总量修订后须以来源版本更正回执及可追溯调整重算全部受影响历史受益者，不得仅由最后批群承担。零使用资产保留绝对因果活动责任，直到出现正匹配物理产出驱动；分母为零不得归一化。完整来源覆盖及互斥组件归属图用于证明完整性，不使用第二个通用生命周期系数。 |
| a_carry | retail | 各当前零售服务组件按其规定物理驱动将X_target分配至原始ID，含废物及遗失ID。以互斥的期末和其他转移ID仅携带一次当前向量V_C和V_T；V_j=X_target,j-V_C,j-V_T,j为合格及因果消耗W/L ID保留的当前资源向量。完整支付远端覆盖组装后再扣除。结转台账保留各来源版本强度及原生活动分配；不得在商品制造或独立公用工程行再次扣除。按相同原始C/T ID携带来源匹配的原生活动：A_j=A_gross,j-A_C,j-A_T,j，其中A_gross,j为原始目标活动，A_C,j及A_T,j为按规定驱动形成的互斥向外原始ID份额。A_j为留存及因果消耗W/L ID剩余实际原生活动；服务强度K_j=V_j/A_j与数量A_j/Q相乘仅得V_j/Q一次。这是声明的确切批群特定强度，不得作为可互换供应商均值。A_j=0 且目标 V_j 已独立归属并完整时，保留互斥绝对组件向量 V_j/Q 及原责任批群／来源回执，不除 A_j、不虚构活动、不推迟到以后销售。目标归属本身未知时保留绝对责任及分配不完整。正 A_j 因子与绝对路径互斥。Q=0时仅给绝对台账，不形成归一化服务。 |
| a_waste | retail | K_chain=V_chain/E为全部原始进入对应的完整确切合同向量，包括其负责的各拒收、部分、失败阶段、围护、运输、销毁排放及残余管理；E仅计原始进入kg一次，不是阶段验收kg或每次派送kg。计入E/Q kg。任何例外零进入向量须有明确链、阶段、组件ID并从全部已计分子排除；独立归属时仅以目标绝对向量/Q 计并保留原阶段责任，不虚构正进入活动。未归属资源仍绝对且不完整，不双路径计任何向量。留存废物库存及供应商转移在最终处理核实及资源闭合前保持未完成责任。不假定避免处理或回收信用。 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | 验收库存 | foreground_record | 原始包装ID；权益ID；配方规格剂型片数；包装；批号效期；O/P/G/R/C/T/W/L；合法销售类别；密封储存放行；退款单列；取货退回时刻；截止随访日期; jurisdiction; competent_authority_document_ID; original_legal_label_source_hash; source_revision; effective_from_to; exact_pack_machine_site_applicability; supplier_operator_authorization; release_reviewer_decision_time; conflicts_missingness_quarantine; change_notice_traceability | 指定零售质量负责人逐次扫描接收、装机、出货、取货、卡货、退回、隔离及转移，每日盘点并期末盘点；机器传感与实际取货及争议事件核对。检查厂家标签及经校准连续温湿度记录仪在储存最不利映射位置的记录；每个运行日复核报警。不得由单次读数推定全程合规。 汇总方法：calc_q及calc_stock；每参考流合格留存原装包装数；不得将退款等同R 对每个实际司法辖区／药品／包装／机器／场址首次放行及每来源变化前，由具备相应资格的指定质量／准入审查者取得实际主管机关销售／授权条款、准确现行标签及授权供方／运营者记录，保留原文档 ID／哈希／版本、有效起止、检索／审查时刻、实际范围匹配及签署放行决定。每日条件／召回复核将通知匹配该不可变版本及原批次／机器历史；规则／标签变化或新通知触发继续放行前重审，不改写历史。准入／标签／储存证据缺失、冲突、过期或不适用时，受影响包装隔离并阻断放行，直到有记录的授权解决及前后版本追溯。这些版本／追溯／放行记录为候选 PCR 采集实施要求；WHO 支持保管／有条件退回，本身不授权自动售药、不建立当地法或认证临床结果。 | Item(s)；标签特定温湿度；时刻 | 逐事件；连续条件日志；每日及期末核平 | 完整声明批群及期初库存来源、退回废物随访 | 实际已标识机器场址提供者及全部共享受益者 | 每参考流 | 指定负责人；有日期原始记录；校准及合同组件映射；签署核平、不确定性及缺失数据登记 |
| cp_goods | retail | 原始制造及继承保管 | foreground_record | 原始包装批号ID及合格派发g；配方规格片数原装包装；完整来源进入派发门槛；实际上游材料API辅料及制片包装路线阶段；首次结果前带时间戳生产活动阶段共同门槛重试零产出后继关联；阶段输入中间体合格拒品返工库存数量及原生单位；放行状态组成调节历史；全受益者毛重容器包装皮重及实际放行净m_s_k；组件B_s/D_s_k及驱动；阶段收率转移ID；U_i/H_i来源版本更正；C/T结转; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; source_mode; source_version_valid_from_to; stage_common_gate; all_output_function_state_quantity; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; all_output_gate_values; matched_price_year_currency; allocation_reviewer_decision; allocation_valid_from_to; source_version; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; original_stock_dispatch_IDs; economic_output_quantity_nonnegative; useful_zero_price_register; negative_value_classification; economic_total_gate_value; zero_residual_no_division | 指定供应商工艺工程师及批次放行质量负责人在首次生产结果前签署实际路线、阶段验收共同门槛规格及预先生产活动重试后继关联。每次实际阶段放行转移保留原始经校准天平秤ID、调零核查校准、实测毛重和实际容器包装皮重、kg换算、组成状态及规定调节温湿度时间证据；按实际放行条件计算扣除包装的产品材料净kg，不假定干质量。逐中间体独立记录实际数量、转移收率、返工循环移动、合格不合格状态及库存。不得以API规格或最终包装Q替代，不假定例行含量或干燥检测。按a_goods，仅干基来源在另行审查经验证来源方法变更前不可用。不可变活动中采集全部受益者直接剩余阶段资源组件及失败重试零产出绝对资源。按实测输入加期初等于合格转移加拒品加期末加实测损失核平；不明差异保留不确定性。核实完整成分包装质量放行来源覆盖及派发确切g件合格同配置包装；仅在匹配阶段派发分母为正后形成U_i，再作calc_goods及原始ID C/T结转。 | Item(s)；阶段原生单位；实际放行净kg；原始资源单位 | 首次结果前登记生产活动；逐阶段输入放行转移重试派发；来源变更及更正 | 完整实际关联制造生产活动含失败重试、派发及此前保管来源历史 | 实际制造供应商各阶段及派发场址、此前保管场址及全部共同受益者 | 每参考流 | 指定负责人；有日期原始记录；校准及合同组件映射；签署核平、不确定性及缺失数据登记 |
| cp_vending | retail | 有界售货机运行 | foreground_record | 机器场址配置签署服务台账；原生A_gross,vend/A_C,vend/A_T,vend；所有商品及失败的运行货道体积时间循环；互斥确切组件B_c/D_c_u/d_c_u来源覆盖归属ID；全部事件类型遥测非支付用户；执行预留核心小时；储存字节小时；网络字节含控制重传；人员小时；设备房舍面积小时；硬件BOM组件终身容量时间及如用同质槽配置；分类事件ID确切E_c_t/n_all_c_t/R_c_t及同质性证明；校准清洁制冷剂维护；X/V_C/V_T及来源更正; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; source_mode; source_version_valid_from_to; actual_zone_load_resource_homogeneity | 机器运营及每个终端远端提供者组件负责人按a_vend保留实际机器计量及资源记录，含冷却闲置和实际制冷剂物种服务。跨全部事件类型服务用户采集全期间组件执行预留、已存字节时间、含重传控制的实际网络流量、人员时间及设备占用面积时间，不仅目标支付记录。监测时钟经校准计量及秤或面积图与确切合同来源覆盖及硬件BOM归属匹配。分开直接组件向量和剩余，将消耗剩余的直接服务用户保留在匹配分母，并核平组件B_c及全部受益者。先按a_remote物理归属；仅有实测来源特定事件同质性、确切剩余事件分子集合相等及实际全事件计数时允许事件费率。记录证据否则拒用，不得假定。要求独立核实整机组件来源细分、全用户终身容量时间及更正回执；不得整机服务器再计所含储存。完整终端远端X组装后再作一次原生及向量a_carry扣除。经calc_remote、calc_pool、calc_current汇总为A_vend/Q h及确切匹配批群强度；组件覆盖缺失保持不完整。 | h；组件原生资源单位 | 连续机器计量日志；逐服务事件；年度终身调整 | 完整声明批群及期初库存来源、退回废物随访 | 实际已标识机器场址提供者及全部共享受益者 | 每参考流 | 指定负责人；有日期原始记录；校准及合同组件映射；签署核平、不确定性及缺失数据登记 |
| cp_storage | retail | 有界机外安全储存 | foreground_record | 场址库区ID；占地；驻留h；全部占用者；隔离；资源；独立机器排除项；校准；资本寿命；A_gross,store/A_C,store/A_T,store；X/V_C/V_T; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; source_mode; source_version_valid_from_to | 仓库负责人测所有商品含隔离的实际专用占地并记录收移时刻，取得签署的确切场地服务资源台账。独立于售货机资源追踪供暖冷却监测、房舍、清洁、虫害安保及搬运资源计量。经校准卷尺面积图及记录时钟与期末库存核对。 汇总方法：a_storage及calc_pool、calc_current；每参考流A_store/Q m2*h；仅有无机外保管证据时判无 | m2*h；组件原生资源单位 | 逐占用变化；连续储存条件；每月计量核平 | 完整声明批群及期初库存来源、退回废物随访 | 实际已标识机器场址提供者及全部共享受益者 | 每参考流 | 指定负责人；有日期原始记录；校准及合同组件映射；签署核平、不确定性及缺失数据登记 |
| cp_freight | retail | 闭合行程公路货运 | foreground_record | 行程车辆场站路段及全部受益者ID；实际装载空载失败调位距离及毛货载；运行B_op/D_op_k/d_k及互斥组件归属；燃料司机实际磨损维护来源；独立车辆道路资本制造安装退役V_life及全用户终身车辆公里L；直接共享目标路段车辆公里k_target及分路段k_target_s；已含维护细分排除；原生A_gross,freight/A_C,freight/A_T,freight；X_op/C_vehicle/C_road/X_freight；废物链U_i/H_i排除；更正回执; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; source_mode; source_version_valid_from_to; vehicle_load_configuration; payload_mass_capacity_kg; effective_reserved_volume_capacity_m3; all_cargo_measured_kg_and_reserved_m3; capacity_validity_period; limiting_constraint_evidence; capacity_utilization_bounds; original_leg_constraint; paired_direct_covered_mass_volume; remaining_capacity_normalized_driver; co_limited_all_beneficiary_scenarios; constraint_sensitivity_and_uncertainty; w_jl; k_direct_jl; k_jl; remaining_capital_vehicle_km | 运输负责人逐实际闭合行程及道路段核对经校准实测毛皮货载、派货单及里程表GPS距离，含空载失败调位路段及全部其他货载。供应商核算负责人签署互斥组件图：运行燃料司机实际维护与独立终身车辆道路制造安装退役资本分开；来源已含维护须细分或在计费前从竞争分子移除。保留全用户终身车辆公里来源总量、能力寿命更新更正及实际目标路段车辆公里；直接及共享空载、全部装载份额与实际车辆公里总量核平。仅对 B_op 作运行直接剩余容量归一化剩余作业分配，按终身车辆公里计算独立资本份额，再按calc_freight_resources相加一次，最后calc_current作一次C/T原生向量结转。组合提供者来源缺少确切匹配组件驱动覆盖则不完整。保留逐来源异质向量直到汇总、实际零产出绝对台账及废物链继承来源排除；不假定行程发生。 来源期前及每装载／配置改变时，承运／来源工程师核实际可用容量、有效包装／堆叠／预留、完整货物约束证据及全部一致情景，并分别匹配资本作业／公里。 | kg；km；tkm；组件原生资源单位; m3; 无量纲容量比 | 逐实际行程路段货载；年度资本更新 | 完整声明批群及期初库存来源、退回废物随访 | 实际已标识机器场址提供者及全部共享受益者 | 每参考流 | 指定负责人；有日期原始记录；校准及合同组件映射；签署核平、不确定性及缺失数据登记 |
| cp_waste | retail | 废弃原装药品包装及最终链 | foreground_record | 原始废弃包装ID；实测毛皮kg；首次链进入ID及kg；承运接收合同；阶段派送退回ID；验收；未完成库存；销毁凭证；全部失败部分阶段向量；例外排除映射; actual_species_exchange_in_out; paired_transform_nodes; absolute_exception_target_vector | 零售废物负责人用经校准秤及实际容器皮重称每个安全原始载体；接收方逐阶段核对物理进入及后续全部再送退回库存完成。审计实际获授权接收方最终销毁及残余去向，不仅核对收运凭证或供应商验收。将含围护、运输、实际处理排放的完整链资源匹配原始进入；受损但完整留存载体仅在其全部内容仍在该确切载体中计量时允许。分离子项和溢洒须识别并先作原子扩展后才能完整。 汇总方法：calc_waste；每参考流W_kg/Q及E/Q kg分立；最终处理未完成不得计零 | kg；组件原生资源单位 | 逐产生进入阶段退回最终处理事件；追踪未完成责任至闭合 | 完整声明批群及期初库存来源、退回废物随访 | 实际已标识机器场址提供者及全部共享受益者 | 每参考流 | 指定负责人；有日期原始记录；校准及合同组件映射；签署核平、不确定性及缺失数据登记 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_q | retail_service | Q = count(final_original_entitlement_IDs)，在cp_stock验收及物理退货随访后计算；仅计顾客最终留存的不同原始包装。 | final_original_entitlement_IDs; cp_stock; jurisdiction; competent_authority_document_ID; original_legal_label_source_hash; source_revision; effective_from_to; exact_pack_machine_site_applicability; supplier_operator_authorization; release_reviewer_decision_time; conflicts_missingness_quarantine; change_notice_traceability | Q | who-storage2020 |
| calc_stock | goods | O+P=G-R+C+T+W+L；N_cons=O+P-C-T。按b_returns和a_goods核平原始ID集合，明确保留未解决L。 | O; P; G; R; C; T; W; L; cp_stock | N_cons | who-storage2020 |
| calc_goods | goods | K_goods=sum_consumed(U_i+H_i)/N_cons；q_goods=N_cons/Q；q_goods*K_goods=sum_consumed(U_i+H_i)/Q。U_i按calc_upstream及实际派发合格g形成；a_goods固定原始阶段原生门槛、实际放行质量、首次结果前活动及零产出责任。分母须为正。 | N_cons; U_i; H_i; Q; cp_goods | q_goods; K_goods | ghg-product2011 |
| calc_pool | vending; storage; freight | R_pool=B-sum_all(D_k)；X_target=D_target+R_pool*d_target/sum_all(d_k)，或已归属X_target。售货储存采用a_vend、a_remote、a_storage互斥物理组件驱动。货运仅对B_op/D_op_k/d_k应用此式，得到X_op_target；独立终身归属资本仅经calc_freight_resources相加。完整来源向量不得再次分配。 | B; D_k; d_k; B_op; D_op_k; cp_vending; cp_storage; cp_freight; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; source_mode; source_version_valid_from_to | X_target; X_op_target | ghg-product2011 |
| calc_current | vending; storage; freight | V_j=X_target,j-V_C,j-V_T,j；A_j=A_gross,j-A_C,j-A_T,j；K_j=V_j/A_j；q_j=A_j/Q；q_j*K_j=V_j/Q。此唯一a_carry扣除前，售货须组装完整物理组件终端远端X；货运须组装X_freight_target=X_op_target+C_vehicle_target+C_road_target。来源版本及原生活动资源量纲分开；此处不再分配资本远端。 K_j 仅 A_j>0 时计算。A_j=0 时按 a_carry 采用互斥独立归属 V_j/Q 绝对组件路径，保留实际零原生活动及归属；目标分配未知仍不完整。 | X_target; V_C; V_T; A_gross; A_C; A_T; Q; cp_stock; cp_vending; cp_storage; cp_freight | q_j; K_j | ghg-product2011 |
| calc_freight | freight | A_gross,freight=sum(gross_kg_leg/1000*loaded_km_leg)。保留逐来源行程路段。空载失败调位资源保留在B_op及独立资本k_target/L中，不虚构空载tkm。calc_current前应用calc_freight_resources及a_freight互斥运行资本归属。 | gross_kg_leg; loaded_km_leg; cp_freight | A_gross,freight | ghg-product2011 |
| calc_waste | waste; waste_chain | W_kg=sum(actual_gross_waste_kg-actual_weighing_container_tare_kg)；E=sum(original_chain_entry_kg)；q_waste=W_kg/Q；q_chain=E/Q；K_chain=V_chain/E。未完成库存转移闭合前W_kg不必等于E。逐实体阶段按流入加期初等于完成加退回加期末加实测损失核平。 K_chain 仅 E>0 时计算，E=0 不除法；独立归属互斥例外组件按 a_waste 绝对向量/Q。实际相容状态质量闭合在确有发生时纳入独立观测向内／向外物种交换及配对转化节点，不能只用通用实测损失平衡；交换／库存未知仍缺证而非零。 | actual_gross_waste_kg; actual_weighing_container_tare_kg; original_chain_entry_kg; V_chain; Q; cp_waste; actual_species_exchange_in_out; paired_transform_nodes; absolute_exception_target_vector | W_kg; E; q_waste; q_chain; K_chain | who-storage2020 |
| calc_upstream | goods | m_s_k=gross_s_k-weighing_vessel_tare_s_k-packaging_tare_s_k，单位为实际放行kg；R_s=B_s-sum_all(D_s_k)；X_s_k=D_s_k+R_s*d_remaining_s_k/sum_all_qualified(d_remaining_s_k)，仅对 a_goods 因果可比共同门槛组件用匹配剩余质量需求 d_remaining_s_k；其他准入来源用其固定因果／经济分支。逐中间体转移／收率及验收生产 X_s_k 按 a_goods 互斥实际库存／发运向量闭合仅一次追踪；仅同批实际合格完整包装发运 ID g>0 时以 U_actual_dispatch/g 得 U_pack。失败重试资源及零产出绝对责任按首次结果前带时间戳活动承担；阶段分母不得用最终零售Q或API规格。 | gross_s_k; weighing_vessel_tare_s_k; packaging_tare_s_k; B_s; D_s_k; qualified_gate_status; stage_transfer_yield; g; pre_outcome_campaign_links; cp_goods; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; source_mode; source_version_valid_from_to; stage_common_gate; all_output_function_state_quantity; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; all_output_gate_values; matched_price_year_currency; allocation_reviewer_decision; allocation_valid_from_to; source_version; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; original_stock_dispatch_IDs; economic_output_quantity_nonnegative; useful_zero_price_register; negative_value_classification; economic_total_gate_value; zero_residual_no_division; d_remaining_s_k; U_actual_dispatch | m_s_k; X_s_k; U_pack | ghg-product2011 |
| calc_remote | vending | R_c=B_c-sum_all(D_c_u)；X_c_target=D_c_target+R_c*d_c_target/sum_all(d_c_u)。对全部事件及非事件用户采用a_remote实际组件特定物理驱动。R_c_t=R_c*sum_E_c_t(d_c_u)/sum_all(d_c_u)，全用户物理分母包括其他类型及非事件用户。可选rate_c_t=R_c_t/n_all_c_t及X_c_target_t=D_c_target_t+rate_c_t*n_target_c_t仅在物理类型分配后且具确切同质剩余事件集合证明时允许；否则保留物理X_c_target。互斥完整终端远端组件X汇总一次后再calc_current。 | B_c; D_c_u; d_c_u; E_c_t; n_all_c_t; n_target_c_t; homogeneity_event_set_proof; cp_vending; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; source_mode; source_version_valid_from_to | X_c_target; X_vending_target | ghg-product2011 |
| calc_freight_resources | freight | R_op=B_op-sum_all(D_op_k)；X_op_target=D_op_target+R_op*d_target/sum_all(d_k)，或已归属X_op_target。严格按a_freight导出已核平目标装载空载分路段车辆公里k_target/k_target_s。C_vehicle_target=V_vehicle_life*k_target/L_vehicle_all；C_road_target=sum_segments(V_road_life_s*k_target_s/L_road_all_s)；X_freight_target=X_op_target+C_vehicle_target+C_road_target。运行分配后资本向量仅进入一次，不得再进B_op或装载tkm份额；汇总及唯一calc_current结转前先核实互斥维护来源覆盖。 | B_op; D_op_k; d_k; k_target; k_target_s; V_vehicle_life; L_vehicle_all; V_road_life_s; L_road_all_s; component_ownership_map; cp_freight; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; source_mode; source_version_valid_from_to; vehicle_load_configuration; payload_mass_capacity_kg; effective_reserved_volume_capacity_m3; all_cargo_measured_kg_and_reserved_m3; capacity_validity_period; limiting_constraint_evidence; capacity_utilization_bounds; original_leg_constraint; paired_direct_covered_mass_volume; remaining_capacity_normalized_driver; co_limited_all_beneficiary_scenarios; constraint_sensitivity_and_uncertainty; w_jl; k_direct_jl; k_jl; remaining_capital_vehicle_km | X_op_target; C_vehicle_target; C_road_target; X_freight_target | ghg-product2011 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | retail | 核实每项确切原装包装配置、当地自动售货准入、标签储存限值、实际机器能力及完整交付；保留不确定性及排除配置。实例标签及运营商不能确立全类别数值限值或法律批准。 | cp_stock、cp_goods、cp_vending、cp_storage、cp_freight、cp_waste原始记录、确切来源覆盖及核平 |
| q_balance | retail | 要求原始ID物理闭合、独立货币台账、唯一最终权益及明确W/L。未知损失须调查并保留不确定性；不得将未测排放计零或由质量相等推断没有相反方向交换。本方法不由包装净质量推算化学物种损失。 | cp_stock、cp_goods、cp_vending、cp_storage、cp_freight、cp_waste原始记录、确切来源覆盖及核平 |
| q_resources | retail | 每个实际组件须唯一负责并有完整覆盖排除映射。原生活动与资源向量量纲不同；保留确切来源版本、全受益者和终身驱动、当前C/T结转及独立核实提供者范围。远端冷却运输最终废物资源缺失使数据集不完整。 | cp_stock、cp_goods、cp_vending、cp_storage、cp_freight、cp_waste原始记录、确切来源覆盖及核平 |
| q_measure | retail | 保留有日期原始记录、仪器ID校准、负责人签字、时钟时区对齐、秤容器皮重及计量覆盖。报告期间场址代表性、测量不确定性及未闭合库存。本规则不提供固定收率、质量、功率、泄漏、距离、寿命或例行检测系数。 | cp_stock、cp_goods、cp_vending、cp_storage、cp_freight、cp_waste原始记录、确切来源覆盖及核平 |
| q_absence | retail | 有条件储存、运输、废物或电子事件，仅当签署实际过程图及全期间记录证明无边界事件时可判无，不能依据发票缺失或空格。新增物理流须具体原子卡及确切完成证据后方可声明完整。 | cp_stock、cp_goods、cp_vending、cp_storage、cp_freight、cp_waste原始记录、确切来源覆盖及核平 |
| q_binding | retail | 全部具体流UUID均为未核实候选。绑定前独立获取实际官方直读响应及原始哈希时间状态回执，核对确切中英文名、产品废物基本流类型、对象配置状态、介质、原生属性单位及数据集适用性。历史官方计数属性及件单位支持仅证明这些支持身份，不能绑定具体药品服务废物流。 | cp_stock、cp_goods、cp_vending、cp_storage、cp_freight、cp_waste原始记录、确切来源覆盖及核平 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 |
| --- | --- | --- |
| v_scope | retail | 要求声明覆盖类别及全部限定信息、原始ID库存闭合、归一化结果Q>0及唯一最终权益。核实批群退货随访及实体和货币事件区别。 |
| v_resources | retail | 所有卡原生分子/Q及确切来源强度仅用一次。核实商品U/H与当前V分离；直接剩余已归属路径、C/T远端扣除、全用户终身调整及完整资源归属。不完整服务、推定无发生或最终废物缺失均不能构成完整LCA。 |
| v_identity | retail | 逐确切实例满足q_binding前不得声称具体UUID；逐行明确UUID缺失。机械投影数量核查不能确立科学、法律、翻译或发表批准。 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 嵌入确切成品及有界提供者来源的零售服务前景 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 披露缺口后用于确切声明药品包装配置场址期间的零售贡献 |
| excluded_use | 剂量治疗等效、当地销售许可、全CPC叶覆盖、临床建议或未经核实完整影响声明 |
| required_metadata | 全部参考限定信息、原始ID及资源来源版本、当前继承归属、服务组件合同原生驱动、最终废物链 |
| required_quality_disclosure | 测量覆盖不确定性、缺口、遗失未闭合库存、历史支持身份UUID证据及未绑定具体身份 |
| update_trigger | 药品包装机器场址标签法律类别提供者路线变更、召回、来源更正、年度寿命修订或最终废物闭合 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc62473 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62473 | CPC3.0子类覆盖352组药品有关贸易；本规则仅为较窄类别。 |
| unsd-cpc624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 包含自动售货、市场摊位及直销；本规则不覆盖其全部。 |
| pharmabox-models | handbook | https://pharmabox.com/en/models/ | 第一方实际自动零售机器：原装包装、冷却、遥测及多种支付；机型更广，不采用数值清单。 |
| pharmabox-products | handbook | https://pharmabox.com/en/our-products/ | 第一方非处方零售路线及品类证据；更广个人护理美容产品在此排除。 |
| dailymed-tablet | official_guidance | https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1a665e64-9f30-be37-4a83-38789f1f1e89 | 生产商提交的非处方口服片剂标签，仅作包装规格储存实例；不构成品牌要求、通用温度或实测包装清单。 |
| who-storage2020 | official_guidance | https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs1025-annex7-(1).pdf | WHO TRS1025附件7第9、12、13、18节：隔离、有记录的有条件退回、标签储存、台账及安全销毁。排除患者调剂；仍须符合当地法律及实际标签。 |
| ghg-product2011 | standard | https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 第6、7、9章服务单位边界及细分物理分配原则；确切批群组件终身驱动为作者方法而非公开系数；全LCA影响仍需完整来源。 第9章／框9.1支持已证物理因果、固有非物理整池经济及限制承运质量／体积；准确价格／容量／库存政策为候选实施，不是实证公式。 |
