---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.communication-equipment-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 使用客户自有套件在工场首次组装全新业余无线电台的收费服务

## 1. 范围与适用性

本规则适用于使用客户事先取得的实物套件，在工场首次完整组装一台全新、带机壳、独立且用于非广播用途的民用双向业余无线电台，并单独收取组装费。接收的套件尚未开始组装，机壳和其他主要部件均归客户所有。套件内由生产商预装的组件可以纳入。工场在作业期间临时保管实物，主要投入和组装成品始终归同一客户所有。服务产出须有整机符合约定且所有者实际收回并验收的记录。 [unsd-cpc3-notes, dx-kit-service, qrp-qmx-product]

CPC 3.0 的通信设备制造服务子类引用第 88 部门总注，本路径遵循其所有权和收费条件。ISIC Rev. 4 将完整移动通信设备归入第 2630 类，将电子元器件及组件的制造单归第 2610 类。CPC 3.0 第 47223 子类包括便携式无线电话机和无线电报发送设备，为符合条件的非广播双向无线电台提供货物分类背景。货物代码须按实际制品确认。本规则覆盖较窄的制造服务路径。 [unsd-cpc3-notes, unsd-isic4-2630, unsd-cpc3-radio-goods]

DX Repair 对客户提供的套件（包括 QRP Labs QMX 系列）提供组装报价，区分未开工与已开始组装的套件，并在客户取件或寄回前按约定范围核验成品。QRP Labs 区分实物套件和带机壳的成品，其预组装订单清单说明另有成品销售路径。公开条款支持商业路径与制品背景。研究须逐台核实事先取得套件、连续所有权、单独支付的组装费、整机符合约定、接收方验收以及实际收到成品的证据。 [dx-kit-service, qrp-qmx-product, qrp-assembled-orders]

排除套件或成品销售及主要部件或成品由服务商转移所有权的安排，包括供应与制造捆绑的交易。排除已部分组装套件的补做、旧机修理或升级、单独的电路板或附件制造、独立检验、探测或隐蔽设备、广播设备以及安装和网络集成。核算仅使用回顾性的实物和环境记录。附带配置、固件、软件、通信活动、用户操作和技术性能在研究范围之外。对组合工单，仅使用可独立归属且费用单独有据的实体作业。 [unsd-cpc3-notes, unsd-isic4-2630, dx-kit-service, qrp-assembled-orders]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.communication-equipment-manufacturing-services |
| classification_refs | CPC 3.0 通信设备制造服务，清单文件载明较窄范围。 |
| covered_products | 使用同一所有者事先取得、尚未开工的实物套件，首次在工场完整组装一台全新、带机壳、独立的非广播民用双向业余无线电台，并单独收费。 |
| excluded_products | 套件或成品销售、服务商持有主要材料或整机所有权的组装，单独制造的电路板及附件、部分组装套件的补做、修理、探测或隐蔽设备、广播设备、安装和附带配置。 |
| representative_product | 一台新组装的带机壳业余无线电台首次整机符合约定，并实际交还同一所有者且获验收的工场组装服务。 |
| production_route | 获授权的实物接收、在申报工场首次实体组装、整机符合约定并关闭暂停事项、包装、出场交接并核实所有者实际收到且验收。 |
| market_state | 完整新制品在客户连续持有所有权的条件下首次实际交还并验收，且单列组装费已支付。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 用所有者事先取得、尚未开工的套件，在工场首次完整组装一台全新带机壳的民用双向业余无线电台。 |
| How much | 同一所有者或其授权接收方首次验收且实际收到一台可唯一识别的完整电台所对应的一项服务交付。 |
| How well | 工场确认整机首次符合约定的实体工作范围并关闭暂停事项。将该整机和工单与同一所有者签署或认证的验收及收件记录核对。 |
| How long or cycle | 自留档的实物接收入场至首次实际交还并验收。计入交还前可归属的重复作业，回顾性计数前核实单列费用已支付。 |
| reference_flow_link | radio_assembly_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 新业余无线电台首次工场组装收费服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 工单及套件至整机的追踪标识; 套件系列和来料状态; 实物制品及机壳边界; 事先取得套件和持续归客户所有; 单列且已支付的组装费; 符合约定及关闭凭证; 所有者实际收件并验收及日期; 结案批次的场址和时段; 重叠及计量覆盖; 残余物去向。 |

服务计数和实物托管交接采用同一工单及制品标识。实物交接按净质量计入附随的托管平衡账。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| delivered_count | radio_assembly_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 核实整机符合约定、实际交还并验收和单列费用支付后，每个唯一的整机与工单组合计一次。单独的发票、待取货通知、运单标签或承运扫描记录均不足以证明交付。 |
| physical_mass | 套件实物部件、交还的电台、包装和材料去向 | 质量 | kg | 使用已校准的秤记录净量。直接称量不可行时使用经核实的单品质量记录。保留皮重、实物状态和不确定性。电台质量排除运输包装，并核对其实际包含的部件。 |
| bench_energy | grid_electricity_in | 能量 | kWh, MJ | 保留实际电表增量和归属时段。需要以 MJ 表示时，仅进行一次 1 kWh = 3.6 MJ 的换算。 |
| cohort_normalization | 可归属的交换 | 申报的行属性 | 申报的行单位 | 以同一场址、路径及结案批次的正数验收服务件数归一化各项实测交换总量。参考流以一项服务计。保留各分子的原始计量单位和基准。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 将已标识且已事先取得、尚未开工的实物套件及客户自有机壳接收入申报工场，核对接收记录及约定的单列组装费。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | 客户持续持有所有权的全新、带机壳、非广播民用双向业余无线电台首次收费完整组装，以核实实际交还并验收为终点。 |
| recursive_input_rule | 将重复作业、更换的客户部件和跨期作业连接至原始工单及最终去向。每项实物交换只归属一次。交还后的服务使用其自身的边界。 |
| upstream_dataset_requirement | 将实际客户套件材料及相关损耗列在托管账内。关联的电台研究只核算一次其上游制造和外部物流。服务账只计一次消耗的服务商投入品上游负荷及可归属的残余物处理。 |
| disclosure | 披露场址、路径、来料状态、所有权、已付费用、收件验收、实体工作范围、分配及计量覆盖、不确定性、未闭合的平衡及残余物实际去向。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_intake | radio_assembly | 在同一工单内核实客户事先取得套件且持续持有主要部件与成品的所有权，并确认单列组装报价的范围和金额及入场托管。纳入可归属的去包装、实体组装、整机符合约定的留档、交还前返工和工场交接准备。 | unsd-cpc3-notes, dx-kit-service, qrp-qmx-product |
| b_conformance | radio_assembly | 保留约定实体范围、注明日期的符合性结论、暂停事项、纠正作业链接和可独立识别的实体活动的实测资源记录。作业混合或与排除项重叠时，须以记录分隔，重大未分隔时段使覆盖不完整。 | dx-kit-service, ghg-product-standard |
| b_handoff | radio_assembly_service | 核对首次整机符合约定、无条件验收和实际交还至同一所有者或其授权接收方。对邮寄件按需分别核实收件与验收。纳入工场包装和出场交接处理。排除工场之外的收发运输。付款佐证资格，交接日期依据实际交接记录。 | unsd-cpc3-notes, dx-kit-service |
| b_material_fate | radio_assembly | 将各已记录物项跟踪至装入、留存、交还或获准废弃，未闭合时说明差异。核对实际接收方，并单独佐证处理方式。处理方式未知时记录覆盖缺口。排除已验收电台的后续使用、服务及寿命终止。 | unsd-cpc3-notes, ghg-product-standard |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| radio_assembly | 客户自有业余无线电台套件的首次工场组装 | required | 同一工单可追溯未开始组装的所有者套件、独立付费的实体范围、首次整机符合约定以及经核实的实际交还和验收。 | foreground | radio_assembly_service |

### 过程：客户自有业余无线电台套件的首次工场组装（`radio_assembly`）

分别维护客户托管实物和可归属的服务负荷账。按接收时可识别的实物记录。已核实的质量包含集成零件时，避免另计这些零件。条件性流卡规定具体交换类型，仅在发生且身份均有证据时使用。实际出现的其他部件、消耗品、包装材料、能源、残余物或已直接观察的基本流排放须逐项记录。缺失读数或无法识别的流属于覆盖缺口。公开资料未提供可迁移的质量、工位用电、产出率、消耗品、排放或分配范围。

#### 输入

##### 产品流

###### 客户自有业余无线电台主电路板总成 (`kit_board_in`)

按来料状态记录主电路板总成。生产商已集成的零件计入本卡质量。

- 选定流：客户自有业余无线电台主电路板总成
- 流属性/单位：质量 / kg
- 数量规则：以 N 除实测可归属的批次总量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：qrp-qmx-product

###### 客户自有铝制电台机壳 (`kit_enclosure_in`)

记录实际机壳标识、净质量及来料边界。实物不同的机壳应另列。

- 选定流：客户自有铝制电台机壳
- 流属性/单位：质量 / kg
- 数量规则：以 N 除实测可归属的批次总量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：qrp-qmx-product

###### 客户自有钢制机螺钉 (`kit_steel_screw_in`)

单独交付且材质核实为钢时记录。已计入其他来料质量的螺钉不另计。

- 选定流：客户自有钢制机螺钉
- 流属性/单位：质量 / kg
- 数量规则：以 N 除实测可归属的批次总量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：dx-kit-service, qrp-qmx-product

###### 客户自有瓦楞纸板箱 (`owner_box_in`)

实际收到该包装时记录。按同一纸箱标识追踪复用、交还、留存或实际废弃。

- 选定流：客户自有瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：以 N 除实测可归属的批次总量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-product-standard

###### 外购电网电力 (`grid_electricity_in`)

记录实体作业、可归属的符合性工作及有据的出场准备消耗的外购电网电量。保留供电市场、电表时段及已核实的共用负荷份额。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：以 N 除实测可归属的批次总量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-product-standard

###### 锡银铜焊料合金 (`shop_solder_in`)

经核实实际为单独供货合金时，按净耗用量记录，分列未用退库和废弃。药芯焊丝或其他实际整体焊料按已核实的供应形态单独列项，并计入其配入助焊剂一次。预装电路板中的原有焊料和残余助焊剂归在来料内。

- 选定流：锡银铜焊料合金
- 流属性/单位：质量 / kg
- 数量规则：以 N 除实测可归属的批次总量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：dx-kit-service, ghg-product-standard

###### 单独领用的手工焊接助焊剂 (`bench_flux_in`)

只在本工场组装或合格纠正中实际施用时，计入经核实批号、形态和数量的独立助焊剂。焊丝或其他已核实整体焊料中的配入助焊剂随供应产品计一次。

- 选定流：单独领用的手工焊接助焊剂
- 流属性/单位：质量 / kg
- 数量规则：同一结案批次的可归属实测净质量除以正值 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：rosin-solder-primary-aldehyde-experiment, ghg-product-standard

###### 服务商供应的全新瓦楞纸板箱 (`shop_box_in`)

为合格工单领用新纸箱时计一次，并核对包装交接、库存或已有凭证的损耗。

- 选定流：服务商供应的全新瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：以 N 除实测可归属的批次总量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-product-standard

#### 输出

##### 产品流

###### 新业余无线电台首次工场组装收费服务 (`radio_assembly_service`)

按已核实单列费用支付、整机符合约定且实际交还并获验收的合格工单与整机组合，计一项服务。

- 选定流：新业余无线电台首次工场组装收费服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-notes, dx-kit-service
- 数量范围：参考产出定义值
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：item
  - 基准：每参考流
  - 基准类型：过程产出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：unsd-cpc3-notes, dx-kit-service

###### 首次验收合格的带机壳业余无线电台 (`accepted_radio_out`)

将组装电台记为客户实物托管交接，核实其标识及扣除可分离运输包装后的净质量。

- 选定流：首次验收合格的带机壳业余无线电台
- 流属性/单位：质量 / kg
- 数量规则：以 N 除实测可归属的批次总量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-notes, dx-kit-service, qrp-qmx-product

###### 交还所有者的拒收业余无线电台主电路板总成 (`rejected_board_return`)

对实际交还且可识别的被拒收主电路板总成记录净质量和确认的收件方，并保留工单去向及客户所有权。

- 选定流：交还所有者的拒收业余无线电台主电路板总成
- 流属性/单位：质量 / kg
- 数量规则：以 N 除实测可归属的批次总量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-product-standard

###### 复用的客户自有瓦楞纸板箱 (`owner_box_out`)

以有据交还及原纸箱标识记录复用，并在托管账中披露。

- 选定流：复用的客户自有瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：以 N 除实测可归属的批次总量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-product-standard

###### 随电台交出的服务商瓦楞纸板箱 (`shop_box_out`)

按标识在包装平衡账登记纸箱。其生产负荷在所消耗的服务商投入品中计一次。

- 选定流：随电台交出的服务商瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：以 N 除实测可归属的批次总量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-product-standard

##### 废物流

###### 废弃业余无线电台主电路板总成 (`rejected_board_waste`)

仅纳入单独识别、获准废弃的主电路板总成，留存质量、交接及实际去向。处理负荷只计入责任研究账一次。

- 选定流：废弃业余无线电台主电路板总成
- 流属性/单位：质量 / kg
- 数量规则：以 N 除实测可归属的批次总量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-product-standard

###### 废弃瓦楞纸板箱 (`corrugated_box_waste`)

纸箱实际废弃且去向有据时纳入，并核对包装平衡及纸箱来源。

- 选定流：废弃瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：以 N 除实测可归属的批次总量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-product-standard

###### 废弃锡银铜焊料残余物 (`spent_solder_waste`)

仅计入已表征、单独收集且有实测质量和实际去向的锡银铜焊料残余。板件总成上仍附着的焊料和残余随实际废弃或退回总成记录。

- 选定流：废弃锡银铜焊料残余物
- 流属性/单位：质量 / kg
- 数量规则：以 N 除实测可归属的批次总量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-product-standard

###### 单独移除并送处理的手工焊接烟气残余物 (`captured_hand_solder_residue_waste`)

仅在实际移除并称量的抽排设备沉积物或冷凝物送交处理时采用。各实际物态和去向分列，并与烙铁头焊料残余及处于最终处置状态的电路板总成区分。

- 选定流：单独移除并送处理的手工焊接烟气残余物
- 流属性/单位：质量 / kg
- 数量规则：同一结案批次的可归属实测净质量除以正值 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：dguv-solder-fume-capture

###### 送处理的手工焊接废过滤介质 (`spent_hand_solder_filter_waste`)

计入实际移除且单独移交的过滤介质或相当捕集材料的实测质量。仍附在该介质上的捕集物纳入同一实测废物量。

- 选定流：送处理的手工焊接废过滤介质
- 流属性/单位：质量 / kg
- 数量规则：同一结案批次的可归属实测净质量除以正值 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：dguv-solder-fume-capture

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | radio_assembly | 分配前先按工单和电表区间拆分。直接归属实测的工单专用实体作业、可归属的符合性工作、消耗品及残余物处理。仅在观测负荷状态具有可比性且有记录支持时，剩余的共用实测物理负荷才按工位占用时间分配。否则采用其他可量测的因果依据，或将份额标为未确定。将已归属、范围外和未确定份额与实测总量核对。 | ghg-product-standard |
| a_custody | radio_assembly | 收费服务是唯一参考产品。所有者的成品、未装入的物品和可复用包装按托管交接追踪。不得对这些交接分摊营业收入或共产品负荷，亦不得给予避免生产抵扣。按实际责任和去向只核算一次残余物处理。 | unsd-cpc3-notes, ghg-product-standard |
| a_repeats | radio_assembly | 将交还前可归属的重复和纠正作业计入原工单。最终未交付且已结案的尝试，若符合来料范围、所有权及单独下单条件，其资源和残余物计入匹配批次。即使费用免除或退还，其交付件数仍为零。未结作业及其累计清单结转至后续批次。其他路径单列。 | dx-kit-service, ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_gate | radio_assembly | 工单资格和已交付服务计数 | 工单、所有权、付款和收件验收台账 | 工单与单件标识、套件标识及事先购买、套件与整机的所有者和所有权证据、接收状态及日期、符合性及暂停事项、单列组装收费及付款证据、工场放行、实际收件、验收及接收方 | 将事先取得和所有权证据与已标识的接收和交出实物核对。将约定范围及已付费用与注明日期并经认证的交接和验收记录核对。 | item | 每次接收、状态变化及最终去向 | 报告窗口及全部相关的前期事件或可靠的后续佐证 | 一个申报工场、申报的可比套件范围和有证据的接收方 | 整机首次符合约定后，将已完成工单归至实际收件和验收二者较晚的日期。记录并核对最终未交付日期、未结工单和转入其他路径的工单。已收件并验收但付款尚未核实的整机列为待确认，保留收件及验收日期供后续核对。 | 同一工单的购买及所有权文件、已付发票或结算、注明日期的符合性放行、提货凭证或送达证明、所有者验收及所需授权 |
| cp_scope | radio_assembly | 实体作业覆盖和重复作业 | 工单和工位事件台账 | 工位、套件或整机标识、实体范围、事件时间和状态、符合性结论、暂停及纠正标识、重叠和电表时段 | 将每项历史事件关联工单及实测覆盖时段。仅记录符合性结论，并将纠正作业链接至原工单。核查与排除项的重叠。 | h, item | 每个已记录的工位作业时段、暂停及关闭 | 与结案批次关联的全部事件，含跨期事件 | 申报工场的工位 | 每个有据的实体时段归属一次。披露重要且未解决的共用范围或与排除项的重叠。 | 经授权的事件台账、时间戳、匹配的关闭记录、重叠及覆盖审核 |
| cp_hand_solder | radio_assembly | 手工焊接耗材、抽排及终端排放 | 工位、工单、实际耗材和监测记录 | 套件及工单、活动焊接及纠正时段、焊料成分和供应形态、独立助焊剂及批号、称量领退及存量、预装板和留存焊料、整板拒收或退回、单独残余、抽排状态和过滤、内循环及净外排路径、室外排口或逸散覆盖、化学基准、浓度及配对风量和检出限 | 将可归属的实物手工焊接和纠正事件与耗用、实际治理及终端去向配对。核查提取含污空气是否室内回流、被捕集或实际外排。 | kg、h、mg/m3、m3 | 每个实际工位时段、捕集转移及有代表性的监测期间 | 匹配结案工单及有据的失败尝试或返工 | 门内手工焊接工位及其可追溯抽排和实际外部出口 | 分开追踪实际物料、处理及各经验证的终端污染物质量 | 作业、批次及耗用记录、源图和覆盖、控制状态、废物接收和取样凭证 |
| cp_material | radio_assembly | 套件投入、部件、完整电台、拒收品和材料去向 | 客户托管、工场库存、称量及去向台账 | 工单和部件标识、所有者、集成物项、期初期末持有量、收货量及领用量、净质量和皮重、使用和未用库存、装入部件、转移、损失、实际废物接收方及处理 | 追踪已标识材料的接收、在制和去向。用经校准的秤测量净质量，或使用可追溯的单品质量证据。核实送交处理材料的接收方与责任。 | kg, item | 每次接收、库存变化、装入或向外转移 | 批次期初持有量至结案，另含处理佐证 | 工场存放区和有证据的首个接收方或处理设施 | 分别平衡客户托管实物与服务商材料。将已验收电台的净质量与装入的客户部件及留在整机中的服务商材料交叉核对。 | 匹配的清点、秤具检查、所有权及托管凭证、处理和授权处置记录 |
| cp_packaging | radio_assembly | 包装接收、领用、复用及废弃 | 包装库存、称量及交接台账 | 容器和材料标识、所有者或供应商、来料状态、净质量、领用、退库、交接、复用、废弃和实际接收方 | 将实际包装用途、来源及净量与工单匹配，再记录其交接或处置。分列不同包装材料，嵌套物项质量不重复。 | kg | 每次接收、领用包装及确认其去向 | 同一结案批次，留存包装库存跨期核对 | 工场接收、存放及出场区 | 按已识别的材料和所有者，将接收和期初库存与交接、实际损失或处置以及期末库存核对。 | 皮重台账、库存平衡、退回或接收凭证 |
| cp_meter | radio_assembly | 可归属的工场用电 | 电表及工位时段记录 | 供电区域和电压、电表覆盖边界和标识、校准、时钟、起止读数、工单和负荷状态、已单独计量的支路、共用负荷及重叠 | 用经核对的工单或支路电表读取可归属净增量，并与作业事件台账关联。按因果关系分配前，从共用总量中扣除核实的分表重叠部分。 | kWh, h | 每个可归属的时段及供电核对周期 | 结案批次的实体作业全记录，含前期作业 | 申报工场及电表的有据覆盖范围 | 汇总可归属的直接增量和剩余实测负荷中有依据的份额。将包括范围外和未确定份额在内的各部分与计量边界总量对账。 | 原始读数、设备或校准检查、匹配的时段、供电量核对及不确定性记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_closed_services | radio_assembly_service | N 为去重后的合格工单和完整整机组合数，须核实付款、首次整机符合约定以及实际交还并验收，并归至申报场址、路径和结案时段。符合路径但未交付的尝试按同一时段内最终结案归属。保留这些已结案工单的全部前期可归属作业。未结工单及其负荷保留在结转台账。 | cp_gate, cp_scope | 以 item 计的 N 及已核对的匹配工单批次 | unsd-cpc3-notes, dx-kit-service |
| normalize_exchange | 所有清单行 | 将匹配结案批次的各适用实测交换分子除以 N。交换总量和服务件数须采用相同的已结案合格工单及相应历史记录。N 为零或重要边界仍未解决时，保留实测绝对量，不发布归一化数据集。 | cp_gate, cp_scope, cp_material, cp_packaging, cp_meter, cp_hand_solder, reconcile_hand_solder_fates, N | 每参考流的交换数量 | ghg-product-standard |
| reconcile_material | radio_assembly | 按材料及所有者，将期初持有量加收货量与装入或转移、实际废物或损失及期末持有量核对。对已验收电台，将实测净质量与装入的客户部件和留在电台中的服务商材料总质量相核对。集成或嵌套物项仅按有据的核算层级核对。调查超出所述合成不确定性的差异。 | cp_material, cp_packaging | 分列的托管、工场材料、电台及包装平衡和已解释的差异 | ghg-product-standard |
| reconcile_hand_solder_fates | 实际手工焊接与终端排放 | 按实际供应形态以期初库存、领用、未用退回及期末库存核对净用量，按相容基础分列焊点留存、完整退回或废弃板件、独立焊料残余、滤材承载物、实际移除的沉积及已证实的终端排放。抽排内循环保留为内部路径，未脱离滤材的捕集物随同一废物转移。核查室内回流是否经另有凭证的外部通风路径外排。仅用有实际证据的在范围内焊接事件、真实配方及捕集状态。采用代表性的室外出口物种排放质量，或以同条件和时段的浓度乘净排放体积换算为 kg。估算须适用于该工艺、焊料及助焊体系、活动量及控制覆盖。用工作场所浓度、以甲醛计的合计、实验室鉴定、合金或配方成分无法推断任一物种的室外质量。只将经独立核实的具体物种和化学或粒径基准列为独立基本流。保留检出限、未覆盖和未闭合差额。 | cp_hand_solder, cp_scope, cp_material | 焊接时段、原始耗用、互斥去向及经核实的终端物种质量 | rosin-solder-primary-aldehyde-experiment, niosh-rosin-solder, dguv-solder-fume-capture |
| attribute_electricity | grid_electricity_in | 汇总工单直接实测增量与独立计量的剩余物理负荷中因果归属的份额。使用互不重复的电表时段或支路，核对范围内、排除和未确定的全部份额。除以 N，保留 kWh 或使用规定系数一次换算为 MJ。 | cp_meter, cp_scope, N | 每项已交付服务的可归属用电量及对账 | ghg-product-standard |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_joint_gate | 同一工单和制品 | 将事先取得且未开工的套件与完整新电台、连续客户所有权、已付组装费、符合性记录、实际交还验收及同一所有者的收件记录关联。 | cp_gate，工单及购买或所有权记录、已付收费明细、符合性关闭及经认证的交接 |
| dq_interval | 用电和实体作业 | 记录计量边界、校准、时间戳、匹配的作业记录、覆盖和因果份额。明确标出无法分隔的实体作业与排除项。 | cp_scope、cp_meter，原始读数、重叠及计量平衡核对 |
| dq_mass_fate | 部件、包装、整机及残余物 | 记录皮重和质量来源，按同一实物状态和范围核对平衡，保留实际接收方及处理凭证。分别标明未知量、未确定路径和经证实确未发生的项。 | cp_material、cp_packaging，库存、质量及去向记录 |
| dq_representative | 数据集解释 | 申报场址、时段、可比套件总体和合格结案工单，包括失败和结转数量。披露排除项、数据缺口、电表和质量以及共用份额归属的不确定性，并在缺口可能改变结论时报告敏感性。 | 结案批次台账、电表及称量检查、归属与不确定性审核 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_category | radio_assembly | 核查来料套件是否已事先取得且未开工、成品是否为带机壳的独立非广播民用双向业余无线电台，以及同一客户是否持续持有主要投入和完整成品的所有权。标记捆绑货物交易，以及对已开工套件或既有电台的作业。 | unsd-cpc3-notes, unsd-isic4-2630, dx-kit-service |
| v_delivery | radio_assembly_service | 核对已付单列费用、带日期的整机符合性、无条件验收及实际收件证据中的整机标识和工单标识并去重。核查授权和暂停事项关闭。未解决、失败、有条件、重复或未结的事件均不计交付。归一化数据集须 N 大于零。 | unsd-cpc3-notes, dx-kit-service |
| v_cohort | radio_assembly | 确认分子与分母采用同一场址、申报路径和结案时段。核查已纳入符合路径的失败作业及相关记录，并核实结转没有重复。标记电表重叠、无依据的因果份额及影响结果的未分隔范围。 | ghg-product-standard |
| v_material | radio_assembly | 核查嵌套物项质量重复、材料或包装去向不明、废物去向未核实以及上游投入或实际处理重复归属。按所述不确定性核对材料平衡，识别重要且未解释的差异。 | unsd-cpc3-notes, ghg-product-standard |
| v_exchange | radio_assembly | 对拟链接数据集要求流已确认身份且原生属性及单位兼容。披露未解决的链接覆盖，并将受重大绑定或测量缺口影响的覆盖标为不完整。实物电台流或通用硬件流不能表示收费服务身份。 | ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 按首次实际交还并验收的一台电台计的工场服务单元过程，附单列实物托管账。 |
| downstream_use | 按匹配的套件和边界链接到单独定义的电台实物模型一次。套件实际制造和工场以外的物流计入该实物模型。 |
| allowed_use | 对可比套件范围、工场路径、同一所有者连续持有产权且已确认验收和实际交还的实体生产，在归属和覆盖有据时用于核算。 |
| excluded_use | 自营货物、范围不明的组装、混合范围外活动、产品全生命周期或性能比较、技术操作指导及后续修理、使用或处置。 |
| required_metadata | 场址和时段、套件及整机标识、所有权、单列已付费用、符合性、实际收件及验收、匹配批次、测量、残余物与包装状态、排除的外部物流及所有未解决的链接。 |
| required_quality_disclosure | 披露批次的期初和结案情况、符合路径的失败、未结及排除的工单、计量和托管覆盖、不确定性、分配敏感性以及剩余的材料或去向缺口。 |
| update_trigger | 套件或主要部件的边界、所有权或收费条款、验收边界、作业或计量分隔、留在整机内的投入或实测材料去向有变化，且影响适用性或代表性。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 《产品总分类 3.0 版解释性说明》印刷第 473 和 481 页，支撑第 88 部门的所有权和已付费用基础及通信设备制造服务的参照关系。 |
| unsd-isic4-2630 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2630 | ISIC Rev. 4 第 2630 类，提供整机通信设备的分类背景并排除单独的电子元器件及组件制造。 |
| unsd-cpc3-radio-goods | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/47223 | 符合条件的双向无线电话或无线电报设备的货物分类背景。 |
| dx-kit-service | extension_guidance | https://dxrepair.com/kit-assembly/ | 独立服务商客户自备套件组装的实际业务条款，支持套件状态筛查、独立工作报价、整机检验及安排交还。 |
| qrp-qmx-product | extension_guidance | https://qrp-labs.com/qmx/ | 制造商区分实物套件和带机壳完整成品的证据，支持可另购机壳和未开工套件含有出厂预装部件。 |
| qrp-assembled-orders | extension_guidance | https://www.qrp-labs.com/qcxmini/assembled.html | 制造商组装成品订单的佐证，提供与客户连续持有所有权的服务分开的商业背景。 |
| rosin-solder-primary-aldehyde-experiment | literature | https://pubmed.ncbi.nlm.nih.gov/10772621/ | Smith 等（2000 年），松香芯焊料及液态松香助焊剂的加热实验。仅说明有条件产生气态物种，空白、配方和场址排放须各自核实。 |
| niosh-rosin-solder | official_guidance | https://www.cdc.gov/niosh/npg/npgd0547.html | 具体焊料决定松香热解物。职业报告的“以甲醛计”不代表甲醛排放质量。 |
| dguv-solder-fume-capture | literature | https://www.dguv.de/ifa/forschung/projektverzeichnis/bia_3060-2.jsp | BIA 3060 标准化手工焊接工位实验区分捕集、气态与粒态过滤、设备性能及覆盖。无现场装置或排放率的默认值。 |
| ghg-product-standard | standard | https://ghgprotocol.org/product-standard | 《产品生命周期核算与报告标准》为边界、实测清单、物理归属、分配和不确定性提供一般依据。 |
