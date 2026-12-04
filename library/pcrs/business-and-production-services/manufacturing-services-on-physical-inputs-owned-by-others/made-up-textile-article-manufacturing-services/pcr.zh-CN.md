---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.made-up-textile-article-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 带里衬固定式双指欧式褶窗帘来料加工服务

## 1. 范围与适用性

本 PCR 适用于单一工坊有偿制作新的固定式室内窗帘单片。窗帘带里衬，帘头缝制成双指欧式褶。客户提供已完成整理的机织面布，并保有主要面布和成品窗帘的所有权。确认加工费，并识别里衬布、缝纫线及各项辅件的供方与所有方。Christy's 公开提供客户来料的窗帘单片制作、含里衬和人工的收费项目及独立的窗帘改短服务。Window Wares 说明来料流程及检验环节，RM COCO 记录工单确认及来料保管安排。以所建模订单的实际合同证明所有权和加工收费。

工坊接受指定面布并取得已批准的工单时，前景过程开始。经记录确认合格并首次放行，窗帘可供所有人领取时，前景过程结束。以加工服务作为参考流，并分别核对实体交还。联合国统计司的服务子类涵盖范围更广的制成纺织品。第 88 部分的所有权与收费条件支持本加工路线，窗帘货品分类支持实体制品的范围界定。自主生产销售窗帘、织造或整理面料、服装、可开启的室内遮帘、帘幔、旧窗帘改制、独立的设计或现场测量、边界外运输、安装及后续使用均在本前景边界之外。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.made-up-textile-article-manufacturing-services |
| classification_refs | 类别及决策背景见清单中的分类引用和正式映射。 |
| covered_products | 以客户所有的已整理机织面布为原料，有偿加工新的带里衬固定式双指欧式褶室内窗帘单片。 |
| excluded_products | 自主生产销售的窗帘、其他帘头构造、无里衬窗帘、可开启的室内遮帘、帘幔、服装、织造或整理面料、旧窗帘改制、现场测量、独立委托的设计或安装。 |
| representative_product | 一片完成缝制和熨烫、带里衬的固定式室内窗帘，具有双指欧式褶帘头，并有尺寸和工艺验收记录。 |
| production_route | 工坊接收保管与库存管理、排料对花、裁剪、拼缝和上里衬、双指褶成形与收边、熨烫及授权放行。 |
| market_state | 工坊放行时已验收的加工服务。客户所有的实体窗帘可供交还。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在确定的工坊用客户所有的已整理机织面布制作一片新的带里衬固定式室内窗帘。 |
| How much | 一片符合要求的窗帘在工坊首次合格放行。 |
| How well | 按约定方法测得的成品宽度和垂长、双指欧式褶数量和间距、里衬及其固定方式、折边、拼缝、面布正面方向及适用时的对花均符合已批准的要求。 |
| How long or cycle | 从记录来料接收至工坊首次授权放行的完整制作周期，包括放行前返工。 |
| reference_flow_link | `curtain_fabrication_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 带里衬固定式双指欧式褶窗帘单片来料加工服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 工坊和核算批组时段; 加工费与保留的所有权; 工单和唯一窗帘明细或编号; 成品宽度和垂长及测量位置与约定公差; 双指欧式褶帘头和固定式用途; 面布的成分、组织、整理和批号; 里衬规格与供方; 缝纫线及辅件规格和所有权; 正面和图案方向、对花与对齐要求或无图案记录; 注明日期的最终测量验收及批准人; 熨烫路线、余料去向和交还核对 |

每项计入的服务对应一片独立合格的实体窗帘。分别记录该窗帘、其处置状态和放行至实体领取的间隔。成对供货、面布幅数、工单明细数量、补裁活动或发票均不能单独证明验收件数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_accepted_panels` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每片合格窗帘按工坊首次有效的放行记录计数。关联工单明细、窗帘编号、验收结果和注明日期的放行授权。计数前核对撤销、暂扣和补裁。订单成对列示时仍逐片计数。 |
| `cohort_basis` | 所有清单行 | 物品数量 | item | 用同一正值验收件数归一化已测且可归属的批组交换量。面布质量、花型循环、裁剪宽度和电量等作为分子证据，保留原量纲单位。 |
| `fabric_net_mass` | 面布、里衬及相应余料 | 质量 | kg | 校准后称量净质量，记录皮重和测量状态。对于可按尺寸测量的均匀布料，用实际长度和对应宽度的米数相乘，再乘实测批次克重 g/m² 并除以 1000。按称量范围使用可用幅宽或全幅宽，并记录布边和不可用疵点。对不规则边角料直接称重。 |
| `electricity_meter_basis` | 供电 | 能量 | kWh | 在所声明的计量边界内，以 kWh 采集归属电量。关联数据集采用 MJ 时，按 1 kWh = 3.6 MJ 换算。保留原始读数和计量范围。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 工坊接收可追溯、可直接排料的客户所有已整理机织面布，已有经批准的工单和声明的物料来源。 |
| starting_condition_role | 工坊接收保管和来料检查为前景起点。 |
| product_classification_scope | 对客户所有实物投入有偿加工，至客户所有的成品窗帘首次合格放行。 |
| recursive_input_rule | 裁片、在制品、缝制、返工和内部移转均保留于所声明工坊内。若涉及工坊外服务，应对照单工坊条件重新评估适用性。来料保管流与加工服务分列，避免将该服务输出递归用作投入。 |
| upstream_dataset_requirement | 在相应上游边界关联工坊供料、实际公用工程与范围内处理。记录客户来料保管及实测耗用、损耗和返回量。在综合评估中仅关联一次客户纺织品的上游生产，计入归属裁损和失败作业。 |
| disclosure | 声明所有方、材料来源、工坊、批组及截止点、工坊边界纳入项、各项负荷的关联节点、实体交还与处理记录、缺口及分配。 |

### 边界规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `eligible_owner_and_fee` | 合同及工单 | 合同须证明客户在放行前保有供应面布和成品窗帘的所有权，并可将加工费与自主生产销售的窗帘货品区分。核实各单列投入的所有方和供方。 | `unsd-cpc-3-2025`, `christys-workroom-services`, `rm-coco-workroom-terms` |
| `workroom_operations` | 前景和交接点 | 纳入来料批号、正面及方向检查、按要求排料对花、裁剪、拼缝和折边缝制、上里衬、制作指定帘头、熨烫、最终测量与检验和授权放行。纳入可归属的准备、共用负荷、补裁、放行前返工及范围内的余料处理。首次合格放行时结束服务，后续发货包装、运送和安装在边界之外。使用同一窗帘编号核对后续实体交还。 | `window-wares-workroom`, `window-wares-com-form`, `window-wares-euro-pleat-spec`, `rm-coco-workroom-terms` |
| `custody_and_burden_links` | 实物投入、窗帘和余料 | 按订单和批号追溯保管接收总量、物料净耗用和实体产出。记录所有权及已证实的再用、退回、转移或废物去向。综合纺织品模型中，在声明的节点仅计入一次客户供料的生产和处理负荷。加工费证明商业范围，不能用作清单数量或分配依据。 | `unsd-cpc-3-2025`, `window-wares-com-form`, `rm-coco-workroom-terms` |
| `scope_exclusions` | 相关活动及货品 | 排除自主生产销售、无里衬或其他帘头路线、室内遮帘、帘幔、服装、纺织品初加工与整理，以及旧窗帘改制。独立订单的设计、现场测量、发货包装、场外运输、安装和使用与工坊加工分开。 | `unsd-cpc-3-2025`, `unsd-cpc-curtain-goods`, `christys-workroom-services`, `window-wares-euro-pleat-spec` |

## 6. 过程清单结构

### 过程地图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `curtain_workroom_fabrication` | 工坊保管、裁剪、缝制、熨烫及首次放行 | `required` | 确定工坊、符合条件的客户所有面布和已批准的带里衬固定式双指欧式褶窗帘订单 | 前景服务，各工序证据与工坊核算批组核对 | 1 件符合条件的加工服务 |

记录每种物料的实际批次、规格、供方与所有方。条件行仅适用于有实际交换量和去向证据的情况。存在其他物料、公用工程、接收时废弃的包装，以及其他实测或可归属的废物和基本流时，按实际身份逐一单列。按实际来源建供给流，避免计量范围重叠。使用电蒸汽熨烫时，记录水、电、回流及适用的实际排水或蒸汽排放。内部产生的蒸汽和循环回用留在边界内。工坊使用其他熨烫能源时，应明确其身份，并核实相应计量及适用的直接排放。区分证实无流动、数量未测和身份未核实。第 8 节规定独立保存的场址记录。

### 过程：工坊保管、裁剪、缝制、熨烫及首次放行（`curtain_workroom_fabrication`）

#### 输入

##### 产品流

###### 已整理的机织窗帘面布（`woven_face_fabric`）

按卷号、批次、实际纤维成分和组织识别客户所有的面布。记录归属该批组的实物接收、期初期末库存和净耗用，纳入对花、布边、补裁及不合格作业。可用退回仍记入实物账。在声明的节点关联实际使用或损失量的上游生产。

- 选定流：已整理的机织窗帘面布
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换总量除以首次合格放行件数
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`window-wares-com-form`, `rm-coco-workroom-terms`

###### 机织窗帘里衬布（`woven_lining`）

使用实际缝入该窗帘的里衬类型，将装入量和废弃量与净领用量核对。分别记录客户供料和工坊供料的里衬接收及上游链接，即使原收费包含里衬。

- 选定流：机织窗帘里衬布
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换总量除以首次合格放行件数
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`christys-workroom-services`, `window-wares-euro-pleat-spec`

###### 涤纶缝纫线（`polyester_thread`）

仅用于已核实的涤纶线。记录批号、供方、扣除线轴皮重的净领用及退回量，以及缝制和返工用量。采用不同成分时另设已识别的缝纫线交换。

- 选定流：涤纶缝纫线
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换总量除以首次合格放行件数
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`window-wares-euro-pleat-spec`

###### 机织棉硬衬帘头定型布（`cotton_buckram`）

仅在物料清单明确该构造和成分时使用。按所有方和批号记录净领用，包括更换及实际裁损。其他定型材料分别建交换。

- 选定流：机织棉硬衬帘头定型布
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换总量除以首次合格放行件数
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`window-wares-euro-pleat-spec`

###### 不锈钢窗帘插针（`stainless_pin`）

记录放行前在工坊装入的不锈钢插针，以及更换、损失和退还。计数投入应关联相容流，若供应流按质量计则记录该批实测单针净质量。独立现场五金在边界外。

- 选定流：不锈钢窗帘插针
- 流属性/单位：物品数量 / 件
- 数量规则：可归属的批组交换总量除以首次合格放行件数
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`window-wares-euro-pleat-spec`

###### 钢制窗帘下摆配重（`steel_hem_weight`）

仅在有记录证明加工时装入钢制配重的情况下使用。记录净质量、件数、所有权和更换情况。其他实际配重材料按身份另列。

- 选定流：钢制窗帘下摆配重
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换总量除以首次合格放行件数
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`window-wares-euro-pleat-spec`

###### 低压电力（`low_voltage_electricity`）

采用低压供电时，计入裁剪、缝制、电熨烫及辅助作业有测量或依据的可归属电量。分开直测负荷与共用分配量，并将两者与无重叠的供电表读数相核对。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：可归属的批组交换总量除以首次合格放行件数
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`window-wares-workroom`, `window-wares-euro-pleat-spec`

###### 自来水（`pressing_tap_water`）

仅在自来水供应电蒸汽熨烫设备时使用。记录实际补水，并核对已核实的滞留、回流或排放。其他水源作为独立供给追溯。

- 选定流：自来水
- 流属性/单位：体积 / m3
- 数量规则：可归属的批组交换总量除以首次合格放行件数
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`window-wares-euro-pleat-spec`, `rm-coco-workroom-terms`

#### 输出

##### 产品流

###### 带里衬固定式双指欧式褶窗帘单片来料加工服务（`curtain_fabrication_service`）

每片符合范围的窗帘在工坊首次有效授权放行时产生一件加工服务。交还前记录窗帘编号、符合性及放行日期。

- 选定流：带里衬固定式双指欧式褶窗帘单片来料加工服务
- 流属性/单位：物品数量 / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc-3-2025`, `window-wares-workroom`, `window-wares-euro-pleat-spec`

###### 已验收的带里衬固定式双指欧式褶窗帘单片（`accepted_panel_custody`）

记录放行时符合要求的可交还实物数量。核对后续由客户或其代理人领取的数量和留存库存，仍以放行日期作为该交换的时点。核对唯一编号、状态、件数及不含包装的缝制窗帘净质量。在实物记录中保留客户所有权。

- 选定流：已验收的带里衬固定式双指欧式褶窗帘单片
- 流属性/单位：物品数量 / 件
- 数量规则：可归属的批组交换总量除以首次合格放行件数
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc-curtain-goods`, `rm-coco-workroom-terms`

###### 交回所有人的可用机织窗帘面布（`usable_face_fabric_return`）

按批次记录交回所有人的可用余料和未裁长料净质量。同批组复用余料在领用时记为内部库存减少，为后续订单保留的物料在实际使用或退还前记为结转。

- 选定流：交回所有人的可用机织窗帘面布
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换总量除以首次合格放行件数
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`window-wares-com-form`, `rm-coco-workroom-terms`

###### 交回供料所有人的可用机织窗帘里衬布（`usable_lining_return`）

有证据时按批次和净质量记录实际交回供料所有人的里衬。工坊保留的未用里衬仍记入库存。

- 选定流：交回供料所有人的可用机织窗帘里衬布
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换总量除以首次合格放行件数
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`christys-workroom-services`, `rm-coco-workroom-terms`

###### 未验收的带里衬固定式双指欧式褶窗帘单片（`rejected_panel_custody`）

按照所有人指示将未验收窗帘作为实体制品退还时，记录该窗帘及相关物料质量。明确状态并关联处置记录，排除在合格服务件数外。

- 选定流：未验收的带里衬固定式双指欧式褶窗帘单片
- 流属性/单位：物品数量 / 件
- 数量规则：可归属的批组交换总量除以首次合格放行件数
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`rm-coco-workroom-terms`

##### 废物流

###### 废弃机织面布裁剪边角料（`face_cutting_waste`）

称量分离的面布裁剪废料，包括不可用的对花余料和布边。保留收集身份和处理路线。作为废物送往回收的分拣边角料仍按已证实废物路线记录。

- 选定流：废弃机织面布裁剪边角料
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换总量除以首次合格放行件数
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`window-wares-workroom`, `rm-coco-workroom-terms`

###### 废弃机织里衬布裁剪边角料（`lining_cutting_waste`）

按实际批次和去向称量已分离的里衬边角料。实际拆出并分拣的里衬分别记录，仍留在单独称量的废弃窗帘中时，仅作为组分质量记录。

- 选定流：废弃机织里衬布裁剪边角料
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换总量除以首次合格放行件数
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`christys-workroom-services`, `rm-coco-workroom-terms`

###### 废弃的缝制带里衬双指欧式褶窗帘单片（`discarded_panel`）

记录实际废弃的已组装窗帘净质量，保留窗帘编号和去向。单独估计的组分质量仅用于投入核对，避免重复建废物流。

- 选定流：废弃的缝制带里衬双指欧式褶窗帘单片
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换总量除以首次合格放行件数
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`rm-coco-workroom-terms`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `direct_and_shared_attribution` | 工坊资源 | 将专属物料和设备读数直接归属订单。对共用设备和辅助用电，采用有因果依据的驱动量，例如实测运行负荷乘以记录的有效工时，并单独论证待机时段。将归属量和剩余活动与共用仪表核对，涵盖其他订单。披露代理量、未分配部分和敏感性。 | `window-wares-workroom`, `window-wares-euro-pleat-spec` |
| `rework_and_failed_work` | 准备与不合格物料 | 将排料试验、补裁、修复及可归属的失败作业分配到同一订单或有记录的加工批组。补裁及检验沿用同一窗帘编号。一片合格窗帘至多计一次首次有效放行。若批组无合格放行，保留该批组负荷，解决归属后方可提供按件结果。 | `window-wares-workroom`, `rm-coco-workroom-terms` |
| `retained_material_and_fates` | 保管及回用物料 | 根据保管和实际去向记录可用余料及客户所有的窗帘。其交接不自动产生共产品分配或替代材料抵扣。同批组内回用保留在内部。依据已声明边界的责任范围，将有证据的场外处理及其运输计入一次。若实际存在单独销售的回收产品，对多功能性模型另行论证并披露。 | `unsd-cpc-3-2025`, `window-wares-com-form`, `rm-coco-workroom-terms` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `order_panel_release_evidence` | `curtain_workroom_fabrication` | 适用性、验收及窗帘保管 | 合同、批准的工单、检验、放行及领取记录 | 费用、所有权条件、所有人及工坊、工单及独立窗帘编号、位置及尺寸、测量方法和公差、帘头和里衬、面布方向和对花、逐片检验结果、暂扣或返工记录、放行批准、领取及接收人 | 将来料接收和批准的单片窗帘规格关联到首次有效放行。在约定测量点测量成品正面宽度及垂长，按已批工单检查帘头、里衬、边缘、拼缝、正面及对花。记录指定检验员批准并核对后续领取。 | 件、适用时为 mm、检验状态和事件日期 | 每次接收、检验、放行、撤销及领取 | 批准的工单及其关联的来料直至放行，后续交接另行核对 | 确定的工坊及指定放行点 | 按唯一窗帘编号计首次有效合格放行。核对批准放行、留存及交还数量，领取不另计入参考件数。 | 已签署或认证的费用与所有权条款、工单及变更批准、带日期的检验结果、放行和交回凭据 |
| `fabric_trim_stock_evidence` | `curtain_workroom_fabrication` | 面布、里衬及各项单列用料 | 收料、库存、裁剪及物料清单台账 | 所有人及供应方、纤维和组织、整理、实测可用幅宽、实测克重、卷号及批号、正面方向及适用时的横纵花型循环、裁剪尺寸、净收料及领料、期初期末库存、返工与退回、辅件身份与数量、称量皮重及状态 | 核对实物卷标、工单和排料。按材料和所有方称量实际接收、领用、余料及适用用料的净重量。有依据时使用实测长度、幅宽和同一批次克重。按相同截止点盘点，各类辅件分开称量或计数。 | kg、m、g/m²，计数辅件单位为件 | 每次收料、裁剪、领料、返工移转及库存结算 | 自来料至匹配的库存和在制品截止点 | 声明工坊内接收、裁剪、缝制及存放地点 | 按实物种类和所有权核对期初库存、接收、期末库存、装入成品的用量、已核实的退回及实测损耗。将内部库存移动与跨越前景边界的流动分开。 | 卷料和辅件标识、已校准测量、批准的排料、裁剪记录及关联库存台账 |
| `workroom_utility_evidence` | `curtain_workroom_fabrication` | 电力及实际熨烫资源使用 | 仪表读数、电路图及工序设备工作日志 | 公用工程来源及供电电压、仪表编号和读数时间、设备和负荷、运行和待机时段、熨烫类型、适用的水及实际排水或蒸发数据、专用和共用量 | 读取工坊计量表，并在可用时读取设备表。结合实测负荷、计量范围与裁剪、缝制、熨烫及返工时段。识别共用负荷并与上级供给核对。采用电蒸汽熨烫时，追踪实际补水及去向。 | kWh、小时、适用时 m3、供应商原始单位 | 每次仪表读取时段、可归属作业及公用工程结算 | 匹配的工坊活动、准备、待机、返工及批组截止点 | 确定的工坊、设备电路和有记录的共用配套 | 按实际供给来源汇总无重叠数量。核对工序负荷与共用分配及总量，将内部循环排除在外购流外。 | 带时间读数、校准或仪表规格、作业日志、供应商记录及归属计算 |
| `remnant_rework_fate_evidence` | `curtain_workroom_fabrication` | 补裁物料、留存制品、退回与废物 | 缺陷、库存、交回和废物去向台账 | 卷号及窗帘编号、原始失效与处置、补裁或更换数量和具体物料、可用退回和结转、分类废物净重及去向、复合不合格品、接收人、日期及批准 | 将返工及后续检验追溯到同一片窗帘。区分保留或退回余料与废弃余料，以及分拣废料与整片不合格窗帘。经校准称量净重，提供实际接收人凭据，并在适用辖区有要求时提供获许可的处理凭据。 | 按窗帘去向计件，按材料和去向计 kg | 每次返工、余料分拣、处置、结存和交接 | 同一订单批组至放行和有记录的去向核对 | 确定的工坊和可核实的后续接收方 | 同一实物数量仅对应一个处置状态。截止时未解决的暂扣作为库存，并在实际去向明确后核对。 | 窗帘缺陷记录、称量、签字交回凭据、盘点及废物移交或处理依据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `first_release_count` | 服务分母 | 将批组内工坊有授权且符合要求的首次有效放行对应的唯一窗帘编号数设为 N。已撤销记录以最终确定的处置状态为准。排除暂扣、未验收的不合格品和重复检验，核对成对订单及补裁后的编号。 | 已批工单, 窗帘编号, 合格状态, 带日期的放行和处置记录 | N，合格首次放行件数 | `window-wares-workroom`, `window-wares-euro-pleat-spec`, `rm-coco-workroom-terms` |
| `material_balance_by_lot` | 面布、里衬和各项辅件 | 对每种材料及所有方，将期初库存含在制品加实际接收量，与期末库存含在制品、随窗帘流出的用量、可用转移量、分离废物和其他已核实损耗核对。废弃组装件的组分数量仅用于平衡核对。退回的未用物料和结存不计入净耗用。均匀面料无法直接称净重时，用实际长度米数乘对应宽度米数和实测批次克重 g/m²，再除以 1000。报告未解释差值及有记录的不确定性。 | 已识别库存和截止点, 皮重和尺寸, 用于换算时的批次实测克重, 裁剪和返工记录, 实测物料, 窗帘组分及唯一去向 | 按材料、单位和所有方记录的归属净量与未解释差值 | `window-wares-com-form`, `window-wares-euro-pleat-spec`, `rm-coco-workroom-terms` |
| `normalize_to_accepted_panel` | 所有清单行 | 每项已测或有依据的可归属交换量除以同一正值 N，保留分子单位。归一化前核对同一供应来源的分表读数及公用负荷分配。保管投入采用可归属放行批组的实物数量，记录库存调整。为上游模型另算净耗用量，排除交还的未用物料。保留单次上游链接，并记录两种数量。 | 实测交换量与单位, 已识别批组归属, 首次有效放行记录确定的 N | 每参考流的归属交换量 | `unsd-cpc-3-2025`, `window-wares-workroom`, `rm-coco-workroom-terms` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_matched_order` | 范围、面料及验收 | 核对供方及所有方、工坊及时间、材料批号、批准和放行记录。记录约定的适配和工艺限值及测量结果。仅汇总可比较的窗帘配置，或按尺寸、面布和里衬分层，披露构成。 | 已批准规格和公差、工单和面料标签、窗帘身份、检验及放行授权 |
| `quality_balance_and_meters` | 材料和公用工程覆盖 | 记录量程、皮重、校准、相关不确定性、计量范围、公用工程来源和物料实际去向。按有记录的场址不确定性确定可接受的核对容差，并调查未解释差值。披露缺口，评价材料和共用负荷估计的敏感性。 | 原始读数、规格及校准、盘点、公用工程边界和关联的移交证据 |
| `quality_value_limits` | 数值适用性 | 工坊文档支持过程和规格。按获批工单确定尺寸和验收限值，资源及去向数量须来自匹配的场址记录。本 PCR 未建立可转用的对花余量、布长、裁剪得率、电量、返工率、价格或检验数值。 | 工单、场址实测值及与技术来源的边界比较 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_eligible_contract` | 适用性 | 要求工坊、实际加工费及客户拥有面布和成品窗帘的证据。核实经批准的新制带里衬固定式双指欧式褶窗帘、接收及首次放行符合定义路线。记录未解决的范围证据。 | `unsd-cpc-3-2025`, `unsd-cpc-curtain-goods`, `christys-workroom-services`, `window-wares-euro-pleat-spec`, `rm-coco-workroom-terms` |
| `validate_one_service_item` | 参考流及验收 | 要求一个服务参考定义、关联的服务输出、合格正值 N 和一致的分母。按约定限值核验窗帘宽度、垂长、帘头、里衬和对花证据。将唯一有效放行与暂扣、不合格制品、补裁、复检和保管交接记录核对，避免服务重复计数。 | `window-wares-workroom`, `window-wares-euro-pleat-spec`, `rm-coco-workroom-terms` |
| `validate_custody_balances` | 库存、交换与去向 | 按批次和所有权核对同一批组的实测物料投入、库存、成品窗帘、边角料和实际去向。适用时将按件辅件数量追溯至相容单位。确认实际公用工程，核对无重叠的设备负荷和分配量。明确缺少依据的去向、未覆盖资源及未解释差值。 | `window-wares-com-form`, `window-wares-euro-pleat-spec`, `rm-coco-workroom-terms` |
| `validate_claims_and_linkage` | 数据库身份及下游范围 | 核实独立的原生服务流身份及所声明的计数支持。分别核实实体、公用工程和废物流的身份与计量基准。披露数据库链接与原始数据覆盖的缺口。在综合模型中仅关联一次可归属的材料与处理负荷。完整产品生命周期、光学或热工性能、耐久及合规须另有证据。 | `unsd-cpc-3-2025`, `unsd-cpc-curtain-goods`, `window-wares-euro-pleat-spec` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 符合适用证据和评审要求后，用于声明路线工坊加工服务的 `secondary_dataset` 或 `background_dataset`。 |
| downstream_use | 在相容的窗帘研究中仅关联一次工坊加工，并将保管物料和处理链接与产品模型核对。 |
| allowed_use | 已声明的场址及期间、适用条件、相匹配的窗帘构造与面布及里衬规格、声明的熨烫能源和验收要求。 |
| excluded_use | 自主生产销售的窗帘货品、安装和使用、其他帘头或改制路线、完整产品足迹、性能主张，以及尺寸、构造及验收条件不匹配的比较。 |
| required_metadata | 所有权和收费条款、范围与交接点、工坊及日期、工单及构造、唯一首次放行、计量及分配、库存平衡、交回所有人及余料去向、上游链接所在节点。 |
| required_quality_disclosure | 覆盖和代表性、验收测量、校准和限值、核对与不确定性、排除项或缺口、已验证的身份与相容单位。 |
| update_trigger | 客户保管条件、范围、场址、面布或里衬、帘头或尺寸、工坊设备、验收放行做法、计量或余料处理路线发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | [联合国统计司《中央产品分类》第 3.0 版解释说明，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | PDF 第 473 和 476 页用于确定所有权、收费及制成纺织品制造服务范围。 |
| unsd-cpc-curtain-goods | official_guidance | [联合国统计司 CPC 3.0 窗帘和室内遮帘类 2713](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/2713) | 2713 类及 27130 子类将窗帘归为制成纺织货品，支持区分实体与加工服务。 |
| window-wares-workroom | handbook | [Window Wares 定制工坊](https://windowwares.com/workroom/) | 客户来料制作、对花、折边、里衬、帘头及工坊检验实例。 |
| window-wares-com-form | handbook | [Window Wares 客户自有物料标识表](https://windowwares.com/wp-content/uploads/2026/05/COM-Form.pdf) | 进料与批次追溯所用工单、明细、图案、颜色、数量、正面及方向。 |
| window-wares-euro-pleat-spec | handbook | [Window Wares 2026 年工坊批发价目与规格文件](https://windowwares.com/wp-content/uploads/2026/10/Finished-Product-Price-List-8.18.26.pdf) | 印刷第 1–2 页记载带里衬双指欧式褶构造、固定式用法、高宽、里衬、定型衬、缝纫线、插针及折边。数值仅适用于该实例。 |
| christys-workroom-services | handbook | [Christy's Draperies 工坊服务](https://christysdraperies.com/workroom-services-1/) | 客户提供面布，窗帘单片加工收费包含人工及里衬，改制项目另列。 |
| rm-coco-workroom-terms | handbook | [RM COCO Custom Creations 工坊参考文件，2025 年 3 月](https://rmcoco.com/Resources/Forms/Pricelist_Custom-Creations_March2025_2.pdf) | PDF 第 2、3 和 4 页记载工坊订单、图案与批号差异、客户所有面布接收、订单确认为工单以及返工和发货安排。 |
