---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.electronic-component-and-board-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 工业传感器电路板全客供表面贴装服务

## 1. 范围与适用性

本规则适用于在一个厂址的一条产线上，按加工费为一种已声明版次的常规低压有线工业传感器印制电路板（PCB）提供实体表面贴装服务。已制成的裸板或裸拼板及全部主要电子元器件由客户提供并保留所有权，贴装成品板仍归客户。加工方提供有记录的锡银铜焊膏以及已声明的少量工艺耗材和放行包装。核实加工费及单列的物料费用。边界始于厂内验收入库并接管已备齐的套料，终于单块贴装板首次经书面确认合格并在工厂门交回同一所有人或交由其授权承运人。将签署的验收记录和实际交接记录核对到同一批板。公开商业报价可说明合格交易的形式。具体工单是否适用，以其订单、库存和放行记录为准（`unsd-cpc3-board-services-2025`、`hansphere-consigned-pcba`、`aisler-pcb-consigned-assembly`、`aivon-consigned-intake`）。

本路线是 CPC 3.0 `88741` 的较窄子集。第 88 大类规定权属和收费条件。ISIC 第四版 `2610` 类佐证电路板的实体贴装属于电子元器件和电路板制造活动。美国 NAICS `334418` 也将电路板装联与裸板制作和整机制造区分开。这些活动分类为技术边界提供佐证。依据联合国统计司第 88 大类条件及 `88741` 确定 CPC 服务分类（`unsd-cpc3-board-services-2025`、`unsd-isic4-electronic-boards`、`us-census-naics-board-assembly-2022`）。

裸板制作和半导体等元器件制造均排除，即使单独签约的相关服务可能属于同一 CPC 叶类。排除加工方提供主要物料的部分客供和包工包料订单、加工方自有电路板销售、独立测试、通孔安装等其他装联路线、仪器整机或带机壳集成、软件、固件写入、设计、安全相关作业以及下游物流、安装、使用和寿命终结。另行签约的完整测量或控制仪器制造在符合第 88 大类条件时属于 CPC 3.0 `88745` 的范围。只计入有记录的随单检验以及板件放行必需的实体符合性检查（`unsd-cpc3-board-services-2025`、`us-census-naics-board-assembly-2022`、`ipc-electronic-assembly-acceptance-j`）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.electronic-component-and-board-manufacturing-services |
| classification_refs | CPC 3.0 `88741` 的较窄子集，按第 1 节界定的全客供表面贴装服务（`unsd-cpc3-board-services-2025`） |
| covered_products | 对一种已声明版次的常规低压有线工业传感器电路板，使用客户自有的已制成裸板和全部主要元器件进行收费实体贴装 |
| excluded_products | 自营或包工包料生产销售电路板、裸板与元器件制造、其他装联路线、整机集成、独立测试或维修、设计、软件、固件写入、安全相关作业及下游活动 |
| representative_product | 以一块符合声明版次的已贴装工业传感器电路板计量的贴装服务 |
| production_route | 套料验收及暂存、单产线表面贴装、随单检验及经授权的同单返工、单板放行和交接核销 |
| market_state | 工厂首次合格放行至现有所有人或其授权承运人时完成的收费贴装服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一块属于声明版次的常规低压有线工业传感器电路板已完成的全客供表面贴装服务 |
| How much | 首次工厂放行的 1 块已验收贴装单板 |
| How well | 符合合同约定的实体装联规范、声明板件版次和已记录的放行准则。记录实际检验关闭、合同要求且随单开展的实体检查及其结果处置。采用实际适用的验收规范及版次。 |
| How long or cycle | 从接管已验收套料到工厂首次合格放行的同一服务周期，计入可归属的准备、放行前纠正和复检 |
| reference_flow_link | `completed_board_assembly_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 合格工业传感器电路板全客供表面贴装服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必填限定信息 | 加工费及对裸板、主要元器件和贴装板保留的权属; 厂址及产线; 工单与核算批次编号和日期; 板件版次与拼板位图; 配套的备料、元器件批次及放行记录; 实际焊膏牌号; 实体验收规范及版次; 返工状态; 厂门、接收方及残余物责任 |

以一项服务作为定量参考。在实物交接台账中记录相等数量的合格贴装板。保留可公开的规范标识和能追溯至受限工单记录的审计线索。导出的数据集无需专有设计文件、固件或详细物料清单。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_boards` | 参考产品与实物交接 | 物品数量 | Item(s) | 依据唯一单板编号或已签署且互不重叠的拼板板位计数确定验收数量。采用已核实的拼板位图，以板位追溯验收、排除和交接。放行前返工后复验合格的板件只计一次。复测、拼板本身、待处理或不合格板、空位或假位均不产生服务数量。 |
| `reconcile_stock_basis` | 板件、元器件与耗材台账、报废和退回件 | 物品数量或质量 | Item(s), kg | 区分拼板总数和单板板位数。按实际类别、规格、批号和记录单位分别核对元器件。如需换算成质量，以同一规格和库存状态的代表性净称量样本为依据，保留衡器、去皮及抽样证据。保留残余物净质量，并在可计量时追溯其来源件数。 |
| `meter_site_energy` | 电力投入与可比的计量记录 | 能量 | kWh, MJ | 按同一厂址、产线及工单时段记录分时电量和电表层级，计入厂内支持与检验负荷的相关部分。仅当由 kWh 换算为 MJ 时乘以 3.6。保留原始及换算量，避免总表与分表辖区重复。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已制成的客户自有裸板或裸拼板及全部主要元器件，按已声明版次和相符的客供工单于装联厂址验收并登记入管 |
| starting_condition_role | 板件及元器件各自制造完成后，作为实体保管投入进入装联前景 |
| product_classification_scope | 收费全客供表面贴装服务，止于实体板件在工厂经首次验收后向原所有人放行 |
| recursive_input_rule | 同一核算批次内的在制品移动、重复检查和经授权的放行前返工均为内部活动。汇总时核对并抵销重复移动。跨厂门退回的未用料按客户财产交接登记。 |
| upstream_dataset_requirement | 外购电力、焊膏及其他适用的加工方投入各关联一次。研究边界纳入残余物处理时，关联其已核实去向。客户的实物产品模型单次关联上游板件、元器件与厂外物流，再接入匹配的装联服务。 |
| disclosure | 声明收费及权属、厂门、厂址及产线、批次起止和库存截点、版次、拼板关系、验收准则、计量覆盖、补充投入、返工及实际去向、基础设施处理、排除项和重大缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_custody_fee` | 工单协议、收料与放行 | 要求存在付费装联订单、客户保留所有权的证明、全部主要客供投入的按单验收记录，以及向同一所有人或其授权承运人的放行记录。将实物财产计入保管台账，依据加工费确认交易。 | `unsd-cpc3-board-services-2025`; `hansphere-consigned-pcba`; `aivon-consigned-intake` |
| `boundary_assembly_attribution` | 厂内阶段及公辅系统 | 计入可归属的收料、短期在制暂存、厂内搬运、准备、实体装联、检验、经授权的同单放行前返工、重新包装与厂门前残余物管理，覆盖这些阶段的厂内公用工程和设备支持。按研究覆盖规则说明基础设施与排除项，披露归属依据及其重要性。 | `hansphere-consigned-pcba`; `us-epa-solder-lca-2005`; `eu-pef-method-2021` |
| `boundary_external_activities` | 上游制造、另行订购活动及下游使用 | 将裸板及元器件制造、下游运输与使用、单独签约的整机及测试与本服务区分。装联订单验收所需的实体检查采用已有结果、事件计数和可归属资源。公开供应商或文献示例中的通用耗料、能耗、良率及性能不得移用。 | `unsd-cpc3-board-services-2025`; `us-census-naics-board-assembly-2022`; `ipc-electronic-assembly-acceptance-j`; `us-epa-solder-lca-2005` |

## 6. 过程清单结构

### 过程映射

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `kit_custody` | 客供套料接收、暂存与未用料退回 | required | 每个合格工单 | 投入权属、套料库存和保管交接 | 1 Item(s) 参考流 |
| `surface_mount_assembly` | 表面贴装与相关厂内支持 | required | 每个合格工单 | 实际物料、可归属电力和服务残余物，含同单纠正 | 1 Item(s) 参考流 |
| `quality_release` | 质量关闭、放行与处置 | required | 每个合格工单 | 闭合单板数量、实物交接、服务完成和不合格品台账 | 1 Item(s) 参考流 |

每张清单卡描述一项交换或一项明确标识的客户财产交接。需要归属清单负荷时，每个实际元器件规格均应使用独立标识的交换行。以下具体元器件示例仅在工单确认后适用。其他实际投入、残余物和基本流排放分别增行，并识别实际物质、接收环境介质及实测或可论证估算的数量。受厂内设备收集的气体和转移至厂外的废物，分别按实际排放物质与转移残余物核算。尚未确认原生流身份的清单卡采用所引来源支持的建模规则。第 8 节规定了实际填报所需的厂址证据。未计量的重大交换应作为数据缺口。声称某交换未发生时保留证据。厂内电力记录可覆盖多个前景阶段，按需分配，并以各个供电标识汇总唯一的外购电力总量。

### 过程：客供套料接收、暂存与未用料退回（`kit_custody`）

#### 输入

##### 产品流

###### 客供已制成裸电路板（`consigned_bare_pcb_in`）

按声明版次计入已验收的可用裸板板位。收料日期、批号与拼板总数作为独立证据保留。

- 选定流：客供已制成裸电路板
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按参考流归集实际记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`aivon-consigned-intake`

###### 客供表面贴装硅传感器集成电路（`consigned_sensor_ic_in`）

实装于指定板件时，按批次及交接事件记录实际客供传感器集成电路的规格和件数。

- 选定流：客供表面贴装硅传感器集成电路
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按参考流归集实际记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`aivon-consigned-intake`

###### 客供厚膜片式电阻器（`consigned_chip_resistor_in`）

用于该版次时记录本项。按各实际阻值规格分别记录，核对领用、实装与未用件数。

- 选定流：客供厚膜片式电阻器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按参考流归集实际记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`aivon-consigned-intake`

###### 客供多层陶瓷片式电容器（`consigned_ceramic_capacitor_in`）

用于该版次时记录本项。按各实际规格保留独立批号和件数，计入返工更换。

- 选定流：客供多层陶瓷片式电容器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按参考流归集实际记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`aivon-consigned-intake`

#### 输出

##### 产品流

###### 退回所有人的未用合格裸电路板（`unused_bare_pcb_return`）

仅记录实际退回的合格裸板。保留批次、计数状态及所有人签收证据。

- 选定流：退回所有人的未用合格裸电路板
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按参考流归集实际记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`hansphere-consigned-pcba`

###### 退回所有人的未用客供表面贴装硅传感器集成电路（`unused_sensor_ic_return`）

实际退回时，核对该元器件原批号、件数和交接记录。其他退回元器件按实际规格独立记录。

- 选定流：退回所有人的未用客供表面贴装硅传感器集成电路
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按参考流归集实际记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`hansphere-consigned-pcba`

### 过程：表面贴装与相关厂内支持（`surface_mount_assembly`）

#### 输入

##### 产品流

###### 外购电网电力（`grid_electricity_in`）

归集订单可归属的实测电量，含相关收料、产线准备、装联、已记录检验、返工及厂内公辅。保留供电区域、时段和电表层级。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按参考流归集实际记录量。
- 数值来源模式：采集值计算（`calculated_value`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`us-epa-solder-lca-2005`；`eu-pef-method-2021`

###### 锡银铜焊膏（`tin_silver_copper_paste_in`）

根据实际牌号及批号核对原供应状态下焊膏净耗量，包括配方内助焊体系。将实际涂布、留在板上的焊料和助焊残留、移出废膏和独立捕集残余按证据核对。

- 选定流：锡银铜焊膏
- 流属性/单位：质量 / kg
- 数量规则：按参考流归集实际记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`us-epa-solder-lca-2005`

###### 单独领用的表面贴装助焊剂（`separate_reflow_flux_in`）

仅当覆盖的表面贴装或同工单获准返工实际施用时，计入单独领用助焊剂的实际牌号及批次。外购焊膏内的助焊成分随原焊膏计量。

- 选定流：单独领用的表面贴装助焊剂
- 流属性/单位：质量 / kg
- 数量规则：同批次可归属的实测净质量除以大于零的首次验收单板数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`itw-reflow-flux-application`

###### 工业自来水（`tap_water_in`）

厂内用水记录证明存在可归属工艺或公辅消耗时计入。依据供水计量层级排除生活用水并保留实际供水标识。

- 选定流：工业自来水
- 流属性/单位：体积 / m3
- 数量规则：按参考流归集实际记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method-2021`

#### 输出

##### 废物流

###### 废锡银铜焊膏（`spent_solder_paste_out`）

发生转移处理时记录该分类废物流的净质量，追溯发运日期、后续接收方和已记录的处理路线。

- 选定流：废锡银铜焊膏
- 流属性/单位：质量 / kg
- 数量规则：按参考流归集实际记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`us-epa-solder-lca-2005`

###### 送处理的回流焊捕集助焊残余物（`reflow_flux_condensate_out`）

用于实际移除并单独转移的冷凝物或捕集的固态助焊残余物。各有记录的实际物态及接收去向分别核实。区分设备留存沉积、负载残余的过滤介质、废焊膏及废水。

- 选定流：送处理的回流焊捕集助焊残余物
- 流属性/单位：质量 / kg
- 数量规则：同批次可归属的实测净质量除以大于零的首次验收单板数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`reflow-flux-management-epo`

###### 送处理的废回流焊捕集介质（`reflow_spent_capture_media_out`）

仅在已识别的用过过滤材料或其他捕集介质实际移除及转移时采用。对转移的用过介质称量并扣除移交容器皮重。仍负载于介质的捕集物保留在同一废物处理量中。

- 选定流：送处理的废回流焊捕集介质
- 流属性/单位：质量 / kg
- 数量规则：同批次可归属的实测净质量除以大于零的首次验收单板数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`reflow-flux-management-epo`

###### 废裸电路板拼板边条（`panel_rail_scrap_out`）

产生时将拼板框或边条与单板计数分开，记录其材质规格、净质量和实际去向。

- 选定流：废裸电路板拼板边条
- 流属性/单位：质量 / kg
- 数量规则：按参考流归集实际记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method-2021`

###### 送处理的装联公辅废水（`water_to_treatment_out`）

仅在厂址证实存在可归属且送处理服务的特定废水转移时适用。保留实际成分证据、接收方及体积。已识别物质的直接排放按基本流另行记录。

- 选定流：送处理的装联公辅废水
- 流属性/单位：体积 / m3
- 数量规则：按参考流归集实际记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method-2021`

### 过程：质量关闭、放行与处置（`quality_release`）

#### 输入

##### 产品流

###### 板件放行用静电屏蔽袋（`shielding_bag_in`）

有证据时记录实际新用屏蔽袋规格和放行用数量。可周转载具转移及其他包装类型各自建账。

- 选定流：板件放行用静电屏蔽袋
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按参考流归集实际记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`hansphere-consigned-pcba`

#### 输出

##### 产品流

###### 合格工业传感器电路板全客供表面贴装服务（`completed_board_assembly_service`）

每块具有唯一标识、合格且首次有记录地在厂内放行并交接给所有人的板件产生一项参考服务。

- 选定流：合格工业传感器电路板全客供表面贴装服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-board-services-2025`；`ipc-electronic-assembly-acceptance-j`

###### 合格的客户自有贴装传感器电路板（`accepted_populated_pcb_transfer`）

将验收的实物板件与服务数量和已签署的交接记录核对。按客户财产转移计入实物台账。

- 选定流：合格的客户自有贴装传感器电路板
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按参考流归集实际记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`hansphere-consigned-pcba`；`ipc-electronic-assembly-acceptance-j`

###### 归还客户保留所有权的不合格贴装传感器电路板（`nonconforming_pcb_owner_return`）

按客户授权追溯可识别的不合格板退回，其交接时仍为客户财产且无废物认定证据。与合格板及废物转移分开。

- 选定流：归还客户保留所有权的不合格贴装传感器电路板
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按参考流归集实际记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`hansphere-consigned-pcba`；`eu-pef-method-2021`

##### 废物流

###### 废弃的工业传感器贴装电路板（`rejected_populated_pcb_waste`）

有记录的处置确认该去向时，将不合格贴装板作为废物仅记录一次。把废物净质量、原始单板数与实际接收和处理记录核对。

- 选定流：废弃的工业传感器贴装电路板
- 流属性/单位：质量 / kg
- 数量规则：按参考流归集实际记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：厂址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method-2021`

## 7. 分配与联产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_first` | 单一工单负荷与厂内公用工程 | 优先将工单或产线直接计量的量归属至工单。对每个共用计量池，划定不重叠的计量时段和使用部位，论证与该池相关的物理驱动量，使分配数量与不在本范围的负荷同池总量核对闭合。例如，共用线设备使用配对的运行状态时长及实测功率，厂内压缩空气使用实测流量，通风使用有记录的分区负荷。报告驱动量实测数据、剩余负荷、不确定性和分配份额。若重大共用量没有可论证的分配驱动量，提交复核。 | `eu-pef-method-2021`; `us-epa-solder-lca-2005` |
| `allocate_rework_cohort` | 准备、待处理、失败尝试、返工及不合格品 | 将可计量的准备、返工及失败生产归属于相应工单。计入该批次每次加工尝试的资源，包括未成功的返工，以同一已闭合批次的唯一合格件数为分母。全批失败工单应使用其签署的关闭记录，单独披露资源。验收数量为零的批次无单位结果。 | `eu-pef-method-2021`; `hansphere-consigned-pcba` |
| `allocate_property_and_fates` | 保管交接、未用料及残余物 | 将验收后的客户板件及未用料退回作为财产交接，保留实物量和权属证据。依据已证实路线分别核算客户不合格财产及废物。仅有证据证明具独立规格、预期功能和实际交易时认定独立联产品。建立回收模型须声明处理和回收核算约定，且证实对应去向。默认不计入避免原生生产的抵扣。 | `unsd-cpc3-board-services-2025`; `hansphere-consigned-pcba`; `eu-pef-method-2021` |

## 8. 前景数据采集、计算与质量规则

厂址应保留下列批次证据台账。公开装联实例、验收资料及焊料生命周期研究可作为范围和采集类别的依据。这些资料未提供可移用于这条厂内路线的数量范围。采用实际前景记录，说明代表性和不确定性。对每项重大缺口，说明已观察到的情况、未计量及已排除的事项，明确其对影响或完整性的限制。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_fee_title` | `kit_custody` | 合同、权属及保管适用性 | 签署工单、加工费证据及交接记录 | 工单号、付款方、加工费明细、所有人及交接双方、供料责任、厂址和版次 | 核对有效协议、交接单和发票明细或同等的付费服务证明，确认所有权保留至放行。 | 交易及交接事件 | 每份工单及每次交接 | 工单生效至首次工厂交接 | 指定厂址收料、存储与放行环节 | 按工单、版次、批号及接收或放行方关联。记录全部主要投入和贴装板权属。 | 签署工单、费用证据和已核对的保管记录 |
| `cp_consigned_stock` | `kit_custody` | 裸板板位、元器件及未用料退回 | 库存变动与配对核销台账 | 工单及版次、批号、供料标识、拼板位图、拼板数量、可用及空板位、期初期末库存、实装、待处理、废弃及未用退回的数量和日期 | 按规格核对收料、领用、退库和实际发出。如确需件数与质量换算，使用经校准衡器取得的去皮净重样本验证。 | 拼板数、Item(s) 及称量时的 kg | 每次变动并盘点批次期初期末 | 自投入接管至库存截点和交接 | 指定收货库位、产线和厂门 | 保留原始拼板记录，清点板位并按各独立元器件或板件规格核销。汇总时抵销内部移动。 | 签署收据、经验证的拼板位图、库存移动账、签署的退回与库存记录，适用时附校准和皮重证据 |
| `cp_consumables` | `surface_mount_assembly` | 加工方耗用投入及包装 | 物料领用、批次库存和去皮称量 | 实际牌号或物品规格、批次、领用、未用退回、库存、废物出库、皮重和实测质量或件数 | 按工单实际领用和退库核对实耗焊膏、可归属的清洁用品及放行包装。适用时，在整体焊膏领用中单独核算称量的废焊膏和经验证的残留实装物料。 | 各物品分别用 kg 或 Item(s) | 每次领用或退库及库存截点 | 从准备至放行关闭 | 指定产线、库位和放行台位 | 按声明规格区分实耗、实物留存、可用剩余库存和残余物。 | 供应商规格、移动台账、经校准的衡器或点数记录及皮重参考 |
| `cp_energy_plant` | `surface_mount_assembly` | 实际电力及公用工程消耗 | 带时标的分表读数和产线事件记录 | 电表及其上级关系、时段及覆盖、供电来源、读数、运行与已检查事件、校准、公用工程读数、原始驱动量及各共用池总量 | 将间隔读数与工单时段配对。在可行处独立计量直接负荷，记录同一时段内剩余共用公用工程池及其物理因果驱动量。与厂址读数核对并说明公用工程变更和重大未计量负荷。 | kWh、换算后的 MJ，以及独立计量公辅的物理单位 | 每个计量时段并在批次和统计期闭合时归集 | 从工单准备至纳入范围的末次质量和公辅事件 | 收料区、指定产线、质量检查工位和有记录的共用系统 | 汇总直接负荷和分配的共用负荷，去除重复。以具证据的驱动量分配厂内公辅与随单检查消耗。 | 经校准的电表记录、计量点和覆盖图、产线活动记录及核对后的分配份额 |
| `cp_board_release` | `quality_release` | 实物放行与验收关闭 | 签署的质量关闭、偏差及交接记录 | 具体单板或拼板板位号、图样版次、准则版次、检验和所需实体检查结果、处置、关联返工编号、批准和交接日期 | 将客户工单、检验和偏差关闭、复验和首次放行与实物交接关联。检查摘要可由受控的厂内记录审计。 | Item(s) 及事件数 | 每个曾加工的板件或板位、每次检查和处置 | 自装联工单至首次放行和实物交接 | 指定产线、质量工位及明确厂门 | 对不同的合格首次放行件各计一次。在同批台账中保留不合格、待处理、报废、失败和复检板位。 | 签署放行记录、批次关闭、相符交接及关联的检验结果 |
| `cp_reflow_flux` | `surface_mount_assembly` | 实际助焊剂、回流焊残余及直接排放 | 配方批号、上机和返工记录、称量、通风与维护及排放记录 | 产线和工单板位、焊膏批号及其助焊体系、独立助焊剂、用量或去皮读数、施涂方法、实际回流温度曲线及炉气、返工事件、实装及留板、冷凝或沉积、捕集介质、清理或换件及去向、循环及净外排、监测物种或粒径、浓度、配对风量、检出限和覆盖 | 以工单和真实时段匹配用料、施用、回流和获准返工。核实实装和留板残留、设备存留、捕集移交和废水去向，核查实际终端排气及逸散覆盖。将共用捕集维护时段覆盖的所有工单与测值核对。 | kg、用料原始单位、mg/m3 或 m3 | 各用料批次、回流和返工时段及相关移除或排放事件 | 同一批次，涵盖可归属准备、受控返工和设备捕集周期 | 门内贴装、回流和获准返工及实际为其服务的净排放和捕集路径 | 各配方、物态、来源及终端去向的净用量、余量和可核实排放 | 物料规范、热历程、计量和捕集记录、废物接收、监测与覆盖凭证 |
| `cp_residuals` | `quality_release` | 报废、残余物厂外转移及直接排放 | 废物记录、实际排放监测或已审查估算 | 流别、材质、批号或工单、容器皮重、净量、权责交接、实际接收处理方、具体排放物质、介质和测定方法 | 根据移动、检验、废物及公辅记录查明厂内各去向。用接收方签收单核实转移，并依据独立测量或有记录的场址估算核查重大直接排放。分别记录各流并保留未发生或存在缺口的证据。 | kg、m3 或排放物质实际质量 | 每次转移或有代表性的监测间隔 | 从可归属生产至批次关闭前有记录的处置 | 明确的工厂边界与第一接收方 | 按对应工单及相关库存或事件基准分别核对每股流。每件不合格品或每部分残余物只对应一个最终去向。 | 去皮计量、交接链、核实的废物转移与接收单据、来源评估及不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calculate_accepted_count` | `completed_board_assembly_service`; `accepted_populated_pcb_transfer` | 计入完成质量关闭和签署交接的经核实唯一单板号，或互不重复的拼板及有效板位组合。剔除空位、假位、不合格、待处理及重复板位，以各拼板实际合格净板位数统计。核对放行和交接数量，首次检查合格量与最终验收量分别记录。 | cp_consigned_stock; cp_board_release | 同一批次大于零的唯一验收服务分母及相符的实物板件数 | `hansphere-consigned-pcba`; `ipc-electronic-assembly-acceptance-j` |
| `calculate_custody_balance` | 板件与元器件交接记录 | 以统一的板位为基准，期初库存加验收入库等于期末库存、已放行合格板、未用退回、不合格财产退回及有记录的报废和其他有说明的损失之和，待处理与未完成板位计入库存。各元器件规格另行核对期初库存和收料与期末库存、实装、退回及已记录损失的平衡。同单内部转移相互抵销。 | cp_consigned_stock; cp_board_release; cp_residuals | 经过核对并解释差额的库存及实物财产交接件数 | `aivon-consigned-intake`; `hansphere-consigned-pcba` |
| `calculate_shared_load` | `grid_electricity_in` 及有记录的共用计量池 | 将工单不重叠的直接读数与各独立共用计量池的分摊量相加。每池分摊量为该池量乘以本工单实测驱动量除以该池覆盖的驱动量总和。共同分母纳入各工单及其他已分配负荷，并核对未分配部分。保留原始 kWh，需要转为 MJ 时乘以 3.6。 | cp_energy_plant | 可归属本批次的用电量及可追溯的各公辅计量池分配 | `us-epa-solder-lca-2005`; `eu-pef-method-2021` |
| `calculate_reflow_flux_fates` | 实际焊膏体系、独立助焊剂和回流焊残余 | 分供应批号，以期初可用库存及领用量减期末可用库存、未用退料或转出量，核对原供应状态下实际使用量。按实际施用及获准返工记录核对焊料留在焊点、固态或其他助焊残余留板、未回流废焊膏、设备或管道沉积、实际移除的冷凝物与介质、清洗废水及有证据的最终排放。按相容的物料或物种基准取数，不闭合差异保留待查。内循环排气保持场内流，仍附于废介质或混合废物的捕集物纳入实际转移的同一废物流。按同一可归属设备维护时段及全部有关工单核对共用物料或捕集量。采用经证明适用于该源的物理驱动量，无法归属的份额保留待解。 | cp_consumables; cp_reflow_flux; cp_residuals | 原始用料数量、互斥实物去向及待核差异 | `reflow-flux-management-epo`；`itw-reflow-flux-application`；`infineon-smt-reflow-residue` |
| `calculate_reflow_outlet` | 回流或实际获准返工产生的环境排放 | 对同批次各排放时段，采用经过验证的终端物种质量，或相容浓度乘以同排口实测净外排体积，按相容状态换算为 kg。内循环气量不计入净外排，区分风管及有独立证据的逸散排放。若采用估算，应核实适用的实际配方、热历程、装置、控制、排放物种、活动量及输出边界，将组成证据与真实终端去向配对。回流和不同工艺的返工或清洗证据不能互相代用，已测净排放不再扣除捕集。仅在身份、化学或颗粒物报告基准及排放证据足够时，分物种记录直接排放。总挥发性有机物或合金配方不作为特定蒸气、焊料金属或气溶胶的排放证据。保留缺测时段及检出限状态。 | cp_reflow_flux; cp_residuals; calculate_reflow_flux_fates | 分物种、实际终端出口及覆盖时段的可归属排放量 | `reflow-flux-management-epo`；`itw-reflow-flux-application`；`eu-pef-method-2021` |
| `calculate_exchange_per_service` | 固定服务输出以外的可归属数量 | 各项有据可查的批次可归属交换量除以同一批次的唯一已验收服务件数。保留分子单位及独立交换标识。计入准备、重试、不合格品和残余物。验收件数为零或相关实物数据有重大未闭合缺口时，暂停归一化。 | cp_board_release; cp_consigned_stock; cp_consumables; cp_energy_plant; cp_residuals; cp_reflow_flux; calculate_reflow_flux_fates; calculate_reflow_outlet | 每参考服务的清单量及未解决或排除的数量记录 | `eu-pef-method-2021`; `hansphere-consigned-pcba` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_eligibility` | 研究适用性与权属 | 要求实际加工收费条款、全部主要投入为客供且交接时保持权属。批次限于一个厂址、一条产线、一个版次及所覆盖的实体路线。 | 签署协议、费用明细、批次保管交接文件及经过验证的厂门 |
| `quality_closure` | 参考流及实物交接 | 使用经核对且大于零的批次分母，并能追溯实体准则和首次合格放行记录。认定批次已关闭前，识别未决或近期待处理项，以及未完成或未匹配的事件。 | 签署处置及交接记录、板位核销及独立的返工或复检记录 |
| `quality_quantity` | 资源、废物和前景数据完整性 | 区分实际计量、分配、估算、有证据证明未发生及缺失的数量。说明剩余差额，采用有记录的仪器准确度、时间覆盖、分配结构不确定性及估算带来的不确定性。重大缺口未解决时不得声明完整。 | 计量与称重证据、核销表、覆盖台账和不确定性说明 |
| `quality_privacy` | 授权审计与数据导出 | 保留稳定证据索引及每项准则和数量的来源。在受控的厂内记录中保留受限技术资料。导出充分、可引用的汇总证据，以解释参考流、适用范围及结果。 | 可审计的记录引用及允许披露的放行、权属与资源汇总证据 |

## 9. 验证规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope_and_gate` | 适用性与参考流限定项 | 收费或权属记录不匹配、混有不同版次或产线、主要投入为部分客供、缺少实际交接，以及交付物是整机或单独购买的测试时，判定不符合。核实实际采用的实体验收准则和版次。 | `unsd-cpc3-board-services-2025`; `hansphere-consigned-pcba`; `ipc-electronic-assembly-acceptance-j` |
| `validate_count_and_stock` | 单位、批号匹配和物料平衡 | 核实每块唯一的首次合格放行单板对应 1 Item(s)，并等于同一声明批次交接台账中的实物件数。核查拼板总数与有效板位、重复标识、返工与复检状态、互不重叠的不合格品退回及废物路线和期末库存。要求每项重大物料平衡闭合，并保留测量不确定性或有记录的差额。重大差额未解决时标为不完整。 | `aivon-consigned-intake`; `hansphere-consigned-pcba`; `ipc-electronic-assembly-acceptance-j` |
| `validate_utilities_and_residuals` | 计量层级、数量、去向及数据缺口 | 验证实物量非负、计量单位有效、时间和场址边界相符，以及共用池具有可追溯驱动量且总驱动量大于零。核对重复计量，并在相关时提供可归属废物、排放和处理证据。显式审查重大缺失数据、未知去向和缺乏支持的抵扣。 | `us-epa-solder-lca-2005`; `eu-pef-method-2021` |
| `validate_scope_limits` | 验证结果与复用 | 报告已检查工单、记录来源、已完成和跳过的检查、发现、证据缺口和完整性。对不兼容的服务或实物流标识、未经证实的 UUID 支持或未解决的厂址覆盖，在原生模型对外使用前进行复核。机械检查本身不能确认适用性、科学批准或装联性能声明。 | `unsd-cpc3-board-services-2025`; `ipc-electronic-assembly-acceptance-j`; `eu-pef-method-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 通过适用性、质量及数据检查后，在兼容的客户板件模型的服务厂门处使用一次本装联服务模块 |
| allowed_use | 同一声明的收费全客供路线，具有可比的版次、产线、厂址条件和观察期，并依据实际工单和研究边界论证可转用性 |
| excluded_use | 通用贴装板产品清单、包工包料或裸板制造、独立测试、固件、整机、下游运输、整机性能、使用及寿命终结 |
| required_metadata | 计数参考和实物交接的区别、收费及保留权属、板件版次、厂址与产线、可追溯的来源记录索引、批次日期及库存核对、规则及因子依据、验收依据、处理和覆盖选择 |
| required_quality_disclosure | 实测件数与批次代表性、返工及处置、共用池方法和不确定性、证据局限、未解决的标识、计量与缺失或排除量、获准的复用条件 |
| update_trigger | 权属或主要供料责任拆分、板件版次或拼板位图、所覆盖的装联路线、放行准则、供能、产线或厂址边界、分配或处理方式发生变化，或取得重大新数据 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-board-services-2025` | official_guidance | [联合国统计司 CPC 3.0 解释性说明，第 473、481–482 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473) | 第 88 大类收费及权属条件、88741 叶类及相邻的整机服务 |
| `unsd-isic4-electronic-boards` | official_guidance | [联合国统计司 ISIC 第四版 2610 类](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/2610) | 电子电路板制造中实体装联活动的独立分类佐证 |
| `us-census-naics-board-assembly-2022` | official_guidance | [美国人口普查局 2022 年 NAICS 334418，印刷页 267](https://www.census.gov/naics/reference_files_tools/2022_NAICS_Manual.pdf) | 电路板贴装、裸板制作与整机制造相区别的独立依据 |
| `hansphere-consigned-pcba` | extension_guidance | [HanSphere 全客供电路板装联服务](https://www.han-sphere.com/pcb-consignment-assembly/) | 客供裸板与元器件、装联收费、追踪、检验及未用料退回的第一方服务实例 |
| `aisler-pcb-consigned-assembly` | extension_guidance | [Aisler PCB 客供装联服务](https://www.aislerpcb.com/pcba) | 第一方明确区分全客供、部分客供和包工包料，并列有检验和未用料清点退回 |
| `aivon-consigned-intake` | extension_guidance | [AIVON 客供装联收料](https://www.aivon.com/faq/pcb-assembly/can-i-supply-my-own-components-for-pcb-assembly/) | 按客供元器件规定工单、装箱单、批次及数量检查与进料验收的第一方商业证据 |
| `ipc-electronic-assembly-acceptance-j` | standard | [IPC-A-610J 公开目录及范围资料](https://www.electronics.org/TOC/IPC-A-610J_TOC.pdf) | 电路板装联验收证据类型，实际适用版次及准则来自工单 |
| `us-epa-solder-lca-2005` | literature | [美国环保署《电子产品焊料生命周期评价》，EPA-744-R-05-001，第 2.4.1 节](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=20017IVC.TXT) | 焊膏、实体装联电力及施用阶段的独立清单类别 |
| `reflow-flux-management-epo` | literature | [Vitronics Soltec，《回流焊炉的助焊剂管理系统》，EP 0999007 A1](https://data.epo.org/publication-server/rest/v1.2/publication-dates/20000510/patents/EP0999007NWA1/document.pdf#page=4)，[0002]–[0005] 及 [0034]–[0037] 段 | 回流时挥发、迁移、冷凝及过滤为可能路径。设备方案不证明实际场址具有该配置、控制效率或排放量。 |
| `itw-reflow-flux-application` | extension_guidance | [ITW EAE，装联助焊剂及实际施用路径](https://www.itweae.com/applications/electronic-assembly-materials/flux) | 设备制造商说明独立施用与配入焊膏的助焊剂及回流收集、排气。具体工况及焊膏需匹配实际工单。 |
| `infineon-smt-reflow-residue` | extension_guidance | [英飞凌，SON 封装焊接指南](https://www.infineon.com/assets/row/public/documents/24/42/infineon-additional-product-information-son-packages-applicationnotes-en.pdf#page=18)，§3.2 和 §5 | 焊膏、焊点与留板助焊残余的区别。仅取材于回流工序的一般机制。 |
| `eu-pef-method-2021` | official_guidance | [欧盟委员会建议 (EU) 2021/2279 附件一](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | 通用清单覆盖、过程细分、基于物理关系的分配与废物披露 |
