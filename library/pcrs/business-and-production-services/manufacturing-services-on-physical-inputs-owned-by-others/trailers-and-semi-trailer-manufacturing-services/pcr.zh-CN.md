---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.trailers-and-semi-trailer-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 新制固定载台拖拉机牵引货运挂车受托制造服务

## 1. 范围与适用性

本规则用于对有独立加工费的车间制造开展回顾性环境清单核算。交付物为新制、完整、无自身动力的干货挂车，采用固定载台和明确的拖拉机牵引构型。交料前，委托方已拥有未使用、可识别的挂车底盘车架或已备妥的车架用结构料。该车架或结构料构成新挂车的主体结构。委托方在加工、首次出厂验收和实物交还全过程保有上述材料和成车的所有权。加工方可提供纳入加工的辅料，但不得单独销售已完成的车身或挂车。通过同一订单的合同、费用、实物保管和放行记录证明上述条件。

CPC 3.0 第 88 部门说明及细类 88812 界定本项有偿制造服务。CPC 3.0 细类 49229 涵盖该构型所对应的完整实物货品。第 4923 类及其细类 49232 区分单独供应的零部件，例如未完成的挂车车架。ISIC Rev. 4 第 2920 类包括挂车和半挂车制造。ISIC Rev. 4 第 2821 类及 CPC 3.0 细类 44160 区分具有自装载或自卸功能的农业挂车。仅承运货物的固定载台挂车即使用于农场，也可符合本规则的实物边界（`unsd-cpc3-trailer-services`、`unsd-cpc3-trailer-goods`、`unsd-isic4-trailers`、`unsd-isic4-agricultural-machinery`）。

Ramakrishna Industries 裁决记载了实际发生的拖拉机牵引挂车受托制造，并审查了买方供料及单独记录的加工费。裁决认为买方供料不足以作为完整挂车估价的依据。裁决未披露具体订单的来料、构型、连续所有权或首次交还。Adithya Automotive 上诉裁决描述了委托方保有所有权的加工情形，并明确涵盖挂车这一业务类别。裁决未确认精确符合本规则固定载台构型的已完成订单。Sonalika 的产品资料独立区分固定载台式与倾卸式拖拉机挂车，并标明底盘、载货平台与行走机构。该资料的产品规格不能证明受托制造条款或前景清单数值（`cegat-ramakrishna-trailers-1998`、`gstc-adithya-job-work-2021`、`sonalika-fixed-deck-trailer`）。

排除未完成的车身或零件、加工方自有货品的制造与销售、含牵引拖拉机或卡车一并交付的组合产品、机动车及其车身加工、半挂车、倾卸或自装自卸装备、压力罐和液体罐式挂车、旅居挂车、维修、翻新、已完成挂车改装、独立检测服务和运输服务。同一加工订单内实际发生的厂内表面处理和检查纳入边界。本规则用于清单核算和记录验收证据，不用于认定设计合格或道路适行性。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.trailers-and-semi-trailer-manufacturing-services |
| classification_refs | CPC 3.0 88812，限于新制完整固定载台拖拉机牵引干货挂车的有偿工厂制造 |
| covered_products | 将委托方拥有的未使用挂车底盘车架或已备妥的车架用结构料加工为新制完整、无自身动力的固定载台干货挂车 |
| excluded_products | 独立车架、车身或零件，加工方自有挂车销售，含牵引车的组合产品，半挂车，自装自卸装备，罐式挂车，维修和使用 |
| representative_product | 一辆有独立标识的固定载台干货挂车，配备完整的底盘、行走机构和载台，交还时不包含拖拉机 |
| production_route | 同一订单的实物接收、车架和载台加工、总装、适用的表面处理、检验和纠正、首次验收并交还 |
| market_state | 首次验收并交还委托方所有的新制完整挂车时，完成有偿加工服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 使用委托方所有的来料，完成一辆新制完整固定载台拖拉机牵引干货挂车的受托制造及首次出厂验收、交还 |
| How much | 1 item 已验收的制造服务 |
| How well | 挂车达到订单约定的完整构型，可追溯至该订单并按有记录的出厂放行条件验收 |
| How long or cycle | 从接收合格的委托方来料至首次验收并实物交还的一个车间服务周期 |
| reference_flow_link | `trailer_manufacturing_service_out` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 新制固定载台拖拉机牵引货运挂车受托制造服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 委托方与加工方角色，订单与独立应付加工费，持续至首次交还的所有权，来料类别和标识，成车标识与构型版本，固定载台及独立牵引车，场址与核算批组日期，验收与实物移交证据，纠正与残余物责任 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_first_trailer_release` | 参考服务和实物交还 | 件数 | item | 按唯一标识对首次验收并交还的每辆完整新挂车计数一次。边界内纠正后首次验收的挂车计数一次。排除重复记录、未完成品、待处置品、最终拒收品和验收后退回。 |
| `measure_stock_and_fates` | 来料、保管和残余物核对 | 按交换记录件数或质量 | item, kg | 按规格和件数核对可识别零件。称重来料、具有数据的已装材料平衡及处理流采用去皮后的实测净质量。保留各项计量原单位。质量、费用、工时和零件件数不换算为服务件数。 |
| `meter_site_energy` | 可归属车间用电 | 能量 | kWh, MJ | 记录 kWh、电表层级和准确计量时段。需要时按 1 kWh = 3.6 MJ 换算同一能量。自产压缩空气的购入电量只计一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 加工方凭单据接收已识别订单的委托方所有、未使用且有标识的挂车底盘车架或已备妥的车架用结构料并保管实物 |
| starting_condition_role | 委托方结构性来料实际进入受托加工前景系统 |
| product_classification_scope | 加工费单独计价，在首次验收并实物交还一辆未包含拖拉机的新制固定载台干货挂车时完成 |
| recursive_input_rule | 按订单与批次追踪内部领料、退料、待处置品和纠正。合并车间边界时抵销内部转移。发生的外部转移计入对应的实物保管或废物台账。 |
| upstream_dataset_requirement | 委托方关联产品系统对其自有材料的上游生产负荷计入一次。加工方实际提供的投入与授权废物处理各计一次。披露各项关联，避免两个系统同时计入同一材料负荷。 |
| disclosure | 场址与时间段、构型与来料状态、费用与所有权证据、验收与交还、公用工程和废物覆盖、分配轨迹、截点与缺失数据 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_order_eligibility` | 每辆加工挂车 | 在同一订单中核对委托方持续拥有的主体结构、加工费项目、无动力完整挂车及验收交还。仅拥有图纸或少量零件不符合实物来料条件。排除独立车身销售和含牵引车的组合产品。 | `unsd-cpc3-trailer-services`; `unsd-cpc3-trailer-goods`; `cegat-ramakrishna-trailers-1998`; `gstc-adithya-job-work-2021` |
| `boundary_actual_work` | 车间制造前景 | 纳入本订单可归属的接收、搬运、装配及相关制造和厂内表面处理，以及检验、验收前纠正和残余物处理。委托方来料的上游制造、场外运输、登记、使用和交还后工作位于本车间边界之外。 | `unsd-isic4-trailers`; `sonalika-fixed-deck-trailer`; `eu-pef-method-2021` |
| `boundary_custody_and_service` | 出厂放行和交还 | 以同一订单完整挂车首次验收并实物交还为终点。将实物转移单列于委托方保管台账，作为关联的材料交接，避免形成第二项计价输出、负荷或服务计数。 | `unsd-cpc3-trailer-services`; `gstc-adithya-job-work-2021` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `trailer_custody` | 委托方来料接收与保管 | required | 每个合格核算批组 | 合同、来料标识、领用和实际退还 | 1 item 参考流 |
| `trailer_conversion` | 车间制造与纠正 | required | 每个合格核算批组 | 可归属的装配、制造、适用的表面处理、电力、物料及验收前纠正 | 1 item 参考流 |
| `trailer_handoff` | 首次验收放行与残余物去向 | required | 每个合格核算批组 | 验收、实物交还和残余物去向证据 | 1 item 参考流 |

下列卡片列示有代表性的原子交换。发生其他物料、表面处理材料、燃料、包装件、排放或废物时，逐项添加实际输入或输出。按物质和接收环境介质识别各项实测或估算的基本流排放。经核实未发生的活动与缺失或未计量活动分别报告。

### 过程：委托方来料接收与保管（`trailer_custody`）

#### 输入

##### 产品流

###### 未使用的钢制挂车底盘车架（`trailer_frame_in`）

清点有独立标识的委托方来料车架，将来源批次、领用和退还关联至订单。来料尚未成架时，使用车架结构料卡。

- 选定流：未使用的钢制挂车底盘车架
- 流属性/单位：件数 / item
- 数量规则：每个参考流对应的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`sonalika-fixed-deck-trailer`

###### 挂车底盘车架用碳钢型材（`frame_steel_section_in`）

委托方提供此结构来料时按规格计量收料与装入质量。随预制车架接收的型材随车架只计一次。

- 选定流：挂车底盘车架用碳钢型材
- 流属性/单位：质量 / kg
- 数量规则：每个参考流对应的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`cegat-ramakrishna-trailers-1998`

#### 输出

##### 产品流

###### 退还委托方的未使用钢制挂车底盘车架（`unused_frame_return`）

清点实际交还委托方的合格未用车架。仍留存的车架列入期末库存并保持可追溯。

- 选定流：退还委托方的未使用钢制挂车底盘车架
- 流属性/单位：件数 / item
- 数量规则：每个参考流对应的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-trailer-services`

### 过程：车间制造与纠正（`trailer_conversion`）

#### 输入

##### 产品流

###### 货运挂车载台用碳钢板（`deck_steel_sheet_in`）

计量实际可归属净质量，记录钢板牌号、厚度及由委托方发料还是加工方采购。单列边角料。

- 选定流：货运挂车载台用碳钢板
- 流属性/单位：质量 / kg
- 数量规则：每个参考流对应的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`sonalika-fixed-deck-trailer`

###### 无动力挂车车轴总成（`trailer_axle_in`）

按规格清点单独领用的无动力车轴总成。已经随车架接收的车轴随车架计入。

- 选定流：无动力挂车车轴总成
- 流属性/单位：件数 / item
- 数量规则：每个参考流对应的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`sonalika-fixed-deck-trailer`

###### 电网电力（`grid_electricity_in`）

记录可归属的电网电力，包括产线用电及分配的实测共同辅助用电。核对总表和分表。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每个参考流对应的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method-2021`

### 过程：首次验收放行与残余物去向（`trailer_handoff`）

#### 输出

##### 产品流

###### 新制固定载台拖拉机牵引货运挂车受托制造服务（`trailer_manufacturing_service_out`）

同一订单的独立加工费、完整挂车首次验收及实物交还均经核实后，计一件服务。

- 选定流：新制固定载台拖拉机牵引货运挂车受托制造服务
- 流属性/单位：件数 / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-trailer-services`

###### 已验收的新制固定载台拖拉机牵引货运挂车（`accepted_trailer_custody_out`）

单列实物保管台账并关联同一次首次验收。负荷和计费服务各计一次。

- 选定流：已验收的新制固定载台拖拉机牵引货运挂车
- 流属性/单位：件数 / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-trailer-goods`

##### 废物流

###### 废弃碳钢边角料（`steel_offcut_waste`）

用于实测且实际送往处理的分类碳钢。记录所有权和授权去向。退还再用的合格材料留在实物保管台账。

- 选定流：废弃碳钢边角料
- 流属性/单位：质量 / kg
- 数量规则：每个参考流对应的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method-2021`

###### 废弃的未拆解固定载台挂车（`rejected_intact_trailer_waste`）

仅用于未通过验收的挂车经委托方授权且实际整车送往处理的情形。在此关口对其整车质量只计一次。

- 选定流：废弃的未拆解固定载台挂车
- 流属性/单位：质量 / kg
- 数量规则：每个参考流对应的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每个参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method-2021`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_and_shared` | 共用作业和公用工程 | 优先直接计量或细分过程。仅使用与负荷相符的实测物理驱动量分配剩余共同负荷，例如相近功率下的设备通电时间或分支表用量。检查全计量组并披露其他作业和未分配份额。费用、不同路线混合的验收车辆数和挂车总质量不作为用电分配驱动量。 | `eu-pef-method-2021` |
| `retain_pre_release_losses` | 拒收品与纠正 | 将可归属且位于边界内的损耗、用能与重复作业保留在批组分子中。纠正后首次验收的挂车只计一次。待放行的在制品在跨期截点保持可追溯。没有首次验收并交还的批组不得计算单位服务结果。 | `eu-pef-method-2021` |
| `distinguish_fates` | 未用材料退还、分类废料和实际共产品 | 合格未用材料退还委托方时记录实物转移。按材料、所有权及去向分别记录实际废物和有证据的共产品。研究所声明的回收或共产品方法只应用一次，披露分配与抵扣。单有废料销售单不足以支持环境抵扣。 | `unsd-cpc3-trailer-services`; `eu-pef-method-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `tr_order_title_fee` | `trailer_custody` | 路线资格 | 合同与发料记录 | 订单、规格版本、委托方和加工方、所有权条款及日期、结构料标识、费用项目 | 交叉审阅已签署条款及出库、收货和发票记录，保留同一订单的关联键 | 记录 | 每一订单及变更 | 发料前至首次交还 | 指定加工场址和委托合同 | 逐单核实后纳入批组 | 已签署条款、物料清单、收料及费用证据 |
| `tr_stock_and_custody` | `trailer_custody` | 结构料与装入物料 | 库存移动台账 | 材料规格、所有人、批次、期初、接收、装入、退还、损耗、期末与皮重 | 通过库存记录核对件数，称重交换采用校准设备所得净质量 | item, kg | 每一事件及期初、期末截点 | 匹配验收批组，关联可追溯在制品 | 加工场址的保管、制造和待放行区域 | 按材料、所有人和单位核对，件数和质量分别处理 | 清点记录、校准衡器、物料清单和签收退料单 |
| `tr_shop_electricity` | `trailer_conversion` | 可归属用电 | 电表和作业记录 | 电表及总表、时间和单位、产线和订单标识、直接计量时段、物理活动驱动量及共用读数 | 读取电表增量并记录匹配的车间活动和实际共用驱动量 | kWh, MJ | 每班次，必要时采用更短间隔 | 精确公用工程时窗与匹配订单和截点核对一致 | 产线和有记录的共用车间设备 | 归属的直接和共用电量均只汇总一次 | 电表与供应记录、作业记录及对账 |
| `tr_work_and_disposition` | `trailer_handoff` | 纠正、退还与残余物去向 | 不合格项与处置台账 | 订单、序列号或批次、事件、前后状态、材料、质量、接收方、处理及授权 | 追踪相关物料和挂车标识至实际纠正、退还、留存或处理 | 记录、item、kg | 每一事件和处置 | 接收到首次验收放行或有记录的最终去向 | 加工场址及相关接收方 | 将每次实际事件归入同一订单一次，区分材料和去向 | 缺陷历史、退还签证、废物记录和实测量 |
| `tr_first_handoff` | `trailer_handoff` | 已验收服务分母 | 放行与交还台账 | 序列号或不重叠批次、挂车类型与版本、订单、完工状态、验收日期、交还日期、接收方和费用引用 | 将受控检验放行与首次实物交还、符合条件的合同核对 | item | 每辆挂车或无歧义且不重叠批次 | 与作业、物料和废物记录处于同一封闭批组 | 符合条件的加工场址及出厂交接处 | 对各个不同的首次验收交还计数一次 | 出厂放行和签署或受控电子交接记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `tr_calc_accept_count` | `trailer_manufacturing_service_out` | N 为匹配合格批组中首次验收且已交还的不同完整挂车数。要求 N 大于零。对同一辆的重复检验、发票和移动记录去重。 | `tr_order_title_fee`、`tr_first_handoff`、`tr_work_and_disposition` | 以 item 表示的已验收服务件数 N | `unsd-cpc3-trailer-services`; `gstc-adithya-job-work-2021` |
| `tr_calc_material_balance` | 实物保管及装入材料 | 对每种已识别材料及其所有人按同一计量基准核对，期初量加外部接收量，等于随批组交付而移出的装入量、未使用外部退还量、有记录的损失或其他外部处置量，以及含在制品的期末库存量之和。抵销内部领退。成品件数与其各组成材料分别核对，查清未解释差额。 | `tr_stock_and_custody`、`tr_work_and_disposition`、`tr_first_handoff` | 按原单位核对的材料和去向数量 | `eu-pef-method-2021` |
| `tr_calc_energy` | 直接与共用电力 | 将可归属的直接 kWh 与批组分得的单独计量共用 kWh 之和除以 N。将批组驱动量除以同一时段全部对应驱动量得分配份额。要求共同驱动量分母为正，将所有已分配和未分配份额与实测负荷核对。换算为 MJ 时仅将 kWh 乘以 3.6。 | `tr_shop_electricity`、`tr_first_handoff` | 每个参考流 kWh 或等价的每个参考流 MJ | `eu-pef-method-2021` |
| `tr_calc_exchange` | 每项实际观察到的辅料输入、残余物或排放 | 将实测或有明确证据支持的可归属批组总量除以同一正数 N，并保留身份、单位与去向。可归属损耗和验收前纠正计入分子。 | `tr_stock_and_custody`、`tr_work_and_disposition`、`tr_first_handoff` | 每个参考流对应的一项可归属交换量 | `eu-pef-method-2021` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `tr_dq_order_scope` | 每个符合条件的订单 | 对同一技术构型核实实物结构料、连续所有权、独立加工费与验收交还。所有权或放行证据不全时判为无法确定。 | 已签合同、材料接收单、来料状态与完整交付物规格、加工费发票和交接记录 |
| `tr_dq_matching` | 批组与计量 | 匹配场址、构型、来料状态、作业时段、电表、库存截点、放行和残余物记录。解释在制品变化，并提供分配依据。 | 场址台账关联、计量和称量记录、有文件支持的对账容差及活动驱动量 |
| `tr_dq_fates_gaps` | 实际流与完整性 | 报告实际处理和环境去向、未经确认的原生流标识、未计量交换与不确定度。单列经核实确未发生的情形。公开示例不提供本服务的可归属前景数量范围。 | 实物交接和处理凭据、计量完整性与缺口评估 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `tr_validate_ownership_gate` | 适用性 | 按同一订单检查完整的新制固定载台干货挂车与拖拉机独立交付、委托方有标识的结构料和连续所有权、独立加工费及首次验收和实物交还。缺失证据时无法确定适用性。 | `unsd-cpc3-trailer-services`; `unsd-cpc3-trailer-goods`; `cegat-ramakrishna-trailers-1998`; `gstc-adithya-job-work-2021` |
| `tr_validate_unit` | 服务分母 | 校验唯一参考流为 1 item。由验收交还记录独立重算 N，检查全部数量使用同一正数 N，并确认实物交还和纠正后验收均不造成重复服务计数。 | `unsd-cpc3-trailer-services`; `eu-pef-method-2021` |
| `tr_validate_closed_ledger` | 质量、件数、公用工程和实际去向 | 在有文件支持的计量容差内复算物料和公用工程对账。检查归一化数量非负、库存截点匹配、同一上游负荷未在委托方与加工方同时分配，且废物处理或抵扣均有证据。 | `eu-pef-method-2021` |
| `tr_validate_limits` | 数据包证据 | 报告已执行、跳过及无法确定的检查。建立原生数据关联前，分别核实服务和各实物交换的标识兼容性。计量值需要前景证据，本方法不认定产品性能或符合性。 | `unsd-isic4-trailers`; `eu-pef-method-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 场址特定的前景数据集，表示一件独立付费制造并首次验收交还的新制固定载台干货挂车服务 |
| downstream_use | 与委托方匹配产品系统连接一次，委托方单列上游材料生产与交还后活动 |
| allowed_use | 回顾性清单及构型、批组、所有权、过程和工厂终点相容的比较 |
| excluded_use | 挂车全生命周期声明、加工方自有货物、牵引车组合或技术不同的挂车、维修、运输、工程或合规认定，以及将估算前景数据作为观察量使用 |
| required_metadata | 订单、费用和所有权证据、来料状态与标识、构型、场址与日期、验收与实物保管、纠正、计量、分配、材料数量及残余物去向 |
| required_quality_disclosure | 缺失的原生交换标识、缺乏支持的数量、已核实未发生的活动、计量不确定度、排除事项和处理假设 |
| update_trigger | 来料形式或所有权、收费安排、挂车构型、工厂关口、场址活动、计量、分配或残余物去向发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-trailer-services` | official_guidance | [联合国统计司《CPC 3.0 解释说明》，2025 年 6 月 30 日，第 473 和 484 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=484) | 第 88 部门关于所有权和服务费的要求及 88812 挂车服务边界 |
| `unsd-cpc3-trailer-goods` | official_guidance | [联合国统计司《CPC 3.0 解释说明》，第 230 和 272 页，细类 44160、49229 和 49232](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=272) | 区分自装自卸农业挂车、完整货运挂车及未完成零部件的实物边界 |
| `unsd-isic4-trailers` | official_guidance | [联合国统计司 ISIC Rev. 4 第 2920 类解释说明](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2920) | 挂车制造活动及与其他运输设备活动的区别 |
| `unsd-isic4-agricultural-machinery` | official_guidance | [联合国统计司 ISIC Rev. 4 第 2821 类解释说明](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2821) | 将自装载或自卸农业挂车制造列为独立活动 |
| `cegat-ramakrishna-trailers-1998` | official_guidance | [印度海关、消费税与黄金裁决机构 Ramakrishna Industries 诉税务专员，1998 年 1 月 6 日，第 2–3、5、9 段，裁决全文](https://indiankanoon.org/doc/1090889/) | 实际发生的拖拉机牵引挂车受托加工、裁决审查的买方供料与独立加工费，以及所披露订单事实的局限 |
| `gstc-adithya-job-work-2021` | official_guidance | [北方邦预裁定上诉机构 Adithya Automotive Applications，裁决 19/2021–22，2021 年 11 月 25 日，第 2 和 12–15 段及主文](https://gstcouncil.gov.in/sites/default/files/2024-02/up_aaar_19_2021-22_25.11.2021_aaapl.pdf) | 所有权保留的车身加工情形和业务范围明示纳入挂车。裁决材料未识别具体固定载台挂车事务。 |
| `sonalika-fixed-deck-trailer` | literature | [Sonalika 拖拉机牵引挂车产品说明和技术规格](https://international.sonalika.com/product/trailer/) | 独立的制造商资料，用于区分完整固定载台和倾卸式拖拉机牵引挂车并识别实物总成 |
| `eu-pef-method-2021` | method_factor | [欧盟委员会建议（EU）2021/2279 附件一，产品环境足迹方法](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | 场址清单质量、物理细分与分配以及回收边界记录 |
