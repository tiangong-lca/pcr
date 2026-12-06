---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.veneer-sheet-and-wood-panel-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 未干燥针叶材单板旋切代加工服务

## 1. 范围与适用性

本规则适用于对客户自有且已完成软化调质的针叶材木段进行旋切并收取加工费的服务。加工方接收已去皮并截成旋切所需长度的木段，完成旋切、剪裁、分选和堆垛，并在干燥前首次有据验收后交接未胶合湿单板。来料木材和验收单板的所有权始终归客户。分别记录加工费约定与实物代管交接。客户采购调质木段并核算上游木材和调质，加工方记录服务边界内实际发生的电网用电、可归属物料和排放（`unsd-cpc3-veneer-services-2025`、`corrim-western-plywood-2025`、`usda-fpl-plymap-1990`）。

该 CPC 子类还包括木基板制造服务，本规则只涵盖上述湿单板旋切路线。ISIC 第四版第 1621 类佐证了单板制造活动，CPC 第 88 部门总注确定客户权属和加工费条件。自行拥有并产销或转售的单板按商品处理。单独受托刨削木材属木材制造服务（CPC 3.0 `88311`）。排除原木采购、去皮、截段和调质、刨切或锯切单板、阔叶材、防腐处理、胶黏剂、包括同址作业在内的主动干燥或复干、胶合板及其他板材制造、厂外运输和客户下游使用。一体化产线必须有据可查地划定交接点并分离边界内用能（`unsd-cpc3-veneer-services-2025`、`unsd-isic4-veneer-panels`、`corrim-western-plywood-2025`）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.veneer-sheet-and-wood-panel-manufacturing-services |
| classification_refs | CPC 3.0 `88312`，仅涵盖第 1 节所述代加工子范围（`unsd-cpc3-veneer-services-2025`） |
| covered_products | 对客户自有的已调质针叶材木段进行有偿旋切、剪裁、分选及堆垛，交付合格湿单板 |
| excluded_products | 厂商自行拥有的商品、来料木段预处理及调质、单独受托刨削木材、阔叶材或非旋切路线、干单板、处理材或胶合材、胶合板及其他板材 |
| representative_product | 产出声明材种、等级和尺寸规格的合格未胶合针叶材湿单板的旋切代加工服务 |
| production_route | 已调质木段收料、旋切、剪裁、按合同分选与堆垛、首次有据验收和交接 |
| market_state | 湿单板在干燥前首次验收并交接时完成的代加工服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 以客户自有已调质木段制成合格旋切针叶材湿单板的已完成代加工服务 |
| How much | 以首次交接时实测的 1 立方米验收湿单板净材积计量的服务 |
| How well | 满足订单的材种、单板等级、净长宽厚公差、允许缺陷和湿材含水验收要求。保留实测及验收凭证。 |
| How long or cycle | 一个已结订单或可追溯子批，自已调质木段验收起至湿单板有据交接为止，核对可归属的返工和库存 |
| reference_flow_link | `completed_green_veneer_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 合格针叶材湿单板旋切代加工服务 |
| 参考流属性 | 体积 `93a60a56-a3c8-22da-a746-0800200c9a66` |
| 参考单位组 | 体积单位 `93a60a57-a3c8-12da-a746-0800200c9a66` |
| 参考单位 | m3 |
| 必需限定信息 | 加工费约定和来料、产出权属; 场址、产线和交接点; 订单、木段批号、合格单板批号和日期; 针叶树种或经证实的材种组; 来料调质状态; 等级要求和允许缺陷; 验收净长、净宽、净厚及公差; 实际湿材含水率、方法、基准、采样时间和验收限值; 接收方和放行凭证 |

每一报告分组限于可比的单一材种或已证实材种组、单板等级、名义尺寸规格和含水率验收范围。其他验收等级或规格单列，并核对各分组共用负荷。将产品流限定为有偿代加工服务。用于服务计量的实物净材积仍须在独立物料交接记录中保存。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_net_green_volume` | 合格单板批及服务参考量 | 体积 | m3 | 对各唯一合格的矩形单板，以米计的实测净长 × 净宽 × 净厚求和。不等宽裁剪片采用实测净面积 × 实测厚度。同批同规格多件合计须有验收张数、代表性实测尺寸、抽样办法和不确定性。托盘占用空间、堆垛间隙、超出验收净尺寸的撕损或剪除部分、不合格件及未放行库存不计入。采用交接时实测的湿材尺寸。 |
| `measure_green_moisture` | 来料、合格单板及木质残余物 | 含水率与质量 | kg 和干基质量分数 | 说明批次采样、时间、仪器、校准和含水率基准。测定代表性干基含水率 u =（湿质量 − 绝干质量）/ 绝干质量。采用木材干质量 = 湿材净质量 /（1 + u）核对木材物料。湿基水分质量分数 w 按 u = w /（1 − w）换算。记录含水率仪表与适合该材种、温度和湿材含水范围的参考方法之间的适用相关性。干质量用于物料核对，参考流体积按实测尺寸确定（`usda-wood-moisture-2021`）。 |
| `retain_actual_electricity` | 产线和可归属辅助电力 | 能量 | kWh、MJ | 保留覆盖区间的实测净电量 kWh。所选用电数据集要求时，按 1 kWh = 3.6 MJ 换算。归一化前核对上下级电表和共用负荷。核对工厂供电区域和电压（`corrim-western-plywood-2025`）。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 客户自有的针叶材木段，已经去皮、截成旋切所需长度和完成调质，并按工单规格验收接管 |
| starting_condition_role | 上游木段备料和调质完成后进入代加工的客户实物来料 |
| product_classification_scope | 将客户已调质木段旋切成剪裁、分选和堆垛后的合格湿单板并收取加工费 |
| recursive_input_rule | 同订单复裁、重新归组、内部流转及扣留堆垛在首次合格或去向确认前均属在制品。按原批号核对退回或重新领用的物料。 |
| upstream_dataset_requirement | 适用的加工方投入和废物处理各链接一次。客户按相配的规格和含水状态另行链接调质木段供应及物流，并链接唯一的代加工结果。 |
| disclosure | 报告权属和加工费、合同规格、收料及交接点、已隔离的产线负荷、批组及验收、计量覆盖、返工、残余物去向与责任以及不确定性。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_custody_fee` | 合同及客户实物 | 核实木段和放行单板均属客户。追溯加工费、权属、批次收料及接收方签收。木段由客户采购或在同址调质时，其供应与调质在旋切边界外核算。 | `unsd-cpc3-veneer-services-2025`；`corrim-western-plywood-2025` |
| `boundary_green_end` | 湿单板工段及一体化场址 | 纳入首次合格湿单板交接前可归属的收料、暂存、厂内电动搬运、旋切、剪裁、湿单板分选及堆垛、检验、同单返工、清理与残余物分类。一体化场址分别划出调质、干燥、胶合和板材制造。 | `corrim-western-plywood-2025`；`usda-fpl-plymap-1990` |
| `boundary_source_transfer` | 工序证据与定量输入 | 以美国西部胶合板调查的工序图和 PLYMAP 的湿工段划分作为工序证据。用电、交付材积、产出率、含水率和残余物数量采用场址批组数据。一体化工厂汇总值及模拟默认参数采用其他边界和基准。 | `corrim-western-plywood-2025`；`usda-fpl-plymap-1990` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `conditioned_block_receipt` | 调质木段收料及代管 | required | 所有适用订单 | 收料、批次与库存跟踪、未用来料返还 | 1 m3 参考流 |
| `green_veneer_peeling` | 湿单板旋切、剪裁和分选 | required | 所有适用订单 | 旋切线及辅助用电、同订单返工 | 1 m3 参考流 |
| `green_veneer_release` | 首次湿单板交接及残余物去向 | required | 所有适用订单 | 合格服务、实物代管交接及残余物分类 | 1 m3 参考流 |

已观测的辅助投入和释放采用单一物质分别设行，例如一种实际使用的润滑剂，或一种已识别并指明受纳环境介质的基本流污染物。纳入适用的场内废物。分别记录经证实不存在的流和仍有待解决的重要缺口。每种残余实物按有据的实际出界去向记录一次。实物单板交接与服务指标在场址台账中关联，二者数据角色各自独立。

### 过程：调质木段收料及代管（`conditioned_block_receipt`）

#### 输入

##### 产品流

###### 客户自有已调质针叶材旋切木段（`conditioned_block_in`）

记录按订单验收入库的去皮、截段木段的去皮重湿质量、来料批号、收料状态及含水率样本。客户采购及权属记录纳入代管台账。

- 选定流：客户自有已调质针叶材旋切木段
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`corrim-western-plywood-2025`

#### 输出

##### 产品流

###### 返还的未用已调质针叶材旋切木段（`unused_block_return`）

以对应收料批号和客户收据单列实际返还的合格未用木段。截点仍留场内的未动用来料结转库存。

- 选定流：返还的未用已调质针叶材旋切木段
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-veneer-services-2025`

### 过程：湿单板旋切、剪裁和分选（`green_veneer_peeling`）

#### 输入

##### 产品流

###### 电网电力（`grid_electricity_in`）

保留交接前可归属于湿单板工段的实测用电，包括收料和电动搬运、设定、运行、可归属的待机、纠正、检验、堆垛和清理。按照第 7 节的实测区间证据分摊共用负荷。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按参考流归一化的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`corrim-western-plywood-2025`

###### 湿单板生产设备用液压油（`green_peeling_hydraulic_oil`）

为合格旋切或剪裁服务的实际液压回路使用新领用油时纳入。核实实际油品配方、等级、机内存量及净用量。其他现场设备（如调质、干燥和板材生产）不计入此项。

- 选定流：湿单板设备用液压油
- 流属性/单位：质量 / kg
- 数量规则：将批组归属净质量除以同批正的首次验收湿态单板净体积。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`record_green_end_maintenance`
- 来源：`raute-r7-hybrid-veneer-machinery`；`corrim-western-plywood-2025`

###### 替换的单板旋切刀片（`replacement_rotary_peeling_knife`）

合格单板旋切设备实际领用并使用的已识别可替换刀片适用。核实刀片件、等级、实测部件质量及使用寿命。重新刃磨后返回的刀片仍按原部件追踪。

- 选定流：替换的单板旋切刀片
- 流属性/单位：质量 / kg
- 数量规则：将批组归属净质量除以同批正的首次验收湿态单板净体积。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`record_green_end_maintenance`
- 来源：`raute-r7-hybrid-veneer-machinery`

#### 输出

##### 废物流

###### 外送处理的湿单板设备废液压油（`green_peeling_used_hydraulic_oil`）

单独移交给有凭据的处理或回收接收方的排出或实际收集的废油适用。机内留存和继续回用的油、未用退回和另行处理的混合物流分开。

- 选定流：送处理的湿单板设备废液压油
- 流属性/单位：质量 / kg
- 数量规则：将批组归属净质量除以同批正的首次验收湿态单板净体积。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`record_green_end_maintenance`
- 来源：`raute-r7-hybrid-veneer-machinery`；`epa-used-industrial-hydraulic-oil`

###### 作为废物外送的退役单板旋切刀片（`discarded_rotary_peeling_knife`）

实际退役并单独外送处理或回收的旋切刀片适用。核实部件净质量及接收路径。返磨或返还复用作为非最终去向记录。

- 选定流：废弃单板旋切刀片
- 流属性/单位：质量 / kg
- 数量规则：将批组归属净质量除以同批正的首次验收湿态单板净体积。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`record_green_end_maintenance`
- 来源：`raute-r7-hybrid-veneer-machinery`

### 过程：首次湿单板交接及残余物去向（`green_veneer_release`）

#### 输出

##### 产品流

###### 合格针叶材湿单板旋切代加工服务（`completed_green_veneer_service`）

以适用工单的合格湿单板净材积计量服务，对同一单板仅计一次。声明分组内每一立方米合格湿单板净材积对应一个参考量。

- 选定流：合格针叶材湿单板旋切代加工服务
- 流属性/单位：体积 / m3
- 数量规则：1 m3
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-veneer-services-2025`

###### 合格未胶合针叶材湿单板（`accepted_green_veneer_transfer`）

在向客户交接代管实物时记录合格单板批号和湿态净材积，使其与服务分母属于同一批组。另记实测湿质量和含水率用于核对木材。

- 选定流：合格未胶合针叶材湿单板
- 流属性/单位：体积 / m3
- 数量规则：按参考流归一化的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`corrim-western-plywood-2025`

###### 可利用的针叶材湿旋切芯（`usable_peeler_core_out`）

对有证据用于后续生产的出界旋切芯，记录接收方、规格、净质量和所有权。厂内尚待确认去向的旋切芯保留在库存中。

- 选定流：可利用的针叶材湿旋切芯
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`corrim-western-plywood-2025`

###### 可利用的针叶材湿单板剪裁边角料（`usable_green_clippings_out`）

对有据用于后续生产的分拣边角料记录净质量、接收方和所有权。将实际合格交接与内部回用或废弃边角料区分记录。

- 选定流：可利用的针叶材湿单板剪裁边角料
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`corrim-western-plywood-2025`

##### 废物流

###### 废弃针叶材湿旋切芯（`discarded_peeler_core_out`）

按去皮重净质量记录作为废物出界的旋切芯，记录有据去向和处理责任，并与有据可用的旋切芯交接分列。

- 选定流：废弃针叶材湿旋切芯
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`corrim-western-plywood-2025`

###### 废弃针叶材湿单板剪裁边角料（`discarded_green_clippings_out`）

按实际移交和净重记录废弃剪裁边角料。另行跟踪留存物料和单列的完整不合格单板。

- 选定流：废弃针叶材湿单板剪裁边角料
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usda-fpl-plymap-1990`

###### 废弃不合格针叶材湿单板（`discarded_green_sheet_out`）

作为废物出界的完整不合格单板仅记录一次，注明净质量及去向。复裁单板及留用部分追溯至原批号。返还客户的不合格单板按客户财物另行记录。

- 选定流：废弃不合格针叶材湿单板
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usda-fpl-plymap-1990`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_measured_line_load` | 共用产线和辅助用电 | 优先采用分表或拆分工序。按实测各工况功率、运行时长和实际批组占用状况分配同一区间各竞争负荷的上级表剩余电量。纳入有据可查的设定、待机和清理份额。互不重叠的分表读数与全部剩余份额合计应与上级表核对。重要份额缺乏证据时，清单不完整。 | `corrim-western-plywood-2025`；`usda-fpl-plymap-1990` |
| `allocate_single_service` | 有偿委托服务与合格单板实物交接 | 将边界内工作及失败作业和返工归属至履约批组。交还的实物按客户财物代管记录。在匹配的客户商品模型中，代加工服务和上游备料供应各独立链接一次。 | `unsd-cpc3-veneer-services-2025` |
| `classify_green_residuals` | 旋切芯、剪裁边角料和不合格单板 | 留存库存和同订单内部流转的回用料记入场址台账。实际可利用交接与废物分别记录权属、规格或状态、去向和责任。确有另一具备生产用途的产出时，先拆分可直接归属的活动，再对共用负荷采用研究中已说明的分配方法并开展敏感性分析。单凭销售、存放、可能的燃料用途或废物转移均不能取得避免负荷抵扣。按实际权责边界将实际处理只链接一次。 | `corrim-western-plywood-2025`；`usda-fpl-plymap-1990` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

对同一已结订单、可追溯子批或按一致边界核对的批组保留下列记录。须验证原生流身份和属性支持后，方可建立正式交换级链接。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `record_block_custody` | `conditioned_block_receipt` | 木段收料、领用、返还和库存 | 签署收料单、批次工序单及库存台账 | 订单、批号、所有方、材种、调质状态、去皮重湿质量、含水率样本、期初及期末库存、流转记录 | 按批核对收料和库存。使用校准衡器并保留毛重及皮重。按声明方法对组成批次抽取含水率样品。 | kg、干基含水质量分数 | 每批及库存截点 | 匹配批组的收料及库存 | 交接点和界内存储区 | 每参考流 | 收料单、衡器核验、校准及含水率记录 |
| `record_green_end_electricity` | `green_veneer_peeling` | 服务内产线和辅助用电 | 分时段电表和设备活动记录 | 上下级电表编号、倍率、时间和 kWh、各订单工况功率和占用时长、供电地理区域及电压 | 同步取数并追溯电表层级。实测各工况功率用于共用负荷分摊。记录清理、待机及返工时段。 | kWh、kW、h | 每个运行或分摊区间 | 同一批组，截点与放行记录核对 | 收料区、产线、堆垛、交接与辅助用电 | 每参考流 | 表计校准、分时段合计、分摊依据和供电证明 |
| `record_green_acceptance` | `green_veneer_release` | 验收净材积、等级、含水率及交接 | 检验记录及签署交接单 | 订单和批号、唯一单板或互不重叠的堆垛编号、验收张数、逐片或抽样净尺寸与面积、等级、缺陷、含水率基准及读数、质量与皮重、时间戳和接收人 | 用经校准的器具在湿态测量净尺寸。成组计量采用有记录的抽样方案，保留变异。采样获取实际含水率，把唯一验收结果与实物交接匹配。 | m、m2、m3、kg、干基含水质量分数 | 每次放行及相应抽样 | 适用批组首次交接 | 干燥前湿单板检验和交接点 | 每参考流 | 签署检验及交接、量具和含水率验证以及来料批次可追溯性 |
| `record_rework_wood_fates` | `green_veneer_release` | 木材核对、返工与残余物 | 批次流转单、称量单、库存台账和接收凭证 | 原批号及工序、返工措施及所得等级、期初及期末在制品、出界类型、去皮重质量、含水率基准、权属、去向与处理责任 | 逐次关联返工与原批号，按一致截点盘点。分离后的残余物称量并采样，注明实际去向。跨期留存物料对应库存或之后移交。 | kg 和干基含水质量分数 | 每次返工或流转及库存截点 | 同一生产和放行批组 | 湿单板产线、残余物库位及交接点 | 每参考流 | 返工历史、称量和含水率凭证、接收方凭据及核对记录 |
| record_green_end_maintenance | green_veneer_peeling | 液压油使用与刀片寿命和末端去向 | 油品和部件规格、领用和维护、称量与接收记录 | 合格设备和回路、工单和服务时间、油品等级和批号、温度密度、期初期末库存及回路存量、补油、排出、回用、已捕集损失、刀片标识及净重、安装及刃磨退役、记录的接收方与去向 | 将实际领用、在机使用、回收再用和移交与设备及工单关联，核对油量及刀片净量和寿命。 | kg，保留原始油量、温度和密度及刀片寿命活动量 | 每次领用、维护、刀片更换、移交及期末 | 匹配合格服务批组及部件与油品结转 | 实际湿态旋切和剪裁设备及废物交接点 | 每参考流 | 油品等级、部件规格及寿命记录、存量与接收证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_green_release` | 参考流分母及全部前景交换 | 汇总声明分组内唯一合格交接的湿单板净材积 V，要求 V 大于零。匹配批组的每种交换可归属总量均除以 V。纳入设定、可归属待机、失败加工与纠正，核对批组库存。超出验收规格的剪裁部分、不合格件和待放行堆垛均不得计入 V。 | 批组批号对应关系、验收净尺寸或面积和厚度、数量、放行、库存、返工和可归属交换总量 | 每 1 m3 参考流的界内清单 | `corrim-western-plywood-2025`；`usda-fpl-plymap-1990` |
| `close_dry_wood_balance` | 木材来料、输出及库存 | 按含水率分组，将有代表性的去皮重湿净质量换算为木材干质量。比较期初木材库存、在制品与收料之和，以及期末库存、合格实物、未用返还、可用物料交接、废弃物及其他实际损失和出界量之和。留存物料结转一次。抵消内部移转，披露带符号的差额、容差和不确定性。 | 实测湿质量、配对含水率、期初与期末库存、去向和放行记录 | 按批组汇总的木材干质量带符号差额 | `corrim-western-plywood-2025`；`usda-wood-moisture-2021` |
| `close_line_electricity` | 直接及共用电量 | 汇总批组互不重叠的可归属分表电量及各上级表剩余负荷的有据份额。将排除的工序和其他订单用电一并与上级总表核对，对界内服务按同一 V 归一化。 | 同步表计记录、各工况功率、占用情况与合格净材积 | 批组电量及每 1 m3 参考流的 kWh | `corrim-western-plywood-2025`；`usda-fpl-plymap-1990` |
| reconcile_green_hydraulic_oil | green_peeling_hydraulic_oil; green_peeling_used_hydraulic_oil | 分别核对新油库存及回路期初期末存量、净补加、排出、回用、退回和有证据的泄漏去向。体积采用该油品对应温度下的密度转为 kg。实证共同设备服务的驱动量用于归属；留存工质与归属负荷跨期结转。废油仅在单独实际移交有凭据时计入，混合废物按实际去向另记。未解差额与独立证实的环境排放分开。按 normalize_green_release 除以同批正的 V。 | record_green_end_maintenance; record_green_acceptance | 归属油投入及有接收凭证废油 kg | raute-r7-hybrid-veneer-machinery; epa-used-industrial-hydraulic-oil |
| attribute_rotary_knife_life | replacement_rotary_peeling_knife; discarded_rotary_peeling_knife | 将实际领用的刀片按标识与库存、安装、返磨、复用及最终移交核对。按该刀片有凭据的整个使用期间各工单实际旋切活动归属实际部件净质量，跨期追踪仍服役的刀片和分配量。返磨不构成新部件或废物。仅按实际净质量登记单独退役外送量并关联接收方。资本设备和刃磨服务不得重复计入刀片物料。按 normalize_green_release 对同批正的 V 归一化。 | record_green_end_maintenance; record_green_acceptance | 归属刀片物料及实际退役移交净 kg | raute-r7-hybrid-veneer-machinery; corrim-western-plywood-2025 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_compatible_lots` | 批组与参考产出 | 要求适用性一致，材种、等级、规格及含水率范围可比，放行与测量记录相匹配，截点一致。根据放行滞后情况核对期初、期末木材和在制品。 | 批次关联、合同、代管记录和有据验收 |
| `quality_measured_amounts` | 体积、含水率、用电和残余物 | 说明校准、不确定性、抽样代表性和时间覆盖。报告实际数据缺口，记录有据确认的无流情形，并将重要未解决缺口标记为不完整。 | 表计核对、代表性样品、质控、接收方记录及不确定性评定 |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_scope_and_cutoffs` | 合同、场址和模型边界 | 核实加工费和客户持续保有权属、收料前调质、干燥前验收湿单板交接，以及和木材刨削、干燥机与板材工序的隔离。确认订单和场址表计截点与模型批组一致。 | `unsd-cpc3-veneer-services-2025`；`corrim-western-plywood-2025` |
| `validate_unique_net_volume` | 服务分母和签署放行 | 根据尺寸、张数和验收重算以立方米计的正值湿单板净材积。核查规格、等级和实际含水率，排除重复、待放行库存及不合格件。复裁后合格的单板只计最终净材积一次。确认每种交换采用同一分母。 | `usda-fpl-plymap-1990`；`usda-wood-moisture-2021` |
| `validate_wood_reconciliation` | 木材、返工与残余物 | 按批次和含水率分组检查干基库存平衡和干质量计算。每次移交均须有据说明去向、状态和责任，分别跟踪旋切芯、边角料及不合格单板。重大差额须有证据和合理容差。 | `corrim-western-plywood-2025`；`usda-wood-moisture-2021` |
| `validate_measured_electricity` | 场址表计与共用负荷 | 检查实测区间 kWh、表计层级和按工况分配的份额。核对负荷且只计一次，适用时确认能量单位换算。重要负荷缺失、表计重叠或共用电量归属无依据时，覆盖不完整。 | `corrim-western-plywood-2025`；`usda-fpl-plymap-1990` |
| `validate_identity_and_model_links` | 参考流及全部实际交换 | 链接前验证服务和每项实际交换的身份、属性、单位及供应方。核查木材采购、服务、代管交接和残余物处理职责各自区分且仅计一次。将未解决的身份和重要证据缺口列入完整性报告。必需检查仍未解决时不得作为合格的下游数据集。 | `unsd-cpc3-veneer-services-2025`；`corrim-western-plywood-2025` |

## 10. 发布数据集使用说明

| 字段 | 值 |
| --- | --- |
| dataset_role | 合格的湿单板旋切服务二级数据集（`secondary_dataset`） |
| downstream_use | 在已验证客户物料系统中，为干燥前合格湿单板的匹配净材积链接一次 |
| allowed_use | 具有场址、来料状态、声明材种、等级、湿材尺寸和含水率基准可比证据的代加工服务归属 |
| excluded_use | 调质木段供应、自有单板生产、干单板或板材数据集、默认残余物抵扣及未经验证的替代量 |
| required_metadata | 合同及权属角色、来料和单板适用限定、地理及日期、截点和交接、表计及库存范围、归一化、残余物去向与分配 |
| required_quality_disclosure | 可追溯性与校准、材积和含水抽样、物料和用电平衡、份额、残余物责任、覆盖和不确定性。缺少匹配一手数据时，无法给出本路线的用电及产出率区间。 |
| update_trigger | 来料或调质范围、材种、等级、尺寸或含水范围、交接点、产线或公用工程边界、验收、共产品用途或分配发生变化，或取得更好的场址或原生流身份信息 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-veneer-services-2025 | official_guidance | [联合国统计司《CPC 3.0 解释说明》，2025 年 6 月 30 日，PDF 第 473、477 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 部门的客户权属及加工费条件、单板加工子类及其与木材加工的区分 |
| unsd-isic4-veneer-panels | official_guidance | [联合国统计司 ISIC 第四版第 1621 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1621) | 单板及木基板制造类中单板制造活动的单独界定 |
| raute-r7-hybrid-veneer-machinery | handbook | [Raute，R7-Hybrid 湿单板旋切生产线，说明书第 2 页](https://www.raute.com/en/lines-and-machines/lines/veneer-peeling/veneer-peeling-line-r7-hybrid/?pdf=brochure#page=2) | 制造商说明液压、电气与更换刀片选项。实际现场装置、物料和去向须另核实。 |
| epa-used-industrial-hydraulic-oil | official_guidance | [美国环保署，废油类别参考表](https://www.epa.gov/hw/reference-table-question-what-used-oil) | 工业废液压流体作为管理实例。实际分类及接收路径取自现场。 |
| corrim-western-plywood-2025 | literature | [Puettmann，CORRIM《美国西部针叶材胶合板生产生命周期评价》，2025 年，第 5.4.1–5.4.4 节及表 9–10](https://corrim.org/wp-content/uploads/2025/05/LCA-Report-Western-Plywood-Report-Final.pdf) | 木段调质、湿材旋切与剪裁、干燥及板材工序的划分，以及木材与电力流的识别 |
| usda-fpl-plymap-1990 | literature | [Spelter，美国农业部林产品实验室《PLYMAP》，FPL-GTR-65，引言及第 9–12 页](https://research.fs.usda.gov/download/treesearch/9658.pdf) | 湿单板工段的划分、剪裁与堆垛记录及与干燥的区分 |
| usda-wood-moisture-2021 | handbook | [Bergman，美国农业部林产品实验室《木材手册》，FPL-GTR-282，第 13 章](https://research.fs.usda.gov/treesearch/62261) | 含水率基准、抽样、绝干测定及仪表适用性限制 |
