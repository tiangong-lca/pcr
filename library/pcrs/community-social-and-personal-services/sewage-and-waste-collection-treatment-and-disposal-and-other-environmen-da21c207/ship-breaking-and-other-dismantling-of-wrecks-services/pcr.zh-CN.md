---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.ship-breaking-and-other-dismantling-of-wrecks-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 已交付报废玻璃钢休闲船的陆上拆解服务

## 1. 范围与适用性

本 PCR 建模的服务，是在陆上设施对一艘已获授权、已交付报废且采用常规玻璃纤维增强聚合物（玻璃钢，GFRP）船体的休闲船进行有偿拆解和材料分离。委托方可以是船主，也可以是代船主付费的项目方。服务始于有记录的场址接收，在委托方验收结项且每个分离物流均由首个获授权的接收方签收后结束。核算服务方的实际作业、船体材料的交接及质量，以及各物流的实际去向。

CPC 3.0 子类 94312 包括拆船和为分离可回收材料而拆解报废物品的服务。以获取可销售物品为目的的拆解归入相应批发或零售子类。本 PCR 限于已交付报废的玻璃钢休闲船有偿陆上拆解，范围窄于该子类 [unsd-cpc30-2025]。美国南卡罗来纳州招标 5400026443 分别设置暂存、陆路运输、拆解与材料分离以及玻璃钢后续加工标段。授标公告明确列出拆解标段及合同，州政府随后记录了 2024 年的完成结果。原定玻璃钢去向不可行后，实际实施了金属回收和玻璃钢船体材料填埋。试点证实了此类服务确实发生，也说明为何必须记录实际去向。试点合计数据涵盖多艘船和单独交付的舷外机，不能直接作为单船清单 [sc-dhec-vtip-bid-2024; sc-dhec-vtip-award-2024; scdes-vtip-outcomes; noaa-rimta-vessel-materials]。

仅当委托单和有证据的起始条件可将该服务与收集船舶、其他服务合同和为转售而回收特定可复用物品区分时，方可使用本路线。将实际授权、保管权和材料状态作为前景证据记录。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.ship-breaking-and-other-dismantling-of-wrecks-services |
| classification_refs | CPC 3.0 94312，范围更窄 |
| covered_products | 对一艘获准交付报废的常规玻璃钢船体休闲船开展有偿陆上拆解及材料分离 |
| excluded_products | 水上打捞和沉船处置，接收前收集及运输，独立暂存或预处理，单独的发动机或拖车拆解，下游设施作业，为转售可复用物品而拆解，以及采用其他船体材料的船舶或商用船舶 |
| representative_product | 一艘已接收的常规玻璃钢船体休闲船的完整拆解服务，须声明船体尺寸类别及所含部件 |
| production_route | 经授权的陆上场址接收，服务方拆解与材料分离，各物流向首个接收方交接并留证，结项验收 |
| market_state | 根据委托单向委托客户或项目方交付的服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为一艘获准交付报废且采用常规玻璃钢船体的休闲船提供陆上拆解和材料分离。 |
| How much | 一艘已接收并完成服务的船。用可追溯至注册记录的船舶唯一标识与一份已结项委托单确定件数。 |
| How well | 核对交付报废、授权和船舶身份，确认已经拆解并通过结项验收，核对部件去向、实测物流质量及首个获授权接收方的签收凭证。 |
| How long or cycle | 从注明日期的陆上场址接收到最后一批物流交接并留证、服务结项验收的一个周期。交接和结项均须完成。 |
| reference_flow_link | `reference_product` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已交付报废玻璃钢休闲船的陆上拆解服务 |
| 参考流属性 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 服务委托单和可追溯至注册记录的去标识化船舶编号; 船体材质和结构; 船舶总长及船体尺寸类别; 船舶类别与实录接收状态; 纳入部件和接收前已排除项目; 具体场址及报告期间; 经授权的交付报废、接收及保管权变更; 结项证据; 按船或合格同组关联的实测净质量及首个接收方签收凭证; 各部件及物流的实际路线与去向 |

在前景数据包元数据、过程说明、参考流备注或其他可审计字段中声明这些限定信息。在受控前景记录中保留源标识关联，以保护公开元数据所涉船主的个人信息。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| completed_vessel_item | 参考产品 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 仅在委托单通过结项验收且范围内各物流均有首个接收方记录后，计入一艘唯一的已注册船舶。返工和分车交接沿用同一船舶编号。 |
| vessel_and_stream_mass | 入场交接和物质输出 | 质量 | kg | 在同一边界内使用实测接收净质量和各物流的实测净质量。记录秤具、毛重、皮重、时间及船舶或同组编号。注明影响质量核对的含水率变化或其他变化。只有具备可追溯的物流专用密度并声明条件时，才将体积换算为质量。 |
| energy_quantity | 外购电力与现场燃料 | 各项投入实录的能量或体积 | 电网电力用 kWh，柴油用 L | 使用事件期内的表计读数或可核实的工单消耗记录。分别保留各能源载体的数量与单位。若以 MJ 报告，按 3.6 MJ/kWh 换算电量，并避免重复录入。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一艘经授权且已交付报废的常规玻璃钢船体休闲船，在陆上场址实际接收，并留有船舶身份、净质量、保管权及保留部件记录。 |
| starting_condition_role | 委托方交接的物品以废物流记录，同时是有偿服务的作业对象。按交付报废及服务文件记录所有权或保管权转移。 |
| product_classification_scope | CPC 3.0 94312 的较窄范围，对规定船舶开展陆上拆解和材料分离。 |
| recursive_input_rule | 入场时对接收船舶仅记录一次，并披露在先活动。不得将其回接到同一拆解服务，或在此边界再次计入整船制造或使用负荷。 |
| upstream_dataset_requirement | 使用现场投入的实际采购数据和适用的上游数据集。若研究延伸至整船制造、使用、接收前运输或另行委托的预处理，应分别用已核实的模块建模，明确接口并核查重复负荷。 |
| disclosure | 报告有据的保管权及实际交接、入场前已经移除的部件、船上留存部件、场内辅助活动、可归属的交接运输、经核实的首个接收方及独立的下游系统。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| custody_perimeter | 服务方负责的转运活动 | 必须记录物理边界和合同责任。逐项追踪物流保管权至首个获授权的外部接收方。由服务方负责且合同范围内的移动，在有实测工单或同组数据支持时计入该交接。若独立的接收方或承运人在场址门口接管，在该有据交接处结束服务，后续运输单独记录。 | sc-dhec-vtip-bid-2024, sc-dhec-vtip-award-2024, noaa-rimta-vessel-materials |
| accept_authorized_vessel | 服务起点 | 要求提供交付报废凭证、该船的权属或授权、拆解场址接收日期、保管权和初始部件清单。接收前提取、拖带、暂存及单独出售的危害消减或预处理分别作为独立服务。披露接收时缺少的项目和依据。 | sc-dhec-vtip-bid-2024, sc-dhec-vtip-award-2024, noaa-rimta-vessel-materials |
| include_site_work | 范围内作业 | 纳入可归属的实测现场拆解、分离、一体化辅助活动、同一委托单有记录的异常处置或返工及结项作业。单独识别已获证据支持的现场作业残余物和直接排放。在活动台账中，将合同范围内的交接活动与拆解活动分别记录。 | sc-dhec-vtip-bid-2024, noaa-rimta-vessel-materials |
| first_receiver_gate | 物料交接 | 各物流凭注明日期的接收回执、物流标识、实测质量及获授权接收方完成交接。仅有接收许可或拟议去向无法证明已经交接或处理。进一步运输或处理只在独立下游模型中连接，并须明确接口及核实证据。 | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |
| separate_other_services | 范围排除项 | 排除独立运输、危害消减、预处理或设施作业合同，以及单纯储存、水上打捞、沉船处置和为批发或零售获取物品而实施的拆解。不得用本 PCR 代替上述服务。 | unsd-cpc30-2025, sc-dhec-vtip-bid-2024, sc-dhec-vtip-award-2024 |
| separate_vessel_residues_and_power | 船舶来源液体、场内设备及承运方 | 仅计入有记录的场址接收时仍在船内、且在同一拆解范围内移出的液体。实际分别管理的油箱燃料、发动机油和舱底液分别记录。场内设备燃料以及为完成首次交接所需要的移运与所购运输分别核算。直接建模时采用仅供应阶段燃料，仅在服务商全使用过程清单明确包含某项场内或承包活动时省去同一活动的单独建模。排除航行、拖航、独立准备作业和下游加工。 | noaa-rimta-vessel-materials, basel-ship-dismantling-technical, epa-mobile-ghg |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| vessel_dismantling | 经接收验收的陆上拆解服务 | required | 接收获授权的玻璃钢休闲船，各物流交接留证且完成结项 | 前景服务过程 | reference_product |

分别记录初始接收、场内拆解和分离以及各首个接收方交接的费用、作业和保管权资料。下列流卡列出此路径的具体前景交换。对于实耗的其他材料、合同内交接的其他交换、其他部件物流或基本流排放，分别记录其具体身份、数量、单位和适用条件。仅在委托单和场址记录证实没有此项交换时，才记为不适用。未知测量值属于缺失数据。即使多条物流由同一车辆运输，也须在证据台账中分别记录物质种类、材料类别及去向。

### 过程：经接收验收的陆上拆解服务（`vessel_dismantling`）

#### 输入

##### 产品流

###### 外购电网电力（`grid_electricity`）

记录可归属于本工单或匹配设备核算期间的外购电力实测电量。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：记录可归属于本工单或匹配设备核算期间的外购电力实测电量。 对有证据支持的数量应用按完成件计量规则。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：`sc-dhec-vtip-bid-2024`

###### 供给现场设备的柴油（`equipment_diesel`）

仅记录实际范围内设备可归属的供应柴油，背景仅采用相容供应阶段清单。独立核实牌号及经库存调节的供应量，与燃烧和船舶排油区分。

- 选定流：供给现场设备的柴油
- 流属性/单位：体积 / L
- 数量规则：经对账的可归属现场柴油供应量 L 除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_dismantling_engines`
- 来源：`epa-mobile-ghg`, `epa-stationary-ghg`

###### 拆解清理用聚丙烯吸油垫（`polypropylene_oil_cleanup_pad`）

仅用于本范围内工单实际单独领用的吸油垫，并经核实其聚丙烯组成。记录洁净干基净质量，并核对未用退回或库存。其他实际用品单独记录。

- 选定流：拆解清理用聚丙烯吸油垫
- 流属性/单位：质量 / kg
- 数量规则：经库存调节、可归属的供应垫材干基质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vessel_removed_fluids`
- 来源：`epa-sorbent-guidance-2024`；`noaa-rimta-vessel-materials`

###### 首次交接所购公路货运服务（`purchased_outbound_haul`）

仅对服务方合同范围内可归属的第三方交接运输，按有据的载荷及载货距离核算。另行记录车型、实际路线和空驶以说明覆盖范围。

- 选定流：首次交接所购公路货运服务
- 流属性/单位：质量距离 / t·km
- 数量规则：仅对服务方合同范围内可归属的第三方交接运输，按有据的载荷及载货距离核算。另行记录车型、实际路线和空驶以说明覆盖范围。 对有证据支持的数量应用按完成件计量规则。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：`sc-dhec-vtip-bid-2024`, `sc-dhec-vtip-award-2024`, `noaa-rimta-vessel-materials`

##### 废物流

###### 已交付报废的常规玻璃钢船体休闲船（`surrendered_vessel`）

仅计一次获授权物品及其所含部件的实测接收净质量。排除拖车和接收前已经移除的项目。

- 选定流：已交付报废的常规玻璃钢船体休闲船
- 流属性/单位：质量 / kg
- 数量规则：仅计一次获授权物品及其所含部件的实测接收净质量。排除拖车和接收前已经移除的项目。 对有证据支持的数量应用按完成件计量规则。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：`unsd-cpc30-2025`, `sc-dhec-vtip-bid-2024`, `noaa-rimta-vessel-materials`

#### 输出

##### 产品流

###### 已交付报废玻璃钢休闲船的陆上拆解服务（`reference_product`）

服务工单结项验收且所有首次接收交接完成后，计为一艘船对应的服务件。

- 选定流：已交付报废玻璃钢休闲船的陆上拆解服务
- 流属性/单位：件数 / item
- 数量规则：1 item
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：`unsd-cpc30-2025`, `sc-dhec-vtip-bid-2024`, `sc-dhec-vtip-award-2024`, `scdes-vtip-outcomes`

##### 废物流

###### 分离后归为废物的玻璃钢船体材料（`gfrp_hull_waste`）

记录实测净质量及首个接收方签收的交接凭证。只有实际去向证据方可支持报告填埋或其他最终去向。

- 选定流：分离后归为废物的玻璃钢船体材料
- 流属性/单位：质量 / kg
- 数量规则：记录实测净质量及首个接收方签收的交接凭证。只有实际去向证据方可支持报告填埋或其他最终去向。 对有证据支持的数量应用按完成件计量规则。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：`sc-dhec-vtip-bid-2024`, `scdes-vtip-outcomes`, `noaa-rimta-vessel-materials`

###### 分离后归为废物的碳钢废料（`carbon_steel_scrap`）

按明确载明碳钢的接收凭证记录实测净质量。仅在核实材料等级及废物状态时使用本行。试点金属总量不能证明材料组成。

- 选定流：分离后归为废物的碳钢废料
- 流属性/单位：质量 / kg
- 数量规则：按明确载明碳钢的接收凭证记录实测净质量。仅在核实材料等级及废物状态时使用本行。试点金属总量不能证明材料组成。 对有证据支持的数量应用按完成件计量规则。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：`sc-dhec-vtip-bid-2024`, `scdes-vtip-outcomes`, `noaa-rimta-vessel-materials`

###### 分离后归为废物的铝合金废料（`aluminum_scrap`）

仅在确认铝合金物流和废物状态且可追溯至实际接收方时，记录实测净质量。

- 选定流：分离后归为废物的铝合金废料
- 流属性/单位：质量 / kg
- 数量规则：仅在确认铝合金物流和废物状态且可追溯至实际接收方时，记录实测净质量。 对有证据支持的数量应用按完成件计量规则。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：`sc-dhec-vtip-bid-2024`, `scdes-vtip-outcomes`, `noaa-rimta-vessel-materials`

###### 接收船舶的废发动机润滑油（`spent_engine_oil`）

入场时存在该项物料的，记录实测净质量和对应物流的实际交接凭证。不得从燃油及油品的合计量推定此物流质量。

- 选定流：接收船舶的废发动机润滑油
- 流属性/单位：质量 / kg
- 数量规则：入场时存在该项物料的，记录实测净质量和对应物流的实际交接凭证。不得从燃油及油品的合计量推定此物流质量。 对有证据支持的数量应用按完成件计量规则。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：`sc-dhec-vtip-bid-2024`, `scdes-vtip-outcomes`

###### 接收船舶的废铅酸启动蓄电池（`lead_acid_battery`）

已记录电池化学类型及物流属性的，记录实测净质量并关联独立的接收凭证。

- 选定流：接收船舶的废铅酸启动蓄电池
- 流属性/单位：质量 / kg
- 数量规则：已记录电池化学类型及物流属性的，记录实测净质量并关联独立的接收凭证。 对有证据支持的数量应用按完成件计量规则。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：`sc-dhec-vtip-bid-2024`, `noaa-rimta-vessel-materials`

###### 接收船舶的废剩余船用柴油（`waste_residual_vessel_diesel`）

仅用于随船入场、在拆解工单内于现场从油箱或燃料管线分离并作为独立废物流实际移交给有记录接收方的剩余柴油。核实实际牌号或标识及液体净质量。其他燃料按实际相容标识单列。运营方设备燃料、废润滑油及含油舱底水另列。

- 选定流：接收船舶的废剩余船用柴油
- 流属性/单位：质量 / kg
- 数量规则：完成同组的实际移交可归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vessel_removed_fluids`
- 来源：`noaa-rimta-vessel-materials`；`basel-ship-dismantling-technical`

###### 接收船舶的废含油舱底水（`waste_oily_bilge_water`）

仅用于已单独识别、实际收集并送达首个获授权接收方的废含油舱底水。由实际凭证核实物料状态。经记录的合并抽出液按实际组成和净质量只列一笔废物流。加入的清洗液在实物平衡内单独记录，混合物中的水或油不再另计为同一移交中的另一输出。

- 选定流：接收船舶的废含油舱底水
- 流属性/单位：质量 / kg
- 数量规则：完成同组的实际移交可归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vessel_removed_fluids`
- 来源：`noaa-rimta-vessel-materials`；`basel-ship-dismantling-technical`

###### 受油污染的废聚丙烯吸油垫（`waste_oily_polypropylene_pad`）

用于已记录的拆解或可归属清理中单独管理的废吸油垫。称量实际移交的湿基净质量并核实首个接收方，扣除容器皮重，区分单独回收的游离液及实际留存的废物。垫材与其他废物混装时按实际物流只计一次。

- 选定流：受油污染的废聚丙烯吸油垫
- 流属性/单位：质量 / kg
- 数量规则：完成同组的实际移交可归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vessel_removed_fluids`
- 来源：`epa-sorbent-guidance-2024`；`noaa-rimta-vessel-materials`

###### 单独移交的干基废玻璃钢船体细粉（`captured_gfrp_hull_fines_waste`）

用于干式切割后单独捕集并作为独立废物实际移交的船体细粉。核实物料来源、实测净质量和实际接收路线。与一般船体废料、磨料或滤材不可分离地混装时，实际混合物只计一次，仅在有独立证据时才将各组分量用于船舶对账。

- 选定流：单独移交的干基废玻璃钢船体细粉
- 流属性/单位：质量 / kg
- 数量规则：完成同组的实际移交可归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_dismantling_particles`
- 来源：`noaa-rimta-vessel-materials`；`niosh-monark-composite-dust`

##### 基本流

###### 现场柴油设备向空气排放的化石二氧化碳（`fossil_carbon_dioxide`）

采用匹配的尾气测量或燃料碳来源及净燃烧量证据报告实际场内设备燃烧的化石二氧化碳。保留方法和空气区室，并披露无法确定的数值。

- 选定流：现场柴油设备向空气排放的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：符合范围的场内设备实际排放的可归属化石二氧化碳质量 kg 除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_dismantling_engines`
- 来源：`epa-mobile-ghg`, `epa-stationary-ghg`, `ipcc-mobile-combustion-2006`

###### 现场拆解设备尾气排入空气的生物源二氧化碳（`dismantling_exhaust_biogenic_co2`）

仅用于有证据的生物源尾气部分。核实实际燃料混合比例及生物源碳基准。采用互不重叠的碳量，将化石源与生物源部分同一总二氧化碳量核对。

- 选定流：生物源二氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：可归属排放质量除以经核实的完成船舶数 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_dismantling_engines`
- 来源：`epa-mobile-ghg`；`ipcc-mobile-combustion-2006`

###### 现场拆解设备尾气排入空气的甲烷（`dismantling_exhaust_ch4`）

采用源项专项甲烷测量数据，或采用与实际发动机、燃料和工况匹配的活动量及因子。尾气与非燃烧释放分开。

- 选定流：甲烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：可归属排放质量除以经核实的完成船舶数 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_dismantling_engines`
- 来源：`epa-mobile-ghg`；`ipcc-mobile-combustion-2006`

###### 现场拆解设备尾气排入空气的氧化亚氮（`dismantling_exhaust_n2o`）

采用源项专项氧化亚氮实测量，或采用与实际非道路或固定设备和燃料相容的方法。本规则引用的当地污染物非道路压燃因子不能确定氧化亚氮。覆盖不足的量留待核实。

- 选定流：氧化亚氮，排入空气
- 流属性/单位：质量 / kg
- 数量规则：可归属排放质量除以经核实的完成船舶数 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_dismantling_engines`
- 来源：`epa-mobile-ghg`；`ipcc-mobile-combustion-2006`

###### 现场拆解设备尾气排入空气的一氧化碳（`dismantling_exhaust_co`）

采用涵盖实际发动机控制装置、冷态或暖态及负载的物种专项尾气证据。其他一氧化碳来源另计。

- 选定流：一氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：可归属排放质量除以经核实的完成船舶数 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_dismantling_engines`
- 来源：`epa-nonroad-ci-exhaust`

###### 现场拆解设备尾气排入空气的以二氧化氮计的氮氧化物（`dismantling_exhaust_nox`）

仅用于有明确相容的二氧化氮当量质量基准的尾气氮氧化物合计值。不得据此代替单独的二氧化氮排放，也不得与同一尾气覆盖范围内的一氧化氮或二氧化氮相加。采用组分报告时，按实测或经核实的单独物种及互不重叠的范围列示。

- 选定流：以二氧化氮计的氮氧化物，排入空气
- 流属性/单位：质量 / kg
- 数量规则：可归属排放质量除以经核实的完成船舶数 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_dismantling_engines`
- 来源：`epa-nonroad-ci-exhaust`

###### 现场拆解设备尾气排入空气的二氧化硫（`dismantling_exhaust_so2`）

采用二氧化硫实测值，或采用实际燃料硫含量及具有证据的硫转化和控制覆盖相匹配的方法。燃料购入量或限值不能确定二氧化硫排放量。

- 选定流：二氧化硫，排入空气
- 流属性/单位：质量 / kg
- 数量规则：可归属排放质量除以经核实的完成船舶数 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_dismantling_engines`
- 来源：`epa-nonroad-ci-exhaust`

###### 现场拆解设备尾气排入空气的粒径不大于 2.5 微米的尾气颗粒物（`dismantling_exhaust_pm25`）

仅采用具有相容空气动力学粒径截点及可过滤或可凝结基准的实测或建模尾气 PM2.5。记录相关的后处理与再生，排除磨损和再悬浮。粒径重叠部分及已经分列的组分不得重计。

- 选定流：粒径不大于 2.5 微米的尾气颗粒物，排入空气
- 流属性/单位：质量 / kg
- 数量规则：可归属排放质量除以经核实的完成船舶数 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_dismantling_engines`
- 来源：`epa-nonroad-ci-exhaust`

###### 排入空气的已鉴别玻璃钢船体颗粒物（`gfrp_hull_particulate_air`）

用于合格干式切割或破拆时经过实际环境空气界面排出的、经核实的玻璃钢船体颗粒物；设有控制装置时按控制后计。须独立核实与所选基本流相容的粒径及物料范围。捕集、在室内循环的粉尘、其他成分及嵌套粒径区间分别核算，避免重计。不得以整船船体、职业测量或已收集废物质量推定排放、纤维粒径或化学组成。

- 选定流：排入空气的已鉴别玻璃钢船体颗粒物
- 流属性/单位：质量 / kg
- 数量规则：实际排入环境空气、已鉴别物料且可归属的颗粒物质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_dismantling_particles`
- 来源：`noaa-rimta-vessel-materials`；`niosh-monark-composite-dust`

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_job_assignment | 服务方实测作业 | 将直接消耗、释放、交接及返工记录归入原工单。同组结果的分子和分母须使用相同的合格场址、证据期间、船体类别和实际路线。对拒收、未结项、无关或单独计费的工单保留可辨识记录，并另行核对其资源消耗。 | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |
| shared_resource_driver | 共享场址活动期间及交接记录 | 将表计或托运单对应到同一组有记录的活动后，方可计算按件结果。优先使用直接实测的子期间。无法细分的共享设备期间，仅当同一设备及运行模式下记录的可归属有效工时可代表消耗且涵盖该期间所有使用方时，才可按该依据分配。混装质量归属或去向无法辨明时，应从原始凭证取得逐船或合格同组的称量数据和接收凭证，否则不得出具按件数据集。不得对无法核对的组别按船数、收入、船长或假定比例分配。 | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |
| retain_no_substitution | 回收材料或残余物输出 | 保留有偿拆解作为唯一参考输出。分别记录实测质量、状态、保管权和去向。不得将分离物再计为一项拆解服务，也不得计入避免原生材料生产或避免废物处理的抵减。若另有单独委托的产品回收活动，用该活动的独立数据予以划分，否则不能认定可比。 | unsd-cpc30-2025, scdes-vtip-outcomes, noaa-rimta-vessel-materials |
| disclose_downstream_allocation | 相连接的下游研究 | 上述分配规则适用于止于首次交接的服务数据集。扩展研究如对下游回收另行建模，应注明所采用的处理和分配方式，并保留原服务清单，不为计划中的去向计入抵减。 | scdes-vtip-outcomes, noaa-rimta-vessel-materials |

## 8. 前景数据采集、计算与质量规则

独立协议用于归集现场记录并保留溯源关系。建立交换行层面的关联，须先核实原生流身份和单位兼容性。原生交换关联暂不可用时仍须保留接收及去向台账。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_vessel_order | vessel_dismantling | 经授权的入场接收、留存部件和已完成件 | 受控委托单和结项记录 | 船舶编号及注册关联、交付报废及范围编号、授权方、接收和保管权时间、船舶总长、船体构造和尺寸类别、留存及已拆除部件、结项签字 | 将交付报废、注册船舶、场址接收、初始部件清单和结项关联同一委托单。重新开启时关联原委托单。 | item | 每次接收、保管权变更及结项 | 有据的场址接收至签署结项及最后一项接收确认 | 指定陆上场址及经确认的接收方接口 | 每一艘经注册且结项与交接记录齐全的船记录一行。用独立状态列保留未结项或被拒收工单。 | 授权材料、接收记录、结项签字及重复编号复核 |
| cp_vessel_mass | vessel_dismantling | 入场物料保管权和净质量 | 经校准的入场称量记录 | 船舶编号、批次号、接收状态、时间、仪器号、秤具分辨率、毛重及皮重、净质量、排除的拖车、质量不确定性 | 使用经校准秤具，核对同一测量条件下的毛重及皮重记录并注明纳入部件。 | kg | 每艘船入场时 | 与委托单相符的接收时点 | 陆上场址接收点 | 仅对与输出台账匹配的同组合格船舶汇总实测接收净质量。 | 称量票据、校准状态、皮重核对及对应的接收记录 |
| cp_job_activity | vessel_dismantling | 电力、现场柴油、直接环境排放及返工 | 表计、运行及活动记录 | 委托单或分配池编号、场址及设备编号、表计起止读数、电量、已辨明的柴油用量、设备状态和有效工时、辅助材料身份、领取及退回质量、可归属工单的质量、排放实测值或活动数据和排放核算方法、单位、时间、返工原因 | 对照运行日志、票据和归属记录核对期间表计读数、燃料发放及材料领用记录。分开记录各能源载体、各使用或添加材料及各项有据的实测或计算排放。 | 按记录采用 kWh、L 或 kg | 每个计量期间、加油、材料领用、排放事件或返工 | 匹配服务期间，包括占用同一分配池的返工和被排除的作业 | 服务方场址及服务方记录直接用量的合同内作业 | 保留工单的直接数量。共享分配池经核对后，才可用已完成船数作合格同组合计量的分母。 | 原始表计数据、设备、消耗及材料领用日志、分配比例、方法及适用的直接排放证据 |
| cp_first_transfer | vessel_dismantling | 按接收方计量的部件及物料去向 | 称量票据、保管权记录及接收回执 | 物流及部件编号、船舶或同组编号及托运单号、实际材料类别和废物或产品属性、日期、毛重及皮重、净质量、接收方与授权、交接签字、申报路线、实际接收状态及已核实的下游去向 | 按托运与物流编号将实测数据与首个接收方签收回执关联。逐项对照部件台账与交接记录。分开保存计划与实际去向。 | kg | 各分离物流和每次交接，包括拒收或重新交付 | 从分离至最后一次签收交接，后续证据另记日期 | 服务方场址至第一个获授权接收方 | 按相同物流、船舶或有依据的同组及路线汇总实收质量。保留拒收记录并关联最后交接，避免重复。 | 称量及校准记录、获授权接收方回执、签署的保管权记录、可得的实际去向证据 |
| cp_provider_handoff | vessel_dismantling | 合同范围内的交接运输 | 调度及活动记录 | 工单和载荷编号、物流、责任方、设备、实测载荷、发运点及接收边界、载货距离、空驶及覆盖、作业日期、交接回执 | 将工单、调度及接收凭证匹配至首次留证交接。服务方自营消耗和外购承运活动分别记录。 | 按记录采用 kg、km、t·km 或 L | 每次合同内运输 | 场址接收到首个获授权接收方交接 | 合同约定的发运边界到接收方场址边界，或其他有据的首次交接边界 | 只采用可归属的范围内活动。外部运输数据集已计入承运方燃料时不得重复计入。 | 计费范围、行程记录、载重票据、车辆及接收方证据 |
| cp_vessel_removed_fluids | vessel_dismantling | 接收船舶液体、清理用品和实际首次移交 | 入场状态、油箱舱底、领用与交接台账 | 船舶和工单、来源油箱或舱底、接收与先前已移除量、牌号证据、来源与接收体积及质量、必要的密度、容器皮重、单独领用垫材或其他用品、复用存量、实际混装和分流废物、环境路径或待解差额 | 将记录的残余物匹配至接收物料及实测场内移出量。记录实际首次接收方和净质量。不得从混合抽出废液重建各独立输出，不得将收集体积或油膜单独作为环境释放。 | 按物料计净 kg，留存量可用 L 或 m3，采用经核实密度 | 每次船上检查、液料或垫材移动、领用、截止和移交 | 接受工单至首次接收，含可追溯结转 | 提供方场址、船内来源及实际首接方 | 每参考流 | 来源标识、实测或有据数量、组成、皮重、接收方、不确定性 |
| cp_dismantling_engines | vessel_dismantling | 作业设备燃料及可归属尾气 | 设备活动、燃料库存及现场尾气 | 工单及共用池、设备和发动机标识、实际分类、车型年份或技术等级、额定功率和负载、牌号、生物源比例及硫含量、运行、启动、怠速和带载、控制及再生状态、表计基准和回油、实际燃烧量、库存变化和已证实非燃烧损失、气体测量及排放介质、服务商覆盖 | 区分现场非道路移动设备、独立动力泵及经核实的固定设备。分别分类，匹配实际工况及已核实因子或实测数据。共用活动采用同工况可比时实测功量或时长划分。车辆及承运方来源与场内设备分账。 | 燃料 L 或 kg、h、核实的功单位、按物种计排放 kg | 各可识别作业、供应或监测时段 | 同一已接收工单及包括返工的可归属作业 | 实际场内设备和环境排口 | 每参考流 | 表计、燃料证明、源项测试或因子适用性及边界、重叠核对和不确定性 |
| cp_dismantling_particles | vessel_dismantling | 玻璃钢细粉及实际环境颗粒物释放 | 切割破拆、捕集、监测和废物台账 | 接收船体标识及组成、作业和时段、控制装置和室外排口、颗粒范围、采样方法及经核实玻璃钢覆盖、浓度和匹配排气体积、捕集或循环、捕获干基净质量及接收凭证 | 区分切割或破碎作业及各实际颗粒物释放范围。采用环境界面的相容测量，匹配共用捕集与排口覆盖及路径。说明未核实的成分或排放去向。 | kg 或质量浓度及相容体积 | 各监测作业及实际首次废物移交 | 匹配完成工单及关闭清单 | 源项、留存捕集、环境界面及接收方 | 每参考流 | 原始工艺与采样证据、经校准计量、独立去向和有凭证的范围基准 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| eligible_count | reference_product | N 为指定合格同组中同时符合结项验收和各物流首次交接有据条件的不重复船舶编号数。单一合格服务 N = 1。未结项、重新开启或排除的作业不计入分母，并保留其独立活动记录。 | cp_vessel_order, cp_first_transfer | 合格且已完成的船舶件数 N | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |
| accountable_provider_activity | 服务方清单 | 优先采用工单实测活动。同一已核实运行模式下的共享设备期间，以期间总量乘以可归属的有效工时，再除以全部实际使用方的总有效工时。须有闭合的分配池和可比较的使用条件。外购承运服务与服务方燃料分别记录。 | cp_vessel_order, cp_job_activity, cp_provider_handoff | 按工单确定的实测或有据分配的交换量 | sc-dhec-vtip-bid-2024, sc-dhec-vtip-award-2024 |
| net_stream_and_fate | 入场物料与输出物料 | 净质量等于实测毛重减皮重。按船或经核对的同组及首个接收方路线汇总同一物流。识别待接收、拒收和重新接收的载荷。有据的最终质量只计一次，即使发生多次转运。 | cp_vessel_mass, cp_first_transfer | 各独立物流的实测净质量 kg 和实际去向记录 | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |
| provider_payload_distance | purchased_outbound_haul | 对于有据且属范围内的外购承运载荷，将可归属载荷 kg 除以 1000 再乘实际载货距离 km。保留空驶记录并披露所连接运输数据集是否涵盖空驶。载荷无从归属时不出具数值。 | cp_provider_handoff, cp_first_transfer | 按匹配的第三方货运批次计算的可归属 t·km | sc-dhec-vtip-bid-2024, sc-dhec-vtip-award-2024 |
| material_reconciliation | 船舶物料核算 | 按同一船舶或同组基准，用接收净质量加可归属实物添加量（如清理用品及混入的液体），与互不重叠的已接收材料输出、实测物料损失及库存净变化对账。外购设备燃料及其尾气不纳入船舶来源物料平衡。披露有据的状态变化和测量不确定性。认定清单完整前须查明剩余差异。 | cp_vessel_mass, cp_first_transfer, cp_job_activity | 以 kg 表示的平衡结果及附说明的剩余差异 | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |
| reconcile_vessel_fluids | 接收油箱和舱底液体及有记录的应急物流 | 以容器净称重，或以相容实测体积及密度计量抽出液。将船舶、留存库存、油箱或舱底、移出作业和实际接收方与同一工单匹配。核对收集量、留在船内或现场的存量、实际混合废物移交、另计的清洗水或吸油垫等外加物及有独立证据的损失。混合移交只计一次，已知组分仅作为平衡依据。实际分开时区分废润滑油和燃料移交。已证实未经围护的释放采用有依据的物种、实际受纳介质和到达质量，不能将收集废物当作已释放。 | cp_vessel_removed_fluids, cp_first_transfer, cp_vessel_mass, cp_job_activity | 按独立来源计的可归属净量和去向，per_completed_item 前 | noaa-rimta-vessel-materials, basel-ship-dismantling-technical |
| reconcile_dismantling_fuel | 直接建模的场内燃料供应和燃烧 | 各牌号及匹配设备期间的可用期初库存加实收量，与可用期末量、退回和外拨、实测燃烧、有记录的未燃烧损失和待解释差额核对。内部流转抵消。供应量为可归属燃烧量加有记录的可归属未燃烧损失，各计一次，排除可用结转或退料。单列损失的实际去向。船舶排出的油、外运承运方用油或无法归属的油箱损失不得代替场内设备燃烧量。仅在因子需要时使用实际燃烧和相容的质量体积密度或低位发热量换算。 | cp_dismantling_engines, cp_job_activity, cp_provider_handoff | 按牌号与原始单位列示的归属供应量、燃烧量及独立损失去向 | epa-mobile-ghg, epa-stationary-ghg |
| calculate_dismantling_exhaust | 设备直接尾气 | 按实际发动机、排放物及时段互斥核算，采用实测尾气质量、代表性浓度乘以相容排气体积，或采用有凭证的匹配活动量乘以适用因子。核查发动机类别、年份或技术等级、额定功率、燃料、负载、启动、控制和实际工况覆盖。按油量的因子使用实测燃烧量，按功量的因子独立核实功量或负载及时长。选择有凭证的非道路或固定源类别，不以道路车队或船舶推进因子替代。以已核实燃料碳来源划分化石和生物源。核对氮氧化物和颗粒物粒径范围，与组分不重叠，并区分尾气与船体颗粒物。 | cp_dismantling_engines, reconcile_dismantling_fuel | 可归属实际排放物质量，per_completed_item 前 | ipcc-mobile-combustion-2006, epa-nonroad-ci-exhaust, epa-mobile-ghg, epa-stationary-ghg |
| calculate_hull_particulate | 已捕集及排向环境的玻璃钢细粉 | 单独移交的细粉采用实测净质量；实际室外空气排放采用经验证的特定物料质量，或在同一时段将相容的特定物料浓度乘以排气体积。保留测量和粒径口径，有实物依据且共用池完整时才归属共用排口。已报告的混合废物各组分只用于实物对账，保持捕集组分与实际排放分开。不得将外加磨料、室内空气浓度或未解释差额归作船体颗粒物排放。 | cp_dismantling_particles, cp_first_transfer | 互不重叠的归属船体细粉废物和玻璃钢环境颗粒物 kg，per_completed_item 前 | noaa-rimta-vessel-materials, niosh-monark-composite-dust |
| per_completed_item | 物料及作业清单 | 对单个合格工单保留实测量。对匹配同组且 N 大于零的情形，用该组各自核实的物流净质量合计量或可归属活动合计量除以 N。按船舶类别、状态及实际路线分层，保留分子各自的单位及物流保管权记录。 | eligible_count, accountable_provider_activity, net_stream_and_fate, provider_payload_distance, material_reconciliation, reconcile_vessel_fluids, reconcile_dismantling_fuel, calculate_dismantling_exhaust, calculate_hull_particulate | 每参考流采用相应单位的交换量，或缺失状态 | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligibility | 交付报废船舶及已完成工单 | 要求可追溯的权属或授权、合法保管权、实际接收，以及已经验收的结项资料和注明日期的接收回执。受控保存公开代号与船舶法定标识的对应关系。 | 授权材料、注册关联、场址接收、结项验收签字和首个接收方回执 |
| dq_measurement | 实耗投入、物流质量及直接排放 | 优先采用经校准的表计和称量记录。保留原始单位、皮重、不确定性、批次和设备归属，以及排放计算采用的方法和输入。仅以已确认不存在的证据认定不适用。分别标记未实测的交换和排放。 | 校准信息、原始票据、归属记录及结项质量日志 |
| dq_fate | 接收方及部件台账 | 各部件须关联至具体物流或有据的入场前排除项。按材料保留首次交接的签收凭证，独立披露后续处理是否得到证实。 | 初始部件清单、交接票据、接收方授权和签收，以及可得的实际处理记录 |
| dq_cohort | 匹配船舶及清单分配池 | 记录各交换分子的场址、日期、船体类别、部件和接收状态、实际路线与已完成工单如何匹配。披露排除工单及未分配量。无法匹配的组别不得出具。 | 范围登记、表计分配池核对、工单及物流编号和经复核的分母 |
| dq_identity | TIDAS 或其他原生交换关联 | 建立关联前，须直接核实实际服务和各原子交换的身份及其适用的流属性与单位组。提交时对数据缺口及完整性逐行复核。 | 原生记录、流身份决策及覆盖复核记录 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| withhold_incomplete | 数据集完整性 | 对该服务数据集执行以下检查。缺少必要实测值、同组关联或首个接收方交接证据，或证据互相矛盾时，不得作为已完成数据集交付。 | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |
| verify_unique_reference | 件数和功能限定信息 | 每一计入件均应对应一个已核实的注册编号、交付报废及陆上场址接收记录、一份合格的已结项工单，以及范围内最后一张签收凭证。排除重复编号、重新开启但未最终关闭的工单、场址接收前的项目、单独交付的发动机和主要用于暂存或转售的订单。 | unsd-cpc30-2025, sc-dhec-vtip-bid-2024 |
| verify_actual_fate | 每项物料和部件物流 | 复核物流单据、净质量、日期、船舶或同组编号与首个接收方签收凭证。区分接收情况、已证实的最终去向与未核实的后续去向。仅有计划或材料可回收性时，不得认定已回收。 | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes, noaa-rimta-vessel-materials |
| verify_mass_and_matching | 平衡和按件清单 | 在吻合的边界内核对入场量、适用时可归属的添加材料、交接物流、有记录的库存或质量变化及适用的实测损失。要求有依据的称量不确定性并调查无法解释的质量差异。逐项核对分配池及被排除工单，分别验证能量和质量单位，混装组无法核对时不得出具结果。 | sc-dhec-vtip-bid-2024, scdes-vtip-outcomes |
| verify_no_duplicate_burden | 服务方数据集及外部服务 | 将外包活动、外购投入、匹配的保管权交接和下游链接追溯至唯一台账位置。拒绝把交付报废船重复计作服务输出、在入场时再次计入整船制造、或在服务工单和下游模块重复计入接收方处理。报告未实测的排放和物料流身份缺失，在核实身份前不开展原生交换校验，并明确披露覆盖不完整。 | sc-dhec-vtip-award-2024, noaa-rimta-vessel-materials |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 在更广泛的休闲船报废模型中连入有据的服务方拆解过程，并分别连接在先运输或预处理和各接收方的后续活动。 |
| allowed_use | 场址特定评估，以及获授权且已交付报废的同等玻璃钢休闲船之间的比较，须匹配船体类别、部件状态、服务方边界及实际物流去向模式。 |
| excluded_use | 整个生命周期、船舶拆解通用平均、船体加工或填埋设施作业数据集、假定的回收收益或回收抵减、独立发动机拆解、水上打捞或转售代理建模。 |
| required_metadata | 陆上场址及日期、单件基准和同组规模、船体类别及总长、接收状态、留存部件、关联委托单和资格字段、保管权边界、已分开的在先活动、已签署的结项记录、实测能耗和质量、部件去向及接收方证据。 |
| required_quality_disclosure | 直接作业及共享活动、同组覆盖及排除项、原始单位及换算、称量不确定性和质量平衡、已验证和未知的后续去向、未匹配的批次、直接排放缺失、原生流身份缺失以及数据的可迁移范围。 |
| update_trigger | 场址、船体类别、接收或交接边界、设备或能源供应、部件配置、接收方或实际去向发生变化，或分配依据有经证实的更新。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc30-2025 | official_guidance | [联合国统计司 CPC 3.0 解释性说明，第 514–515 页，子类 94312](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=514) | 分类范围、批发与零售排除项以及较窄映射关系。 |
| sc-dhec-vtip-bid-2024 | standard | [南卡罗来纳州卫生与环境控制部门招标 5400026443，范围第 3.1、3.5–3.6 节，记录第 3.13.2–3.13.4 节](https://apps.sceis.sc.gov/SCSolicitationWeb/attachmentDisplay.do?attachName=Solicitation&attachType=PDF&dateModified=02%2F09%2F2024+02%3A55%3A07+PM&phioClass=BBP_P_DOC&phioObject=005056AC2E171EEEB1F09F2F25252C47&solicitNumber=5400026443&type=S#page=17) | 独立服务标段、实地作业、逐船凭证和接收凭证。本 PCR 补充边界一致的实测数据要求。 |
| sc-dhec-vtip-award-2024 | official_guidance | [南卡罗来纳州卫生与环境控制部门 5400026443 授标公告，2024 年 3 月 26 日，第 1–2 页](https://apps.sceis.sc.gov/SCContractWeb/attachmentDisplay.do?attachname=Intent+to+Award.pdf&objecttype=BBP_P_DOC&objectyr=00&objectno=005056AC2E171EEEBAF3AD6BDE2FAC4B&attachType=PDF) | 合同 4400034359 将拆解第 3 标段授予 Colle Corporation。合同 4400034358 列明另行授标的标段。 |
| scdes-vtip-outcomes | official_guidance | [南卡罗来纳州海岸管理项目评估与战略 2026–2030，第 5 页，海洋垃圾](https://des.sc.gov/sites/des/files/Documents/BCM/CS/BCM_Section_309_for_2026-2030_FINAL.pdf#page=5) | 2024 年已完成试点、玻璃钢变更单与实际去向、报告的金属回收及项目合计数据局限。 |
| noaa-rimta-vessel-materials | handbook | [罗得岛海事行业协会《报废船舶材料管理指南》，美国国家海洋和大气管理局海洋垃圾项目，PDF 第 5、8、10–11 页](https://marinedebris-dev.orr.noaa.gov/live/s3fs-public/publications-files/RIMTA-End-of-Life-Vessel-Material-Management-Guide.pdf#page=5) | 说明休闲船入场的油箱及含油积水核查、预先抽液与现场拆解区分以及分离设备示例。不能推断特定工单是否发生、实际供货牌号或排放量。 |
| ipcc-mobile-combustion-2006 | official_guidance | [IPCC《2006 年国家温室气体清单指南》第 2 卷第 3 章第 3.2.1 和 3.3.1 节](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | 按实际源项及活动基准给出道路和非道路温室气体方法。本 PCR 不选用默认因子。 |
| epa-mobile-ghg | official_guidance | [美国环保署，《移动燃烧源直接排放》，第 2.1–2.4 节及第 4 节](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | 道路及非道路二氧化碳、甲烷和氧化亚氮方法、生物源碳与实测活动，以及燃料购入与燃烧量对账。 |
| epa-nonroad-ci-exhaust | method_factor | [美国环保署，《MOVES3.0.2 非道路压燃式发动机尾气和曲轴箱排放因子》，第 2 节及第 4–6 节](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | 说明非道路发动机功率、年份、控制装置、适用污染物及活动基准。须证实因子适用性及版本方可使用。 |
| epa-stationary-ghg | official_guidance | [美国环保署，《固定燃烧源直接排放》，第 2 和 3 节](https://www.epa.gov/sites/default/files/2020-12/documents/stationaryemissions.pdf) | 有证据的固定燃烧源核算，区别于移动非道路发动机及船舶自身推进。不能确定建模场址因子。 |
| basel-ship-dismantling-technical | official_guidance | [《巴塞尔公约船舶全部和部分拆解环境无害化管理技术指南》，PDF 第 49 页](https://www.brsmeas.org/Resources/Shared/scripts/appPubKit/docs/04a-BaselConvention-TechnicalGuidelinesShipsDismantling.English.pdf#page=49) | 支持一般船舶拆解中区分油箱剩余燃料与舱底液体。不能确定接收休闲船的燃料牌号、数量、方法或实际发生。 |
| epa-sorbent-guidance-2024 | official_guidance | [美国环保署，《国家应急计划产品表及吸附材料表登记指南》，第 5 章，PDF 第 31 页](https://www.epa.gov/system/files/documents/2024-06/ncpsubpartj_listing_guidance-_6-11-2024_partial508.pdf#page=31) | 说明聚丙烯为可单独核实的吸附材质之一。实际产品和投用须现场核实。 |
| niosh-monark-composite-dust | literature | [美国国家职业安全卫生研究所，MonArk 船厂 HHE 86-0441-1913 报告，PDF 第 7 页](https://www.cdc.gov/niosh/hhe/reports/pdfs/1986-0441-1913.pdf#page=7) | 原始调查支持相关船舶作业中对固化复合材料进行机械研磨可产尘。职业观测不能确定拆解排口物料或排放量。 |
