---
pcr_id: pcr.community-social-and-personal-services.domestic-services.domestic-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 家庭直接雇员提供的洗涤与晾晒服务

## 1. 范围与适用性

本 PCR 适用于私人家庭直接雇用人员，在家中洗涤该家庭自有、日常脏污、可水洗的棉质衣物和家用布草。指定路线采用前开门电动洗衣机、市政冷自来水、配制液体洗衣剂和生活污水管网，并在室外自然晾晒。纳入分类、装载、洗涤、漂洗、脱水、晾晒、折叠及交还供家庭使用。雇佣记录用于辨明服务提供者，批次、公用设施和验收记录用于确定实际交付的服务。制造商说明书证实有相容的仅接市政冷水的前开门机型。对有多个进水口的机型，仅凭冷水洗涤程序不足以核实是否使用了外部热水。［来源：`unsd-cpc3-domestic-2025`、`ca-edd-household-employer`、`us-dol-domestic-laundry`、`ornl-bern-washer-1998`、`bosch-wak24270za-cold-feed`］

家庭服务子类涵盖私人家庭作为雇主提供的多类服务。本 PCR 仅涵盖上述洗衣路线。排除独立上门或场外洗衣承包商、自助洗衣店，以及由派遣机构雇用并指挥的人员。独立单位提供的纺织品清洗按其主要产品分类，例如为住户提供的其他纺织品清洗服务。家庭成员无偿洗衣不计入本服务产出，但共用设备时仍计入全用户分配台账。排除商业批次、儿童照护、熨烫、动力烘干、外部热水进水、消毒、医疗布草、化粪池排水以及混有范围外物品的批次。［来源：`unsd-cpc3-domestic-2025`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.domestic-services.domestic-services |
| classification_refs | CPC 3.0 98000，家庭服务；家庭直接雇员洗衣的较窄子范围 |
| covered_products | 家庭直接雇员在家中机洗并在室外自然晾晒该家庭的棉质衣物和家用布草 |
| excluded_products | 独立纺织品清洗、无偿家庭生产、消毒、动力烘干及其他家庭工作或洗衣路线 |
| representative_product | 普通可水洗棉质衣物和家用布草经洗涤、晾晒并交回家庭使用的已验收服务 |
| production_route | 接收并分类用过的纺织品 → 冷水进水前开门洗衣机洗涤、漂洗和脱水 → 室外自然晾晒 → 折叠、检查及交回 |
| market_state | 在家庭直接雇佣关系下完成，并有家庭验收和交回记录的服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 洗涤、自然晾晒并交回可供使用的普通可水洗棉质衣物和家用布草 |
| How much | 交回时实测的 1 千克验收干态纺织品质量 |
| How well | 核对原件清单，按约定去除日常可见脏污，无可见洗衣剂残留，达到声明的稳定干态质量条件且无服务导致的损坏 |
| How long or cycle | 从接收脏衣物到干态交回及验收，包含可归属的等待和返洗；声明实际历时 |
| reference_flow_link | `accepted_laundry_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 家庭棉质纺织品洗涤与晾晒验收服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66`（验收干态纺织品质量） |
| 参考单位组 | 质量单位 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 家庭雇主身份及工作分配; 家庭及服务点; 观测期; 纺织品品项及成分; 日常脏污等级; 洗衣机型号; 批次质量和装载; 洗涤/漂洗/脱水设置; 水源及外部热水进水情况; 洗衣剂配方和剂量; 室外晾晒条件及历时; 验收稳定干态质量协议; 验收与交回及返洗次数; 供电; 污水去向; 设备共用及实际供应者覆盖范围 |

质量在干态洁净物品交回时称量，扣除洗衣篮和其他载具。比较时匹配纺织品组合、初始脏污、验收洁净度、干态终点及周转时长。带薪工时可用于证明雇佣和排班，不能度量实际交付的纺织品质量或证明环境表现可比。

## 4. 计量与单位规则

| rule_id | 适用对象 | required_property | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `dry_textile_mass` | 参考产品 | 质量 | kg | 采用 cp_accept，在声明的调湿和复称判据下称量验收纺织品净重；排除湿重、皮重、缺失和拒收物品。 |
| `detergent_mass` | wash_detergent | 质量 | kg | 测量实际投加的配制产品质量。仅在有指定条件下经核实的产品密度时，才将记录的体积换算为质量。不得以有效成分质量替代。 |
| `washer_energy_basis` | wash_electricity | 能量 | kWh | 按同一边界采集设备实测电量及分配的辅助用电；插座计量已含机内加热电量。对接流要求以 MJ 表示时，将 kWh 乘以 3.6。 |
| `sewer_quantity` | wash_effluent | 体积 | L | 计量排放体积；有记录的密度时才可由质量换算体积，也可使用有记录并已核对的水量平衡。记录污水管网去向，区分蒸发水和滞留水。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 家庭已使用、自有且可水洗的棉质衣物和家用布草到达家中分类点，已记录雇佣关系和预期用途 |
| starting_condition_role | foreground_start |
| product_classification_scope | 私人家庭作为雇主生产的家庭内洗衣服务，限定为所声明的路线 |
| recursive_input_rule | 既有纺织品作为服务入口的托管输入；追溯所消耗物资、供应的电力和水以及可归属的专用和共用洗衣资产的上游生产 |
| upstream_dataset_requirement | 对接与区域和路线相符的电力、供水、洗衣剂及包装、设备、实际支持和运输清单；对接去向已证实的排水和废物的下游收集与处理 |
| disclosure | 声明验收和交回终点、雇佣证据、批次关联、能源和水的边界、上游和处理覆盖范围、资产与出行份额以及排除项和缺失数据 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_employer` | 服务资格 | 核实家庭是雇主并负责指挥洗衣。通过中介介绍但实际由家庭雇用时可以适用。独立单位洗涤纺织品仍属另一服务，即使在同一家庭内完成。 | unsd-cpc3-domestic-2025; ca-edd-household-employer |
| `boundary_sequence` | 全部前景环节 | 纳入接收、准备、洗涤、室外晾晒、核验和交回。纳入可归属的各次尝试、返洗、常规清洁和维修、安装份额及实际发生的服务专用出行。追踪各期的期初存量和未完工物品；排除后续使用和再次脏污。 | us-dol-domestic-laundry; ornl-bern-washer-1998 |
| `boundary_textiles` | 接收与交回 | 追踪托管的既有纺织品及交回或损失。既有物品的制造归其纺织品生命周期；本服务不计入新纺织品制造或处置抵扣。记录服务导致的任何损坏及实际丢弃和处理，披露服务模型外发生的替换。 | eu-pef-annex-i |
| `boundary_utilities` | 洗衣机运行与晾晒 | 归属计量电力、市政自来水和管网排水。区分机内电加热和外部供给热水，并区分污水和晾晒移除的水。污水收集、处理及包装处置仅计一次；现场直接排放未经处理的污水不属于该路线。 | ornl-bern-washer-1998; bosch-wak24270za-cold-feed; eu-pef-annex-i |
| `boundary_actual_exchanges` | 纳入设备、物资及支持活动 | 对洗衣机、洗衣篮、晾衣绳和晾衣夹筛查安装、维护和报废；核查实际采购、运输、残余物和排放路线，逐项命名新增交换。共用设施公用工程和出行只纳入可归属的份额。家庭日常生活、个人消费及服务之外的一般建筑使用不自动分摊。 | eu-pef-annex-i |

## 6. 过程清单结构

流卡逐项标识交换。条件性示例仅在有记录支持时适用。对实际出现且未列出的每一种洗衣剂配方、包装材料、维修部件、运输方式和残余物分别建行。匹配前景和供应者边界以避免重复计算。纺织品输入作为托管记录；分类后、湿态和晾干后的内部状态沿用同一批次台账。定量输出是以纺织品质量衡量的服务。

### 过程图

| process_id | 过程名称 | inclusion | 纳入条件 | role | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| intake | 接收、分类和识别家庭纺织品 | required | 家庭直接雇佣与合格纺织品接收 | foreground_production | 每 1 kg 参考流 |
| wash | 投料、洗涤、漂洗和脱水 | required | 实际前开门电动洗衣机连接市政冷自来水和生活污水管网 | foreground_production | 每 1 kg 参考流 |
| handover | 晾晒、检查、折叠及交回 | required | 室外自然晾晒和已验收的干态交回 | foreground_production | 每 1 kg 参考流 |
| support | 归属洗衣设备、出行和材料处理 | conditional | 实际辅助活动的资产、出行、包装和残余物记录；有资产使用即适用设备份额 | foreground_support | 每 1 kg 参考流 |

### 过程：接收、分类和识别家庭纺织品（`intake`）

#### 输入

##### 产品流

###### 家庭自有的已使用棉质纺织品（`intake_textiles`）

物理托管输入是家庭已有的棉质物品，按批次和品项登记。追踪接收时含水和皮重；不把新制造负荷计入此托管交换。

- 选定流：家庭自有的已使用棉质纺织品
- 流属性/单位：质量 / kg
- 数量规则：采用注明含水状态的可归属接收净质量，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_intake`
- 来源：`ornl-bern-washer-1998`

### 过程：投料、洗涤、漂洗和脱水（`wash`）

#### 输入

##### 产品流

###### 低压电网电力（`wash_electricity`）

纳入洗涤、漂洗、脱水、机内加热、洗衣专属待机和同一供电来源的已计量辅助电量。电网或供应方身份不同时分行。

- 选定流：低压电网电力
- 流属性/单位：能量 / kWh
- 数量规则：可归属实测电量，包括重复操作和洗衣机保养，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：`ornl-bern-washer-1998`

###### 市政饮用自来水（`wash_mains_water`）

洗衣机在供水交付点使用市政饮用自来水。纳入所有合格洗涤、漂洗及维护周期的用水。设备内加热计入电力。

- 选定流：市政饮用自来水
- 流属性/单位：体积 / L
- 数量规则：可归属进水表计体积，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water_wash`
- 来源：`ornl-bern-washer-1998`

###### 配制液体洗衣剂（`wash_detergent`）

计量或称量实际投加的配方，包括返洗及可归属的洒漏。不同配方和另外使用的具名维护化学品分别建行。

- 选定流：配制液体洗衣剂
- 流属性/单位：质量 / kg
- 数量规则：按配方确定实际配制产品质量，纳入已明确核对的损失，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supply_wash`
- 来源：`ornl-bern-washer-1998`

#### 输出

##### 废物流

###### 进入生活污水管网的家庭洗衣污水（`wash_effluent`）

将洗涤和漂洗污水对接已核实的污水管网和处理路线。实测时记录相关洗衣剂和脱落纤维负荷，其随该股污水进入处理。实际截留并丢弃的沉积物或棉屑单列废物流。

- 选定流：进入生活污水管网的家庭洗衣污水
- 流属性/单位：体积 / L
- 数量规则：计量实际排水体积，或根据证据充分且已核对的水量平衡导出，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water_wash`
- 来源：`ornl-bern-washer-1998`

###### 丢弃的截留棉绒屑（`captured_cotton_lint`）

仅在过滤器或捕集装置实际截留棉屑且送往有记录的废物路线时纳入。截留物成分不同时增加成分明确的专门行。经下水道排走的棉屑仍留在污水路径。

- 选定流：丢弃的截留棉绒屑
- 流属性/单位：质量 / kg
- 数量规则：实测单独收集的质量，注明含水状态和去向，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supply_wash`
- 来源：`ornl-bern-washer-1998`

### 过程：晾晒、检查、折叠及交回（`handover`）

#### 输出

##### 产品流

###### 家庭棉质纺织品洗涤与晾晒验收服务（`accepted_laundry_service`）

以合格纺织品的干态净质量记录服务交付；纺织品仍属该家庭。每批只凭一份已核实的交回记录确认服务产出。

- 选定流：家庭棉质纺织品洗涤与晾晒验收服务
- 流属性/单位：接受洗衣服务的纺织品质量 / kg
- 数量规则：1 千克
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_accept`
- 来源：`ornl-bern-washer-1998`

##### 基本流

###### 释放到室外空气中的水蒸气（`drying_vapour`）

采用室外晾晒的实际水分损失和已核实的环境介质。滴水、雨水输入、残余含水及任何实际非水物种各自追踪。通过水量平衡关联失水质量与以升计的体积；不采用通用蒸发因子。

- 选定流：释放到室外空气中的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：有证据的向室外空气释放的质量，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water_handover`
- 来源：`ornl-bern-washer-1998`

### 过程：归属洗衣设备、出行和材料处理（`support`）

#### 输入

##### 产品流

###### 汽油乘用车客运（`laundry_car_trip`）

仅当实际发生可归属的汽油乘用车客运时纳入。记录乘员，其他方式或燃料类型采用单独核实的行。登记非机动车出行或无出行情况，不虚拟机动车出行。

- 选定流：汽油乘用车客运
- 流属性/单位：乘客距离 / passenger·km
- 数量规则：核对行程后的可归属实际乘客距离，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_trip`
- 来源：`eu-pef-annex-i`

###### 前开门家用电动洗衣机（`washer_share`）

按实测合格周期，包括重复操作及考虑磨损的分拆对接匹配的耐用品当量。纳入相关安装和共用维护，避免重复计入已单独对接的退役处理。

- 选定流：前开门家用电动洗衣机
- 流属性/单位：件数 / 件
- 数量规则：实际资产的有证据生命周期份额，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`eu-pef-annex-i`

###### 可重复使用的硬质洗衣篮（`basket_share`）

按可归属的洗衣篮搬运次数对接匹配的耐用品当量。纳入相关安装和共用维护，避免重复计入已单独对接的退役处理。

- 选定流：可重复使用的硬质洗衣篮
- 流属性/单位：件数 / 件
- 数量规则：实际资产的有证据生命周期份额，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`eu-pef-annex-i`

###### 室外晾衣绳（`line_share`）

按可归属的占用长度乘时间对接匹配的耐用品当量。纳入相关安装和共用维护，避免重复计入已单独对接的退役处理。

- 选定流：室外晾衣绳
- 流属性/单位：件数 / 件
- 数量规则：实际资产的有证据生命周期份额，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`eu-pef-annex-i`

###### 可重复使用的晾衣夹（`peg_share`）

按可归属的晾衣夹使用次数对接匹配的耐用品当量。纳入相关安装和共用维护，避免重复计入已单独对接的退役处理。

- 选定流：可重复使用的晾衣夹
- 流属性/单位：件数 / 件
- 数量规则：实际资产的有证据生命周期份额，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`eu-pef-annex-i`

#### 输出

##### 废物流

###### 退役前开门家用电动洗衣机（`retired_washer`）

仅在处理未包含于所选资产清单时按可归属份额表示经核实的退役处理路线。对在用资产，记录预期路线的依据与不确定性，并在退役时核对。

- 选定流：退役前开门家用电动洗衣机
- 流属性/单位：件数 / 件
- 数量规则：有证据的可归属退役件数当量，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`eu-pef-annex-i`

###### 退役可重复使用的硬质洗衣篮（`retired_basket`）

仅在处理未包含于所选资产清单时按可归属份额表示经核实的退役处理路线。对在用资产，记录预期路线的依据与不确定性，并在退役时核对。

- 选定流：退役可重复使用的硬质洗衣篮
- 流属性/单位：件数 / 件
- 数量规则：有证据的可归属退役件数当量，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`eu-pef-annex-i`

###### 退役室外晾衣绳（`retired_line`）

仅在处理未包含于所选资产清单时按可归属份额表示经核实的退役处理路线。对在用资产，记录预期路线的依据与不确定性，并在退役时核对。

- 选定流：退役室外晾衣绳
- 流属性/单位：件数 / 件
- 数量规则：有证据的可归属退役件数当量，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`eu-pef-annex-i`

###### 退役可重复使用的晾衣夹（`retired_peg`）

仅在处理未包含于所选资产清单时按可归属份额表示经核实的退役处理路线。对在用资产，记录预期路线的依据与不确定性，并在退役时核对。

- 选定流：退役可重复使用的晾衣夹
- 流属性/单位：件数 / 件
- 数量规则：有证据的可归属退役件数当量，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`eu-pef-annex-i`

###### 废弃高密度聚乙烯洗衣剂瓶身（`waste_bottle`）

实际洗衣剂包装含高密度聚乙烯瓶身时才纳入。对接独立计量的部件，例如瓶盖，并采用有记录的市政处理路线。已由供应方清单包含的包装处理只计一次。

- 选定流：废弃高密度聚乙烯洗衣剂瓶身
- 流属性/单位：质量 / kg
- 数量规则：按实际耗用的配制洗衣剂分配实测瓶身质量，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supply_support`
- 来源：`eu-pef-annex-i`

###### 损坏后丢弃的棉质家用纺织品（`waste_textile`）

仅用于因有记录的服务导致的损坏而丢弃的家庭棉质纺织品。保留物品处置及实际废物路线，丢弃的纺织品质量不计入验收产出。

- 选定流：损坏后丢弃的棉质家用纺织品
- 流属性/单位：质量 / kg
- 数量规则：按所声明含水状态实测的丢弃净质量，按每 1 kg 参考流表示。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supply_support`
- 来源：`eu-pef-annex-i`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocation_cycles` | 电力、水、洗衣剂及排水 | 优先按设备、批次和服务点分拆。合格的有偿工作周期与家庭成员无偿洗衣周期及其他服务分别识别。合格数据集排除混有不适用物品的批次；追踪所有已分配和未分配活动。证据充分时，共用待机按实测功率和记录的占用时段分配；共用支持活动采用独立的体积或投量记录。核对总表和库存总量，包括研究外使用。 | eu-pef-annex-i; ornl-bern-washer-1998 |
| `allocation_acceptance` | 验收交回与返洗 | 合格工作的首次、失败和重复试次均归属该批次池的验收服务，并记录未结清或丢弃纺织品的去向。验收质量仅在最终交回计一次。即使观测期结束时尚未交回，也保留失败批次负荷；使用批次队列关联或明确期初和期末结存。原有纺织品和排出的污水分别作为托管物品和残余物，不计共产品抵扣。 | eu-pef-annex-i |
| `allocation_assets` | 各台洗衣机、各个洗衣篮、晾衣绳及晾衣夹 | 尽可能直接归因专用维护。无法分拆的制造、安装、共用维护及报废，分别采用洗衣机实际运行周期、洗衣篮搬运次数、晾衣绳占用长度乘时间和晾衣夹使用次数为驱动量。证明物理因果关系，包括不同周期对设备磨损的差异；用量差异会扭曲份额时调整或分拆。针对每项资产及负荷台账，以合格驱动量除以有证据的生命周期驱动总量，覆盖合格使用、其他使用、物理上相关的闲置或预留能力及历史使用。记录各用户和各期分配，历史已分配、本期已分配及剩余份额之和为 1。报废时核对所有用户和期间的最终实际分配。披露并检验预期寿命假设，保留正负调整，不因更换研究或所有者重置份额。 | eu-pef-annex-i |
| `allocation_journeys` | 可归属出行 | 直接归属专用出行距离。按有记录的服务引致距离和运输清单所需的实际乘员情况拆分多站行程，核对整条路线上的所有用途。对未能拆分且有实质影响的共用出行明确记录缺口，证据允许时量化敏感性。不得以工资、收入或带薪工时替代。 | eu-pef-annex-i |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | intake | intake_textiles | 雇佣与托管台账 | 去标识化服务点及工作指派；雇佣关系；批次和物品编号；成分；脏污；接收质量、含水和皮重；期初/期末状态 | 核实家庭雇佣及工作指派；称量合格批次，分类和交回沿用物品编号，区分混合和不合格批次 | kg | 每次接收及路线例外 | 同一批次队列从接收到最终处置 | 私人家庭接收点 | 每 1 kg 参考流 | 工作指派或工资记录；物品核对；有效皮重 |
| cp_accept | handover | accepted_laundry_service | 交回与验收台账 | 批次及物品编号；秤及皮重；至少两次干态称量；间隔；温湿度；声明的稳定限值；验收清单/结果和交回日期；返洗关联 | 声明相互可比的调湿及干燥终点；按规定间隔重复称量净重，直至差值在有依据的容差内且无潮湿；按约定判据核对所有物品、可见脏污、残留和损坏，每个验收批次只计一次 | kg | 每次验收交回及每次拒收 | 从接收到交回整体队列及未完结物品 | 同一家庭交回点 | 每 1 kg 参考流 | 可溯源秤及复称读数；验收记录；首次失败关联 |
| cp_power | wash | wash_electricity | 设备及辅助用电计量 | 设备编号；时间戳；表读数；单位；模式；周期或设置；运行、机内加热、待机和清洁；交叉使用；供电 | 分段独立计量并校准仪表；与批次及服务点记录核对运行、待机和辅助用电总量；插座读数含机内加热时不再重复加计 按电表及时间键将可归属辅助活动与洗衣机及现场计量边界关联。核对洗衣机、辅助和无关份额至源表读数。辅助活动存在独立实测交换时另列流和工序协议，对洗衣机用电去重。 | kWh | 每一周期和合格辅助时段 | 全部队列活动及分配所需的全使用时段 | 洗衣机电源及独立计量的服务用电点 | 每 1 kg 参考流 | 校准；表计轨迹；时段和分配校核 |
| cp_water_wash | wash | wash_mains_water; wash_effluent | 洗涤供水及排水计量台账 | 保管批次、洗衣机和表计编号、实测自来水入口及排水、洗程和漂洗、返工、实测脱水后织物载荷和皮重 | 计量洗衣机给水及实际排水，将脱水后织物所含水分作为内部转移至交付记录。计入保留的水分和残余物，核对流入和排放。洗涤通过量不作为验收分母。 | L; kg | 逐批记录每次洗涤、漂洗和返洗的供水及排水，并在每次脱水转交时称量。无法连续监测时，按程序、装载量及周期类型记录代表性测量。 | 从相同队列的接收和分类及布草初始含水状态开始，涵盖所有有贡献的洗涤和辅助周期，直至脱水后交给晾晒工序 | 家庭实际洗衣机自来水进水及排水测点、分类及脱水后称量点，以及核实的市政污水接管 | 每 1 kg 参考流 | 保留经校准的水表和秤、按批次、程序及周期关联的带时间读数和去皮称量，以及经核实的接管或供方凭据。采用记录的平衡容差，将进水、实际排水、残留和布草携带水分与同批及晾晒记录匹配。 |
| cp_water_handover | handover | drying_vapour | 晾干和水分平衡台账 | 保管批次、实际晾干时段和环境状态、脱水后及终态称重和皮重、可观察降雨、滴水、排水和中断 | 按实况核对脱水后带入水分、晾干和实测终态。有据区分蒸发、排走和降雨引入水量并与洗涤台账核对，验收及其分母仍由 cp_accept 记录。 | kg; h | 逐批在脱水后接收和干燥终点配对测量，并记录各晾晒时段及实质性的雨淋、滴水或中断。采用抽样时，说明其所代表的天气和装载条件。 | 从接收同一洗涤批次经实际室外晾晒各时段及暂停，直至干燥终点，并保留返洗或重新沾湿后的重复晾晒 | 家庭实际脱水后分拣和称量点、室外晾衣绳、任何观测到的滴水或排水点及干燥终点称量点 | 每 1 kg 参考流 | 保留经校准的秤、带时间的配对去皮读数、批次及天气或中断记录，以及滴水、雨水或固体质量变化的校正依据。在声明的水平衡容差内与洗衣机端记录对账，并将干燥终点关联 cp_accept。 |
| cp_supply_wash | wash | wash_detergent; captured_cotton_lint | 洗涤剂投放及棉绒捕集台账 | 载荷、洗程及物料批号、配方和实测剂量含重洗、确认捕集棉绒质量及基准和批次 | 按洗涤分别实测投放和捕集棉绒。核对库存领发和留存物，以同一废弃批号关联处置，不将实际剂量又记作废包装。 | kg | 逐次记录洗涤剂投量，包括返洗追加投量，并逐次记录截留棉绒的清出或交接 | 覆盖对应洗涤队列，从库存收货或期初余额，经投放和绒毛收集至退回洗涤剂及留存残余物对账，必要时关联相应库存期间 | 家庭实际洗涤剂储存点、洗衣机投量点、绒毛截留及去皮称量点，以及所截留残余物的交接点 | 每 1 kg 参考流 | 保留标签配方和库存批号、实测投量及体积换算时经核实的密度、库存领退对账、声明干湿基准的绒毛去皮读数，以及废物批号与实际收运或去向记录的关联 |
| cp_supply_support | support | waste_bottle; waste_textile | 废容器和织物保管记录 | 住户库存、载荷及废物批次编号、瓶子和织物材质、扣皮净质量 kg、退回及复用、实际接收或市政路线 | 分别称量实际废瓶及弃织物，与洗涤和涉事批次核对领发和保管平衡。区分退回或可用物品及核实废弃物，不重复计棉绒等已单列废物或其他交换已含处理。 | kg; item | 每次容器或布草返还、复用、丢弃或实际交给收运方时记录，并在每个关联期间结尾核对库存 | 从家庭库存收货或期初余额并向匹配队列领用，直至退回可用库存或实际废弃交接，含待结转事项 | 家庭实际储存和废物分类或称量点，以及核实的收运方、市政交接点或接收点 | 每 1 kg 参考流 | 保留各库存批次或废物批次的带日期材料及交接记录、材质和部件识别、去皮净重（适用时注明干湿基准）、库存对账及收运或接收凭证。与同批洗涤记录核对，避免包装、棉绒及处理重复计入。 |
| cp_asset | support | washer_share; basket_share; line_share; peg_share; retired_washer; retired_basket; retired_line; retired_peg | 资产使用与退役台账 | 持续使用的资产编号；型号与配置；制造/安装数据；全用户实际驱动量；历史、本期及剩余份额；预期/实际生命周期活动；维修；退役及路线 | 核查资产、采购、使用及维修记录。为各资产选用与证据相符且可比较的物理使用驱动量，确定生命周期总量。保留资产版本和跨时期、跨所有者核对记录。核实退役去向；实际退役信息明确时更新估计 | item; cycle; trip; m·h; peg use | 每次使用活动、维修、退役或台账更新 | 有记录的整个资产寿命，或有证据并进行敏感性检验和核对的预期寿命 | 家庭、已知的以往使用点、安装和退役供应方 | 每 1 kg 参考流 | 资产身份、带日期的分项活动和寿命凭证；累计份额及处理核对 |
| cp_trip | support | laundry_car_trip | 出行和运输供应方台账 | 方式、燃料、路线、目的、距离、乘员、关联事由、归属座位及供应方覆盖范围 | 记录专用或增量出行；按乘员和路线核对乘客距离；选择与燃料、区域及实际覆盖相符的运输清单 | passenger·km | 每次可归属出行 | 研究队列，含可归属的采购出行及上工出行 | 实际起点、终点和中途停靠点 | 每 1 kg 参考流 | 出行和路线记录；供应方距离无重复 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_laundry` | 所有清单行 | 各可归属交换总量除以同一服务队列验收的干态净质量（kg）之和。合格批次的失败和重复操作计入分子，最终交回只计一次。先按实际分层计算；组合可比较数据时用合计量之比，不用各批次比率的非加权平均值。参考产出为 1 kg。 | cp_accept; 全部可归属交换总量 | 每 1 kg 参考流的交换量 | ornl-bern-washer-1998 |
| `reconcile_water` | wash_mains_water; wash_effluent; drying_vapour | 核对进水、进料纺织品含水以及洗衣剂中具有实质影响的水分与管网排水、交回干纺织品所含水分、向大气释放的水，以及单独记录的滴水、残余物或其他去向。只有在确认滴水、雨水和干物质变化后，才能用同批脱水后和干态质量差估算晾晒蒸发；用有记录的密度换算质量和体积。水量平衡不完整时不得确认排放或蒸发量。 | cp_water_wash; cp_water_handover; cp_intake; cp_accept; cp_supply_wash; cp_supply_support | 每 1 kg 参考流按去向归属的水量 | ornl-bern-washer-1998 |
| `apportion_assets` | washer_share; basket_share; line_share; peg_share; retired_washer; retired_basket; retired_line; retired_peg | 资产的生命周期负荷或退役件数乘以有证据的可归属生命周期份额，随后归一化。仅有当期记录时，只分配有证据归属当期的生命周期份额。历史、本期及未来尚未分配份额之和为 1；退役时核实并调整，不重置历史份额。退役只在选定资产清单或独立对接的处理交换中计一次。 | cp_asset; cp_accept | 每 1 kg 参考流的可归属当量件数 | eu-pef-annex-i |
| `reconcile_supply` | wash_detergent; waste_bottle; waste_textile; captured_cotton_lint | 核对发放量扣除退回量后与实测投量、残余物和实际废物是否一致。按实际包装销售单元和实测归属耗用量分摊洗衣剂包装，分别归属各包装部件并防止重复对接废物流。排入管网污水的物质保留在污水路径中。 | cp_supply_wash; cp_supply_support; cp_water_wash; cp_water_handover | 每 1 kg 参考流逐项核对的交换量 | eu-pef-annex-i |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_cohort` | 验收服务 | 核对所有范围内试次及处理批次与验收、未完结、拒收或丢弃状态。保留实际队列边界，记录程序、装载、晾晒环境及服务质量。 | cp_intake; cp_accept; cp_power |
| `quality_meters` | 水及能源 | 核验校准、时间戳对齐和容差。采用采样时须覆盖所代表的实际装载量、设置、返洗、天气、季节和设备类型，保留采样依据和不确定性。先计量绝对交换量，再归一化。 | cp_power; cp_water_wash; cp_water_handover |
| `quality_background` | 物资、废物、出行及资产 | 记录上游版本、地区、覆盖及与前景重叠情况、实际管网及废物路线和缺失流。历史住户资料支持采集设计和路线合理性，不提供采用的消耗系数。无记录的默认寿命、剂量、水因子或行程距离不得采用。 | cp_supply_wash; cp_supply_support; cp_asset; cp_trip; ornl-bern-washer-1998; eu-pef-annex-i |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_eligibility` | 雇佣及路线 | 拒绝独立承包、机构雇员服务、家庭成员无偿运行、混有不合格物品的批次、外部热水进水、动力烘干及无法证实的污水去向。缺少雇主或路线证据时，资格待定。 | unsd-cpc3-domestic-2025; ca-edd-household-employer |
| `validate_reference` | accepted_laundry_service | 要求参考行、1 千克验收干态纺织品质量、实际合格交回凭证、全部必需限定信息及严格为正且已核实的队列分母。拒绝带薪工时、机器容量、件数、湿重、重复输出及未按规定检查即验收。 | ornl-bern-washer-1998 |
| `validate_rework` | 全部采集交换 | 核对队列并保留失败及重复活动。有未关联的未完结物品、未解释的拒收或缺失重要操作记录时，退回修正。缺失数据须明确为未解决。 | ornl-bern-washer-1998; eu-pef-annex-i |
| `validate_water` | 液态及大气去向 | 已知有失水或滞留水时，拒绝将进水全量计为管网污水；拒绝以未经区分的原污水作为向淡水环境排放的基本流。核对水量去向；只有经证实的室外蒸发水才作为向大气释放的水。观察到直接排放的成分时须单独实测其身份和数量；未处理成分在处理前保留于污水流中。 | ornl-bern-washer-1998 |
| `validate_allocation` | 共用设备、公用设施和出行 | 拒绝重复计入整台机器负荷、未核对的份额、无据默认寿命及仅按工资或工时分摊。要求实测或有据的分母，核对每项资产完整台账以及共用计量和行程。 | eu-pef-annex-i |
| `validate_completeness` | 生命周期复用 | 要求实际供应、处理、资产及出行覆盖；单列缺失或不匹配的身份、地域、单位、数据集路线及供应方。实质性对接或归属缺失时不得声称数据集具备完整生命周期覆盖。通过清单校验不证明卫生达标、法规符合或比较等效。 | eu-pef-annex-i |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | household_employed_laundry_service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 对声明的洗衣服务建模；或将该服务一次性对接至家庭纺织品重复使用场景，匹配服务质量、水电供应、干燥路线、范围和地区 |
| excluded_use | 通用家庭雇员工时、儿童照护、商业洗衣、不同纺织品或干燥路线、被洗物品制造、消毒声明以及仅按质量的比较 |
| required_metadata | 所有参考限定信息；批次、场址和日期边界；实测和估计比例；验收干态终点；供应和处置数据；实际分配和资产台账 |
| required_quality_disclosure | 失败、返洗和未完结队列核算；路线和采样限制；上游/处理缺口；分配和寿命敏感性；纺织品成分、脏污、整理要求或周转时长的可比性差异 |
| update_trigger | 雇佣模式、机器或装载、程序、公用工程、配方、污水去向、干燥或交回方式、资产或供应方组合以及服务总体变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-domestic-2025 | official_guidance | 联合国统计司，CPC 3.0 解释性注释，2025 年 6 月 30 日，PDF 第 531 和 534 页，97130 和 98000 子类。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 区分家庭作为雇主生产的服务和独立纺织品清洗；不提供技术或清单因子 |
| ca-edd-household-employer | official_guidance | 加利福尼亚州就业发展部门，Household Employer，“What Is a Household Employer?” 和 “Who Qualifies as a Household Employee?”。https://edd.ca.gov/en/payroll_taxes/household_employer/ | 官方将洗衣工列于家庭雇员实例，将独立企业提供的人员另列；是加州实例，不作为各司法管辖区通用法律意见 |
| us-dol-domestic-laundry | official_guidance | 美国劳工部，Dictionary of Occupational Titles，“Launderers, Private Family”，职业编号 302.685-010。https://www.dol.gov/agencies/oalj/PUBLIC/DOT/REFERENCES/DOT03A | 家庭机洗操作，包括分类、设置和洗涤、计量投加洗衣剂及折叠；亦记载动力烘干和熨烫，两者均不在本范围内 |
| ornl-bern-washer-1998 | literature | J. J. Tomlinson 和 D. T. Rizy，Bern H-Axis Clothes Washer Study，ORNL/M-6382，1998 年，第 3.5–3.6 节、第 4.10–4.11 节、图 3.9、4.14、5.8 及附录 C。https://www.energystar.gov/ia/partners/manuf_res/bernstudy.pdf | 住户计量、去皮称量、批次日志及仅使用晾衣绳干燥的现场证据；历史研究，包含多个路线、住户报告的干燥选择和部分设备估算电耗；不采用其消耗因子，亦不作为雇佣证据 |
| eu-pef-annex-i | official_guidance | 欧盟委员会，第 (EU) 2021/2279 号建议，更正后的附件 I，第 4.2、4.5 和 4.6.5 节。https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 生命周期边界、采集质量及优先分拆和因果物理分摊；资产驱动量及场址规则是本 PCR 明确采用的方法选择 |
| bosch-wak24270za-cold-feed | handbook | 博世 WAK24270ZA 使用及安装说明书，9001287718 A，第 33 页“Water inlet”。https://media3.bosch-home.com/Documents/9001287718_A.pdf ；对应该前开门机型的产品资料 https://www.bosch-home.com/za/en/product/WAK24270ZA | 确认一款相容机型仅使用市政冷水；不提供默认清单用量、运行性能或市场普及率 |
