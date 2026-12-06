---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-electrical-machinery-and-apparatus-n-e-c
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 故障工业交流电动机定子绕组车间重绕服务

## 1. 范围与适用性

本 PCR 用于编制可识别、有偿车间维修的清单。维修对象为客户所有、因有记录的定子绕组故障而停用的常规工业交流电动机。维修通过更换故障绕组恢复电动机原有用途，保留原定子铁芯及原机身份。电动机由车间保管期间，所有权仍归客户。以工单、按合同约定口径通过核验的记录、原序列号电动机回归客户保管的交接记录及维修付款凭据确认该项服务。合同维修从属的等效换件可以纳入，须逐项列明，并有证据证明原有用途和保留铁芯的范围。［来源：`lakeland-motor-itb`；`lakeland-motor-award`］

联合国解释注释将电动机重绕明确纳入较宽的子类。限定为故障绕组、保留原铁芯及原机的车间重绕，适用较窄映射关系。莱克兰市批准的采购将重绕与翻修分别报价，并要求带有序列号的收件凭据随原机返还。波特兰和弗林特的采购文件支持采用分项维修及核验记录。服务商的一手完工案例证实，客户的故障电动机可经重绕返还，维修也可能使用客户提供的材料。案例中较宽的机械维修或专用设备作业无法证明符合本方法，亦无法量化其前景负担。［来源：`unsd-cpc3-87152`；`lakeland-motor-itb`；`lakeland-motor-award`；`portland-motor-rfp`；`flint-motor-itb`；`mandc-stator-repair`；`sulzer-motor-repair`］

排除预防性重绕、仅翻修或维修轴承、仅诊断、独立测试、直流电动机、发电机、变压器、需专项认证的设备、转子重绕、更换铁芯或整机、重新设计、额定性能或能效升级、新电动机或定子制造、零件销售、独立废料回收、客户现场拆卸或复装及后续运行。捆绑工单仅在可单独识别适用维修和可归属负担，且保留原铁芯的修复是独立验收的服务时适用。作为维修组成部分的核验纳入边界，环境核算采用其结果及约定核验口径的标识。工程规格、绕组参数和测试方法不属于本 PCR。［来源：`unsd-cpc3-87152`；`lakeland-motor-itb`；`flint-motor-itb`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-electrical-machinery-and-apparatus-n-e-c |
| classification_refs | CPC 3.0 87152（较窄） |
| covered_products | 对可识别、客户所有的故障常规工业交流电动机保留原定子铁芯进行有偿车间重绕，完成首次约定核验并通过，获授权返还原机 |
| excluded_products | 预防性或无关保养、独立测试、需专项认证的设备、转子重绕、铁芯或整机替换、性能升级、制造、安装、运行及独立回收 |
| representative_product | 一项经付费并验收的常规工业交流感应电动机车间维修，故障定位于定子绕组并保留原铁芯 |
| production_route | 服务方收运接管或车间收件 → 确认维修范围及可归属物料和公用工程用量 → 记录核验通过 → 获授权返还原机 |
| market_state | 已验收并付款的车间维修服务，客户始终拥有电动机 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对一台可识别、客户所有且定子绕组发生故障的常规工业交流电动机，保留原铁芯重绕并恢复原有用途 |
| How much | 每台已识别电动机对应一项已验收并付费的维修服务 |
| How well | 核对原机序列号或可追溯资产键以及原铁芯保留证明。须具有完工记录、按约定口径首次通过核验的记录、获授权返还凭据和实际付款凭据。 |
| How long or cycle | 一个根工单，自服务方首次接管至返还验收。验收前的关联尝试全部纳入；可归属残余物跟踪至首次有凭据的移交，即使移交发生在验收之后。 |
| reference_flow_link | `accepted_motor_rewind` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一台故障工业交流电动机经付费并验收的定子绕组车间重绕服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 去标识序列号及根工单键；常规交流电动机系列及申报用途类别；收件故障类型、保留原定子铁芯及原用途的记录；接收与返还的交接边界、日期和场址；约定核验口径的标识、结果及出具方；返还验收及服务付款凭据；重复作业、物流及分包范围；比较队列、观察期、可归属的公用工程和材料、废物去向及数据缺口 |

单数 `item` 是原生物品计数的标准化标记。客户电动机实物进出保管边界均以同一资产键记入保管台账。电动机沿用原有身份，不计入采购材料、电动机生产或服务产出计数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_accepted_motor_service` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 首次通过符合约定的核验后，在返还验收时按每组符合条件的资产及根工单计一次。同一根工单装用多个线圈、开具多张发票或多次返工及核验均不增加产出。以验收数量作为前景分母。 |
| `meters_by_phase` | repair_electricity, verification_electricity | 能量 | kWh | 按工单阶段采用分表实测用电或由实测总量分摊的用电，保留电表和区间标识。以记录的 MJ 除以 3.6 得到 kWh；仅凭电动机铭牌数值或持续时间不足以推算电量。 |
| `weighed_net_material` | winding_copper_wire, polyester_resin, removed_insulated_copper, copper_wire_offcuts, cured_polyester_residue | 质量 | kg | 采用扣除包装和容器皮重的净质量。区分供料、未用退料、装用量、退还客户的物料及废弃物。带绝缘层的废料按实际称量口径记录；若申报其中金属质量，需有成分证据或分离后称量。 |
| `carrier_mass_distance` | inbound_road_freight, outbound_road_freight | 质量距离 | tkm | 每一纳入路段的归属装载吨数乘以有凭据的公路公里数。货件总质量包含运输包装，并与承运数据的参考基准核对。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 可识别、客户所有的故障常规工业交流电动机，凭适用的付费维修工单或事后关联该工单的收件记录，由服务方接管。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 保留原铁芯的车间定子绕组重绕修复，包含有记录的核验及原机返还验收 |
| recursive_input_rule | 记录电动机保管及原配置，原机制造和既往使用不纳入递归建模。按实际耗用量关联新换材料，不区分供料方。各分包阶段通过完整的关联数据集或可归属的直接活动记录计入一次。 |
| upstream_dataset_requirement | 按确证的计量电源、耗用材料与包装、边界内货运以及首次移交后的废物运输和处理关联兼容的供应过程。披露不兼容或缺失的链接及各废物流的接收点。 |
| disclosure | 申报边界地点和期间、服务与资产的适用条件、队列及验收规则、纳入的外部作业与运输、分配驱动量、未解决的电量份额、偏离路线的情况及各残余物流的处理边界和实证去向。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `custody_and_terminal_gate` | motor_rewind | 纳入责任有据的服务方公路运输、收件、维修相关检查、实际故障修复及辅助资源耗用、约定核验、返还包装和获授权验收。客户自行运输时，以车间收件和客户提取分别为接管和返还边界，并披露排除的路段。 | lakeland-motor-itb; portland-motor-rfp; mandc-stator-repair |
| `same_job_and_subcontract` | motor_rewind | 将成功返还验收前的重复作业、耗材和零件、核验及运输归入同一根工单。各分包事件须关联明确场址及记录时段。若关联过程已经覆盖材料、公用工程、废物或运输，关联计入一次，并从直接前景数量中去除重叠量。 | lakeland-motor-itb; sulzer-motor-repair; ghgp-product-allocation |
| `physical_fates` | motor_rewind | 对可归属的物料纳入场内分拣、储存和管理，直至首次有凭据的移交。下游废物运输和处理关联独立活动。返还客户的残余物作为保管移交追踪，披露去向及证据覆盖率。按实际成分和移交凭据确定废弃物流，数量或去向未解决时保留为缺口。 | ghgp-product-allocation |
| `separate_service_and_use` | motor_rewind | 排除原电动机制造、以往及后续使用、被驱动设备、现场拆卸或安装和独立认证。另有记录的更换、升级或独立活动归入本画像以外。维修及其组成部分的核验合计为一项服务。 | unsd-cpc3-87152; lakeland-motor-itb; flint-motor-itb |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| motor_rewind | 工业交流电动机重绕及返还验收 | required | 已付费的适用车间维修，并有保留原铁芯修复、核验通过及原机返还验收凭据 | foreground_production | 每参考流 |

### 过程：工业交流电动机重绕及返还验收（`motor_rewind`）

按根工单关联收件与保管、车间作业、核验、返还及残余物流记录。下列原子交换在实物或服务与其定义相符时使用。对其他每项有证据的输入或输出分别增设独立清单行，包括实际绝缘材料、附属等效换件、气体燃料或供热、水、包装、液态废物以及分物质计量且明确接收介质的直接排放。有证据的缺失才支持零值。证据未知时保留缺口。第 8 节台账提供活动数据证据，正式交换级关联须先核实流身份。

#### 输入

##### 产品流

###### 进厂公路货运（`inbound_road_freight`）

该货运输入记录服务方保管边界内的客户故障资产公路收运。

- 选定流：服务方负责的故障电动机公路货运
- 流属性/单位：质量距离 / tkm
- 数量规则：对服务方保管范围内的进厂及中转公路段，采用运单货件总质量和有凭据里程。每段仅计一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：lakeland-motor-itb

###### 车间维修用电（`repair_electricity`）

该输入覆盖在维修场址完成作业的实测和可归属电网电力。

- 选定流：供应维修车间的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：采用工单分表用电，加上可归属的收件、故障修复及车间共用电量，排除核验专用计量通道。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：ghgp-product-allocation

###### 约定核验用电（`verification_electricity`）

该输入记录约定核验在实际核验场址消耗的计量电力。

- 选定流：供应核验场址的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按实测区间归集边界内的核验用电，包括重试，并核对跨阶段和分包重复量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：lakeland-motor-itb; ghgp-product-allocation

###### 替换用绕组铜线（`winding_copper_wire`）

工单领料台账确认使用的未用过绝缘铜线作为该输入。

- 选定流：漆包铜绕组线
- 流属性/单位：质量 / kg
- 数量规则：净领用质量减实测未用退料，包含可归属返工。若供应成品替换线圈，单列线圈作为输入，避免重复计入其中绕组线。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：lakeland-motor-itb; sulzer-motor-repair

###### 绕组用绝缘树脂（`polyester_resin`）

工单领料凭据能识别该配方且实际耗用上述绝缘树脂时，采用此输入。

- 选定流：聚酯电绝缘树脂
- 流属性/单位：质量 / kg
- 数量规则：采用已核实聚酯配方的净用量。分别记录退库、保留及有凭据的残余量；其他配方另列。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：lakeland-motor-itb

###### Nomex 410 型芳纶纸槽衬（`nomex_410_slot_liner`）

仅在实际重绕使用单独领用的单一材料 Nomex 410 型槽衬时采用。核对保留定子工单、槽衬图样或制备记录、制件厚度、供应方牌号、批次及库存凭证。层压材料或其他牌号分别处理。到货线圈总成已含的槽衬不再单独计入。将实物领用量与装用量、单独识别的裁切边角料及未用库存或退料核对。

- 选定流：Nomex 410 型芳纶纸槽衬
- 流属性/单位：质量 / kg
- 数量规则：有据的合格领用质量扣减未用退料及结转库存后除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`dupont-nomex-rotating-equipment`

###### 返还公路货运（`outbound_road_freight`）

该货运输入记录核验通过并验收的原机由服务方按合同返还的运输路段。

- 选定流：服务方负责的维修后原电动机公路货运
- 流属性/单位：质量距离 / tkm
- 数量规则：累加服务方负责的返还及重复路段的货件总质量吨公里，保留原机返还凭据。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：lakeland-motor-itb

#### 输出

##### 产品流

###### 已付款且验收的维修（`accepted_motor_rewind`）

参考产出为原机故障修复服务。在获授权返还时计数，并须有对应服务付款凭据。

- 选定流：一台故障工业交流电动机经付费并验收的定子绕组车间重绕服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：unsd-cpc3-87152; lakeland-motor-itb; lakeland-motor-award

##### 废物流

###### 拆下并废弃的绕组（`removed_insulated_copper`）

该废物产出为按有凭据的废物移交路线废弃的原带绝缘铜绕组。

- 选定流：废弃的带绝缘层电动机铜绕组
- 流属性/单位：质量 / kg
- 数量规则：按移交和接收路线采用废弃带绝缘绕组的净称量质量。仅依据凭据记录回收金属品级；有记录的客户退料及单独确认的非废弃物料产出不计入此行。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：ghgp-product-allocation

###### 废弃的新绕组线边角料（`copper_wire_offcuts`）

该废物产出为维修工单领用的绕组材料中形成并废弃的新线边角料部分。

- 选定流：废弃的漆包铜绕组线边角料
- 流属性/单位：质量 / kg
- 数量规则：采用单独称量的新漆包线废边角料质量，与领料和接收凭据配对。与拆下的原绕组及完整退库料分别记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：ghgp-product-allocation

###### 废弃的固化绝缘树脂（`cured_polyester_residue`）

此废物产出适用于有别于其他废弃物并独立识别和称量的固化聚酯残余物。

- 选定流：废弃的固化聚酯电绝缘树脂
- 流属性/单位：质量 / kg
- 数量规则：若废弃可单独识别的固化聚酯残余物，采用实测净质量。未固化液体及附着于混合材料的树脂按证据分别建模。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：lakeland-motor-itb; ghgp-product-allocation

###### 废 Nomex 410 型芳纶纸槽衬（`discarded_nomex_410_slot_liner`）

仅在 410 型槽衬实际废弃且单独识别时采用。台账区分原有拆下槽衬与新料裁切边角料。原槽衬须有针对该电机的物料身份证据。混合绕组废物、粘附树脂的废料或复合槽衬材料按其实际实物流另列。保留皮重及实际废物接收凭据。业主退回物和暂存物按实际保管状态记录。

- 选定流：废 Nomex 410 型芳纶纸槽衬
- 流属性/单位：质量 / kg
- 数量规则：经核实且实际独立转出的废弃净质量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`dupont-nomex-rotating-equipment`; `easa-aemt-retained-core-2021`; `ghgp-product-allocation`

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_before_shared` | motor_rewind | 优先归属直接读数和工单专属用量。剩余计量池按区间匹配的物理驱动量分摊，例如实测负荷乘以观测运行时长。考虑共享总量涉及的各方，包括失败、未结及范围外工单。用直接、分配、范围外及未解决份额与实测总量核对，并披露有记录的待机负荷处理。 | ghgp-product-allocation |
| `failed_orders` | motor_rewind | 返还验收前的重试归入根工单。最终拒收、撤单、未验收返还和未结工单及其用量、去向单列维修尝试账，各自的直接负担留在该账。将比例和负担与验收工单结果共同披露，以显示验收筛选范围。后续重复服务须有独立符合要求的新故障和根工单方可增加一项；首次返还后的同故障返修另作质保跟踪，不增加计数。 | lakeland-motor-itb; ghgp-product-allocation |
| `residual_fate_and_credit` | removed_insulated_copper, copper_wire_offcuts, cured_polyester_residue | 按凭据将各部分一次归入客户退料、回收、处理或贮存和去向未明。以接收凭据及所有权确定实物流性质；仅有废料收入不足以确认非废弃共产品。若凭据证明存在独立非废弃物料产出，披露品级、所有者、市场交接及按研究分配规则划分共享负担的方法，作为单独标识的情景。保留实测前景数量，另列收入、避免新机或替代原生铜的情景。 | ghgp-product-allocation |
| `consolidated_transit` | inbound_road_freight, outbound_road_freight | 优先采用对应货件的承运活动数据。共载运输时，将各货件质量和距离基准与运单核对，并采用实测或有证据的运力驱动量对剩余车辆活动分配一次。仅在具有凭据且关联承运因子尚未包含时计入空驶。 | lakeland-motor-itb; ghgp-product-allocation |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job | motor_rewind | 服务计数及保管 | 工单、财务和保管台账 | 资产键、原机序列号、客户所有权、类别和用途、故障记录、原铁芯确认、合同范围、核验日期和约定口径标识、结果状态、获授权返还、已结清收费凭据 | 匹配有签字或等效可追溯的工单、收件及返还记录、核验报告索引、验收和已核对的付款。共享去标识键及结果字段。 | item | 每次收件、尝试、核验及返还时，付款和队列结算时更新 | 按报告期间内返还验收日期纳入；追溯此前关联事件，核对未结、拒收及返还后质保记录 | 车间、核验场址、原所有者及获授权交接边界 | 每个贯通验收及付款的适用资产和根工单组合计一项；范围外、未结和失败状态单列。 | 签字或等效收据，以及留存的资产、范围、核验通过、保管及付款凭据 |
| cp_meter | motor_rewind | 车间及核验用电 | 分表和用能台账 | 场址、电表、区间、阶段、工单、读数、单位、设备运行时长、实测负荷、计量池及缺失份额 | 将区间读数关联工单活动日志。优先采用直接分表读数，其余共享数量与母表核对且不重叠。 把范围内实际拆除、清理、浸渍和固化时段与相应设备及计量记录匹配。核实电热或燃料供热的实际能源及供应方作业覆盖范围。 | kWh | 各计量区间、工单阶段及核验尝试 | 验收队列的全部关联活动，以及共享计量区间的全部用能方 | 维修及核验场址，包括提供可分数据的纳入分包方 | 分场址和阶段合计直接量及分摊量，保留未分配量和用能情境。 | 校准表计或公用事业记录、负荷与活动来源、计量总量及核对 |
| cp_material | motor_rewind | 替换材料及库存 | 领料和质量台账 | 根工单、存货编号、配方、供应商或业主来源、单位、净领用量、退料、保留量、分类边角料和其他损失量 | 用校准称量或可追溯的对应物件质量，将领料、未用退料与工单实际使用核对。区分供应商组装的成品线圈及其组分。 单独领用的槽衬须保留实际牌号、层压或单材形态、尺寸或厚度、批次、净领用及未用退库记录。将留在设备内的槽衬及有据的新料裁切边角料关联工单。单独领用的浸渍材料或清洗剂应核实实际供货品及配方文件。 | 各交换使用 kg 或 item | 每次领用、耗用、复用和退库 | 所有关联车间事件，包括验收前重复作业 | 车间和纳入的分包方 | 同一材料净用量等于领用量减未用退料，追踪装用和返工耗用份额及各材料平衡差。 | 来源库存资料、称量和皮重证据、工单与物料记录及签字或等效核对凭据 |
| cp_freight | motor_rewind | 保管责任内运输 | 路段台账 | 路段键、阶段、起讫点、保管责任、货件总质量、有证据的公路里程、承运数据覆盖范围和分配驱动量 | 将称量或承运记录与运单及保管交接匹配。去除纳入承运过程重复项，另列排除的客户自运路段。 | tkm | 每次公路运输及重复运输 | 从首次纳入保管运输至返还验收，包括纳入的中转路段 | 服务方负责的公路段和收发点 | 按方向汇总不同纳入路段的归属质量距离。 | 匹配货件凭据、路线基准、服务方责任记录和共载核对 |
| cp_residue | motor_rewind | 拆下物、废物和排放 | 称量、库存、发运和排放台账 | 工单键、物料或具名排放物质及介质、皮重、净量、阶段、贮存状态、废物属性、接收者及去向、移交日期、方法及不确定性 | 将原机拆下物和领料记录与分流、称量单、客户退料、库存复用或接收凭据配对。排放采用可归属监测或有依据的物料平衡，保留无法说明的损失。 将单独识别的原槽衬、干净边角料及实际产生的废介质或截留残余物关联独立核实的保管或处置记录。对可能的直接释放保留实际设备或排口、工单及阶段、物质、监测基准及实际接收环境介质。适用时记录有据的燃料燃烧贡献。将排放控制、截留及其他去向与最终释放分开记录。 | 各物料或物质以 kg 计 | 每次拆卸、移交或监测区间 | 各物流至首次有凭据的移交，包括返还验收之后 | 维修及核验场址和首个接收方 | 按实物流核算，区分新线边角料、原绕组和回收铜，区分移交质量及后续按成分申报的数据。 | 工单或核对后的混合废物记录、称量单、接收或客户回执、实测或有据的排放资料 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| accepted_count | accepted_motor_rewind | N 为有符合范围的故障及原铁芯证明、首次核验通过、原机返还验收和付费凭据的不同资产及根工单组合数。N 必须大于零。 | cp_job | N 项已验收服务 | unsd-cpc3-87152; lakeland-motor-itb |
| job_energy | repair_electricity, verification_electricity | 每个区间的工单用电等于直接用电，加上不重复的可分配共享电量乘以工单驱动量除以驱动量总和。无有据的正驱动量时保留未解决份额。将直接、已分配、排除及未解决电量与电表总量核对。 | cp_meter; cp_job | 工单及阶段的可归属 kWh | ghgp-product-allocation |
| material_reconciliation | motor_rewind | 对每种领用材料，将净领用量减未用退料，与同一口径下的保留量、有凭据的移交量、损失或排放核对。拆下原绕组与新料分别平衡。保留差额及测量不确定性。 | cp_material; cp_residue; cp_job | 分物料和凭据去向的净数量 | ghgp-product-allocation |
| freight_work | inbound_road_freight, outbound_road_freight | 各纳入路段的归属货件总吨数与有证据的路段公路公里数相乘后求和，按保管和承运过程覆盖范围核对已计路段。 | cp_freight; cp_job | 分方向归属吨公里 | lakeland-motor-itb; ghgp-product-allocation |
| measure_rewind_phase_releases | 按物质及接收环境介质划分的实际重绕阶段释放 | 范围内拆除、清理、浸渍或固化存在工艺释放时，采用相容的释放质量实测量，或将适用的具体物质因子乘以匹配的实际活动量。适用排口方法可在同一温度、压力及含湿基准下以污染物质量浓度乘体积流量并按实际时段积分。仅在组分质量、转化及去向覆盖有据时使用物料平衡。截留介质或液体列入物料去向台账。证实设备以燃料供热时，以实际燃烧量及源专属因子或实测质量核算燃烧释放。合并排口实测量只计一次，各源贡献仅在有证据时拆分。区分工序废气、燃料燃烧及关联承运活动。未核实量值及身份保留为缺口，包括尚未识别的树脂、旧绕组或槽衬损失。 | cp_meter；cp_material；cp_residue；实际工序、物质、环境介质及接收路径 | 除以 N 前按识别物质列示的可归属释放质量，单位 kg | easa-aemt-retained-core-2021; epa-stationary-sampling-2023; ipcc-stationary-combustion; ghgp-product-allocation |
| per_service_quantity | motor_rewind | 各交换汇总验收队列的直接及分摊前景数量，保留关联的验收前尝试和可归属的首次残余物移交。按交换原单位除以 N。未形成验收服务的尝试保留在单列披露的尝试账。 | accepted_count; cp_job; cp_meter; cp_material; cp_freight; cp_residue | 各交换每参考流的数量 | ghgp-product-allocation |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_same_asset | cp_job | 保留原故障、客户所有权、原机身份和铁芯保留、维修完工并付费、约定核验结果及获授权返还验收相互关联的签字或等效证明。仅有报价或发票、无核对后付款凭据时不符合要求。 | 工单、序列号或映射资产键、核验记录标识、交接和财务凭据 |
| dq_cohort | motor_rewind | 报告起止日期、验收、失败、未结及排除数量、报告期前关联活动、质保追踪范围、申报用途或配置类别及单列的未验收活动负担。对有实质差异的电动机类别、服务边界或场址路线分层。 | 状态核对表、工单事件键和适用范围 |
| dq_environment | cp_meter, cp_material, cp_freight, cp_residue | 报告地区、实测、分摊和缺失覆盖量、差异显著的供应及承运条件和不确定性。公开记录不足以给出场址负担强度的量化范围。仅对有证据不存在的量取零。 | 场址及承运台账、称量计量核验和去向凭据 |
| dq_source_integrity | motor_rewind | 说明直接阶段与关联背景阶段、各链接的兼容计量基准以及提供方已覆盖的同范围负担。共享数据使用受控合同及序列号标识。 | 来源和供应过程覆盖关系、去标识关联及记录可追溯性 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_route` | motor_rewind | 无法证实电动机、初始故障、原铁芯、原用途或付费维修时，判为不适用。标示无法分离的更广范围作业及独立测试。 | unsd-cpc3-87152; lakeland-motor-itb; portland-motor-rfp |
| `validate_accepted_service` | accepted_motor_rewind | 要求唯一关联产品输出为 1 项，并具有兼容的参考流支持。匹配从收件至验收的资产和根工单、通过的核验及已结清收费凭据。未验收和重复记录不增加验收数量。 | lakeland-motor-itb; lakeland-motor-award; flint-motor-itb |
| `validate_metrology` | motor_rewind | 要求有限非负数量、各自单位一致和正的验收分母。核对各阶段、共享计量池的全部受益工单、实测总量，并确保每一纳入公路路段或分包事件计一次。保留证据缺失和不确定性，不能填零或用铭牌值代替用电量。 | ghgp-product-allocation |
| `validate_residuals` | motor_rewind | 分别按各自口径核对领用料和拆下物，声明有称量不确定性依据的差额容限。核实各部分的唯一实证去向、处理覆盖、成分声明和独立非废弃产出。标示无证据的铜抵扣或把客户退料重复算作废物与保管移交的处理。 | ghgp-product-allocation |
| `validate_liner_and_releases` | 用于重绕的实际绝缘材料、去向及阶段排放 | 单列的槽衬质量须有实际牌号与形态、经核实的领用或接收及首次有据去向。将每项报告的排放量匹配实际工单阶段、物质、控制边界及接收环境介质。核对共用排放时段及分包活动数据，每项交换只计一次。披露无证据支持的配方、排放或去向。 | dupont-nomex-rotating-equipment; easa-aemt-retained-core-2021; ghgp-product-allocation |
| `validate_dataset_linkage` | motor_rewind | 对数据集关联所需的服务流身份缺失、物料未识别或供应过程单位不兼容予以标示。采用不完整覆盖范围进行审查或比较时，必须披露局限及受影响交换。 | ghgp-product-allocation |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 每项已验收且付费的保留原铁芯车间定子重绕服务的前景单元过程 |
| downstream_use | 作为单独定义的电动机生命周期研究的维修阶段输入，或用于匹配的车间维修队列比较 |
| allowed_use | 对申报电动机类别、用途、边界、场址及观测的付费验收队列开展归因型环境清单核算 |
| excluded_use | 新机或升级的代理、通用保养、技术性能认证、寿命预测以及避免新电动机或铜生产的声明 |
| required_metadata | 参考流必需限定信息、观察日期及场址、事件关联、车间和分包方核算、公用工程与材料单位、货运边界及残余物接收覆盖 |
| required_quality_disclosure | 直接及分配负担、匹配工单及关联阶段覆盖、范围外及未匹配记录、未验收与质保结果、质量不确定性和缺失数量、提供方或去向缺口、数据集身份状态 |
| update_trigger | 适用类别、付费验收或保管路线、纳入核验和车间边界、实际公用工程和物料数据、残余物去向或流身份发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87152 | official_guidance | [联合国统计司《CPC 3.0 解释注释》第 468 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=468) | 子类 87152 明确纳入电动机重绕，本 PCR 局限于保留原铁芯的较窄服务。 |
| lakeland-motor-award | official_guidance | [莱克兰市委员会 2024 年 1 月 16 日会议纪要，第 17–19 页](https://www.lakelandgov.net/portals/CityClerk/City%20Commission/Agendas/2024/02-05-24/Minutes%20-%20Commission%20Jan%2012-16%202024.pdf) | 委员会批准公用事业电动机重绕和翻修分别报价的采购。该证据对应签约授权，未列出已付费完工的单台电动机工单。 |
| lakeland-motor-itb | official_guidance | [莱克兰市议程项 VIII-C-4，招标 2023-ITB-176，第 3.1–3.4 和 3.6–3.7 节](https://www.lakelandgov.net/portals/CityClerk/City%20Commission/Agendas/2024/01-16-24/VIII-C-4%20-%20JohnMaderAgmtMemo.pdf) | 重绕单列报价和范围，所有者原机收运、关联序列号的收件及返还、承包商材料与有记录的结果。 |
| portland-motor-rfp | official_guidance | [田纳西州波特兰市《污水泵和电动机维护服务征求建议书》，2024 年 4 月，第 14 页](https://cityofportlandtn.gov/DocumentCenter/View/896) | 关于开票零件、人工及设备标识的一手采购文件，作为记录要求的证据。 |
| flint-motor-itb | official_guidance | [弗林特市 P26-543 电动机维护招标，2026 年 5 月，PDF 第 22–23、27 页](https://www.cityofflint.com/wp-content/uploads/2026/05/P26-543-Electrical-Motor-PM.pdf) | 招标规格区分报告和重绕、清洁及采购价格项目，仅用于佐证记录要求。 |
| mandc-stator-repair | literature | [Marthinusen & Coutts，泵用电动机定子重绕完工案例，2021 年](https://www.mandc.co.za/mc-breaks-new-ground-rewinding-large-submersible-pump-motor-stators/) | 服务商的一手证据表明较广范围维修存在故障、车间用料及原机返还。不转用其专用配置或数量。 |
| sulzer-motor-repair | literature | [苏尔寿车间电动机维修完工案例](https://www.sulzer.com/en/shared/case-studies/mitigating-deadly-mining-risks) | 客户供料、已完成的车间作业及重新包装和交付前核验的一手证据；专用设备数据不转用于申报队列。 |
| ghgp-product-allocation | standard | [WRI 和 WBCSD《产品生命周期核算与报告标准》，第 8–9 章](https://ghgprotocol.org/product-standard) | 数据质量、过程细分、物理负担分配及回收方法披露。 |
| dupont-nomex-rotating-equipment | handbook | [杜邦，Nomex 绝缘纸及纸板，印刷第 12–13 页（旋转设备见 PDF 第 13 页）](https://www.dupont.com/content/dam/dupont/amer/us/en/safety/public/documents/en/NA_ES_K17461-1_Setting_the_Standard.pdf#page=13) | 识别 410 型芳香族聚酰胺绝缘纸及其电机槽衬应用。以实际核实的物料与领用记录为准。 |
| easa-aemt-retained-core-2021 | handbook | [EASA 与 AEMT，《保持电机效率的良好实践指南》，2021 年，第 3.3–3.4、4.6 节](https://www.theaemt.com/static/7e1eebd2-b565-49d7-912e2d2722eee4c5/Good-Practice-Gd-v1021-UK.pdf#page=21) | 支持保留铁芯的拆除与清理、残余槽绝缘及浸渍或固化阶段的识别。未引用配方、排放因子或操作设定。 |
| epa-stationary-sampling-2023 | method_factor | [美国 EPA，方法 1，固定源采样和速度测线，第 1–2 节](https://www.epa.gov/system/files/documents/2023-09/2023%20Final%20MS%20%20Method%201_0.pdf#page=1) | 用于核实实际管道或排口的适用性及流量与污染物观测的代表性。 |
| ipcc-stationary-combustion | method_factor | [IPCC《2006 年指南》，第 2 卷第 2 章第 2.3 节](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf) | 实际设备符合条件时采用与排放源匹配的固定燃烧方法。 |
