---
schema_version: 1
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.fishing-services-on-resources-owned-by-others
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 冷藏全形黄鳍金枪鱼首次验收上岸的委托捕捞服务

## 1. 范围和适用性

本 PCR 适用于独立于捕捞权持有人的运营方受托开展完整的商业捕捞船运营，并单独收取服务报酬。仅使用事后记录，适用范围限于一个已声明并获授权的黄鳍金枪鱼（Thunnus albacares）海洋野生捕捞渔业、一类有记录的常规柴油船舶运营类别及一个首次靠岸交付节点。运营方代表捕捞权持有人运营捕捞单元。留存的目标渔获在捕捞权持有人或其授权接收人于首次上岸有凭证地验收冷藏全鱼前，归捕捞权持有人所有。数据集比较限于同一已声明的渔业、船舶类别及冷藏全形状态，研究另有可比性证据的除外。

联合国统计司将 CPC 3.0 子类 86151 说明为收费或依合同开展的捕捞单元运营。印度洋金枪鱼委员会第 2019-32 号通报收录了南非提交的签署协议，其中明确区分捕捞权持有人、其代理人和船舶运营方。第 4 至 8 条分别说明运营方对船舶的控制、渔获所有权、对上岸与渔获记录的监督以及捕捞服务费。运营方作为销售代理代表捕捞权持有人收到的销售款，可以用于结算服务费。这份历史协议用于说明各方角色和款项的区别。每个数据集均须提供自身的授权、所有权、委托、上岸及验收证据。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.fishing-services-on-resources-owned-by-others |
| classification_refs | CPC 3.0 86151，利用他人拥有的资源开展的捕捞服务，范围更窄。联合国统计司解释性说明第 464 页 |
| covered_products | 为独立捕捞权持有人依约运营持证商业捕捞船，直至属于权利持有人的冷藏全形黄鳍金枪鱼首次上岸验收 |
| excluded_products | 光船或设备租赁、单独的许可或配额交易、休闲包船、独立港口作业或渔获分拣、科研调查、海上转运路径、自营渔获生产或销售、批发、零售、水产养殖运营（86152）以及上岸后运输、储存和加工 |
| representative_product | 以首次上岸验收的冷藏全形黄鳍金枪鱼净质量计量的已完成委托捕捞服务 |
| production_route | 有凭证的合同航次组，涵盖可归属的船舶准备、船舶运营、船载冷藏和第一次经核实的上岸验收 |
| market_state | 首次验收时完整、未经加工的冷藏全形黄鳍金枪鱼，质量不含外加冰或水、容器和包装 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 代表捕捞权持有人提供合同约定的完整船舶运营和首次上岸交接 |
| How much | 对应 1 kg 已验收冷藏全形黄鳍金枪鱼净质量的服务 |
| How well | 授权接收人按合同规格，用可追溯的净重记录，在首次上岸时签认已识别的冷藏全形目标渔获批次 |
| How long or cycle | 声明报告期内一组匹配且已闭合的合同航次，从可归属的准备到上岸验收或有凭证的处置。在验收总量为正的航次组内纳入符合范围但目标渔获验收量为零的航次 |
| reference_flow_link | completed_fishing_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 冷藏全形黄鳍金枪鱼首次验收上岸委托捕捞服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 渔业和管辖地, 捕捞权持有人和独立运营方, 航次期间有效授权, 服务费权利和结算依据, 船舶运营类别和航次组, 目标物种, 冷藏全形状态和验收规格, 授权接收人和首次上岸事件, 经校准的净质量基准, 目标渔获零验收和去向未核对的处理 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_mass | completed_fishing_service | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 使用首次靠岸实际验收的冷藏全形目标渔获净质量。分别扣除仍计入毛重的包装、容器及外加冰或水。已记录为净重的读数保持不变。折算活重、申报配额重量、海上渔获估计和销售重量均不能替代首次上岸验收净重。 |
| compatible_reporting | 资源、渔获和全部可归属交换 | 保留所测属性，区分实际测量、换算和估计值 | 原单位与报告单位 | 仅按可比的物理状态和单位基准核对渔获数量。无法换算时按原形式保留计数或估计重量。仅在有凭证的燃料专属密度和温度基准下换算燃料体积。保留与能量型因子匹配的热值基准。 |
| cohort_normalization | 所有清单行 | 用共同的正值分母归一，保留各交换属性 | 每 1 kg 参考流对应的交换单位 | 各航次组总量仅按同一闭合航次组的目标渔获验收净质量总量归一一次。纳入目标渔获零验收航次的可归属消耗与已记录去向。航次组目标渔获验收总质量为零时，无每千克强度。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已签合同载明由运营方在具名权利持有人的已核实捕捞权及适用航次授权下，负责指定商业捕捞船的完整运营。从可归属的航次准备开始建立台账。 |
| starting_condition_role | 船舶服务的已核实捕捞权及委托条件。捕捞权和服务费属于凭证信息。有证据支持的野生渔获作为独立资源进入。 |
| product_classification_scope | CPC 3.0 86151 中收费或依合同运营船舶的子范围，限一个声明渔业及船舶类别，至靠岸称量并首次验收冷藏全形黄鳍金枪鱼。 |
| recursive_input_rule | 同一服务内的航次活动和批次移动仅追踪一次。先前捕获、外供或转运的鱼不得替代分母。边界内独立供应方提供的服务须有单独的供应方连接与互不重叠的负荷。 |
| upstream_dataset_requirement | 确认实际燃料、电力、外供冰和其他物料的地理范围及供应来源。将已知处理环节单独连接，并记录已有的全链条模型连接。燃料供应与船载燃烧分别核算一次。 |
| disclosure | 声明获授权的渔业和类别、合同与角色证据、航次组和首次上岸、排除的阶段、燃料和冷藏投入、渔获及废物去向、分配与未解决证据。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_eligibility | 已执行的服务 | 用实际记录核对已签约范围、服务费或明细结算、航次期间有效的捕捞权与授权、运营方对船舶的控制及留存渔获的所有权。单张配额付款、许可费、光船租赁发票、上岸单或零售小票不足以证明适用性。 | `unsd-cpc-3-0-explanatory-notes-2025`, `iotc-vessel-charter-2019-32` |
| boundary_voyages | 可归属的合同航次 | 纳入可归属的准备、船舶燃料与辅助用能、船载冷藏和首次上岸前的保管。同一闭合航次组保留目标渔获零验收航次以及有记录的拒收、排放和实际去向。服务止于经核实的首次上岸验收或有记录的未验收处置。独立港口作业、后续运输、储存、销售和进一步加工在节点之外。 | `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings` |
| boundary_fates | 目标与非目标生物 | 按每个物种或可识别分类群核对原始计量基准、状态、留存量和最后观测到的去向。分别记录验收、拒收、退回、放归、弃置和未确定份额，同一中间移动只计一次。放归按当时的观测记录。未测得的后续存活、死亡、未观测渔获及种群影响各自保留为证据缺口。 | `fao-cwp-catch-landings` |
| boundary_direct_energy | 燃料与冷藏 | 按实际排放源记录测得的燃料消耗和直接排放，将岸电和购入冰与已计入燃料边界的船载发电及制冷区分开。分别追踪验收前废物的去向和有证据的排放。 | `ipcc-mobile-combustion-2006`, `fao-cwp-catch-landings` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| contract_fishing_voyage | 委托捕捞至首次经核实的上岸交付 | required | 有凭证地代表捕捞权持有人开展经授权的完整船舶运营，且一个闭合航次组中冷藏全形黄鳍金枪鱼的验收质量为正 | 一个单元过程，在证据台账中分别标记准备、船舶用能、冷藏与交付 | completed_fishing_service |

### 过程：委托捕捞至首次经核实的上岸交付（`contract_fishing_voyage`）

场址台账保留船舶、航次、仪表、批次、验收和处置标识。记录实际使用的渔具配置和船载冷藏设备。以稳定的证据标识、有访问控制的来源位置或准确的文档摘要，将数据集与底层记录绑定。区分实测数量、有凭证的零值、说明方法的估计值及未观测或未解决的数量。将其他实际供应品、实测燃料、制冷剂损失、排放组分、废物处理及非目标资源交换拆为各有证据的独立流。即使缺少可辩护的原生流或可比的实测质量，也须分别记录伴随出现的物种和观测信息。所列来源未建立适用于此项服务的可移用消耗、渔获、损失、弃渔或排放范围。

#### 输入

##### 产品流

###### 船用轻柴油（`marine_gas_oil_in`）

仅用于发放与供应凭证明确为船用轻柴油的燃料。用实际用量或经核实的加注和库存平衡，分别核对推进及辅助工况中的实际燃烧量和可归属的非燃烧损失。其他实际燃料品级分别列明。

- 选定流：船用轻柴油
- 流属性/单位：质量 / kg
- 数量规则：可归属实际燃烧量及独立证实的可归属未燃烧损失 kg，除以目标渔获验收净 kg。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ipcc-mobile-combustion-2006`

###### 电网供应的岸电（`shore_electricity_in`）

仅纳入验收前经计量从岸侧电网购入且可归属本航次组的电力。船载发电计量值属于燃油内部用能记录。非电网电源须采用其实际供应身份。

- 选定流：电网供应的岸电
- 流属性/单位：能量 / kWh
- 数量规则：匹配航次组内可归属的实测或有凭证推导的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ipcc-mobile-combustion-2006`

###### 外供淡水冰（`purchased_freshwater_ice_in`）

纳入经核实来自外部且有单独发放量的淡水冰，必要时核对同一范围的期初及期末库存。船上制冰按内部转移记录，并分别追踪实际水和能源供应。

- 选定流：外供淡水冰
- 流属性/单位：质量 / kg
- 数量规则：匹配航次组内可归属的实测或有凭证推导的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fao-cwp-catch-landings`

###### 更换用聚酰胺单丝渔线（`nylon_monofilament_line_in`）

仅对所纳入渔具实际更换且经证实为聚酰胺单丝的渔线记录。分开渔线、钩具、配件及已由整具渔具链接覆盖的库存。跨批次继续使用的渔线采用有证据的使用寿命份额。

- 选定流：更换用聚酰胺单丝渔线
- 流属性/单位：质量 / kg
- 数量规则：可归属更换渔线 kg 除以目标渔获验收净 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vessel_materials`
- 来源：`fao-gear-materials`

###### 外购冷冻鱿鱼饵料（`purchased_frozen_squid_bait_in`）

仅用于实际投入边界内捕捞的外购冷冻鱿鱼。为原生链接记录经核实的物种和供应地，排除外包装、未使用退回及结转，并将船上现场捕获的饵料作为单独观测路径。

- 选定流：外购冷冻鱿鱼饵料
- 流属性/单位：质量 / kg
- 数量规则：可归属发放饵料净 kg 除以目标渔获验收净 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vessel_materials`
- 来源：`fao-gear-materials`；`noaa-longline-bait`

###### 船用发动机润滑油（`marine_engine_lubricant_in`）

仅用于经核实实际投入边界内发动机服务的润滑油牌号，排除留存及无关用途。分开船用燃料、液压液及已计入的链接维护供应。

- 选定流：船用发动机润滑油
- 流属性/单位：质量 / kg
- 数量规则：可归属发放船用润滑油净 kg 除以目标渔获验收净 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vessel_materials`
- 来源：`fao-imo-fishing-port-waste`

###### 船上冷藏设备用 R-404A 制冷剂供应（`r404a_refrigerant_supply`）

用于独立证实供应给实际纳入的船上冷藏设备的 R-404A 维护用制冷剂。核实牌号，单独报告回收的原装量，排除内部转移、未开封退回、结转存量及链接设备或维护清单已覆盖的材料。

- 选定流：船上冷藏设备用 R-404A 制冷剂供应
- 流属性/单位：质量 / kg
- 数量规则：可归属新增 R-404A 供应净 kg 除以目标渔获验收净 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vessel_refrigerant`
- 来源：`imo-marine-refrigerants`；`epa-fugitive-refrigerants`

##### 基本流

###### 野生黄鳍金枪鱼生物量（`wild_yellowfin_resource_in`）

按经核实的资源流口径和有凭证的相关环境，仅记录有质量证据的野生黄鳍金枪鱼。通过物种与去向台账将已确认从环境取出的数量，同最终去向未确定的放归或状态观测区分。缺少可辩护的质量或原生交换时，计数与不确定性保留在台账。

- 选定流：野生黄鳍金枪鱼生物量
- 流属性/单位：质量 / kg
- 数量规则：匹配航次组内可归属的实测或有凭证推导的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fao-cwp-catch-landings`

#### 输出

##### 产品流

###### 冷藏全形黄鳍金枪鱼首次验收上岸委托捕捞服务（`completed_fishing_service`）

将一项委托作业服务作为定量参考。其量度为代表权利持有人首次上岸验收且可追溯的冷藏全形黄鳍金枪鱼净质量。

- 选定流：冷藏全形黄鳍金枪鱼首次验收上岸委托捕捞服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克。
- 数值来源模式：固定参考量（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc-3-0-explanatory-notes-2025`, `iotc-vessel-charter-2019-32`

###### 已验收的冷藏全形黄鳍金枪鱼（`accepted_yellowfin_custody_out`）

使用同一首次验收和实测净质量，单独保留客户实物交接。此项为服务交付的实物，平行台账记录不会产生第二份负荷或收入份额。

- 选定流：已验收的冷藏全形黄鳍金枪鱼
- 流属性/单位：质量 / kg
- 数量规则：匹配航次组内可归属的实测或有凭证推导的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings`

###### 退回的未达规格冷藏全形黄鳍金枪鱼（`returned_yellowfin_custody_out`）

仅用于独立追踪的未达规格目标鱼实物退回，须有凭证证明非废物接收方及继续用途。该量排除在参考分母之外，并与处置或尚未解除的暂扣区分。

- 选定流：退回的未达规格冷藏全形黄鳍金枪鱼
- 流属性/单位：质量 / kg
- 数量规则：匹配航次组内可归属的实测或有凭证推导的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fao-cwp-catch-landings`

##### 废物流

###### 交废物处理的拒收冷藏全形黄鳍金枪鱼（`landed_yellowfin_waste_out`）

仅纳入在界定节点内有凭证的拒收目标鱼陆上废物移交，须独立记录净质量和处理接收方。实物退回与海上放归分别保留其去向。

- 选定流：交废物处理的拒收冷藏全形黄鳍金枪鱼
- 流属性/单位：质量 / kg
- 数量规则：匹配航次组内可归属的实测或有凭证推导的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fao-cwp-catch-landings`

###### 交废物接收方的废聚酰胺单丝渔线（`spent_nylon_monofilament_line`）

用于退出合格作业且在声明船舶边界内单独移交并实测的渔线。排除附带钩具及无关渔具。维修或存放渔线保留为库存，遗失渔具与实测废物接收分开记录。

- 选定流：交废物接收方的废聚酰胺单丝渔线
- 流属性/单位：质量 / kg
- 数量规则：可归属终端废渔线 kg 除以目标渔获验收净 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vessel_materials`
- 来源：`fao-gear-materials`；`fao-imo-fishing-port-waste`

###### 单独移交的废船用发动机润滑油（`spent_marine_engine_oil`）

用于来源经证实为合格船上用油且在既定边界内终端交港的单独实测废机油。排除混合舱底油污水及已随其移出的油。留存油作为存量，处理仅按实际接收链接。

- 选定流：单独移交的废船用发动机润滑油
- 流属性/单位：质量 / kg
- 数量规则：可归属终端废机油 kg 除以目标渔获验收净 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vessel_materials`
- 来源：`fao-imo-fishing-port-waste`

###### 交港口废物接收方的船舶舱底油污水（`oily_bilge_water_transfer`）

用于范围内航次实际产生并于有记录的关口之前或当时移交、且单独记录的舱底混合液体。留存舱底水仍在存量。本交接不作为已实测海洋排放或油分。

- 选定流：交港口废物接收方的船舶舱底油污水
- 流属性/单位：质量 / kg
- 数量规则：可归属移交舱底油污水 kg 除以目标渔获验收净 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vessel_materials`
- 来源：`fao-imo-fishing-port-waste`

##### 基本流

###### 船载燃烧向空气排放的化石源二氧化碳（`fuel_co2_air`）

优先采用可用且适用的直接测量，否则用有凭证并与燃料匹配的方法计算。燃料上游排放在本空气交换之外。

- 选定流：船载燃烧向空气排放的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：匹配航次组内可归属的实测或有凭证推导的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ipcc-mobile-combustion-2006`

###### 船载燃烧向空气排放的甲烷（`fuel_ch4_air`）

按实际燃烧源核算实测或有依据计算的甲烷。保留发动机与因子适用性说明。采用其他船舶类别的因子时须证明可比性。

- 选定流：船载燃烧向空气排放的甲烷
- 流属性/单位：质量 / kg
- 数量规则：匹配航次组内可归属的实测或有凭证推导的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ipcc-mobile-combustion-2006`

###### 船载燃烧向空气排放的一氧化二氮（`fuel_n2o_air`）

独立于甲烷和二氧化碳核算实测或有依据计算的一氧化二氮，保留相应的实测活动数据和因子单位。

- 选定流：船载燃烧向空气排放的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：匹配航次组内可归属的实测或有凭证推导的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ipcc-mobile-combustion-2006`

###### 船上冷藏设备 R-404A 释放至空气（`r404a_refrigerant_release_air`）

用于有记录的 R-404A 装置实际合格空气释放，依据实测或具有经核实装量及转出去向的闭合物料平衡。核实释放混合物与原生匹配的相容性。若仅有组分证据，采用互不重叠的实测组分，不用名义装填比例推测释放组成。

- 选定流：船上冷藏设备 R-404A 释放至空气
- 流属性/单位：质量 / kg
- 数量规则：可归属经核实的向空气释放 R-404A kg 除以目标渔获验收净 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vessel_refrigerant`
- 来源：`imo-marine-refrigerants`；`epa-fugitive-refrigerants`

###### 船舶尾气排放的一氧化碳（`marine_exhaust_co`）

采用实际推进或辅助发动机、控制和工况专项尾气证据。匹配航行、捕捞工况、操船及纳入的上岸作业，其他源项另计。

- 选定流：船舶尾气排放的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归属船舶尾气排放的一氧化碳质量 kg 除以目标渔获验收净 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_direct_air`
- 来源：`epa-vessel-exhaust-2022`

###### 船舶尾气排放的以二氧化氮计的氮氧化物（`marine_exhaust_nox`）

仅在原生覆盖及质量口径经核实时采用有记录的以 NO2 计的合计量。单列 NO 或 NO2 与合计覆盖不重叠。

- 选定流：船舶尾气排放的以二氧化氮计的氮氧化物
- 流属性/单位：质量 / kg
- 数量规则：可归属船舶尾气排放的以二氧化氮计的氮氧化物质量 kg 除以目标渔获验收净 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_direct_air`
- 来源：`epa-vessel-exhaust-2022`

###### 船舶尾气排放的二氧化硫（`marine_exhaust_so2`）

采用匹配的气态 SO2 实测，或使用实际燃油硫含量及相容的硫分配和控制处理。分开颗粒硫酸盐，不以限值推定实际硫含量。

- 选定流：船舶尾气排放的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：可归属船舶尾气排放的二氧化硫质量 kg 除以目标渔获验收净 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_direct_air`
- 来源：`epa-vessel-exhaust-2022`

###### 船舶尾气排放的 PM2.5（`marine_exhaust_pm25`）

采用可过滤或可凝结范围已知且适用实际燃油及控制的相容初始尾气空气动力学 PM2.5。覆盖重叠的 PM10、硫酸盐或其他组分保持互斥。

- 选定流：船舶尾气排放的 PM2.5
- 流属性/单位：质量 / kg
- 数量规则：可归属船舶尾气排放的 PM2.5质量 kg 除以目标渔获验收净 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_direct_air`
- 来源：`epa-vessel-exhaust-2022`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_direct | 实际船舶和岸侧用能 | 依据分项计量的用能或可归属的发放记录，直接归属专用燃料、岸电、冰和其他交换。共用仪表所覆盖的工作优先分开计量。剩余用量采用与该工作相关的实测物理驱动量，例如单独计量的设备能耗，或有测得负荷支持的有记录运行时段。与总量核对，并披露未归属的负荷。 | `ipcc-mobile-combustion-2006` |
| allocation_no_double_count | 费用、服务和保管记录 | 将目标渔获验收净质量及其关联实物交接作为一次服务交付，负荷仅计一次。凭证中分别记录捕捞服务费、客户销售收入和各项许可付款，三者均不得作为物理分配驱动量。失败航次和零验收航次及可归属的验收前工作各纳入一次。 | `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings` |
| allocation_incidental | 留存的非目标渔获和其他独立产出 | 先核对留存渔获、接收方、所有权、实际用途及其是否具有可独立区分的功能。保管、放归或废物移交均不据此获得共产品抵扣。若独立留存产出确有用途并共用负荷，先区分可直接归属负荷，再依据实际共同功能采用有凭证的研究分配规则并检验敏感性。披露未解决的共同份额，在取得可辩护的分配依据前限制下游使用。 | `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_authority | contract_fishing_voyage | 运营方与捕捞权持有人、授权范围及服务费 | 已签服务协议、主管机关记录和费用结算 | 合同标识、权利持有人、运营方、船舶标识和类别、监管依据、有效日期、渔业、费用明细和代收销售款、上岸接收人授权及所有权 | 按航次验证协议、捕捞权和船舶授权，将服务费与代表持有人收取的销售款分开核对 | 文件或事件 | 每份合同、每项变更及每个航次 | 全部声明航次组及结算 | 捕捞权持有人、船舶运营方与授权接收人 | 每个航次关联一条有效权利与授权链及可归属的服务费范围 | 已签文件、权威授权范围记录、分项结算与来源 |
| cp_voyages | contract_fishing_voyage | 航次组成员与活动 | 已确认的航次登记和结案记录 | 船舶及航次标识、授权关联、准备与结案时间戳、航次状态、上岸标识、库存截止、目标渔获零验收状态、排除的活动 | 事后以船队排班、独立结案与保管证据交叉核对航次记录 | 航次或事件 | 每个派出航次和航次组结案 | 声明报告期及可追溯期初和期末事件 | 受托船舶及实际节点前岸侧作业 | 保留每个符合范围的航次，包括验收质量为零的航次；未解决的航次和库存关联持续追踪至结案 | 航次记录、完整的航次组核对及日志 |
| cp_landing | contract_fishing_voyage | 目标渔获验收净量 | 称重单和接收人首次上岸验收 | 航次、唯一上岸事件与批次标识、目标分类群、冷藏全形状态、时间戳、终止保管、秤标识、毛重或已记录净重、皮重、所含冰或水、暂扣量及验收分批、原单位 | 将经校准的首次上岸净重与接收人对各批次份额的有凭证验收相匹配，并核对合同规格 | kg | 每次上岸及每份首次验收批次 | 符合范围的每批次至首次验收或未验收事项结清 | 一个已声明的靠岸交付节点及授权接收人 | 只汇总独立验收的目标净量，分列拒收和暂扣量，排除同批重复称重 | 原始称重单、校准、签认验收及核对后的批次谱系 |
| cp_consumption | contract_fishing_voyage | 实测燃料、岸电和冷藏投入 | 仪表、库存、供应及发放记录 | 航次及仪表标识、类别与用途、日期、期初和期末库存、交付与转移、燃料牌号、实际燃烧量、经证实未燃烧损失及去向、密度与基准、所需热值、电量、外供冰数量和来源、共用份额 | 使用校准仪表或已核对的库存与发放凭证，按用途归属，并交叉核对燃料、电力及冷源以防重计 | 原始记录为 kg、L 或 kWh，按声明基准换算 | 每个航次、计量区间及收货 | 准备至首次上岸及需核实的库存截止 | 船舶油柜和公用工程、岸侧仪表及冷藏供应方 | 分别核对并汇总燃料供应和燃烧，保留库存与实际损失，核对纳入、排除及未归属份额 | 仪表记录及校准、供应证据、油柜或库存平衡、用途记录和负荷份额 |
| cp_catch_fates | contract_fishing_voyage | 目标与非目标观测，包括放归、退回和废弃 | 航次日志、监测记录、上岸及去向证据 | 事件、航次与批次标识、分类群及置信度、观测状态、数量、原单位及物理基准、观测到的状况及去向、接收去向与验收、拒收、退回、覆盖范围及不确定性 | 配对带日期的观测、上岸批次、随后关联的节点记录及处置或退回凭证。分别保存直接观测、抽样、估计和未知记录 | kg 或计数，保留原基准 | 每个有记录的渔获或去向事件及分批 | 整个匹配航次组，包括目标渔获零验收航次 | 船舶日志和监测、首个接收人及实际去向 | 按物种和互斥去向核对同基准数量；分开保留计数、未能配对的量和未知项 | 日志、观测覆盖范围、验收和拒收批次、放归观测及签认退回或废物接收凭证 |
| cp_direct_air | contract_fishing_voyage | 源项专项直接燃烧排放 | 排口实测、燃油和发动机工况记录 | 源项、船舶及航次标识、发动机类别或型号年、控制、燃料牌号和硫含量、推进或辅助工况、负荷及运行时长、实际燃烧量、污染物定义及因子适用性 | 将源项出口或确切模型覆盖匹配纳入的航行、捕捞、操船及上岸工况。核对推进、发电和冷藏工况。 | kg、轴功 kWh 或原始匹配因子单位 | 各互不重叠的发动机及工况区间 | 仅纳入作业及航次 | 可归属的船载燃烧源 | 每 1 kg 参考流 | 核查诊断、油品、负载率和实际适用性，标识缺失物种、工况及与外购完整运营的重叠。 |
| cp_vessel_materials | contract_fishing_voyage | 实际渔具、饵料、润滑油及废物 | 渔具、采购、船载物资、使用及终端交接记录 | 船号及航次标识、有记录的渔具及聚合物、更换及寿命期工况、饵料分类单元及供应状态、油品牌号、期初期末存量、退回、数量及实际接收方，分别记录渔具、废油及舱底油污水 | 将凭证和材料身份与库存、使用日志及接收凭证关联，记录实际废物介质及权责范围。 | kg 或有物料专项换算的原始单位 | 按每次发放、服务区间和移交 | 匹配航次组直至服务关口 | 实际船上及准备作业与首次上岸前或当时的终端交接 | 每 1 kg 参考流 | 核查来源、相容性和边界，并匹配库存和已覆盖份额。缺失质量或去向保留未解决。 |
| cp_vessel_refrigerant | contract_fishing_voyage | 冷藏用制冷剂供应及排放 | 机组、钢瓶、维护及去向台账 | 实际冷却配置、装置及品级、期初期末装量及库存、新增供应、内部转移、实测加入或回收、送处理或再生、排放证据、承包方覆盖 | 按制冷剂追溯设备装量及库存，并将维护及外部去向凭证关联同一航次组。 | 每类制冷剂或有记录组分 kg | 每次维护、实测损失或经核实装量区间 | 同一匹配航次组 | 相关船载冷藏装置及服务可归属范围 | 每 1 kg 参考流 | 区分回收量、管线或接口转移及经证实的环境排放，记录平衡及模型约束。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_net_acceptance | completed_fishing_service, accepted_yellowfin_custody_out | 各唯一验收份额采用经核实已为净重的鱼质量；如使用毛重，按同一基准扣除确实计入的皮重、外加冰和外加水。仅加总各不重叠的目标渔获份额在其首次经核实上岸时的验收量。总量须严格大于零才可归一。 | cp_authority, cp_voyages, cp_landing | 航次组目标渔获验收净质量，单位 kg | `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings` |
| calc_voyage_use | 可归属投入和共用工作 | 各品级燃料期初库存加收货量与期末库存、未使用退回或转拨、实际燃烧质量及独立证实的未燃烧损失对账。批次上游供应将可归属燃烧量加可归属未燃烧损失只计一次，并另记实际损失去向。排除结转存量、无关用途及未解决差异并列明其状态。按相容的密度及温度换算燃油体积。外供冰按实际库存及耗用核对，购入岸电与船上发电保持互斥。 | cp_voyages, cp_consumption | 归一化前归属燃料供应及实际燃烧 kg、外供冰 kg 及岸电 kWh | `ipcc-mobile-combustion-2006`, `fao-cwp-catch-landings` |
| calc_fate_reconcile | 每个观测到的目标或非目标分类群 | 将航次观测数量与相互排斥的终端去向及有凭证的基准变化或损失核对。仅核对可比质量或计数量。将拒收关联至退回、放归、处理、暂扣或其他有证据的去向，并明确保留未能核对的差量。保留放归观测，禁止据此推断后续存活或死亡。 | cp_voyages, cp_landing, cp_catch_fates | 按分类群、状态与去向核对的数量和未解决的覆盖范围 | `fao-cwp-catch-landings` |
| calc_vessel_material_fates | 经核实的更换渔线、外购饵料、润滑油及单独上岸的船舶废物 | 按实际材料及库存边界维持平衡。逐项归属有证据的单批次用量，耐用渔线按有记录寿命内归属使用份额分摊并避免资本覆盖重叠。饵料和润滑油扣除未用退回、保留库存及无关用途。保留分别观测的材料损失及实际去向。核实终端废物质量并按观测来源和范围归属。废油、舱底油污水和废渔线作为不同批次，内部拆分或回收物不得在转出混合物重复计量。实际交接与损失分开，包括未回收渔具。 | cp_vessel_materials 及链接供应方、库存、用量和接收证据 | 按材料、状态和转出去向计可归属原始质量 kg | `fao-gear-materials`, `fao-imo-fishing-port-waste` |
| calc_vessel_refrigerant | r404a_refrigerant_supply、r404a_refrigerant_release_air | 分开核对合格新增净供应与排放量。按核实的制冷剂及闭合设备和存量边界，将实际期初装填和在库质量加外部收入，扣实际期末装填和在库量、互不重叠的退回、其他调出及另有记录的送外回收量。内部移动只计一次；留在船上的已回收量仍计期末存量。采用相容校准实测，或在证据支持实际入空气时采用扣除其他实测去向后的闭合正差量。其他差额、不可能的负损失、未知泄漏和未经核实的组成待复核。匹配实际独立覆盖船舶工况，不将链接完整服务量与其包含的排放相加。 | cp_vessel_refrigerant、服务范围及装填和去向证据 | 归一化前可归属的制冷剂供应和空气排放原始质量 | `epa-fugitive-refrigerants`, `imo-marine-refrigerants` |
| calc_direct_air | 每项报告的船舶燃烧污染物 | 汇总互不重叠的发动机及工况区间各物种实测质量，或采用因子基准匹配的实际燃烧质量、对应燃料净能量或实际轴功。轴功因子采用实测输出，或相容额定 kW × 有依据的负载率 × 运行小时，核查发动机类别、后处理及燃料。分开推进和辅助源，并核实低负荷工况适用性。船用轻柴油不得在无适用证据时套用来自重质燃料油船舶的 IPCC 航运非 CO2 因子。独立链接的完整运营数据仅覆盖已记录匹配航次工况和交换。独立核查燃油供应和尾气覆盖，缺依据物种或工况保留未解决。 | cp_consumption、cp_direct_air、实测或相容源项因子及外购覆盖 | 归一化前船舶燃烧排放的各物种 kg | `ipcc-mobile-combustion-2006`, `epa-vessel-exhaust-2022` |
| calc_cohort_intensity | 所有清单行 | 将各可归属交换量合计除以同一严格为正的目标渔获验收净质量（kg）。保留分子单位，实物交接和服务关联共用同一次核算。所有符合范围的零验收航次都在分子内。目标渔获无验收量的航次组仅保留未归一清单。 | cp_voyages, cp_landing, cp_consumption, cp_catch_fates, cp_direct_air, cp_vessel_materials, cp_vessel_refrigerant | 每 1 kg 参考流对应的交换单位 | `fao-cwp-catch-landings`, `ipcc-mobile-combustion-2006` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_role_chain | 适用性 | 对实际航次核实权利持有人、独立运营方、权威授权范围、运营与费用证据，以及首次验收前的渔获所有权。区分服务费、监管付款与销售收入。 | 已签协议、授权来源、角色和所有权记录、结算 |
| dq_gate_integrity | 数量和航次组 | 要求一个声明类别中符合范围且闭合的航次组，各计入份额有唯一首次验收、校准称重、经确认的冷藏全形状态和相同净质量基准。区分验收资料缺失与零验收。 | 航次台账、首次上岸验收与计量校准、核对与例外记录 |
| dq_sources_and_fates | 投入、排放及目标与非目标记录 | 核对可归属的资源与能源边界，按分类群或物质保留原基准和不确定性，区别观测已确认未发生与覆盖不全。明确保留各未解决的原生身份。 | 来源与因子出处、排放或估计、上岸、覆盖及处置证据 |
| dq_downstream_fit | 二级数据集 | 报告研究期及技术代表性、不确定性、分配和连接的燃料供应、处理与保管。记录资源移除、未观测渔获和放归后去向的证据缺口。 | 元数据、质量报告、交换及库存核对、证据登记 |

## 9. 验证规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_roles | 每个航次及验收 | 要求可核实的授权、独立权利持有人的所有权、运营方控制及费用明细或有凭证的费用结算。运营方须向权利持有人或其授权接收人交付。自营及无法与服务范围匹配的活动排除在该航次组之外。 | `unsd-cpc-3-0-explanatory-notes-2025`, `iotc-vessel-charter-2019-32` |
| validate_denominator | 参考流和实物记录 | 要求一个服务参考、严格为正的目标验收净质量、实际首次靠岸验收、完整冷藏全形状态、原始计量及完整航次关联。拒绝未匹配批次、未扣出的冰水与皮重、以折算活重代替称量以及重复计量。 | `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings` |
| validate_attribution | 全部资源和直接空气排放 | 要求交换量可归属且不重叠，覆盖符合范围的零验收航次；燃料已核对，岸电和冰凭证独立，投入和排放身份明确、单位相容且分配依据经验证。未测或未解决的交换不得作为已确认零值通过。 | `ipcc-mobile-combustion-2006`, `fao-cwp-catch-landings` |
| validate_fates | 渔获与剩余物 | 要求按分类群及物理基准记录观测到的渔获和去向，已有凭证的各项处置互不重叠。拒绝无证据的存活、抵扣或消失主张。明确未解决的去向或覆盖，以及对拟复用的影响。 | `fao-cwp-catch-landings` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 用于相容的鱼类供应链清单中声明的首次上岸委托服务阶段，将服务负荷和已验收实物保管关联到同一事件。 |
| allowed_use | 适用于为他方权利持有人获授权并收费运营完整商业捕捞船的事后研究，渔业、时段、船舶类别、产品状态与节点须匹配。 |
| excluded_use | 独立鱼产品或从摇篮到消费的主张、自营或休闲航次、船舶或权利租赁、独立港口服务、水产养殖、上岸后过程及种群健康或存活主张。 |
| required_metadata | PCR 标识、限权访问的证据标识、捕捞权持有人与运营方角色、时空范围、目标分类群与产品状态、航次和验收覆盖、分母、计量、连接的投入与处理、清单范围与分配。 |
| required_quality_disclosure | 仪表、日志及观测覆盖、零验收航次、拒收与退回、库存与平衡、排放及估计方法、不确定性、未知数量和去向、交换身份缺口、模型排除项及复用限制。 |
| update_trigger | 授权范围或经济关系、船舶类别、目标验收状态、上岸节点、燃料或去向记录覆盖、外供冷藏、分配或重要新证据发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-3-0-explanatory-notes-2025` | official_guidance | [联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)，第 464 页，子类 86151 与 86152 | 收费或依合同运营捕捞单元，以及独立的水产养殖子类 |
| `iotc-vessel-charter-2019-32` | official_guidance | [印度洋金枪鱼委员会第 2019-32 号通报，2019 年 7 月 15 日，附件 2 南非提交协议](https://iotc.org/sites/default/files/documents/2019/07/Circular_2019-32_-_Vessel_chartering_Japan_South_AfricaE.pdf)，第 4 至 8 条 | 受托运营、渔获所有权、上岸与渔获记录监督，以及捕捞服务费和销售款分别成立的历史证据 |
| `fao-cwp-catch-landings` | official_guidance | [联合国粮农组织渔业统计协调工作组手册《渔获和上岸量》](https://www.fao.org/cwp-on-fishery-statistics/handbook/capture-fisheries-statistics/catch-and-landings/en/) | 区分上岸产品净重、名义估计、留存与弃置渔获、放归后去向的独立证据 |
| `ipcc-mobile-combustion-2006` | method_factor | [《2006 年 IPCC 指南》第 2 卷第 3 章，第 3.5 节及公式 3.5.1](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | 按已耗燃料和匹配污染物因子编制船舶直接燃烧排放清单 |
| fao-gear-materials | official_guidance | [粮农组织《负责任渔业中的技术措施》，第 3.2 节，钩线捕捞](https://www.fao.org/4/y3427e/y3427e04.htm) | 说明远洋钩线聚合物及饵料种类的实际差异。使用声明渔具及采购记录。 |
| noaa-longline-bait | literature | [美国海洋和大气管理局技术报告 NMFS 115，金枪鱼延绳钓观察记录，印刷版第 20 页](https://spo.nmfs.noaa.gov/Technical%20Report/tr115.pdf#page=28) | 冷冻鱿鱼饵料的观测实例支持条件性产品类别。不能确定研究航次的饵料或渔具。 |
| fao-imo-fishing-port-waste | official_guidance | [粮农组织与国际海事组织 GloLitter《港口废物管理计划制定指南》，表 2 与第 6.3 节](https://www.fao.org/fileadmin/user_upload/responsiblefishing/docs/GloLitter_PWMP__ENG__-_Guidance_Document_on_Developing_a_Port_Waste_Management.pdf#page=68) | 识别渔船舱底油污水、废油及渔具的不同交接类别。实际接收方及废物类别须采用航次记录。 |
| imo-marine-refrigerants | literature | [国际海事组织《第三次温室气体研究 2014》，表 62，印刷版第 288 页](https://greenvoyage2050.imo.org/wp-content/uploads/2021/01/third-imo-ghg-study-2014-executive-summary-and-final-report.pdf#page=319) | 识别渔船上实际使用的 R-404A 混合制冷剂。核实具体设备的制冷剂、实际装量及组成证据。 |
| epa-fugitive-refrigerants | method_factor | [美国环保署《制冷等设备直接逸散排放》，第 2.1.2 节，质量平衡，式 4](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P10196A2.txt) | 支持按气体品种核对库存和设备，分离实际回收及转出。无须采用缺省泄漏率或购入即泄漏假设。 |
| epa-vessel-exhaust-2022 | method_factor | [美国环保署《港口排放清单指南》，EPA-420-B-22-011，第 3.4–3.6、4.4–4.8 节](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1014J1S.TXT) | 区分船舶推进和辅助动力、发动机类别、负载及气态和颗粒物对燃料硫的响应。仅在源项类别及实际航次工况匹配时采用。 |
