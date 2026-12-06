---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.ship-building-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 民用多用途干货船钢质船体总段委托制造服务

## 1. 范围与适用性

本 PCR 适用于普通民用多用途干货船一件可识别的新制钢质船体总段的有偿厂内委托制造。委托建造船厂是服务客户，提供主要钢板和型钢，并始终拥有原料和加工后总段的所有权。承包厂取得保管权，完成可单独举证的总段服务。合同同时包含舾装、船体合拢或其他边界外作业时，须识别可独立计费的总段工作并分离其计量活动。无法拆分的工作包无法证明符合本路线。 [unsd-cpc3-2025, unsd-isic4-3011, mdl-mpv-tender-2025]

CPC 第 88 部门涵盖在他方拥有的实物投入上开展的有偿外包制造，制造产出归服务提供方以外的主体所有。ISIC 第 4 版 3011 类包括船体分段制造，并区分主要船体总段与独立供应的零部件。两项依据共同支持将本候选方法作为船舶建造服务的较窄范围。独立的船舶设计属于工程服务，完整商用干货船的销售属于货物交易，既有船舶作业属于修理或改装范畴。排除单独订购的板件和部件、独立涂装和货运、船体合拢、舾装、调试、运营及报废。本方法仅适用于所述民用船型和合拢前的总段交接边界。 [unsd-cpc3-2025, unsd-cpc3-white-cover-2026, unsd-isic4-3011, unsd-cpc3-vessel-design, unsd-cpc3-cargo-vessel]

民用合同实例为马扎冈船坞造船公司就 Navi Merchants 船舶项目发布的 8000001306 号招标。招标文件规定按已验收工作开具服务发票，并将设计重量计费与主要钢材的无偿领用及物料核销分开。招标工作包的范围更广。其附件单列总段制造及余料退回，DNV 独立证实了船舶项目。公开证据可证明采购模式。数据集须有生效的总段工单、客户所有权和批次记录，以及合拢前实际验收、称量和交接的收据。招标设计计费重量、公开项目公告和整船吨位均不可用作上述证据或过程数量。 [mdl-mpv-tender-2025, dnv-navi-merchants-mpv, mdl-navi-merchants-cargo-2024]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.ship-building-services |
| classification_refs | CPC 3.0 船舶建造服务，拟定为较窄关系。判定见清单及规范分类映射。 |
| covered_products | 将客户所有的船用钢板和型钢加工成独立验收的新制民用多用途干货船主要船体总段的有偿服务。 |
| excluded_products | 钢材、部件、总段或整船的商品销售，独立板材加工或零部件供货，设计、船体合拢、舾装，独立表面处理、货运或检验，以及既有资产修理与改装。 |
| representative_product | 对应明确民用建造合同且尚未并入整船的一件可识别钢质船体结构总段。 |
| production_route | 记录钢材入管、厂内总段加工、交接前检验及归属返工，并记录首次验收、净重及返还。 |
| market_state | 在船体合拢前，可独立识别的总段首次合格、称重并交回客户或其指定代理时，服务完成。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成将客户钢材加工为民用干货船新制主要船体总段的合同服务。 |
| How much | 一项对应一件独立总段的服务，须有首次通过验收、称重并交接的记录。 |
| How well | 按工单规定的总段标识、约定状态及合格记录证明验收，附可追溯净重磅单及配对交接凭证。 |
| How long or cycle | 从承包厂首次接管相关钢板及型钢开始，到总段通过验收、完成称重且客户已恢复保管权的首个时点，均在合拢前。包括可归属的边界内返工。 |
| reference_flow_link | block_fabrication_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收民用钢质船体总段委托制造服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 民用干货船订单和主要总段标识; 已签署的总段服务及计费条目; 客户在领用和返还时的所有权; 钢板和型钢来源批次及托管事件; 场址与起迄期间; 申报的总段角色和尺寸类别; 验收及交接标识和时间; 实测净重及保留状态; 随工涂装与托管运输的纳入标志; 配对组群及返工或库存归属; 余料所有权及去向 |

服务次数是参考数量。总段称重用于独立清单行的实物交接计量及物料核对。计费里程碑、重复检验、设计吨位或整船载重吨不能用于确定服务次数或实测交接质量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| accepted_item | block_fabrication_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 同一工单与总段标识仅计一次首次合格验收并交接事件。出具结果须有正数 Q。 |
| handoff_mass | accepted_block_return | 质量 | kg | 采用验收状态对应的净重磅单。净重仅由有记录的毛重与实测皮重或同一装备配置下经核验的皮重得出。扣除支架、吊装装具、包装和临时压载，保留边界状态下的永久材料。将称重、交接及放行对应到同一总段和一致状态。 |
| steel_basis | 钢材领用、库存及去向 | 质量 | kg | 按批次、所有者与来源核对净金属质量。记录称量是否包含水、涂料、磨料或其他非金属加入物。区分独立实测质量与有依据的成分估算。 |
| matched_cohort | 所有清单行 | 所申报的流属性 | 清单行单位 | 以一项服务为报告基准。各分子与分母使用同一验收总段组群。仅在需要时按 1 kWh 等于 3.6 MJ 换算一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已识别的客户船用钢板和型钢由加工方或其签约承运人首次接管并可投入本工单，此事件有书面记录。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | 以客户拥有的主要钢材为投入，开展民用多用途干货船新制主要钢质船体总段的有偿加工。 |
| recursive_input_rule | 按来源与事件关联内部调拨、返工单内再用的回收件及跨期在制品。对可归属的独立外购加工单独举证并仅计入一次。涉及第三方完整总段或不同起始状态时，须重新审查适用性。 |
| upstream_dataset_requirement | 在托管台账中保留客户钢材的入管实物总量及实测交接量。在合并的总段产品模型中，客户供料端仅连接一次钢材上游负荷，并包括可归属损耗。服务侧纳入提供方自有投入的地区供应负荷，并记录截断边界。 |
| disclosure | 声明合同、场址及日期、托管地点、验收、基材和涂装状态、运输方式及控制方、保留或拒收库存和各实物交接去向。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_prove_custody | 客户钢材入管 | 以书面托管记录显示提供方或其签约承运人收到客户主要钢板和型钢为起点。核对批次、来源、数量与协议。仅凭物流账单付款方无法确定所有权或托管权。 | unsd-cpc3-2025, mdl-mpv-tender-2025 |
| b_conversion | block_conversion | 纳入边界内实际收料核对、搬运、结构总段加工、配套抽排、合格检查、公用工程及边界内返工。仅在能证明表面预处理与保护底漆是本次返还总段的一体化环节时纳入。分离独立舾装、独立表面加工及整船合拢。 | mdl-mpv-tender-2025, unsd-isic4-3011, epa-marine-coating-emissions |
| b_handoff | block_handoff | 在合拢前首次同时满足合格验收、可取得状态不变总段的净重且客户或指定代理已签收的时点关账。三个事件分开发生时取最后一项的记录时间。部分放行、计费节点、承包方继续保管或仅有未签收的发运记录均不足以关闭边界。 | mdl-mpv-tender-2025, ghg-product-standard-2011 |
| b_custody_transport | custody_transport | 纳入提供方起始接管后至验收交回前的合同运输，包括适用的领料和返还运输。按区段分开公路及水路服务，并区分外购货运与提供方自营运输的燃料。接管前、边界后运输及后续整船组装不属于本服务。 | mdl-mpv-tender-2025, ghg-product-standard-2011 |
| b_ownership | 物料交接与组合建模 | 记录客户拥有的实物投入和返还量，并以批次关联总段。仅建模服务时，将客户钢材及返还的客户资产作为成对托管记录。组合建模时，客户钢材、服务负荷及后续总段各连接一次，禁止将总段重复作为新购金属投入或将返还资产计作服务抵扣。 | unsd-cpc3-2025, mdl-mpv-tender-2025, ghg-product-standard-2011 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| steel_custody | 客户材料托管 | required | 记录客户钢材首次托管事件，单独追溯未加工库存返还。 | 物料托管与追溯 | 一项验收服务 |
| block_conversion | 厂内总段加工 | required | 边界内可归属的作业、场址负荷、残余物去向及交接前检验或返工。 | 加工及环境控制 | 一项验收服务 |
| custody_transport | 提供方托管期间可归属货运 | conditional | 仅纳入合格交接前由提供方控制的独立领料或返还运输区段。 | 可归属运输 | 一项验收服务 |
| block_handoff | 验收总段交回 | required | 以关联的合格验收、称重和签收交接记录识别唯一验收总段。 | 服务确认及实物返还 | 一项验收服务 |

流卡逐项描述交换，并区分货物、外购运输、废物与直接排放。各流卡规定清单方法，实际数量由第 8 节的场址台账支持。若有其他已证实的贡献项，按场址增加独立交换，记录实际标识、单位、来源及边界，例如不同气体或耗材配方、增量检验服务、不同运输方式、污染物或单独处置的废物流。分别记录证实不存在的交换与缺失数据。循环物料及内部库存流转保留在事件台账。

### 过程：客户材料托管（`steel_custody`）

#### 输入

##### 产品流

###### 热轧船用钢板（`customer_plate_in`）

记录客户按工单供给的钢板基材托管。

- 选定流：热轧船用钢板
- 流属性/单位：质量 / kg
- 数量规则：按批次关联总段归属，记录进入托管的客户钢板净质量。保留同一所有者退料发生前的入管总量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`mdl-mpv-tender-2025`

###### 热轧船用球扁钢（`customer_profile_in`）

与钢板收料并行追溯另行接收的结构型钢。

- 选定流：热轧船用球扁钢
- 流属性/单位：质量 / kg
- 数量规则：适用时记录入管的已识别客户球扁钢净质量。实际收到其他型钢形式时，逐种补充独立交换。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`mdl-mpv-tender-2025`

#### 输出

##### 产品流

###### 未使用船用钢板（`unused_plate_return`）

本流为仍可用的客户自有库存返还。

- 选定流：未使用船用钢板
- 流属性/单位：质量 / kg
- 数量规则：包括标明可复用的钢板余料。仍可用作钢板时，按原批次记录返还客户托管的净库存。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`mdl-mpv-tender-2025`

###### 未使用船用球扁钢（`unused_profile_return`）

按接收方认可的可用状态登记出界流。

- 选定流：未使用船用球扁钢
- 流属性/单位：质量 / kg
- 数量规则：作为可用球扁钢返还客户的净库存。保留或重分配库存记入台账，直至实际出边界。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`mdl-mpv-tender-2025`

### 过程：厂内总段加工（`block_conversion`）

#### 输入

##### 产品流

###### 电网电力（`grid_electricity`）

保留电网位置和报告期，用于背景供应关联。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据电表层级和当期仪表直接读数或按物理驱动归属的读数。可归属抽排和检验用电仅计一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard-2011`

###### 柴油（`diesel_fuel`）

本流卡覆盖提供方为边界内加工自营的固定或场内设备。每个活动时段仅归入该设备或其经核实的托管运输区段一次。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：采用场内设备实际柴油净供应量，含有记录的可归属非燃烧损失。扣除可用退料和未用库存，另行核对实燃量。公路或水运燃料在托管货运区段台账中记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard-2011`

###### 实心碳钢焊丝（`solid_welding_wire`）

采用提供方添加材料时，保留独立批次及材料来源。

- 选定流：实心碳钢焊丝
- 流属性/单位：质量 / kg
- 数量规则：用记录确定该总段消耗的特定焊丝量，含可归属边界内返工。分别追踪金属并入量、残余物和排放。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`mdl-mpv-tender-2025`, `epa-arc-emissions`

###### 二氧化碳保护气（`shielding_carbon_dioxide`）

记录采购或领用，以及实际边界内用量。

- 选定流：二氧化碳保护气
- 流属性/单位：质量 / kg
- 数量规则：仅在实际使用时，根据气瓶质量差或标明基准状态的校准计量记录纯二氧化碳用量。不同气体或混合气按独立产品标识记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard-2011`

###### 钢砂磨料（`steel_grit`）

新补砂与废磨料分别建清单。

- 选定流：钢砂磨料
- 流属性/单位：质量 / kg
- 数量规则：仅当可归属表面预处理属于验收状态一体化环节时，记录特定钢砂的净补充量。循环使用的装料保留在设备台账。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`mdl-mpv-tender-2025`, `epa-marine-coating-emissions`

###### 船用环氧防腐底漆（`epoxy_primer`）

将保留涂层质量与废物、排放分开。

- 选定流：船用环氧防腐底漆
- 流属性/单位：质量 / kg
- 数量规则：仅在该配方用于可单独追溯的总段作业时纳入。涂层平衡需要时，保留声明的配方、批次、供货状态质量及固体分。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`mdl-mpv-tender-2025`, `epa-marine-coating-emissions`

#### 输出

##### 废物流

###### 送回收的钢铁废料（`steel_scrap_recovery`）

依据接收方签收凭证确定去向。

- 选定流：送回收的钢铁废料
- 流属性/单位：质量 / kg
- 数量规则：按实际回收去向分别称量客户和承包方来源的废钢。下游回收前发生所有者交接时，在适用出口记录一次，标明首个接收方。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`mdl-mpv-tender-2025`, `ghg-product-standard-2011`

###### 送处置的钢铁废料（`steel_scrap_disposal`）

以实际核验的填埋或处置路线为接收去向。

- 选定流：送处置的钢铁废料
- 流属性/单位：质量 / kg
- 数量规则：称量实际出界送处置的废钢，记录托管所有者、承运人和处置单位签收。回收、处置和可用库存采用互斥事件标识。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`mdl-mpv-tender-2025`, `ghg-product-standard-2011`

###### 焊接烟尘收集滤灰（`captured_weld_residue`）

颗粒物捕集后在交接时作为废物出界。

- 选定流：焊接烟尘收集滤灰
- 流属性/单位：质量 / kg
- 数量规则：使用可归属于组群的收集滤灰净转运量。扣除滤具皮重，避免将其中捕集的金属再次计为室外排放。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard-2011`, `epa-arc-emissions`

###### 废钢砂磨料（`spent_steel_grit`）

本出界流以实际用砂并排出废砂为条件。

- 选定流：废钢砂磨料
- 流属性/单位：质量 / kg
- 数量规则：适用时称量排出的废钢砂。核对中区分磨料及已核验的混入金属或涂层比例。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard-2011`, `epa-marine-coating-emissions`

###### 废船用环氧防腐底漆（`epoxy_primer_waste`）

将废弃底漆与已使用并保留的涂层分开。

- 选定流：废船用环氧防腐底漆
- 流属性/单位：质量 / kg
- 数量规则：适用时记录实际废弃的特定配方、转运凭证，以及必要的固体或溶剂质量记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard-2011`, `epa-marine-coating-emissions`

##### 基本流

###### 排入室外空气的颗粒态铁（`air_iron`）

记录归属于本场址及组群的该单质排放质量。

- 选定流：排入室外空气的颗粒态铁
- 流属性/单位：质量 / kg
- 数量规则：使用有记录的室外排放点铁实测质量，或匹配的物质专用因子并举证实际控制后的排放量。若总颗粒物与成分清单行重叠，则将其单独作为核对量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-arc-emissions`

###### 焊接颗粒物中的锰排入室外空气（`air_welding_manganese`）

仅用于有独立证据的焊接颗粒态锰，质量以 Mn 计。核实实际焊接工艺和电极等级、分析报告基准及控制后排放。仅在确认兼容时使用以 Mn 质量计的原生流。锰元素实测值或因子无法确定某种氧化物的质量。

- 选定流：排入空气的焊接颗粒态锰，以 Mn 计
- 流属性/单位：质量 / kg
- 数量规则：将经核实的可归属室外排放质量（kg）除以匹配的首次验收总段正计数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_welding_manganese`
- 来源：`epa-arc-emissions`

###### 排入室外空气的甲苯（`air_toluene`）

仅在证据确认使用该溶剂时适用本基本流。

- 选定流：排入室外空气的甲苯
- 流属性/单位：质量 / kg
- 数量规则：一体化作业中确认存在甲苯时，按组分采用匹配监测或有记录的溶剂平衡计算室外排放，分开捕集和转运比例。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-marine-coating-emissions`, `ghg-product-standard-2011`

###### 排入室外空气的化石二氧化碳（`air_fossil_co2`）

核验每一纳入来源的原料来源与直接排放点。

- 选定流：排入室外空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：分别记录有证据的场内实燃化石二氧化碳和实际释放的化石来源过程气体，例如保护气中的二氧化碳。各源时段仅采用一次实测或相匹配的计算覆盖。供应链排放归入上游。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard-2011`

###### 场内柴油尾气中的甲烷排入室外空气（`air_site_diesel_methane`）

用于实际服务于总段加工且有匹配证据的固定或场内柴油设备。分别保留源类别、发动机运行状态和最终排气记录。

- 选定流：甲烷，排放至空气
- 流属性/单位：质量 / kg
- 数量规则：将经核实的可归属室外排放质量（kg）除以匹配的首次验收总段正计数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_site_diesel`
- 来源：`epa-mobile-combustion-2023`, `ipcc-stationary-fuel-2006`

###### 场内柴油尾气中的一氧化二氮排入室外空气（`air_site_diesel_nitrous_oxide`）

按实际场内发动机类别、工况及核实的后处理状态，或相符的源特定实测量进行核算。

- 选定流：一氧化二氮，排放至空气
- 流属性/单位：质量 / kg
- 数量规则：将经核实的可归属室外排放质量（kg）除以匹配的首次验收总段正计数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_site_diesel`
- 来源：`epa-mobile-combustion-2023`, `ipcc-stationary-fuel-2006`

###### 场内柴油尾气中的一氧化碳排入室外空气（`air_site_diesel_carbon_monoxide`）

具有实质性时使用，依据匹配实测值或适用于固定设备或非道路场内发动机运行和控制状态的证据。

- 选定流：一氧化碳，排放至空气
- 流属性/单位：质量 / kg
- 数量规则：将经核实的可归属室外排放质量（kg）除以匹配的首次验收总段正计数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_site_diesel`
- 来源：`epa-stationary-diesel-engines`, `epa-nonroad-diesel-moves`

###### 场内柴油尾气中的细颗粒物排入室外空气（`air_site_diesel_pm25`）

经核实的柴油尾气 PM₂.₅ 具有实质性且有匹配粒径、可过滤或可冷凝级分及实际排口证据时使用。焊接来源和捕集物另行记录。

- 选定流：排放至空气的空气动力学直径不超过 2.5 µm 的排气颗粒物
- 流属性/单位：质量 / kg
- 数量规则：将经核实的可归属室外排放质量（kg）除以匹配的首次验收总段正计数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_site_diesel`
- 来源：`epa-stationary-diesel-engines`, `epa-nonroad-diesel-moves`

### 过程：提供方托管期间可归属货运（`custody_transport`）

#### 输入

##### 产品流

###### 外购公路货运服务（`custody_road_freight`）

外购货运作为服务投入进入边界。

- 选定流：外购公路货运服务
- 流属性/单位：货运周转量 / t·km
- 数量规则：对由提供方签约且位于边界内的公路运输，按运单使用实际载运质量和运输距离。按货运数据集要求保留空驶距离证据，避免重复计入其燃料或排放。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`mdl-mpv-tender-2025`, `ghg-product-standard-2011`

###### 外购内河货运服务（`custody_water_freight`）

本外购服务以有凭证的运输方式为条件。

- 选定流：外购内河货运服务
- 流属性/单位：货运周转量 / t·km
- 数量规则：对已确认由提供方签约的内河区段，使用实际载运质量与航程。海运或其他货运方式须独立记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`mdl-mpv-tender-2025`, `ghg-product-standard-2011`

###### 提供方自营公路货运柴油（`custody_owned_diesel`）

直接运输使用实物燃料量计量。

- 选定流：提供方自营公路货运柴油
- 流属性/单位：质量 / kg
- 数量规则：提供方在托管边界内直接运营道路车辆时，按区段归属实测净燃料，含可归属空驶。另行核对未燃损失。上游燃料供给仅关联一次，直接尾气另计。各区段仅使用一种货运模型。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard-2011`

#### 输出

##### 基本流

###### 提供方自营公路货运排放的化石二氧化碳（`custody_road_fossil_co2`）

本直接排放属于提供方保管期间的道路运输。

- 选定流：提供方自营公路货运排放的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：对合格自营道路区段使用经过核验的化石二氧化碳实测量，或依据实燃柴油进行燃料碳核算。保留有证据的燃料碳来源拆分，并将尾气归于同一区段。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard-2011`

###### 提供方自营公路柴油运输排气中的甲烷（`custody_road_methane`）

仅用于符合条件的提供方自营公路区段，匹配车辆配置、燃料和工况，包括托管期间可归属的载运和空驶。

- 选定流：甲烷，排放至空气
- 流属性/单位：质量 / kg
- 数量规则：将经核实的可归属室外排放质量（kg）除以匹配的首次验收总段正计数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_road_diesel`
- 来源：`epa-mobile-combustion-2023`, `epa-heavy-road-diesel-moves`

###### 提供方自营公路柴油运输排气中的一氧化二氮（`custody_road_nitrous_oxide`）

采用实际合格道路车辆的工况、车型年份、燃料及后处理状态。外购公路运输使用其独立的数据集边界。

- 选定流：一氧化二氮，排放至空气
- 流属性/单位：质量 / kg
- 数量规则：将经核实的可归属室外排放质量（kg）除以匹配的首次验收总段正计数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_road_diesel`
- 来源：`epa-mobile-combustion-2023`, `epa-heavy-road-diesel-moves`

###### 提供方自营公路柴油运输排气中的一氧化碳（`custody_road_carbon_monoxide`）

一氧化碳具有实质性时，依据有代表性的道路车辆实测排放或覆盖实际工况的相符柴油车辆因子记录。

- 选定流：一氧化碳，排放至空气
- 流属性/单位：质量 / kg
- 数量规则：将经核实的可归属室外排放质量（kg）除以匹配的首次验收总段正计数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_road_diesel`
- 来源：`epa-heavy-road-diesel-moves`

###### 提供方自营公路柴油运输排气中的细颗粒物（`custody_road_pm25`）

实质性的直接尾气 PM₂.₅ 具有独立证据且可过滤或可冷凝基准相符时记录。制动、轮胎和道路扬尘是不同来源。

- 选定流：排放至空气的空气动力学直径不超过 2.5 µm 的排气颗粒物
- 流属性/单位：质量 / kg
- 数量规则：将经核实的可归属室外排放质量（kg）除以匹配的首次验收总段正计数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_road_diesel`
- 来源：`epa-heavy-road-diesel-moves`

### 过程：验收总段交回（`block_handoff`）

#### 输出

##### 产品流

###### 已验收民用钢质船体总段委托制造服务（`block_fabrication_service`）

参考产出记录合同服务的完成。 同一工单和总段仅计首次合格交接。

- 选定流：已验收民用钢质船体总段委托制造服务
- 流属性/单位：物品数量 / 件
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-2025`, `mdl-mpv-tender-2025`

###### 已验收民用钢质船体总段（`accepted_block_return`）

相应客户自有总段交回客户保管。

- 选定流：已验收民用钢质船体总段
- 流属性/单位：质量 / kg
- 数量规则：在边界上对同一已验收客户资产的称重实物返还。保留实测总质量，另行追溯其中各来源的嵌入份额与非金属含量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`mdl-mpv-tender-2025`

###### 交回客户的不合格民用钢质船体总段（`rejected_block_return`）

实物返还也可能发生在验收未通过的情况下。

- 选定流：交回客户的不合格民用钢质船体总段
- 流属性/单位：质量 / kg
- 数量规则：仅当不合格实物资产交回客户托管时单独称量。未通过验收的拒收事件增加的服务项目数为零。在工单与组群台账保留其负荷及去向。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`mdl-mpv-tender-2025`, `ghg-product-standard-2011`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_priority | 共用负荷 | 直接追溯单件总段活动后再划分共用负荷。先分离仪表时段、耗材批次、设备日志及接收方记录。无法单独计量的余量采用造成该具体负荷的工单驱动量，例如按经验证负载加权的实测通电时长或可归属运输周转量。分配须覆盖全部负荷及相同仪表和期间的全部共用工单。无可支持的物理分配依据时，将负荷标为未解决并披露敏感性，不默认使用总段毛重或费用。 | ghg-product-standard-2011 |
| a_matched_work | 保留在制品及失效件 | 将已完成工单的专属准备、拒收尝试和返工分配给最终验收服务项。按总段及组群追踪期初和期末在制品。替换件仅继承一次有明确关联的前期负荷。对无验收产出的放弃工单单独报告。若其负荷服务于同一总段生产系列，在申报期间内分配有据可查的共用份额，并显示影响。未能分配的无产出负荷作为覆盖缺口披露。 | mdl-mpv-tender-2025, ghg-product-standard-2011 |
| a_transfers_and_waste | 客户总段及残余物 | 验收总段和以客户所有权返还的可用库存属于托管交接，不分配服务共产品负荷。废物管理在声明交接点前归于加工活动，保留实测质量、所有者、接收方及去向。实际可销售的次级产出须有权属、独立功能和市场或用途证据，并单独披露。销售收据或回收付款本身不能证明共产品，本段服务不计避免原生钢或回收抵扣。证实存在共产品时，替代分配须单独完成方法审查与披露。 | unsd-cpc3-2025, mdl-mpv-tender-2025, ghg-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_steel | steel_custody | 费用、所有权和钢材托管 | 生效采购工单及托管台账 | 所有者；工单及服务条目；船型；申报的总段角色和尺寸类别；事件标识和日期；承包方及保管方；批次和料型；交接类型；称重来源；净重 kg；交接对方 | 将签署的费用与权属条款对应到入管凭证及物料释放或返还记录，核验托管批次到总段或配对归集池的关联 | kg 及事件记录 | 逐次交接及关账 | 期初托管至交接，含跨期结转 | 指定出料与收料场址 | 按批次、料型、所有者、来源及方向分组，区分内转与边界事件 | 签署条款、称重证据及库存批次追溯 |
| cp_material_fates | block_conversion | 归属、在制品及金属最终去向 | 工单台账、领料凭证、磅单及废物联单 | 工单或归集池；所有者；来源类别；批次；事件标识；状态及前状态；含水与皮重状态；毛重及净重；有依据的金属质量分数；接收方和去向；返工或调拨关联 | 将领用与再用事件关联至工单及独立接收证据，记录期初期末库存，按可追溯来源或有理由的样本记录金属含量 | kg | 逐事件及报告关账 | 总段完整作业历程，含归于组群的前期作业 | 加工场址及有凭证的接收场址 | 最终去向仅记录一次，按工单与事件结转库存和在制品 | 衡器校准、盘点、签收凭证及来源、所有者、去向三项对应 |
| cp_site_loads | block_conversion | 公用工程与耗材 | 仪表、库存、工单和设备日志 | 仪表或批次标识；上级电表；读数、时段和单位；领用和退料；设备工单时间与经验证负荷；其他使用方；控制设备归属；不确定性 | 取得分表或工单数据并核对总表和库存，扣除重叠记录，核对余量池后再归属 | 适用时为 kWh、kg 及时长 | 逐条读数或领用及期间关账 | 组群的全部加工与边界内检验、准备及返工 | 记录边界内的作业及辅助设备 | 纳入工单中各读数和领料仅归集一次，核对整个共用池 | 仪表校准、工单日志及单位和库存核对 |
| cp_air_controls | block_conversion | 大气排放、捕集与表面处理 | 排放监测或经风险审查的因子计算、物料及残余物记录 | 物质；场址排放点；时段；有组织或逸散；来源类型；采用因子时的活动量及因子出处；因子控制基准；保留固体；捕集或转运份额；直接实测及单位 | 优先使用可归属的场址监测，否则证明匹配因子或成分平衡代表实际活动及其控制措施。收集滤灰及溶剂产出与废物记录关联 | 各物质或残余物的 kg | 按相关源及区间 | 合格交接前实际作业及可归属控制 | 有记录的排放点，包括实测或有依据的逸散排放 | 排放仅采用经核验的室外释放质量，捕集物和有重叠的合计量不进入基本流行 | 监测覆盖度、检测物质及基准、耗材成分与去向凭证 |
| cp_site_diesel | block_conversion | 固定及场内柴油设备直接活动与排气 | 燃料领用及库存、发动机运行和排口记录 | 设备标识和类别、实际发动机额定值及运行、燃料等级、掺混及热值或相容参比基准、净领用量、实际燃烧量及时段、退回及非燃烧损失和去向、工况或做功、控制状态、排口、物种或级分、实测值及因子依据 | 将场内柴油与实际运行及有证据的各非燃烧去向核对。根据实际设备类别选用固定源或匹配非道路源依据。匹配实测或适用计算排放至最终室外排口，并核对共用设备归属。 | 燃料及各物种 kg，适用时 MJ、h 或 kWh | 每个实测或有证据的发动机区间 | 可归属的边界内场内作业及相关库存时段 | 仅边界内场内柴油设备 | 每参考流 | 燃料库存及发动机日志、运行和控制状态、排口或因子相容性证据 |
| cp_welding_manganese | block_conversion | 实际焊接颗粒物中的锰 | 电极记录和特定空气监测或适用因子 | 工单及电弧工艺、电极等级及实耗质量、母材及其他来源的覆盖、控制与排口、浓度或质量及状态、粒径级分和以 Mn 或已识别化合物报告的基准、检出或待解状态 | 优先采用最终排口相匹配的物种实测。使用经证实相匹配的因子时，核实对应电极及工艺、活动量单位及有无控制的基准。在源对账中保留实际捕集锰量及有重叠的颗粒物总量。 | 电极质量 kg 及按适用基准报告的锰质量 kg，以 Mn 计 | 每个相关焊接及排放区间 | 首次验收前匹配的可归属工作 | 实际焊接源及室外排口 | 每参考流 | 耗材与工单日志、监测或因子资料、匹配捕集证据和物种报告依据 |
| cp_freight_legs | custody_transport | 提供方控制的货运及直接燃料 | 运单、承运人记录或自营车辆燃料日志 | 托管时间戳；始发、到达及距离；方式；运营方；工单；实载质量；共用载荷；空驶；自营燃料；核算基准 | 按签署托管事件、承运凭证及实际路线核对各区段。自营运输记录可归属的实际燃料或其他直接活动 | km、t、t·km，适用时记录燃料 kg | 逐区段 | 仅从首次物料托管到验收交回 | 申报的运输边界及收料地点 | 各独立区段在外购货运周转量与提供方直接活动中择一，保留实测份额和空驶处理规则 | 签署运单、实测质量、路线证据、燃料日志与范围核对 |
| cp_road_diesel | custody_transport | 提供方自营公路柴油及尾气 | 自营车队日志、运单、工况及排放记录 | 唯一区段及运营方、车型、车型年份、实际柴油等级与掺混及后处理、实际净领用及实燃量、怠速或运行时间、路线及负载、可归属空驶、退回及损失去向、实际排放覆盖和因子基准 | 将运行工况、燃料及源证据关联到托管区段。按全部实际载荷核对各纳入的载运或空驶时段及共享分配驱动。采用直接实测或与实际道路车辆和工况相符的因子。排除外购运输活动。 | 燃料及各物种 kg、km、h 或其他适用活动单位 | 每个区段及存在显著工况差异的各时段 | 起始托管至验收交回，仅限合格自营道路作业 | 实际可归属道路区段和有记录的空气受纳介质 | 每参考流 | 运营方身份和行程日志、燃料活动对账及适用发动机、控制条件和因子证据 |
| cp_gate | block_handoff | 合格服务及验收总段实物 | 工作完成凭证、签收的交接凭证及称重证据 | 工单及费用条目；船舶及总段标识；验收结论与时间；不合格关闭状况；衡器标识与状态；毛重或净重读数及皮重依据；状态；接收方；托管时间戳；合拢界点 | 交叉核对特定工单的合格放行、已核验磅单及同一状态不变总段的签收记录，记录最后一个合格事件 | item、kg 和时间戳 | 逐次验收和交接 | 合拢前的实际事件，含失败及延期尝试 | 指定加工场址及客户交接点 | 核计符合条件的首次独立工单与总段配对，单独加总验收净重 | 放行证据、衡器证书、原始签收单以及服务发票或服务入账交叉索引 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_gate | block_fabrication_service; accepted_block_return | Q 为首次符合条件的唯一工单及总段配对数量。以每件验收时状态不变总段的毛重扣除已验证皮重计算净质量，再单独保留未舍入合计。服务清单须满足 Q > 0。 | cp_gate; 验收与托管关联; 配对皮重和毛重读数 | 验收服务数与独立实物净重 kg | mdl-mpv-tender-2025 |
| calc_origin_balance | 钢材来源、运营库存及各实物去向 | 对各所有者及来源归集池，期初库存与在制品加边界入库与归属转入，等于期末库存与在制品加归属转出、验收总段内嵌金属、可用退料、拒收资产返还、废钢、捕集金属及排放金属。各内转或跨工单流转登记配对事件，汇总后冲销边界内调拨。单独核对所验收实物构成与称重净值，纳入交接时保留的非金属材料质量。显示未闭合差值及测量不确定性。 | cp_order_steel; cp_material_fates; cp_gate; 按所有者和来源的金属质量; 实测质量与涂层证据 | 各来源及整件总段的质量核对及未闭合差值 | mdl-mpv-tender-2025, ghg-product-standard-2011 |
| calc_common_load | 总段共用计量活动及库存用量 | 采用直接实测量，再加未归属共用余量乘以本工单在同一时段全部使用方的经验证负荷驱动量占比。合并直接量及各分配份额后，将其总和与原始总量核对。 | cp_site_loads; 唯一事件键; 仪表或库存总量; 直接观测; 经验证驱动量总计 | 可归属且无重叠的活动总量 | ghg-product-standard-2011 |
| calc_transport | 提供方控制的运输区段 | 对外购货运按方式加总各合格区段的实际载运吨数乘经核验的载运公里数。依据所选货运数据集及原始证据说明空驶或共载。自营公路区段采用净归属燃料，仅关联上游燃料供应数据，并单列直接尾气。外购区段使用匹配的货运服务，同一移动不再增加场内或提供方燃料及尾气。自营区段按燃料及尾气核算时，不叠加完整运输数据集。 | cp_freight_legs; 实载质量; 路线距离; 范围与运输方式; 直接活动记录 | 互斥的货运周转量与直接活动量 | mdl-mpv-tender-2025, ghg-product-standard-2011 |
| calc_release | 直接排放与捕集物 | 优先采用场址实测排放。使用可追溯活动及匹配因子计算污染物产生量时，仅在因子为未控制基准时扣除实测捕集量。溶剂平衡扣除核验的保留量、捕集量和转运量，在其他损耗已核对的条件下将余量记录为室外排放。对未解决排放注明限制。 | cp_air_controls; 相关活动与配方; 适用排放点; 因子控制基准; 残余物或捕集成分 | 各单一排放物质的室外释放量，与保留或捕集质量分开 | epa-arc-emissions, epa-marine-coating-emissions, ghg-product-standard-2011 |
| calc_diesel_exhaust | 固定或场内设备以及托管期间自营道路柴油尾气 | 核对各源净供给量与经核实的实燃量。有记录的可归属非燃烧损失计入供给，另记实际去向。使用代表性实测排放质量，或将覆盖的实际活动量乘以相匹配的因子。匹配燃料等级及掺混、单位基准、发动机类别、工况或负荷与控制状态。固定或非道路因子采用匹配的实际能量或做功；公路运输采用因子适用的实际路程、燃料或时长。同一车辆承担两类任务时，场内和道路源事件互不重叠。实测气态排放采用同基准物种浓度乘匹配的排气量，或采用积分质量。核实具有实质性的其他当地污染物化学物种或颗粒级分及排口。缺少相容的独立一氧化氮或二氧化氮质量时，将氮氧化物总量保留作证据。实测或计算覆盖范围各计一次，区分化石与有证据的生物源碳，并将无证据数量保留待解。 | cp_site_diesel; cp_road_diesel; cp_freight_legs; cp_air_controls | 各实际场内及直接道路源的独立排放 | epa-mobile-combustion-2023, ipcc-stationary-fuel-2006, epa-stationary-diesel-engines, epa-nonroad-diesel-moves, epa-heavy-road-diesel-moves |
| calc_welding_manganese | 焊接颗粒物中的锰，以 Mn 计 | 采用以 Mn 计的代表性排口实测质量，或将同基准的浓度乘相匹配排气体积并换算为 kg。适用因子以每 kg 电极实耗量计时，将因子乘以扣除未用退料及余存后的电极实耗质量。匹配电弧工艺、电极等级、报告组分及控制基准。具有独立证据的同组分捕集量仅从未控制估算量中扣除。不得将颗粒物总量与组分作为两个完整排放叠加，也不得将 Mn 推定换算为某种氧化物。 | cp_welding_manganese; cp_air_controls; cp_site_loads | 按 Mn 计的室外颗粒态锰质量，另列捕集与去重凭证 | epa-arc-emissions |
| calc_item_basis | 所有清单行 | 对每项交换，加总已关账组群的可归属数量，再除以 Q 一次。保留各原始数量、单位、分配份额和分母。每参考流登记一项服务。 | calc_gate; cp_order_steel; cp_material_fates; cp_site_loads; cp_air_controls; cp_site_diesel; cp_road_diesel; cp_freight_legs; cp_welding_manganese | 每参考流交换量 | ghg-product-standard-2011 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_title_and_gate | 适用范围及参考流 | 以签署的权属、托管事件、民用类别及可独立重现的交接数量核验生效服务条目。计费质量不得替代称重记录。 | 合同、发票或服务入账、客户钢材台账、验收、称重及签收 |
| dq_balance | 实物流、拒收及保留物料 | 分别报告实测质量及推算成分质量。核对截断点，抽样逆向追源并正向追至唯一最终去向。依据衡器和来源测量不确定性调查差异。 | 称重和皮重日志、在制品转移、批次关联、质量核对及接收方证据 |
| dq_quantities | 场址归属与时间适配 | 证明边界与配对组群完整覆盖，记录不存在或缺失状态，并为用电、耗材、运输、适用涂装和排放提供完整来源证据。区分测量、计算、估算及未实测数量，不以公开过程范围替代。 | 经校准的仪表、同期日志、活动与因子匹配、覆盖度声明及不确定性说明 |
| dq_close | 数据集用途限制 | 披露未分配负荷、未解决标识、未知材料等级和余料去向及其重要性与覆盖度。候选方法未列出的场址条件或流须单独审查。 | 数据缺失台账、标识核验及有记录的场址适用性判定 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | 交易及适用性 | 核验在民用干货船新制主要结构总段上执行且可独立识别的有偿服务，证明制造前后批次层面的客户所有权及合拢前交接。仅有商业总段或整船采购、设计服务、准备阶段里程碑、不可拆分舾装或修理均不能通过适用性审核。单凭招标、发票或船级公告不足。 | unsd-cpc3-2025, unsd-isic4-3011, mdl-mpv-tender-2025, dnv-navi-merchants-mpv |
| v_count_and_mass | 验收服务与实物交接 | 依据原始合格、正确总段状态、称重及托管记录复现正的唯一验收数量。实测称量状态与验收状态必须相同。重复检验、延期、部分验收、合拢后或重复记录均不能增加服务项。设计计费重量须分栏保留。 | mdl-mpv-tender-2025, ghg-product-standard-2011 |
| v_route_reconcile | 物料及废物去向 | 结合最终接收方记录及总段质量，核对期初期末余额、来源、实物交接及相关负荷。排查物料、在制品、废钢和颗粒排放重复核算。无法解释的差值超出有依据的合成测量不确定性或存在未解决物料去向时，须审查。 | mdl-mpv-tender-2025, ghg-product-standard-2011, epa-arc-emissions |
| v_boundary_and_coverage | 清单与结果使用 | 审核配对组群、时段归属、一次归一化、互斥计量与运输模块、涂装范围、各排放及废物记录和余留缺口。保留已执行及跳过检查和原因。缺失权属或交接证据时适用性不成立，重要归属或测量未解决时无法判定清单完整。 | ghg-product-standard-2011, mdl-mpv-tender-2025, epa-marine-coating-emissions |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 用于可独立识别的外包总段制造的实测门到门前景清单。 |
| downstream_use | 在匹配的总段或船舶模型中，将服务与对应客户自有实物总段及客户供给的上游投入配对。保留阶段边界，避免合拢或钢材清单重叠。 |
| allowed_use | 用于相同民用干货新船范围、服务边界、托管安排及实际总段类别和状态的回顾性环境清单。 |
| excluded_use | 整船环境足迹或性能声明、认证、场地设计、船舶工程、修理或改装、不同总段范围之间的商业标杆比较，以及通用或未测得的数量。 |
| required_metadata | 工单及船舶用途限定信息、声明的总段角色及可比类别、边界及保留状态、期间及场址、可追溯数量和实物净重、清单来源与权属、核对、分配、纳入或排除依据、缺失数据及处理去向凭证。 |
| required_quality_disclosure | 报告场址和期间覆盖度、质量计量及校准不确定性、余料闭合与接收凭证、因子适用性与覆盖度、尚未解决的清单标识，以及实测、计算、估算或缺失状况。公开招标实例提供范围证据。场址数量和不确定性必须按实际总段工单取得。 |
| update_trigger | 交接或验收状态、权属、场址、合同边界、涂装或货运纳入范围、交换或未闭合差异的重要性发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 473、484 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 部门有关投入和产出所有权及制造服务费、船舶建造服务子类的主要分类证据。专业修理的说明用于区分既有船舶作业。 |
| unsd-cpc3-white-cover-2026 | official_guidance | [联合国统计司，CPC 3.0，2026 年 10 月预编辑白皮版，印刷第 803–804、817 页](https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf) | 佐证冻结版第 88 部门及船舶建造服务的范围。 |
| unsd-isic4-3011 | official_guidance | [联合国统计司，ISIC 第 4 版 3011 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3011) | 活动范围包括船体分段及主要船体总段，排除普通独立部件制造、专业修理和内装。 |
| unsd-cpc3-vessel-design | official_guidance | [联合国统计司，CPC 3.0 83322 子类](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/83322) | 单独提供的船舶设计工程服务。 |
| unsd-cpc3-cargo-vessel | official_guidance | [联合国统计司，CPC 3.0 49314 子类](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/49314) | 符合条件的完整货船商品分类。 |
| mdl-mpv-tender-2025 | literature | [马扎冈船坞造船公司，8000001306 号招标，2025 年 5 月 19 日，条款第 14–17、37 节及附件 A、O](https://mazagondock.in/app/writereaddata/tenders/629358520202515440PMTenderEnquiry-8000001306.pdf) | 商业招标文件，涵盖完工服务支付、设计重量计费、需返还的领用物料及损失核销。附件 A 第 1–2、4(a–c)、8.3、15–16 节说明项目、主要钢板和型钢托管、余料返还及服务验收证据。 |
| dnv-navi-merchants-mpv | literature | [DNV，马扎冈船坞造船公司民用多用途新船入级项目](https://www.dnv.com/article/dnv-to-class-mpv-newbuilds-at-mazagon-dock-shipbuilders/) | 独立证实民用船东及多用途新船项目。 |
| mdl-navi-merchants-cargo-2024 | literature | [马扎冈船坞造船公司，Navi Merchants 多用途货船项目，2024 年 9 月 24 日](https://mazagondock.in/images/pdf/PRESS%20RELEASE%20OF%20PLATE%20CUTTING%20CEREMONY_24092024.pdf) | 证实干货运输功能及实际民用船舶项目，与拟采购的加工服务工作包有别。 |
| ghg-product-standard-2011 | standard | [世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 6–10 章，2011 年](https://ghgprotocol.org/product-standard) | 一般清单边界、原始活动数据、归因分配及不确定性原则。本门到门 PCR 采用这些原则，适用范围限于该服务阶段。 |
| epa-arc-emissions | official_guidance | [美国环保署，《AP-42》第 12.19 节 电弧焊](https://www.epa.gov/sites/default/files/2020-11/documents/c12s19.pdf) | 第 12.19.2 节及表 12.19-1、12.19-2 按电弧工艺及电极实耗质量区分烟尘和锰。采用实际控制状态及相容的化学报告基准。 |
| epa-mobile-combustion-2023 | official_guidance | [美国 EPA，移动燃烧源直接排放，2023 年 12 月](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf)，生物燃料和二氧化碳、甲烷及一氧化二氮核算方法 | 燃料碳来源及道路与非道路活动基准。以实燃量及核实的工况判断适用性。 |
| ipcc-stationary-fuel-2006 | official_guidance | [IPCC 2006 年指南，第 2 卷第 2 章，固定燃烧](https://archive.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf)，第 2.3.1 节及公式 2.1、2.3 | 固定燃烧温室气体使用实燃燃料及匹配的燃料和技术因子。 |
| epa-stationary-diesel-engines | official_guidance | [美国 EPA AP-42，第 3 章，固定内燃源](https://www.epa.gov/air-emissions-factors-and-quantification/ap-42-fifth-edition-volume-i-chapter-3-stationary-0)，第 3.3 至 3.4 节 | 适用的固定柴油发动机及容量类别的条件性燃烧与当地污染物。 |
| epa-nonroad-diesel-moves | official_guidance | [美国 EPA，MOVES3.0.2 非道路压燃式发动机排气及曲轴箱排放因子](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | 非道路柴油设备当地排气的源类别及控制。保留实际排气与曲轴箱及道路车辆的区分。 |
| epa-heavy-road-diesel-moves | official_guidance | [美国 EPA，MOVES6 重型道路车辆排气排放率，EPA-420-R-26-007](https://www.epa.gov/system/files/documents/2026-09/420r26007.pdf)，启动、怠速和运行排气 | 区分道路柴油源及工况、污染物及颗粒级分基准。未采用车队默认值或完整货运数据集。 |
| epa-marine-coating-emissions | official_guidance | [美国环保署，造船及修船表面涂装排放标准](https://www.epa.gov/stationary-sources-air-pollution/shipbuilding-and-ship-repair-surface-coating-national-emission) | 仅用于识别经确认随工涂装的相关溶剂组分。排放法规限值不属于清单数量基准。 |
