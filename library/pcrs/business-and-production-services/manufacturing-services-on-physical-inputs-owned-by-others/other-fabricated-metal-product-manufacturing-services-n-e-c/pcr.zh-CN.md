---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-fabricated-metal-product-manufacturing-services-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客供低碳钢板平面标牌车间制造服务

## 1. 范围与适用性

本规则适用于固定车间单独收费、首次制造一块全新无涂层低碳钢平面标牌的服务。标牌是办公室或商铺使用的完整名称或标志牌，不带电、不发光，由客户已有所有权且可识别的钢板制成。客户必须始终保有主要钢板及其制成标牌的合法所有权。工单须证明车间制造单独收费，完整钢标牌按经批准的工单版次首次验收并交还。车间可接管实物而不取得所有权。

应区分完整标牌制造、仅交付毛坯或未完工件的单独切割或机加工、另行签约的涂层或表面处理，以及对已有标牌的刻字、翻新或维修。本规则排除涂漆及覆层、电镀、湿式精整、多件装配、承重支架、电气或发光显示设备、道路及交通管制标志、军用制品、现场安装、仅提供设计或广告的服务，以及车间自有成品的销售。如果切出的裸钢标牌已经是订购的完整成品，且无需再制造，经合格验收后可纳入。仅交付切割中间件、样件或仅完成首件检验的情形不适用。

联合国统计司 CPC 3.0 第 88 大类说明将以他人所有实物投入为对象的收费加工与自营产品制造区分。本规则为 88739 的较窄适用范围。ISIC 第 4 版 2599 类明确包含不带电的金属标牌制造，CPC 3.0 商品细类 42999 包含贱金属标牌。商品分类描述跨越厂门的实物，与服务分类分开。Stroud’s 介绍已完工的低碳钢商用标牌实例、工单报价、到店提取及客户供料选项。Platinum Signs 区分毛坯切件与车间完工制品，并说明首件检验与经核准的客供材料。Laser Alliance 也提供客供材料、定制标志和到店提取。上述公开实例说明此服务范围可行。具体工单的收费、连续法定权属、完工及首次交还须以其原始记录为准。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-fabricated-metal-product-manufacturing-services-n-e-c |
| classification_refs | CPC 3.0 其他未另分类的金属制品制造服务，适用其较窄的服务范围 |
| covered_products | 以可追溯的客供自有钢板收费首次制造并在车间交还一块全新、无涂层、单片平面的低碳钢办公室或商铺名称或标志牌 |
| excluded_products | 未完工切件、另行签约的表面处理、已有标牌维修或刻字、带涂层或装配式标牌、承重装置、电气或发光标牌、道路或交通标志、军用制品、设计、广告、现场安装及成品销售 |
| representative_product | 普通办公室或商铺单独委托制作的平面不发光低碳钢名称或标志牌 |
| production_route | 接收可识别的无涂层低碳钢板，开展可归属的车间加工及同单所需的干式边缘精整，记录符合性并首次验收交还 |
| market_state | 厂门完成一项服务；新制合格标牌交给连续保有所有权的客户或其授权接收方 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 收费车间制造服务，将完整低碳钢平面标牌交还其所有人 |
| How much | 一个符合范围的单件工单交还的一块完整合格标牌 |
| How well | 按工单批准版次记录所需名称或标志、尺寸含厚度、以及约定的裸钢表面与边缘状态是否符合要求 |
| How long or cycle | 自验收接管可识别钢板起，经制造、纠正至车间首次合格交还，并包括可归属的场址残余物记录结清 |
| reference_flow_link | `accepted_sign_fabrication_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一块合格客户自有低碳钢标牌的收费车间制造服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品计数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 单独列明的制造费; 来料与产物连续权属的证明; 车间及交还厂门; 工单编号、核算期及截点; 钢板批次、牌号、裸钢状态及厚度; 批准的工单版次、尺寸及名称或标志符合性; 完工及首次验收记录; 授权接收方与交还记录; 返工、保管及残余物实际去向 |

分别识别服务产出及对应的实体标牌。标牌的可追溯净质量用于钢材保管平衡，也可支持相容的下游商品模型。钢板质量、标牌成品质量、发票金额和检验次数均不可作为服务分母。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_first_handback` | 服务产出 | 物品数量 | Item(s) | 依据唯一完工合格标牌及合格工单首次车间交还的签署凭据确定服务数量。初检不合格而纠正后验收的标牌只计一次。样件、未完工件、重复记录、拒收件或待定件均不计入。 |
| `measure_net_steel` | 钢材保管交接 | 质量 | kg | 采用校准衡器去皮称量或可审计的同批称重记录，以统一的金属净质量记录。单独称量验收标牌，扣除运输包装、遮蔽材料和夹具；按批记录期初、期末、领用及退回。区分收集混合残余物的总量和有证据的钢材贡献量。 |
| `reconcile_meter_units` | 外供电力 | 能量 | kWh, MJ | 将原始 kWh 记录及电表层级与同一工单及覆盖时段匹配。仅在清单采用 MJ 时将 kWh 乘以 3.6，保留原始读数，并确保重叠计量范围只计一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已由客户持有并可识别的无涂层低碳钢板，按已签车间工单验收入管 |
| starting_condition_role | 上游制钢及厂外入场运输完成后接收的实体客户财产 |
| product_classification_scope | 在客户连续保有所有权的条件下，收费首次制造完整不带电的低碳钢平面办公室或商铺名称或标志牌，至车间首次验收交还 |
| recursive_input_rule | 同一工单的在制加工、重复检验、交还前授权纠正及内部重新领用均属于内部活动。跨厂门退回的实物按实际状态记录为客户财产交接。来料不得为既有成品标牌。 |
| upstream_dataset_requirement | 对实际车间供应投入与公用工程负荷各关联一次，按研究所需关联有据的残余物处理。相容的客户商品研究应将适用的上游钢板和厂外运输各关联一次，并将实物交还与本服务关联。 |
| disclosure | 声明车间、覆盖活动与时段、存货截点、材料与权属证据、批准的工单版次、验收及交还、处理责任、排除项、未解决的数量和不确定性。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_order_and_title` | 工单、接收及厂门 | 将单列费用、钢板批次、完整制品首次验收及交还与同一工单匹配。须有确证证明同一客户始终拥有主要钢板和制成标牌。仅购买图纸、提供标志图案或收到报价无法证明对实体钢材的所有权。 | `unsd-cpc3-metal-service-notes`; `unsd-isic4-metal-articles`; `stroud-metal-signs`; `platinum-workshop-finishing`; `laser-alliance-material-orders` |
| `boundary_workshop_stages` | 可归属的场址活动 | 纳入收料、分拣与短时暂存、厂内搬运、准备、制造、同一费用范围内所需的合格干式边缘精整、检验、同单交还前纠正、实际使用的交还包装及可归属车间公用工程、厂内残余物管理。厂门事件须同时具备首次完工验收与向同一所有人或其授权接收方实体交接。后续残余物接收凭证用作去向证据。 | `stroud-metal-signs`; `platinum-workshop-finishing`; `ghg-product-standard` |
| `boundary_separate_activities` | 上下游活动及资源 | 独立服务边界排除钢板制造、厂门外运输、纯设计工作、单独签约的处理、安装、使用及标牌寿命终止阶段。按研究约定，将车间供应的适用资源上游负荷计入一次。说明基础设施和其他排除项处理，标记实质性覆盖缺口。 | `unsd-cpc3-metal-service-notes`; `unsd-cpc3-metal-sign-goods`; `ghg-product-standard` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `sign_workshop` | 标牌车间制造与首次交还 | required | 每个符合范围的单件工单 | 汇总的门到门过程，包含接收、制造与纠正、检验、实物保管及处置 | 1 Item(s) 服务参考流 |

使用相互关联的三份场址台账，分别记录收料保管、制造活动及首次验收交还。各清单行采用同一个已结清工单。若收料、设备、除尘或检验记录覆盖其他作业，应对其他工单进行实物区分，并按第 7 节分配共用公辅。对范围内有证据的其他物料、能源、包装单品、废物或基本流，应补充独立且相容的原子交换；其身份或数量未明确时披露覆盖限制。

### 过程：标牌车间制造与首次交还（`sign_workshop`）

#### 输入

##### 产品流

###### 客供低碳钢板（`consigned_mild_steel_sheet`）

对进入本工单保管的无涂层低碳钢板按批称重记录。原生钢板身份表示实体钢材，不提供牌号、数量、场址背景数据或权属假设。

- 选定流：钢板材 `13082a6a-e820-45ec-89f5-3c2c3650495b`
- 流属性/单位：质量 / kg
- 数量规则：本工单验收入管钢板的去皮净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_steel_custody`
- 来源：`unsd-cpc3-metal-service-notes`

###### 外购电网电力（`purchased_grid_electricity`）

计入已覆盖车间活动中互不重叠的实测电量及按物理因果分配的电量，包括局部除尘及合格范围内返工。保留电网地区、时段及实际供电证据以匹配上游供方。

- 选定流：外购电网电力
- 流属性/单位：能量 / MJ
- 数量规则：车间可归属外购电量，按需由原始计量 kWh 换算
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：规则依据（`source_rule`）
- 来源：`ghg-product-standard`

###### 外购气态氮（`purchased_nitrogen_gas`）

实际工单记录表明有气态氮消耗时，将外供氮气单独入账。依据工单专用计量或可审计的实物分配量确定用量。

- 选定流：外购气态氮
- 流属性/单位：质量 / kg
- 数量规则：实际使用时，工单可归属的有据氮气净用量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：规则依据（`source_rule`）
- 来源：`ghg-product-standard`

###### 外购气态氧（`purchased_oxygen_gas`）

实际工单记录表明有气态氧消耗时，与外购氮气及任何基本流分开记录。

- 选定流：外购气态氧
- 流属性/单位：质量 / kg
- 数量规则：实际使用时，工单可归属的有据氧气净用量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：规则依据（`source_rule`）
- 来源：`ghg-product-standard`

###### 边缘干式精整用砂带（`dry_edge_abrasive_belt`）

仅在同单边缘精整实际消耗砂带时记录。多工单共用砂带时，依据实际使用证据确定归属耗用份额，并核对剩余份额。

- 选定流：边缘干式精整用砂带
- 流属性/单位：质量 / kg
- 数量规则：实际使用时，工单可归属的有据砂带质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：规则依据（`source_rule`）
- 来源：`ghg-product-standard`

###### 交还使用的瓦楞纸箱（`corrugated_box_for_handoff`）

实际由车间供应瓦楞纸箱时予以记录，保存实测包装净质量并从标牌净钢质量中排除。其他包装组件单独识别。

- 选定流：瓦楞纸箱
- 流属性/单位：质量 / kg
- 数量规则：实际使用时，工单可归属瓦楞纸箱的实测净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：规则依据（`source_rule`）
- 来源：`ghg-product-standard`

#### 输出

##### 产品流

###### 已验收的标牌制造服务（`accepted_sign_fabrication_service`）

在首次确认合格并交还可匹配工单的完整标牌时，记录一项符合范围的已完成付费服务。独立的标牌交接行记录交还的实物。

- 选定流：一块合格客户自有低碳钢标牌的收费车间制造服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：类别通用（`generic`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：规则依据（`source_rule`）
- 来源：`unsd-cpc3-metal-service-notes`

###### 合格标牌实体交还（`accepted_sign_custody_return`）

记录在客户保持所有权条件下交还的完整合格标牌去皮净质量，并关联放行台账中的同一件实体。该交接不产生单独商品销售或重复的钢材上游负荷。

- 选定流：验收合格的办公室或商铺无涂层低碳钢标牌
- 流属性/单位：质量 / kg
- 数量规则：合格标牌除去包装后的实测净钢质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：规则依据（`source_rule`）
- 来源：`unsd-cpc3-metal-sign-goods`

###### 向所有人退回合格未用钢板（`unused_mild_steel_sheet_return`）

按实物保管交接记录实际退还所有人的可使用余料。将完整或可继续使用的钢板与废钢分别入账。原生钢板身份表示实体存料，不新增供料负荷。

- 选定流：钢板材 `13082a6a-e820-45ec-89f5-3c2c3650495b`
- 流属性/单位：质量 / kg
- 数量规则：若发生，实际退回的有据可使用钢材去皮净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_steel_custody`
- 来源：`unsd-cpc3-metal-service-notes`

###### 不合格标牌作为客户财产退回（`rejected_sign_owner_return`）

经所有人指示退回不合格标牌时，单列实测净质量及实物接收记录。该件不计为已完成服务，也不得重复计为已处置废钢。

- 选定流：退还所有人的不合格无涂层低碳钢标牌
- 流属性/单位：质量 / kg
- 数量规则：若发生，实际退回不合格标牌的有据钢材净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：规则依据（`source_rule`）
- 来源：`unsd-cpc3-metal-service-notes`

##### 废物流

###### 分选的低碳钢新废料（`new_steel_scrap_to_treatment`）

计量分选后移交处理的无涂层低碳钢新废料。报废试制标牌仅在实际进入相同废物流时计入。核实接收方与实际去向，避免与客户退回件、细残余物或产品重复记录。

- 选定流：新钢废料 `5167d5e7-226b-412d-9262-1705043ebedf`
- 流属性/单位：质量 / kg
- 数量规则：实际移交有据处理路线的新废钢净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_offcut_waste`
- 来源：`ghg-product-standard`

###### 捕集的干式加工颗粒废物（`captured_steel_workshop_dust`）

干式颗粒物分流捕集时，采用去皮实测，并识别收集来源及实际接收方。捕集物作为受控废物流，钢材平衡中仅纳入有独立证据的原钢板贡献量。

- 选定流：无涂层低碳钢加工捕集的干式颗粒废物
- 流属性/单位：质量 / kg
- 数量规则：若发生，可归属工单的实测干式捕集废物净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：规则依据（`source_rule`）
- 来源：`ghg-product-standard`

###### 废弃干式边缘精整砂带（`spent_abrasive_belt_to_treatment`）

在实际弃置砂带时，记录可归属的废物量及所报处理情况，核实接收方。已在独立颗粒物废物流中计量的脱落物不再重复加入。

- 选定流：干式边缘精整废砂带
- 流属性/单位：质量 / kg
- 数量规则：若发生，可归属工单的实测废砂带净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：规则依据（`source_rule`）
- 来源：`ghg-product-standard`

##### 基本流

###### 有证据的直接室外颗粒物排放（`unsized_air_particulate_release`）

仅在有证据表明颗粒物直接排入室外空气，且清单表达的粒径和空气子环境均未特指时使用此流。已知实测细分类型时使用相应独立且经核实的流。总量与分项不得重复，不得由捕集废物外推排放，也不得对未知量填零。

- 选定流：颗粒物，粒径未特指 `0ce3dedb-caca-407b-a856-a90470eb8ec0`
- 流属性/单位：质量 / kg
- 数量规则：实测或有独立证据、可归属于工单的直接排放质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_air_release`
- 来源：`ghg-product-standard`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `assign_metered_support` | 共用车间用电 | 优先归入工单直接计量值。对于各个剩余共用计量电量池，记录与其用电有物理因果关系的参数，例如同一设备或除尘区域按实测负荷加权的状态运行时间。分配覆盖的各工单和其他用电，核对分配份额与电表总量。披露未结清时段、覆盖不足及显著未分摊电量。收费、单独采用标牌质量、单独采用车间面积份额或单独采用设备额定功率均不可作为电量分配依据。 | `ghg-product-standard` |
| `retain_attempts_and_zero_count` | 准备、纠正及失败件 | 将可归属的试作、失败切件、同单重做、边缘纠正、复检、公辅消耗和残余物均计入致使其发生的工单。成功交还只计一次。完全失败工单的负荷与经证实的去向单独记录。服务数量为零时单位服务值未定义，不得并入无关的合格工单。 | `platinum-workshop-finishing`; `ghg-product-standard` |
| `assign_residual_and_return_fates` | 钢材交接、回收与处理 | 区分服务完成、交还合格标牌、交还未用合格钢板、向所有人退还不合格标牌及单独称量的废物。按实际状态、权属和接收证据确定每部分去向。交付授权回收方须有可查实的处理路线并声明研究约定。废钢收入不能证明存在独立功能的共产品，也不能作为核算原生钢替代收益的依据。 | `unsd-cpc3-metal-service-notes`; `ghg-product-standard` |

## 8. 前景数据采集、计算与质量规则

采用场址测量和原始工单记录。分类和商业资料支持产品和交易范围，但未提供可移用于标牌质量、消耗、废料、无组织排放、收集颗粒物或拒收件的实测范围。分开记录实测、有物理依据的分配、已评估但未量化、证实未发生及缺失值。台账可独立支撑取证，不因原生交换身份待核而停止记录。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_title` | `sign_workshop` | 工单适用性与客户保有权属 | 生效协议、费用及交接凭证 | 工单及单列费用; 所有人; 材料批次及牌号; 制成品权属; 接收方授权; 场址及日期 | 将实体投入及制成品的签署权属条款与收料、首次交还记录匹配，要求有单立制造费用的发票、支付记录或等效交易证据。 | 工单及事件 | 每个工单及外部实物交接事件 | 自工单生效至首次交还 | 收料点及车间厂门 | 按工单、确认的所有人、批次、放行及交接匹配并区分保管责任和所有权。 | 已签工单、收料、费用证据及交还 |
| `cp_steel_custody` | `sign_workshop` | 领用钢板及合格未用退料 | 批次移动与去皮质量台账 | 期初; 收料; 领用; 退回; 期末; 工单及批次; 钢材牌号和状态; 皮重; 校准 | 使用经校准的衡器计量工单净钢材或采用可追溯的等效称量记录，分离包装及夹具并核对同批次移动。 | kg | 每次收料、领用及退回，期初及期末清点 | 自钢板验收到工单截点 | 收料、暂存及厂门 | 每参考流 | 批次记录、实测净质量、衡器及适用时签字的合格未用退料交接 |
| `cp_workshop_energy` | `sign_workshop` | 直接与共用用电 | 电表记录、运行日志及电量池范围图 | 电表及上级标识; 时段; 读数; 重叠; 供电地区; 状态持续时间及实测负荷; 其他负荷; 分配参数; 已分配及未分配量 | 将运行活动及相应支持负荷和放行前作业与互不重叠的读数关联。先细分直接计量范围，再论证及核对各剩余电量池。 | kWh，需要时用 MJ | 每个相关计量时段及结单时 | 收料和准备至首次交还及纳入的支持活动 | 指定车间内已识别设备、除尘及检验区域 | 每参考流 | 校准、电表层级、原始读数、事件记录及电量池平衡 |
| `cp_job_auxiliaries` | `sign_workshop` | 分别识别的非钢投入品 | 领用、消耗及库存记录 | 单品身份及组成; 供应单据; 实物单位; 领用; 未用退回; 工单及相关时段 | 逐项核对实际使用的耗材和包装的领用、未用退回及期初或期末库存。气体采用实测质量或有条件记录的换算，分别记录每种气体及每个包装单品。 | kg 或换算前有据的实物单位 | 每次领用或库存截点 | 准备至交还 | 车间单元、库房和交还点 | 每参考流 | 库存移动、实物供应凭证、计量依据及适用时的可追溯换算 |
| `cp_sign_release` | `sign_workshop` | 完整标牌、验收及财产交还 | 匹配的工单、检验、纠正和交接记录 | 工单与标牌标识; 材料批次; 批准版次; 名义及实测尺寸与厚度; 名称或标志符合性; 表面和边缘准则; 结论; 标牌净质量; 日期、接收方及授权 | 将检验及纠正处置、首次完整验收与已签署实体交接关联。用校准衡器称量除去包装的合格标牌。保留全部失败尝试，单独报告最终验收数量。 | Item(s)，保管交接另用 kg | 每个试制件、检验及交接事件 | 自收料至首次合格交还 | 车间检验点及指定厂门 | 将唯一件与实际交还配对，工单证据保留失败件和未决件。 | 已批准工单版次、签署的检验及纠正证据、去皮读数和签署的厂门交还 |
| `cp_offcut_waste` | `sign_workshop` | 分选后送处理的低碳钢新废料 | 称重发运和核实的接收凭证 | 批次及工单; 容器皮重; 净钢材质量; 组成; 拟定及实际去向; 保管交接及接收方处理路线 | 对分选的新废料称重，获取明确交接责任的凭证并核实实际接收处理。区分合格未用退料与归还所有人的拒收件。 | kg | 每次分选及出厂并取得接收确认 | 生产至处置记录结清 | 车间分选点、厂门及已核实接收方 | 每参考流 | 净质量与校准、发运单据和授权的实际去向证据 |
| `cp_other_residuals` | `sign_workshop` | 待定或不合格财产及被捕集颗粒物 | 处置、去皮收集及接收记录 | 批次及工单; 状态; 容器皮重; 残余物净质量; 有独立证据的钢材贡献量; 所有人指示; 对应除尘设备; 实际去向 | 分开记录待定库存、客户退回财产及每种单独收集物。追溯源活动，仅在有独立证据时将混合物中的钢材贡献纳入平衡。追溯接收记录或披露待确认的去向。 | kg，适用时另记件数 | 每次收集、处置或库存截点 | 生产至工单和残余物记录结清 | 车间控制及暂存点、厂门及核实接收方 | 每参考流 | 称重、权属处置、接收凭证及混合物评估 |
| `cp_air_release` | `sign_workshop` | 直接排向室外的颗粒物 | 核实的场址实测或有据的场址特定估算 | 实测定义及可用粒径分级; 质量; 除尘设施及排口; 采样时间及方法; 覆盖; 工单分配量; 不确定性 | 采用在治理设施正常运作且作业可比条件下的实际室外排放证据。声明排口及无组织排放监测和未监测的部分。避免分级排放量与另报总量重叠，披露覆盖不足。 | kg | 各有证据的监测或估算时段 | 核实的监测基础所覆盖的工单归属活动 | 厂界实际排口或已研究的无组织排放源 | 每参考流 | 检测或经审查的估算依据、源与工单关联、覆盖和不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calculate_qualifying_service` | accepted_sign_fabrication_service 与合格标牌交还 | 对符合条件的权属与收费、完整制品符合性及首次厂门交接完成匹配后，唯一标牌只计一次。结清的单件工单合格时分母为一，否则为零。 | cp_order_title; cp_sign_release | 验收服务数量及对应实体标牌交还 | `unsd-cpc3-metal-service-notes`; `platinum-workshop-finishing` |
| `reconcile_steel_custody` | 钢板、标牌、残余物及保管交接 | 工单期初分配钢材加本期收料等于期末存料、合格标牌钢材、合格未用退料、拒收件退回、分选废钢，以及其他有独立证据的钢材去向或损失之和。抵销内部移动。对混合或氧化残余物，只计有证据的原板来源质量贡献，不计其总质量或推算的排放量。报告实际平衡差值、不确定性及未查明的贡献，禁止以猜测损失强行平衡。 | cp_steel_custody; cp_sign_release; cp_offcut_waste; cp_other_residuals; cp_air_release | 钢材批次净质量平衡及未解决差值，单位 kg | `ghg-product-standard` |
| `calculate_job_electricity` | 直接和共用用电 | 将互不重叠的直接读数加上各个单独电量池按工单分摊的电量，分摊系数为本工单实测参数除以电量池中所有覆盖负荷的参数总和。核对剩余 kWh 并记录不确定性。只在由 kWh 表示为 MJ 时乘以 3.6。 | cp_workshop_energy | 工单可归属车间电量，以 kWh 或 MJ 表示 | `ghg-product-standard` |
| `normalize_observed_exchanges` | 全部可归属的可变清单量 | 每项有据的工单量除以本工单唯一验收服务数，保持各分子原单位或记录明确换算。计入合格工单内可归属的失败尝试；服务数量为零或存在实质性不匹配或缺口时停止归一化。 | cp_sign_release; cp_steel_custody; cp_workshop_energy; cp_job_auxiliaries; cp_offcut_waste; cp_other_residuals; cp_air_release | 单位验收服务交换量，以及证据及覆盖登记 | `ghg-product-standard` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_job_joins` | 工单、核算队列及放行 | 限定在同一固定车间、同一声明的工单类别及一个实际单件工单。源记录须可关联编号、批次、版次、归属活动和原接收方。指定接收人须保留授权证明。 | 工单及费用条款、移动日志、检验及签字的厂门交接 |
| `quality_precision` | 数量与平衡校核 | 保留原始读数、皮重、校准、库存截点、分配参数和观测覆盖。按有据的测量不确定性和研究的重要性限度判断钢材平衡；用独立证据解释不符项。 | 衡器和电表历史、平衡校核、电量池计算及不确定性登记 |
| `quality_missing_and_fate` | 残余物、辅助投入与排放 | 保留每项适用交换的身份及证据状态。依据活动底稿证实未发生的情形，并标明证据缺失。注明未经证实的直接排放、物料损失、接收去向或主要用途。 | 实际接收凭证、计量、领用记录和证据缺口登记 |
| `quality_data_access` | 审查与复用 | 在权限允许时导出已批准的工单及规格标识、验收准则及可比实物描述，专有图案和非公开协议内容保留在受控、可审计的原始记录中。 | 证据标识与允许提供的工单摘要 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_fabricated_good_and_service` | 适用性及厂门 | 核实批准工单载明全新、完整、平面、裸钢、不带电的商用标牌。须有已确认的符合性、首次实际交还、单列服务费用及钢板和标牌的连续权属。排除未完工毛坯、单独签约的改造、以车间自有材料替代主要客供钢板及成品销售。 | `unsd-cpc3-metal-service-notes`; `unsd-isic4-metal-articles`; `unsd-cpc3-metal-sign-goods`; `stroud-metal-signs`; `platinum-workshop-finishing` |
| `validate_measurement_and_attempts` | 数量、质量及核算队列 | 核实一个已计服务及其对应的一块标牌，与唯一放行及原批次记录一致。钢材保管、退回及废物的净 kg、批次及截点须一致，不得重复计量物料或检验。实质性差值未解决或验收数量为零时，清单不得视为完整且可归一化。 | `platinum-workshop-finishing`; `ghg-product-standard` |
| `validate_attribution_and_fate` | 用电、废物及直接排放 | 核实电表上下级关系、计量时段、物理分配参数、全部电量池负荷、能量换算及非负且相容的交换量。须分别核实保管交接及处理，区分捕集质量和有据的室外排放。避免颗粒物重复报告、无依据抵扣和推定零值。 | `ghg-product-standard` |
| `validate_scope_of_result` | 相容性与数据质量 | 报告证据、已执行和未执行的检查、发现及完整性。实质性覆盖、交换身份或支持属性尚未核实的场址结果，原生模型复用前须审查。本规则不提供通用标牌环境影响、排放因子、商业等级、安装安全或产品合规结论。 | `unsd-cpc3-metal-service-notes`; `ghg-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 每块合格完整标牌对应一项门到门车间服务，在相容的客户自有钢制标牌模型中仅应用一次。 |
| allowed_use | 匹配权属、无涂层低碳钢产品类别及工单、首次合格交还、车间及路线，且明确测量覆盖及可比性。 |
| excluded_use | 通用钢板或标牌商品清单、无关或发光标牌、另行签约作业、安装、下游运输、使用、寿命终止或整件产品环境声称。 |
| required_metadata | 件数及单独的标牌质量、收费与权属文件、场址与厂门、工单及批次编号与日期、牌号及标牌规格、首次验收与交还、平衡、覆盖、实际去向及规则引用。 |
| required_quality_disclosure | 实测、分配、未发生或未知值，不确定性及场址代表性，拒收及退回，未解决的交换身份，排口覆盖及允许复用范围。 |
| update_trigger | 主要材料、所有人或权属或收费模式、精整路线、影响可比性的尺寸、车间、供电、验收厂门、处理或证据有实质变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-metal-service-notes` | official_guidance | 联合国统计司，《CPC 3.0 解释说明》，2025 年 6 月 30 日版，第 473 及 481 页，https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 第 88 大类的权属及收费边界、原有服务细类及邻近细类。 |
| `unsd-isic4-metal-articles` | official_guidance | 联合国统计司，ISIC 第 4 版 2599 类，https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2599 | 确认不带电金属标牌的制造归类。 |
| `unsd-cpc3-metal-sign-goods` | official_guidance | 联合国统计司，CPC 3.0 商品细类 42999，https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/42999 | 贱金属标牌的实物商品分类依据，区分于收费加工。 |
| `stroud-metal-signs` | literature | Stroud’s Texas Sheet Metal，拉伯克定制金属标牌服务，https://www.stsmfab.com/metal-signs | 实际低碳钢商用标牌实例、车间报价、客供材料选项及到店提取。已列实例未公开相互对应的权属与收费。 |
| `platinum-workshop-finishing` | literature | Platinum Signs，悉尼激光切割服务，https://www.platinumsigns.com.au/laser-cutting | 客供材料选项、按图首件检查、区分毛坯切件与车间完工制品及到店提取。未提供本规则特定范围内的合同权属和收费凭据。 |
| `laser-alliance-material-orders` | literature | Laser Alliance，旧金山地区激光切割服务，https://www.laseralliance.com/laser-cutting-san-francisco/ | 独立印证定制标志、客供材料、报价及车间交还选项。 |
| `ghg-product-standard` | standard | 世界资源研究所及世界可持续发展工商理事会，《产品生命周期核算与报告标准》，2011 年，第 6 至 10 章，https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 为边界、一次数据、按物理因果归属、数据质量及不确定性提供通用依据。未提供场址特定数量及因子。 |
