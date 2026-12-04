---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.sugar-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客户所有甘蔗原糖的散装结晶白糖委托精炼服务

## 1. 范围与适用性

本 PCR 适用于一家独立甘蔗糖精炼厂的收费受托加工。加工方接收批次可识别、等级已声明的同一等级甘蔗原糖，完成精炼，并记录装运前首次验收放行的单一等级散装、未加香且未加色的精制结晶白砂糖。入厂原糖及验收后的精制糖均归客户所有。客户认可的放行记录必须关联来料批次、精炼生产批期、质量判定、验收净质量和客户物料台账。即使共用设施，也应将受托保管物料与加工方自有库存分账管理。[unsd-cpc3-notes-2025; vmc-interim-2022; codex-cxs-212-1999]

适用路线包括洗糖与回溶、磷酸法浮选澄清及糖液过滤、颗粒活性炭脱色、蒸发、真空结晶、离心、干燥、冷却和散装放行。该路线使用外购蒸汽和电力，精炼废水移交外部系统处理。这是根据美国环保署资料选定的一组精炼工序。Victorias Milling 的披露证明商业上存在以其他制糖厂已生产的原糖为来料的收费委托精炼，仅用于说明该服务安排。[us-epa-ap42-cane-refining-1997; us-epa-sugar-effluent; vmc-interim-2022]

本范围仅涵盖 CPC 3.0 子类 88164 的部分活动。排除甘蔗种植、蔗汁提取与原糖生产、自营糖产品生产、甜菜糖或混合来源糖、液体糖和糖浆放行、其他澄清或脱色工艺、厂内蒸汽生产或活性炭再生、精炼废水直接排入受纳水体、可可、巧克力与糖果加工服务（88165），以及零售包装、放行后的装运和配送。[unsd-cpc3-notes-2025; us-epa-ap42-cane-refining-1997; us-epa-sugar-effluent]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.sugar-manufacturing-services |
| classification_refs | CPC 3.0 88164 制糖服务，范围较窄 |
| covered_products | 将已识别的客户所有甘蔗原糖精炼为合同规定的单一等级精制结晶白砂糖的收费服务。 |
| excluded_products | 自营糖产品、甘蔗原糖生产、甜菜糖或混合来源糖、液体糖、糖果、后续包装和装运。 |
| representative_product | 以客户散装精制结晶白砂糖的首次验收放行为完成凭证的委托精炼服务。 |
| production_route | 接收、洗糖、回溶、磷酸法浮选澄清、糖液过滤、颗粒活性炭处理、蒸发、真空结晶、离心、干燥、冷却和质量放行。 |
| market_state | 精炼厂放行节点的收费服务。合格散装白砂糖仍计入客户物料台账。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 将已识别且为客户所有的甘蔗原糖按合同精炼为约定等级的散装精制结晶白砂糖。 |
| How much | 以放行时验收的精制糖净质量 1 千克计量服务，排除皮重。 |
| How well | 符合单一合同放行等级，记录各批次水分或干燥失重、色值及偏振度或蔗糖指标的要求和结果。 |
| How long or cycle | 从原糖称重接收至首次验收放行的可追溯合格生产批期，核对期初与期末库存。 |
| reference_flow_link | toll_refining_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 客户所有甘蔗原糖的委托精炼服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 委托订单与客户物料保管记录; 原糖批次及申报等级; 单一合同精制结晶白砂糖等级; 水分或干燥失重基准; 色值规格; 偏振度或蔗糖基准与方法; 装运前唯一的散装首次验收放行; 独立精炼厂及净化路线; 场址及匹配生产批期; 蒸汽供应边界; 废水与残余物去向 |

在前景数据包中声明各项限定信息，关联作为依据的实际场址记录。记录包含实测水分的放行基准，干基换算另行报告。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_net_mass | toll_refining_service, returned_white_sugar | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 通过校准的放行秤或可追溯的散装净重记录取得验收时实际水分基准下的糖净质量，适用时扣除实测皮重。排除放行前暂扣量、拒收量及已计量物料的重复事件。 |
| sucrose_basis | 含糖来料、产品、库存与残余物 | 已声明基准的质量分数 | kg/kg | 用配对实测水分将干基蔗糖含量换算为实际称量基准。保留检测方法和采样基准，使用偏振度换算时记录经验证的换算关系。折光法可溶性固形物单独记录。 |
| utility_boundary_units | 电力、蒸汽、工艺供水、返还冷凝水与废水 | 实测能量、质量或体积 | 适用的 kWh、MJ、kg 或 m3 | 各公用工程介质分别计量。使用蒸汽质量与实测热力状态换算净有用能量前，确定供汽及冷凝水返还边界。液体体积换算质量时，采用有明确温度与组成基准的实测密度。 |
| release_load_units | 实测大气排放与废水表征 | 污染物质量 | kg | 匹配流量、浓度、测量时段和运行状态，保留浓度及流量采样条件。保留检出限，分别标识移交的水相污染负荷与直接环境排放。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 经称量并由独立精炼厂接收保管的、可识别的客户所有单一等级甘蔗结晶原糖。 |
| starting_condition_role | 服务清单物料台账中的客户所有中间产品输入。 |
| product_classification_scope | 范围窄于 CPC 3.0 88164，区别于精制糖商品和 CPC 3.0 88165 收费或合同可可、巧克力和糖果加工服务。 |
| recursive_input_rule | 外来原糖作为独立实物流记录。厂内回用糖浆、甜水、糖晶种、相容返工物料和冷凝水作为内部转移追踪。构建精制糖商品模型时，服务和原糖上游负荷均仅计入一次。 |
| upstream_dataset_requirement | 加工方实际供应的电力、蒸汽、水、化学品、活性炭与外部处理连接代表性数据集。原糖生产和进厂运输应可追溯，供衔接商品模型时使用，其负荷位于独立服务边界之外。 |
| disclosure | 声明所有权、保管与放行节点、放行质量和重量基准、工艺配置、库存与返工核算、公用工程计量、转移与处理去向，以及独立服务范围外的类别。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| refinery_gate | 接收到验收放行 | 包括接收及加工前储存、洗糖与回溶、磷酸法澄清及过滤、活性炭处理、蒸发、结晶、离心、干燥、冷却、厂内搬运、清洗、排放控制、返工和放行核验。以装运前首次验收放行为终点。 | unsd-cpc3-notes-2025, us-epa-ap42-cane-refining-1997 |
| customer_custody | 原糖与精制糖 | 将来料所有人和批次编号关联生产运行及放行编号。客户糖品的接收保管与放行作为实物流记录。委托服务是唯一的定量参考。独立销售、放行后储存、外运和包装均在本边界之外。 | unsd-cpc3-notes-2025, vmc-interim-2022 |
| refinery_transfers | 精炼废水与固体残余物 | 计入厂内收集、暂存和移交前实际预处理，并将应归属的外部运输和处理分别连接且仅计一次。交外部处理系统的废水作为一项技术系统间转移，处理排放计入所衔接的处理清单。直接大气排放在实际厂内控制设施出口记录。 | us-epa-sugar-effluent, us-epa-ap42-cane-refining-1997 |
| matched_campaign | 批组、库存及回流 | 将放行记录与真实进料、专用和共用公用工程、失败加工活动以及对应残余物配对。逐项归集各期初、期末库存及未完工负荷，并仅结转至匹配时段一次。内部回流保留在精炼厂台账内。 | us-epa-ap42-cane-refining-1997, ec-environmental-footprint-2021 |

## 6. 过程清单结构

在一个服务过程中保留分工段平衡及计量记录。全部归一化交换采用同一个已验收放行批组。其他适用的化学品、维护投入或实测排放须逐项设立物理身份明确的清单行。判定可选交换未发生，须有场址配置和记录支持。缺失证据计为数据缺口。该边界暂无可转用的精炼产率、资源耗用、残余物或排放范围。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| toll_refining | 甘蔗原糖独立委托精炼 | required | 客户原糖可追溯、采用规定精炼路线且完成单一等级结晶白砂糖散装首次验收放行 | foreground_production | 每 1 kg 参考流 |

### 过程：甘蔗原糖独立委托精炼（`toll_refining`）

#### 输入

##### 产品流

###### 客户所有的甘蔗原糖 (`customer_raw_cane_sugar`)

依据保管及称量记录登记对应批组来料净重。核对库存变动，退还的未用原糖作为独立实物流记录。

- 选定流：客户所有的甘蔗原糖
- 流属性/单位：质量 / kg
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：vmc-interim-2022

###### 外购电网电力 (`purchased_electricity`)

通过匹配的计量点记录搬运、精炼、冷却、清洗、控制设施和归属的共用用电。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：us-epa-ap42-cane-refining-1997

###### 外购工艺蒸汽 (`purchased_steam`)

使用匹配的供汽和返还计量记录，并与蒸汽数据集的净能量口径一致。蒸汽质量单独纳入水量台账。

- 选定流：外购工艺蒸汽
- 流属性/单位：能量 / MJ
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：us-epa-ap42-cane-refining-1997

###### 外供工艺用水 (`supplied_process_water`)

计入工艺、清洗和预处理所用且可明确归属该批组的外部计量供水。

- 选定流：外供工艺用水
- 流属性/单位：体积 / m3
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：us-epa-sugar-effluent

###### 磷酸 (`phosphoric_acid`)

依据领用记录及经核实的溶液浓度核对磷酸法澄清的酸耗量，质量基准与链接数据集相同。

- 选定流：磷酸
- 流属性/单位：质量 / kg
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：us-epa-ap42-cane-refining-1997

###### 氢氧化钙 (`calcium_hydroxide`)

按所声明的供货基准记录氢氧化钙实际耗用，稀释水另计。

- 选定流：氢氧化钙
- 流属性/单位：质量 / kg
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：us-epa-ap42-cane-refining-1997

###### 聚丙烯酰胺絮凝剂 (`polyacrylamide_flocculant`)

仅在配方及投加记录可核实时计入；其他絮凝剂应使用独立且经确认的流。

- 选定流：聚丙烯酰胺絮凝剂
- 流属性/单位：质量 / kg
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：us-epa-ap42-cane-refining-1997

###### 颗粒活性炭 (`granular_activated_carbon`)

将装填及更换质量与炭床使用期、库存相匹配，再生炭供应及再生负荷须与新炭区分。

- 选定流：颗粒活性炭
- 流属性/单位：质量 / kg
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：us-epa-ap42-cane-refining-1997

###### 氢氧化钠清洗溶液 (`cleaning_sodium_hydroxide`)

仅记录已核实浓度的实际清洗耗用，其他清洗配方分别列为独立投入。

- 选定流：氢氧化钠清洗溶液
- 流属性/单位：质量 / kg
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：ec-environmental-footprint-2021

#### 输出

##### 产品流

###### 客户所有甘蔗原糖的委托精炼服务 (`toll_refining_service`)

以验收合格实物质量计量收费服务，物料台账无需重复计一份糖品质量。

- 选定流：客户所有甘蔗原糖的委托精炼服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：`fixed_value`
- 适用范围：`generic`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：vmc-interim-2022

###### 客户所有的散装精制结晶甘蔗白砂糖 (`returned_white_sugar`)

以相同的验收称重将实物计入客户已放行库存，与收费服务以及后续销售分别记录。

- 选定流：客户所有的散装精制结晶甘蔗白砂糖
- 流属性/单位：质量 / kg
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：codex-cxs-212-1999

###### 退还的客户所有未加工甘蔗原糖（`returned_raw_cane_sugar`）

仅计入实际退还客户的可追溯未加工来料，记录原来料批次和交接净重。该退还量不计入已完成精炼服务量或环境抵扣。

- 选定流：客户所有的未加工甘蔗原糖
- 流属性/单位：质量 / kg
- 数量规则：经核实的退还净质量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：unsd-cpc3-notes-2025, vmc-interim-2022

###### 移交利用的甘蔗糖精炼糖蜜 (`customer_refinery_molasses`)

仅计入单独对外移交的精炼糖蜜，要求实测净重、组成检测、合同所有权及经证实的合法接收用途。留存或回流糖浆保留在内部台账。

- 选定流：移交利用的甘蔗糖精炼糖蜜
- 流属性/单位：质量 / kg
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：us-epa-ap42-cane-refining-1997

###### 返还供汽方的蒸汽冷凝水 (`returned_steam_condensate`)

只记录实际跨越合同供汽边界的返还量；纳入蒸汽核算，另行计取共产品或能源抵扣不适用。

- 选定流：返还供汽方的蒸汽冷凝水
- 流属性/单位：质量 / kg
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：ec-environmental-footprint-2021

##### 废物流

###### 移交外部处理的甘蔗糖精炼废水 (`wastewater_to_treatment`)

采用监测交接点的记录，同时登记接收处理方、采样与实际处理路线。厂内预处理另在设施台账中记录。

- 选定流：移交外部处理的甘蔗糖精炼废水
- 流属性/单位：体积 / m3
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：us-epa-sugar-effluent

###### 磷酸法浮选澄清脱水滤饼 (`phosphatation_cake`)

实测滤饼移交质量并扣除皮重，记录水分、重要时的糖含量及处理去向。

- 选定流：磷酸法浮选澄清脱水滤饼
- 流属性/单位：质量 / kg
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：us-epa-ap42-cane-refining-1997

###### 送出场的废颗粒活性炭 (`spent_granular_carbon`)

记录移出滤料的分类、含水基准与经核实的处理或再生去向。防止与再生炭供应数据集重复。

- 选定流：送出场的废颗粒活性炭
- 流属性/单位：质量 / kg
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：us-epa-ap42-cane-refining-1997

###### 弃置的不合格结晶甘蔗糖 (`discarded_offgrade_sugar`)

仅计入弃置并移交至有凭证处理去向的物料。暂扣糖和返工糖在结案前保留于内部库存台账。

- 选定流：弃置的不合格结晶甘蔗糖
- 流属性/单位：质量 / kg
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：us-epa-ap42-cane-refining-1997

###### 移交处理的不可利用甘蔗糖精炼糖蜜 (`refinery_molasses_for_treatment`)

只记录作为废物单独移交的糖蜜。进入废水系统的糖蜜质量仅计入该废水表征。

- 选定流：移交处理的不可利用甘蔗糖精炼糖蜜
- 流属性/单位：质量 / kg
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：us-epa-sugar-effluent

###### 移交处理的捕集糖尘 (`captured_sugar_dust`)

区分返回过程的回收糖尘与移交处理的弃置捕集固体。

- 选定流：移交处理的捕集糖尘
- 流属性/单位：质量 / kg
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：us-epa-ap42-cane-refining-1997

##### 基本流

###### 直接排入空气的可过滤颗粒物 (`emitted_filterable_pm`)

以可归属运行中控制设备出口的实测浓度及同基准排气量计算。保留实测颗粒物类别，并区分捕集糖尘。

- 选定流：直接排入空气的可过滤颗粒物
- 流属性/单位：质量 / kg
- 数量规则：向该交换归集的实测或核算量除以同一批组验收的精制糖净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：us-epa-ap42-cane-refining-1997

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocate_toll_activity | 委托服务及共用作业 | 优先按订单、生产线、批次和计量点拆分。对不可拆分的公用工程或设施，按适合该交换的实测因果驱动量分配，例如蒸汽需求、负载与运行时间或采样测得的废水负荷。将分配量与设施合计核对。计入应归属的开机、清洗、损耗和失败作业，将相应负荷计入相关验收批组或有记录的相容作业组。披露估算，并测试会显著影响结果的备选方法。 | ec-environmental-footprint-2021, us-epa-ap42-cane-refining-1997 |
| allocate_customer_material | 委托服务及客户糖品 | 在服务项下报告加工方作业负荷，另行追踪客户所有的糖品实物。衔接下游商品系统时，原糖上游生产与运输和精炼服务各计一次。服务和其实物放行记录共同表征同一功能，无须作为两个独立功能分摊。 | unsd-cpc3-notes-2025, vmc-interim-2022, ec-environmental-footprint-2021 |
| allocate_molasses | 最终精炼糖蜜 | 可拆分时，将专用回收作业归于其所服务的产出。独立共产品功能须有记录的规格、所有权和实际合法利用作依据。若衔接研究须分配已确认共产品功能的联合负荷，披露所依据的物理关系或说明其他方法的适用性，核对负荷总量并测试重要选择。糖蜜无论返还、出售或弃置，均不自动取得抵扣。已有凭证的弃置按废物处置责任处理。 | us-epa-ap42-cane-refining-1997, ec-environmental-footprint-2021 |
| allocate_residuals | 废水、废活性炭及其他残余物 | 将收集、预处理及相关外部处理一次归属于产生作业。回收情景须证明实际去向，并说明衔接研究如何核算处理与原料供应抵扣。 | us-epa-sugar-effluent, ec-environmental-footprint-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_gate | toll_refining | 保管、来料及验收放行 | 委托订单、批次台账、称量凭条、检测证明和放行记录 | 客户物料账户、订单、来料和产品批号、拆分合并谱系、等级、毛重、皮重、净重、质量检测方法及结果、验收状态、放行时间及此前的放行编号 | 联结来料、批次谱系、签署或客户认可的放行台账、实验室及校准称量记录。更正须与被替代事件逐项核对。 | kg、时间戳及检测单位 | 每次收货、拆分、转移、放行或更正 | 完成验收的生产批期或台账相匹配的连续可比批期 | 单一精炼厂、指定生产线及放行节点 | 累加匹配批组中不同合格批次份额的首次验收放行净质量 | 秤校准、称量凭条、质量证明、订单及原放行或更正凭证 |
| cp_stock_sucrose | toll_refining | 原糖、中间品、客户库存及含糖残余物 | 批次追踪、库存盘点和实验室记录 | 批次与运行编号、期初期末原糖与在制品库存、暂扣、回溶、回流、残余物、转移、重量或体积及密度、配对水分、组成和采样方法 | 在各边界按质量与检测值核对可识别的库存状态及转移。适用时纳入糖蜜与有代表性的含糖残余物及废水。 | kg、m3 及蔗糖质量分数 | 每次物料流动和库存边界，按批次或核算期开展代表性检测 | 同一生产批期，含结转或累计的作业 | 原糖和中间产物储存区、各工段、放行及残余物移交点 | 将已完成批组的投入、产出与库存变动合并且只计一次，内部配对转移单列台账 | 带时间戳的盘点记录、批次谱系、经验证的方法与检出限 |
| cp_utilities | toll_refining | 电力、外购蒸汽、工艺供水及冷凝水返还 | 计量日志和供应商账单 | 时间、运行状态、计量点编号、读数、蒸汽和返还冷凝水质量及热力状态、水量、其他含水投入、蒸发基准、公用工程地域和共用负荷驱动量 | 可行时分表计量，用供应商记录核对交付和返还。将负荷与运行及清洗时段配对，并核对共用计量点分摊。 | kWh、kg、MJ、m3 及状态读数 | 按运行或班次记录，并在报告期核对计量总量及账单 | 对应批期及所涉开机、清洗和返工时间 | 服务生产线、公用工程接口及共用计量点 | 按批组合计实测或按物理依据归属的介质用量，保留介质分类与质量或能量基准 | 仪表校准、公用工程供应规格、蒸汽表或等效热力方法及共用负荷核对记录 |
| cp_consumables | toll_refining | 精炼助剂、清洗剂及吸附滤料 | 领用记录、投加日志及滤料更换日志 | 领退质量、浓度、库存、炭床编号、使用期、新炭或再生炭及批号 | 以运行记录、库存及供应商规格核对实际化学品领用和炭床更换。 | kg 和质量分数 | 每次领用或更换及各库存边界 | 匹配批期与共用滤料实际使用寿命 | 生产线及相关耗材库存 | 以计量用量或炭床使用情况归集净耗用且只计一次，共用时段按有因果关系的用量分摊 | 供应商规格、装填和更换记录、库存及分摊凭证 |
| cp_residuals | toll_refining | 糖蜜、其他对外转移与废水水质 | 称量凭条、移交联单、接收凭证和废水检测 | 批次或流编号、质量或体积、水分、密度、采样时段、适用的五日生化需氧量与悬浮物、接收方、所有权、分类、去向及日期 | 将厂内残余物台账与移交计量或称量和接收记录对应。将代表性废水样品与流量时段进行配对。 | kg、m3 及检测单位 | 每个移交批次与废水监测时段 | 同一批组，延迟移交通过库存核对 | 糖蜜罐、固体移交点和外部废水接口 | 按实物流和证实的去向汇总，结转量仅校正一次 | 接收验收凭证或废物证明、计量与检测记录、去向及浓度检出限 |
| cp_air | toll_refining | 大气排放 | 经验证的排气筒测量与运行日志 | 排气口、污染物类别、气体基准、流量、浓度、监测期、运行与治理设施状态、运行小时及检出限 | 将实际出口同时取得或兼容的测量与运行记录匹配。需外推时，说明代表性及外推依据。 | kg、浓度、体积及时间 | 每次检测或监测时段，覆盖有代表性的运行状态 | 匹配批期及有记录的治理与运行状态 | 生产线后处理及其他适用精炼排气口 | 按物质、实测类别和环境介质汇总可归属排放负荷 | 采样报告、校准、检出限、代表性及归属依据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| released_net_mass | toll_refining_service, returned_white_sugar | 对每份独立验收批量，以毛重减实测皮重或采用核实的净重读数。只对首次有效放行量求和，得 A。按有凭证的更正替代原记录，剔除重复、撤销、暂扣和拒收量。若放行被撤销，核对后续有效状态，同一物料量最多计量一次。 | cp_gate 与 cp_stock_sucrose | 大于零的验收净质量 A，单位 kg，及唯一放行台账 | vmc-interim-2022, codex-cxs-212-1999 |
| cohort_exchange_basis | 所有清单行 | 将每个交换量加总或归集至同一放行批组，再除以 A，报告每 1 kg 参考流的交换量。保留各介质的原计量单位。计算前通过库存记录结转未完工批次负荷，分母非正值或无法核对时按错误调查。 | A、cp_gate、cp_stock_sucrose、cp_utilities、cp_consumables、cp_residuals 与 cp_air | 每 1 kg 参考流的交换量 | ec-environmental-footprint-2021 |
| sucrose_closure | 含糖来料、库存及输出 | 各物流的实测净质量乘以实测同基准蔗糖质量分数。以进入蔗糖加期初库存，对照已验收精制糖、未用原糖退还、独立移交糖蜜、其他残余物和废水中的蔗糖、期末库存与有依据的转化或损失。内部回溶与回流均不计入外部平衡两侧。记录无法解释的差额、不确定性与基于场址证据的闭合判据。 | cp_gate、cp_stock_sucrose 与 cp_residuals | 各流所含蔗糖质量（kg）及未闭合差额 | us-epa-ap42-cane-refining-1997, codex-cxs-212-1999 |
| purchased_steam_energy | purchased_steam, returned_steam_condensate | 用匹配的交付蒸汽质量乘以相对于已记录参考状态的比焓。按已声明的净交付口径扣除同基准实际返还冷凝水的能量。若供货无实物返还，采用相对于同一已声明参考状态的交付能量。采用实测状态，披露返还边界，并选择同基准的公用工程数据集。kJ 除以 1,000 换算为 MJ。 | cp_utilities | 外购蒸汽净能量（MJ）与返还记录 | us-epa-ap42-cane-refining-1997 |
| water_steam_balance | 水、蒸汽、库存、产品及残余物 | 以外供水、蒸汽总质量、来料所含水分及期初储水，与返还冷凝水、移交废水、实测或有记录依据的蒸发、产出所含水分及期末储水核对。重要交换只有体积数据时采用实测密度换算。厂内冷凝水或甜水回用不增加外部取用量。保留原质量数据及不确定性备查。 | cp_gate、cp_stock_sucrose、cp_utilities 与 cp_residuals | 各去向水量（kg）、库存变化及无法解释的差额 | us-epa-ap42-cane-refining-1997, us-epa-sugar-effluent |
| measurement_load | emitted_filterable_pm, wastewater_to_treatment | 将采样浓度乘以同基准同时间段监测流量，统一量纲后再加总。水中浓度 mg/L 与体积 L 相乘，空气浓度 mg/m3 与体积 m3 相乘，所得 mg 除以 1,000,000 换算 kg。记录低于检出限的处理。仅归集所选边界中的精炼厂出口排放或技术系统间转移。 | cp_air、cp_residuals 及匹配运行数据 | 各实测类别、时段及转移或受纳介质对应的负荷（kg） | us-epa-ap42-cane-refining-1997, us-epa-sugar-effluent |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_gate_genealogy | 委托订单、合格判定和放行 | 确认客户所有权、独立保管、批次谱系、单一合同等级及有效的检测和放行凭证。在归一化前核实未知重复事件及撤销放行。 | 订单及库存台账、校准称量凭条、检测结果与放行历史 |
| dq_complete_cohort | 库存、返工和负荷 | 核对与同一验收分母对应的期初、期末库存和跨期作业。核算拒收、清洗及批期变化。说明不确定性及计量或检测覆盖不足的影响。 | 库存及运行核对、公用工程负荷归属和不确定性记录 |
| dq_closure | 蔗糖、水及蒸汽 | 根据仪表、采样和盘点不确定性建立场址闭合判据，调查超出判据的偏差，说明调查、修正及仍存的重大不平衡。 | 检测结果、质量与公用工程平衡及调查记录 |
| dq_fate | 糖蜜、废水、滤饼及其他残余物 | 核实保管责任、重量、去向和支持其组成及分类的证据。分别记录外送处理与向空气或受纳水体的释放。 | 交接记录、处理数据关联、适用的许可或记录和监测数据 |
| dq_representativeness | 等级、技术、时段及背景数据集 | 说明量化基准、计量覆盖及实际配置和数据集的相容性。披露排除项和不确定性，区分缺测与证实未发生。 | 工艺图、计量采样方案、地域和期间、背景链接及有记录的省略项 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| check_release | 参考对象与放行凭证 | 缺失所有权、等级、可追溯链、首次验收放行，或重复计量、验收净质量非正值时，判为不合格。依合同与放行凭证检验等级和水分基准。 | unsd-cpc3-notes-2025, vmc-interim-2022, codex-cxs-212-1999 |
| check_matched_ledger | 来料、能源、水、库存与分母 | 核查各账目采用同一批期、质量基准与控制点。核对来料和内部回流、蔗糖和水量平衡、期初期末库存及归属计算。将错配时段、重复负荷、无依据的换算或无法解释的重大差额标记为待审。 | us-epa-ap42-cane-refining-1997, ec-environmental-footprint-2021 |
| check_residual_routing | 糖蜜、废水、废物与大气排放 | 逐项要求重要残余物的实际分类、保管、数量及去向。废水转移及其处理排放重复录入、同一糖蜜重复归入多个去向、或缺乏匹配测量与治理设施状态的排放负荷均不合格。 | us-epa-sugar-effluent, us-epa-ap42-cane-refining-1997 |
| check_use_claim | 数据集质量与范围 | 核查单一路线、服务和商品的不同功能、供应边界以及已披露的范围和省略项。将以通用量或法规限值代替一手测量，或废水直接排放超出范围的情况标记为问题。报告各已完成与未解决的核查及其证据。 | unsd-cpc3-notes-2025, us-epa-sugar-effluent, ec-environmental-footprint-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 经相容研究审查与交换身份验证后，可用作 secondary_dataset 或 background_dataset |
| downstream_use | 表征匹配的客户所有甘蔗原糖供应链中的独立委托精炼步骤。 |
| allowed_use | 提供相同路线、等级、放行节点及处理配置每验收净千克的精炼负荷。衔接商品系统时另计上游原糖与放行后阶段。 |
| excluded_use | 自营糖产品生产或销售、蔗汁提取、甜菜糖与液体糖、糖果、其他澄清或脱色路线、精炼废水直接排放、零售包装和下游运输。 |
| required_metadata | 场址与期间、路线、合同与保管界点、等级及检测方法、客户批次谱系及匹配放行、公用工程基准、废水与物料去向、数据所有权及修订。 |
| required_quality_disclosure | 定量基准与实物流身份的核验、平衡与不确定性、实测覆盖、分配、排除项、残余物去向及外部数据集适用性。 |
| update_trigger | 所有权或等级、关口或路线、蒸汽和废水边界、残余物去向、测量基准、覆盖或分配方法变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [联合国统计司《CPC 3.0 说明》，2025 年 6 月 30 日，第 473–474 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473) | 第 88 大类中客户所有权与收费加工的共同范围、子类 88164 与相邻子类 88165。 |
| vmc-interim-2022 | literature | [Victorias Milling 公司截至 2022 年 11 月 30 日的中期财务报表，PDF 第 18 页](https://victoriasmilling.com/public/storage/website/library/GLiMP1038DGTqAutwU79F1pZqFt8Ajdzhptubndh.pdf#page=18) | 对其他制糖厂生产的第三方原糖提供委托精炼的直接证据，区分商品销售、原糖生产和委托业务。 |
| us-epa-ap42-cane-refining-1997 | official_guidance | [美国环保署《甘蔗制糖 AP-42 背景报告》，1997 年 6 月，第 2.2.3–2.4 节及图 2-2](https://www.epa.gov/sites/default/files/2020-10/documents/b9s10-1a.pdf#page=14) | 精炼工段、控制点及可能的物料与排放去向，需结合实际场址表征。 |
| us-epa-sugar-effluent | official_guidance | [美国环保署《制糖废水指南》，行业说明与结晶甘蔗糖精炼分项](https://www.epa.gov/eg/sugar-processing-effluent-guidelines) | 区分原糖提取与精炼，区分直接环境排放与外部处理转移，并提供废水监测背景。 |
| codex-cxs-212-1999 | standard | [粮农组织与世卫组织食品法典《糖标准》CXS 212-1999，第 1 节及附录](https://www.fao.org/fao-who-codexalimentarius/sh-proxy/ua/?lnk=1&url=https%253A%252F%252Fworkspace.fao.org%252Fsites%252Fcodex%252FStandards%252FCXS%2B212-1999%252FCXS_212e.pdf) | 甘蔗原糖与白色结晶糖的类别及质量规格字段。实际等级和检测方法来自合同及场址证据。 |
| ec-environmental-footprint-2021 | method_factor | [欧盟委员会建议 (EU) 2021/2279，附件 I 第 3.2.1、4.4.8 与 4.5 节](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | 功能单位规范、优先拆分和需要时有依据的分配。 |
