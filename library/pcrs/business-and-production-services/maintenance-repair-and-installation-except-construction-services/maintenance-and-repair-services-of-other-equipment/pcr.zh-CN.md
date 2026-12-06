---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-other-equipment
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客户自有木托盘单块铺板更换及返还服务

## 1. 范围与适用性

本 PCR 适用于在固定维修场址提供并单独计费的维修服务，对象为客户自有且可重复使用的现有实木物流托盘。接收时确认只有一块受损铺板需要更换。服务方使用购入的预制尺寸实木铺板和钢制托盘钉更换该铺板，依据约定返还等级评估维修结果，并在维修场址交接点将同一托盘交还同一客户。通过工单与持久的单件标识或可交叉核对的标签，在客户隔离存放的托盘中对应接收件与返还件。托盘所有权仍归客户。单列交易项目为维修服务。客户可一次委托多件托盘，但无法逐件追溯的同等替换件交付不适用。

联合国统计司 CPC 3.0 子类 87159 的说明明确包括木托盘的维修或翻修。本 PCR 仅选其中单块铺板维修并返还原件的较窄路线。SD Re Pallet 对单板维修单独报价，并说明评级和返还；Mobile Pallet Service 明确区分在维修中心开展的小修与再制造；Pallet Supply USA 将可追溯的原件返还与库存交换分开。Millwood 公布了为特定客户运营固定场址维修与返还设施的案例，进一步印证这一服务模式。资料用于证明商业适用性。评级、价格、荷载和寿命数值不在资料的采用范围内。来源：`unsd-cpc-3-2025`、`sd-re-pallet-repair`、`mobile-pallet-repair-return`、`pallet-supply-usa-repair`、`millwood-fixed-site-repair-case`。

范围外活动包括仅检查、多块铺板更换、纵梁或垫块维修、整面换板、涂装、流动维修、托盘共用或同等件交换、自有库存维修后转售、新制或再制造托盘、单独承揽的取件和运输、植物检疫处理或认证、独立测试或评级，以及场址交接后的运输与托盘后续使用或退役。选择维修订单中无处理或认证的业务。将原有处理或标识状态作为接收事实记录。维修文件不得声称植物检疫符合性、额定载荷或额外使用次数。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-other-equipment |
| classification_refs | CPC 3.0 87159，其他设备的维护与维修服务，较窄映射 |
| covered_products | 在固定场址单独计费，更换客户自有可周转实木物流托盘的一块受损铺板并返还，托盘构造、尺寸和返还等级一致且已声明 |
| excluded_products | 仅检查、其他维修路线、流动维修、共用及替换、自有库存转售、新制与再制造托盘、独立运输、独立处理、认证、测试和评级 |
| representative_product | 一件可逐件追溯原托盘的已验收维修服务 |
| production_route | 客户托盘接收与分拣、用钢制托盘钉更换单块铺板、返还评级、维修场址交接并确认验收 |
| market_state | 已完成的企业间维修服务，托盘所有权未改变 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一件客户自有且可重复使用的现有实木物流托盘的单板更换及返还服务 |
| How much | 一件已完成并验收的维修服务 |
| How well | 更换一块受损铺板，留存符合已声明构造与约定返还等级的记录，并与原托盘的接收标识和客户相匹配 |
| How long or cycle | 自实物接收到首次在维修场址交接点交还原件并验收的一个服务周期 |
| reference_flow_link | `accepted_pallet_repair` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 客户自有木托盘单块铺板更换及返还的已验收服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 固定场址及接收队列时间窗; 客户账户与原件标识方法; 托盘构造、尺寸、进场状况和受损铺板位置; 维修工单收费明细及计费依据; 替换木材和托盘钉的规格与来源及木材含水基准; 约定的返还等级和评级证据; 配对的交接和实际验收日期; 返工、失败返还和残余物去向的覆盖情况; 先前处理或标识状态及无新增处理或认证声明 |

前景数据包须在数据集元数据、过程说明、参考交换或等效字段中记载上述限定信息。公开数据集须保护客户标识，同时留存可用于关联核验的证据。以在原托盘上完成并验收的服务为计数对象。托盘及其更换部件是服务的实物证据，不另设参考产品。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| accepted_item_basis | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每完成一件已验收的单板维修服务计 1 item。分子为封闭接收队列的范围内活动，分母为去重后大于零的已验收件数。使用原生计数基准，每一计数件对应一次有记录的服务验收。 |
| material_mass_basis | 木材、托盘钉及残余物 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 去皮称量材料净领用量和各残余物流。声明木材含水率的干基或湿基。仅比较同一基准的质量，留存原始读数和有依据的换算。铺板数、钉盒数和整盘质量用于核对。 |
| electric_energy_basis | 场址电力 | 能量 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 以 kWh 计量电功；链接模型要求用 MJ 时，按 1 kWh = 3.6 MJ 换算。记录电表位置、供电地点、电压及负荷边界。 |
| handling_fuel_basis | 适用时的液化石油气搬运 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 计量可归属的液化石油气质量。兼容的链接模型采用能量基准时，依据该燃料批次的低位热值换算，并留存单位及来源。燃料领用和排放覆盖须使用同一用量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 固定场址接收客户自有的现有空载实木托盘，在隔离的客户库存中设有标签或等效可追溯标识，记录申报损伤、处理状态和预期返还状况 |
| starting_condition_role | 客户资产因单独订购的服务而交由服务方临时保管 |
| product_classification_scope | 在固定场址更换一块受损铺板，并交还经客户验收的同一托盘 |
| recursive_input_rule | 通过保管记录关联进入和返还的客户托盘，其既往制造负荷不递归计入本维修服务 |
| upstream_dataset_requirement | 与预制尺寸实木铺板、钢制托盘钉、场址电力及适用的液化石油气相匹配的供应数据集，包括供应数据集未覆盖的实际进厂运输，以及残余物的实际接收方和处理链接 |
| disclosure | 场址、队列和验收状态；原件追溯与所有权不变；材料和能源实测基准；未验收工单、残余物去向、共享活动和直接排放覆盖；独立的客户运输和处理范围 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| intake_and_handover | 服务交接点 | 纳入接收、分隔、场内搬运、评估、单板维修、评级、相应返工、待交和在维修场址交还客户。要求满足约定等级并可追溯地验收原有标识件，同时与付费服务明细核对。接收前及交接后的客户运输，以及独立处理、评级和认证均在范围外。 | unsd-cpc-3-2025, sd-re-pallet-repair, mobile-pallet-repair-return, pallet-supply-usa-repair |
| closed_intake_cohort | 纳入的作业与闭合 | 已声明接收队列中的所有范围内尝试均按同一单板路线和等级判定。工单留在原队列，直至原件首次返还验收，或有记录地以失败终结。报告尚未完成的工单，整个接收队列闭合前不提供完整结果。接收或作业时发现其他损伤，不得依据本 PCR 将其他维修纳入。 | sd-re-pallet-repair, mobile-pallet-repair-return |
| retained_custody | 现有托盘及拒绝验收的返还 | 在保管账中记录现有资产，不另建新托盘供应或把既往制造计入服务。原件未修复而返还客户时按保管返还记录。服务方经手的残余物须有记录证明其去向和接收方责任。 | mobile-pallet-repair-return, pallet-supply-usa-repair |
| linked_activities | 供应及处理 | 纳入实际铺板和钉的生产、电力和适用搬运燃料供应、供应模型未覆盖的到厂运输，以及可归属残余物的管理。核实链接单位、物料状态、地理范围和覆盖。区分送处理的材料运输与另行采购的客户托盘运输。 | usda-fpl-pallet-repair-2022 |
| onsite_releases | 液化石油气及其他可归属场址排放 | 对实际液化石油气搬运留存排放实测或适用且已核验的集成设备清单。仅供应型液化石油气模型只覆盖上游燃料。集成清单未覆盖的直接基本流按物质和排放介质分别建模。集成模型已包含燃料供应时，将实测液化石油气量留在活动台账中，不重复建立独立供应交换。使消耗与排放计算基准一致，不重复覆盖，并披露未解决的重要排放。 | usda-fpl-pallet-repair-2022 |

## 6. 过程清单结构

流卡定义核心前景交换。现场证据支持时，将本路线实际使用的重要辅助投入和监测到的直接排放按原子交换另列。对该场址适用的项目，须说明有实测证明未发生、有依据排除或覆盖问题尚未解决。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| pallet_repair_return | 固定场址单板维修及验收返还 | required | 客户仍持有所有权，原件、维修路线和返还等级均已核验 | 前景服务，按阶段留存保管、任务和场址记录 | 1 item |

### 过程：固定场址单板维修及验收返还（`pallet_repair_return`）

#### 输入

##### 产品流

###### 实木替换铺板（`replacement_deck_board`）

记录购入的预制尺寸实木铺板、实际材料状态和含水率。核对领用和未用退库，包括在同一受损铺板位置发生的返工。

- 选定流：实木托盘铺板
- 流属性/单位：质量 / kg
- 数量规则：归属于队列的铺板净领用质量除以验收件数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`sd-re-pallet-repair`、`usda-fpl-pallet-repair-2022`

###### 钢制托盘钉（`repair_nails`）

使用原生钢紧固件标识时，每条交换仅对应一种已声明的购入钢制托盘钉规格。记录材质、钉型及镀层，称量净用量。其他紧固件不在本路线内。

- 选定流：钢紧固件 `ebfe08f5-42c8-484e-b39a-684a35981c24`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：队列所用钉的净领用质量，包括装入与废弃的新钉，除以验收件数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_repair_material`
- 来源：`mobile-pallet-repair-return`、`usda-fpl-pallet-repair-2022`

###### 场址电力（`repair_electricity`）

适用时计量维修工具、场内供给压缩空气、评级、待交和电动搬运的可归属电耗。基于相当作业条件下的实测工作量分配共享表计电耗，包括可归属的待机负荷。

- 选定流：维修场址低压电网电力
- 流属性/单位：能量 / MJ
- 数量规则：可归属的 kWh × 3.6 后除以验收件数，采用 MJ 基准。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usda-fpl-pallet-repair-2022`

###### 场内搬运用液化石油气（`handling_lpg`）

记录纳入范围的场内搬运设备实际使用的液化石油气品级。对分开核算的设备采用仅含燃料供应的上游数据及另有依据的前景作业数据。同一燃料、作业及排放已由集成设备使用数据集覆盖时仅计一次。证实纯电运行时仅核算有据电力，无燃烧交换。

- 选定流：液化石油气
- 流属性/单位：质量 / kg
- 数量规则：经核实的可归属实际燃烧量及有据的可归属未燃损失之和除以 N。排除退回或结转的未用燃料，未解释差额保留为待核实。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usda-fpl-pallet-repair-2022`

#### 输出

##### 产品流

###### 已验收的托盘维修服务（`accepted_pallet_repair`）

以修复的原件首次交还同一客户并验收为计数时点。仅评级、开具账单、试验或移入待发区均不足以证明已验收。

- 选定流：客户自有木托盘单块铺板更换及返还的已验收服务
- 流属性/单位：物品数量 / item
- 数量规则：1 item
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc-3-2025`、`sd-re-pallet-repair`、`mobile-pallet-repair-return`、`pallet-supply-usa-repair`

##### 废物流

###### 废弃实木铺板（`deck_board_waste`）

记录维修中拆下的木板和返工废弃的替换铺板。记录转运时的嵌入金属及其他相关状态。仍嵌在板中的金属属于该铺板废物流的实际状态，不再计入分离废钉质量。

- 选定流：废弃实木托盘铺板
- 流属性/单位：质量 / kg
- 数量规则：已移交的铺板废物净质量在核对废物库存后除以验收件数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usda-fpl-pallet-repair-2022`

###### 分离废钉（`steel_nail_waste`）

记录分类收集的已分离旧钉和废弃新钉。链接实际接收方及后续处理。

- 选定流：废弃钢制托盘钉
- 流属性/单位：质量 / kg
- 数量规则：单独称量后移交有记录接收方的钉净质量在核对库存后除以验收件数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usda-fpl-pallet-repair-2022`

###### 送废的维修失败整托盘（`failed_pallet_waste`）

客户授权处置且由服务方按废物移交时，方将维修失败的整托盘作为废物记录。按实际状态记录，排除已进入单独废物流的铺板和金属。

- 选定流：废弃实木物流托盘
- 流属性/单位：质量 / kg
- 数量规则：作为废物发出的可归属维修失败整托盘净质量在核对库存后除以验收件数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usda-fpl-pallet-repair-2022`、`pallet-supply-usa-repair`

###### 托盘维修中单独捕集并废弃的实木粉尘（`captured_solid_wood_dust_waste`）

仅用于范围内的单板维修实际产生可识别的实木粉尘，且已单独捕集并实际送交处理。记录水分口径、皮重及实际接收方。残留在废板上或混入其他废物的木尘按其有据的合并实物流记录。

- 选定流：托盘维修中单独捕集并废弃的实木粉尘
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`usda-fpl-pallet-repair-2022`

##### 基本流

###### 液化石油气搬运的化石二氧化碳（`handling_fossil_co2`）

单列液化石油气燃烧时，依据实际燃料经核实的化石碳含量，或采用与设备及工况相符且区分碳来源的相容实测量。碳来源不明时保留有据总量及来源缺口。实际存在且有据的生物源贡献另列。经核实的集成模型已覆盖的同一排放仅计一次。

- 选定流：化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：显式建模时，可归属的实测化石二氧化碳或按设备因子计算的排放量除以验收件数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usda-fpl-pallet-repair-2022`

###### 液化石油气搬运设备排气中的甲烷排入空气（`handling_methane`）

按实际设备及时段记录可归属排气 CH4，采用实测质量或有据的相容液化石油气发动机因子。未燃液化石油气及其有据损失去向另记。

- 选定流：液化石油气搬运设备排气中的甲烷排入空气
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`danish-epa-lpg-forklifts`

###### 液化石油气搬运设备排气中的一氧化二氮排入空气（`handling_nitrous_oxide`）

采用与实际工况、设备燃料及后处理覆盖相容的直接排气 N2O 实测量或源专属估算量。N2O 与 NOx 分开。

- 选定流：液化石油气搬运设备排气中的一氧化二氮排入空气
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`danish-epa-lpg-forklifts`

###### 液化石油气搬运设备排气中的一氧化碳排入空气（`handling_carbon_monoxide`）

采用按有据的液化石油气发动机、活动量及控制条件实测或估算的源专属直接排气 CO 质量。

- 选定流：液化石油气搬运设备排气中的一氧化碳排入空气
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-lpg-spark-ignition`

###### 液化石油气搬运设备排气中的氮氧化物排入空气（`handling_nox`）

采用有据的 NOx 质量口径，核实该口径与实测量或估算量以及选定流相容。同一覆盖范围的有据总量或组分仅计一次。

- 选定流：液化石油气搬运设备排气中的氮氧化物排入空气
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-lpg-spark-ignition`

###### 实木粉尘排入空气的可过滤 PM10（`wood_dust_filterable_pm10_air`）

仅在有独立证据支持范围内作业实际释放名义空气动力学直径不超过 10 µm 的可过滤颗粒质量时采用。核实颗粒身份、粒径口径及经过捕集后的互不重叠排口覆盖。捕集物料及燃烧尾气颗粒物另列。仅凭室内浓度或拆下木材质量无法证实环境排放。

- 选定流：实木粉尘排入空气的可过滤 PM10
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-pm-size-201a`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| separate_attribution | 负荷与实物量 | 分别记录物理清单和环境负荷归属。与其他业务分开时，采用同场址、同类活动的实测数据，包括作业和可归属待机负荷。 | usda-fpl-pallet-repair-2022 |
| retain_rework_and_failure | 范围内的维修尝试 | 将符合范围的返工和终结失败耗用资源及废物保留在队列分子中。返工、尝试失败、尚未确认的返还或拒收均不增加参考输出量。改用范围外路线时，保留有记录的改线前范围内作业，单独记录改线后的作业。 | sd-re-pallet-repair, mobile-pallet-repair-return |
| attribute_shared_work | 电力、燃料和搬运 | 优先用专用计量或核验过的可直接归属领用记录。对于共享设备，先扣除独立测量的其他用途，只能依据以实测负荷校准且有记录的物理驱动量分配余量，例如相当工况下的计量作业循环。归属合计须与共享总量核对，未能归属的份额应披露为不完整。价格用于识别收费服务。 | usda-fpl-pallet-repair-2022 |
| residue_and_asset | 返还与残余物 | 服务为唯一产品。客户资产按保管交接处理，废铺板、废钉及获准处置的拒收整托盘承担实际废物处理负荷。不从前景负荷中扣减避免生产的新托盘、推算使用寿命、回收替代或能源回收。实际出售残余物作为产品或转为维修备件均改变所选路线，须审查。 | mobile-pallet-repair-return, pallet-supply-usa-repair, usda-fpl-pallet-repair-2022 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | pallet_repair_return | 保管、验收及终结状态 | 接收、工单、评级与交付台账 | 客户键、单件持久标识、批次、服务明细与计价基准、所有权保留、托盘构造、铺板位置、接收时间和损伤、既往处理或标识、尝试标识及状态、规定和实际等级、返还时间及签名或电子验收或失败去向 | 按客户、单件和工单关联实际收件、维修、评级和验收交接记录。留存失败及改线工单并核对保管链。 | item | 每次收件、维修尝试和出场 | 自所报接收日期至所有记录终结 | 同一已声明场址、路线和等级 | 每个声明的参考流 | 件数核对，无重复，证据与客户、工单和实物逐一对应 |
| cp_repair_material | pallet_repair_return | 铺板及托盘钉领用 | 收货、批次库存及领用记录 | 工单及尝试、木种或配比、铺板状态及尺寸、含水率及基准、钉型、镀层和质量、领用和未用退库、期初期末库存、供应商和运输边界 | 按批称量材料净用量，并将库房记录与工单及尝试核对。记录铺板位置和使用的托盘钉规格。 | kg | 每次领用、退库及库存结账 | 同一闭合接收队列的所有维修尝试 | 同一场址和相关进料批次 | 每个声明的参考流 | 秤校验、库存核对、材料规格及供应收据 |
| cp_electricity | pallet_repair_return | 场址购入电力 | 表计读数及运行日志 | 电表位置及时间、作业及待机负荷、电压和供电地点、设备和实际用途、共享总量及经校准的驱动量证据 | 适用时读取工具、压缩机和场内搬运的表计或边界明确的分表。归属与核对共享负荷，并核验换算及背景边界。 | kWh；MJ | 每班或每次记录脉冲，队列闭合时核对 | 服务于同一封闭接收队列的运行时间 | 同一场址及可归属设备 | 每个声明的参考流 | 表计校验、账单或表计总量、负荷观测及无重叠 |
| cp_handling | pallet_repair_return | 液化石油气及直接排放 | 燃料净用量和设备清单 | 燃料和设备标识、库存与加注、工况和实测工作量、因子或集成模型版本、覆盖的供应、设备运行、物质和排放介质 | 对照设备工况记录核对液化石油气加注与库存变动或计量燃料。按实际燃料、设备、工况和排放覆盖核验测量因子或集成使用模型。 记录搬运设备实际燃料品级和碳来源、发动机或动力系统类别及型号、控制、负荷及时段工况、经核查的库存变化、退回气瓶或未用燃料、已记录的未燃损失及实际接收去向。按实际设备及活动量确定适用排气，不采用默认强度。 | kg；有依据时为 MJ | 每次加注和作业班次，队列闭合时核对 | 为同一队列提供服务的负荷和运行区间 | 同一场址和适用搬运设备 | 每个声明的参考流 | 物理归属与燃料质量对应，并有数据集边界或实测证据支持排放覆盖 |
| cp_residuals | pallet_repair_return | 废铺板、废钉及失败整托盘 | 分流、废物称量和去向台账 | 工单或可归属废物箱、产生来源、残余物类型和状态、嵌入金属、湿质量与皮重、木材含水率、期初期末库存、接收方、移交时间和责任、处理、适用时的客户处置授权 | 分流称量并将库存与移交单据核对。原托盘整件返还客户时使用保管交接记录。 范围内作业实际产生可独立识别的木尘时，关联实际工单及所用物料。区分捕集木尘及有据接收方、留存库存和实测直接排放。保留皮重、水分口径、捕集边界、有据排口或无组织路径、采样口径及实际空气环境介质。 | kg | 各废物箱称量和发运，队列闭合时核对 | 队列内所有范围内维修尝试产生的废物 | 已声明场址及实际经手方 | 每个声明的参考流 | 秤校准、废物移交收据、去向和库存核对 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| closed_accepted_count | 参考输出 | N 为所声明接收队列中完成合格闭合工单并首次返还验收的原托盘去重件数。N = 同时有有效等级、维修收费明细和交接验收的唯一客户及单件键数量。验收返还后新发的故障可以带可追溯事件关联进入另一个接收队列。 | cp_custody | 正值 N（item）及每个已验收件对应的一项参考输出 | sd-re-pallet-repair, pallet-supply-usa-repair |
| normalize_repair_cohort | 各可归属交换 | 每 1 item 交换量 = 闭合接收队列的全部范围内作业可归属数量除以 N。要求 N > 0 并保存原始总量。作业无法配对或队列未闭合时，披露缺口并暂停给出完整归一化结果。 | cp_custody, cp_repair_material, cp_electricity, cp_handling, cp_residuals | 每 1 item 的交换量 | usda-fpl-pallet-repair-2022 |
| reconcile_material_issues | 铺板与托盘钉质量 | 队列净领用量 = 可归属领用量减去未用退库量。领用、退库和库存变动须与采购核对。依据兼容质量和含水基准，对照新材料与装入、回收、废弃和在制材料。拆下的原有材料作为残余物的独立来源记录。 | cp_repair_material, cp_residuals | 队列木材与托盘钉质量，kg | sd-re-pallet-repair, usda-fpl-pallet-repair-2022 |
| convert_and_attribute_energy | 电力与液化石油气 | 可归属电量（MJ）= 可归属电量（kWh）× 3.6。在匹配的计量范围内核对液化石油气期初期末库存、加注、实际燃烧、未用退回及有据的未燃损失。按对本队列的实物归属，将实际燃烧量及有据的可归属未燃损失仅一次计入仅供应产品流。采用能量基准时，将实际燃烧 kg 乘以适用低位热值。分别记录有证据的非燃烧损失及其去向，并保留未解释差额。集成设备使用数据集仅用于实际燃料、运行及排放覆盖范围经核实的负荷，避免重复计入单独建模的投入或排放。 | cp_electricity, cp_handling | 队列归属电量（MJ）、液化石油气供应与燃烧量（kg），并保留作业覆盖范围 | usda-fpl-pallet-repair-2022 |
| calculate_lpg_exhaust | handling_fossil_co2, handling_methane, handling_nitrous_oxide, handling_carbon_monoxide, handling_nox | 按各适用物质采用实测质量，或在互不重叠的时段将可单独归属的活动量乘以适用于液化石油气搬运设备、燃料、排放控制及工况的因子后加总。采用燃料质量或能量因子时使用实际燃烧量，保留原始单位及相容换算。采用作功量或时间因子时须匹配实测作业记录。复核其他重要的实际尾气物质，包括粒径有据的颗粒物和确证身份的烃类。排气与装卸损失和木材工艺粉尘分开。分开核算供应及排放，或由已核实的集成作业对其覆盖的交换核算一次。有证据证明不存在时可为零。可能存在或可能重要但不明的排放保留为未完成。 | cp_handling；实际设备及作业记录、实测释放量或相容因子及单位、经核实的覆盖范围 | 除以 N 前按物质及实际空气环境介质分列的可归属质量 | danish-epa-lpg-forklifts; epa-lpg-spark-ignition |
| reconcile_repair_wood_dust | captured_solid_wood_dust_waste, wood_dust_filterable_pm10_air | 声明范围内的单板维修实际产生木尘时，将送交有据接收方的分开收集物料按各批次扣皮后合计。采用相容的分粒径释放实测量，在有据排放点单独量化实际释放的可过滤 PM10。将实际作业时段、捕集和归属量对应至本队列。留库木尘或附着在其他废物上的木屑按实际去向列账。捕集量和释放量、重叠粒径组别及重复交接或处理均须避免重复计入。保留实际物料量及去向的缺口，不能从采购量或裁切板量推断可出售或已排放木尘。 | cp_residuals；实际产生作业、捕集及接收记录、适用的排口实测及释放边界 | 除以 N 前互不重叠的收集废物 kg 和有依据的颗粒物排放质量 kg | usda-fpl-pallet-repair-2022; epa-pm-size-201a |
| reconcile_residuals | 实物废物 | 按废物流核对产生质量与期初库存之和，以及实发量与期末库存之和。余留或未解决的量应另行记录状态和预定处理。仅计入一次有证据的处置，并区分有嵌入金属的铺板废物与分离钉废物。 | cp_residuals, cp_custody | 按实测废物流、接收方和去向拆分的 kg | usda-fpl-pallet-repair-2022 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_unique_original | 参考产品 | 核验顺利完成的工单确系同一客户接收库存中的原件，达到约定等级并在交接时验收。拒绝仅有总批次件数或评级的证据。 | 维修工单及收费明细、客户和实物键关联、评级记录及返还确认 |
| dq_closed_cohort | 覆盖 | 声明接收窗口及闭合日，将所有合格接收记录与首次返还验收或有据可查的失败闭合配对，并保留闭合前的范围内作业和资源数据。 | 接收、维修尝试、拒收、出场及公用工程记录 |
| dq_site_quantities | 电力、燃料及材料 | 保留实测量、基准、范围及归属证据。将未知消耗量、共享分配系数或排放记为不完整；有据证明未发生时可记零。本路线无可直接套用的默认用量范围。 | 读数、库存及称重记录、状态与地点限定信息，以及排放因子和集成模型边界 |
| dq_fates | 残余物 | 分开记录实测废物流、任何留存或返还物料、实际去向及废物责任。在所声明的质量和水分基准及仪器不确定度下，说明仍存在的平衡差异。 | 移交及处理记录、秤校验与皮重记录、客户的处置授权及残余物平衡 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| val_coverage_precondition | 完整结果 | 将以下检查应用于实际前景记录和声明终点。证据缺失时标识受影响的发现。完整结果要求配对输出为正、重要交换已量化、适用类别的覆盖已核实。 |  |
| val_reference_service | 声明 | 要求准确声明单一的 1 item 已验收维修服务参考产品。核验工单、客户、原件、单板作业、等级及验收证据一致，无替换托盘产品、失败工单或重复的分母件数。 | unsd-cpc-3-2025, sd-re-pallet-repair, pallet-supply-usa-repair |
| val_gate_cohort | 场景和时间段 | 要求单一固定场址，构造、尺寸及等级各有一致声明，并使用一个闭合接收队列。核验服务明细、交接点、记录的终结状态及包括返工在内的所有可归属的队列作业。共用库存替换、将改为大修的工单视为已验收或无法追溯原件返还的，均不能通过此参考流检查。 | sd-re-pallet-repair, mobile-pallet-repair-return, pallet-supply-usa-repair |
| val_balance_and_coverage | 清单及链接模型 | 以相同验收分母，依据场址台账交叉核对实用铺板和托盘钉、电力、适用的液化石油气及废物。核对燃料排放和废物去向链接、库存变动及兼容单位，防止运输或排放覆盖重复，并标识未知量为不完整。原生标识或背景模型的适用性须独立举证。 | usda-fpl-pallet-repair-2022 |
| val_handling_and_dust_sources | 实际液化石油气、尾气和木尘路径 | 核实实际搬运燃料供应、动力源、实际燃烧或有据损失的划分、相容的尾气因子以及互斥的集成设备覆盖范围。有木尘时要求捕集及实测释放证据，或披露相应缺口。核对含水率口径、库存及实际接收方，避免预先合并捕集量和释放量。 | danish-epa-lpg-forklifts; epa-lpg-spark-ignition; epa-pm-size-201a |
| val_no_transferred_benefits | 比较及主张 | 比较时要求边界一致，且服务、等级及闭合状态相符。不得将服务方的价格、荷载或寿命主张，以及较广泛的维修和再制造研究数值移用于本路线的前景输入或效益。 | sd-re-pallet-repair, pallet-supply-usa-repair, usda-fpl-pallet-repair-2022 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 已有验收且有证据的前景数据集时，可作为所声明的固定场址单板维修服务的 secondary_dataset 或 background_dataset |
| downstream_use | 在独立的托盘使用研究中，采用已经验收的服务件数及匹配的交接点模拟有记录的维修事件 |
| allowed_use | 同一实木托盘构造、尺寸、损伤和返还等级，已评估原件保管证据及供应的地理和时间代表性 |
| excluded_use | 新制或再制造托盘、车队或共用交换、多板或结构维修、运输、认证、额外周转次数、避免生产的产品及托盘从摇篮到坟墓结果 |
| required_metadata | 场址、接收及闭合日期、构造、返还等级、库存追溯、实际维修与结果记录、装入材料状态、分配驱动量、范围外活动和链接的供应、排放与废物覆盖 |
| required_quality_disclosure | 接收、验收、未验收及返工计数；实测数据覆盖；残余物去向与尚待补充的证据；不确定度及重要排除项 |
| update_trigger | 客户自有库存安排、损伤或维修路线、返还等级、计费条款、场址或交接点、搬运燃料或废物处理改变 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | 联合国统计司《中心产品分类》3.0 版说明，2025 年 6 月 30 日，[第 470 页，子类 87159](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=470) | 官方确认包括木托盘维修或翻修，支持较窄服务的分类关系。 |
| sd-re-pallet-repair | extension_guidance | SD Re Pallet，[托盘维修](https://www.sdrepallet.com/services/repair)，单板更换报价条目、铺板更换、服务返还及质量章节 | 单独计价的单板服务、材料更换及修后评级的一手证据。 |
| mobile-pallet-repair-return | extension_guidance | Mobile Pallet Service，[托盘维修与返还](https://www.mobilepalletservice.com/pallet-repair-return/) | 区分维修中心接收、小修、评级和返还与再制造或销售的一手证据。 |
| pallet-supply-usa-repair | extension_guidance | Pallet Supply USA，[托盘维修与翻修](https://palletsupplyusa.com/services/pallet-repair)，车队维修项目及所有权常见问题 | 说明维修返还项目返还可追溯的客户自有原件，并与库存交换区分的一手证据。 |
| millwood-fixed-site-repair-case | extension_guidance | Millwood，[托盘回收项目](https://www.millwoodinc.com/case-studies/pallet-recycling-program/)，为建材客户设立的专用维修与返还设施 | 设施建成与持续维修的一手案例，干预范围比所选单板服务的交接边界更广。 |
| usda-fpl-pallet-repair-2022 | literature | Alanya-Rosenbaum 等，2022 年，[美国木托盘维修与再制造行业生命周期评价](https://doi.org/10.1002/bbb.2379)，第 16 卷 1342–1352 页，基于 2018 年行业一手调查，建模章节及清单表 | 识别实际材料、电力、设备燃料及残余物交换类型。混合的美国行业队列和建模边界不提供适用于本服务的定量限值。 |
| danish-epa-lpg-forklifts | method_factor | [丹麦 EPA，《非道路机械燃料使用及排放》，环境项目 1092（2006 年），第 5.3.2 节](https://www2.mst.dk/udgiv/publications/2006/87-7052-085-2/html/kap05_eng.htm) | 支持将 CH4 与 N2O 分列为液化石油气叉车可能的清单物质。历史车队数据不套用于实际搬运设备。 |
| epa-lpg-spark-ignition | method_factor | [美国 EPA，非道路发动机建模排放因子（火花点火），NR-010f，大型液化石油气点燃式发动机因子及表 14](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P10081YF.TXT) | 按实际非道路点燃式发动机燃料、工况、控制类别及污染物核实因子适用性。 |
| epa-pm-size-201a | method_factor | [美国 EPA，方法 201A，第 1–3 节（2020 年），固定源分粒径颗粒物计量](https://www.epa.gov/sites/default/files/2019-08/documents/method_201a_0.pdf#page=1) | 支持核实适用排口可过滤颗粒物的粒径口径，不确定本维修场址是否存在该排放、粒径分布或排放速率。 |
