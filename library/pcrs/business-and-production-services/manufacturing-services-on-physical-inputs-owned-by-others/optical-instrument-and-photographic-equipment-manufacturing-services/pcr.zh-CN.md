---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.optical-instrument-and-photographic-equipment-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 客户自有硼硅玻璃检视窗光学加工服务

## 1. 范围与适用性

本规则适用于固定工场单独计费的光学加工服务。客户在收料前已经拥有全新、未镀膜的 SCHOTT BOROFLOAT 33 硼硅玻璃毛坯，并持续拥有制成的成品。成品是供普通民用台式可见光检视仪器使用的完整、未装配、未镀膜被动光学窗片。服务以首次有记录的合格验收及工场边界内的实物交还为终点。研究须用实际订单独立核实物件、路线、产权和单列费用。[unsd-cpc3-2025; schott-borofloat-33; advanced-borofloat-windows]

CPC 3.0 子类 88748 援引第 88 部门的条件，规定制造服务加工他方拥有的实物投入，并以服务收费作为其价值。已完成光学加工的窗片属于 CPC 货物子类 48311 所涵盖的光学元件。ISIC 第 4 版 2670 类提供相关光学制造活动背景。本规则所指单独计费服务是 88748 的较窄子集。平板玻璃制造、未首次制成光学元件的普通成形、磨边或清洁、一般机加工及自营货物生产均在范围之外。[unsd-cpc3-2025; unsd-cpc3-48311; unsd-isic4-2670]

UQG 说明其承担使用客户来料的委托抛光，列有硼硅玻璃加工能力，并在目录中列有经光学抛光的硼硅玻璃窗片。Advanced Optics 的 BOROFLOAT 33 光学窗片资料说明成品、出货检验和加工客户来料的能力，其定制窗片资料说明未镀膜成品。这些资料支持商业加工能力和物件区分。须由订单与场址记录证实实际前置产权、单列服务费、符合条件的用途、首次合格交还和环境数据。[uqg-contract-polishing; uqg-optical-borosilicate; advanced-borofloat-windows; advanced-custom-windows]

排除检视仪器制造或装配、设备运行或安装、透镜、反射镜、其他玻璃牌号、滤光片、独立的测试或设计服务、维修或通过后续订单再加工已完成元件，以及单独委托的镀膜。军事、高功率或高能、安全防护、专用监视用途和光学匹配任务也在范围之外。本方法用于回顾性环境清单。以可追溯记录的编号保存有效规格与合格证据。制造参数、几何与光学性能规格不纳入数据集画像。[unsd-cpc3-2025; unsd-cpc3-48311; advanced-custom-windows]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.optical-instrument-and-photographic-equipment-manufacturing-services |
| classification_refs | CPC 3.0 光学仪器和摄影设备制造服务，较窄关系。验收决定见权威映射。 |
| covered_products | 将客户自有的全新未镀膜 BOROFLOAT 33 毛坯加工为民用台式可见光检视用完整、未装配、未镀膜被动窗片的单独计费服务，直至首次验收并在工场交还。 |
| excluded_products | 未经光学加工或仅普通加工的平板玻璃、一般机加工、镀膜订单、成品光学元件维修、其他玻璃牌号、光学设备制造或使用、高功率或高能、军事、安全防护、专用监视、光学匹配和自营货物供应。 |
| representative_product | 使用一件产权已核实的客户自有毛坯，在工场首次完成一件普通被动光学检视窗。 |
| production_route | 固定工场接管来料，可归属的光学加工和清洁，有记录的合格确认及首次交还。 |
| market_state | 委托服务已完成，实物窗片于工场边界归还客户控制。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 以客户自有毛坯完成一项委托加工服务，得到全新完整的被动可见光检视窗。 |
| How much | 同一订单下每一件首次验收并交还的独立窗片对应一项服务。 |
| How well | 核实声明的基材、收料时未完成的状态、未镀膜成品窗片、符合范围的用途、有效订单修订版、明确的合格结论及交还授权。批次放行仅适用于有追溯证明的覆盖工件。 |
| How long or cycle | 由工场接管至首次合格交还，含事件前可归属的准备、失败和纠正作业。事后出具的接收凭证应能关联实际交接事件。 |
| reference_flow_link | finishing_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一件首次验收检视窗的委托光学加工服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 固定场址及计量期间; 已执行订单的单列费用和控制修订版; 前置产权及客户持续所有权; BOROFLOAT 33 收料批次及未完成、未镀膜状态; 民用被动可见光台式检视用途; 单件或受控批次追溯; 首次合格及工场交还凭证; 可归属的加工尝试及结转记录; 资源计量及残余物去向 |

服务计数和玻璃实物清单承担不同作用。用同一追溯键按玻璃净质量记录实物窗片的交还。收费服务相容的天工产品流身份尚待确认。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| accepted_item | finishing_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每件明确合格验收且已交还的独立成品窗片在 Q 中只计一次。签署的批次放行凭证须标明验收量及覆盖的单件键或隔离可追溯子批。发运、开票、不合格、未结及暂扣分别记录。 |
| comparable_glass_mass | 毛坯、退还品、残余物和库存 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 在可比条件下记录玻璃净质量。保留皮重、校准、状态及不确定性。含液或磨料的残余物仅将有证据支持的玻璃质量计入玻璃衡算。 |
| energy_basis | grid_power | 能量 `f6811440-ee37-11de-8a39-0800200c9a66` | kWh 或 MJ | 保留实测电量的原始单位和时间边界。仅在需要时按 1 kWh = 3.6 MJ 将实测电量从 kWh 换算为 MJ。 |
| water_basis | tap_water 和 wastewater_transfer | 体积 `93a60a56-a3c8-22da-a746-0800200c9a66` | m3 | 依据实际计量或转移的体积核对，保留原始单位。以升记录的数值除以 1,000 换算为 m3。确需将已确认的液体质量换算为体积时，使用实测或有依据的密度。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 声明的工场接收客户自有的可追溯全新未镀膜 BOROFLOAT 33 未完成毛坯。已执行订单明确独立工序和收费。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | 首次完成可分类光学元件的收费服务。窗片实物是客户财产的交还。 |
| recursive_input_rule | 实录收料时的物料保管关系。场内暂存、重复流转、循环液及范围内纠正作业保留在同一工单内。采用关联的在制品台账仅结转一次期初作业及其前序归属负荷。 |
| upstream_dataset_requirement | 在客户的成品部件模型中，对实际毛坯供应及来料运输只链接一次，并含可归属损失。工场公用工程、消耗材料和外部废物处理按各自边界只链接一次。 |
| disclosure | 声明工场与期间、费用和产权凭证、毛坯批次及状态、适用的预期用途、订单修订版、保管识别键、合格交接凭证、公用工程边界、存料结转、回收与实际出口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_order | 费用、产权及保管 | 将同一工单的已执行订单、发票或付款凭证与物料追溯关联。利用客户库存发料或购入证明及合同产权条款，核实工场接收前和窗片交还时客户持续拥有实物产权。客户交货凭证可证实实物保管的移交，产权则还需其他证据。分别核实退还品和残余物的实际控制方。 | unsd-cpc3-2025 |
| b_gate | shop_finishing | 纳入可归属的收料、暂存、准备、场内光学加工、必要的场内清洁及搬运、验收检验、纠正工作、交接准备以及订单所用的场内公用工程与控制。以完整合格窗片首次经授权在工场交还有据可查为终点。排除前序玻璃制造及毛坯制备、独立工程设计或镀膜订单、边界后的运出物流和设备装配或运行。 | unsd-cpc3-2025; uqg-contract-polishing; advanced-custom-windows; jrc-ilcd-2010 |
| b_failed | 加工尝试及库存 | 将首次成功交还追溯至毛坯，保留之前全部可归属的失败尝试与返工。未结作业、暂扣、最终不合格及退还分别记状态。未结作业及负荷转结至实际处置，不纳入 Q。 | advanced-borofloat-windows; jrc-ilcd-2010 |
| b_outlets | 水、残余物及排放 | 分别记录工场内循环、捕集、存放、对外转移和直接环境排放。标识接收者、出口和实际去向。每项证实的直接环境排放按物质与受纳介质拆为独立基本流。纳管或场外废物转移链接处理。内部循环液仅在有单独计量的新投入或实际退出时进入外部交换清单。 | epa-flat-glass-1974; jrc-ilcd-2010 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| shop_finishing | 固定工场加工与首次验收交还 | required | 同一工场内声明毛坯、用途、路线和验收修订版的已闭合可追溯订单组，并有保管、作业和出口证据。 | foreground | finishing_service |

### 过程：固定工场加工与首次验收交还（`shop_finishing`）

各清单行采用同一闭合队列。以计量边界支持所纳入辅助负载的电量。对场外采购的其他投入按具体实物逐项添加，有证据时包括耗用工具、清洁剂或交还包装。可区分的废物流和有证据的直接排放须拆行。重要数量或路径未知时，披露数据覆盖缺口并保留数据集不完整状态。条件行仅在相应实物供应或出口确实存在时适用。

#### 输入

##### 产品流

###### 客户自有的未完成加工 BOROFLOAT 33 窗片毛坯（`blank_in`）

采用同一经核实客户批次的收料玻璃净质量。期初在制品及其转入负荷与新收毛坯分开记录。

- 选定流：客户自有的未完成加工 BOROFLOAT 33 窗片毛坯
- 流属性/单位：质量 / kg
- 数量规则：该交换归属于闭合队列的量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：schott-borofloat-33

###### 外购电网电力（`grid_power`）

采用本订单及工场辅助设备实测或经合理归属的电量。核对计量重叠，并在共享辅助设备的全部服务订单之间分配。绑定原生交换前，确认场址供电，并核实原生流属性及其支持的单位能否表征归属于该队列的电量。保留原生流属性的身份。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：该交换归属于闭合队列的量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ilcd-2010

###### 自来水（`tap_water`）

记录跨越边界供本订单使用的新增自来水实测量，包括可归属的准备、清洁和补水。排除场内循环水及已计入外购配方的水。

- 选定流：自来水 `3a8411b6-e476-4f98-9d77-0d492661a07f`
- 流属性/单位：体积 / m3
- 数量规则：该交换归属于闭合队列的量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_water_supplies`
- 来源：epa-flat-glass-1974

###### 氧化铈光学抛光浆料浓缩液（`ceria_slurry`）

仅在采购与领用记录确认所供品为氧化铈抛光浆料浓缩液时采用此行。按所供配方的净用量记录，包括随料带入的水。现场使用的其他配方应按各自明确的交换记录。

- 选定流：氧化铈光学抛光浆料浓缩液
- 流属性/单位：质量 / kg
- 数量规则：该交换归属于闭合队列的量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：pureon-ceria-slurry

###### 聚氨酯浸渍聚酯毛毡抛光垫（`polyurethane_polyester_pad`）

供应方和工单记录证实合格抛光步骤实际安装了聚氨酯浸渍聚酯毛毡抛光垫时采用。按完整供应状态记录，并核实型号、批次和材料规格。按单件抛光垫或切分块追踪领料、反复使用、退库或退役。每件新垫质量按实际服务量在全部受益工单之间分配一次，包括本批组之前或之后的作业。观察到的其他垫材按其自身身份另设交换行。

- 选定流：聚氨酯浸渍聚酯毛毡抛光垫
- 流属性/单位：质量 / kg
- 数量规则：将归属匹配批组的实测供应状态抛光垫质量除以该批组首次验收窗片的正计数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_polishing_pad`
- 来源：pureon-suba-x; jrc-ilcd-2010

#### 输出

##### 产品流

###### 一件首次验收检视窗的委托光学加工服务（`finishing_service`）

对订单下每件首次验收并交还的全新检视窗记录一件收费服务。加工完成的客户自有玻璃以单独的实物转移记录。

- 选定流：一件首次验收检视窗的委托光学加工服务
- 流属性/单位：物品数量 / item
- 数量规则：1 item
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025

###### 首次验收的未镀膜 BOROFLOAT 33 检视窗（`window_return`）

将玻璃净质量与首次验收件及其在客户持续拥有产权情形下的实物交还对应。此转移在客户关联产品清单中只计一次。

- 选定流：首次验收的未镀膜 BOROFLOAT 33 检视窗
- 流属性/单位：质量 / kg
- 数量规则：该交换归属于闭合队列的量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：advanced-borofloat-windows

###### 归还产权人的未用 BOROFLOAT 33 毛坯（`unused_blank_return`）

将未使用毛坯作为客户财产归还时，记录净质量。该实物归还不计入验收数量。

- 选定流：归还产权人的未用 BOROFLOAT 33 毛坯
- 流属性/单位：质量 / kg
- 数量规则：该交换归属于闭合队列的量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025

###### 归还产权人的已加工不合格 BOROFLOAT 33 工件（`reject_return`）

客户按财产接收不合格工件时，记录玻璃净质量。任何废物转移均单独记录。

- 选定流：归还产权人的已加工不合格 BOROFLOAT 33 工件
- 流属性/单位：质量 / kg
- 数量规则：该交换归属于闭合队列的量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025

###### 作为客户存料归还的 BOROFLOAT 33 固体边角料（`offcut_return`）

纳入经产权人授权归还且有继续作为物料使用证据的非废物存料。同一边角料不再计入废物总量。

- 选定流：作为客户存料归还的 BOROFLOAT 33 固体边角料
- 流属性/单位：质量 / kg
- 数量规则：该交换归属于闭合队列的量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ilcd-2010

##### 废物流

###### 弃置的 BOROFLOAT 33 固体边角料（`glass_offcuts_waste`）

记录作为废物弃置、单独收集的固体边角料净重及经核实的去向，包括转移至回收经营方的数量。

- 选定流：弃置的 BOROFLOAT 33 固体边角料
- 流属性/单位：质量 / kg
- 数量规则：该交换归属于闭合队列的量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ilcd-2010

###### 弃置的不合格 BOROFLOAT 33 工件（`glass_reject_waste`）

记录作为废物弃置的已加工工件净重及经核实的去向，并保留其加工尝试历史和处置键。

- 选定流：弃置的不合格 BOROFLOAT 33 工件
- 流属性/单位：质量 / kg
- 数量规则：该交换归属于闭合队列的量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ilcd-2010

###### 弃置的聚氨酯浸渍聚酯毛毡抛光垫（`spent_polyurethane_polyester_pad`）

此组成的已识别抛光垫退役且实际作为废物交接时采用。记录处理接收状态下去皮净质量、转移标识、接收方和有据可查的去向。可继续使用或仍留存的垫列入库存。依据实测废物状态核对附着的浆料以及垫材碎屑或附着层。已经分离并计入浆料、污泥或废水的物料保留在原出口，仅计一次。

- 选定流：弃置的聚氨酯浸渍聚酯毛毡抛光垫
- 流属性/单位：质量 / kg
- 数量规则：将单独称量且已外送处理的废抛光垫质量中归属匹配批组的份额（kg）除以该批组首次验收窗片的正计数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_polishing_pad`
- 来源：pureon-suba-x; jrc-ilcd-2010

###### 脱水后的硼硅玻璃抛光污泥（`polishing_sludge`）

脱水污泥外运处理时按转移状态记录净质量。玻璃衡算采用有成分及含水率证据支持的玻璃组分量。

- 选定流：脱水后的硼硅玻璃抛光污泥
- 流属性/单位：质量 / kg
- 数量规则：该交换归属于闭合队列的量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-flat-glass-1974

###### 送外部处理的硼硅玻璃加工废水（`wastewater_transfer`）

依据实测转移水量和有据可查的去向，记录实际交外部处理或排入污水管网的量。若槽车转移和管网输送同时存在，按各自独立物流拆行。

- 选定流：送外部处理的硼硅玻璃加工废水
- 流属性/单位：体积 / m3
- 数量规则：该交换归属于闭合队列的量除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-flat-glass-1974

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | shop_finishing | 优先拆分过程并使用工单直接记录。将可直接识别的准备、工具消耗、纠正、失败、检验和可归属待机追溯到引发它的工单。关联历史可证实因果关系时，将最终不合格件的负荷纳入具有合格交付的同一队列。单列独立零交付工单及其数量和处理，无每件强度数据。 | jrc-ilcd-2010 |
| a_shared | 电表、辅助设备和共享投入 | 识别共享区间内所有服务工单。采用同期实测的工单负载或有证据的物理驱动量，例如按匹配的运行时长及观测到的代表性电力需求归属。核对完整区间内直接计量、已分配、待机和未解决的数量。共享物料依实测库存和领用进行同类核对。费用和开票件数仅用于证实商业订单。 | jrc-ilcd-2010 |
| a_custody | 客户玻璃与收费服务 | 分别记录实物玻璃转移与服务产出，并保留追溯关联。单列工场购入投入、可归属损失和关联客户毛坯供应。客户综合模型对毛坯的上游负荷及服务负荷各计一次。 | unsd-cpc3-2025; jrc-ilcd-2010 |
| a_outlets | 固体和液体残余物 | 按记录的产权人、状态、去向和实际预期用途建模。废物链接外部处理，包括送交可能进行回收的接收方。仅有回收运送不足以证明有用产出或替代。在研究适用的多功能分配优先次序下，须先证实用途与被替代功能，才可作抵扣。 | epa-flat-glass-1974; jrc-ilcd-2010 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_gate | shop_finishing | 服务、实物产权及首次合格交还 | 已执行订单、发票及追溯台账 | 场址及工单、服务费用行和计费证据、客户库存或前序购入凭证键、产权条款、发料及收料者、玻璃牌号及来料状态、合规用途、毛坯和窗片键、受控检验修订版、测量记录引用、合格状态、授权、交接时间和收据 | 将工场明确合格的检验与授权交还关联到确切工件或受控子批、前置库存产权和已执行收费订单。核实放行覆盖范围，并追溯加工尝试、暂扣与换件 | item 和实际入账商业单位 | 每个订单、保管流转及处置 | 收料至交还，附关联计费结案 | 收料、固定工场以及归还客户控制的交接点 | Q 为闭合队列中首次验收且已交还的唯一件数 | 合同、客户库存证明、发票或付款、检验记录、放行及保管确认 |
| cp_glass | shop_finishing | 实物玻璃及在制品 | 称量、存料及处置台账 | 牌号、批次、单件或子批、实测总重和皮重、状态、秤、必要时的玻璃组分、投入、验收、未用、报废、转移和余存识别键 | 在可比状态下按可追溯净重称量。每次事件关联工单和处置状态。由证实的玻璃分数和含水率确定混合残余物中的玻璃质量 | kg，组分以 kg/kg 表示 | 每次流转及结库 | 期初库存、期内变化及匹配工单期末处置 | 工场及残余物存放点 | 先按同一纯玻璃基准核对，再按每参考流报告 | 秤的核查、称量记录、组分依据及签署的流转记录 |
| cp_power | shop_finishing | 设备及辅助负载电力 | 电表区间与工单事件日志 | 电表与支路识别键、读数或实测负载、时间戳、工单、准备、加工尝试、检验、辅助设备和重叠支路、共享使用者、待机和证据缺口 | 对齐设备和记录的运行区间与分表读数，或对齐实测负载及时间。识别实际使用的通风、泵与其他辅助负载并去重。仅将有依据的剩余量分配给全部实际用户 | 原始读数为 kWh 或 MJ，实测负载记录用 kW 与 h | 每段设备及电表区间 | 所有匹配作业区间，包括准备、纠正和共享辅助负载 | 工场电表、相关公用设备及供电支路 | 核对已追溯、已分配、待机及未归属区间后按每参考流报告 | 同步工单日志、电表层级图、电表核验、时间及实测负载依据与共享驱动记录 |
| cp_water_supplies | shop_finishing | 外部用水及可归属消耗品 | 水表、领用及库存台账 | 供水来源、水表及时间戳、用水体积、确切配方及批次、期初及期末库存、总领用、物料退还、实测回用、耗用工具及包装（如有） | 将新增自来水水表读数、领退用凭证与工单及共享使用者匹配。分别记录外部投入按供货状态的数量及实际退还量，单列场内循环和外购配方带入的水 | 水为 m3，其余为 kg 或特定投入记录的实物单位 | 每个计量区间、每次领用、退还及结库 | 全部匹配的工单与共享库存期间 | 工场供应接口及可归属存料点 | 每参考流 | 水表校准、采购和配方记录、库存核对及实测分配基准 |
| cp_polishing_pad | shop_finishing | 抛光垫实际领用、使用与独立废物交接 | 供应方规格、垫材追溯及废物台账 | 供应方、垫材型号及批次、材料规格、抛光垫或切分块标识、供应状态去皮质量、领料退库及期初期末状态、工单与设备使用区间、实测磨耗或有依据的使用驱动量、回用及退役事件、去皮转移质量及含水率或附着物、废物转移标识、接收方和处理证据 | 将规格及称量领料匹配至抛光垫或切分块标识、所有受益工单活动、库存状态和最终转移，保留未领用及尚可用库存。实测废物质量及其实际状态关联至一笔出场转移，并核对另行流转的液体或污泥。 | kg 及实测使用单位 | 每次领料、使用、复用、退库、退役及移交 | 实际抛光垫使用寿命及匹配的窗片验收批组，含有依据的结转与后续移交记录 | 工场仓库、抛光工位及首次废物移交点 | 每参考流 | 供应方型号规格、校准秤与皮重、垫材与设备及作业关联、分配对账、可核实接收或实际处理凭证 |
| cp_outlet | shop_finishing | 液体、玻璃及环境出口 | 废物转移、库存及监测台账 | 物流与相态、实测质量或体积、必要时的含水率与组分、产权人、存放地点、接收人及去向、排口、直接受纳介质、带时间信息的浓度、排放量及检出信息（实测时） | 将秤或表记录与保管及处理单据匹配。区分留存、循环、场外转移、纳管和直接环境排放。将具备依据的直接排放量与物流及区间匹配 | kg、m3 及实测监测单位 | 每次转移、结库或监测区间 | 匹配工场队列并说明覆盖缺口 | 工场废物管理及实际排口 | 每参考流，每笔数量只分配一次去向 | 转移及接收单、场址出口图、实测组分及监测依据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| k_count | finishing_service | Q 为匹配队列中唯一的首次合格验收和工场交还成对记录数。排除重复批准及未新增独立验收件的换件历史。当 Q = 0 时保留绝对负荷和处置，无强度数据。 | cp_order_gate | Q 及可计数件的追溯记录 | unsd-cpc3-2025; advanced-borofloat-windows |
| k_per_service | 所有清单行 | Q 大于零时，各交换归属量按本身实物单位除以 Q。服务产出为 1 item。除运算前核对共享与直接计量总量，显式保留未归属的量。 | Q; cp_glass; cp_power; cp_water_supplies; cp_polishing_pad; cp_outlet | 每参考流的各场址交换量 | jrc-ilcd-2010 |
| k_glass | 玻璃及残余物中可归属的玻璃 | 来料玻璃加期初玻璃库存，须在共同净玻璃基准下与验收件、未用件、不合格件的产权归还、其他存料归还、实际弃置、已记录排放中的玻璃以及期末库存相平衡。场内存放到处理的流转不得使弃置玻璃重复计量。超过有依据计量不确定性的差额作为待解。 | cp_glass; cp_outlet | 可追溯玻璃衡算及不确定性 | epa-flat-glass-1974; jrc-ilcd-2010 |
| k_pad | 抛光垫供应及退役废物 | 追踪每件新领用垫材或切分块的供应状态质量，排除未用存料和退库。专用量直接归属。共用垫材的质量乘以目标批组的已核实实物用量占垫材寿命期所有受益工单可比用量的比例，仅分配一次。采用实测磨耗或有理据的实物工作量驱动量。结转暂未分配的份额，在寿命和权属记录结清时核对总质量及份额。每件退役垫或切分块仅关联一次单独称量的废物转移。废垫质量以有证据的使用份额或另有证据的提前退役原因归属。记录经核实的留存物料，避免同一质量同时计入废垫和其他残余物流。对各项归属总量各应用一次 k_per_service。 | cp_polishing_pad; cp_water_supplies; cp_outlet; cp_order_gate | 可归属抛光垫供应质量及独立核实的废垫质量，另行披露待解量 | pureon-suba-x; jrc-ilcd-2010 |
| k_liquid | 新水、配方材料及液体出口 | 采用相同计量状态与相容的单一质量或体积基准核对新水和外购液体物料与可追溯的库存变化、留存、外送废水、实际排放和有证据的损耗。需换算质量和体积时，须采用有凭证的密度。内部循环仅进台账。实测直接排放按匹配的实测排放量积分各物质浓度，换算为相容的质量单位。 | cp_water_supplies; cp_outlet | 液体衡算、已确认的直接排放负荷和覆盖缺口 | epa-flat-glass-1974; jrc-ilcd-2010 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order | 适用性及 Q | 按各计数件或受控子批证实前置产权、已执行的单独收费、范围及控制修订版、收料时未完成状态、完整未镀膜光学元件身份及明确合格交还。 | 已执行协议、收费凭证、客户库存和工场收据、检验结论及关联放行记录 |
| dq_period | 匹配队列及负荷归属 | 将源记录期间及覆盖用户与闭合工单组匹配。透明结转期初与期末作业，分别记录实测和共享归属的量。 | 工单和电表日志、库存及设备记录、归属驱动因素与覆盖记录 |
| dq_material | 玻璃、水及耗材 | 按皮重和有依据的玻璃分数记录玻璃净量。分别记录新水、供货状态浆液、内部循环和实测领退用。查明重要物料衡算缺口。 | 实测净重、计量及库存凭证、校准、组分与衡算记录 |
| dq_outlet | 废物、转移及排放 | 利用实测或有证据的数据确认各重要路径及数量。区分有证据的不存在、低于检出限、合理估计及覆盖未解决。 | 场址图、计量及报告限、处理回执及有凭证的最终去向 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | 订单及物件 | 要求已执行的单列收费工单、前置并持续客户产权、明确的民用检视用途和所定义未镀膜光学元件的首次完成。仅描述供应方自有商品、普通玻璃加工、范围外作业或已完成及镀膜元件的证据不予采纳。 | unsd-cpc3-2025; unsd-cpc3-48311; advanced-custom-windows |
| v_denom | finishing_service | 核验关联产出为每项交付服务 1 item。归一化前 Q 必须为正数。将计数与明确合格验收及首次授权工场交还匹配，对其他工件处置去重核对。 | advanced-borofloat-windows; jrc-ilcd-2010 |
| v_evidence | 前景数量 | 对齐电量、投入及产出的期间、队列、单位及计量覆盖，包含辅助负载、结转、不合格和纠正。要求具备有依据的归属量及玻璃基准。标记未解决的物料数量或未匹配的可归属负荷。 | epa-flat-glass-1974; jrc-ilcd-2010 |
| v_outlet | 实际去向 | 要求记录路径、数量及相容单位。核实转移处理链接和直接释放的受纳介质。出口缺少支持或有影响重大的闭合差额时，清单视为不完整。 | epa-flat-glass-1974; jrc-ilcd-2010 |
| v_pad | 抛光垫供应及单独移交废物 | 核实实际垫材、可追溯型号及实测用量，核对全部用途的分配，并区分复用、存放和实际废物转移。新垫质量和最终废物转移各计一次，消除与浆料、污泥及废水的重叠。用途或去向缺少证据时保留待解。 | pureon-suba-x; jrc-ilcd-2010 |
| v_reuse | 原生流身份及比较 | 原生数据包复用前核实实际流类型、身份及相容属性与单位，包括独立的服务和实物窗片。仅在物件状态、边界、服务范围、队列、分配和去向覆盖等效时比较数据集。 | unsd-cpc3-2025; jrc-ilcd-2010 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 在客户产品模型中建模委托光学加工阶段，分别关联实际玻璃实物转移，并按实际边界链接公用工程及处理。 |
| allowed_use | 针对有证据的场址、路线、基材、用途、验收件队列及交还边界建立回顾性服务清单。 |
| excluded_use | 整个产品或检视系统清单、上游毛坯生产、下游运行、光学或工艺指标，以及未证明等效的不同场址、路线及验收边界的比较。 |
| required_metadata | 参考限定信息、可追溯的数据源键、日期和队列、场址边界、归属和结转、净数量及不确定性、单独关联的客户与处理记录。 |
| required_quality_disclosure | 披露缺失的原生流身份、场址量值、证据覆盖及未解决路径。公开证据未给出此确切订单与边界按验收件统计的代表性电、水、材料损失、排放或成品率数据。采用实际场址数据。 |
| update_trigger | 适用物件或材料、费用或产权、订单路线或工场、验收边界、证据覆盖范围、出口、分配或供应变更。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [联合国统计司 CPC 3.0 解释性说明，2025 年 6 月 30 日，第 473、481 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 部门产权及收费条件和 88748 子类。 |
| unsd-cpc3-48311 | official_guidance | [联合国统计司 CPC 3.0 子类 48311](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/48311) | 已完成光学加工的元件背景，区分未经光学加工的玻璃及排除的摄影设备类元件。 |
| unsd-isic4-2670 | official_guidance | [联合国统计司 ISIC 第 4 版 2670 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2670) | 光学制造活动背景。 |
| schott-borofloat-33 | handbook | [肖特 BOROFLOAT 33 概况](https://www.schott.com/-/media/project/onex/products/b/borofloat/downloads/borofloat33_gen_en_row_web_2020_02.pdf?rev=5b98f0ff5bcf4f6290ab6198d34b41a6) | 材料牌号与进料平板的区分。 |
| uqg-contract-polishing | extension_guidance | [UQG Optics 玻璃抛光与研磨服务](https://www.uqgoptics.com/glass-polishing-lapping/) | 报告的客户来料委托抛光与硼硅玻璃加工能力。 |
| uqg-optical-borosilicate | extension_guidance | [UQG Optics 硼硅玻璃光学窗片和板片](https://www.uqgoptics.com/catalogue/optical-windows/optical-glasses/borosilicate-windows-plates-optical/) | 经光学抛光制成的硼硅玻璃窗片类别。 |
| advanced-borofloat-windows | extension_guidance | [Advanced Optics BOROFLOAT 33 光学窗片](https://advancedoptics.com/borofloat-33-optical-windows.html) | 具体成品类别、客户来料加工能力和出货检验。 |
| advanced-custom-windows | extension_guidance | [Advanced Optics 定制光学窗片](https://www.advancedoptics.com/custom-optical-window.html) | 完整未镀膜窗片的独立物件身份及定制光学范围。 |
| pureon-ceria-slurry | extension_guidance | [Pureon AG ULTRA-SOL OPTIQ PRO 参展资料，2026 年 4 月 14 日](https://www.optatec-messe.de/en/Product-Innovations/13985-ultra-sol%25C2%25AE-optiq-pro--cerium-oxide-slurry/) | 适用于硼硅玻璃光学加工的商业投入示例，具体配方和使用情况由工单独立证实。 |
| pureon-suba-x | extension_guidance | [Pureon，SUBA X 技术数据表，2024 年 9 月 25 日，第 1 页](https://pureon.com/wp-content/uploads/2024/09/SUBA_X_datasheet_en_2024-09-25.pdf#page=1) | 精密玻璃抛光用聚氨酯浸渍聚酯毛毡抛光垫的实例。型号和适用性、用量、退役及接收去向由实际工单确定。 |
| epa-flat-glass-1974 | official_guidance | [美国环保署平板玻璃行业研制文件，1974 年 1 月](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=10004QJ7.TXT) | 玻璃加工和清洗产生的液体与固体去向的定性依据。路径、数量及处理须由场址证实。 |
| jrc-ilcd-2010 | official_guidance | [欧盟委员会联合研究中心 ILCD 手册详细指南，2010 年](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | 单元过程边界、拆分、分配与清单证据质量。 |
