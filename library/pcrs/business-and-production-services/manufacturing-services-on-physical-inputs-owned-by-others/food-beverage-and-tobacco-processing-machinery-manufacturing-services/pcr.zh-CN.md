---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.food-beverage-and-tobacco-processing-machinery-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 新制食品加工混合罐不锈钢螺旋总成代装服务

## 1. 范围与适用性

本 PCR 用于回顾性场址清单核算，适用于普通民用固态食品加工线上专用混合罐的新制不锈钢螺旋总成在设备之外开展的有偿装配。交付物是一个完整且可独立识别的机械螺旋总成，用于所指定罐体的混合作业。预制不锈钢轴及主要不锈钢螺旋叶片组件由客户实际提供，客户在发料前即拥有其所有权，并在车间验收及保管交还之前始终保有主要投入件及装成总成的所有权。装配方可供应订单列明的附属五金件。加工费须能与采购费或运输费分别识别。同一订单应证明全部上述条件，并标明场址及首次放行记录。

CPC 3.0 小类 88775 引用第 88 部的通用说明。该说明规定，外包制造在其他单位拥有的实物投入上进行，产出所有权不归服务提供方，服务价值以加工费计。ISIC 第 4 版类别 2825 将专用食品加工设备制造纳入对应活动。CPC 3.0 货物小类 44522 包括 44516 工业食品或饮料制备机械的未另分类零件。仅当订单和适配凭证证明完整总成专用于属于 44516 的设备时，才采用该零件分类依据。本服务是 88775 的较窄子集，实物总成另在保管台账中记载（`unsd-cpc3-food-machinery-services-2025`、`unsd-cpc3-food-machinery-parts-2025`、`unsd-isic4-food-machinery`）。

S&B 已完成的罐用螺旋总成案例记录了为食品行业单独新制、装配、检查并发运总成，以及由供应方另行采购附加五金件。确切食品用途、法律所有权、客户投入件的预制状态和加工费均尚未证实。RELY 另行提供食品设备件机械装配，并说明在报价中约定库存所有权及客户供料或寄售库存选项。Falcon 另行提供区别于独立螺旋叶片的完整总成，并说明实际接收客户供给的轴、管及报价事项。这些供应方案用于说明商业可行性及总成和独立部件的区别。三个来源对应不同业务，适用性须由研究订单及放行记录证明。公开资料未提供适用的前景量或默认范围（`sb-food-tank-auger-case`、`rely-assembly-ownership-faq`、`falcon-auger-assembly`）。

排除独立通用输送机、散装螺旋叶片、通用五金、便携泵、单列归类的电机及其内置型式、化工过程混合机及属于其他机械小类的零件，也排除装配方自营制造。其他食品设备、整罐或整线装配、食品制备、旧设备修理或改造、外部运输、现场安装和调试及后续使用均在范围之外。本方法用于依据已核实的车间记录开展生命周期清单核算，不提供制造参数或使用说明，也不作卫生、性能或安全声明。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.food-beverage-and-tobacco-processing-machinery-manufacturing-services |
| classification_refs | CPC 3.0 88775，专用于固态食品加工混合罐的新制完整不锈钢螺旋总成装配服务的较窄范围 |
| covered_products | 使用客户持有所有权的预制轴和主要叶片组件，在车间装配新制完整不锈钢混合螺旋总成并单独收费 |
| excluded_products | 通用输送机、独立五金、便携泵、电机、其他小类零件、整罐或整线、装配方自有货物、食品加工、再利用或修理、运输、现场作业和使用 |
| representative_product | 具有部件标识和版本、机械完整的螺旋总成，为属于 44516 的特定普通固态食品加工线的混合罐新制 |
| production_route | 保管接收、场址装配及归属的放行前返工、首次验收及车间保管交还 |
| market_state | 新制客户自有总成在车间首次验收并交还时完成的有偿服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成一个新制混合罐专用不锈钢螺旋总成的代装服务 |
| How much | 1 项已验收装配服务 |
| How well | 机械总成完整，满足指定罐体适配要求，与部件标识和版本一致，并有首次车间验收记录 |
| How long or cycle | 从接收保管到车间首次验收并交还的一个闭合周期 |
| reference_flow_link | `auger_assembly_service_out` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 新制食品加工混合罐不锈钢螺旋总成代装服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 客户与装配方角色; 同一订单和独立加工费; 螺旋轴、主要叶片组件及新制总成的连续所有权; 食品加工专用罐的适配、部件标识及版本; 车间、批组时段和批号或单件标识; 首次验收及保管交还; 返工及残余物责任 |

每个可唯一识别且首次满足车间交还条件的总成对应一个服务项。实物总成的实测净质量在保管台账中记录。质量、主要零件数量、计费工时和货币均不作为服务分母。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_first_handback` | 服务参考流 | 物品数量 | item | 仅统计有凭证的首次验收并在车间交还的完整总成，依据序列号或经签认、互不重叠的批次及放行数量去重。返工后首次合格的总成计一次。暂扣、拒收、重复以及运输或安装记录不计入数量。 |
| `measure_auger_net_mass` | 实物保管交还 | 质量 | kg | 关联同一放行标识。使用完整总成交接状态下的校准净重，排除运输箱及可拆运输支撑物。仅有毛重记录时，扣除同一批次及配置下实测的皮重。不得代用目录重量或按质量推算服务数量。 |
| `preserve_meter_units` | 归属的外购电力 | 能量 | kWh, MJ | 保存原始读数单位，核对电表重置、倍率及计量时段。仅在选择对应的能量表示时按 1 kWh = 3.6 MJ 换算，同一电量只记录一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在单独收费的合格订单下，车间实际接收已有明确标识且客户自有的预制螺旋轴和叶片组件并纳入保管 |
| starting_condition_role | 客户实物财产进入装配方的服务前景 |
| product_classification_scope | 普通固态食品加工机械合格混合罐专用的新制完整总成，在车间放行并交还 |
| recursive_input_rule | 将内部领用、暂扣和转序回溯至原批次并抵消。追溯边界之前的作业，不将其纳入本项服务前景。 |
| upstream_dataset_requirement | 在总成实物模型中仅链接一次客户自有投入件的制造。在服务中仅链接一次装配方供给的辅料和归属的残余物处理。添加服务前检查保管交换是否已自动链接上游负荷。 |
| disclosure | 声明场址、时期、订单和部件版本、所有权、收费、接收与放行、库存及质量平衡、电表归属、返还和废物去向凭证。 |

### 合格订单和首次交还

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_title_and_fee` | 专用性、所有权和商业范围 | 若同一订单表明客户在发料时拥有实际预制轴和主要叶片组件并在加工及交还期间拥有新制总成，记录独立加工费，将对应车间活动归为服务。若主要投入件或总成由装配方自营购入或销售，或客户只提供图纸、样品或附属五金件，排除该订单。 | `unsd-cpc3-food-machinery-services-2025`、`unsd-isic4-food-machinery`、`rely-assembly-ownership-faq` |
| `boundary_workshop_only` | 场址活动 | 纳入归属的接收和搬运、装配、首次放行前的车间返工和复检、车间交接所需的防护及残余物管理。排除客户预制件的前序制造、现场作业和后续使用。 | `sb-food-tank-auger-case`、`falcon-auger-assembly` |
| `boundary_first_handback` | 首次验收节点 | 若完整的新制总成通过约定车间验收且有匹配的保管放行记录，在该次车间交还时结束周期。任一记录缺失时暂不计入分母，待凭证补足。发票、无放行凭证的发运或后续现场检查本身均不能证明该节点。 | `unsd-cpc3-food-machinery-services-2025`、`sb-food-tank-auger-case` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `auger_workshop` | 螺旋总成的车间装配和首次交还 | required | 所有合格闭合场址批组 | 客户实物保管、有偿装配、归属的返工、验收和去向 | 1 item 参考流 |

其余观察到的每项交换按实际材料、能源载体或排放识别。依据已记录的责任边界纳入适用场址公用工程和残余物负荷。包装不纳入总成质量，并区分已证实无该交换与缺失或未测得的交换数据。

### 过程：螺旋总成的车间装配和首次交还（`auger_workshop`）

#### 输入

##### 产品流

###### 客户自有的预制不锈钢螺旋轴（`customer_shaft_in`）

记录实际收到的不锈钢螺旋轴，并关联客户批次、部件版本和保管证据。

- 选定流：客户自有的预制不锈钢螺旋轴
- 流属性/单位：质量 / kg
- 数量规则：归属于已闭合批组的接收螺旋轴净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`rely-assembly-ownership-faq`, `falcon-auger-assembly`

###### 客户自有的预制不锈钢螺旋叶片段（`customer_flight_in`）

按实际批次、部件版本和保管证据记录收到的主要螺旋叶片。

- 选定流：客户自有的预制不锈钢螺旋叶片段
- 流属性/单位：质量 / kg
- 数量规则：归属于同一批组的接收叶片段净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`rely-assembly-ownership-faq`, `falcon-auger-assembly`

###### 不锈钢螺栓（`provider_fastener_in`）

仅在订单可核实其实际使用时纳入由装配方供应的附属螺栓。其他配件按实际类型分别记录。

- 选定流：不锈钢螺栓
- 流属性/单位：质量 / kg
- 数量规则：实际领用螺栓的净质量扣除退回场内供料库存的质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`sb-food-tank-auger-case`

###### 电网电力（`grid_electricity_in`）

从供电计量及场内支路实测记录中归集实际用电，使作业时段与电表时段一致。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：直接计量用电量与根据物理依据归属的实测共享负荷份额之和。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-protocol-product-standard-2011`

###### 木质运输箱（`wood_crate_in`）

仅在合格订单于车间交接节点内实际供应并使用木箱时纳入。木箱质量不得计入总成净质量，保管交接另行记录。

- 选定流：木质运输箱
- 流属性/单位：质量 / kg
- 数量规则：归属于车间实际使用的木箱实测净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`sb-food-tank-auger-case`

###### 装配工序内焊接用氩气（`joining_argon_in`）

仅在实际预制轴和叶片装配采用焊接，且归属该连接工序的纯氩气供给有计量或对账证据时采用。混合气按实际供给身份记录。螺栓装配或供应商案例本身不能证明用气。

- 选定流：氩气
- 流属性/单位：质量 / kg
- 数量规则：实际送入本边界内焊接工序的归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_integral_joining`
- 来源：`niosh-stainless-joining-measurements`；`ghg-protocol-product-standard-2011`

###### 装配工序内连接所领用的不锈钢焊接填料（`stainless_filler_in`）

用于连接预制轴和叶片段或符合条件的首次放行前纠正作业所实际领用的填料，记录牌号及形态。自熔连接不使用填料。分别追溯熔敷金属、可用退料及有凭证的不可用弃料。

- 选定流：不锈钢焊接填料
- 流属性/单位：质量 / kg
- 数量规则：核对库存及可用退料后，归属该作业的填料实际净领用量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_integral_joining`
- 来源：`epa-welding-ap42`；`ghg-protocol-product-standard-2011`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 新制食品加工混合罐不锈钢螺旋总成代装服务（`auger_assembly_service_out`）

此定量参考是有凭证的首次验收装配服务，每个合格总成对应一项。

- 选定流：新制食品加工混合罐不锈钢螺旋总成代装服务
- 流属性/单位：物品数量 / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-food-machinery-services-2025`, `sb-food-tank-auger-case`

###### 已验收的不锈钢混合罐螺旋总成（`accepted_auger_custody_out`）

单独记录客户完整总成的实物交还，与服务项分别核算。本行记录保管交接。

- 选定流：已验收的不锈钢混合罐螺旋总成
- 流属性/单位：质量 / kg
- 数量规则：交接状态下排除运输防护物后的实测总成净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-food-machinery-services-2025`, `sb-food-tank-auger-case`

###### 未使用的预制不锈钢螺旋轴（`unused_shaft_return_out`）

仅在客户自有的未用螺旋轴实际离开车间且作为可用财产退回时记录此交接。

- 选定流：未使用的预制不锈钢螺旋轴
- 流属性/单位：质量 / kg
- 数量规则：已签收的未用螺旋轴退回交接净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`rely-assembly-ownership-faq`

###### 未使用的预制不锈钢螺旋叶片段（`unused_flight_return_out`）

仅在客户自有的未用螺旋叶片段实际离开车间且作为可用财产退回时记录此交接。

- 选定流：未使用的预制不锈钢螺旋叶片段
- 流属性/单位：质量 / kg
- 数量规则：已签收的未用叶片段退回交接净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`rely-assembly-ownership-faq`

##### 废物流

###### 单独收集的不锈钢边角料（`steel_offcut_waste_out`）

本交换仅记录实际废弃且有材质及去向凭证的不锈钢边角料。可回收性本身不能证实已回收。

- 选定流：单独收集的不锈钢边角料
- 流属性/单位：质量 / kg
- 数量规则：实际废物交接所对应的边角料实测净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-protocol-product-standard-2011`

###### 废弃的不锈钢螺旋总成（`intact_reject_waste_out`）

有材质组成和处理责任凭证且拒收总成以完整形态处置时记录本交换。交接前已拆解时，分别记录实际分离的各项废物。

- 选定流：废弃的不锈钢螺旋总成
- 流属性/单位：质量 / kg
- 数量规则：以完整形态交接的废弃总成实测净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`rely-assembly-ownership-faq`, `ghg-protocol-product-standard-2011`

###### 单独转出的不锈钢焊烟捕集固体（`captured_weld_fume_waste_out`）

适用于本边界内连接工序抽排设备收集的可识别焊烟固体，经称量并单独移交至有凭证的处理去向。共用捕集装置的固体须有可靠归属依据。残余若随旧滤材或其他混合废物一同转出，按实际转出物料计一次。库存与钢边角料单列。

- 选定流：捕集的不锈钢焊烟固体废物
- 流属性/单位：质量 / kg
- 数量规则：归属该批组的单独废物移交净实测质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_integral_joining`
- 来源：`niosh-stainless-joining-measurements`；`ghg-protocol-product-standard-2011`

##### 基本流

###### 装配工序内连接排至环境空气的颗粒态镍（`joining_particulate_nickel_air`）

仅用于组分监测证实本边界内不锈钢焊接在实际最终室外排口排放的颗粒态镍，按镍元素质量计。核对实际连接工艺、基材、实际使用的填料、抽排状态及采样颗粒组分。职业接触样品及实测捕集固体不计入该排放量。总镍结果不能识别特定镍化合物。

- 选定流：排至空气的颗粒态镍（以 Ni 计）
- 流属性/单位：质量 / kg
- 数量规则：最终排口经核实的归属颗粒态镍排放质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_integral_joining`
- 来源：`niosh-stainless-joining-measurements`；`ghg-protocol-product-standard-2011`

## 7. 分配与共产品处理

### 共享负荷与未成功装配

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_shared_loads` | 实测公用工程与共享车间活动 | 若活动已按本批组单独计量，直接归属实测量。对于共用实测量，依据可归属读数或经过匹配且有物理依据的负荷驱动因子，在包括无关订单在内的全部使用方中分配剩余份额。若上级电表已包含单独读数，先从上级量中扣除直接归属部分，再分配余量。披露未归属量和不确定性。费用或未验证的质量、时间比例均不能代替有因果依据的公用工程驱动因子。 | `ghg-protocol-product-standard-2011` |
| `allocation_rework_and_residuals` | 放行前返工和有凭证的废物去向 | 若范围内某次装配失败或首次验收前需要纠正，其归属活动、复检及实际废物留在分子。该总成此后首次合格时，在交还时计一次。尚未放行的拒收总成不计服务项。残余物返还继续使用时记录保管交接，被废弃时追溯实测量、接收方、责任及处理。回收处理及抵扣须由整体研究方法和凭证支持，并且只核算一次。 | `rely-assembly-ownership-faq`、`ghg-protocol-product-standard-2011` |
| `allocation_owner_article` | 配对的实物产出和服务 | 若客户保有总成所有权并收回，实物记入保管台账，加工负荷归属服务。链接至客户产品模型时，投入件制造和本服务各链接一次。实物交接本身不引入共产品分配。 | `unsd-cpc3-food-machinery-services-2025`、`ghg-protocol-product-standard-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_title` | `auger_workshop` | 适用性与所有权 | 合同、发料和费用凭证 | 订单、所有者及装配方、加工收费行、实物投入所有权和批号、产出连续所有权、专用罐和批准部件版本、生效日期 | 将签署条款和费用与实际发料的设备件、场址工单及放行记录匹配，证明交还前的法律所有权连续性。 | 记录 | 逐单及相关变更时 | 发料前至首次交还 | 合格合同下的实际车间 | 仅保留适用性凭证完整的订单 | 签署合同、费用行、保管收据及配置或适配关联凭证 |
| `cp_first_gate` | `auger_workshop` | 服务数量和实物放行 | 验收、拒收和交还台账 | 订单、部件版本、序列号或互不重叠的批次和数量、验收及放行时间、去向、保管交接签认 | 将首次车间验收与同一总成的实际交还关联，核查暂扣和既往装配记录，确认配置完整。 | item | 每次事件 | 闭合的合格订单批组 | 车间验收及保管交接节点 | 统计唯一的首次合格交还 | 受控放行和保管收据、批次互斥及事件履历 |
| `cp_material` | `auger_workshop` | 总成与保管质量 | 部件与材料出入台账及称重记录 | 部件版本、材质、所有者、批号、期初库存、接收、发料、放行、返还、废弃或其他去向、期末库存、毛重及皮重、秤具及时间 | 核对实际批号、库存和互斥去向。实际交接采用校准净重，或采用毛重扣除匹配的实测皮重。 | kg | 每次交接及批组两端 | 作业周期起止点须有对应期初和期末库存 | 同一车间及保管区域 | 按材料和批次记录接收、验收总成、退回和废弃 | 校准秤具或经验证的称重记录、皮重凭证及签认的材料记录 |
| `cp_electricity` | `auger_workshop` | 外购电力及共享负荷 | 电表、活动和分配台账 | 电表及上级表标识、时段起讫、读数、单位和倍率、场址及订单、共享使用方的负荷和时长、断点与重置 | 匹配活动和验收批组。追踪直接负荷，并对照上级计量和全部使用方核对共享份额总量。 | kWh, MJ | 足以区分归属活动的计量间隔 | 同一作业周期及有凭证的共享计量时段 | 已识别的车间电表和供电边界 | 汇总纳入订单的直接用电和分配后的共享电量 | 原始读数、已验证的负荷依据、份额和不确定性 |
| `cp_rework_fates` | `auger_workshop` | 返工、拒收、返还及废物 | 不符合项及接收方台账 | 单件或批号、原事件及纠正或拒收、活动量、放行状态、材料、重量、保管所有者、接收方及实际处理或退回授权 | 将重复活动关联原始标识。核对首次放行前的返工事件，分别将各去向关联到已核实放行、库存、签收的可用物返还或废物收据。 | 记录，kg | 每次事件及受影响批次 | 作业开始至首次交接节点或批组截止，有处理凭证时关联 | 匹配的车间及归属的接收方或处理方 | 仅汇总有证据的合格活动和互斥的实物去向 | 暂扣与复检履历、去向批准、重量及实际接收或处理凭证 |
| `cp_integral_joining` | `auger_workshop` | 边界内连接投入及控制后去向 | 工单、焊接、供给、捕集及排口记录 | 部件、实际工艺、基材、填料牌号及形态、气体身份和输送量、库存与退料、进入焊缝及弃置量、捕集和排口状态、单独转出废物重量及移交记录、镍质量或浓度和排气体积、颗粒组分、运行时段及检出限 | 将符合条件的连接或放行前纠正作业与实际记录及最终排口匹配。按相容的实物依据核对共用捕集装置或排口的全部使用活动。排除框架作业和上游预制。 | kg、气体原始体积单位或 mg/m3 和 m3 | 每次物料使用、单独转出及监测时段 | 匹配的批组及时间覆盖 | 装配工位、实际废物移交点及室外排口 | 每参考流 | 焊接记录、库存及校准记录、来源划分、化学及排放测量、处理收据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_service_count` | `auger_assembly_service_out` | 将已核实订单下唯一的完整首次验收并交还的总成计为 N，要求 N 大于零。归属的失败尝试留在清单，其总成仅在此后首次验收交还时计入 N。 | `cp_order_title`、`cp_first_gate`、`cp_rework_fates` | 首次验收服务项数 N | `unsd-cpc3-food-machinery-services-2025`、`sb-food-tank-auger-case` |
| `calc_mass_balance` | 进场保管、实际并入、库存和残余物 | 记录净重等于毛重减匹配皮重。按已识别材质和来源核对期初库存加外部接收量，与已验收总成中归属于该材料的净质量、未用返还、废弃、期末库存及其他有证据的外部去向之和。抵消内部转移。以独立称取的已验收总成净质量核对匹配的各材质贡献，并依据有凭证的场址计量允差报告差异。 | `cp_material`、`cp_first_gate`、`cp_rework_fates` | 核对后的实物净质量和披露差异 | `rely-assembly-ownership-faq`、`ghg-protocol-product-standard-2011` |
| `calc_electricity_per_service` | `grid_electricity_in` | 将可归属的直接电量和实测共享电量的已分配余额求和，再除以同一个正 N。保留电表原始计量单位，仅在用 MJ 表示同一结果时将 kWh 结果乘以 3.6。 | `cp_electricity`、`cp_first_gate`、`cp_rework_fates` | 每参考流电量 | `ghg-protocol-product-standard-2011` |
| `calc_integral_joining` | joining_argon_in、stainless_filler_in、captured_weld_fume_waste_out 与 joining_particulate_nickel_air | 实测净氩气输送质量，或按相容计量条件下核实的密度换算实测体积。填料净领用量为可归属期初库存加领用量，减期末库存和可用退料。区分单独实测的不可用弃料、熔敷金属与焊烟去向。按各自适用情况采用单独移交的捕集物净质量和独立实测的排口镍质量。用浓度时以相容的镍浓度乘以同一时段排气体积，将 mg 换算为 kg。保留镍组分及颗粒态计量依据，不与颗粒物总量或同一折镍质量重复相加。未监测时段和未检出情况单列。 | `cp_integral_joining`、`cp_rework_fates` | 按实际不同交换分列的归一化前归属质量，kg | `epa-welding-ap42`、`niosh-stainless-joining-measurements`、`ghg-protocol-product-standard-2011` |
| `calc_exchange_per_service` | 已归属的材料、实物交接、废物及直接排放 | 每项独立观察并归属的交换除以同一个正 N，保存其单位、材料身份、方向和去向。纳入放行前纠正负荷，库存、再使用及废弃的去向各自互斥。 | `cp_material`、`cp_first_gate`、`cp_rework_fates`、`cp_integral_joining` | 每参考流实测或推得的原子交换量 | `ghg-protocol-product-standard-2011`、`rely-assembly-ownership-faq` |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope_join` | 纳入批组 | 对同一新制总成关联实际专用适配、订单和版本、客户所有权、独立加工费及有保管交还的首次放行。 | 订单配置、签署合同、关联收费、保管和放行记录 |
| `dq_cohort_alignment` | 全部实测或推导量 | 按订单、场址和版本匹配用能活动、库存时点、事件和放行计数。明确尚未完成的在制品，将能单独划出的在制品清单量移出闭合批组，同时保留归属的失败装配活动。 | 批组对照表、有日期的库存及公用工程读数、首次放行台账和差异记录 |
| `dq_fate_and_completeness` | 残余物、未解决缺口和原生关联 | 区分确认未发生、尚未计量及去向未知。记录并评估未闭合差异或替代数据。建立原生关联前独立确认身份兼容性。 | 材料及接收方收据、计量和不确定性记录、数据集身份凭证 |

## 9. 校验规则

### 保管或车间凭证不完整

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_first_workshop_gate` | 适用性和批组身份 | 若所有权、实物发料、费用、适配或首次验收交还无法与同一可识别的新制总成匹配，标记适用性结论未定，暂不计入该总成对应的参考数量。若证据证实总成由装配方拥有，或属于旧设备修理或仅在现场提供的服务，判定不适用。 | `unsd-cpc3-food-machinery-services-2025`、`unsd-cpc3-food-machinery-parts-2025`、`rely-assembly-ownership-faq` |
| `validate_count_and_mass` | 参考流与实物保管 | 核验参考流为 1 item，且只关联服务行。根据去重的首次验收交还独立重建 N，并核对同组订单的实物实测净质量。质量差异超出有凭证的允差或分子和分母批组不一致时，标记相关清单校验不完整。 | `sb-food-tank-auger-case`、`ghg-protocol-product-standard-2011` |
| `validate_utility_and_fates` | 归属与完整性 | 核对电表时段划分与分配凭证，为每项残余物匹配唯一且有凭证的去向。关键公用工程支路、库存移动或处置去向无法解决时，披露缺失且不判定完整。读数缺失不能作为零量，出售废料或技术上可回收都不能证明处理抵扣。 | `ghg-protocol-product-standard-2011`、`rely-assembly-ownership-faq` |
| `validate_coverage` | 缺失或相互矛盾的凭证 | 提交凭证缺失或矛盾时，区分适用性未通过与订单适用但清单量缺失。记录已执行和跳过的校验及其凭证或理由。 | `ghg-protocol-product-standard-2011` |
| `validate_links` | 下游关联 | 保留服务和实物保管各自的身份。关联前验证与原生交换的兼容性，并核查客户产品模型是否重复计入投入或处理负荷。场址数量须依据本地凭证。 | `unsd-cpc3-food-machinery-services-2025`、`ghg-protocol-product-standard-2011` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一个首次验收的专用螺旋总成对应的场址特定回顾性车间装配服务前景 |
| downstream_use | 仅一次关联匹配的客户实物总成及批组，并单独纳入客户材料上游生产和交还后阶段 |
| allowed_use | 合格代装加工清单，以及专用部件、节点、所有权和场址范围一致的比较 |
| excluded_use | 完整螺旋总成或罐体足迹、自营销售、通用输送机、现场作业、设备使用和任何技术、安全或法规声明 |
| required_metadata | 专用适配和版本、订单和加工费、连续所有权、实物发料、场址、时段、唯一验收和放行、库存和质量平衡、公用工程实测划分及残余物责任 |
| required_quality_disclosure | 范围和订单凭证、未解决的原生身份、未计量交换及确证未发生事项、电表及质量不确定性、实际废物去向或其不确定性 |
| update_trigger | 所有权或收费、专用适配或规格、投入预制状态或材质、边界或交接节点、场址公用工程归属或处理责任发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-food-machinery-services-2025` | official_guidance | [联合国统计司 CPC 3.0 解释性说明，2025 年 6 月 30 日，第 473 和 483 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=483) | 第 88 部的所有权和收费条件及小类 88775 |
| `unsd-cpc3-food-machinery-parts-2025` | official_guidance | [联合国统计司 CPC 3.0 分类结构，2025 年 6 月 30 日，小类 44516 和 44522](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Structure_30Jun2025.csv) | 实物保管物和主机的专用货物范围，与服务产出分别处理 |
| `unsd-isic4-food-machinery` | official_guidance | [联合国统计司 ISIC 第 4 版类别 2825 解释性说明](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2825) | 食品加工机械制造活动及行业排除项 |
| `sb-food-tank-auger-case` | literature | [S&B Metal Products 食品行业不锈钢罐用螺旋总成案例](https://www.sbmetal.com/case-studies/custom-metal-fabrication-of-a-stainless-steel-tank-auger-assembly-for-the-food-industry/) | 已完成的车间装配、检查及发运，及附属五金的独立采购。确切用途、主要投入件所有权和收费未核实。 |
| `rely-assembly-ownership-faq` | literature | [RELY Contract Manufacturing 常见问题，第 8、13 和 14 问](https://relycm.com/frequently-asked-questions/) | 另一商业来源对装配报价、寄售及库存所有权、食品设备件装配的说明。未证明具体螺旋总成交付或法律所有权链。 |
| `falcon-auger-assembly` | literature | [Falcon Industries 定制螺旋件制造和装配](https://falconindustries.com/products/screw-auger-flights/) | 另一供应方案提供完整总成、接收客户实际供应的轴或管并报价。通用螺旋件供应方案不能证明本研究的专用适配、所有权或收费。 |
| `epa-welding-ap42` | official_guidance | [美国环保署 AP-42 第 12.19 节《电弧焊》](https://www.epa.gov/sites/default/files/2020-11/documents/c12s19.pdf) | 第 12.19.1–2 节区分有无单独供给填料的连接及按工艺区分的排放。表中因子不可套用于工艺条件不明的钨极气体保护焊。 |
| `niosh-stainless-joining-measurements` | literature | [不锈钢制造设施的个体与区域接触监测研究](https://stacks.cdc.gov/view/cdc/249293/cdc_249293_DS1.pdf#page=7) | 实际钨极气体保护焊班组的氩气用例及颗粒态金属监测，包括镍。此处个体和区域监测属于职业接触证据，不能提供室外排放率。 |
| `ghg-protocol-product-standard-2011` | standard | [温室气体核算体系《产品生命周期核算与报告标准》，第 8 和 9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 原始记录、避免重复分配及根据因果物理依据划分负荷 |
