---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.carpet-and-rug-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 用客户自有余料裁切包边制造簇绒块毯的服务

## 1. 范围与适用性

本方法适用于单独收费的车间订单。车间使用客户自有、从未使用且已簇绒并带有原背衬的宽幅地毯边角余料或卷尾余料，制成一张新的、可移动的室内矩形块毯。用同一余料裁出一整片，按订单尺寸定型，再以棉质包边带连续缝合四边。保留原有背衬。自入场至成品首次合格放行，客户始终拥有主要纺织材料与成品的所有权。车间供应的少量包边带和缝纫线计入加工清单。须有约定来料与成品所有权及单列加工费的工单、来料批次到单件成品的对应记录及首次验收凭证。报价或公开服务说明仅用于确认商业服务范围。

联合国 CPC 第 88 大类解释性说明将受托制造与加工方自营的生产及商品销售区分开来。成品属于 ISIC 第 4 版 1393 类以及作为实物分类背景的 CPC 子类 27230 所述纺织铺地制品。实际商业服务可将客户自有地毯余料裁切并连续缝制包边带，制成新的块毯。本方法的较窄范围结束于新毯首次合格验收、可在客户所有权下交回的车间放行时点。排除已制成毯的单独包边、旧毯修理及改尺寸、初始簇绒成形、新增背衬、使用胶黏剂或粘贴安装、固定铺地、车船用垫、运输和加工方自有地毯的销售。[unsd-cpc-88-2025; unsd-isic-1393; unsd-cpc-tufted-2025; american-steamers-rug-binding; carpet-barn-rug-binding; cdc-carpets-binding]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.carpet-and-rug-manufacturing-services |
| classification_refs | 属于 CPC 3.0 地毯及块毯制造服务的较窄范围。正式分类坐标及关系见清单文件。 |
| covered_products | 从一块从未使用的客户自有簇绒宽幅地毯余料在车间制造新的可移动室内矩形块毯，保留原背衬并对全周连续缝制棉质包边带。 |
| excluded_products | 自备料制造及商品销售、旧毯修理及改尺寸、已制成毯的单独包边、簇绒成形、增加或更换背衬、无包边带的锁边、固定铺地、粘贴安装以及车船用垫。 |
| representative_product | 由一块有明确标识的未用簇绒宽幅地毯余料按工单图样制成、保留所声明绒面和背衬且首次合格验收的矩形块毯。 |
| production_route | 核查所有权、来料批次、状态与背衬，再裁出一整片矩形，并用声明的棉质包边带连续缝合全周。合格放行前核验实际尺寸、形状、背衬、缝线连续性及边角。 |
| market_state | 单独收费的加工已完成，在客户所有权下首次有记录地合格放行，可自提或另行安排运输。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为材料所有人完成一张新制可移动簇绒块毯的受托裁切包边制造。 |
| How much | 一张具有唯一标识且首次合格放行的矩形块毯所对应的服务。 |
| How well | 满足约定的长度、宽度和矩形度公差，绒面符合声明，原背衬完整，棉质带连续缝合四边，边角和缝线合格。 |
| How long or cycle | 自标识来料接收到首次合格放行的一个车间加工周期，包含可归属的调机、损耗和放行前返工。无在用周期要求。 |
| reference_flow_link | rug_manufacturing_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 合格簇绒块毯裁切包边制造服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 订单及单列加工费; 来料批次和成品自接收到首次验收的客户所有权; 车间及报告期; 原余料标识和未曾使用的核验证据; 绒面纤维与构造及背衬材料与状态; 合格成品的长度、宽度、矩形度及公差; 棉质包边带规格及缝边验收; 块毯唯一标识、待检或返工记录及首次验收记录; 匹配的放行批群、清单计量基准及有记录的残余物去向 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_item | rug_manufacturing_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 从经批准的首次放行登记中统计块毯唯一标识。每张合格块毯在必要的放行前返工成功后只计一次。隔离件、失败工单、已计服务的替换件和仅检验事件不计入 Q。Q 必须为有限正数，且与清单使用同一场址和放行批群。 |
| rectangular_geometry | accepted_rug_return | 长度和面积 | m, m2 | 将成品平放并支撑，按工单边缘测量基准和测量公差，记录两条对边长度、两条对边宽度和两条对角线。先依据尺寸、对边及对角线一致性确认符合矩形要求，再按约定取得代表性实测长度 L 和宽度 W。分别报告 L、W、规定外缘内的验收毯面面积 L × W 以及名义周长 2(L + W)。 |
| stitched_edge_activity | cotton_tape_in; sewing_thread_in; grid_electricity | 长度和时间 | m, min | 区分账单边长、成品名义周长、实际裁切和缝制长度、加工遍数及设备时间。根据工单记录额外的重叠、试缝与返工。最低计费值或账单长度不能替代实测成品几何、材料用量或实际设备用能。 [american-steamers-rug-binding; cdc-carpets-binding] |
| net_mass_and_stock | 材料接收、平衡、实物交回与残余物 | 质量 | kg | 在有记录且一致的干燥实物状态称量，扣除卷芯、容器和覆盖物皮重。记录批次、背衬及包边组成。用带或线的批次实测线密度换算时，须留存样品与称量记录。质量与长度分别保留，质量平衡采用实际裁片、库存及残余物实测数据。 |
| metered_electricity | grid_electricity | 能量 | kWh, MJ | 记录实测 kWh 或对明确设备和工时区间的实测功率积分。需要时按 1 kWh = 3.6 MJ 仅换算一次。直接计量与共用负荷分配互不重叠。 |
| matched_normalization | 所有清单行 | 各行所声明的属性 | 各行单位 | 汇总同一合格批群可归属的来料总量、退回量及互不重叠的过程量。以各自单位报告每 1 件合格服务的数量。期初和期末在制品关联到唯一工单，各数量仅归一化一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 接收有明确标识、从未使用、已簇绒且带背衬的客户自有宽幅地毯余料，作为适合单片裁切的非废物材料。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | 使用客户未用余料收费制造新的可移动矩形簇绒块毯，棉质包边带缝合全周且无新增背衬。成品首次验收时归客户所有。 |
| recursive_input_rule | 将现有簇绒宽幅地毯列为实物投入，保留其制造或库存来源。放行前返工和场内再利用作为同一工单或有明确标识的接收工单的关联作业，已追溯负荷只转移一次。 |
| upstream_dataset_requirement | 区分宽幅地毯实物供应与车间采购。包边带、缝纫线、电力及有证据的处理关联至兼容背景数据。合并成品模型时，有来源证据的余料实物和加工过程各关联一次。记录余料上游负荷计入方式，并以研究规则和证据说明依据。 |
| disclosure | 报告收费及所有权证据、批次状态、绒面与背衬、尺寸及包边要求、放行事件、过程覆盖、利用率与分配记录、净材料和在制品平衡、残余物所有权和实际去向，以及所有未测量或依赖代理的数据。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_title_and_fee | 适用条件及实物交接 | 有明确标识的余料在接收时属于客户，新毯在制造过程中及首次验收时亦属该客户。核验单独收费的加工服务并与实物工单对应。实物来料和交回须与服务产出分别记录。 | unsd-cpc-88-2025; american-steamers-rug-binding; cdc-carpets-binding |
| b_operations | rug_conversion | 包括来料接收及检查、场内搬运、可归属调机、裁片、棉质带全周缝制、实际发生的修边与纤维屑收集、计量、检验及放行前返工。纳入相关车间电力与残余物处理。 | american-steamers-rug-binding; carpet-barn-rug-binding; iso-14044-2006 |
| b_gate | rug_manufacturing_service; accepted_rug_return | 终点为有记录的首次合格放行，届时可交回客户且尚未开始场外运输或安装。保留客户验收或订单指定代理人的批准、放行时间及交接证据。排除另行委托的工作。待检件与不合格件只有在首次合格验收后才能计数。 | unsd-cpc-88-2025; cdc-carpets-binding |
| b_outside | 上游来料与下游 | 分开核算宽幅地毯上游簇绒与背衬制造、加工方自有毯销售、新增背衬、已成品翻新、现场调整、场外运输、安装与使用。车间加工的直接相关负荷和处理计入清单。有证明的实质性场址交换按实际材料、载能体或环境介质分别增设原子交换项。 | unsd-isic-1393; unsd-cpc-tufted-2025; american-steamers-rug-binding; cdc-carpets-binding; iso-14044-2006 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| rug_conversion | 裁切包边加工及首次车间放行 | required | 在匹配场址和放行批群内分别记录来料、调机、裁切、包边、检查、返工、放行和实际残余物处理。 | foreground | rug_manufacturing_service |

### 过程：裁切包边加工及首次车间放行（`rug_conversion`）

#### 输入

##### 产品流

###### 从未使用的客户自有簇绒宽幅地毯余料（`broadloom_remnant_in`）

加工前，客户材料以有记录的非废物状态交入车间。

- 选定流：从未使用的客户自有簇绒宽幅地毯余料
- 流属性/单位：质量 / kg
- 数量规则：记录已标识、保留原背衬的边角余料或卷尾余料的接收净质量，并与所有人、批次和未用状态对应。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc-88-2025`; `american-steamers-rug-binding`

###### 块毯用棉质包边带（`cotton_tape_in`）

此车间辅料形成单独识别的全周包边层。

- 选定流：块毯用棉质包边带
- 流属性/单位：质量 / kg
- 数量规则：按规格与批次计量领用量减可用带退库量，包含试缝、全周缝制与返工耗用。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`american-steamers-rug-binding`; `carpet-barn-rug-binding`

###### 缝制块毯棉质包边带用缝纫线（`sewing_thread_in`）

缝纫线将包边带固定在裁片上，并作为独立投入记录。

- 选定流：缝制块毯棉质包边带用缝纫线
- 流属性/单位：质量 / kg
- 数量规则：根据线轴领用和退回计量净用量。核验所声明线成分和皮重，包含试缝与相关返工用量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`american-steamers-rug-binding`; `iso-14044-2006`

###### 车间电网电力（`grid_electricity`）

电力供应计量边界内有记录的车间作业。

- 选定流：车间电网电力
- 流属性/单位：能量 / kWh
- 数量规则：计量匹配批群互不重叠的直接和分配共用用电，包括范围内实际发生的调机、裁切、缝制、抽排和返工。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`iso-14044-2006`

###### 棉带包边缝纫机替换机针（`binding_machine_needles`）

适用于安装并实际耗用于本工序设备的已识别机针。核实实际零件与材质、实测质量及使用周期。留存库存和更换后可复用件单列。

- 选定流：包边缝纫机替换机针
- 流属性/单位：质量 / kg
- 数量规则：配套订单批组归属净质量除以同批正的首次合格验收件数 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_binding_maintenance`
- 来源：`nc-portable-carpet-binder-pbs`

###### 包边缝纫机润滑油（`binding_machine_lubricating_oil`）

纳入本工序包边缝纫机实际润滑油耗用及有凭据的可归属损失。核实供货油品等级和形态，并核对未用或留存油量。

- 选定流：包边缝纫机润滑油
- 流属性/单位：质量 / kg
- 数量规则：配套订单批组归属净质量除以同批正的首次合格验收件数 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_binding_maintenance`
- 来源：`nc-portable-carpet-binder-pbs`；`nc-binding-machine-lubricating-oil`

#### 输出

##### 产品流

###### 合格簇绒块毯裁切包边制造服务（`rug_manufacturing_service`）

这是加工过程的定量参考。每张具有唯一标识且首次合格验收的适用块毯对应 1 件服务。块毯实物另行记录交接。

- 选定流：合格簇绒块毯裁切包边制造服务
- 流属性/单位：物品数量 / item
- 数量规则：1 item
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc-88-2025`; `american-steamers-rug-binding`

###### 合格棉质带包边簇绒块毯（`accepted_rug_return`）

本交接流用于描述来料批次平衡中的新块毯实物。

- 选定流：合格棉质带包边簇绒块毯
- 流属性/单位：质量 / kg
- 数量规则：记录客户持续拥有且首次合格放行可领取的净质量，包含背衬、包边带和缝纫线，扣除覆盖物。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc-88-2025`; `cdc-carpets-binding`

###### 归还所有人的未用簇绒宽幅地毯剩余料（`unused_remnant_return`）

此库存曾为工单预留且车间未予裁切。

- 选定流：归还所有人的未用簇绒宽幅地毯剩余料
- 流属性/单位：质量 / kg
- 数量规则：记录退回所有人的未经加工可用余料净质量。仍然库存的余料及新产生的修边料单独登记。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc-88-2025`; `iso-14044-2006`

###### 交接供使用的可用簇绒宽幅地毯裁余料（`usable_cut_offcut_return`）

须在交接时分流并经核验，才将可用裁余料记录为实物输出。

- 选定流：交接供使用的可用簇绒宽幅地毯裁余料
- 流属性/单位：质量 / kg
- 数量规则：仅在有接收方、预期用途及净质量记录时列报实际转移的新裁非废物余料。车间内再利用作为接收工单的内部移转登记。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc-88-2025`; `iso-14044-2006`

###### 作为非废物退回的不合格棉质带包边簇绒块毯（`nonconforming_rug_return`）

客户接收未通过验收的完整缝边块毯。

- 选定流：作为非废物退回的不合格棉质带包边簇绒块毯
- 流属性/单位：质量 / kg
- 数量规则：记录作为非废物退回的不合格缝边块毯的实际净质量、转出状态及所有人接收凭证。该实物不增加参考服务计数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc-88-2025`; `iso-14044-2006`

##### 废物流

###### 废弃簇绒宽幅地毯裁余料（`discarded_broadloom_offcut`）

此废弃纺织料带原背衬，边缘未缝包边带。

- 选定流：废弃簇绒宽幅地毯裁余料
- 流属性/单位：质量 / kg
- 数量规则：记录废弃未包边带背衬修边料的净质量和实际处理交接。同一特定废物流中的试裁或不合格未包边裁片用事件码区分。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`iso-14044-2006`

###### 废弃块毯棉质包边带（`discarded_cotton_tape`）

场址具备分流条件时，独立废带与复合块毯废物分别记录。

- 选定流：废弃块毯棉质包边带
- 流属性/单位：质量 / kg
- 数量规则：调机、修边或不合格作业产生的棉质包边废带单独计量时，记录净质量和实际去向。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`iso-14044-2006`

###### 废弃块毯包边用缝纫线（`discarded_sewing_thread`）

废线记录适用于从包边制品中单独分流的松散缝纫线。

- 选定流：废弃块毯包边用缝纫线
- 流属性/单位：质量 / kg
- 数量规则：有独立凭据时按实际成分和去向记录废弃包边缝纫线。仍附在废弃成品毯上的线留在该复合块毯的输出中。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`iso-14044-2006`

###### 废弃不合格棉质带包边簇绒块毯（`discarded_nonconforming_rug`）

此复合废物流适用于已交由废物处理的不合格包边裁片。

- 选定流：废弃不合格棉质带包边簇绒块毯
- 流属性/单位：质量 / kg
- 数量规则：在授权废物交接时记录包边不合格件废弃状态下的净质量，并保留原批次及处理、接收方记录。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`iso-14044-2006`

###### 收集的簇绒宽幅地毯裁切纤维屑（`captured_broadloom_lint`）

此行描述在处理交接边界收集到的固体材料。

- 选定流：收集的簇绒宽幅地毯裁切纤维屑
- 流属性/单位：质量 / kg
- 数量规则：车间单独收集可归属裁切纤维屑时，扣除容器皮重称量并核验下游废物接收方。任何直接排放另行提供证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`iso-14044-2006`

###### 废弃包边缝纫机机针（`discarded_binding_needles`）

适用于已退役机针或可识别回收断针作为独立物料称量并实际外送处理。退回和复用部件另记。

- 选定流：废弃包边缝纫机机针
- 流属性/单位：质量 / kg
- 数量规则：配套订单批组归属净质量除以同批正的首次合格验收件数 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_binding_maintenance`
- 来源：`nc-portable-carpet-binder-pbs`

###### 外送处理的废包边缝纫机润滑油（`spent_binding_machine_oil`）

仅在该设备废油经识别、单独收集且实际外送时纳入。机内留存、回收复用或混入其他残余物的油按实际独立去向记录。

- 选定流：外送处理的废包边缝纫机润滑油
- 流属性/单位：质量 / kg
- 数量规则：配套订单批组归属净质量除以同批正的首次合格验收件数 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_binding_maintenance`
- 来源：`nc-portable-carpet-binder-pbs`；`nc-binding-machine-lubricating-oil`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct_work | 实测材料及共用负荷 | 将净领料、调机、试作、返工与不重叠的分表读数直接归属工单。以同步实测负荷与有因果关系的活动划分共用电力，例如各运行状态的设备时间及实测抽排负荷。区分空闲与无关负荷，给出范围内承担的负荷份额依据。直接计量与分配之和与同一供电表对账，并评估重要共用负荷的敏感性。账单边长及加工费属于商业字段。 | iso-14044-2006; cdc-carpets-binding |
| a_wip | 合格批群、未完工处理及失败件 | 按工单标识承接期初在制负荷并结转期末在制负荷。将可归属于首次验收工单的失败尝试计入。仅在因果关系有证据时将共同失败归属批群。无法证明与正产出批群有因果关系时，将零产出作业单独留账并披露减列量及影响。 | iso-14044-2006 |
| a_custody_residuals | 块毯实物与残余物交接 | 合格毯作为客户实物交还，加工负荷只计入实测制造服务一次。核实可用退回物、留存余料、废弃碎料及不合格块毯各自的状态和实际用途。只有证明存在独立经济或功能产出时，才在可行的过程拆分后认定共产品并论证分配。余料身份、回收收集或者未知去向不构成默认抵扣依据。 | unsd-cpc-88-2025; iso-14044-2006 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_title_intake | rug_conversion | 订单、所有权、余料及接收入库 | 签署的工单、发票及交接台账 | 场址、日期、加工费明细及账单边长、来料和成品所有人、余料批次、未用状态、绒面及背衬结构、厚度、实际尺寸、毛重及皮重、入库与净库存变动 | 将有约束力的合同和独立收费凭证与标识余料及车间接收计量匹配，用批次资料和外观检查核实来料状态。 | m, mm, kg | 每次下单、每批来料、接收及库存变动，批群结算时对账 | 合格订单及匹配的期初和期末库存及在制品 | 订单登记、库存区及车间收货点 | 按场址、工单、批次和记录状态归集，区分收货、退回与内部移转。 | 已签所有权条款、分项账单、批次卡、照片、称量记录及库存台账 |
| cp_lot_material | rug_conversion | 裁片、棉质包边带和缝纫线 | 批次领料和库存账、裁切及耗材记录 | 材料批号、包边带宽度和成分、线的聚合物或纤维、带卷芯和线轴皮重、原余料和裁片尺寸、长度、净质量、发料、实际用量、未用退回、试片、碎料及在制品 | 按批识别余料、裁片及包边投入。称量净领料和退回库存，保留实际裁切和缝制长度。卷或轴的换算须用代表性批次样品核验。 | kg, m, mm | 每工单、每次领料和库存移转，使用换算时进行经核验的批次抽样 | 与放行批群匹配的作业和工单，并保留带日期的结转 | 裁切台、缝制工位及库存区 | 分别核对各组分，试作和返工投入及损耗计入关联工单。 | 经校准的衡器、带和线的标签、带日期的抽样记录、已核对的库存与裁切记录 |
| cp_first_release | rug_conversion | 单件合格及首次验收 | 检验与放行登记 | 块毯和工单唯一标识、规定公差、成品各边和对角线、边缘基准、绒面与背衬状态、边角、全周缝线连续性、净质量、待检和返工状态、客户或指定代理人批准及时间 | 按签署工单逐张检查，按风险开展独立复测抽样，并覆盖操作者、材料及报告型号。保留原始读数及经批准的例外或拒收记录。 | item, m, m2, kg | 每次尝试放行，按记录的抽样频次进行复测 | 声明放行批群的首次验收及相关尝试 | 车间检验和放行点 | 按块毯唯一标识仅登记最早合格验收，并关联先前尝试。分别统计失败与未决件。 | 批准工单、检验记录、计量器具核验、抽样覆盖及交回或可交付证明 |
| cp_shop_energy | rug_conversion | 用电与设备活动 | 用电记录和作业日志 | 仪表与回路标识、电量或功率曲线及持续时间、设备和工单标识、设备状态、裁切及缝制遍数、实际抽排、共用负荷使用方、空闲和无关负荷 | 将经校准的分表和总表读数关联工单时段与实测负荷状态。记录台账内可证实的共用服务归属。 | kWh, kW, min, m | 每个测量时段或工单，按报告期对账 | 可归入放行批群的日期，保留负荷结转溯源 | 裁切与缝制设备以及所连接的共用负荷 | 按批群汇总互不重叠的直接与共用用电，并与相同控制电表时段对账。 | 仪表校准及区间记录、工时记录、表计范围图及对账结果 |
| cp_residual_fate | rug_conversion | 分流的余料、退回、不合格件及纤维屑 | 称量、库存及接收凭证台账 | 原工单和批次、裁切或不合格状态、可知的材料成分、容器皮重、实测净质量、当前所有人、去向及处理日期、接收方或废物交接凭证 | 分别称量各输出流，核实未用料退回、实际再利用、留存库存或废物状态及实际接收。混合材料组成仅用实测或批次证据记录。 | kg, item | 每次退回、移转或处理，批群期末盘点 | 对应相同加工及实际转移日期，追溯跨期残余物库存 | 车间及适用时的首个责任接收方 | 将未用退回、可用裁切余料、客户收回的不合格件、废弃残余物与暂存物料分开。 | 称量和容器记录、客户签收、转移联单或接收确认以及期末库存 |
| cp_binding_maintenance | rug_conversion | 机针及润滑油的领用、寿命和去向 | 零件与油品规格、保养领用和废物接收记录 | 设备、零件标识及材质、机针净重、安装及退役期、覆盖工单和运行量、油品和计量基准、期初期末库存和机内留存、领用及退回、废物净重和接收去向 | 匹配实际设备、领用及使用，分别记录机针寿命及润滑油耗用和外送。 | kg，保留计数、原始油量与寿命活动单位 | 各领用、保养、调换及移交 | 覆盖使用期间与匹配的验收批组，记录结转 | 现场棉带缝纫设备及相应废物交接 | 每参考流 | 部件、油品及计量资料、运行和凭证、实际去向 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| first_accept_count | 合格工单批群 | Q 为首次合格放行的不同块毯标识数。须有合格工单、材料所有权及合格验收记录，且 Q 为有限正数。 | cp_title_intake; cp_first_release | Q，单位 item | unsd-cpc-88-2025; american-steamers-rug-binding |
| accepted_geometry | 块毯实物 | 对验收合格的矩形块毯，使用同一成品上已核验的正值实测尺寸，计算毯面面积 = L × W，名义周长 = 2 × (L + W)。实测加工长度、遍数和账单长度分别保存。 | cp_first_release; cp_lot_material; cp_shop_energy; cp_title_intake | L 和 W，单位 m；合格面积，单位 m2；名义周长，单位 m | american-steamers-rug-binding; cdc-carpets-binding |
| remnant_balance | 地毯纺织余料 | 针对宽幅地毯组分，将期初库存和在制品与净收料之和，与合格毯中的宽幅地毯净量、未用退回、转出的可用裁余料、不合格退回、废弃物、期末库存和在制品以及有凭据的其他去向对账。每次称量扣除皮重。采用裁片净量记录、损失记录与已核验的成品组分拆分。内部移转相互抵销。记录有符号未解释质量差及计量不确定度。 | cp_title_intake; cp_lot_material; cp_first_release; cp_residual_fate | 各批次地毯平衡及未解释差额，单位 kg | iso-14044-2006 |
| edge_material_balance | 棉质包边带及缝纫线 | 分别核对带和线。期初库存和在制品加外部净收料，须与合格毯、不合格件或其他外部交接中的用量、分流的废带或废线、期末库存及在制品平衡。实测领用减内部可用品退库得到工单净用量，与实物库存平衡交叉核对。内部退库在库存平衡中相互抵销。试作和返工归属对应工单。复合块毯或残余物内的组分质量须有批次领用或抽样证据方可列示。披露未解释差额，避免强行平衡。 | cp_lot_material; cp_first_release; cp_residual_fate | 两种包边材料各自净用量和平衡分项，单位 kg | american-steamers-rug-binding; carpet-barn-rug-binding; iso-14044-2006 |
| reconcile_electricity | 车间用电 | 汇总直接计量的 kWh 和工单分摊的实测共用负荷。分配前从总表余额中扣除直接计量和范围外负荷。调机及返工仅计一次，保留表计差额与原因。 | cp_shop_energy; cp_first_release | 可归属电量及对账差额，单位 kWh | iso-14044-2006 |
| normalize_at_release | 清单 | 各交换按其声明单位汇总匹配批群的分子 A_i，并计算一次 A_i / Q。留存原始计数和实物总交接量。没有合格正值 Q 时，单独留存零产出台账，强度标明不可用。 | first_accept_count; remnant_balance; edge_material_balance; reconcile_electricity; cp_residual_fate | 每件合格服务的交换量 | unsd-cpc-88-2025; iso-14044-2006 |
| binding_needles_lifetime | binding_machine_needles; discarded_binding_needles | 将实际机针领用与已安装耗用、可复用退回、库存和以净质量记录的退役件核对。对共用机针按其有记录使用期间的各工单实测缝制活动分配，并将归属总量与期间实际消耗核对。单独记录废弃移交的净质量和接收方。缺少寿命或去向的份额保持未解决。按 normalize_at_release 用同批正的 Q 归一化。 | cp_binding_maintenance; cp_shop_energy; first_accept_count | 归属机针供给及单独废物 kg | nc-portable-carpet-binder-pbs; iso-14044-2006 |
| binding_oil_fate | binding_machine_lubricating_oil; spent_binding_machine_oil | 分别核对供货库存和机内留存的期初、期末量、实际领用、补加、退回、可归属损失及排出量。按有凭据密度及温度换算油量。区分新油耗用与既有油的可追溯结转，核实送处理的净废油，只计有凭据的单独移交。混合废物在实际接收流中计一次。油输入或配件供应不作为空气排放证据。按同批有依据的使用份额归属并按 normalize_at_release 归一化。 | cp_binding_maintenance; cp_residual_fate; first_accept_count | 各油品及去向归属 kg | nc-portable-carpet-binder-pbs; nc-binding-machine-lubricating-oil; iso-14044-2006 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligibility | 工单、来料及首次验收 | 自来料接收到首次合格放行，追溯收费、来料与成品实物的客户所有权、来料未使用状态及新制品身份。 | 签署工单、独立收费记录、标识批次、首次合格放行证明及已有交接凭证 |
| dq_geometry | 每张合格块毯及独立复测样品 | 按公差记录核查所声明绒面、原有背衬、棉质带、四边完整缝线和边角、长度、宽度及形状。核查尺寸和缝边独立复测的覆盖范围。 | 工单公差、各边及对角线原始读数、校准器具、抽样与放行凭证 |
| dq_cohort | 材料及用能对账 | 以同一场址、材料规格和工单关联复算计数及主要总量。记录日期、对应关系、电力对账、差额、不确定度以及有因果依据的负荷或在制品分配。 | 放行台账、净库存资料、实测作业日志、分配与不确定度文件 |
| dq_fates_and_gaps | 残余物、缺失数据及模型范围 | 核验残余物所有权、去向和废物或非废物身份。披露未确认的数量、交换身份或环境释放、跳过的检查、抽样覆盖及代理数据。未知数量或去向不能记为零。 | 接收资料、质量台账、缺口登记及重要性评估 |

商业服务实例说明工艺范围和独立收费方式，其资料不提供可转用的库存、成材率、废弃量、缝制耗用、电量或排放数据。须在场址采集各实际数量与去向并披露局限。只有具备明确未发生的证据才能记为零。

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_order_eligibility | 所有权、收费、批次及裁切包边路线 | 核查实际收费及同一未用余料与成品到首次放行的实际客户所有权。商品销售、已经使用或已制成的块毯、棉质包边未覆盖全周、不符合矩形，以及无法分离合格加工的安装捆绑业务均不适用。 | unsd-cpc-88-2025; unsd-isic-1393; american-steamers-rug-binding; cdc-carpets-binding |
| v_count_geometry | 正值 Q 与实测合格性 | 复算唯一首次放行计数及验收尺寸。核查对边和对角线一致性、缝边与背衬验收以及复测覆盖。确认名义几何、账单边长与实际作业分别留档，待检或重复事件不得增加 Q。 | american-steamers-rug-binding; cdc-carpets-binding; iso-14044-2006 |
| v_material_and_custody | 材料、在制品及残余物 | 在扣除皮重且状态一致的基准上核算余料、带和线。核查各实物输出和去向仅记一次，内部库存按工单结转，皮重已扣除，再利用及废弃声明均有责任方与证据。对超出已记录不确定度的未解释差额提交复核。 | unsd-cpc-88-2025; iso-14044-2006 |
| v_energy_and_links | 用电及数据集完整性 | 复算合格批群中互不重叠的直接和分配电量，核对数据集中数量、单位、流身份及对应证据。标记未能完成的必要检查，区分数据缺口与确认未发生的交换。 | iso-14044-2006 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | background_dataset |
| downstream_use | 已完成并独立审查的加工数据可链接至具备余料来源和所有权证明的块毯产品系统，材料与加工负荷各计一次。 |
| allowed_use | 同样的矩形棉质缝带首次收费制造，且车间、材料构造、验收、场址用能、报告时段与残余物状况具代表性。 |
| excluded_use | 独立块毯商品制造、初始簇绒、单独售后换边、改装和修理、安装与运输、其他边缘结构、生命周期等效及通用废物避免声明。 |
| required_metadata | PCR 身份及限定信息、程序及公差、Q 与放行记录、L 与 W 及几何基准、分别列示的计费和实际加工长度、设备与电表边界、来料批次和放行批群关联、分配、处理路径、上游关联及审查状态。 |
| required_quality_disclosure | 计量与抽样覆盖、质量和能量对账、已核实的残余物去向、共用负荷驱动因素、零产出加工、覆盖局限、原生流身份缺口、代理及已完成和跳过的检查。 |
| update_trigger | 改变纤维或背衬、增加背衬或改用其他包边、所有权或收费依据变化、尺寸验收变化、更换车间或设备、残余物管理变化或影响代表性的新证据。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-88-2025 | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 473、476 页。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 第 88 大类对加工费和所有权的区分，及地毯与块毯制造服务子类。 |
| unsd-isic-1393 | official_guidance | 联合国统计司，ISIC 第 4 版 1393 类。 https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1393 | 包括地毯和块毯的纺织铺地制品制造。 |
| unsd-cpc-tufted-2025 | official_guidance | 联合国统计司，CPC 3.0 子类 27230。 https://unstats.un.org/unsd/classifications/Econ/Detail/EN/2100/27230 | 提供簇绒铺地实物的分类背景，并与受托制造服务区分。 |
| american-steamers-rug-binding | extension_guidance | American Steamers，块毯包边服务及常见问题。 https://www.american-steamers.com/services-pages/rug-binding | 客户自有余料裁切并包边成新毯、缝制棉质包边带、按边长计费、适用簇绒及独立修理或取送服务。 |
| carpet-barn-rug-binding | extension_guidance | Carpet Barn，定制锁边及包边服务。 https://www.carpetsandbeds.com/bespoke-whipping-service | 按客户余料裁切定尺寸新毯，并区分缝制棉质带的包边方案。 |
| nc-portable-carpet-binder-pbs | extension_guidance | [N-C Carpet Binding，PBS 手提式缝制包边机及配件](https://www.n-ccarpet.com/index.php?product_id=324&route=product%2Fproduct) | 设备商说明供货附件含机针和油。实际耗用及用量需工单证据。 |
| nc-binding-machine-lubricating-oil | extension_guidance | [N-C Carpet Binding，QO 缝纫机润滑油](https://www.n-ccarpet.com/index.php?product_id=478&route=product%2Fproduct) | 特定油品示例，实际等级、用量及去向以设备和领用记录为准。 |
| cdc-carpets-binding | extension_guidance | CDC Carpets，专业地毯包边服务。 https://www.cdccarpets.com/carpet-binding | 由客户提供余料、按边长收费的布带缝制包边、成品自提与另行运输或安装。 |
| iso-14044-2006 | standard | ISO 14044:2006，环境管理，生命周期评价，要求与指南。 https://www.iso.org/standard/38498.html | 目标和范围、生命周期清单、分配、解释、报告及数据质量原则。 |
