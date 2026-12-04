---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-office-and-accounting-machinery
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 专用办公复印机纸张进给故障现场维修服务

## 1. 范围与适用性

本规则适用于对客户继续持有的一台可识别办公复印机开展的单独计费现场维修，供追溯编制清单。工单须证明纸张进给故障由进纸辊磨损引起、已实际更换为相容的进纸辊或套件，并且同一设备通过普通的单机复印检查后，由客户验收并接回使用。客户继续依原有所有权或保管安排持有设备。供应商交付一次维修服务，设备所有权不随服务转移。

联合国统计司解释性说明明确将复印机纳入办公机械维修，并将计算机外设打印机归入另一维修子类。根据实际机型资料和固定资产或维修记录确定设备类别，确认该设备专用于复印。具备本机复印按钮无法单独证明某台打印机或多用途设备符合条件。规则适用于有证据支持且可单独检查的指定纸路，可为输出用纸纸路，也可为原稿进给纸路。数据集中须标识不同的进给功能。本规则排除计算机外设打印机、类别不明确的多用途设备、场所布线、预防性维护、单独诊断、异地翻修、整机更换、安装或搬迁、托管打印订阅、单独销售的耗材、客户日常复印、商业复印制作，以及软件或网络服务。

Technical Office Solutions 提供收费上门维修并备有进纸辊。TIR 公布进纸维修收费和复印机维修服务。理光香港维护条款要求服务满意完成后签署报告。美国路易斯安那州西北地区政府委员会公开的理光订单将机械磨损维修与安装、软件及连接服务区分开来。纽约州统一法院系统采购附件 F 记录了实际发生的复印机纸路故障及更换和检查，其中一则 2016 年 9 月记录为双面复印时卡纸，随后更换纸盒进纸辊。上述资料分别为服务交易、维修活动和验收方式提供依据。法院资料来自租赁项目，记录包含多种作业。对于任一具体作业，公开材料无法同时证实其满足专用设备、单独计费及客户验收条件。应依据实际工单、零件及验收记录判定适用性并建立历史服务清单。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-office-and-accounting-machinery |
| classification_refs | 参见清单文件中的 CPC 3.0 参照项及权威分类映射。 |
| covered_products | 对客户继续持有的一台专用办公复印机进行单独计费的现场物理维修，更换经确认磨损的进纸辊或套件，直至记录验收和交还 |
| excluded_products | 计算机外设打印机维修、类别不明确的多用途设备、维护订阅、单独诊断、预防性维护、异地维修、整机更换、安装、布线、日常复印、耗材销售、软件及网络服务 |
| representative_product | 对一台已识别的专用办公复印机完成并验收的一次纸张进给故障现场维修服务 |
| production_route | 可归属的工单受理与出行、现场物理维修、受影响纸路的单机复印检查、客户验收及交还，以及可归属的收尾 |
| market_state | 已识别的客户既有复印机经复印检查并完成单独计费维修的验收后，以可用状态交还 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对一台已识别的专用办公复印机现场更换经确认磨损的进纸辊或套件，修复纸张进给故障 |
| How much | 一台复印机的一次已验收维修周期 |
| How well | 同一设备使用已修复的纸路通过普通的单机复印检查，原报告的进给故障未重现。授权接收方确认维修合格，并按同一工单验收接回。 |
| How long or cycle | 从可归属的工单受理至首次通过复印检查并验收交还的一个维修周期。计入可归属的派工、验收前重复作业，以及相关出行和残余物收尾。 |
| reference_flow_link | `accepted_feed_repair` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 对一台专用办公复印机完成验收的纸张进给故障现场维修服务 |
| 参考流属性 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 计件单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 专用复印设备和指定纸路的适用性证据；机型及可审计的设备、场址和工单标识；客户保管关系及服务方角色；单独计费范围；已确认的磨损诊断、零件号及零件状态；复印检查模式、结果及日期；授权验收及交还证据与日期；地理及时间范围；重复作业和截点；零件和其他残余物的保管关系及去向；共享负荷与数据覆盖 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| accepted_repair_count | 参考产品 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 对每一合格设备及维修周期仅统计首次验收交还。到访、经过的小时、部件、页数和发票条目为辅助证据。待验或被拒收作业的验收交付量为零。 |
| transport_activity | `technician_van_travel` | 长度 | km | 分出行路段及车辆类别记录实际可归属的车辆行驶距离。共用路段仅分配一次。使用车辆公里数据集时记录相关的乘员、载荷和运行覆盖。 |
| test_energy_basis | `site_test_electricity` | 能量 | MJ | 使用维修和检查期间可归属的计量用电，或使用有记录的具体机型实测功率与各运行状态的观测时长。按 1 kWh = 3.6 MJ 换算。仅凭复印机额定功率或办公室电费账单无法确定该能耗。 |
| parts_and_residual_basis | 进纸辊、耗材及残余物 | 质量 | kg | 保留零件或耗材数量、标识及状态，连同实测净质量或可追溯的同零件规格。每项残余物使用交接时的净质量并记录皮重。套件及所含部件可共同核对库存，同一交付物仅使用一份上游清单。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 客户现场既有且可识别的专用复印机，已确认出现磨损导致的进给故障，并有单独计费的维修订单 |
| starting_condition_role | 设备由客户继续持有并接受服务。核对标识及保管关系以确认验收时仍为同一设备。既有设备的制造和正常使用在相关时归入更广泛的复印机产品系统。 |
| product_classification_scope | 通过更换磨损的进纸部件，在现场恢复一台专用办公复印机故障的纸张进给功能，属于办公机械维修。 |
| recursive_input_rule | 对每项可归属的分包、交付、车辆行程和废物处理路线，连接边界匹配的供应商清单，或分项建立其基础交换清单。连接分项清单前核对准确的覆盖范围。 |
| upstream_dataset_requirement | 匹配实际相容的进纸辊或套件、部件状态、包装材料、车型和运输方式、电力市场、纸张等级、墨粉及废物去向。披露代理数据，并说明所含配送、车辆运行、燃烧、包装及处理范围。 |
| disclosure | 声明观测场址和工单总体、纸路、保管关系、验收、计量与截点、初级数据占比、去向未确定或待处理情况、计入的运输及供应商服务，以及对复印机制造、日常使用与最终整机处置的排除。披露连接的运输或供应商数据集对资本品的覆盖。 |

### 边界规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| define_repair_scope | onsite_feed_repair | 根据订单、发票或等效记录查明机型属于专用办公复印机，指定纸路已确认有磨损故障，且维修单独计费。计入可归属的准备、出行、零件配送、客户现场作业、检查、重试及收尾，无论耗用资源由哪一方提供。 | `unsd-cpc-3-0-notes-2025`, `technical-office-solutions-ricoh`, `ricoh-hk-maintenance-terms` |
| recognize_handback | accepted_feed_repair | 要求有日期的单机复印检查通过记录，该检查须覆盖受影响纸路，并有同一设备和同一维修范围的授权验收与交还记录。记录介质、复印模式、所观察到的进给结果和检查事件。仅凭发票、技术人员结单或派工记录，验收仍未验证。 | `ricoh-hk-maintenance-terms`, `ny-courts-copier-service-history` |
| separate_other_services | onsite_feed_repair | 根据直接归属的作业和有依据的共享负荷拆分同时完成的其他工作。其他工作影响重大且无法分离的工单应排除。日常复印、年度维护计划、耗材或整机销售及安装须单独处理。 | `unsd-cpc-3-0-notes-2025`, `technical-office-solutions-ricoh`, `nlcog-ricoh-order-2024` |
| close_parts_custody | onsite_feed_repair | 按已批准的工单核对进纸辊的领用、安装、未使用退还及拆除情况。判断拆下的零件是由客户保留、作为旧件交还供应商、临时存放，还是已知进入废物路线。记录持有人和首个接收方，将后续转出回溯至原交接，并披露未知的后续去向。 | `nlcog-ricoh-order-2024`, `ricoh-hk-maintenance-terms` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| onsite_feed_repair | 复印机纸张进给故障现场维修及交还 | required | 已验证适用范围，完成磨损进给部件更换，通过本机复印检查并验收交还同一设备 | 在同一服务过程中分别标记派工、现场作业、检查及验收、残余物收尾活动 | `accepted_feed_repair` |

流卡针对所观察到的不同路线分别列出交换。实际采用其他运输方式、材料、耗材或接收路线，或存在其他直接排放时，按对应记录分别增加交换。记录目的、期间、场址、归属方和供应方，并确认前景清单或已连接清单是否已覆盖该交换。工单、活动及交接台账应独立于尚未核实的流标识保留。

### 过程：复印机纸张进给故障现场维修及交还（`onsite_feed_repair`）

#### 输入

##### 产品流

###### 轻型服务厢式车技术人员出行（`technician_van_travel`）

仅对有实际出行记录且以相容的完整厢式车运营数据集表示的路段计入分配后车辆公里数。共用及返程路段按实际记录核对。使用实测燃料或充电及单独前景使用模型表示的路段，采用以下适用的投入和排放行。免收出行费无法证明行驶距离为零。

- 选定流：轻型服务厢式车技术人员出行
- 流属性/单位：长度 / km
- 数量规则：仅对采用相应完整运营活动的路段，将可归属车辆行驶公里数除以 N。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`technical-office-solutions-ricoh`, `nlcog-ricoh-order-2024`

###### 轻型服务厢式车出行用柴油（`van_diesel`）

对以前景方式建模的实际车辆运行，采用核对后的实际供应柴油品级或调和燃料。保留供应方和实物品级记录，调和燃料或其有据组分计一次。

- 选定流：轻型服务厢式车出行用柴油
- 流属性/单位：体积 / L
- 数量规则：可归属实际燃烧升数及有据的可归属未燃损失之和除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-2023`

###### 轻型服务厢式车出行用车用汽油（`van_petrol`）

对单独建模的车辆运行部分采用核对后的实际供应汽油品级或调和燃料。核实实际品级、供应方和成分。调和燃料或其有据组分计一次。

- 选定流：轻型服务厢式车出行用车用汽油
- 流属性/单位：体积 / L
- 数量规则：可归属实际燃烧升数及有据的可归属未燃损失之和除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-2023`

###### 轻型服务厢式车充电供应电力（`van_charging_electricity`）

按可归属电动行驶使用经核实充电供应点的电量，充电损耗只计一次。按实际电网地区及电压匹配供应。分开记录电量存储变化及未匹配充电时段。

- 选定流：轻型服务厢式车充电供应电力
- 流属性/单位：能量 / kWh
- 数量规则：充电供应端边界的可归属 kWh 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`doe-epa-ev-charging`

###### 相容的复印机进纸辊（`replacement_feed_roller`）

本流适用于单独供应的进纸辊。以套件供货时，记录相容套件的零件号、内含零件及状态，按已识别的独立供货件建模一次，或按核对后的数量逐项建模。

- 选定流：相容的复印机进纸辊
- 流属性/单位：质量 / kg
- 数量规则：已安装或在可归属的尝试中实际消耗的净质量 kg，扣除未使用的退货及库存。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`technical-office-solutions-ricoh`, `tir-xerox-copier-repair`, `nlcog-ricoh-order-2024`, `ny-courts-copier-service-history`

###### 现场维修及检查用电网电力（`site_test_electricity`）

计入维修相关设备和检查时段现场实际耗电，含可归属的未通过检查。实际采用其他供电方式时另列交换。

- 选定流：现场维修及检查用电网电力
- 流属性/单位：能量 / MJ
- 数量规则：可归属的电网用电量，单位 MJ，须经计量或有依据的估算。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`nlcog-ricoh-order-2024`, `ny-courts-copier-service-history`

###### 检查用未涂布复印纸（`test_copy_paper`）

统计维修检查实际消耗的纸张，包括进纸失败和报废的纸张。退回的未用纸及可重复使用的客户原稿应与消耗的测试纸分开追踪。

- 选定流：检查用未涂布复印纸
- 流属性/单位：质量 / kg
- 数量规则：可归属的未涂布纸消耗净质量 kg，直接称量或用实际张数、面积和有记录的定量计算。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`nlcog-ricoh-order-2024`, `ny-courts-copier-service-history`

###### 复印检查消耗的黑色墨粉（`test_black_toner`）

仅用于可归属的黑色墨粉消耗。应有实际消耗的证据，或采用与页面覆盖率和复印模式匹配的实测机型专用因子。没有可靠依据时列为数据缺口。

- 选定流：复印检查消耗的黑色墨粉
- 流属性/单位：质量 / kg
- 数量规则：可归属的黑色墨粉消耗净质量 kg，包括未通过检查的负荷。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`nlcog-ricoh-order-2024`, `ny-courts-copier-service-history`

###### 维修零件瓦楞纸板包装盒（`corrugated_kit_carton`）

此类纸盒随零件供应且生产未被连接的零件数据集覆盖时，使用本交换。

- 选定流：维修零件瓦楞纸板包装盒
- 流属性/单位：质量 / kg
- 数量规则：归属于所供应维修零件的纸盒净质量 kg，取自实测或可追溯记录。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`technical-office-solutions-ricoh`, `nlcog-ricoh-order-2024`

###### 维修零件聚乙烯包装袋（`kit_polyethylene_bag`）

仅在实际零件包装中有记录证实使用聚乙烯袋且零件清单未覆盖该袋生产时，计入此交换。

- 选定流：维修零件聚乙烯包装袋
- 流属性/单位：质量 / kg
- 数量规则：归属于所供应维修零件的聚乙烯袋净质量 kg，取自实测或可追溯记录。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`technical-office-solutions-ricoh`, `nlcog-ricoh-order-2024`

#### 输出

##### 产品流

###### 对一台专用办公复印机完成验收的纸张进给故障现场维修服务（`accepted_feed_repair`）

验收工单确认同一合格设备的受影响纸路通过单机复印检查并已交还时，确认交付。

- 选定流：对一台专用办公复印机完成验收的纸张进给故障现场维修服务
- 流属性/单位：件数 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`unsd-cpc-3-0-notes-2025`, `technical-office-solutions-ricoh`, `ricoh-hk-maintenance-terms`

##### 废物流

###### 废弃复印机进纸辊（`discarded_feed_roller`）

仅在有弃置证据时记录废辊。客户保留的零件或交还供应商但尚未弃置的旧件仍登记在保管台账。后续确认弃置时仅对原工单计入一次。

- 选定流：废弃复印机进纸辊
- 流属性/单位：质量 / kg
- 数量规则：依据相互对应的工单和接收记录确定交接时的废辊净质量 kg。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`nlcog-ricoh-order-2024`, `ricoh-hk-maintenance-terms`

###### 废弃检查用复印纸（`discarded_test_copy_paper`）

统计现场维修检查送入实际废物处理或废纸回收路线的纸张。测试复印件不作为另一服务交付。

- 选定流：废弃检查用复印纸
- 流属性/单位：质量 / kg
- 数量规则：废弃检查用复印纸净质量 kg，取自称量或核对后的数量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`nlcog-ricoh-order-2024`, `ny-courts-copier-service-history`

###### 废弃瓦楞零件包装盒（`discarded_kit_carton`）

包装盒成为废物时单列。重复使用或暂存单独记录，直至实际发生废物转移。

- 选定流：废弃瓦楞零件包装盒
- 流属性/单位：质量 / kg
- 数量规则：进入已观察到的处理或回收路线的废弃纸盒净质量 kg。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`nlcog-ricoh-order-2024`, `ricoh-hk-maintenance-terms`

###### 废弃聚乙烯零件包装袋（`discarded_polyethylene_bag`）

已确认材质的聚乙烯袋废弃时单独记录。采用有记录的去向，去向未知时明确披露。

- 选定流：废弃聚乙烯零件包装袋
- 流属性/单位：质量 / kg
- 数量规则：交付至已观察到的废物路线的废弃聚乙烯袋净质量 kg。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`nlcog-ricoh-order-2024`, `ricoh-hk-maintenance-terms`

##### 基本流

###### 道路车辆尾气排入空气的化石源二氧化碳（`van_fossil_co2`）

采用实际燃料的化石源碳份额或区分碳来源的相容实测量。保留有据的 CO2 总量，披露未核实的来源差额。

- 选定流：道路车辆尾气排入空气的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-2023`

###### 道路车辆尾气排入空气的甲烷（`van_methane`）

采用相容的 CH4 尾气实测或计算质量。蒸发释放在可识别且有据时另计。

- 选定流：道路车辆尾气排入空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-2023`

###### 道路车辆尾气排入空气的一氧化二氮（`van_nitrous_oxide`）

采用相容的 N2O 尾气实测或计算质量。与 NOx 分开记录。

- 选定流：道路车辆尾气排入空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-2023`

###### 道路车辆尾气排入空气的生物源二氧化碳（`van_biogenic_co2`）

采用实际燃烧调和燃料中有据的生物源碳含量，例如汽油中的生物乙醇或柴油中的生物柴油，或采用区分来源的相容实测数据。另计化石源份额。

- 选定流：道路车辆尾气排入空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-2023`

###### 道路车辆尾气排入空气的一氧化碳（`van_carbon_monoxide`）

采用与可归属车辆及运行阶段匹配的 CO 实测或计算质量。

- 选定流：道路车辆尾气排入空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-moves6-road`

###### 道路车辆尾气排入空气的氮氧化物（`van_nox`）

将有据质量口径（例如以 NO2 当量计的质量）与实际因子、结果及选定流匹配。总量与已有相同覆盖范围的明确组分仅计一次。

- 选定流：道路车辆尾气排入空气的氮氧化物
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-moves6-road`

###### 道路车辆一次尾气细颗粒物（≤ 2.5 µm）排入空气（`van_exhaust_pm25`）

采用相容的一次尾气 PM2.5 质量及粒径切割口径。另行区分制动器和轮胎磨损及再悬浮粉尘。避免叠加重叠的颗粒物粒级或总量。

- 选定流：道路车辆一次尾气细颗粒物（≤ 2.5 µm）排入空气
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-moves6-road`

###### 道路车辆尾气排入空气的二氧化硫（`van_sulfur_dioxide`）

采用 SO2 实测质量或与实际排放源相容的估算。采用燃料硫平衡时核实已燃燃料硫含量、气态排放份额和 S 至 SO2 的换算基准。排除已计为颗粒态硫酸盐的硫。

- 选定流：道路车辆尾气排入空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-road-fuel-sulfur`

###### 纳入范围的复印机检查排入空气的臭氧（`test_ozone_air`）

本流仅用于已独立识别为纳入维修检查释放的臭氧，且有相应质量实测或有效的机型及阶段专属释放质量估算。核实实际接收环境介质，将室内生成、衰减及后续释放关联一次。仅有室内浓度或缺少转移证据时保留观测或缺口。

- 选定流：纳入范围的复印机检查排入空气的臭氧
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`uba-office-device-chamber-2009`

## 7. 分配与共产品处理

### 分配规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| assign_by_observed_activity | onsite_feed_repair | 专用于工单的零件、用电、耗材、作业及路段直接归属该工单。共享路段按有记录的行程起因或可追溯的增量距离分给受益停靠点。证据无法区分时，可对可比停靠点声明按停靠点均分的代理方法，分摊比例对结果有重大影响时开展敏感性检验。一次停靠服务多个工单时，可采用有记录且能代表共享负荷的工单或用时拆分。对所有受益方核对共享台账，包括研究范围外的工单。 | `technical-office-solutions-ricoh`, `nlcog-ricoh-order-2024` |
| keep_repeat_work_with_cycle | onsite_feed_repair | 将同一未解决进给故障的初次到访、未通过的检查、再次到访和重开的工单关联至原维修周期。重复工单、部分修复或未验收结果均不增加交付量。已有验收记录后，仅当独立记录证实新的合格故障及单独验收的订单时，才统计新的周期。原故障重新打开或因错误结单而发生的维修应回填原队列，披露报告截点以后的更正。 | `technical-office-solutions-ricoh`, `ny-courts-copier-service-history` |
| account_removed_item_transfer | onsite_feed_repair | 验收维修服务是唯一参考产出。测试纸张和留存设备的保管交接不分配共产品负荷。作为旧件交还供应商时，记录实际可再用或废物状态、接收方及后续处理。已确认的废物处理应按计量结果仅连接一次。披露所连接数据集的实际回收分配或截断规则。前景服务不计入避免新复印机或原生材料生产、或抵扣未来使用的效益。 | `nlcog-ricoh-order-2024`, `ricoh-hk-maintenance-terms` |

## 8. 前景数据采集、计算与质量规则

按服务区域、期间、纸路及工单范围选择一个已闭合的代表性队列。计入对应已验收维修周期的全部可归属尝试，包括验收窗口外的关联记录。为已取消、待处理及独立失败的周期建立并行台账。选择队列之前，先将有记录的共享派工负荷分配给所有受益工单。保留排除的工单数量及实测或估计负荷，并记录其处理及截点。如果研究将独立失败周期归属于已成功交付的服务，须采用时段与地理范围一致的明确定义合格总体，单独计算该负荷并披露分配敏感性。平台流标识尚待核验的活动仍须保留台账。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job_gate | onsite_feed_repair | 维修订单、验收和队列分母 | 工单及交还台账 | 设备代号、机型及分类证据、受影响纸路、原故障标识、工单关联、单独收费证据、日期、磨损诊断、零件号及状态、复印模式、进给结果、授权验收及交还 | 按设备和周期关联订单及发票、服务报告、零件记录和客户签收或可追溯的等效记录。保留其他结果及重开日期。 | Item(s) | 每次下单、到访、检查及结果 | 自受理至交还，并纳入关联更正和收尾 | 用稳定代号识别的服务派工地点与客户服务现场 | 对队列中每个唯一维修周期仅统计一次合格的首次验收交还。保留重复和排除工单供审计。 | 脱敏后的设备记录、工单、复印检查及授权验收 |
| cp_transport | onsite_feed_repair | 技术人员出行和可归属货运 | 派工、里程表及承运台账 | 路段、停靠点、受益工单标识、总距离、车辆及动力类型、已记录的实际燃料或电量、载荷、配送覆盖及日期 | 对照派工核对路线或里程记录，并加入可追溯的货运及接收路段记录。记录复原行程的依据。 核对对应燃料的期初库存、交付、调拨和期末余额，分别核实实际燃烧量及有据的可归属未燃损失与去向。排除未用退回量和结转量。披露未解释差额。 实测值或因子应与实际车辆类别及车型年份、动力系统和配备的排放控制、燃料品级及掺混、活动阶段和当地条件匹配。仅按适用因子要求使用时长、里程、启动次数、已燃燃料量或其他单位。需要时依据核实的燃料属性换算体积或能量基准。 核实供应方活动覆盖范围及充电交付计量、电量存储变化及损耗。 | 按车型记录 km、燃料原单位、电量 kWh、货运采用所连接数据集单位 | 每个路段或每次配送 | 队列可归属的准备、维修、重复作业、返程及收尾出行 | 派工地点、客户现场及服务队列的承运方 | 将专用路段直接归属，按全部受益方拆分共享路段。同一路段的燃料法和距离法仅择一建模。 | 有时间戳的路线记录、计量或燃料记录、货运单、分摊核对 |
| cp_parts | onsite_feed_repair | 材料及包装核对 | 零件领用、退回和材料台账 | 工单标识、机型及零件号、套件物料、相容性、批次、状态、出库及安装数量、净质量和皮重、未用退货、库存、另计包装和配送覆盖 | 将零件及包装记录与发票和安装说明核对。逐件称量或采用可追溯的同一零件质量规格。 | 按匹配的标识记录件数及 kg | 每次出库、安装及退回 | 全部可归属到访和收尾库存变动 | 服务方仓库、供应商及客户现场 | 扣除退回后按匹配的零件标识、状态和包装材料汇总可归属净消耗量，同一供货使用一种表示方式。 | 发票、库存流水、相容零件证明、称量或质量规格记录 |
| cp_check | onsite_feed_repair | 可归属的电力、纸张及墨粉 | 场址计量及检查记录 | 工单和检查标识、受影响纸路、模式、结果、时间、电量读数或实测状态功率及持续时间、耗纸张数、尺寸和纸张定量、墨粉消耗量或有依据的因子 | 记录实际执行的检查及现场耗电，用时间和实测负荷拆分共用计量，并保留数据源和转换输入。使用通用测试介质，记录数量和结果。 核查直接释放时另记实际机型和成像技术、相容墨粉及纸张、预热、检查及可归属后续时段、实际测试张数或各阶段时长、实测或机型专属速率基准、直接捕集或通风路径、去向、检出限，以及环境或室内背景。保留所用因子的设置和工况条件。 | kWh 或 MJ、张数、m2、g/m2、kg | 每次尝试和检查 | 队列维修及验收相关的计量窗口 | 覆盖实际检查的场址设备或本地电路 | 剔除日常复印和维修期外无人值守负荷后，汇总同一周期的可归属计量值及材料消耗，包括未通过的检查。 | 电表观测、模式用时、纸张规格、墨粉实测依据及签认结果 |
| cp_residual | onsite_feed_repair | 拆卸零件及废物 | 零件保管与转移台账 | 工单及交接编号、零件或材料、净质量、皮重、持有人、接收日期、接收方、去向或库存状态、关联出库运输 | 按实际交接、保管及废物记录核对拆下的设备或零件。追踪暂存并记录未知去向。 | 按材料或拆除部件记录件数及 kg | 每次拆卸、交接及收尾复核 | 从拆除到有记录的首次接收，后续已核实的出库关联原周期 | 客户现场、服务方仓库及接收设施 | 按已记录去向汇总实际数量。同一转移的出库和接收记录应去重。 | 零件退回或库存记录、接收凭据、废物转移单及去向缺口登记 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_accepted_cycles | accepted_feed_repair | N 为报告窗口内受影响纸路通过复印检查且经授权首次验收交还的不同合格设备和维修周期组合数。N 为零时无法计算每次交付的清单。 | cp_job_gate; 范围及日期筛选 | 已验收服务次数 N | `ricoh-hk-maintenance-terms`, `ny-courts-copier-service-history` |
| distribute_travel | technician_van_travel | 按一致基准分配每段行程的可归属计量公里数，或另行建模其实际燃料或电耗。共享路段的活动量乘以有记录的工单份额，所有受益方的份额之和为一。以同一工单的分配路段计入队列分子。 | cp_transport; cp_job_gate; 路段活动量及份额 | 归属公里数，或作为替代方式单独建模的车辆消耗量 | `technical-office-solutions-ricoh` |
| van_fuel_and_exhaust | van_diesel, van_petrol, van_charging_electricity, van_fossil_co2, van_methane, van_nitrous_oxide, van_biogenic_co2, van_carbon_monoxide, van_nox, van_exhaust_pm25, van_sulfur_dioxide | 按实际燃烧路段采用相容实测排放质量，或分别汇总各互不重叠且有据的活动量乘以物质专属因子所得结果。燃料基准因子仅使用实际已燃燃料量。区分启动、行驶及适用怠速的覆盖范围，避免重叠。按物质和接收环境介质记录。纯电动路段无燃料尾气，混合动力按实际动力模式记录。同一已覆盖路段使用一次含燃料和使用的完整车辆运营数据集，或结合仅供应数据与可归属的前景使用。将未能确认的重要物料量及排放作为缺口，零量须有据。 | cp_transport；cp_job_gate；匹配的库存、车辆和路线记录；实际测量或单项物质因子 | 归一化前的归属燃料 L、充电 kWh 或实测活动量以及单项物质 kg | `epa-mobile-combustion-2023`, `epa-moves6-road`, `epa-road-fuel-sulfur`, `doe-epa-ev-charging` |
| convert_test_consumption | site_test_electricity, test_copy_paper, test_black_toner | 将可归属电量 kWh 乘以 3.6 转换为 MJ。对实测的机型状态功率 kW 乘以该状态观测时长 h 得到 kWh，并对各状态求和。按张计量时，用张数乘以每张面积 m2 和实录定量 g/m2，再除以 1000。墨粉用量采用单独观测值或匹配因子。 | cp_check; 状态与持续时间、电量读数、张数、尺寸、定量及墨粉证据 | 每项交换可归属的电力 MJ 和纸张或墨粉 kg | `nlcog-ricoh-order-2024`, `ny-courts-copier-service-history` |
| calculate_test_air | test_ozone_air, 其他实际识别的检查释放 | 对单独识别的物质或颗粒物粒级，按互不重叠的相关检查时段加总可归属实际释放质量。采用速率时，将与实际机型、墨粉、纸张及阶段相容的速率乘以实际匹配活动量。转换为 kg，并仅在捕集、衰减或转移有依据时校正至实际接收环境介质。仅有室内浓度、舱内浓度、颗粒计数或认证限值无法确定释放质量。将未表征的 VOC 混合物及颗粒计数作为独立观测保留。缺乏证据时留空量值，并披露可能的排放缺口。 | cp_check；实测数据或机型匹配速率、各阶段、单位及释放边界 | 归一化前按有据接收基准划分的物质质量 | `uba-office-device-chamber-2009` |
| reconcile_materials | replacement_feed_roller, discarded_feed_roller, discarded_test_copy_paper, discarded_kit_carton, discarded_polyethylene_bag | 将领用量与安装或实际使用、已知损耗、未使用退回和期末库存核对。按唯一交接和来源将拆卸物核对为留存、交换旧件、暂存或实际废物。待处理数量与已知处理分开登记。对照相连处置及供应数据集检查所含运输和包装。 | cp_parts; cp_residual; 凭据及连接数据集范围 | 按供货对象及实际去向划分的可归属净质量 kg | `nlcog-ricoh-order-2024`, `ricoh-hk-maintenance-terms` |
| normalize_to_service | 所有清单行 | 汇总相同合格维修周期的各交换可归属量，包括所关联的重复作业，再除以 N。各分子保留所声明的交换单位。参考产出等于 1 Item(s)。 | cp_job_gate; count_accepted_cycles; 分配并换算后的交换合计 | 每参考流的交换量 | `ricoh-hk-maintenance-terms`, `technical-office-solutions-ricoh` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_same_asset | accepted_feed_repair | 有记录的专用设备分类、序列号或稳定代号、客户现场、计费范围、关联作业和有日期的验收必须相互匹配，并指向同一设备。 | 有计费及交还证据的脱敏设备和工单关联 |
| dq_cohort_reconcile | onsite_feed_repair | 将已验收及未验收状态、重复作业和修正与已声明总体、地理及时间边界和未匹配记录核对。披露筛选限制和排除失败工单的影响。 | 工单变动表、重复及截点台账、份额和分母核对表 |
| dq_activity_coverage | onsite_feed_repair | 按交换区分实测、分配、重建、代理及未知数值，记录不确定性、观测期间和来源覆盖。只有活动或保管记录证明时才记为零。 | 计量及里程证据、部件规格、现场明细、覆盖或遗漏登记 |
| dq_downstream_review | onsite_feed_repair | 核实保管关系、数量、首次接收路径及关联的处理范围。库存与未知后续状态分别记录。对实质性代理值和共享出行开展敏感性评估。 | 转移核对、接收凭证、数据集范围及敏感性记录 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_reference_gate | accepted_feed_repair | 合格服务须有相互独立的证据证明设备分类、单独计费、所诊断的进给故障及相容部件已物理更换、受影响纸路单机复印成功，以及同一设备验收交还。缺少任一验收节点证据时标记为不完整。仅诊断、重复记录、整机调换及范围混杂的工单不适用此画像。 | `unsd-cpc-3-0-notes-2025`, `ricoh-hk-maintenance-terms`, `ny-courts-copier-service-history` |
| validate_count_and_shares | onsite_feed_repair | 核实清单 N 大于零、全部交换使用相同的已验收队列和分子基准、重开工单未重复计数，且行程、计量和库存的分摊总量守恒。核查同一行程只纳入一次且实际的重复维修工作已计入。 | `technical-office-solutions-ricoh`, `ny-courts-copier-service-history` |
| validate_actual_amounts | onsite_feed_repair | 保留原始测量、单位、换算输入及不确定性。实质性数量或交接缺失时声明缺口及其重要性。仅凭公开收费、计费时段、额定功率和标称印量无法确定归属清单。 | `technical-office-solutions-ricoh`, `tir-xerox-copier-repair`, `nlcog-ricoh-order-2024` |
| validate_road_and_check_air | 实际道路排放与复印机检查释放 | 将覆盖的排放源及时段与实际行程、适用车辆类别和因子条件核对。核实燃料供应、实际燃烧与有据损失、碳来源、相容质量口径及供应方覆盖重叠情况。披露可能发生但缺量的排放。 所报告各项检查释放须有机型、介质和活动匹配记录，以及独立的质量和接收介质依据。区别检查和日常使用。物质、数量及释放路径未知时显式保留为缺口。 | `epa-mobile-combustion-2023`, `epa-moves6-road`, `epa-road-fuel-sulfur`, `uba-office-device-chamber-2009` |
| validate_disposition | onsite_feed_repair | 核实交接状态下的残余物、接收方和去向记录，确保废物转移和处理未重复计入。核对剩余库存和未确定的去向。采用本画像前复核缺乏依据的回收、整机替换或寿命声明。 | `nlcog-ricoh-order-2024`, `ricoh-hk-maintenance-terms` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 用作办公复印机使用阶段模型中已归属的现场纠正性维修投入，适用的维修频次须另行确定。 |
| allowed_use | 对可比的服务区域、工单范围、设备类别和纸路、相容零件状态、计量负荷覆盖及同一设备验收节点进行追溯建模。 |
| excluded_use | 预测服务频次、按页建模日常复印、综合维护合同、其他维修类别、整机更换或推断寿命延长。 |
| required_metadata | 报告区域及验收期间、工单和到访记录覆盖、合格总体、N、受影响纸路、设备与零件类别、客户和供应商角色、复印检查标准、范围及保管关系。 |
| required_quality_disclosure | 说明实测和代理占比、标识及保管关系缺口、排除或待处理周期及负荷处理、共享出行假设、背景数据集覆盖及不确定性。公开资料无可转用的前景数量范围。 |
| update_trigger | 设备或纸路类别、范围或验收、路线特征、供货状态、设备用能、观测到的维修表现或残余物处理发生实质变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-notes-2025 | official_guidance | [联合国统计司 CPC 3.0 解释性说明，2025 年 6 月 30 日，第 466–467 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=466) | 确立复印设备维修与计算机外设维修及建筑布线的分类区别。 |
| technical-office-solutions-ricoh | handbook | [Technical Office Solutions，理光复印机和打印机维修收费及覆盖范围](https://www.technicalofficesolutions.com/ricoh.html) | 供应商的一手服务资料，证明收费上门维修、进纸辊备件、可能的再次出行及完工后收费。 |
| tir-xerox-copier-repair | handbook | [TIR SIA，施乐打印机及复印机维修](https://tir.lv/en/xerox-printer-repair/) | 供应商的一手服务资料，记录付费进纸辊维修及复印机服务。收费不用于推算清单因子。 |
| ricoh-hk-maintenance-terms | standard | [理光香港，通用维护服务协议，SOD-STDMAI-002/20-06，第 2、8 条](https://www.ricoh.com.hk/en/support/-/media/rhk/files/warranties/general-maintenance-service-agreement.pdf) | 制造商的现场维修及零件条款，以及服务满意完成后的签署验收方式。 |
| nlcog-ricoh-order-2024 | standard | [理光美国与路易斯安那州西北地区政府委员会的 33997282 号订单协议，2024 年 2 月 15 日，订单第 3–4 页](https://www.nlcog.org/pdfs/meetings/2024.03.15/RICOH_IMC3510.pdf) | 实际订单条款区别磨损维修、换件保管、安装及连接服务，不提供本服务的数量范围。 |
| ny-courts-copier-service-history | dataset | [纽约州统一法院系统，OCA/CP-249，附件 F，维修呼叫历史，2016 年 9 月记录](https://www.nycourts.gov/solicitations/ocacp-249) | 客户方发布的复印机租赁项目历史报修记录，例示纸张进给故障和实际换件或检查。 |
| epa-mobile-combustion-2023 | method_factor | [美国 EPA，移动燃烧源直接排放，2023 年 12 月，第 1–4 节](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | 燃料核对，区分化石源与生物源 CO2，并按实际车辆分别估算 CH4 和 N2O。 |
| epa-moves6-road | method_factor | [美国 EPA，MOVES6 概述，第 1.1 节及第 3.1–3.4 节](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | 将道路排放与实际车辆及工况匹配，区分行驶、启动、怠速和非尾气磨损。 |
| epa-road-fuel-sulfur | method_factor | [美国 EPA，MOVES3 道路车辆燃油对尾气的影响，第 9 节（MOVES6 沿用）](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf#page=112) | 适用道路车辆的燃油含硫量、气态二氧化硫和颗粒态硫酸盐平衡。 |
| uba-office-device-chamber-2009 | literature | [德国环境署，办公设备排放测试，Texte 16/2009，第 2 及 4 节，臭氧计算及分阶段结果](https://www.umweltbundesamt.de/system/files/medien/publikation/long/3807.pdf#page=25) | 用于分别判断办公设备臭氧、颗粒物及单项 VOC 观察的方法和数据质量。舱测数据对应其实测设备及试验基准。 |
| doe-epa-ev-charging | official_guidance | [美国 DOE 与 EPA，电动汽车能量去向，充电损耗](https://fueleconomy.gov/feg/atv-ev.shtml) | 供应点充电电量包含因车辆、充电设备和观测条件而改变的损耗。采用实际计量。 |
