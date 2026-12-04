---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.wiring-device-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 新制无源电气布线接线盒代装服务

计入服务数量前，须用同一订单核验新制实物、已付费的工厂装配服务及其所有权链。

## 1. 范围与适用性

本规则适用于新制、完整、独立的无源接线盒的首次工厂装配，额定电压不超过 1,000 V，用于普通电气布线中连接现场导线。出厂交接时盒体和盒盖齐全，按约定配置装有无源端子，达到订单规定的成品验收条件，后续可接入现场导线。客户供给并预先拥有全新的主要盒体、盒盖和全部主要端子，在装配期间和成品首次实物交还前持续持有其所有权。装配方可供给已识别的辅件和耗材。应以同一订单、版本及批组证明单独付费加工，并关联首次工厂验收与实物交还记录。加工费可在实物交接后结算。

联合国统计司 CPC 3.0 子类 88755 和第 88 大类说明为服务归类提供依据。ISIC Rev. 4 第 2733 类明确涵盖电气布线接线盒，并将电子元器件型连接器排除在外。本规则采用范围更窄的完整装配路线。排除空盒或通用外壳、零件单独制造或表面处理、不完整套件、开关或插座制造、电子连接器、仪表电子设备、开关或保护装置、柜体及控制或配电成套装置、自营成品销售、工程设计、现场安装、改造、维修和后续使用。仅当实物记录确认成品用于电路连接且额定电压满足上述限制时，可依据 CPC 3.0 的 46212 和 HS 85.36 识别交还实物。客户购买的加工服务依其自身范围归类。（`unsd-cpc3-wiring-service-2025`、`unsd-isic4-wiring-devices`、`unsd-cpc3-connection-apparatus`、`wco-hs2022-ch85`）

The Enclosure Company 提供客户来盒装配报价，确认可接收客户无偿供给的部件，并说明可交付已在工厂完成接线、可接入现场导线并经过约定出厂检查的完整接线盒。Pro Panel Build 独立提供报价，接受客户供料，安排工厂检查及交付文件，可承接仅一只接线盒的订单。以上商业供给说明该路线可实施。具体订单的所有权、实付费用、实物交接和数量仍须核验。（`enclosure-company-assembly`、`pro-panel-build-workflow`）

纽克斯发行人文件记载了 2018 年单独计价的接线盒委外加工，并注明加工方采购辅料。文件没有核实准确结构、主要部件和成品所有权或实际放行。蓝海华腾发行人文件列示了箱体和接线盒合计加工费，并说明超出合同约定的物料损耗可从加工费中扣除。合计记录未明确具体实物及同一订单的所有权和交接。两份文件均无法提供场址可归属清单量或可迁移的环境数据范围。（`nux-outsourcing-prospectus`、`vandt-outsourcing-prospectus`）

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.wiring-device-manufacturing-services |
| classification_refs | CPC 3.0 88755，范围缩小至完整无源电气布线接线盒的首次工厂付费装配 |
| covered_products | 用客户所有的备妥盒体、盒盖及主要端子首次工厂装配成额定电压不超过 1,000 V 的新制独立无源接线盒 |
| excluded_products | 空盒或通用外壳、不完整套件、自营成品销售、电子元器件、仪表电子设备、柜体、开关、保护及配电设备、安装和维修 |
| representative_product | 由指定盒体、盒盖及已就位的无源接线端子构成的新制接线盒，按订单物料清单验收，可在后续接入现场导线 |
| production_route | 签收客户物料、装配、放行前必要返工、出厂检查、首次验收及实物交还 |
| market_state | 单独付费的工厂服务及完整客户所有实物的交还 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一只客户所有的新制无源接线盒的首次验收合格工厂装配 |
| How much | 一项完成的装配服务 |
| How well | 已识别的盒体版本完整，可在后续接入现场导线，并有通过约定完整性、工艺质量及适用出厂检查的记录。 |
| How long or cycle | 匹配批组内，从场址签收客户物料至首次验收合格并实物交还的一个工厂服务周期 |
| reference_flow_link | `junction_box_assembly_service_out` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 新制无源电气布线接线盒代装服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 客户、装配方和合同引用; 领用部件至成品交还的所有权; 单列加工费及付款凭证; 场址与时段; 统一的订单和批组标识; 实物用途和额定电压; 盒体和盒盖标识; 端子标识和分版本数量; 图纸与物料清单版本; 工厂检查和验收记录; 首次放行与交还凭证; 返工和残余物责任 |

每一只唯一验收并交还的接线盒对应一项服务。实物接线盒在所有人的保管台账独立记录。质量、端接点、工时、发票和重复检查均不增加服务数量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_first_handback` | 服务产出及实物交还 | 物品数量 | item | 根据序列号或互不重叠的受控批量，统计首次验收且实物交还的完整接线盒。返工合格品在首次合格交还时计一次。 |
| `reconcile_parts_and_mass` | 部件与物料去向 | 按交换选用物品数量或质量 | item, kg | 按实体件和部件版本计数，另将端接位置数作为限定信息。使用经校准的称重结果扣除皮重，或使用同版本且覆盖范围和不确定性可追溯的样本。 |
| `convert_electricity` | 电力 | 能量 | kWh, MJ | 保留电表读数区间和原始单位。同一电量以 MJ 报告时使用 1 kWh = 3.6 MJ。加总前核对上下级仪表。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 装配场址按符合条件的订单及物料清单签收新制且可识别的客户自有盒体、盒盖和端子库存 |
| starting_condition_role | 备妥的主要部件实际进入场址，开始跟踪场址活动 |
| product_classification_scope | 在适用额定电压内，针对完整客户自有无源布线接线盒的首次工厂付费装配，以工厂实物交还为界 |
| recursive_input_rule | 向源批次追溯领用、隔离、再领用及返工，抵销场址内部流转，保留发生的外部交接。 |
| upstream_dataset_requirement | 实际场址公用工程、服务商提供的边界内辅件及可归属处理各关联一次。客户产品系统关联主要部件制造、单列运输和后续阶段，为匹配订单计入一次本服务。 |
| disclosure | 记录合同所有权及付费证据、场址、配置及批组、交接界点、仪表与库存边界、实测和分配、包装所有权及去向、返工、残余物和数据缺口。 |

### 合同、场址与交接

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_cohort` | 场址服务及清单 | 识别装配场址、产品配置及版本。以关联订单及明确的期初、期末截止时间确定匹配批组，用于服务交付、客户财物及资源归属。 | `ilcd-lca-guide-2010` |
| `boundary_title_and_payment` | 订单准入 | 核验客户供给的主要盒体、盒盖和端子在进场前即归客户，并在装配和成品实物交还前持续由客户持有所有权。把单独约定且已付的加工费与订单和放行数量关联。指定供应商、客户自有工装及成品合并定价均不足以证明适用性。 | `unsd-cpc3-wiring-service-2025`, `nux-outsourcing-prospectus`, `vandt-outsourcing-prospectus` |
| `boundary_factory_stage` | 场址作业 | 纳入可归属的收料、仓储、拣料、装配及内部搬运、放行前检查和测试、返工或换件、交接包装及残余物处理。关联可归属的后续处理并披露其边界。排除上游零件制造、现场电气作业、使用和单列外运。 | `enclosure-company-assembly`, `pro-panel-build-workflow`, `ilcd-lca-guide-2010` |
| `boundary_acceptance_and_transfer` | 工厂实物交还 | 在声明的工厂界点向客户或获其授权的保管方实际交接完整验收合格品时结束。将首次验收记录与签收或受控电子交接记录关联。后续确认仅可证明同一实物交接事件。后续运输、重复开票及后续服务均不增加统计数量。 | `unsd-cpc3-wiring-service-2025`, `enclosure-company-assembly`, `pro-panel-build-workflow` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `box_custody` | 签收与库存保管 | required | 每个合格批组 | 所有权、批次及库存凭证 | 1 项参考流 |
| `box_assembly` | 工厂装配及配套作业 | required | 每个合格批组 | 工序、计量及辅件消耗 | 1 项参考流 |
| `box_release` | 首次验收、交还及残余物 | required | 每个合格批组 | 参考计数、交接和去向 | 1 项参考流 |

三个作业阶段合并为一个场址清单，共用同一分母，抵销内部流转。其他重要交换按实际规格、介质及接收环境或目的地逐项记录。可包括实际单列投入的电缆固定接头、外购热、具体清洗投入物、实测制冷剂泄漏、工艺用水或具体基本流排放。分别披露有证据的未发生、有依据的非实质性排除、分配量及未知数据。现有来源无法给出跨场址通用的能耗、物料损耗或包装用量范围。

### 过程：签收与库存保管（`box_custody`）

#### 输入

##### 产品流

###### 备妥的接线盒盒体（`enclosure_body_in`）

按部件、版本和批次统计客户发出的每件盒体。盒盖已固定或随盒体形成单件进料时，仅记录一次实物进料，并在保管账和物料清单注明随附盒盖。

- 选定流：备妥的接线盒盒体
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`enclosure-company-assembly`

###### 单独领用的接线盒盒盖（`separate_lid_in`）

仅在新制客户自有盒盖为独立领用件时记录，并核对适配盒体版本。

- 选定流：单独领用的接线盒盒盖
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`enclosure-company-assembly`

###### 无源布线端子排（`terminal_block_in`）

符合条件的设计使用端子排时，记录客户发出的每件实体端子排，并将发料版本与装入用途核对。单独领用的其他形式端子另设交换。

- 选定流：无源布线端子排
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`enclosure-company-assembly`

### 过程：工厂装配及配套作业（`box_assembly`）

#### 输入

##### 产品流

###### 电网电力（`grid_electricity_in`）

记录装配和测试专用电耗及有凭据的照明、通风或压缩空气制备归属用电。场内自产压缩空气作为内部公用工程，核对仪表避免重复计入电量。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ilcd-lca-guide-2010`

###### 钢制安装螺钉（`steel_fastener_in`）

有证据时记录工厂实际独立领用的钢制螺钉，包括可归属的试装和替换消耗。

- 选定流：钢制安装螺钉
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`enclosure-company-assembly`

###### 聚酰胺本体电缆格兰接头总成（`polyamide_cable_gland_in`）

仅纳入材质及构型相符且实际单独领用的物品。按实际供货配置计件，含同一物品随附部件。箱体上所有者已装部件只记入入厂箱体的物料清单。

- 选定流：聚酰胺本体电缆格兰接头总成
- 流属性/单位：物品数量 / item
- 数量规则：实际可归属的新料耗用件数，含返工与单独确认废弃部分，除以首次验收的接线盒件数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`nvent-junction-box-gland`; `enclosure-company-assembly`

###### 聚酰胺 6 电缆进线孔堵头（`pa6_blanking_plug_in`）

仅纳入材质及构型相符且实际单独领用的物品。按实际供货配置计件，含同一物品随附部件。箱体上所有者已装部件只记入入厂箱体的物料清单。

- 选定流：聚酰胺 6 电缆进线孔堵头
- 流属性/单位：物品数量 / item
- 数量规则：实际可归属的新料耗用件数，含返工与单独确认废弃部分，除以首次验收的接线盒件数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`te-pa6-round-plug`; `enclosure-company-assembly`

###### 钢制端子安装导轨（`steel_terminal_rail_in`）

仅在有独立供应的钢制导轨实际使用时记录；用匹配订单的实测净量，与余料及输出记录核对。

- 选定流：钢制端子安装导轨
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`enclosure-company-assembly`

###### 绝缘铜连接导线（`wire_link_in`）

适用配置实际独立领用绝缘铜连接导线时记录。保留制造商规格，计算可归属的净重并包含可归属的剪切余料。

- 选定流：绝缘铜连接导线
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`enclosure-company-assembly`

### 过程：首次验收、交还及残余物（`box_release`）

#### 输入

##### 产品流

###### 瓦楞纸板运输箱（`corrugated_box_in`）

按交接包装证据统计新领用或单独购入的箱，追踪后续交出。已接收的来料包装单独追溯，避免重复视为新购投入。

- 选定流：瓦楞纸板运输箱
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`pro-panel-build-workflow`

###### 可重复使用的聚丙烯周转箱（`reuse_crate_in`）

该界点使用了明确的聚丙烯周转箱时，记录具体箱的使用、所有人、实际流转和周转次数证据。按依据关联一次制造负荷份额。

- 选定流：可重复使用的聚丙烯周转箱
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ilcd-lca-guide-2010`

#### 输出

##### 产品流

###### 新制无源电气布线接线盒代装服务（`junction_box_assembly_service_out`）

本主要产出是同一订单下完成首次验收和实物交还、并有独立付费凭证的工厂装配服务。

- 选定流：新制无源电气布线接线盒代装服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-wiring-service-2025`
- 数量范围：声明的参考计数
  - 范围角色：质量校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：item
  - 基准：每参考流
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：来源规则（`source_rule`）
  - 来源：`unsd-cpc3-wiring-service-2025`

###### 验收合格的无源电气布线接线盒（`accepted_box_custody_out`）

记录实际交给客户或授权接收方的配套实物，按同一交接记录核对完工及数量，并保持连续所有权。

- 选定流：验收合格的无源电气布线接线盒
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`enclosure-company-assembly`
- 数量范围：每项合格服务对应一个实物盒
  - 范围角色：质量校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：item
  - 基准：每参考流
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：来源规则（`source_rule`）
  - 来源：`unsd-cpc3-wiring-service-2025`

###### 未使用的接线盒盒体（`unused_enclosure_return`）

按原批次登记可用的退回盒体。盒盖随同原成套物料退回时，按一件成套实物计量并在台账标注盒盖。

- 选定流：未使用的接线盒盒体
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`enclosure-company-assembly`

###### 未使用的单独接线盒盒盖（`unused_lid_return`）

仅记录独立领用且单独实物交还的可用盒盖，须有实际交还凭证。

- 选定流：未使用的单独接线盒盒盖
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`enclosure-company-assembly`

###### 未使用的无源布线端子排（`unused_terminal_return`）

按原部件和批次记录实际退回且可用的端子排，并保留签收凭证。其他类型端子的独立退回须另设交换。

- 选定流：未使用的无源布线端子排
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`enclosure-company-assembly`

###### 瓦楞纸板运输箱（`corrugated_box_handoff`）

瓦楞纸板箱随产品交出时，记录实际实物转移和接收方。在匹配包装账户核算使用和上游负荷。

- 选定流：瓦楞纸板运输箱
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`pro-panel-build-workflow`

###### 可重复使用的聚丙烯周转箱（`reuse_crate_handoff`）

可追踪周转箱在交接界点离场时，记录交出、预计归还及所有人。实际后续归还记录与首次服务计数分开。

- 选定流：可重复使用的聚丙烯周转箱
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ilcd-lca-guide-2010`

##### 废物流

###### 废钢制端子导轨余料（`steel_rail_scrap_out`）

实际产生独立收集的废钢制端子导轨余料时，计量净重并确认有凭据的去向。

- 选定流：废钢制端子导轨余料
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ilcd-lca-guide-2010`

###### 废绝缘铜连接导线（`wire_scrap_out`）

工厂作业中实际丢弃该类绝缘铜导线时，计量废线净重并标识接收方。只有实际分出裸铜和绝缘层时才分别记录。

- 选定流：废绝缘铜连接导线
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ilcd-lca-guide-2010`

###### 废弃的聚酰胺本体电缆格兰接头总成（`discarded_polyamide_cable_gland`）

仅纳入单独废弃、材质明确且接收已核实的物品。完整废弃箱内的部件只计入整箱废物。

- 选定流：废弃的聚酰胺本体电缆格兰接头总成
- 流属性/单位：物品数量 / item
- 数量规则：有凭证的单独移交废物件数除以首次验收件数。链接废物处理数据需要质量时，实测单件质量 kg。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`nvent-junction-box-gland`; `enclosure-company-assembly`

###### 废弃的聚酰胺 6 电缆进线孔堵头（`discarded_pa6_blanking_plug`）

仅纳入单独废弃、材质明确且接收已核实的物品。完整废弃箱内的部件只计入整箱废物。

- 选定流：废弃的聚酰胺 6 电缆进线孔堵头
- 流属性/单位：物品数量 / item
- 数量规则：有凭证的单独移交废物件数除以首次验收件数。链接废物处理数据需要质量时，实测单件质量 kg。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`te-pa6-round-plug`; `enclosure-company-assembly`

###### 废弃完整无源接线盒（`discarded_box_out`）

仅对首次放行前整件废弃的不合格接线盒记录净重和有凭据的处理。拆解的不合格品按实际废弃材料分别记录并保留部件核算。

- 选定流：废弃完整无源接线盒
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`vandt-outsourcing-prospectus`

###### 废瓦楞纸板（`discarded_corrugated_out`）

来料或交接包装在场址废弃时，单独计量分拣的瓦楞纸板并核实去向，防止同件同时计入交还。

- 选定流：废瓦楞纸板
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ilcd-lca-guide-2010`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_individually_and_physically` | 专用作业及共享场址资源 | 先直接归集专用用量，按仪表或作业拆分共享资源池。剩余共享用量按适配负荷的物理驱动因素分配，例如实测功率乘以活动时长，或在负荷可比经证实后采用运行时长。说明待机和配套负荷归属依据，按所有用户核对实测总量并披露未归属份额及不确定性。加工费或盒体质量单独使用均无法表征电力需求。 | `ilcd-lca-guide-2010` |
| `retain_failed_attempts` | 可归属返工及更换 | 把可归属的失败尝试和放行前换件产生的活动、测试、耗材和废物计入同批组分子。返工品或替换品在首次合格交还时计一次。以来源批次核对暂扣及更换关联。排除放行后另行下单的作业。 | `enclosure-company-assembly`, `pro-panel-build-workflow`, `ilcd-lca-guide-2010` |
| `assign_real_fates` | 实物产出及处理 | 仅设置一个服务参考流。实际交还的盒及未使用部件在客户保管账户核对，交接本身不分配共产品负荷。分别记录可继续使用的退回物、回收废料、待处理废物及未知去向。可归属处理仅关联一次。抵扣须有实际回收证据，并采用兼容且避免重复抵扣的完整研究方法。 | `unsd-cpc3-wiring-service-2025`, `vandt-outsourcing-prospectus`, `ilcd-lca-guide-2010` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_title_fee` | `box_custody` | 适用性、所有权和加工费 | 合同与结算档案 | 订单、装配方、所有人、部件和图纸版本、保管及所有权条款、加工费条目、发票及结算编号、交接接收方 | 将签署条款关联物料领用、交接凭证与已结算的独立加工费 | 记录、合同币种 | 每份订单及其修订 | 首次发料前至实物交还及相应价款结算 | 各订单对应客户与指定装配场址 | 逐单核验并匹配付费与放行批次 | 签署条款、匹配的支付台账或汇款凭证 |
| `cp_parts_custody` | `box_custody` | 主要部件及库存 | 零件与批次流转账 | 部件编号、版本、所有人、来源批次、日期、数量、实测时的净重、皮重、期初、签收、领用、装入、退回、拒收及期末 | 追溯实物流转，并与物料清单、领用及去向凭证核对 | item, kg | 每次流转及两个截止时点 | 匹配的装配及放行批组 | 场址收料、库区及车间 | 分版本和批次核对部件及互斥去向 | 签收、库存领料、核实的称重或计数、期末库存 |
| `cp_utility` | `box_assembly` | 电力和配套用量 | 仪表及作业记录 | 仪表及上级标识、时间、原单位、供应、总量及专用增量、测试和返工时段、共享用户及分配参数 | 将实际读数匹配场址时段，并用仪表或作业记录验证分配参数 | kWh、MJ、运行时长 | 每个可划分班次或更细的间隔 | 匹配批组及相交计量时段 | 场址工位及共享配套设施 | 去除重叠后加总直接量及有依据的分配量 | 仪表数据、账单、校准及分配核对 |
| `cp_ancillary_packaging` | `box_release` | 辅件及包装 | 消耗与包装台账 | 订单、部件或包装材质、所有人、库存编号、数量、重量、皮重、重复使用及周转次数、包装及去向；进线孔位置、料号及版本、实际本体材质、单独领用或预装、装配与返工件数、可用退回或废物接收凭证 | 记录装配及交接包装的实际领用和退回，追踪可复用包装及周转次数 | item、kg、次 | 每次领退料和每个包装批次 | 匹配批组和相关周转记录 | 工位及交接包装区 | 分原子交换记录领用、交接及复用负荷归属 | 库存凭证、包装清单、重量、周转记录 |
| `cp_correction_fate` | `box_release` | 返工和实物去向 | 不合格与处置台账 | 原单件或批次、尝试和措施、日期、替换来源、物料标识及数量、所有人、接收人、去向和凭证 | 关联原批次的返工与替换记录，用签收或处理凭证核对实际退回和废弃物移交 | 记录、item、kg | 每次尝试、状态改变和处置 | 签收至交还，追溯关联的后续处理凭证 | 场址及有记录的残余物接收方 | 汇总归属活动并核对互斥去向 | 返工复检记录、库差调整、退回或废物凭证或缺口记录 |
| `cp_other_exchanges` | `box_assembly` | 其他实际发生的实质性交换 | 场址物料、公用工程及排放台账 | 时间、来源工序和设备、物料或物质标识、数量及单位、计量方法、接收环境或处理方式、分配和不确定性 | 用场址记录核验是否发生。保留校准读数或与活动数据相容的有记录因子，逐项注明证据类型。 | 各交换记录对应的单位 | 每次事件或有依据的监测时段 | 匹配批组及实际计量时段 | 已识别的场址工序或可归属的外部接收方 | 对归属界内的各独立物质量分别加总一次 | 注明日期的观测、库存或供应凭证、测试报告或因子依据 |
| `cp_release_handoff` | `box_release` | 参考计数及实物交还 | 放行和保管移交账 | 订单、序号或受控批次、版本、端子和额定电压、约定检查和结果、验收及交接日期、授权接收方、费用关联标识 | 关联首次验收放行及受控实物签收记录，按唯一单件或不重叠批次去重 | item | 每次首次放行及交接 | 匹配批组至首次合格交接 | 装配场址及指定交接接收方 | 只统计唯一且完整、验收合格并完成实物交接的单件 | 注明日期的放行及交接凭证、订单或批次对照 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_count` | `junction_box_assembly_service_out` | N 为匹配批组内首次验收合格并完成实物交接的符合条件的完整接线盒唯一数量。N 须大于零。首次合格的替换品或返工品计一次，可归属拒收品保留在批组记录。 | `cp_order_title_fee`, `cp_release_handoff`, `cp_correction_fate` | 合格服务计数 N | `unsd-cpc3-wiring-service-2025`, `enclosure-company-assembly` |
| `calc_parts_balance` | 部件及库存 | 按部件和批次将期初库存加外来签收，与合格品装入数、外部可用退回、废弃或其他证实去向以及含隔离品的期末库存核对。整件废弃品的已知部件只用于保管账核算。抵销内部流转，在有依据的计量允差内核销差异，否则列为未解决。 | `cp_parts_custody`, `cp_correction_fate`, `cp_release_handoff` | 核对后的部件数量及实测质量 | `vandt-outsourcing-prospectus`, `ilcd-lca-guide-2010` |
| `calc_entry_fittings` | polyamide_cable_gland_in; pa6_blanking_plug_in; discarded_polyamide_cable_gland; discarded_pa6_blanking_plug | 按各进线孔及版本核实所装接头或替代堵头。将单独领用与库存、未用可用退回、已装件及实际去向逐项核对。预装部件归入箱体，未拆分的报废件归入整箱废物。新料实际消耗量与确认单独接收废物量分别除以同一正值已验收件数。退回在保管台账登记，处理记录需要 kg 时采用实测单件质量。 | cp_ancillary_packaging; cp_correction_fate; calc_accepted_count | 每件验收接线盒对应的物品数量 | `nvent-junction-box-gland`; `te-pa6-round-plug` |
| `calc_power_per_service` | `grid_electricity_in` | 各净共享资源池实测电量乘以合格批组的合理驱动量占所有计量用户驱动量之和的份额。加总专用及合理分配量并除以 N。以 MJ 报告时将 kWh 乘以 3.6。 | `cp_utility`, `cp_release_handoff` | 每参考流的 kWh 或等值 MJ | `ilcd-lca-guide-2010` |
| `calc_exchange_per_service` | 实物转移及其他原子交换 | 各可归属交换除以同一正数 N，保留单位、组成和去向，纳入可归属失败尝试及残余物。分别记录可复用包装实际交出量和有依据的上游包装负荷份额。 | `cp_parts_custody`, `cp_ancillary_packaging`, `cp_correction_fate`, `cp_other_exchanges`, `cp_release_handoff` | 各清单行每参考流的交换量 | `ilcd-lca-guide-2010` |
| `calc_occurrence_status` | 条件性交换 | 结合场址及时段证据确认未发生。区分实测零、有依据的非实质性排除、估算及未观测。缺失数量保持未知。 | `cp_utility`, `cp_ancillary_packaging`, `cp_correction_fate`, `cp_other_exchanges` | 逐项交换的状态与证据覆盖 | `ilcd-lca-guide-2010` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_order_chain` | 适用性 | 用同一订单核验实物用途、额定电压、完整性、主要部件和成品所有权、单独已付款以及首次验收后实物交接。 | 受控图纸和部件清单、合同、领用记录、付款及交接凭证 |
| `dq_population_and_calibration` | 计数、库存及公用工程 | 匹配版本、日期、盘点截止时间、可归属工序及放行证据。记录秤和仪表的精度、不确定性、允差及不明份额。 | 放行与库存对照、校准和仪表层级、分配参数证据 |
| `dq_fates_and_completeness` | 物料和其他条件性交换 | 核实所有人、物质、去向和目的地。披露排除及仍未解决的用量。公共案例无法提供场址默认用量。 | 重量、供应账单、包装记录、废物或退料凭证、明确的缺口表 |

## 9. 验证规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_article_and_contract` | 实物与订单 | 检查首次验收的完整独立无源接线盒用途、额定电压及已装端子规格，核对客户持续持有所有权、单列加工费已付款及对应实物交接。明确排除的实物不合格。所有权、费用或交接证据缺失或相互矛盾时，适用性无法确认。 | `unsd-cpc3-wiring-service-2025`, `unsd-isic4-wiring-devices`, `enclosure-company-assembly` |
| `validate_reference_population` | 参考计数及分子 | 核实唯一服务产出行对应数量为 1 项的服务参考流。按合格放行且交还的唯一单件复算正数 N，核对实物签收、批组截止时间和分子记录，追踪失败、暂扣、返工和重复记录。 | `unsd-cpc3-wiring-service-2025`, `pro-panel-build-workflow`, `ilcd-lca-guide-2010` |
| `validate_inventory_and_fates` | 实测交换 | 核对零部件及所有权平衡、计量与分配份额以及互斥去向。标注未解释差异、实质性遗漏、负的物理用量、不兼容的抵扣及处理、包装或上游的重复关联。有实质性交换未解决时，清单不完整。 | `vandt-outsourcing-prospectus`, `ilcd-lca-guide-2010` |
| `validate_native_and_claims` | 交换身份及下游声明 | 建立原生数据链接前，核验兼容的服务流和各交换流身份。逐项报告已完成、跳过或缺乏证据的检查及其完整性。披露剩余缺口，将结论限定于实测服务范围。单独记录保管交接实物。 | `unsd-cpc3-connection-apparatus`, `ilcd-lca-guide-2010` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一只新制无源接线盒首次验收交还时的场址特定前景加工服务 |
| downstream_use | 在匹配客户产品系统中作为实测服务的次级数据集，或在核查交接完整性后作为兼容背景系统的服务输入 |
| allowed_use | 工厂服务的回顾性评估，或对等同配置、所有权、作业和交接范围的服务进行比较 |
| excluded_use | 完整成品足迹、成品买卖、现场安装、安全或性能认证及其他场址的环境默认值 |
| required_metadata | 场址、配置与额定值、版本和批次、所有权及费用证据、检查与交还记录、批组、实测交换、分配及处理 |
| required_quality_disclosure | 仪表及物料不确定性、估算、经核实未发生、缺失数量或原生身份、包装归属和去向、残余物处理及检查完整性 |
| update_trigger | 所有权、计价结构、盒体配置、生产路线、数据覆盖、包装、残余物去向或实物交接界点变更 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-wiring-service-2025` | official_guidance | [联合国统计司 CPC 3.0 解释说明，2025 年 6 月 30 日，第 473 和 482 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=482) | 服务子类及第 88 大类的所有权和费用规则 |
| `unsd-isic4-wiring-devices` | official_guidance | [联合国统计司 ISIC Rev. 4 第 2733 类](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/2733) | 电气布线接线盒的活动归类及电子元器件的排除 |
| `unsd-cpc3-connection-apparatus` | official_guidance | [联合国统计司 CPC 3.0 子类 46212](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/46212) | 额定电压范围内用于电路连接的实物装置 |
| `wco-hs2022-ch85` | official_guidance | [世界海关组织 HS 2022 第 85 章，品目 85.36 至 85.38](https://www.wcoomd.org/-/media/wco/public/global/pdf/topics/nomenclature/instruments-and-tools/hs-nomenclature-2022/2022/1685_2022e.pdf?la=en) | 接线盒实例及与配电柜和部件的区分 |
| `enclosure-company-assembly` | literature | [The Enclosure Company，外壳装配与接线](https://www.enclosurecompany.com/services/assembly-wiring) | 工厂成品接线盒、客户供盒和供料、报价及检查 |
| `nvent-junction-box-gland` | literature | [nVent JB-82](https://www.nvent.com/sites/default/files/acquiadam/assets/Raychem-DS-DOC2210-JB82-EN.pdf#page=2) | 核实一种聚酰胺接头，实际构型须另核实。 |
| `te-pa6-round-plug` | literature | [TE Connectivity CAT-AB0-E1620](https://www.te.com/en/product-CAT-AB0-E1620.html) | 核实可封闭未装接头孔的 PA6 堵头。 |
| `pro-panel-build-workflow` | literature | [Pro Panel Build，工作流程第 1 至 6 步](https://www.propanelbuild.com/how-we-work) | 单只接线盒、报价、客户供料、工厂检查和交付文件 |
| `nux-outsourcing-prospectus` | literature | [苏州纽克斯电源技术股份有限公司招股说明书，印刷页 1-1-164 至 1-1-165](https://reportdocs.static.szse.cn/UpFiles/rasinfodisc/RAS_00017A393E87143FECF8249503E61A3F.pdf) | 历史接线盒委外加工费用及辅料采购，结构、产权及交接未经核实 |
| `vandt-outsourcing-prospectus` | literature | [深圳市蓝海华腾技术股份有限公司招股说明书，印刷页 1-1-123 至 1-1-124](https://pdf.dfcfw.com/pdf/H2_AN201603090013811065_1.pdf) | 箱体和接线盒合计加工费及超额损耗扣款，具体实物及所有权交接未经核实 |
| `ilcd-lca-guide-2010` | method_factor | [欧洲委员会联合研究中心 ILCD 生命周期评价通用指南，第一版，第 7.9.3 和 7.10 节](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | 物理拆分、因果分配、具有代表性的场址证据及质量 |
