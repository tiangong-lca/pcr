---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.corrugated-paper-and-paperboard-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 未印刷单瓦楞纸板平张代加工服务

## 1. 范围与适用性

本规则适用于按加工费结算的委托服务。加工方将客户所有的内面纸、外面纸和瓦楞原纸卷加工为未印刷的双面单瓦楞纸板平张。原纸卷和验收后的纸板均归客户所有。该路线使用即用型淀粉胶和电网电力，并以外购蒸汽为瓦楞机供热。服务从瓦楞厂验收入库开始，至同一场址的未印刷平张验收和交接结束。平张交接属于客户物料交接，验收纸板质量用于计量已交付的服务。订单和加工费确定交易性质（`unsd-cpc3-corrugated-services-2025`）。

范围外包括加工方取得纸板所有权并作为商品出售的制造活动（CPC 3.0 `32151`）、客户物料的厂外运输、上游制浆和原纸生产（包括 `88321` 的原纸委托制造服务）、单面瓦楞纸板、多瓦楞层纸板、卷状产出、预印刷或涂布纸板，以及涵盖印刷或制箱的加工合同。将开槽、模切、折叠、钉合、胶带封合和箱体粘合建模为平张交接后的独立工序。独立收费印刷服务归入 `89121`。厂内制汽和自行配制胶粘剂需要超出本路线的扩展过程模型（`unsd-cpc3-corrugated-services-2025`、`fefco-corrugator-process`、`fefco-lci-2024-boundaries`）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.corrugated-paper-and-paperboard-manufacturing-services |
| classification_refs | CPC 3.0 `88322`，本规则仅涵盖所述代加工路线和平张交接边界（`unsd-cpc3-corrugated-services-2025`） |
| covered_products | 将三层客户自有原纸加工成验收合格的未印刷双面单瓦楞纸板平张的委托服务 |
| excluded_products | 加工方拥有并销售的纸板、原纸生产、其他层数和成品形态、印刷和制箱，以及第 1 节排除的公用工程和胶粘剂供应路线 |
| representative_product | 将两层面纸与一层成楞芯纸用即用型淀粉胶粘合，纵切和横切为平张后交还客户 |
| production_route | 验收入库与领料、加热成楞及单面粘合、第二层面纸复合与定型、纵切和横切、堆垛、检验和交接 |
| market_state | 在约定厂内地点完成平张净量验收和交接后交付服务，交接点位于印刷或后续加工之前 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对客户所有的面纸卷和瓦楞原纸卷完成的瓦楞纸板代加工服务 |
| How much | 交付按交接时实测水分计量的 1 kg 验收平张净质量所对应的服务 |
| How well | 核实订单约定的纸种和单瓦楞楞型、验收尺寸及声明的定量基准，并依据检验记录确认粘合、翘曲和破损符合合同限值 |
| How long or cycle | 从原纸卷收料到验收交接的已结清批次或可追溯生产周期，包括可归属的开机、换单、清理和返工 |
| reference_flow_link | `completed_sheet_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 未印刷单瓦楞纸板平张代加工服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 收费协议及原纸卷和平张的客户所有权; 工厂与产线; 批次或生产周期日期; 各面纸与瓦楞原纸等级及已知配浆信息; 楞型和单瓦楞结构; 验收尺寸; 粘合标准; 翘曲标准; 破损标准; 定量及其调湿基准; 交接时湿基水分; 即用型淀粉胶; 蒸汽和电力供给; 验收交接点和残余物处置责任 |

参考量以服务交付时验收合格的平张净质量计。将实际纸板质量单独记入客户物料交接，并保留一个服务定量参考。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_net_basis` | 服务参考量及全部交换 | 质量 | kg | 用校准的衡器称量已验收交接批次。扣除托盘、捆扎带和其他皮重。排除拒收堆垛及未交接库存。每交接 1 kg 验收平张净质量记作 1 kg 参考流，采用交接时的实际水分基准。 |
| `measure_area_grammage` | 验收及按面积记录的数据 | 面积和单位面积质量 | m2；g/m2 | 按规格用最终平张的实测长、宽及验收数量计算净验收面积。取得有代表性的纸板试样，记录定量是在交接状态下测定，还是在指定调湿环境下测定。只有定量代表相同物料及水分状态时，才可用面积乘定量再除以 1,000 估算交接质量（kg）。将估算结果与称重记录核对。仅有调湿定量无法确定分母（`fefco-basis-weight-method`）。 |
| `measure_moisture` | 原纸卷、纸板、残余物及纸料库存 | 质量分数 | kg 水/kg 湿料 | 将净湿质量与同一物料和批次代表性样本的湿基水分相匹配。对适用纸和纸板使用 ISO 287:2017 或经验证的等效方法。对胶粘剂和湿废物记录实测固含量或可追溯批次组成。用各自的湿质量及实测分数计算干固物质。用干固物质检验得率，服务归一化采用实际交接基准（`iso-287-2017`）。 |
| `meter_utility_basis` | 电网电力、外购蒸汽和返还冷凝水 | 能量和质量 | kWh；kg；有依据时用 MJ | 保留电表原始读数，需要换算时按 1 kWh = 3.6 MJ。分别记录外购蒸汽质量和冷凝水质量。若供应商或选用的数据集要求交付热量，使用实测供回状态、适用焓值及供应商实际回水约定。保留能量和质量核对记录，并建立一个外购蒸汽供应链接。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 厂区验收客户面纸卷和瓦楞原纸卷，确认卷号、等级、代管关系和净质量 |
| starting_condition_role | 委托加工前景过程起点；原纸卷进入厂界时仍归客户所有 |
| product_classification_scope | 客户保留所有权，委托转换止于未印刷单瓦楞平张验收交接 |
| recursive_input_rule | 将同场址返工留在同一服务台账中，在汇总清单时抵销重复的内部转移。离厂的未用客户纸卷按独立的客户物料退回记录。 |
| upstream_dataset_requirement | 在服务模型中按实际情况链接外供胶粘剂、电力、外购蒸汽、水和可归属服务的残余物处理。在客户物料模型中链接面纸和瓦楞原纸的上游供应。明确每项处理由哪一方链接，并核对供应商和边界证据。 |
| disclosure | 声明收料与交接地点、所有权与责任、纳入批次及未结批次、计量与分摊边界、退回物流、库存与去向记录、适用排放和数据缺口。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_ownership_gate` | 服务适用性和交接边界 | 依据协议核实所有权与收费条款，以验收收料记录核实原纸卷代管，以批次匹配的交接记录证明服务完成。排除上游造纸、客户货物的厂外运输、纸板销售及平张交接后的印刷与加工。 | `unsd-cpc3-corrugated-services-2025`；`fefco-corrugator-process` |
| `boundary_covered_operations` | 瓦楞产线及辅助作业 | 纳入可归属批次的厂内运卷与储存、放卷和调温、成楞与单面粘合、第二层面纸复合、定型、纵切和横切、堆垛、验收和交接装载。纳入可归属的启动、空转、换规格、清理、返工、外购公用工程，以及至有记录的移交为止的残余物处理作业。 | `fefco-corrugator-process`；`fefco-lci-2024-boundaries` |
| `boundary_evidence_scale` | 外部清单及联合厂区 | 在一体化厂区使用产线或批次数据分离平张交接边界。若无法将瓦楞机从印刷或制箱工序中分离，记录为重大数据缺口。FEFCO 发布的瓦楞和制箱联合清单止于成箱，其总量及因子不能提供平张服务用量。 | `fefco-lci-2024-boundaries`；`eu-pef-method-2021` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `reel_intake` | 原纸卷收料及代管 | required | 每个适用批次 | 验收入库、标识、库存及未用卷料退回 | 1 kg 参考流 |
| `corrugation` | 成楞、复合及裁切 | required | 每个适用批次 | 成楞、单面粘合、双面复合、定型、裁切及边料处理 | 1 kg 参考流 |
| `site_utilities` | 外购公用工程与清理 | required | 每个适用批次 | 可归属的公用工程供应、冷凝水返还及清洗用水核算 | 1 kg 参考流 |
| `sheet_release` | 检验及平张交接 | required | 每个适用批次 | 已验收纸板交接、服务交付和不合格平张处置 | 1 kg 参考流 |

流卡记录跨边界交换。放卷后的原纸、单面瓦楞纸板、复合纸幅、暂存平张和可追溯的在线返工属于内部转移。依据场址证据，对实际辅料、排放或废物新增单独的原子交换，例如加工方提供的捆扎带或托盘。进厂纸卷的卷芯和包装不得计入原纸净重，离厂交还客户或移交处理方时单独记录。只有确认退回物料的规格和代管关系时，才沿用该物料的流身份记录退料。

### 过程：原纸卷收料及代管（`reel_intake`）

#### 输入

##### 产品流

###### 内面纸卷（`inner_liner_in`）

按卷号、等级和验收收料时仅含纸张的净质量追踪客户所有的内面纸，保留适用批次的水分和库存记录。

- 选定流：内面纸卷
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fefco-corrugator-process`

###### 外面纸卷（`outer_liner_in`）

单独追踪客户所有的外面纸。内外面纸可能为相同等级，领用记录仍须保留各自层位和等级证据。

- 选定流：外面纸卷
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fefco-corrugator-process`

###### 瓦楞原纸卷（`fluting_medium_in`）

在瓦楞原纸进入瓦楞辊前记录客户所有的原纸，保留等级、净质量和水分证据。

- 选定流：瓦楞原纸卷
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fefco-corrugator-process`

###### 来料纸卷所带的客户自有纸板卷芯（`customer_paperboard_reel_core_in`）

当验收的内面纸、外面纸或瓦楞原纸卷所带卷芯确认为纸板且归客户所有时，记录该卷芯。以仅含卷芯的净质量记录保管投入，并与原纸卷皮重核对。卷芯不计入来料纸张净质量，也不作为转换厂采购的材料进行链接。

- 选定流：来料纸卷所带的客户自有纸板卷芯
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`record_reel_cores`
- 来源：`sonoco-paperboard-mill-core`；`fefco-reel-finishing-2017`

#### 输出

##### 产品流

###### 退回的未用内面纸卷（`inner_liner_return`）

已验收入库的未加工内面纸仅在实际离厂时记作退回客户。记录退回净质量，仍由厂区代管的物料计作库存。

- 选定流：退回的未用内面纸卷
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-corrugated-services-2025`

###### 退回的未用外面纸卷（`outer_liner_return`）

将退还客户的未用外面纸与成品纸板和其他等级的退料分别记录。

- 选定流：退回的未用外面纸卷
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-corrugated-services-2025`

###### 退回的未用瓦楞原纸卷（`fluting_medium_return`）

确认成楞前退回的未用瓦楞原纸的代管交接和净质量，并与原入库瓦楞原纸库存核对。

- 选定流：退回的未用瓦楞原纸卷
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-corrugated-services-2025`

###### 退回所有者的纸板卷芯（`returned_paperboard_reel_core`）

记录有交接凭据的退回卷芯净质量，包括单独退回的空芯以及仍承载可用余纸的卷芯。若卷芯带有可用余纸，则按原纸等级另计退回纸张净质量。同一次移动中的卷芯不再计入已记录的其他退回或废物流。

- 选定流：退回所有者的纸板卷芯
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`record_reel_cores`
- 来源：`fefco-reel-finishing-2017`

### 过程：成楞、复合及裁切（`corrugation`）

#### 输入

##### 产品流

###### 即用型淀粉胶（`starch_adhesive_in`）

按湿质量记录即用型淀粉胶供应量及相匹配的固含量。外供胶粘剂的配制和组分纳入供应商数据集。

- 选定流：即用型淀粉胶
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fefco-corrugator-process`

#### 输出

##### 废物流

###### 废弃纸板卷芯（`discarded_paperboard_reel_core`）

使用场址称重及已核实的废物接收记录，计量单独废弃的纸板卷芯，扣除另外收集的纸尾或其他材料。退回或保留于厂内的可用卷芯不计入该合计。

- 选定流：废弃纸板卷芯
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`record_reel_core_waste`
- 来源：`fefco-reel-finishing-2017`

###### 废弃瓦楞纸板原纸纸尾（`discarded_corrugating_base_paper_tail`）

记录从卷芯拆下并分流收集的原纸纸尾，保留来源、等级、层位、净质量和水分。已经计入实测混合废物流的纸尾不再计入单列纸废物。各分流等级或去向采用不同废物身份时，按实际身份分别记录。

- 选定流：废弃瓦楞纸板原纸纸尾
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`record_reel_core_waste`
- 来源：`fefco-reel-finishing-2017`

###### 附有不可分离纸尾的废弃纸板卷芯（`discarded_paperboard_core_with_adhered_tail`）

仅当纸板卷芯与其附着纸尾以同一废物流跨越厂界时使用。整件只称重并计量一次，核实接收方。纸张固物质台账与卷芯核对分别使用有证据支持的纸张和卷芯份额。若无法核实组分份额，则保留实测混合质量并标记尚未核实的分量，不再另计各组分废物或将总质量归入任一组分。

- 选定流：附有不可分离纸尾的废弃纸板卷芯
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`record_reel_core_waste`
- 来源：`fefco-reel-finishing-2017`

###### 瓦楞纸板切边废料（`corrugator_edge_trim`）

称量分别收集且实际外送处理的纸板边料。记录水分、去向和处理责任；在厂内使用的边料保留在批次台账。

- 选定流：瓦楞纸板切边废料
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fefco-lci-2024-boundaries`

###### 废淀粉胶（`discarded_starch_adhesive`）

记录单独收集并移交处理的废胶粘剂。已计入清洗废水固含量的胶粘剂继续归入废水衡算。

- 选定流：废淀粉胶
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fefco-lci-2024-boundaries`

### 过程：外购公用工程与清理（`site_utilities`）

#### 输入

##### 产品流

###### 电网电力（`grid_electricity_in`）

将瓦楞机及适用辅助作业的计量用电归属同批次，共用表计只核算一次。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fefco-lci-2024-boundaries`

###### 外购工艺蒸汽（`purchased_process_steam`）

在适用产线计量供汽边界记录外购蒸汽。与冷凝水及已核实损失分别核对。若供应数据集用能量表达，按有据工况和供应商回水约定换算。

- 选定流：外购工艺蒸汽
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fefco-lci-2024-boundaries`

###### 市政供水（`municipal_cleanup_water`）

如使用市政供水清洗产线，记录实际计量供应量。采用体积记录时保留原始单位及质量换算依据。使用其他水源时新增单独交换。

- 选定流：市政供水
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fefco-lci-2024-boundaries`

#### 输出

##### 产品流

###### 返还的蒸汽冷凝水（`steam_condensate_return`）

仅在冷凝水实际跨外购蒸汽供应边界返还时记录。内部循环留在公用工程台账，并按供应商对一体化回水的约定处理，避免同时计入两份供汽负荷。

- 选定流：返还的蒸汽冷凝水
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fefco-lci-2024-boundaries`

##### 废物流

###### 排入下水道的瓦楞机清洗废水（`sewer_cleaning_wastewater`）

清洗废水进入下水道时，记录实测或有依据的质量及实际处理方。记录干固物质以供核对。处理后直接排放须另记基本流并提供证据。

- 选定流：排入下水道的瓦楞机清洗废水
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fefco-lci-2024-boundaries`

##### 基本流

###### 排入空气的水蒸气（`water_vapor_to_air`）

场址证据支持时，将工艺蒸发或可归属的蒸汽泄漏记作向空气排放。在证明排放量及来源前，保留未解释的水量衡算差额。

- 选定流：排入空气的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fefco-lci-2024-boundaries`

### 过程：检验及平张交接（`sheet_release`）

#### 输出

##### 产品流

###### 未印刷单瓦楞纸板平张代加工服务（`completed_sheet_service`）

以第 3 节所述匹配的验收平张净质量计量唯一的已完成服务参考量。分别记录服务交付与实物交接。

- 选定流：未印刷单瓦楞纸板平张代加工服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-corrugated-services-2025`

###### 未印刷单瓦楞纸板平张（`accepted_flat_sheet_transfer`）

在与服务相同的验收点记录客户保有所有权的实际交接净纸板量。实物交接承载可追踪的客户物料质量，加工负荷在商品模型中通过服务链接一次。

- 选定流：未印刷单瓦楞纸板平张
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fefco-corrugator-process`

##### 废物流

###### 不合格瓦楞纸板平张（`rejected_flat_sheets`）

记录经检验不合格后外送处理的平张，与裁切边料分开。待判库存和在线返工在后续去向明确前保留在批次台账。

- 选定流：不合格瓦楞纸板平张
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fefco-lci-2024-boundaries`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_shared_utilities` | 同线订单及共用厂区能源 | 优先采用分表计量或划分作业时段。对剩余共用电量按相容设备的实测运行功率和作业时间归属，对剩余共用蒸汽按产线实测蒸汽需求或已验证的供热需求关系归属。将启动、空转和清理归入相应批次，同期核对子表分配结果与总表。披露不确定性并调查缺乏证据的重大份额。 | `eu-pef-method-2021` |
| `retain_service_burden` | 加工服务与平张物料交接 | 将覆盖的转换负荷归于唯一的服务结果。将实际纸板交接保留在客户台账中。在客户商品模型中只链接一次本服务和一次客户上游面纸及瓦楞原纸。加工费识别服务交易，使用匹配的物理活动基准归属共用负荷。 | `unsd-cpc3-corrugated-services-2025`；`eu-pef-method-2021` |
| `classify_residuals` | 干边料、不合格平张和清理残余物 | 分别记录数量，证明实际接收方、处理方式和责任方。厂内返工保留在原批次内。外送回收单独记录移交与处理链接；回收或多功能处理规则在适用的上层研究中应用并声明其假设。服务清单不计替代收益，每项处理负荷只建立一次链接。若残余物作为有用产品单独出售，先记录事实并核实适用性及多功能性，再使用本单一服务结果。 | `fefco-lci-2024-boundaries`；`eu-pef-method-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

在清单归一化前采集以下相互匹配的场址记录。仅对相容且已验证身份的流建立正式交换级链接。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `record_reels` | `reel_intake` | 面纸和瓦楞原纸代管 | 纸卷凭证、工单和库存台账 | 卷号、等级、层位、毛重和皮重、净质量、水分、收料、领用、期初和期末库存、未用料返还及接收方 | 使用校准的衡器称量并采集有代表性水分样本。自收料至领用和退回核对卷号。 | kg；质量分数 | 每次卷料交易或库存截点 | 已记录库存状态的批次边界 | 确定的原纸卷收料点和仓库 | 每 1 kg 参考流 | 合同、交接凭证、校准、库存核对和样品追溯 |
| `record_reel_cores` | `reel_intake` | 卷芯保管及退回 | 原纸卷凭证、库存及所有者交接记录 | 工单、卷号、层位及等级、卷芯标识或可追溯卷号、材料、所有者、核实的卷芯质量、纸卷毛重和各项皮重、退回状态及凭据、期初和期末库存 | 依据实测或核实的同规格皮重确定卷芯质量，逐一关联卷号、对应库存及交接。来料和退回有余纸的纸卷均分别记录仅含纸张的净质量。 | kg、件 | 每次纸卷收料、退回及盘点 | 匹配的已结批次及关联的期初、期末库存 | 收料、仓储及实际保管交接点 | 每 1 kg 参考流 | 秤具校准、同规格皮重证据、批次流转及接收记录 |
| `record_reel_core_waste` | `corrugation` | 放卷废卷芯及纸尾 | 原纸卷流转卡、废物称重及接收记录 | 卷号、材料、层位及等级、实测净质量、适用的水分、分离状态、混合时有证据的组分量、实际处置及接收方 | 将卸卷时识别的废物关联至经校准的净称重量及接收凭据。分流时各组分分别称重。不可分离时保留一次实测混合废物量，有证据的组分量仅用于相应的物料台账。 | kg，适用时记录湿基水分分数 | 每次适用的换卷或废物移动 | 匹配批次及其暂存废物和后续去向 | 放卷工位、废物容器及实际废物交接点 | 每 1 kg 参考流 | 称重校准、适用时的代表性水分、皮重及废物接收记录 |
| `record_adhesive` | `corrugation` | 即用型淀粉胶 | 供料批号、称量或计量记录及固含量证书 | 批号、期初和期末库存、供应质量、实测用量、固含量、返工和废物移交 | 核对交货称量、产线领用和残余。采用体积计量时保留相同基准的批次密度。 | kg；质量分数 | 每个胶粘剂批次和库存截点 | 匹配的生产周期 | 胶粘剂交付点与瓦楞机 | 每 1 kg 参考流 | 配方或批次固含量证据、校准及核对记录 |
| `record_utility` | `site_utilities` | 电网电力和外购蒸汽 | 供应总表、产线分表及设备日志 | 电力 kWh、蒸汽和冷凝水 kg、供回状态、计量层级和时间、启动与运行工时、供应账单 | 检查计量表，分离适用负荷，核对蒸汽、返还冷凝水和已记录的损失。采用焓换算时保留实测工况。 | kWh；kg；适用时记录压力和温度 | 同步计量区间及生产周期 | 同一生产及辅助运行区间 | 适用产线及所归属共用负荷 | 每 1 kg 参考流 | 表计校准、账单、供应边界和分摊工作表 |
| `record_sheet_acceptance` | `sheet_release` | 平张验收和服务完成 | 随工单、称重单、检测及放行记录 | 订单及投入卷号、楞型、平张长宽、验收数量、验收检验、毛重和皮重、交接净质量、水分、定量及调湿条件、接收方和签收 | 用校准的衡器称量每次已验收交接或有记录的子批次。对有代表性的平张测定水分与定量，并核对放行与收料记录。 | kg；m2；g/m2；张数；质量分数 | 每次验收交接 | 仅纳入已结清的适用批次 | 确定的检验点及交接点 | 每 1 kg 参考流 | 授权验收、检验结果、称重单与校准 |
| `record_losses` | `sheet_release` | 边料、不合格平张、纸料库存及返工 | 批次关联的料箱和处置台账 | 来源工序、物流、净湿质量、水分或干固物质、状态、期初和期末库存、返工单、去向和责任方 | 分别按物流和去向称量、采样。区分内部回流、外送回收及其他实际处理，核对库存变化，并以接收方证据支持每项转移。 | kg；质量分数 | 每次移除、返工或库存截点 | 同批次至处置完成或声明的期末库存时点 | 瓦楞产线和待判区 | 每 1 kg 参考流 | 校准称重、库存与返工记录、转移凭证 |
| `record_cleanup` | `site_utilities` | 清洗用水、下水道移交及实际空气排放 | 水表、排水及排放记录 | 供水和排入下水道的数量、所用密度、废水固含量、地点、去向、责任方、蒸汽损失及工艺废气证据 | 采用经校准的读数和代表性废水样品，或以实测活动数据为基础的已验证场址估算。分别记录空气排放和下水道移交，识别尚未解释的水损失。 | kg 或 m3；固含量分数 | 清洗期、排放时点及代表性排放时段 | 同批次或有记录的代表性时段 | 适用产线及实际排放点 | 每 1 kg 参考流 | 表计检查、废水去向、采样或估算依据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `sum_accepted_mass` | `completed_sheet_service` | 对已结清批次，在同一交接点汇总验收交接毛重并扣除实测皮重。要求验收净质量 B 为正，单位为 kg。分别保留未结、取消和拒收交货记录。 | `record_sheet_acceptance` | B，交接状态的验收平张净质量 | `fefco-corrugator-process`；`eu-pef-method-2021` |
| `normalize_service` | 所有清单行 | 将同批次各项可归属的交换总量除以 B（kg）。跨批次汇总时用总量之比。可归属已结批次的启动、损失及重复加工量计入分子，B 只计验收交接量。在核对中保留未结或取消批次的负荷，并报告归属或排除方式。 | B; 匹配的交换与批次总量 | 每 1 kg 参考流的交换量 | `eu-pef-method-2021` |
| `reconcile_reel_cores` | 来料卷芯、退回、库存及废物 | 核对期初卷芯库存与来料保管量之和，以及期末库存、各项向所有者退回的卷芯、已核实的卷芯废物及其他有据出项。按卷号或卷芯编号及移动记录，各次原始收料和退回只计一次，随有余纸的纸卷退回的卷芯亦如此。跨未完工批次结转库存及关联收料时，不再将其计为新增供应。抵销内部转移及复用。仅有独立证据时，才将转换厂新供卷芯纳入单独的实际材料投入。以同一库存截点核对卷芯和纸尾。纸张水量及干固物质计算仅纳入有证据的纸张份额。不可分离的混合废物按实测总质量计一次，标记未核实的材料分量，保留带符号的差额。 | `record_reel_cores`、`record_reel_core_waste`、`record_reels` | 逐去向的实际卷芯及纸尾净数量与平衡差额 | `fefco-reel-finishing-2017`；`sonoco-paperboard-mill-core` |
| `reconcile_yield` | 纸料与胶粘剂干固物质衡算 | 各纸流的干固物质为净湿质量乘以一减去湿基水分分数。对于胶粘剂，使用湿质量乘以实测固含量。核对干固物质流入加期初库存与干固物质流出加期末库存，计入客户退料、验收平张、边料、不合格平张以及实测废水或其他排放中的干固物质。从边界合计中抵销厂内返工。以净消耗干固物质（干态流入加期初库存、减未用料退回及期末库存）作分母，分母为正时用验收平张干质量除以该分母得到干基得率。保留带正负号的未解释差额，按衡器、采样与归属不确定性推导出的场址容差检验。 | `record_reels`; `record_adhesive`; `record_sheet_acceptance`; `record_losses`; `record_cleanup` | 干基得率、干固物质差额及检验容差 | `iso-287-2017`；`fefco-lci-2024-boundaries`；`eu-pef-method-2021` |
| `reconcile_water` | 水衡算和蒸汽 | 纸中含水量为净湿质量乘湿基水分分数，胶粘剂含水量按实测水分计算。核对物料含水、外供清洗水、蒸汽和库存变化与平张、退料及残余物中的水、蒸汽冷凝水、废水和有依据的空气排放。保留带正负号的未核销水量差额，独立于干固物质衡算开展调查。 | `record_reels`; `record_adhesive`; `record_sheet_acceptance`; `record_losses`; `record_utility`; `record_cleanup` | 水量差额和匹配的蒸汽与冷凝水核对记录 | `iso-287-2017`；`fefco-lci-2024-boundaries` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_match_cohort` | 所有前景交换量 | 匹配合同、原纸与纸板批次、验收、库存截点、用量时段和残余物记录。记录涵盖范围、未结批次及联合厂址归属。 | 协议；核对过的卷号和平张批号；验收称重单；表计核对 |
| `quality_basis_and_ranges` | 质量、定量、水分、公用工程和废物 | 披露样品代表性、计量覆盖和不确定性。依据适用场址证据设定阈值，区分实测量和场址估算。发布的成箱强度值无法为本平张服务提供可移用的范围。 | 衡器和表计检查；采样；不确定性和适用性评估 |
| `quality_asset_links` | 客户模型和加工方模型 | 核实所链接的流或处理的类型、身份、量纲支持、场址和去向。零值须有实际不存在的证据，缺少记录或未验证的重大交换应作为缺口报告。 | 原生流核实；供应商账单；边界声明；接收或处理记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_handoff` | 适用性和参考量 | 要求客户保留所有权、按加工费结算、未印刷单瓦楞平张结构、提交平张验收交接证据并保留一个完成的服务参考量。要求实测交接净质量为正，扣除皮重并记录水分基准。拒收品、包装及在制品不得计入分母。 | `unsd-cpc3-corrugated-services-2025`；`fefco-corrugator-process`；`iso-287-2017` |
| `validate_closure` | 纸料、胶粘剂、水、库存及残余物 | 确认归一化分子和分母采用同一组已结批次，核实水分分数、可追溯干固物质、报告得率时为正的干基消耗量、各不合格品或边料去向，并分别核对干固物质和水量。调查超出有据计量容差的差额，将未能解释的重要衡算标为不完整。 | `iso-287-2017`；`fefco-lci-2024-boundaries`；`eu-pef-method-2021` |
| `validate_reel_core_fates` | 卷芯保管、废物及仅计纸张的基准 | 按卷号核实皮重、库存、实际退回及废物去向。确认来料及退回余卷的纸张净质量、验收平张量已扣除卷芯。避免合计与组分废物流重复计入，标记未核实的材料身份或组分量。 | `fefco-reel-finishing-2017`；`sonoco-paperboard-mill-core` |
| `validate_utilities` | 计量的公用工程及空气或污水移交 | 将可归属公用工程用量与总表核对。核实外购蒸汽与回水约定、能量换算的实测依据、供应商链接以及废水或空气排放的实际去向。确认重叠表计或汇总报表没有被重复累加。 | `fefco-lci-2024-boundaries`；`eu-pef-method-2021` |
| `validate_linkage` | 数据集交接 | 客户模型只链接一次本服务。用清楚的分摊与责任登记核对客户物料和各项处理链接。在数据集状态中明确记录未解决的流身份和重大证据缺口。 | `unsd-cpc3-corrugated-services-2025`；`eu-pef-method-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 适用平张瓦楞代加工服务的场址特定与合同特定单元过程 |
| downstream_use | 在与验收净质量交接状态相匹配的基准上，将服务一次性纳入客户纸板模型，并单独链接客户上游物料 |
| allowed_use | 合同规定边界内匹配的场址、公用工程路线、胶粘剂形态、纸板结构、交接条件和物料责任 |
| excluded_use | 成箱或完整纸板商品足迹、造纸或涂布作业、水分状态不匹配的用途，以及功能、性能和范围不匹配的比较声明 |
| required_metadata | 参考量限定信息、所有权及收费范围、合同边界、验收批次、交接水分及定量基准、供应商链接、共用负荷方法和处理责任 |
| required_quality_disclosure | 匹配的批次范围、计量和估算份额、校准与采样、干基得率及带正负号的衡算差额、覆盖程度、不确定性、证据缺口和替代供应商数据 |
| update_trigger | 合同所有权或交接点、纸种或楞型规格、工艺或胶粘剂供应、公用工程或残余物路线、分摊方式或数据代表性改变 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-corrugated-services-2025 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，PDF 第 473、477 页，第 88 部门及小类 88322；第 486 页，独立收费印刷服务](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)、[小类 88322](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88322)、[第 88 部门](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88)和[商品小类 32151](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/32151) | 收费委托路线、所有权判定、服务分类及商品产出区别 |
| fefco-corrugator-process | extension_guidance | [欧洲瓦楞纸板制造商联合会（FEFCO），生产工艺中的瓦楞机及瓦楞纸板后加工](https://www.fefco.org/technical-information/production-process) | 三层原纸构成的单瓦楞结构、加热、淀粉胶粘合、裁切、平张边界及后续加工 |
| fefco-reel-finishing-2017 | extension_guidance | [FEFCO 与 Cepi ContainerBoard《纸卷识别与整饰指南》，2017 年 12 月，第 3.2 和 4.2 节](https://www.fefco.org/sites/default/files/documents/GuidelinesReelIdentificationFinishing%282017%29.pdf#page=10) | 支持关联卷芯与纸卷，并识别纸张附着界面。卷芯材料、残留纸张及其去向以实际记录为准。 |
| sonoco-paperboard-mill-core | extension_guidance | [Sonoco Europe，M-Core 造纸厂卷芯](https://sonocoeurope.com/industrial-solutions/paper-tubes-and-cores/paper-mill-cores/m-core/) | 制造商证据显示纸板卷芯作为独立纸卷载体。不提供场址用量或通用材料构成。 |
| fefco-lci-2024-boundaries | dataset | [FEFCO 与 Containerboard Europe，欧洲瓦楞纸板生命周期数据库，2024 年数据，《边界与声明单位》图 10 及边界说明](https://www.fefco.org/lca/methodology-questions/boundaries) | 识别相关辅助作业及范围更广的一吨成箱清单边界 |
| fefco-basis-weight-method | standard | [FEFCO 测试方法第 2 号，瓦楞纸板定量测定，第 3、6 至 10 节](https://www.fefco.org/sites/default/files/documents/import_anglais.pdf) | 同种纸板的代表性试样、调湿和实测定量 |
| iso-287-2017 | standard | [ISO 287:2017，纸和纸板批次水分测定，烘干法](https://www.iso.org/standard/69063.html) | 代表性纸和纸板批次的水分、湿质量基准和适用限制 |
| eu-pef-method-2021 | official_guidance | [欧盟委员会建议 (EU) 2021/2279，附件 I 第 3.2.1 至 3.2.2、4.4.2 及 4.5 至 4.6 节](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | 功能单位、电力归属、过程细分、物理驱动因素和前景数据质量 |
