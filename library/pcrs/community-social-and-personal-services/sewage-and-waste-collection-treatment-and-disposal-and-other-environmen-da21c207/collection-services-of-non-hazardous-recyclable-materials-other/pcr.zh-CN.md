---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-non-hazardous-recyclable-materials-other
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 零售场所源头分拣废瓦楞纸箱专线收集服务

## 1. 范围与适用性

本规则涵盖商业承运方从已识别的零售收货或拆箱点专线收集源头分拣的废瓦楞纸箱（OCC）。纸箱压平后散放于指定的周转容器或有记录的收集点，按计划或按需收运。使用仅运输本回收物流的柴油货车，一条路线可服务多个零售客户。服务延伸至首个有资质的回收接收方记录卸货和验收，并计入可归属的返程和服务异常活动。记录客户与接收方实际采用的湿损、食品污染和非瓦楞纸材料要求。奥克尼群岛议会的商业服务为分开收集干燥瓦楞纸箱的运营实例（`orkney-trade-recycling`）。

本范围是 CPC 3.0 子类 94229 的一个子集。该子类包括专门收集非居民场所源头预分拣或混合的非危险可回收物。居民可回收物收集属于 94221，非居民一般垃圾收集属于 94239。承运方的收集服务排除独立的准备、集并或贮存服务（94313），以及通过受托回收加工生产二次原料的服务（89420）。独立转运设施服务、打包、工业分拣、制浆、后续运输和处理均在界外。接收检查和部分验收用于记录交接，接收方后续作业单独建模（`unsd-cpc3-notes-2025`；`ea-waste-acceptance-tracking`）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-non-hazardous-recyclable-materials-other |
| classification_refs | CPC 3.0 94229，范围较窄 |
| covered_products | 从已识别的非居民零售收货和拆箱点使用柴油货车专线收集源头分拣的散装废瓦楞纸箱 |
| excluded_products | 居民可回收物收集、混合一般垃圾收集、多物料收集、独立打包或集并、转化为二次原料、再生利用与处置 |
| representative_product | 零售场所源头分拣废瓦楞纸箱专线收集服务 |
| production_route | 车场发车 → 零售点装载及停靠作业 → 同一物流多点运输 → 接收方称重、验收及卸载 → 可归属的返程 |
| market_state | 在记录验收交接后完成的收集服务，以验收物流接收状态下的净千克数计量 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 专线收集所声明的零售废瓦楞纸箱，并向首个有资质的回收接收方完成验收交接 |
| How much | 按接收方声明的等级口径计量接收状态下净验收废瓦楞纸箱 1 千克 |
| How well | 采用零售场所同一物流专线，并依据接收方实际要求记录验收及验收部分的实测质量 |
| How long or cycle | 声明发车批次，跟踪其对应的收集、重试、后续交接和可归属返程直至闭环 |
| reference_flow_link | collection_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 零售场所源头分拣废瓦楞纸箱专线收集服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 零售来源和收集点标识；废瓦楞纸箱专线和容器方式；等级、水分及污染验收要求；接收方标识和资质；校准称重及匹配皮重方法；发车批次和闭环判据；车辆、燃料及共用分配基准；废物保管责任及所有权转移情况；拒收、退回和重试处理 |

在数据集元数据或支撑过程记录中声明全部限定信息。按质量计量的收集服务产品与验收废物的实物流转是不同的交换。接收状态质量包括通常水分及接收方规格允许保留的少量夹杂物。披露验收限制并报告接收状态下的质量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `net_accepted_occ` | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 使用经校准的接收方地磅，或可关联的校准称重记录及有效验收记录。全量卸货时从毛重扣除匹配的车辆和设备皮重，优先使用同次到场皮重。采用存档皮重时，凭记录调整车辆配置、人员和燃料差异。部分验收须采用单独测得的验收部分质量，或由毛重减去匹配皮重及单独称重的留车或单独拒收物料。保持设备和容器皮重口径一致，汇总前将记录单位换算为千克。 |
| `origin_mass` | 零售点收集和共用行驶 | 质量 | kg | 依据载荷分配共用行驶时，使用经校准的车载秤或收集点称量得到各站新增载荷净质量，按车载批次保留各零售来源的质量记录，并保留部分卸货前后的实测载荷。确有依据时可重建来源质量，须报告推算及其不确定性。 |
| `fuel_measurement` | 车辆燃料及排放 | 体积 | L | 通过车载记录或匹配的加注与存量平衡核对实际耗用燃料，保留牌号和单位。升与立方米按相同的体积条件换算；依原生单位要求转为质量时，应记录所用燃料牌号和相应温度下的密度。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 按客户收集协议，已在指定零售收货或拆箱地点交出源头分拣的散装废瓦楞纸箱供收集。 |
| starting_condition_role | 承运方装载时接管所收集物料的实际保管责任。零售拆箱、源头分拣及交出前的工作属于收集服务上游。 |
| product_classification_scope | 从零售点专线收集废瓦楞纸箱，至首个有资质的回收接收方验收。 |
| recursive_input_rule | 将重试或改送物料关联至原始收集和车载批次标识。最终出路及可归属重试活动应与原始发车批次一致。重试载荷仅在首次进入作业时计为新收集。 |
| upstream_dataset_requirement | 依据实际燃料牌号、地区及期间关联柴油供应；直接尾气排放计一次。声明收集车辆、周转容器及其他相关资本品和维护的覆盖范围，纳入时使用相容的上游数据集。 |
| disclosure | 识别客户、承运方、接收方、保管责任及所有权或返利条款，声明收集和接收等级、纳入的车辆作业、返程、接收和异常活动、共享资源及设施边界。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `route_and_stop_work` | 纳入发车、驶往收集点、点间行驶、举升、装载所用车载设备、排队、承运方卸货、可归属空驶返程以及必要再次上门。路线日志分别记录停靠作业与行驶路段。一次空跑可能耗用燃料和时间，装载质量为零。 | `orkney-trade-recycling`；`glec-framework-3-2` |
| `first_receiver_handoff` | 首个有资质的接收方确认卸货并判定验收部分的等级后，完成该部分的验收交接。分别记录保管责任交接与取决于合同的所有权转移。接收方处理、贮存、打包和后续运输单独建模，包括随收集服务一并计费的情况。 | `unsd-cpc3-notes-2025`；`ea-waste-acceptance-tracking`；`defra-waste-duty-of-care` |
| `service_exceptions` | 零售点拒运且留在原处的物料不计入装载质量，仍保留上门记录。记录全部或部分拒收并称量相关部分，跟踪已装载的拒收物实际退回零售点、移交其他有资质出口或合格后再次交付。属于原收集订单的车辆搬运和行驶保留在本清单内。另行委托的后续运输或处理在界外。 | `orkney-trade-recycling`；`ea-waste-acceptance-tracking`；`defra-waste-duty-of-care` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail_occ_route | 零售废瓦楞纸箱收集、运输及验收交接 | required | 商业来源明确、同一物流专线并有接收点记录 | foreground | collection_service |

### 过程：零售废瓦楞纸箱收集、运输及验收交接（`retail_occ_route`）

#### 输入

##### 产品流

###### 路线与停靠作业用柴油（`road_diesel`）

记录纳入车辆实际供应的柴油牌号，包括车辆驱动收集设备及相关怠速。针对有记录的混配油品，分别记录供应和燃烧量，并采用一致基准记录供应牌号和经核实的组分。牌号或组分来源证据不足时保留未解决。

- 选定流：收集车辆实际供应牌号的道路柴油
- 流属性/单位：体积 / L
- 数量规则：可归属的实际柴油牌号燃烧量加独立证实的未燃烧损失（L），除以批次验收千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`glec-framework-3-2`；`epa-mobile-combustion-2023`

###### 服务方提供的周转容器（`collection_bin`）

当研究纳入容器供给且服务方提供高密度聚乙烯周转收集容器时，使用本条件性资本品交换。核实容器材质和所有权，根据有记录的使用寿命分摊实测存量消耗。客户自有容器的处理应在研究的边界披露中单独说明。

- 选定流：高密度聚乙烯周转收集容器
- 流属性/单位：件数 / Item(s)
- 数量规则：归属的容器消耗当量除以批次验收千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`orkney-trade-recycling`

###### 车辆尾气后处理用尿素水溶液（`truck_exhaust_urea_solution`）

仅在纳入车辆实际运行有凭证的尿素水溶液选择性催化还原装置且需单列溶液上游生产时采用。核实供应的浓度及产品、消耗质量和可归因的未使用损失。排除未使用退回及结转库存。

- 选定流：车辆尾气后处理用尿素水溶液
- 流属性/单位：质量 / kg
- 数量规则：归属的溶液供应千克数除以正的批次验收净千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_retail_truck_urea`
- 来源：`epa-heavy-road-2026`；`ipcc-road-urea-2006`

##### 废物流

###### 零售收集点装载的废瓦楞纸箱（`loose_occ_pickup`）

在首次装载时记录源头分拣物流，通过载荷检查及后续质量平衡记录少量夹杂物。

- 选定流：零售收集点源头分拣的废瓦楞纸箱
- 流属性/单位：质量 / kg
- 数量规则：批次新增装载的净千克数除以批次验收千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`orkney-trade-recycling`；`defra-waste-duty-of-care`

#### 输出

##### 产品流

###### 已完成的收集服务（`collection_service`）

声明产品为按验收废瓦楞纸箱质量计量的收集服务。按签署的纸质或电子收据对每份已验收物料计量一次。

- 选定流：零售场所源头分拣废瓦楞纸箱专线收集服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes-2025`；`ea-waste-acceptance-tracking`

##### 废物流

###### 交付并验收的废瓦楞纸箱（`accepted_occ`）

在所记录的保管责任交接点记录验收物流，后续接收方作业和处理界外。该批次验收物流质量等于计量服务完工量的质量。

- 选定流：首个接收方验收的废瓦楞纸箱
- 流属性/单位：质量 / kg
- 数量规则：验收交付净千克数除以批次验收千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-waste-acceptance-tracking`；`defra-waste-duty-of-care`

###### 拒收并移交的湿损废瓦楞纸箱（`rejected_occ`）

当实测的湿损废瓦楞纸箱被拒收且实际移出承运方保管范围时，使用此交换。待重试的载荷在实际交接前保留于保管台账中。

- 选定流：向外移交的拒收湿损废瓦楞纸箱
- 流属性/单位：质量 / kg
- 数量规则：拒收出口的湿损废瓦楞纸箱净千克数除以批次验收千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`orkney-trade-recycling`；`ea-waste-acceptance-tracking`

###### 拒收并移交的聚乙烯缠绕膜（`rejected_pe_film`）

仅当验收检查识别并单独称量薄膜，且有外部交接记录时，使用此交换。其他经核实的残余物应建立场址特定的原子流行，保留其交接和组成证据。

- 选定流：向外移交的拒收聚乙烯缠绕膜
- 流属性/单位：质量 / kg
- 数量规则：拒收出口的聚乙烯缠绕膜净千克数除以批次验收千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`orkney-trade-recycling`；`ea-waste-acceptance-tracking`

###### 移交废物接收方的退役服务方高密度聚乙烯容器（`retired_provider_hdpe_bin`）

仅用于经单独称重且证实为高密度聚乙烯的服务方容器，其在有记录的终端废物交接时离开所纳入的容器供给边界。记录实际组件及接收方。维修、复用、入库存放或作为资产退供属于独立存量事件。退役容器废物不计入废瓦楞纸箱载荷平衡，且排除已由容器清单覆盖的报废阶段。

- 选定流：移交废物接收方的退役服务方高密度聚乙烯容器
- 流属性/单位：质量 / kg
- 数量规则：归属的终端容器废物千克数除以正的批次验收净千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_retired_provider_bins`
- 来源：`orkney-trade-recycling`；`defra-waste-duty-of-care`

##### 基本流

###### 尾气化石二氧化碳（`fossil_carbon_dioxide`）

采用实际燃烧量和经核实的化石组分二氧化碳因子，或单独实测的化石来源尾气二氧化碳。区分生物源燃料碳和另有证据的试剂碳。

- 选定流：排入空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的化石二氧化碳千克数除以批次验收千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-2023`

###### 尾气化石甲烷（`fossil_methane`）

采用与车辆、燃料、控制装置及工况匹配的因子或实测。仅对已核实来源为化石的排放填入化石甲烷。若证据仅给出混配柴油尾气甲烷合计，保留总量，来源专项绑定待相容证据复核。不仅凭混配体积比例分配甲烷。

- 选定流：排入空气的化石甲烷
- 流属性/单位：质量 / kg
- 数量规则：归属的化石甲烷千克数除以批次验收千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-2023`

###### 尾气氧化亚氮（`nitrous_oxide`）

采用适用的独立车辆因子，并将尾气排放与燃料供应区分。

- 选定流：排入空气的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：归属的氧化亚氮千克数除以批次验收千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-2023`

###### 混配柴油尾气生物源二氧化碳（`road_diesel_biogenic_co2`）

仅用于实际燃烧的混配柴油组分中经核实的生物源碳，采用可辨来源实测或适用组分因子。分别记录化石燃料碳及另有证据的尾气试剂碳。来源未知保留未解决并避免总量实测与组分质量重叠。

- 选定流：混配柴油尾气生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的生物源二氧化碳千克数除以正的批次验收净千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_retail_truck_exhaust`
- 来源：`epa-mobile-combustion-2023`

###### 收集车辆尾气排放的一氧化碳（`road_diesel_co`）

采用涵盖实际发动机控制装置、冷态或暖态及负载的物种专项尾气证据。其他一氧化碳来源另计。

- 选定流：收集车辆尾气排向空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气一氧化碳千克数除以正的批次验收净千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_retail_truck_exhaust`
- 来源：`uk-naei-road-emissions-2024`；`epa-heavy-road-2026`

###### 收集车辆尾气排放的以二氧化氮计的氮氧化物（`road_diesel_nox`）

仅用于采用有记录的二氧化氮当量质量、已核实相容原生身份且涵盖物种明确的合计结果。合计量不得代替二氧化氮或一氧化氮分子。对同一源项区间若采用有独立证据的单列物种，覆盖重叠部分仅采用一个表征。

- 选定流：收集车辆尾气排向空气的以二氧化氮计的氮氧化物
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气以二氧化氮计的氮氧化物千克数除以正的批次验收净千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_retail_truck_exhaust`
- 来源：`uk-naei-road-emissions-2024`；`epa-heavy-road-2026`；`epa-road-nox-basis`

###### 收集车辆尾气排放的二氧化硫（`road_diesel_so2`）

采用匹配的气态二氧化硫实测，或使用实际油品硫含量、实际燃烧量及进入排放二氧化硫份额的相容方法。区分颗粒硫酸盐及其他硫去向。燃料硫限值或实测总硫本身不足以确定二氧化硫质量。

- 选定流：收集车辆尾气排向空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气二氧化硫千克数除以正的批次验收净千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_retail_truck_exhaust`
- 来源：`uk-naei-road-emissions-2024`；`epa-heavy-road-2026`；`epa-road-fuel-sulfur`

###### 收集车辆尾气排放的 PM2.5（`road_diesel_pm25`）

仅采用相容的源项专项尾气空气动力学 PM2.5 结果，并记录可过滤或可凝结覆盖。适用时分开制动磨损、轮胎磨损、其他道路扬尘及粒径范围。重叠粒级或组分不得相加。

- 选定流：收集车辆尾气排向空气的粒径不大于 2.5 微米的尾气颗粒物
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气粒径不大于 2.5 微米的尾气颗粒物千克数除以正的批次验收净千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_retail_truck_exhaust`
- 来源：`uk-naei-road-emissions-2024`；`epa-heavy-road-2026`

###### 收集道路车辆尾气排放的氨（`road_diesel_nh3`）

用于实际道路发动机和尾气控制使氨排出的实测或相匹配的经核实排放量，相关时包括有记录的选择性催化还原装置氨逃逸。单凭尿素溶液采购或用量不能确定氨排放量。废物或下游处理的氨不归为道路尾气。

- 选定流：收集车辆尾气排向空气的氨
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气氨千克数除以正的批次验收净千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_retail_truck_exhaust`
- 来源：`uk-naei-road-emissions-2024`；`epa-heavy-road-2026`

###### 尾气后处理中消耗尿素溶液产生的二氧化碳（`urea_derived_co2_air`）

采用有独立证据的试剂专项排放，或有记录的尿素选择性催化还原装置中实际消耗的溶液质量及尿素质量分数。分别记录燃料来源二氧化碳与溶液上游生产。为匹配原生流记录试剂碳来源。尾气二氧化碳总量不得与自身的试剂估算份额叠加。

- 选定流：尾气后处理中消耗尿素溶液产生的二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的试剂来源二氧化碳千克数除以正的批次验收净千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_retail_truck_urea`
- 来源：`ipcc-road-urea-2006`；`epa-heavy-road-2026`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `direct_then_shared_motion` | 能单独识别的客户行驶和燃料消耗直接归属。多个客户共用的行驶池，根据各客户在实际路段上的车载质量与里程计算千克·千米份额，包含在车上等待拒收处理或再次交付的物料。共用空驶进场及返程燃料按所服务路线相关的非零载荷距离份额分摊一次。专为一个订单发车且失败的空驶直接归属原订单。真正共用的失败路线若各段均无载荷，采用有记录的各订单发车作业时间并披露不确定性。 | `glec-framework-3-2` |
| `stop_and_container_work` | 装载、举升、停靠怠速及等待优先直接归属实际服务订单。共用停靠按实测的各订单设备作业或怠速分钟分配，循环可比时可采用实际举升次数。按容器数量及有记录的使用寿命内服务使用份额分摊周转容器供给。核对直接归属、共用和排除活动与来源总量；分配依据对结果重要时报告敏感性。 | `orkney-trade-recycling`；`glec-framework-3-2` |
| `custody_and_value` | 分别记录废瓦楞纸箱、单独移交的拒收物和服务产品。所有权转移、返利或收费作为合同信息记录。收集清单不含再生替代或处理抵扣，服务负荷不按废物售价分配给废物。 | `unsd-cpc3-notes-2025`；`defra-waste-duty-of-care` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_retail_pickups` | retail_occ_route | 零售订单与载荷台账 | 调度和停靠记录 | 订单、来源、收集点、车辆、车载批次、容器、物料等级、毛重和皮重或车载净重、举升次数、停车分钟数、拒运及退回原因 | 将司机记录与客户调度记录及称重或举升日志匹配 | kg、次、min | 每次计划停靠和再次上门 | 从发车批次建立至闭环 | 已识别的零售收集点 | 每个物料部分新增装载质量只汇总一次，记录每次尝试停靠。停靠和举升与行驶和验收质量分开报告。 | 关联单据和调度异常 |
| `cp_receiver_gate` | retail_occ_route | 保管责任及验收台账 | 称重单和接收记录 | 原始收集和载荷标识、车辆、接收方及资质、毛重、皮重、部分质量、称重设备标识、合同等级、湿损或污染判定、收据状态、去向和时间 | 将校准有效的称重单与实际卸货、签署的纸质或电子验收及部分拒收或撤销记录配对 | kg | 每次接收尝试和最终处置转交 | 各已装载批次直至闭环 | 承运车辆及各交接点 | 每个批次的验收质量计一次。按物料和有证据的去向汇总最终拒收，保留待闭环质量。 | 皮重及校准核对、接收方决定、废物转移记录 |
| `cp_truck_activity` | retail_occ_route | 行驶与停靠资源台账 | 车载记录、行程日志及燃料记录 | 车辆和燃料牌号、时间戳、初末读数、路段距离、载荷来源分布、归属的空驶段、停车和举升分钟、加注和存量变化 | 将定位或里程表、发动机运行与调度及接收日志匹配，并按报告期核对发动机小时数与燃料升数 | km、min、L | 各路段及各停靠，报告期内核对燃料 | 闭环发车批次的发车、重试及可归属返程 | 车场、路线、收集点及接收点 | 在同一批次内归集直接归属燃料及经独立核对的行驶和停靠资源池所分得的燃料。 | 车载数据、作业及燃料日志、可复算的分配表 |
| `cp_provider_bins` | retail_occ_route | 周转容器存量 | 容器资产及布置台账 | 容器标识、已确认聚合物、所有权人、布置、更换、收集使用次数及有记录的预期寿命 | 将服务方容器布置及更换记录与服务客户及期间匹配 | Item(s)、次 | 每次布置或存量变化 | 批次布置和有证据的使用寿命 | 已识别的零售收集点和服务方车场 | 以批次实测使用次数占已核实使用寿命内次数的份额分摊。容器皮重与容器供给单独记录。 | 发票或资产记录、使用及退役历史 |
| `cp_retail_truck_exhaust` | retail_occ_route | 车辆直接尾气 | 车辆运行和排放记录 | 车辆及发动机型号或车型年、本地车辆类别、燃料批次及牌号、经核实的混配组成和含硫量、排放控制和运行温度、启动、负载、车速、排队或怠速及动力举升时长、出口数据或因子及覆盖 | 按区间记录实际工况并归属至闭环发车批次，关联实测或因子来源、版本、活动基准、空气排放物种和服务方覆盖。 | 燃料、分项活动和速率原生单位，各物种以 kg 计 | 各有代表性的工况区间 | 同一合格闭环发车批次，包括合格失败站点及空驶返程 | 至交接及可归因返程为止的收集车辆及车辆驱动设备 | 每 1 kg 参考流 | 核实实际油品、工况、控制与服务方覆盖。标识缺乏支持或重叠的源时段。 |
| `cp_retail_truck_urea` | retail_occ_route | 尿素溶液供应及试剂二氧化碳 | 选择性催化还原运行、溶液使用及出口记录 | 车辆、装置及运行区间、溶液品级及质量分数、库存、供应、未使用退回或转拨、消耗质量、有证据的损失及去向、试剂碳来源、直接排放或合计出口覆盖 | 对照供应说明与库存或用量记录，将有证据的消耗与归属车辆工况匹配。 | 溶液以 kg 计，质量分数，二氧化碳以 kg 计 | 按运行区间和供应批次 | 同一合格闭环发车批次 | 纳入线路工况中实际运行的车辆尾气后处理系统 | 每 1 kg 参考流 | 将实际消耗与库存及建模供应分开核实，检查合计二氧化碳证据是否已含试剂碳。 |
| `cp_retired_provider_bins` | retail_occ_route | 服务方容器终端资产废物 | 资产及废物交接记录 | 容器编号、组件及聚合物、权属、合格投放和使用次数、停用及存量记录、去除所收集残余物后的实际重量、交接编号及接收方、服务方报废覆盖 | 关联资产台账及实际终端交接，保留服务方边界并核查已覆盖的负荷。 | 件、经核实的寿命内使用次数、容器废物以 kg 计 | 各纳入的终端交接 | 生命周期内匹配批次的使用份额 | 仅声明容器供给边界覆盖的终端交接 | 每 1 kg 参考流 | 核对维修、复用、存量与终端去向互斥，分开容器皮重及废瓦楞纸箱保管记录。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_denominator` | collection_service, accepted_occ | 撤销或纠正记录处理后，按唯一收据及物料部分标识汇总最终验收净千克数。接收方无法将部分验收判定归属到单个来源时，将合并交付及其活动保留在同一验收批次。只有在实测质量和验收决定均能关联至具体来源时才声明客户级验收千克数。未闭环载荷与其资源活动一并待处理直至闭环。 | 发车批次和接收台账 | 正的批次验收千克数 | `ea-waste-acceptance-tracking`；`defra-waste-duty-of-care` |
| `custody_balance` | loose_occ_pickup, accepted_occ, rejected_occ, rejected_pe_film | 核对新增装载加期初留车，与验收质量、按物料和出口计的最终拒收、期末留车及单独记录的质量调整之间的平衡。根据称重及记录设定容差并调查余差。 | 收集和接收称重、物料去向及车载内容物 | 按载荷记录的质量余差与异常去向 | `ea-waste-acceptance-tracking`；`defra-waste-duty-of-care` |
| `pickup_intensity` | retail_occ_route | 保留直接归属作业和互不重叠的共用资源池后，汇总同一批次内各相容交换量并除以批次验收千克数。用总量除以验收质量，避免对单趟比值取平均。零验收趟次活动保留在原服务批次。 | 闭环批次分子台账和验收质量 | 每 1 kg 参考流的各项交换量 | `ea-waste-acceptance-tracking`；`glec-framework-3-2` |
| `fuel_supply_quantity` | road_diesel | 对各油品在相容体积基准上核对期初库存加交货量与期末库存、未使用退回或转拨、实际燃烧量及经证实的非燃烧损失。可归因燃烧量加独立证实的未燃烧损失仅一次计入上游供应。另记损失去向，未知余额待复核。排除无关工况和结转库存。采用实际混配油品供应，或相匹配且含混配过程的组分供应，每项数量仅表征一次。 | 燃料批次和混配记录、计量、凭证、库存、损失记录及服务方覆盖 | 按验收千克数归一化前分油品的归属供应量（L） | `epa-mobile-combustion-2023` |
| `retired_bin_quantity` | retired_provider_hdpe_bin | 将每个容器仅一次关联至合格终端接收质量。按实际寿命内有记录的批次使用份额分摊该质量，并在服务批次间核对份额。仅在声明供桶边界纳入容器报废且链接的容器数据尚未覆盖时单列。排除废瓦楞纸箱和其他残余物，权属、终端去向或寿命分配未知时留待复核。 | 退役容器实测废物质量、终端交接和报告方服务及寿命内使用记录 | 按验收千克数归一化前归属的终端容器废物 kg | `orkney-trade-recycling`；`defra-waste-duty-of-care` |
| `truck_urea_quantity` | truck_exhaust_urea_solution, urea_derived_co2_air | 对账实际供应和存量与消耗溶液、未使用退回或转拨量及实测未反应损失。归属实际消耗和有证据损失仅一次计入供应并记录损失去向。直接二氧化碳采用匹配的试剂专项实测，或消耗的溶液 kg × 经核实的尿素质量分数 × 44/60。不将未使用量或未反应损失计入排放计算。区分燃料来源、试剂来源及上游制造覆盖。对链接运营及合计尾气实测覆盖去重。 | 溶液台账、消耗质量、配方、碳来源、边界及相容的二氧化碳证据 | 按验收千克数归一化前归属的溶液供应 kg 及另计的二氧化碳排放 kg | `ipcc-road-urea-2006`；`epa-heavy-road-2026` |
| `exhaust_quantity` | fossil_carbon_dioxide, fossil_methane, nitrous_oxide, road_diesel_biogenic_co2, road_diesel_co, road_diesel_nox, road_diesel_so2, road_diesel_pm25, road_diesel_nh3 | 按互不重叠的工况区间汇总各物种实测质量，或用匹配的活动量乘排放因子。核对发动机型号及车型年、本地车型、油品及混配组成、控制装置、工况与输出单位。燃料基尾气使用实际燃烧量。行驶、低速收集、启动、排队及实际车辆驱动举升采用分项活动或有代表性的合并实测。将每次启动、时长和负载或距离的速率匹配至其原覆盖过程；行驶距离不能量化静止动力举升。保留合格失败访问、重试及可归因返程。外购服务仅替代已明确覆盖的源项、工况、燃料供应和物种，未覆盖过程另行记录。披露无依据类别。 | 可归属的实际燃烧及工况活动、经证实的碳来源、匹配因子或实测排放、链接覆盖 | 按验收千克数归一化前各尾气质量（kg） | `epa-mobile-combustion-2023`；`epa-heavy-road-2026`；`uk-naei-road-emissions-2024` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `closed_observation_window` | 所有批次活动 | 声明发车窗口并跟踪关联载荷至闭环。保留归属的再次上门、错过停靠、返回和零验收趟次，披露季节或服务中断并评估代表性。 | 日历、订单和交接审计记录 |
| `grade_and_rejects` | 验收质量和拒收物 | 保留接收规格、实际验收决定、污染观察、部分拒收或留置记录及外部去向。仅观察物料受潮无法量化含水量或干纤维产率。 | 现行规格、称重单和不合格记录 |
| `verified_resources` | 车辆和容器 | 报告车辆类别、燃料、定位及时间覆盖、燃料归属、容器清单覆盖、代用数据份额和缺证的污染物或车辆维护投入。通过敏感性分析说明不确定贡献。 | 活动核对记录、资产记录、排放依据和过程覆盖声明 |

距离、净载荷、停靠、燃料强度、拒收率和容器寿命采用场址特定记录。公开运营资料未给出适用于本服务配置的可移用数值范围。

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `scope_eligibility` | 要求明确非居民零售来源、源头分拣和合格收集方式，同一物流专线运输及首个有资质回收接收方。居民路线、一般垃圾、多物料收集和合并独立准备或处理的清单不符合范围。 | `unsd-cpc3-notes-2025`；`orkney-trade-recycling`；`defra-waste-duty-of-care` |
| `gate_mass_integrity` | 核对唯一验收部分、匹配的有效皮重、实际卸货、正的批次验收千克数以及单列的拒收和重试记录。重建质量平衡，调查超过合理容差的差异。毛重、未称重体积、估算容量或计费数量不能作为验收质量。 | `ea-waste-acceptance-tracking`；`defra-waste-duty-of-care` |
| `commensurate_route_activity` | 将燃料和行驶资源池与原始记录核对，区分停靠作业量与共用行驶。失败活动和可归属的空驶各计一次。标记纳入负荷但在分母中排除的未闭环载荷，或其他无法解释的分子和分母批次差异。 | `glec-framework-3-2`；`ea-waste-acceptance-tracking` |
| `inventory_use_limits` | 原生关联前验证原子交换身份。核对服务与废物实物流、尾气与燃料供应、设施与收集作业各自角色。保留拒收去向、排放因子适用性及未计量类别声明。 | `unsd-cpc3-notes-2025`；`epa-mobile-combustion-2023` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset |
| allowed_use | 收集方式、接收等级、活动及批次基准有证据表明匹配的同类零售废瓦楞纸箱柴油专线，在已披露的排放和资本品覆盖范围内使用 |
| excluded_use | 居民或混合废物收运、干纤维产率、再生浆、回收或避免处置抵扣、单独材料回收、缺失重要排放或资产负荷的全影响比较 |
| required_metadata | 服务地区、零售来源定义、发车日期和闭环、车辆和燃料、收集及验收规格、皮重和质量基准、法定保管责任及所有权条款、验收及拒收去向、分配和范围 |
| required_quality_disclosure | 活动数据份额及覆盖、验收质量不确定性、异常及去向、燃料及因子边界、容器供给、所省略的资产、未量化的污染物及对共用活动分配的敏感性 |
| update_trigger | 来源构成、容器及停靠配置、车辆或燃料、接收等级或接收点、拒收处理或资源归属出现实质变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [联合国统计司《中央产品分类第 3.0 版说明》，2025 年 6 月 30 日，第 488–489 和 514–515 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 分类子集及商业收集、转运设施服务和材料转化的区分 |
| orkney-trade-recycling | official_guidance | [奥克尼群岛议会《商业垃圾服务条款》及其中的商业可回收物收集指南](https://www.orkney.gov.uk/documents/commercial-waste-terms-and-conditions/html) | 收集运营方的一手实例，支撑干燥瓦楞纸箱分收、容器保管、污染及拒绝收集 |
| ea-waste-acceptance-tracking | official_guidance | [英格兰环境署《非危险和惰性废物适当管理措施》第 3 节](https://www.gov.uk/guidance/non-hazardous-and-inert-waste-appropriate-measures-for-permitted-facilities/3-waste-pre-acceptance-acceptance-and-tracking) | 服务交接处的接收称重、可追踪性及不合格记录实践 |
| defra-waste-duty-of-care | official_guidance | [英国环境、食品和农村事务部与威尔士政府《废物注意义务实务守则》](https://www.gov.uk/government/publications/waste-duty-of-care-code-of-practice/waste-duty-of-care-code-of-practice) | 合规保管及转移记录实践；实际服务应核对当地责任要求 |
| glec-framework-3-2 | method_factor | [Smart Freight Centre《全球物流排放委员会框架》第 3.2 版，2025 年](https://smart-freight-centre-media.s3.amazonaws.com/documents/GLEC_FRAMEWORK_v3.2_21_10_25_1.pdf) | 公路活动、距离和空驶依据；停靠作业归属规则为本收集方法的专门规定 |
| epa-mobile-combustion-2023 | method_factor | [美国环境保护署《温室气体清单指南：移动燃烧源直接排放》，2023 年 12 月](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | 按具体物质计量直接燃烧排放及匹配因子基准，不提供场址默认因子 |
| uk-naei-road-emissions-2024 | official_guidance | [英国国家大气排放清单《2024 年清单道路交通排放因子》，过程方法](https://naei.energysecurity.gov.uk/sites/default/files/2026-04/2024_Road_Transport_Emission_Factor_Note.html) | 说明车类专项活动匹配、热态及冷启动尾气与磨损的区分，以及有条件的柴油催化与硫影响。全国车队加权因子不确定实际收集线路的排放率。 |
| epa-heavy-road-2026 | method_factor | [美国环保署《MOVES6 重型道路车辆尾气排放率》，表 1-1、第 2–5 节](https://www.epa.gov/system/files/documents/2026-09/420r26007.pdf) | 区分行驶、启动、怠速及重型车辆选择性催化还原源项。美国模型或道路平均值不能确定本地收集工况或动力举升排放率。 |
| epa-road-fuel-sulfur | method_factor | [美国环保署《MOVES3 道路车辆燃料对尾气排放的影响》，第 9.7 节](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf) | 说明气态二氧化硫核算的活动量基准及单独硫分配处理。使用前核实实际品级及道路工况。 |
| epa-road-nox-basis | official_guidance | [美国环保署《MOVES 中氮氧化物包含的污染物》](https://www.epa.gov/moves/what-pollutants-are-included-oxides-nitrogen-moves) | 说明氮氧化物合计覆盖与单列含氮组分的关系。核实所用模型的实际换算基准及覆盖。 |
| ipcc-road-urea-2006 | method_factor | [IPCC《2006 年指南》第 2 卷第 3 章，第 3.2.1.1 节，式 3.2.2](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf#page=12) | 以消耗的溶液及尿素质量分数区分试剂与燃料燃烧二氧化碳。采用实际配方及使用数据。 |
