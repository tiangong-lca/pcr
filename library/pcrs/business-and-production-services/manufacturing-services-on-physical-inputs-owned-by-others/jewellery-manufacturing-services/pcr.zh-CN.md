---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.jewellery-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 以客户自有黄金制作素面黄金婚戒的委托加工服务

## 1. 范围与适用性

本规则适用于在一个申报工坊内单独收取加工费、为单一订单新制一枚完整的实心、无镶石、素面黄金婚戒。客户在交料前已拥有可识别的实体金料，并在工单全程保有金料及制成婚戒的所有权。工坊按工单将该客户的投料、在制品和回收金属实体隔离。旧饰件仅在完全转化为可追溯投料、丧失原饰件身份时符合本范围。分别记录余料以及未领用的原饰件。为完成新婚戒而进行的表面整饰属于该项服务。

通过同一工单证明所有权、独立于任何货物销售的加工费、客户原有金料的流向，以及在工坊首次交还时的客户验收。仅有设计说明或再生成分声明不足以证明实物保管链。记录实际相容的合金牌号及约定的戒指尺寸和表面效果。如有申报，可纳入本次委托中的简单内侧刻字。排除掺入婚戒的供方自有金属、商品库存采购、以旧换新或抵价、替代用料或混池金、单独精炼、单独对预制坯件进行整饰、单独镶嵌或电镀，以及对原饰件单独改圈、维修或翻新。

CPC 解释性说明以主要物料和制成货物的所有权来识别来料加工服务。实体婚戒归入 CPC 3.0 子类 38240，制造活动与 ISIC 第四版 3211 类一致。完工案例显示已有传承金料可制成新婚戒。工坊公开报价表明可用客户自有金料制作素圈，并将可选镶石单列计费。工坊指南提供客户料单独分批和未用金属去向的实例，其中也涉及可能补入供方金属的其他情形。所有适用条件均须用工单本身的证据确认（`unsd-cpc-3-2025`、`unsd-isic-3211`、`diana-porter-heirloom-bands`、`diana-porter-grandfather-band`、`petra-customer-gold-band`、`stephen-einhorn-custody`、`victoria-jeweller-labour`）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.jewellery-manufacturing-services |
| classification_refs | CPC 3.0 子类 88902，珠宝首饰制造服务，本规则为较窄范围 |
| covered_products | 采用客户原有、相容且隔离保管的实体金料，收费新制一枚实心无镶石素面黄金婚戒并经工坊首次交还验收 |
| excluded_products | 原饰件修理或改造（87220）、单独销售的基本贵金属加工（88602）、通用有色金属中间品铸造（89320）、仿首饰（88903）、供方自营货物（38240）、单独设计、单独整饰、混池投料、抵价及替换料 |
| representative_product | 完成一枚抛光或按订单约定整饰的素面黄金婚戒的加工服务，戒指无镶石、空心结构、镀层或嵌件 |
| production_route | 具备标识的客户金料交接，确认其可作为相容投料，隔离制作与整饰，按约定检查，验收交还并核对保管记录 |
| market_state | 完成收费制造服务，在工坊首次交还并验收客户自有的婚戒成品 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成新制一枚实心素面黄金婚戒的委托，包括整饰和客户自有饰件的验收交还 |
| How much | 一个合格客户订单的一枚已验收婚戒对应一项完成的服务 |
| How well | 实际合金牌号、戒围、宽度或截面形状及表面效果符合约定验收条件。即使未设质量公差，也须记录去除包装的婚戒净质量。 |
| How long or cycle | 单一工单自验收入料至在工坊首次验收交还。至申报结账截点，以该工单核对相关返工和残余物处置。 |
| reference_flow_link | `band_manufacturing_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 以客户自有黄金制作素面黄金婚戒的委托加工服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 工坊及报告期, 工单及保管标识, 客户事前与持续拥有所有权, 单列加工费用, 投料金属牌号和来源, 作为投料转化的旧饰件范围, 实际工艺和隔离方式, 戒指尺寸和整饰, 实测婚戒净质量, 首次验收交还, 工单库存和残余物去向, 共享能源分摊和计量不确定性 |

参考流为一项验收完成的服务。婚戒质量及实物交接作为独立的实物产出记录。同时保留唯一工单编号与已验收婚戒标识，避免重复签发或更正记录时多计服务。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_job_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 当工单首次符合约定规格、客户在工坊交还点验收新婚戒时，计一项已完成服务。汇总报告批组时，对符合范围的工单与婚戒标识去重，只有验收数量大于零时才能归一化。 |
| `net_band_mass` | 实物婚戒与金属流转 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 整饰后用经过校准、分辨力适用的天平称量已验收婚戒，排除包材、标签和夹具。保留原始读数、皮重和不确定性，并按声明口径记录各实物流净量。克值除以 1000 换算为千克。混合残余物的总质量和实测含金属量分别记录。 |
| `energy_basis` | 可归属的用电 | 能量 `f6811440-ee37-11de-8a39-0800200c9a66` | kWh | 保留覆盖匹配工单的完整计量范围与读数，包括可归属的准备、待机、抽排和整饰。需要时将千瓦时乘以 3.6 换算为兆焦。记录计量与分摊不确定性。 |
| `service_basis` | 所有清单行 | 物品数量 | Item(s) | 每项可归属的交换均按每参考流表示。将实物婚戒的实测质量和件数与服务项数分别记录，并保留各交换的分子单位。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 验收并接管已识别、相容且由客户所有的实心黄金合金投料，或可完全转为投料的相容旧饰件 |
| starting_condition_role | 所申报工坊边界内客户料的交接和入料验证 |
| product_classification_scope | 用客户的实体黄金完整制造新首饰、单独收取加工费，客户持续拥有物料和成品 |
| recursive_input_rule | 从物料接收至最终交接或有证据的处置，持续追踪客户料。工坊内流转、工单库存和返工留在前景边界内，并用工单标识防止跨单替换。 |
| upstream_dataset_requirement | 在纳入时，为供方实际投入和可归属的外部处理连接适宜的背景数据。在单独的首饰产品模型中，由所有者根据交接记录和实测金属损失仅一次应用其上游材料核算方法。 |
| disclosure | 披露路线、场址、时间、交还边界、所有权、上游连接、供方投入、能源数据覆盖及分摊，以及各残余物在出厂后的保管或去向。 |

### 边界规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `qualify_ownership_and_new_article` | 适用判定 | 将既有所有权、来料标识、生产批次、单独收取的加工费与验收交还相互核对。收费成形的新戒归入制造，原饰件改造按维修范围判定。实体婚戒保留其独立的货物分类。 | `unsd-cpc-3-2025`、`unsd-isic-3211`、`petra-customer-gold-band`、`victoria-jeweller-labour` |
| `include_workshop_gate` | 前景作业 | 纳入检查与接管、合格隔离料的必要准备、新饰件成形、整饰及已申报且与制作一体的内侧刻字、检查、交付所需准备和首次验收交还。计入工单相关的准备、共用辅助作业、回收、清洁与返工。纳入可归属的工坊或供方安排的残余物处理，并将后续处理与服务实物边界分开记录。 | `diana-porter-heirloom-bands`、`diana-porter-grandfather-band`、`petra-customer-gold-band`、`crown-job-metal-custody`、`ghg-product-standard-2011` |
| `exclude_other_routes` | 相邻产品和活动 | 排除修理、改造、原件翻新、保留原件作嵌件、CPC 89320 的通用有色金属中间品铸造、单独精炼或回收、仿首饰、自营生产及任何换购、抵价或用替代金属的安排。接管前客户取得或生产黄金，以及交还后的配送、使用和寿命终止均在前景边界外。 | `unsd-cpc-3-2025`、`stephen-einhorn-custody`、`victoria-jeweller-labour` |
| `trace_foreground_fates` | 交接与释放 | 按实际去向分别记录返还客户的未用金料、回收固体金属、废品、捕集残余物和实测释放。尚留工坊的物料记入库存，第三方处理记录接收路径及责任方。按物质和受纳环境分别记录实测或有独立证据支撑的基本流释放。无法解释的金属差额保留为待查项。 | `stephen-einhorn-custody`、`crown-job-metal-custody`、`ghg-product-standard-2011` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `band_fabricate_release` | 隔离制作、整饰及婚戒交还 | `required` | 申报工坊每一个合格的单枚婚戒工单 | 自入料至验收交还的工坊服务前景，含可归属辅助作业与去向核算 | 1 项所申报的服务 |

以下各行记录可识别的交换。若有不同于所列的实际流，或另有材料、能源载体、包材组分、残余物或基本流排放跨越边界，应逐项识别并单列交换，保留实际数量、来源或接收路径。经计量证实不存在、证据待补和超出范围的去向具有不同含义。第 8 节的工单台账可独立于原生流关联使用。

### 过程：隔离制作、整饰及婚戒交还（`band_fabricate_release`）

#### 输入

##### 产品流

###### 相容实心黄金合金料（`stock_alloy_intake`）

入料时称量逐批标识且早已由客户所有的实体合金料。记录牌号、所有权及批次来源，并将后续全部流转核对至同一工单。

- 选定流：相容实心黄金合金料
- 流属性/单位：质量 / 千克
- 数量规则：每参考流可归属的实测量或分摊量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`crown-job-metal-custody`、`petra-customer-gold-band`

###### 作为投料的相容无镶石旧黄金饰件（`old_jewellery_intake`）

分别称量合格、相容的实心旧黄金饰件。工单须证明原饰件已完全转为投料，新戒没有保留原构件。

- 选定流：作为投料的相容无镶石旧黄金饰件
- 流属性/单位：质量 / 千克
- 数量规则：每参考流可归属的实测量或分摊量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`petra-customer-gold-band`、`stephen-einhorn-custody`

###### 外购电网电力（`workshop_electricity`）

记录工坊设备及可归属辅助作业的耗电。现场发电按有证据的电源分别记录，在按服务项数分摊前核对各时段计量。

- 选定流：外购电网电力
- 流属性/单位：能量 / 千瓦时
- 数量规则：每参考流可归属的实测量或分摊量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard-2011`

###### 棉质抛光轮（`polishing_cotton`）

如有使用，根据领用记录或有记录的使用寿命内实际工单用量，分摊棉质抛光轮消耗。保留可核验的材质及数量依据。

- 选定流：棉质抛光轮
- 流属性/单位：质量 / 千克
- 数量规则：每参考流可归属的实测量或分摊量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard-2011`

###### 单独领用的首饰棒状抛光剂（`jewellery_polishing_compound_bar_in`）

仅用于对合格黄金素圈进行抛光、且确有独立棒状抛光剂领用的情况。记录实际发放产品、批次及可核实的磨料身份、载体和供货状态。不同配方分别记录。棉质抛光轮或预装磨料的供货制品不能证明有独立的抛光剂投入。

- 选定流：首饰用棒状抛光剂
- 流属性/单位：质量 / kg
- 数量规则：按库存和可用退料核对并计入实际弃置量后，合格抛光作业的棒状抛光剂可归属净领用质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_band_polishing`
- 来源：`osborn-jewellery-polishing-bars`；`niosh-jewellery-manufacturing`

#### 输出

##### 产品流

###### 以客户自有黄金制作素面黄金婚戒的委托加工服务（`band_manufacturing_service`）

合格工单的一枚新婚戒仅在首次验收交还时计一项服务。暂扣件、废品、放弃订单及重复放行不得计入验收项数。

- 选定流：以客户自有黄金制作素面黄金婚戒的委托加工服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc-3-2025`、`petra-customer-gold-band`

###### 实心黄金婚戒成品（`finished_band_custody`）

记录同一已验收婚戒整饰后的净质量，并保留实测质量、合金牌号、整饰验收结果和交还凭证。

- 选定流：实心黄金婚戒成品
- 流属性/单位：质量 / 千克
- 数量规则：每参考流可归属的实测量或分摊量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`petra-customer-gold-band`、`diana-porter-grandfather-band`

###### 返还客户的未用实心黄金合金料（`unused_alloy_return`）

将实际称量后返还所有者的金料与仍存放于工坊的隔离库存分列，保留原入料标识并记录接收人及日期。

- 选定流：返还客户的未用实心黄金合金料
- 流属性/单位：质量 / 千克
- 数量规则：每参考流可归属的实测量或分摊量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`stephen-einhorn-custody`、`crown-job-metal-custody`

###### 返还客户的实心黄金加工边角料（`recovered_solid_return`）

在回收的实心边角料交给客户时称量，并记录交接去向。同一工单返工回用的料仍记在工坊内部台账中。

- 选定流：返还客户的实心黄金加工边角料
- 流属性/单位：质量 / 千克
- 数量规则：每参考流可归属的实测量或分摊量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`stephen-einhorn-custody`、`crown-job-metal-custody`

###### 返还客户的含金抛光粉尘（`captured_dust_return`）

记录确已由客户接收且单独收集称量的抛光粉尘。分列粉尘总质量与已验证的含金量，后续去向无证据时记录为未知。

- 选定流：返还客户的含金抛光粉尘
- 流属性/单位：质量 / 千克
- 数量规则：每参考流可归属的实测量或分摊量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`stephen-einhorn-custody`、`crown-job-metal-custody`

##### 废物流

###### 交外部处理的含金抛光粉尘（`captured_polishing_dust`）

按净残余物质量记录单独收集的粉尘并留存捕集及接收凭证。分别报告实测或有证据支撑的含金量，并依据实际接收凭证区分回收和处置。

- 选定流：交外部处理的含金抛光粉尘
- 流属性/单位：质量 / 千克
- 数量规则：每参考流可归属的实测量或分摊量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`crown-job-metal-custody`、`ghg-product-standard-2011`

###### 交外部处理的黄金婚戒废品（`rejected_band_treatment`）

仅记录实际交外部处理的不合格婚戒，保留交接授权、净质量和接收去向。替代成品仅在其首次合格交还时计入验收。

- 选定流：交外部处理的黄金婚戒废品
- 流属性/单位：质量 / 千克
- 数量规则：每参考流可归属的实测量或分摊量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`crown-job-metal-custody`、`ghg-product-standard-2011`

###### 废棉质抛光轮（`spent_polishing_cotton`）

若产生废弃抛光轮，记录可归属的净质量、已知金属污染及实际接收路径。单列实测金属含量，避免与粉尘台账重复核算。

- 选定流：废棉质抛光轮
- 流属性/单位：质量 / 千克
- 数量规则：每参考流可归属的实测量或分摊量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard-2011`

###### 单独转出的首饰废抛光剂（`spent_jewellery_polishing_compound_waste`）

用于实际单独收集及称量，并转交经核实接收方的废抛光剂。记录实际形态及有证据的金属含量检验。抛光剂若滞留在废轮、进入捕集粉尘或混入其他已称量批次，随实际含有该材料的物流核算。单列可用退料和留存库存。

- 选定流：首饰废抛光剂
- 流属性/单位：质量 / kg
- 数量规则：实测可归属的独立受管理移交净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_band_polishing`
- 来源：`osborn-jewellery-polishing-bars`；`epa-arts-jewellery`

###### 单独转出的婚戒抛光配套清理水性废液（`spent_band_polishing_rinse_waste`）

仅用于首次交还前的合格作业实际包括抛光后婚戒的可归属水性清理，且废液独立称量并有处理或回收移交凭证的情形。记录实际清洗介质，报告金属含量时须有代表性检验。已单独分离称量的固体从剩余液体质量中区分。排除无关槽液和后续翻新，不能由液体管理推断环境排放。

- 选定流：黄金素圈抛光配套清理废液
- 流属性/单位：质量 / kg
- 数量规则：实测可归属的独立受管理移交净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_band_polishing`
- 来源：`gemoro-polish-residue-cleaning`；`epa-arts-jewellery`

##### 基本流

###### 婚戒抛光排入室外空气的可过滤 PM10（`band_polishing_filterable_pm10_air`）

用于合格婚戒抛光工序中粒径基准相容、经独立证据核实并在实际控制后排至室外的可过滤 PM10。核实最终排口、时间覆盖与来源归属，包含另有证据支持的直接外排份额。颗粒物总质量与检验组分分开记录其计量关系。

- 选定流：黄金素圈抛光排至空气的可过滤 PM10
- 流属性/单位：质量 / kg
- 数量规则：经核实且归属工单的室外可过滤 PM10 排放质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_band_polishing`
- 来源：`niosh-jewellery-manufacturing`；`epa-arts-jewellery`；`epa-method-201a`

###### 婚戒抛光排至室外的实测颗粒态金（`band_polishing_particulate_gold_air`）

仅用于实际室外源样本的代表性检验可确定本边界内婚戒抛光颗粒态金质量，并按有记录的粒径组分以 Au 元素计的情况。核实检验方法适合该采样基质、源项覆盖及对应排气量。任何折算浓度或组分须与实际采样基准一致。不得以入料合金牌号、捕集粉尘组成或工单金属短缺作为室外 Au 排放凭证。

- 选定流：排至空气的颗粒态金（以 Au 计）
- 流属性/单位：质量 / kg
- 数量规则：经核实且可归属的颗粒态 Au 排放质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_band_polishing`
- 来源：`epa-arts-jewellery`；`osha-particulate-element-assay`

仅在物质、受纳环境及数量有工坊证据时增列原子基本流。按实际身份记录抛光清理用水及单独领用的清洁介质，留存用量及去向。保留捕集与场外交接证据，计量无法确认是否释放时将该排放路径报告为待查。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `subdivide_and_assign_load` | 设备及共享能源 | 优先使用工单独立计量、设备读数或按工单记录的领用量。对无法细分的实测共享时段，用实测设备负荷乘以使用时长确定工单权重，再除以同一时段所有使用者的权重之和。仅当各负荷经证据证实相近时采用单独的工时比例。对不同的辅助设备，采用与其相关的物理指标，例如实测抽排风量乘以运行时间。将各份额与原始总表核对，从共享余量中扣除重复覆盖的分表用量，并记录间接分摊的证据和敏感性。 | `ghg-product-standard-2011` |
| `assign_failed_job_burdens` | 同单返工、废品与放弃工单 | 将准备、等待、受控回收、不合格尝试和获准重制的负担归于产生该活动的工单，所有内部返工流转保留同一标识。全部失败或尚未完结的订单不产生已完成服务。将未结束工单的负担结转到其后续处置，放弃工单的负担单列。仅在可论证同类合格工单的代表性集合并始终一致归属时，才可纳入该集合。报告纳入规则和负担，避免漏计或重计失败作业。 | `crown-job-metal-custody`、`ghg-product-standard-2011` |
| `custody_without_credit` | 婚戒、归还金料与残余物 | 验收服务承担可归属的加工及辅助作业。婚戒和返还给客户的金属另作实物交接核算，勿按金价或退款价值分摊，勿假定回收、避免负担或共产品抵扣。依据实际记录将残余物处理仅一次归入责任阶段。如有单独出售的产出，另行确定范围及分配方法。 | `unsd-cpc-3-2025`、`stephen-einhorn-custody`、`crown-job-metal-custody`、`ghg-product-standard-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

使用统一去标识化工单号建立以下独立工坊台账。核对工坊、作业周期、计量时段与实体料标识。保留实际校准计量，采用其他方法时记录原因和不确定性。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_title_release` | `band_fabricate_release` | 工单保管链及已验收参考服务 | 工单、接管凭证、加工发票或结算凭证及验收签认 | 去标识工单和实物批次、既有所有权声明、加工期间及产出所有权条款、单列加工费及结算、约定与实测的戒围及牌号、截面或宽度及整饰、验收婚戒号与日期 | 将凭证对应至同一工单，确认无替代料、无保留旧件构件、无供方自有合金掺入。在交还前记录已纠正事宜。要求留存首次客户验收凭证，可采用具备日期且可追溯的电子验收。 | 服务项数及单列的实物婚戒件数 | 每次接管、检验、纠正和首次验收交还 | 自工单接料至首次验收和有记录的订单结账 | 申报工坊及有记录的入料点和交还点 | 对每个合格工单及验收婚戒去重，每次匹配的交还仅计一项服务，例外和取消工单单列。 | 签署的订单或等效所有权条款、接管凭证、分项发票及付费加工凭证、实物检验和验收记录 |
| `cp_job_metals` | `band_fabricate_release` | 收取金料、放行婚戒净质量、返还金属及库存 | 工单金属台账和经校准的天平记录 | 标识及牌号、物理形态、期初期末库存、原始读数及单位、皮重、天平校准和分辨力、验收婚戒净质量、未用退回、可回收固体、废品、重制、时间和接收批号或接收方 | 入料时标识并隔离工单。称量净入料、去包装的验收成品、每项返还或废弃物及工单期末库存。分别保留在制品和残余物库存，内部流转不重复计为跨界。用已记录的合金证据确认来料相容性。 | 千克净质量并保留原始读数单位 | 每个库存截止点、入料、处置及验收交还 | 同一工单从期初库存至工单结束，或截至申报期末库存 | 工坊内隔离料接收点、工作台、库存点和交接点 | 各外部去向仅计一次实物流。按同一金属计量基准核对工单，并报告无证据解释的差额。 | 适合工单质量的校准和皮重记录、合金记录、流转标识、交接凭证及去向记录 |
| `cp_job_utilities` | `band_fabricate_release` | 实测及分摊的能源与工坊投入 | 分时段计量、设备运行记录及物料领用记录 | 表计、时间和单位、覆盖设备、起止读数、区间、负荷及使用时间、其他工单、待机及准备、抽排覆盖、耗用品及用量 | 先记录直接计量，再记录共享余量。与上级总表核对，将设备活动匹配到具体工单或可比较的工单群，验证负荷或风量依据。记录各项可识别耗材的领用及实际消耗。 | 电力用千瓦时，其他投入按实测能源或材料单位，时间及负荷保留观测单位 | 每个匹配计量时段、设备事件和可归属领用 | 覆盖为该工单或匹配组提供服务的作业、准备、清洁、待机及整饰时段 | 申报工坊电路和适用的共享辅助系统，记录归属依据 | 每项单列能源或材料仅汇总一次直接计量与有证据的物理份额，披露未覆盖时段和待查份额。 | 带时间的原始计量、覆盖图或登记表、校准或设备证据、总分表核对及归属敏感性 |
| `cp_fates_and_release` | `band_fabricate_release` | 残余物、可回收材料及确认释放 | 残余物接收记录、交接凭证及现场观测 | 工单标识、材料及状态、残余物总质量与有证据的金属含量、收集点、去向、保管人、日期及处理回执、实际排放的出口和方法、限制 | 按单一物料记录实际交接和去向。对成分不均的粉尘或废耗材，记录取样或检验和不确定性后计算其所含金属。依据适用的现场数据、受纳环境和不确定性表征实测直接排放。无法解释的差额作为证据缺口调查。 | 按流和实测金属基准分别记录千克，保留检验和监测的原始单位 | 每次收集、盘点、交接或监测事件 | 与工单周期匹配，并关联之后有凭据的交接以及结转库存标识 | 工坊捕集点和首次接管点，或已测的受纳环境 | 分别核对收集、返还、废弃、留存以及有独立证据的排放数量。残余物去向和上下游连接各核算一次。 | 实际交接确认或处理回执、经校准的称量、检验覆盖或现场监测、检测限及不确定性 |
| `cp_band_polishing` | `band_fabricate_release` | 单独领用的抛光剂、抛光残余物及实际室外 PM10 和 Au | 操作台、库存、捕集、移交及排放记录 | 工单及婚戒标识、实际整饰工序、抛光轮及抛光剂批次配方、期初期末库存、领用、退回、捕集及旁路、独立废物净质量和保管接收方、实际排口和受纳介质、采样时间、排气量、粒径和实验室 Au 检验基准及检出限 | 将已识别的单件物料和实际抛光追溯至已结合格验收工单及各实际去向。分别观察捕集、内部回流和最终室外排口。共用捕集设施和排口采用不重叠时段或有独立依据的归属。 | kg、原始检验单位、mg/m3 和相容的 m3 | 每次领用、独立移交及实测排放时段 | 匹配实际作业和排放覆盖至合格批组结清 | 声明整饰区、接收处理点及室外实际排口 | 每参考流 | 供应及工单记录、独立转移与扣皮称量、核实排口匹配、样品基质、空白及检验验证 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_accepted_services` | 服务分母 | 统计在工坊有记录地首次验收交还了一枚婚戒的独立合格工单。汇总可归属交换总量时使用同一工单标识，仅当服务项数大于零时归一。 | cp_title_release、已验收工单及婚戒标识、签认或有记录的交还、报告期截止点 | N，已验收服务项数 | `unsd-cpc-3-2025`、`petra-customer-gold-band` |
| `assign_shared_electricity` | workshop_electricity | 在每一个匹配时段，从上级总表量扣除互不重叠的直接实测负荷。以实测共享余量乘以工单的物理权重，再除以该时段所有使用者的权重之和。直接归属电量与各分时份额仅汇总一次。 | cp_job_utilities、匹配的总表及互不重叠直接读数、实测负荷与时长权重、适用的待机基准 | 可归属工单的千瓦时用电及覆盖与不确定性 | `ghg-product-standard-2011` |
| `calculate_band_polishing_fates` | 实际抛光剂用量、受管理残余物、可过滤 PM10 和实测颗粒态金 | 抛光剂净用量为归属期初存量加本工单领入，减期末存量和可用退料，抵消内部再领用。各单独转出的废物净质量只计一次，并独立记录有证据的组分含量。采用室外实际排放实测质量，或采用同一物理基准及时段的排口 PM10 或 Au 浓度乘实际排气体积，再换算为 kg。仅对同一代表性排口物料和粒径基准，方可将检验组分与已独立核实的总质量相乘。Au 包含于 PM10 总量时标明为其中组分，不得把同一质量再次加入总量。核对留存库存、保管退回、处理、回流及实际室外排放，捕集效率不重复应用。仅将有证据的金含量记入元素金台账。缺口应保留，不得由台账差额推算排放。按原验收婚戒基准归一化一次。 | `cp_band_polishing`、`cp_job_metals`、`cp_fates_and_release`、`cp_title_release` | 可归属的净投入和废物质量、有直接证据的环境质量和 Au 组分及缺口 | `niosh-jewellery-manufacturing`、`epa-arts-jewellery`、`epa-method-201a`、`osha-particulate-element-assay` |
| `normalize_job_exchange` | 所有清单行 | 将可归属交换总量除以同批组同报告期内大于零的 N。保留分子的原始单位，服务和实物记录均按同一基准归一化。 | 交换数量（含 calculate_band_polishing_fates）、有证据的共享份额、匹配的合格批组、N | 保留原分子单位的每参考流交换量 | `ghg-product-standard-2011` |
| `reconcile_job_metal` | 金属数量及去向 | 按同一质量基准，对比期初金属加称量的收取金属，与期末金属、验收婚戒、未用退料、回收移交料、已移交废品及残余物和有独立证据的直接释放之和。各流如含其他物质，对各项统一使用有证据支撑的合金当量或元素金含量，并注明基准和不确定性。保留不明差额并与实测释放区分。 | cp_job_metals、cp_fates_and_release、净质量、库存、材料口径、检验和交接证据、不确定性 | 选定质量基准下的工单金属差额及记录的不确定性 | `crown-job-metal-custody`、`ghg-product-standard-2011` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_job_chain` | 验收和保管 | 要求匹配的实物料标识、可追溯所有权、单独支付加工费的凭证、经确认的新成品和实际交还。后续去向关联至原工单，不另计服务。 | 同单接收凭证、生产记录、收费凭证、验收登记和实体保管历史 |
| `quality_scale_and_fates` | 婚戒质量、残余物及金属平衡 | 使用经校准且分辨力适宜的设备，统一单位和皮重。纳入天平、检验、采样和库存的不确定性，并在评估前确定有场址依据的核对容差。未闭合去向记入库存或作为证据缺口披露。 | 天平适用性、原始读数、校准、批次成分检验、接收或抽样凭证及注明日期的库存 |
| `quality_attribution` | 能源用量及代表性 | 将计量和资源估算匹配至工单周期和路线。报告覆盖范围、原始证据的使用、间接负荷的敏感性、未覆盖的时段及相关处理。按同类工艺、工坊、投料和工单整饰评估可比性。 | 带日期的计量和运行记录、直接读数、间接计算、领用和范围声明 |
| `quality_quantitative_limits` | 所有模型数量 | 商业案例支持服务路线及计量类别。婚戒质量、进料量、成材率、电耗、废品、残余物回收、排放量和加工成本均无可通用的默认数值。采用工坊实测数据并报告覆盖缺口。 | 工单专用记录及来源适用性评估 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_contract_and_newness` | 适用性 | 要求同一工单证明客户事前及持续拥有所有权、实物隔离和连续保管、独立付费加工、合格来料、无镶石实心素面新戒，以及首次验收交还。替换金料、掺入供方库存、原件维修、原件嵌入或独立交易金料均不合格。现场证据缺失或矛盾时需审查。 | `unsd-cpc-3-2025`、`petra-customer-gold-band`、`victoria-jeweller-labour`、`stephen-einhorn-custody` |
| `validate_reference_and_mass` | 验收及清单 | 要求唯一服务参考产出，每个合格婚戒工单仅计一次首次验收，并有对应实物的实测正净质量，同时确认牌号和整饰。校验分母匹配且大于零、各行单位一致。货物流、发票数量、留置样品或毛重均不能证明服务量。 | `unsd-cpc-3-2025`、`petra-customer-gold-band`、`diana-porter-grandfather-band` |
| `validate_resources_and_fate` | 能源覆盖、金属核对及去向 | 将直接归属及分摊用量与实测共享及独立投入核对。在证据支撑的不确定性内闭合金属台账，或解释并标记未解释差额。每项声称实际返还、回收、处置或排放均须有证据。台账差额或缺少监测均不足以证明某项释放或零排放。 | `crown-job-metal-custody`、`ghg-product-standard-2011` |
| `validate_linked_data` | 原生身份及预定用途 | 确认每个已连接交换及服务参考流的原生流身份、属性和单位相容。报告未验证的身份及无法完成的检查。印记、再生成分、金属节约或完整首饰足迹声明须有独立且适用的证据。 | `unsd-cpc-3-2025`、`ghg-product-standard-2011` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 适用审查后，存证工坊服务可用作 `secondary_dataset` 或 `background_dataset` |
| downstream_use | 在匹配的客户自有婚戒实物模型中，仅连接一次加工环节。实体黄金及适用上游材料另行且仅一次核算。 |
| allowed_use | 评估所声明工坊的路线、客户所有权、隔离投料、实心素面新戒、戒围和整饰、验收和首次交还 |
| excluded_use | 完整首饰生命周期、黄金婚戒销售、代表性维修或精炼、金料来源声明、印记验证或通用再生金足迹声明 |
| required_metadata | 工单和保管链、收费和所有权证据、工坊与周期、投料牌号与来源、生产路线、合格婚戒规格与净质量、库存及处置、用电覆盖和共享负荷基础 |
| required_quality_disclosure | 计量、材料核对和分摊不确定性、单独建模的处理、背景连接、身份验证和未覆盖项 |
| update_trigger | 材料路线、所有权安排、关键整饰或制作工艺、交接或处置路线、验收方法或资源或计量覆盖改变 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | [联合国统计司 CPC 3.0 解释性说明，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | PDF 第 189、470、473、480、485、487 页。区分贵金属货物、首饰维修、外包制造的所有权及收费、基本贵金属制造、珠宝或仿首饰制造服务以及有色金属中间品铸造。 |
| unsd-isic-3211 | official_guidance | [联合国统计司 ISIC 第四版 3211 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3211) | 界定贵金属首饰制造活动，以及历史 CPC 2.1 的 88902 对照。现行加工服务边界以 CPC 3.0 解释性说明为准。 |
| diana-porter-heirloom-bands | literature | [Diana Porter，Alex 的定制故事](https://www.dianaporter.co.uk/blogs/news/bespoke-stories-alex) | 案例分别记述为 James 制作的抛光传承黄金婚戒，支持完工样式及纳入制作的内侧刻字。案例中另一枚戒指带宝石。 |
| diana-porter-grandfather-band | literature | [Diana Porter，Josie 与 Phil 的定制故事](https://www.dianaporter.co.uk/blogs/news/josie-phils-bespoke-wedding-rings-story) | 记述用 Phil 祖父传下来的黄金制作一枚新的抛光婚戒，定性支持饰件及材料来源。 |
| petra-customer-gold-band | extension_guidance | [Petra Jewellery，来料重制素面婚戒](https://petrajewellery.com/remodel-collection/remodelled-plain-band) | 用客户自有黄金新制素面婚戒的公开加工报价，另行计价可选镶石。所述用料和价格仅对应该供方的示例。 |
| stephen-einhorn-custody | extension_guidance | [Stephen Einhorn，定制珠宝知识库](https://www.stepheneinhorn.co.uk/pages/knowledge-base) | 客户金料单独分批及未用金属返还或约定处置。其他较宽范围的服务有可能添加供方金属。 |
| victoria-jeweller-labour | extension_guidance | [Victoria Jeweller，重制与定制常见问题](https://www.victoriajeweller.com.au/faq-custom-jewellery-designers) | 用客户金料制作新款简单饰件，单独收取人工费，并区分抵价安排。 |
| crown-job-metal-custody | extension_guidance | [Crown Jewelry Casting，商务条款及客户贵金属保管政策](https://www.crownjewelrycasting.com/legal) | 客户来料称量、按工单记录加工重量、返料、损失、实物保管和开票的商务做法，整体服务还包含工业铸造及其他合金和整饰选项。 |
| niosh-jewellery-manufacturing | official_guidance | [美国 NIOSH，首饰制造行业资料](https://stacks.cdc.gov/view/cdc/178956/cdc_178956_DS1.pdf#page=8) | 印刷版第 339–342 页整饰及表 2 说明实际抛光磨料和金属颗粒产生，仅采用机理，不转用职业接触量。 |
| osborn-jewellery-polishing-bars | handbook | [Osborn 首饰抛光棒产品资料](https://www.osborn.com/en-us/brands/dialux~b22407) | 独立供应的棒状抛光耗材及可用于黄金的实例，配方、牌号及量由工单核实。 |
| epa-arts-jewellery | official_guidance | [美国环保署，艺术工艺环境健康与安全指南](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1003I69.TXT) | 第 5.3 节与金属粉尘段给出首饰清理、磨抛颗粒和材料残余路径，不将其他材质或后处理带入。 |
| gemoro-polish-residue-cleaning | handbook | [GemOro 首饰超声清洁设备手册，第 15 页](https://products.riogrande.com/content/Instruction-Sheets/GemOro-Ultrasonic-ThreeQuart-IS.pdf#page=15) | 黄金及首饰可从水性清理中移除抛光剂的供应商示例。设备、介质及去向由工坊记录核实。 |
| epa-method-201a | official_guidance | [美国环保署 Method 201A](https://www.epa.gov/sites/production/files/2019-08/documents/method_201a_0.pdf#page=1) | 第 1–3 节说明实际固定排口可过滤颗粒物的粒径及质量计量基准。 |
| osha-particulate-element-assay | official_guidance | [美国 OSHA ID-121，空气颗粒元素检验](https://obis.osha.gov/dts/sltc/methods/inorganic/id121/id121.pdf#page=2) | 第 1 和 1.3 节列出滤膜颗粒态 Au 的元素质量检测，并说明元素分析不区分粒径或化合物。室外源采样基准须独立验证。 |
| ghg-product-standard-2011 | standard | [WRI 与 WBCSD，产品生命周期核算与报告标准](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 第 8 至 10 章关于场址数据采集、过程细分和物理分配、质量和不确定性。不据此引用工坊运行数值。 |
