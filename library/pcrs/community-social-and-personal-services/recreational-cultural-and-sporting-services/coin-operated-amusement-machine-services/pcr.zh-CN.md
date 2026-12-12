---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.coin-operated-amusement-machine-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 独立投币的无兑奖实体弹球服务

## 1. 范围与适用性

本 PCR 覆盖在免费开放场所的一台独立收费固态机上，玩家通过投币付费并实际完成的一局实体弹球。经营者提供通电且可服务的设备。由投币取得的付费信用实际用于一位玩家，且该玩家正常结束一局。纳入可归属付费游戏和失败尝试、开机待命、设备运行、款币处理、维护及有据的共用场地支持。免费和检修局在运营与分配中单独记录。适用设备不得用分数或游戏结果兑换现金、物品或可兑奖券。已装设定可允许不可兑奖的免费重玩或加球。纳入场地入场费的游乐、独立出租机位、其他设备种类、博彩、设备制造及独立维修营业均排除。来源为 `unsd-96930`、`pinball-hall`、`pinball-free` 和 `stern-operation`。

拉斯维加斯 Pinball Hall of Fame 对场地不收门票，设实际可玩的投币设备。其设备列表包括 Stern 2003 年 Lord of the Rings 固态机，并明确无兑换型机台。Pins Mechanical Co. Charlotte 另明确弹球机按四分之一美元硬币操作，并区分其他娱乐活动。这些是实际经营服务。公开信息不能确定研究机台实际价格、设置、修订版、每局时长或实际完成局数。来源为 `pinball-hall`、`pinball-free`、`pinball-games` 和 `pins-quarters`。

Stern 同型号手册区分投币、入账信用与开局扣用、规定球数及加球完成后的正常结束、异常终止，以及按设定的免费重玩或加球。公开的审计表区分实际投币事件、付费信用、已使用免费信用、诊断计数和分数或时长分档。机台级计数可交叉核对，付费完成须与每位玩家的结果匹配，或采用同时观察信用来源和完成的已验证样本。制造商说明实际台面作业、投币检查、诊断和维修，包括更换磨耗球和橡胶件。研究须核实机台实际设置、清洁及维修过程。来源为 `stern-operation`、`stern-audit`、`stern-upkeep` 和 `stern-parts`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.coin-operated-amusement-machine-services |
| classification_refs | CPC 3.0 96930，较窄。无兑奖实体弹球机上独立投币付款的一名玩家完成局。 |
| covered_products | 柜机实际付费游戏和经核实的归属运行、投币信用处理、待命、前期准备、维护及共用支持。 |
| excluded_products | 以免费或检修局作参考产出、捆绑入园或入场的游戏、机位出租、兑奖、电子或机械博彩、其他游戏、设备销售及独立维修。 |
| representative_product | 免费准入场地内实际运行的无兑奖固态实体弹球机上的一位玩家正常投币完成局。 |
| production_route | 提供可用机台并标示收费 → 收币并入账适格付费信用 → 对玩家位扣用信用 → 完成普通游戏并正常结束 → 核对结果和信用台账。 |
| market_state | 机台经营者已实际交付游戏且适格付费玩家已完成。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一位玩家在无兑奖机台实际完成的独立投币付费实体弹球普通局。 |
| How much | 每个正常完成且与付费匹配的玩家位计一件。同机多人时，按每个合格玩家位分开计。投入硬币、入账或未用信用、加球、免费或检修信用及失败的付费开局均不增件。 |
| How well | 核对机台设置、投币来源的实际扣用、机械游戏和计分可用、真实合格结束和无兑奖。依在役规则丢球或非故障处罚后仍可合规结束。停电、持续故障、弃局、重置或异常终止分别标记。 |
| How long or cycle | 从玩家位实际扣用信用开局至记录的正常结束。用机台实际状态时长对应电耗和作业。同机多人共用的时段只计一次。各观察玩家位记录可追溯开局、结果及完成时间。 |
| reference_flow_link | `completed_paid_pinball_game` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一名玩家完成的投币付费实体弹球局 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 场地及单台机柜; 在役软件与信用规则; 独立投币付费及无兑奖; 玩家信用及完成判据; 付费免费及检修信用来源和未用结存; 期间重置与重试处理; 游戏模式及实际时长; 插座计量及共用负荷范围; 机台历史和部件去向。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `normal_paid_player_game` | `completed_paid_pinball_game` | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每一实际核实正常结束的可识别付费玩家位计一次。分别记录支付、折合付费信用、实际扣用和结果。不以审计总量、现金硬币、信用购入、免费信用获发、开局或球数作替代。 |
| `measured_machine_and_premises_energy` | `pinball_cabinet_electricity`; `pinball_shared_premises_electricity` | 能量 | kWh | 分开机台插座负荷和分配的场地用电。使用校准的计量时段或实测有功 W 乘实际状态时长。同机多人共用的机台时长不能按玩家位放大。额定功率或平均局长都不能单独表征耗电。 |
| `physical_care_and_actual_movement` | `coin_collection_van_trip`; `pinball_cabinet_life_share`; `replacement_steel_pinball`; `replacement_pinball_rubber_ring`; `pinball_playfield_plastic_polish`; `replacement_pinball_coil_stop`; `replacement_pinball_control_board`; `replacement_pinball_playfield_lamp`; `discarded_pinball_steel`; `discarded_pinball_rubber`; `discarded_pinball_control_board` | 距离、件份额和质量 | vehicle-km; item; kg | 有据运输按实际车辆公里计，设备按相容件数份额，部件或产品按核实质量基准。区分维修、投入使用、保留库存和送处置。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 经营者在独立于购局的免门票场地安装并准备逐机投币且无兑奖的实体弹球机。 |
| starting_condition_role | 设备待命及价格使服务可购买。实际履约由玩家位扣用付费信用开始，至有据完成或分列未完成结束。纳入可归属的准备和维护。 |
| product_classification_scope | 单独投币购买、可实际操玩的物理弹球，兼无可兑付奖项。排除场地游览及设备本身的销售或出租。 |
| recursive_input_rule | 衔接实有电耗、场地有据份额、维护及实际收款工作、可复用机台、已核实耗材、真实处置和保留及翻新部件。每个实物范围和供应界面只计一次。 |
| upstream_dataset_requirement | 使用相容供电条件、设备覆盖和时段、实用部件和抛光剂身份、采购或自营运输界面及实际接收处置。 |
| disclosure | 标明机台及实际设置、购买和信用、状态和完成、实测范围及观测覆盖、适用条件和共用来源、资产寿命及真实废物去向。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `individual_game_gate` | `completed_paid_pinball_game` | 实体弹球机须无兑奖，玩该局须独立投币付费且正常完成。区分门票捆绑、场地出租、货币博彩及可兑换兑奖。保留未用信用、拒收及退款、未合格结果及关联重试记录。区分原局加球和另局免费重玩。 | `unsd-96930`; `pinball-hall`; `pinball-free`; `stern-operation`; `stern-audit` |
| `disjoint_actual_support` | `pinball_cabinet_electricity`; `pinball_shared_premises_electricity`; `coin_collection_van_trip` | 计实际机台插座耗电和有据采购或自营支持，识别归属工作人员处理、维护及测试、电表上下级关系以及直接记录的实际收币和移动。收款金额和取出的金属币记录用于财务核对。实际归属的采购或服务环境负担以实物量入账。 | `pinball-games`; `pinball-history`; `stern-audit`; `stern-upkeep` |
| `equipment_and_material_gates` | `pinball_cabinet_life_share`; `replacement_steel_pinball`; `replacement_pinball_rubber_ring`; `pinball_playfield_plastic_polish`; `replacement_pinball_coil_stop`; `replacement_pinball_control_board`; `replacement_pinball_playfield_lamp`; `discarded_pinball_steel`; `discarded_pinball_rubber`; `discarded_pinball_control_board` | 识别整修及保留的部件。区分原安装件、后期换件、有据再用和废物处置。对委托维修用核实范围的完整服务清单或分项实际交换。另有实质性拆件及排放则须跟踪各自身份、数量及实际受纳方或环境区室。 | `pinball-games`; `stern-parts`; `stern-upkeep` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `play` | 付费玩家局及设备用电 | required | 核实投币来源付费信用实际扣用、局的结果及各真实用电状态。 | 参考服务 | 每参考流 |
| `support` | 款币处理与可归属场地共用支持 | conditional | 款币与信用核对始终要求，运输及场地交换须有实际归属及来源范围。 | 共用及专属支持 | 每参考流 |
| `care` | 在役弹球机、保养及废物 | required | 跟踪原装及保留部件、实际常规或外包作业、部件使用及实物去向。 | 设备和实物护理 | 每参考流 |

### 过程：付费玩家局及设备用电（`play`）

#### 输入

##### 产品流

###### 实体弹球机台用电（`pinball_cabinet_electricity`）

计实际机台入口或插座 kWh。识别实际游戏、通电招徕待机、失败开局、重启、检修测试及关机。单表如含显示、声音、灯组、控制及台面机件，不重复计算，如需细分应使用互不重叠的计量。

- 选定流：实体弹球机台用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：`stern-operation`; `stern-upkeep`

#### 输出

##### 产品流

###### 一名玩家完成的投币付费实体弹球局（`completed_paid_pinball_game`）

每个已识别付费玩家局在实际扣用适格信用且正常结束时计一件。同机多人轮流时，分别识别各实际合格玩家位。加球为局内事件，付费开局也只是凭据，两者都不额外计件。

- 选定流：一名玩家完成的投币付费实体弹球局
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：`fixed_value`
- 适用范围：`generic`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_game`
- 来源：`unsd-96930`; `pinball-hall`; `stern-operation`; `stern-audit`

### 过程：款币处理与可归属场地共用支持（`support`）

#### 输入

##### 产品流

###### 支持弹球机台的共用场地用电（`pinball_shared_premises_electricity`）

只计可归属的共用照明、通风或电动温控用电。先分开柜机插座负荷，再以独立计量和实际使用方分配。酒吧餐饮、商品、其他游戏及不通电的展品承担各自有据负荷。

- 选定流：支持弹球机台的共用场地用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_shared`
- 来源：`pinball-free`; `pinball-games`; `pins-quarters`

###### 经营者实有硬币收集厢式车运输（`coin_collection_van_trip`）

仅有凭据表明实际款币处理涉及厢式车且与设备相符时计实际归属段，含可归属调位或回程。记录真实共用用途、里程和车型基准。采购收款服务已涵盖车辆时按相符清单仅计一次。手工取币本身不证明出车。

- 选定流：经营者实有硬币收集厢式车运输
- 流属性/单位：距离 / vehicle-km
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_coins_support`
- 来源：`pinball-history`; `stern-audit`

#### 输出

### 过程：在役弹球机、保养及废物（`care`）

#### 输入

##### 产品流

###### 已安装的商用实体弹球机台（`pinball_cabinet_life_share`）

按实明在役或已整修机台构成及核实有效工况分配。核对原有机械电气与电子部件、实际历史运行及新装。将部件维护、实际退役与初始设备清单区分。

- 选定流：已安装的商用实体弹球机台
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`pinball-games`; `stern-operation`; `stern-upkeep`

###### 替换钢制弹球（`replacement_steel_pinball`）

核实实际安装更换球、材质和数量。对相符球称重，或用有据单球质量乘实际领用安装量。使用真实更换历史及可归属使用期，区分库存、再用和报废。

- 选定流：替换钢制弹球
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`stern-upkeep`

###### 弹球机台面替换橡胶圈（`replacement_pinball_rubber_ring`）

识别实际安装橡胶圈规格和材质。称量更换件，或用有据部件质量乘安装量。追踪有量的再用，或将常规换件归同类运营组。

- 选定流：弹球机台面替换橡胶圈
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`stern-upkeep`

###### 弹球台面护理用塑料抛光剂（`pinball_playfield_plastic_polish`）

按实量领用或容器称重对账记录真实抛光剂、可用配方及工单用量。仅计适用材料及实际作业。制造商示例不能证明场地实际采购或剂量。

- 选定流：弹球台面护理用塑料抛光剂
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`stern-upkeep`

###### 弹球机拨板线圈替换限位件（`replacement_pinball_coil_stop`）

按实际修理中识别并安装的线圈限位件及相符部件规格计。核对换件、实际工况及已被包含的备件范围，仅计一次。

- 选定流：弹球机拨板线圈替换限位件
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`stern-upkeep`

###### 替换弹球机 CPU 音频板（`replacement_pinball_control_board`）

仅计有据的固态机独立购买及安装的板件，记录类型、历史使用和整修影响。机台清单或含配件外购维修已覆盖的板件不重计。

- 选定流：替换弹球机 CPU 音频板
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`pinball-games`; `stern-parts`

###### 弹球机台面替换灯具（`replacement_pinball_playfield_lamp`）

记录实际更换灯具技术及安装件数。审计状态或亮度不能换算更换量。区分拆卸件处理，保留件追踪继续使用。

- 选定流：弹球机台面替换灯具
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`stern-upkeep`

#### 输出

##### 废物流

###### 废钢制弹球（`discarded_pinball_steel`）

对实际报废的拆下弹球计量，采用可追溯称量、回收或处理接收凭据。保留再用或退给供方的球另作库存转移。

- 选定流：废钢制弹球
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`stern-upkeep`

###### 废弹球台面橡胶圈（`discarded_pinball_rubber`）

按实际拆除报废的橡胶圈质量及有据处理计。橡胶圈与一般混合废物接收量是不同物量。核对维修工单及接收方凭据。

- 选定流：废弹球台面橡胶圈
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`stern-upkeep`

###### 废弹球机 CPU 音频板（`discarded_pinball_control_board`）

称实际报废板件质量，或依核实部件质量及退役记录。核对电子废物处理，并区分再用、送修及转交处置。

- 选定流：废弹球机 CPU 音频板
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`pinball-games`; `stern-parts`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `individual_outcome_and_retry_allocation` | `completed_paid_pinball_game`; `pinball_cabinet_electricity` | 尽可能用各局对应的实测负荷。同机付费和免费玩家共用一场时，采用实际轮流操作时间或其他有据的场内使用量，机台历时用电不重复。中止或未履约付费局有负荷而无产出。可直接对应的负担仅向实际完成的补玩转移一次并从原组扣除，包括跨期。补玩沿用原付费请求及权益且无全额退款时，正常完成只对应原权益计一次。另行获发的奖励重玩、免费推广及检修信用各有来源，不增加付费分母。 | `stern-operation`; `stern-audit`; `pinball-hall` |
| `machine_and_shared_support_allocation` | `pinball_cabinet_electricity`; `pinball_shared_premises_electricity`; `coin_collection_van_trip` | 专属负荷先归实际用途。剩余待机、共用诊断及常规支持按相容的实测使用因子如实际运行时间，分给设备所服务的全部实际用途，包括真实免费局。共用场地采用对应因素并涵盖所有被服务机台和其他功能，共用服务车辆按实际适用行程用途。自用及演示另记。付费相关失败及例行付费待命，在有据时留在可比付费组内。硬币面额、营业总额或兑奖价值不作分配因子。 | `stern-audit`; `stern-upkeep`; `pinball-games`; `pinball-history` |
| `asset_life_and_care_allocation` | `pinball_cabinet_life_share`; `replacement_steel_pinball`; `replacement_pinball_rubber_ring`; `pinball_playfield_plastic_polish`; `replacement_pinball_coil_stop`; `replacement_pinball_control_board`; `replacement_pinball_playfield_lamp`; `discarded_pinball_steel`; `discarded_pinball_rubber`; `discarded_pinball_control_board` | 采用在役机台和重大更换件跨用途、共基准的实有历史和预计剩余工况，计研究期归属份额。常规抛光和维修归实际支持期间或工单。留库备件不计投入，曾用的保留件不重复入采购。仅已有资产或维修清单未含时单列处置。 | `pinball-games`; `stern-parts`; `stern-upkeep` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_game` | play | 可归属普通付费玩家完成局 | 经营观察、机台审计、设置及事件记录 | 机台、在役软件、场次和匿名玩家位、信用关联开局、实有游戏及加球、完成或故障、运行节奏时长、异常停止、重复启动、补偿权益、退款和适用状态 | 观察或可靠关联付费及扣用至玩家位正常完成。记录设定内正常处罚、中断球或局、免费或检修及关联补玩。仅抽样获得玩家关联数据时验证抽样方案。 | item; min; h | 逐机逐场或按设置状态分层的已验证代表性抽样 | 同一运行区间，含信用结转和实际完成处置 | 实际机台及归一局组 | 每参考流 | 对应付费状态、实际运营及个人结束以及分列诊断 |
| `cp_power` | play | 逐状态机台插座用电 | 插座或分表及定时观察、维修工单 | kWh 或实测有功 W、历时、同机玩家位、启动、实玩、招徕待机、开局前有信用等待、失败、检修测试及关机、表计覆盖 | 使用校准插座或入口表计。观测状态并与机台记录对时。在适用时用实测有功 W 及按状态实有时长。用上级电量核对分时子负荷，披露未解释差异。 | kWh; W; h | 按专属时段或实际功率状态代表性抽样 | 同期或实质相容运营，含通电可用及支持 | 实际机台插座、专属测试及已明确含入的设备 | 每参考流 | 表计、时间匹配及状态维护证据 |
| `cp_coins_play` | play | 按会话记录机台信用及现金变动，与游戏计数器核对，不以付款推断已完成局次 | 机台现金和信用核对台账 | 机台和会话编号、期初期末信用、投入硬币、重置、优惠或退款、游戏计数器交叉核对 | 将现金和信用变动关联实际会话。登记结算，不能据付款认定完成游戏；合格完成局数仅由 cp_game 核实。 | item; record | 逐个观测场次或现金结算时段记录，投币定价、信用设置或计数器配置发生变更或重置时另记 | 从信用和现金期初余额，经入账、开局、重置、冲销或补偿信用，直至期末余额，并将未用信用结转到关联的观测时段 | 被评实际机台的投币接受器、已设信用配置和审计计数器，与场次观测和责任运营方结算点关联 | 每参考流 | 保留注明计数含义及生效配置的带日期期初和期末审计快照、投币清点及结算凭证，按面额核对硬币，按类别分别核对发放、已用、冲销、重置及结转信用。在 cp_game 中关联观测到的玩家位结局，并记录任何抽样观测的依据。 |
| `cp_coins_support` | support | coin_collection_van_trip | 现金清收实物运输台账 | 机台和现金批次及行程编号、实际清收点、车辆真实路段、距离、其他机台使用及导致的空驶 | 登记实际行驶的清收车辆路线，并按结算编号核对。各物理路段只在机台和其他用途间分配一次，现金记账或电子结算不产生里程。 | vehicle-km | 每次实际现金收取及各段车辆实驶时记录，包括共用停靠、可归属空驶和回程 | 从合格收款行程发车，经收取及现金交接，直至实际路线结束；即使收款晚于观测期，也与机台结算批次匹配 | 实际机台现金收取点和线路其他停靠点、现金经手方或供应方交接点，以及核实的行车路线 | 每参考流 | 保存与机台结算编号关联的带日期收取和交接凭证、经核实的车型及行程、里程表或供应方距离证据，并核对所有机台及其他用途的共用路线分配，包括可归属空驶。每路段只计一次，实际运输须有独立于现金台账的凭证。 |
| `cp_shared` | support | 机台归属的共用电耗 | 建筑分表或服务凭据及实际用量观察 | 公用资源、相关回路及柜机电量、场地用途、实际占用时间或服务面积时间等相容用途、其他游戏和场地功能以及不确定性 | 仅取有据归属的场地电耗，分配前扣柜机插座和其他专属用电。分母纳入全部受益者。若适用因子不同，独立处理照明和电力温控。 | kWh; person-h; m²·h | 每表计区间或代表性设施运营期 | 相匹配或有据的代表性柜机用况 | 实际共用服务区及全部用户 | 每参考流 | 场地或供应商记录、核实表计和物理因子、余量核对 |
| `cp_assets` | care | 设备、磨耗件更换及处置 | 资产清册、部件采购、维修及接收记录 | 制造者和标识、实有款型部件、整修和前史、相容工况、新件或再用库存、安装、处置或送修、实有数量、部件质量和时间 | 按零件和实际工单匹配，区分库存、安装、再用及报废。核实同一资产的相容整寿命情景。拆除材料按实重或有据的件重换算。 | item; kg; h; cycles | 各维修、换件或退役及报告核对 | 实际寿命含以往运用及本期作业 | 机台、核实维修工场或废物接收方 | 每参考流 | 实际安装及工单、真实处置和核实剩余工况 |
| `cp_care` | care | 台面实际抛光剂和有归属材料或残留 | 工单、供方及库存、计量 | 日期、用剂名称和配方、消费性库存期初期末和收货、实际工单用量、未用退回、滞留及实际收集废物或排放 | 核对实际用品与领用称量、核实的前后库存或相容的实测体积及密度。核对工单和未用库存。实际显著残留或排放分别记物质及去向。 | kg; h | 各实际适用维护 | 从准备、执行至清场，含本期及结转存量 | 机台及已核实护理地点 | 每参考流 | 日期工单、实量、产品供应及实际接收凭证 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_and_normalize_paid_outcomes` | `completed_paid_pinball_game` 及全部可归属交换行 | N 等于相容组实际完成且匹配到付费的玩家位。抽样时以有据分层外推，并披露覆盖和不确定性。分别保存已核实正常付费、免费、检修、未结束及未知结果，以及信用来源和有效补偿联系。款项已全额退回的交易即使实际完成也不计付费完成。来源未知或结束状态不清且无旁证不能列为付费完成。N 为正时用其除各归属交换，零完成时保留无产出负荷组。 | cp_game; cp_coins_play; cp_coins_support; 匹配实测付费记录和负荷转移记录 | 一付费玩家完成局及每参考流归属交换量 | `pinball-hall`; `stern-operation`; `stern-audit` |
| `balance_coins_and_credit_classes` | `completed_paid_pinball_game`; `coin_collection_van_trip` | 各面额实收硬币数乘面额，与有效价格配置下的实际付费信用入账分开核对。对各有据来源按统一基准，以期初和新入账或恢复合计，对账开局已扣、未用取消或退款、实有过期或重置损失及期末。匹配已扣开局和实际结果。信用使用后退现会改变该局付款结果，信用不得重复扣减。所引手册收入审计 01 记付费信用，标准 13 记录已使用免费信用，标准 14 为两者求和。这些核对不同的账，不能推出付费完成量。实有车辆公里仅来自有据的适用车辆路段。 | cp_game; cp_coins_play; cp_coins_support; 机审计定义、钱币账及有据经营交通 | 收付核对、分来源已用信用、结果及有据的每付费完成局 vehicle-km | `stern-operation`; `stern-audit`; `pinball-history` |
| `sum_state_load_and_apportion` | `pinball_cabinet_electricity`; `pinball_shared_premises_electricity` | 按实际状态累计不重叠实测 kWh，或累加实测有功 W 乘匹配小时再除 1,000。共用时把可分配电量余量乘实际归属用途的同一计量因子占全部支持用途中该计量因子的份额。机台内共用与场地共用分层归属，使直接量、分配量及明示未分配量与上级表量核对。用 N 除归属的无重叠 kWh。 | cp_power; cp_shared; cp_game; 状态计时及实际受益方的活动量 | 每付费完成局用电 kWh 及有据总表核算 | `stern-operation`; `stern-audit`; `stern-upkeep`; `pinball-games` |
| `allocate_equipment_and_verify_repair` | `pinball_cabinet_life_share`; `replacement_steel_pinball`; `replacement_pinball_rubber_ring`; `pinball_playfield_plastic_polish`; `replacement_pinball_coil_stop`; `replacement_pinball_control_board`; `replacement_pinball_playfield_lamp`; `discarded_pinball_steel`; `discarded_pinball_rubber`; `discarded_pinball_control_board` | 已识别的资本设备或可换总成数量乘本期归属工况与全用途有据相容整寿命工况之比。单列终端处置须与相符实物范围和工况基准匹配。对账维修库存和未用退还，分列实际抛光用量、再用件及有据报废量。不能以新部件采购推定弃置。归属当期维护及数量，保留结转且不重计，再以 N 归一。 | cp_assets; cp_care; cp_game; 机台及更换件工况和接收方 | 每付费完成局设备件份额、实耗及单列废物的相容单位 | `pinball-games`; `stern-parts`; `stern-upkeep` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `paid_status_and_completion_trace` | `completed_paid_pinball_game` | 出具在役设置、原投币信用实际扣用、玩家正常完成、撤销处理和多人、免费及维修活动分列。核对信用来源未知、投币故障及游戏中断的时段。 | 软件与经营设置、库存和信用对账、关联实测或验证样本、维修及补偿记录 |
| `complete_physical_scope` | 设备、场地及维修交换行 | 记录校准电量与匹配时段、完整共用因子池、实际替换、历史寿命及各接收方。披露机型变化、不确切工时及活动或物料观测缺口。 | 表计与活动映射、安装及设备材料记录、维修与处置凭据 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_paid_outcome_gates` | `completed_paid_pinball_game` | 拒绝以门票捆绑、非实体电子游戏、可兑奖、免费或检修局作合格产出，也拒绝以计数器汇总作付费完成分母。要求逐玩家位匹配扣用及正常完成，合格补玩只计一次。 | `unsd-96930`; `pinball-hall`; `pinball-free`; `stern-operation`; `stern-audit` |
| `validate_load_scope_and_physical_coins` | `pinball_cabinet_electricity`; `pinball_shared_premises_electricity`; `coin_collection_van_trip` | 拒绝重复表计、按额定值外推或按同时在线玩家重复计时、未披露的显著未分配量、金额作为活动因子及假设收币里程。运输须核实实际车型及范围。 | `stern-operation`; `stern-audit`; `stern-upkeep`; `pinball-history` |
| `validate_asset_and_materials` | 全部维护交换行 | 要求实际相容的设备基准、更换或处置、供应商范围、有效分配分母及单列废物的处理证据。拒绝未观察部件、仅来自通用指引的维护周期或无据处理假设。 | `pinball-games`; `stern-parts`; `stern-upkeep` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 无兑奖物理机台上独立投币实际完成一位玩家弹球局的归因性评价。 |
| allowed_use | 比较相容固态机台、付费和游戏模式、实际完成质量、实体设施范围及设备与修理有效寿命。 |
| excluded_use | 博彩、兑奖、游戏厅门票捆绑、独立出租机位、非物理游戏及以弹球机或部件制造作参考产出。 |
| required_metadata | 场地、在役机台与软件、投币和信用设置、期间、实付完成及工况、抽样和表计、场地份额及维护处置。 |
| required_quality_disclosure | 剩余或丢失信用、中断和重启、免费及检修、无产出时段、场地负荷分解、设备及维修分配不确定性和物料回收。 |
| update_trigger | 支付与准入、软件或审计含义、结束判据或奖励边界、在役设备及用电设置、场地支持或维修和处理发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-96930 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, p. 530, 96930. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 包括投币弹球。排除出租机位、捆绑场地准入及电子机械设备博彩。 |
| pinball-hall | extension_guidance | Las Vegas Pinball Hall of Fame, facility overview and admission to physically playable games. https://www.pinballmuseum.org/ | 可实际玩的逐机收费、无兑奖。公开的历史费用未作为研究设置。 |
| pinball-free | extension_guidance | Pinball Hall of Fame, Directions and Entrance Cost, Entrance Cost and Pinball Games Available for Play. https://pinballmuseum.org/direct.php | 场馆不收独立入场费。每台实有收费及实际结果须直接举证。 |
| pinball-games | dataset | Pinball Hall of Fame, Las Vegas Pinball Hall of Fame Game List, exact Lord of the Rings 2003 Stern entry. https://www.pinballmuseum.org/games/games.php | 实际可玩的固态机案例、型号和制造方。无机台编号、固件版本或利用率。 |
| pins-quarters | extension_guidance | Pins Mechanical Co. Charlotte, FAQ, How do I pay for the games? https://www.pinsbar.com/locations/charlotte/charlotte-faqs | 独立场合投币即玩的旁证，区别其他活动。无研究机台的实绩量。 |
| stern-operation | handbook | Stern Pinball, Lord of the Rings game manual, physical p. 19, printed p. 5, Section 2 Chapter 1, Game Operation & Features. https://www.sternpinball.com/wp-content/uploads/2018/11/Lord-of-the-Rings-Manual.pdf | 投币、信用扣用、玩家位、正常和异常结束、重玩与加球及招徕待机。验证实际固件且不采用固定默认值。 |
| stern-audit | handbook | Stern Pinball, same manual, physical pp. 46–49, printed pp. 32–35, Earnings and Standard Audits. https://www.sternpinball.com/wp-content/uploads/2018/11/Lord-of-the-Rings-Manual.pdf | 收入审计 01 及原始钱币账，标准审计 13 和 14 及检修、计分和时长。使用相符软件并明确匹配扣用与完成。 |
| stern-parts | handbook | Stern Pinball, same manual, physical p. 74, printed p. 60, Backbox Assembly items 3–5. https://www.sternpinball.com/wp-content/uploads/2018/11/Lord-of-the-Rings-Manual.pdf | 区别 CPU／音频板等板件。需核实在役配置及更换处置。 |
| stern-upkeep | handbook | Stern Pinball, Service Bulletin 119, 8 November 2000, physical p. 1, Preventative and Predictive Maintenance. https://www.sternpinball.com/wp-content/uploads/2018/10/sb119.pdf | 实际维护、抛光、投币和诊断测试、橡胶圈、弹球、灯具及拨板磨损件。指引不能证明当期换件、用量或相容周期。 |
| pinball-history | extension_guidance | Pinball Hall of Fame, History, Michigan arcades paragraph and 1982 account. https://pinballmuseum.org/history.php | 此前经营的实物币处理和存入银行，不代表拉斯维加斯现场交通、车辆或数量。 |
