---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.pharmaceutical-product-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客户所有的对乙酰氨基酚片剂直接压片加工服务

## 1. 范围与适用性

本规则适用于有记录的实际付费订单。场址使用客户所有的对乙酰氨基酚直接压片用颗粒，通过直接压片制成一种已确立、合法、非无菌、单一活性成分、无包衣的口服速释片剂，可为胶囊形片剂。仅采用散装成品在零售包装或发运前有记录的首次工厂放行并获验收事件。客户在此边界内始终拥有颗粒及成品片剂，制造方收取可单独识别的加工服务费。应将路线、所有权、费用、场址和放行证据对应同一订单及批次，或同一成品规格下经核对的一组批次。

本规则范围排除原料药生产、颗粒制备、包衣或改良释放片剂、复方制剂、零售包装、成品销售和仅对已制成片剂提供的服务。单凭品名、运输条款、成品发票或散装库存暂存批准，无法证明制造路线、持续所有权或验收。

美国 FDA 对 Perrigo 的检查报告记载了商业生产中有明确名称的对乙酰氨基酚直接压片用颗粒的接收、批准和投料、片剂压制、散装收集及批次追踪。报告还记载了其中一个明确产品的包衣环节。本方法仅用该案例佐证直接压片路线，公开批次无法证实符合条件的付费加工，场址须另行证明无包衣散装成品的验收放行。美国环保署的行业分析分别识别生产粉尘和设备清洗废水两条环境路径。Perrigo 的产品标签可佐证若干可能使用的辅料身份，是否纳入取决于实际来料规格及批次领料记录。

提交给美国证交会的 Patheon 协议附件及相关公开申报记载了其他情形下的付费生产以及工厂放行与后续发运的区别。Cadista 协议说明客户供料和加工收费可以与购买成品同时存在。须对实际对乙酰氨基酚订单验证所有权和放行。任何公开案例均无法同时证明同一合格批次的客户持续所有权、独立服务费、无包衣散装成品验收及环境清单。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.pharmaceutical-product-manufacturing-services |
| classification_refs | CPC 3.0 药品制造服务的较窄子集。联合国统计司第 88 大类说明要求实物投入属于其他单位、产出不归服务提供方所有，并以服务取得报酬。ISIC Rev. 4 第 2100 类将独立药品包装服务排除在制造之外。 |
| covered_products | 用客户所有的对乙酰氨基酚直接压片用颗粒付费加工，压制为一种无包衣速释散装片剂规格；客户持续拥有成品直至首次工厂放行并获验收。 |
| excluded_products | 原料药或颗粒生产、包衣或改良释放片剂、复方制剂、零售包装、制造方自有货物以及仅对已制成品提供的服务。 |
| representative_product | 在付费订单下首次放行并验收的一批具有记录的已确立无包衣对乙酰氨基酚速释散装片剂。 |
| production_route | 接收并领用经批准使用的来料颗粒，直接压片，完成批次质量判定并作散装包装，至首次工厂放行并获验收。在同一核算单元内计入场址公用资源、抽尘和水基清洗。 |
| market_state | 首次在工厂放行并获验收的客户所有无包衣散装成品片剂，尚未进行零售包装或发运。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 使用客户所有的对乙酰氨基酚颗粒完成直接压片，制成无包衣速释片剂的付费加工服务。 |
| How much | 对应 1 千克验收合格成品片剂净质量的服务量。 |
| How well | 同一订单下，申报散装规格有可追溯的、经授权并获验收的首次工厂放行。 |
| How long or cycle | 单一场址内一个已完成订单，从具名颗粒接收至同一批次或同一规格的已核对批组首次散装成品放行并获验收。 |
| reference_flow_link | `accepted_service_out` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 通过验收的对乙酰氨基酚无包衣速释片剂加工服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 颗粒等级、供应商物料编号和批号; 散装片剂成品规格; 直接压片且无包衣; 放行前的散装包装; 单一场址及期间; 同一订单和批次的关联; 颗粒及成品片剂的持续所有权; 独立费用; 经授权的首次散装放行并获验收及正值片剂净质量; 交换覆盖范围和环境去向。 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 以首次在工厂放行且获验收的 1 千克成品片剂净质量为归一化基准。采用同一已放行批组可追溯称重记录中已核对且为正的净质量。适用时扣除有记录的皮重。验收质量不含包装、留存库存、拒收品及待定量。 |

数量、标称单件质量、订单量、含包装毛重或发票金额均不能代替有记录的验收净质量。参考流所关联的清单行表示付费服务。对应的片剂实物交付单独列入实物核算，不重复计入已交付服务量。

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 场址接收并代客户保管单一已识别等级的对乙酰氨基酚直接压片用颗粒，通过供应商物料编号、等级和批号与订单相连。 |
| starting_condition_role | 有明确名称的对乙酰氨基酚颗粒作为一项实物库存，已随颗粒交付的组分计入该项。 |
| product_classification_scope | 保留客户所有权并收费的业务中，一种已确立的无包衣对乙酰氨基酚速释散装片剂规格。 |
| recursive_input_rule | 颗粒接收及未用料返还作为实物保管流分列。扩展产品模型采用对账后的订单颗粒耗用量，按物料批号追踪结转库存，直至后续耗用或最终处置。 |
| upstream_dataset_requirement | 扩展研究时，按下列分配规则，分别为客户颗粒及工厂单独供应的投入匹配兼容的供给数据集。颗粒数据集涵盖已经预混入的组分。工厂前景包括边界内可归属的交换及作业。 |
| disclosure | 申报颗粒等级及批次关联、实际路线与散装包装、所有权、费用和放行证据、计量覆盖范围、库存及残余物去向和证据缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_qualifying_order` | `factory_service` | 仅在客户持续拥有已识别的对乙酰氨基酚颗粒及成品片剂、同一订单载明已完成制造的独立费用，且场址批记录证实申报的无包衣速释直接压片路线时，才可纳入该批次。路线或所有权与条件冲突则不适用。证据未经核实时适用性不完整。 | `unsd-cpc3-pharmaceutical-service`, `unsd-cpc3-division-88`, `unsd-isic4-pharmaceutical-manufacture`, `sec-patheon-manufacture-exhibit-2005`, `sec-patheon-service-accounting-2011`, `sec-cadista-title-exhibit-2011`, `fda-perrigo-acetaminophen-inspection-2006` |
| `boundary_first_release` | `factory_service` | 场址边界始于有记录的颗粒接收，止于同一订单下散装成品片剂首次经授权在工厂放行并获验收。保留独立的放行事件及日期。散装暂存、缺少订单验收记录的质量判定、零售包装、开票、发运或交付均不能代替该节点。 | `sec-patheon-manufacture-exhibit-2005`, `sec-patheon-service-accounting-2011`, `fda-finished-drug-bulk-containers` |
| `boundary_site_ledger` | `factory_service` | 纳入可归属的库存处理、压片与抽尘、边界内质控抽样、清洗及散装包装。颗粒及单独采购投入的上游生产位于前景单元之外，扩展建模时按第 7 节指定供给关联。零售包装、后续储存、运输及使用位于放行之后。对边界内产生的残余物追踪至有记录的去向，每项关联一次处理。 | `fda-perrigo-acetaminophen-inspection-2006`, `epa-pharmaceutical-effluent-development-1998`, `fda-finished-drug-bulk-containers`, `ghg-protocol-product-standard` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `factory_service` | 直接压片及散装放行 | required | 有同一场址批次与放行证据的合格付费订单。 | 单一前景核算单元 | `accepted_service_out` |

### 过程：直接压片及散装放行（`factory_service`）

在一个过程中采集物料接收、库存流转、压片班次及抽尘、边界内的质量抽样、设备与地面清洗及散装包装。将活动记录对应同一批次或有证据的计量期间。各条件清单行仅用于其所述交换。场址采用其他已识别材料或存在其他显著交换时，用最适用的采集协议按实际流身份另列清单行。核查确认未发生的交换与证据缺失分开披露。场内返工和现场纯化用水不增加跨界交换。

#### 输入

##### 产品流

###### 接收的对乙酰氨基酚颗粒（`principal_solid_in`）

凭单一有记录的等级、供应商物料编号、接收批号及证明文件识别实物库存。按客户所有权核对接收、领用及后续去向。

- 选定流：对乙酰氨基酚直接压片用颗粒
- 流属性/单位：质量 / kg
- 数量规则：按批记录扣除容器皮重后的实际接收净质量，作为保管交换。厂内耗用量另按核对后的领料、库存及去向记录计算并归属批组。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_custody`
- 来源：`fda-perrigo-acetaminophen-inspection-2006`, `ghg-protocol-product-standard`

###### 单独领用的聚维酮（`povidone_in`）

仅在来料及批次领用记录证实该物料独立供应给合格批次时计入。标签记载或来料颗粒中含该组分均不能证实单独交换。

- 选定流：聚维酮
- 流属性/单位：质量 / kg
- 数量规则：采用已对账的可归属领料净质量及单列的领前损失。领料净量已涵盖有证据的领后损失。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_issue`
- 来源：`nlm-perrigo-acetaminophen-tablet-label`, `ghg-protocol-product-standard`

###### 单独领用的预胶化玉米淀粉（`pregelatinized_maize_starch_in`）

仅在来料及批次领用记录证实该物料独立供应给合格批次时计入。标签记载或来料颗粒中含该组分均不能证实单独交换。

- 选定流：预胶化玉米淀粉
- 流属性/单位：质量 / kg
- 数量规则：采用已对账的可归属领料净质量及单列的领前损失。领料净量已涵盖有证据的领后损失。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_issue`
- 来源：`nlm-perrigo-acetaminophen-tablet-label`, `nlm-acetaminophen-maize-starch-label`, `ghg-protocol-product-standard`

###### 单独领用的硬脂酸（`stearic_acid_in`）

仅在来料及批次领用记录证实该物料独立供应给合格批次时计入。标签记载或来料颗粒中含该组分均不能证实单独交换。

- 选定流：硬脂酸
- 流属性/单位：质量 / kg
- 数量规则：采用已对账的可归属领料净质量及单列的领前损失。领料净量已涵盖有证据的领后损失。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_issue`
- 来源：`nlm-perrigo-acetaminophen-tablet-label`, `ghg-protocol-product-standard`

###### 单独领用的交联羧甲纤维素钠（`croscarmellose_sodium_in`）

仅在来料及批次领用记录证实该物料独立供应给合格批次时计入。标签记载或来料颗粒中含该组分均不能证实单独交换。

- 选定流：交联羧甲纤维素钠
- 流属性/单位：质量 / kg
- 数量规则：采用已对账的可归属领料净质量及单列的领前损失。领料净量已涵盖有证据的领后损失。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_issue`
- 来源：`nlm-perrigo-acetaminophen-tablet-label`, `ghg-protocol-product-standard`

###### 单独领用的羧甲淀粉钠（`sodium_starch_glycolate_in`）

仅在来料及批次领用记录证实该物料独立供应给合格批次时计入。标签记载或来料颗粒中含该组分均不能证实单独交换。

- 选定流：羧甲淀粉钠
- 流属性/单位：质量 / kg
- 数量规则：采用已对账的可归属领料净质量及单列的领前损失。领料净量已涵盖有证据的领后损失。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_issue`
- 来源：`nlm-perrigo-acetaminophen-tablet-label`, `ghg-protocol-product-standard`

###### 计量的电网电力（`grid_electricity_in`）

在实际仪表覆盖边界内，归属接收、压片、抽尘、边界内清洗及散装包装的读数。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：采用直接计量的可归属千瓦时，或同一仪表同期总量经核实的份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_site_utility`
- 来源：`ghg-protocol-product-standard`

###### 计量的市政供水（`mains_water_in`）

记录可归属于设备及地面清洗，以及为此在边界内制备纯化漂洗水的场址市政供水。

- 选定流：市政供水
- 流属性/单位：体积 / m3
- 数量规则：采用申报供水及仪表覆盖范围内的可归属读数。场址内制备的纯化水保留为内部流转。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_site_utility`
- 来源：`epa-pharmaceutical-effluent-development-1998`, `ghg-protocol-product-standard`

###### 外购纯化漂洗水（`purchased_purified_water_in`）

仅记录跨申报场址边界购入或接收并用于有记录漂洗的纯化水。现场纯化不产生第二项外部用水投入。

- 选定流：纯化水
- 流属性/单位：体积 / m3
- 数量规则：按外部交货记录及可归属的计量使用量，将漂洗纯化水记为产品流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_site_utility`
- 来源：`epa-pharmaceutical-effluent-development-1998`, `fda-equipment-cleaning-records`, `ghg-protocol-product-standard`

###### 清洗设备领用的水基清洁剂（`proklenz_one_in`）

仅在清洗日志和安全数据表确认该商品库存时使用本卡。按接收状态计量浓缩液，稀释用水按其供水来源另行记录。

- 选定流：ProKlenz ONE 碱性清洁剂浓缩液
- 流属性/单位：质量 / kg
- 数量规则：采用已对账的可归属浓缩液耗用量及单列的库存损失。保留以浓缩液质量为单位的证据。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_issue`
- 来源：`epa-proklenz-one-label-2011`, `fda-equipment-cleaning-records`, `ghg-protocol-product-standard`

###### 纤维纸板散装桶（`fibre_drum_in`）

仅在接收记录或放行前散装包装记录确认该组件及材质时核算此类桶。

- 选定流：纤维纸板桶
- 流属性/单位：质量 / kg
- 数量规则：采用对账后的组件干质量。确有复用时，采用有记录的分摊份额，保留实物使用和库存台账。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_packaging`
- 来源：`fda-finished-drug-bulk-containers`, `fda-perrigo-acetaminophen-inspection-2006`, `ghg-protocol-product-standard`

###### 独立散装桶内衬（`ldpe_liner_in`）

仅当供应商或散装包装记录证实内衬聚合物材质及边界内可归属的领用或接收件数时计入。

- 选定流：低密度聚乙烯桶内衬
- 流属性/单位：质量 / kg
- 数量规则：采用已对账的内衬质量，取称重值或经核实件数乘以实测单件质量。内衬和桶的皮重分列。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_packaging`
- 来源：`fda-container-closure-systems-1999`, `fda-perrigo-acetaminophen-inspection-2006`, `ghg-protocol-product-standard`

###### 领用的散装批次标签（`paper_label_in`）

仅在按批散装包装规格及领用台账证明有可归属纸质标签时计入。

- 选定流：纸质批次标识标签
- 流属性/单位：质量 / kg
- 数量规则：核算标签领用净量及单列的可归属领前损失，取称重值或经核实件数乘以实测单件质量。标签质量与桶及内衬分列。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_packaging`
- 来源：`fda-finished-drug-bulk-containers`, `ghg-protocol-product-standard`

#### 输出

##### 产品流

###### 完成的付费加工（`accepted_service_out`）

以同一订单下申报散装规格的首次工厂放行并获验收确定服务参考流。

- 选定流：通过验收的对乙酰氨基酚无包衣速释片剂加工服务
- 流属性/单位：质量 / kg
- 数量规则：1 kg
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ghg-protocol-product-standard`

###### 已验收散装片剂的实物核算（`accepted_tablet_transfer_out`）

对已计入服务参考流的批次记录其验收片剂实物质量。本项用于库存对账，不产生第二份服务收益。

- 选定流：无包衣对乙酰氨基酚速释片剂
- 流属性/单位：质量 / kg
- 数量规则：采用已关联的首次放行称重记录，扣除经核实的全部包装皮重。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_order_release`
- 来源：`fda-perrigo-acetaminophen-inspection-2006`, `ghg-protocol-product-standard`

###### 实际退回的未用对乙酰氨基酚颗粒（`principal_solid_return_out`）

要求退回料与接收颗粒为同一实物身份，且有记录表明退回跨越场址边界。场址内部退库留在流转台账。

- 选定流：对乙酰氨基酚直接压片用颗粒
- 流属性/单位：质量 / kg
- 数量规则：采用独立退回去向记录中的实际净质量，并保留接收确认。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_custody`
- 来源：`fda-perrigo-acetaminophen-inspection-2006`, `ghg-protocol-product-standard`

##### 废物流

###### 废弃完整片剂（`intact_tablet_waste_out`）

将已证实废弃的完整片剂及以完整片剂形态废弃的质控样品，与留样、待判定库存及内部回用物料分开。

- 选定流：废弃的无包衣对乙酰氨基酚片剂
- 流属性/单位：质量 / kg
- 数量规则：采用分流废物的净质量，并关联批号或样品编号及去向。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residual`
- 来源：`fda-perrigo-acetaminophen-inspection-2006`, `epa-pharmaceutical-effluent-development-1998`, `ghg-protocol-product-standard`

###### 废弃片剂碎片（`broken_tablet_waste_out`）

分流的片剂碎片有废弃记录时入账。留存或场内返工碎片在发生对外处置前保留在保管台账。

- 选定流：废弃的对乙酰氨基酚片剂碎片
- 流属性/单位：质量 / kg
- 数量规则：采用有记录的称重值和处置接收凭证。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residual`
- 来源：`epa-pharmaceutical-effluent-development-1998`, `ghg-protocol-product-standard`

###### 废弃未压片颗粒（`discarded_granulate_out`）

将拒收库存或洒落颗粒与完整片剂、抽尘粉尘及退回客户的未用料分开。

- 选定流：废弃的对乙酰氨基酚直接压片用颗粒
- 流属性/单位：质量 / kg
- 数量规则：采用实测废弃质量，关联来源批号及有记录的接收去向。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residual`
- 来源：`fda-perrigo-acetaminophen-inspection-2006`, `epa-pharmaceutical-effluent-development-1998`, `ghg-protocol-product-standard`

###### 移出场址的收集粉尘（`captured_tableting_dust_out`）

压片或搬运时收集的粉尘仅在废弃跨越边界时计量。留存或返回同批的收集粉尘仍属内部流转。

- 选定流：收集的对乙酰氨基酚压片粉尘
- 流属性/单位：质量 / kg
- 数量规则：采用抽尘收集废物的称量净质量、可归属批次或时段及已核实去向。与空气排放分列。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residual`
- 来源：`epa-pharmaceutical-effluent-development-1998`, `epa-pharmaceutical-sector-notebook-1997`, `ghg-protocol-product-standard`

###### 移交处理的设备清洗废水（`wastewater_to_treatment_out`）

当场址设备及地面清洗废水移交处理时记录该流。有对乙酰氨基酚实测结果时，另作为废水属性保留，不计作工厂直接排向水体的排放。

- 选定流：对乙酰氨基酚片剂设备清洗废水
- 流属性/单位：体积 / m3
- 数量规则：采用计量或经核实的移交体积及接收凭证，识别路径和可证实的预处理。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residual`
- 来源：`epa-pharmaceutical-effluent-development-1998`, `ghg-protocol-product-standard`

###### 废弃纤维纸板桶（`fibre_drum_waste_out`）

用于确认为废物离开场址的用过纸板桶。退回再用容器与废物分列。

- 选定流：废纤维纸板桶
- 流属性/单位：质量 / kg
- 数量规则：用包装记录、污染类别及实际处置或回收去向对账其干燥净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residual`
- 来源：`fda-finished-drug-bulk-containers`, `ghg-protocol-product-standard`

###### 废弃散装包装内衬（`ldpe_liner_waste_out`）

仅用于经核实送往处理或回收的内衬流。以内衬污染和去向证据反映其所带药物残留。

- 选定流：废低密度聚乙烯桶内衬
- 流属性/单位：质量 / kg
- 数量规则：采用有记录的内衬废物净质量，残留物可计量时另行识别其质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residual`
- 来源：`fda-container-closure-systems-1999`, `ghg-protocol-product-standard`

###### 废弃未用标签（`paper_label_waste_out`）

仅在单独废弃标签时记录。已随桶记录的粘附标签仍保留在桶的去向记录中。

- 选定流：废纸质批次标识标签
- 流属性/单位：质量 / kg
- 数量规则：采用分开收集的纸质标签废物净质量，并关联接收记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_residual`
- 来源：`fda-finished-drug-bulk-containers`, `ghg-protocol-product-standard`

##### 基本流

###### 工厂排气实测的对乙酰氨基酚（`acetaminophen_air_out`）

仅对有记录的排向室外的排气或逸散排放采用空气介质。室内测量和抽尘废物不能证实环境释放。

- 选定流：对乙酰氨基酚
- 流属性/单位：质量 / kg
- 数量规则：采用可归属的实测释放质量，或根据相符时段内可比的分析物浓度及排向室外的空气体积计算。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_environment`
- 来源：`epa-pharmaceutical-sector-notebook-1997`, `ghg-protocol-product-standard`

###### 直接淡水排口实测的对乙酰氨基酚（`acetaminophen_water_out`）

仅对申报工厂清单内已知淡水排口的实测释放使用本淡水基本流卡。移交下水道或归于独立关联处理过程的排口均不纳入。

- 选定流：对乙酰氨基酚
- 流属性/单位：质量 / kg
- 数量规则：采用可归属的实测分析物质量，或将配对的排水浓度及排放体积换算为千克。记录采样及检出限。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_environment`
- 来源：`epa-pharmaceutical-effluent-development-1998`, `ghg-protocol-product-standard`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_direct_attribution` | `factory_service` | 专用计量记录直接归属。共享仪表仅在分子与完整分母可比、可追溯且能与总量核对时，采用同一仪表边界、同一期间内有证据支持的实物份额。记录份额、覆盖范围和未分配的余量。与批组缺乏可靠关联的重要共享负荷保留为待核实项。服务费、生产目标或名义产量均不足以作为分配依据。 | `ghg-protocol-product-standard` |
| `allocation_retained_title` | `factory_service` | 分列付费服务、客户颗粒接收、获验收片剂交付、未用料返还、批次结转和废物。每个库存或去向编号仅计一次。实物返还与废物移交均不产生第二项服务产出或假定替代收益。 | `unsd-cpc3-division-88`, `ghg-protocol-product-standard` |
| `allocation_customer_supply` | `factory_service` | 在扩展产品模型中，由客户产品清单将一个与来料等级相符的颗粒上游数据集关联到按 `derive_granulate_consumption` 对账后的可归属耗用量。颗粒自带辅料保留在该数据集。若已对保管接收流建立供给关联，按耗用量对账，颗粒上游负荷仅计一次。其他客户提供的单独投入须记录采购证据，其对账后的上游数量同样在客户产品清单中关联一次。 | `ghg-protocol-product-standard` |
| `allocation_converter_supply` | `factory_service` | 在扩展产品模型中，以对账后的可归属数量，将加工方采购的辅料、清洁剂、散装包装及外购公用资源关联到对应服务投入。核查服务数据集中的供给关联，采用已有且有证据的关联，在服务投入处补足缺失的关联。逐项记录所有方或供应方、流或物料身份、可归属数量、数据集及唯一关联位置。明确披露未知所有权和缺失的供给数据。 | `ghg-protocol-product-standard` |
| `allocation_unaccepted_lots` | `factory_service` | 合格成品质量在首次获验收的放行时仅计算一次。有记录且可归属于已完成批组的返工和拒收品，其实测负荷计入该批组。拒收量、待定量和退回量不计入验收质量。独立留存的在制品及其可归属负荷结转至其所属批组。单独披露无法配对的工作。 | `ghg-protocol-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_release` | `factory_service` | 适用性及参考流分母 | 订单、批次、放行与称重记录 | 订单和批次关联、场址、来料等级和批号、无包衣直接压片路线、散装容器规格、所有权、费用、接收日、放行权限、验收事件、皮重及净质量 | 从批次谱系及领料记录核对压片、质量判定、散装包装及首次放行验收。保留已签署的所有权、费用和验收记录摘录。汇总未重复的正值验收净质量。排除待定或已拒收的数量。 | kg | 每批及每次放行事件 | 接收至首次散装放行且获验收 | 申报场址 | 未重复的验收片剂净质量 / 1 kg 参考流 | 可追溯的批次、包装、称重及已授权签署的验收记录 |
| `cp_custody` | `factory_service` | 颗粒接收与退回及片剂质量平衡 | 批次库存及称重记录 | 订单、物料等级、供应商及内部批号、期初期末库存、接收、领用总量及未用内部退库、未用料返还客户、领前损失、跨订单转移、返工、留样、在制品结转、验收产出、皮重、去向及不确定性 | 核对各项保管流转与最终去向。实际接收与返还分别列为实物交换。按批对账领用净量及领前库存损失，按批号和下一次有记录的去向追踪未用料及在制品结转。 | kg | 每次流转、处置及期末对账 | 接收至首次散装放行并获验收，后续去向证据须关联 | 申报场址的库存及保管边界 | 可归属的库存接收或退回净量 / 1 kg 参考流 | 供应商等级与批号记录或证明、对账的期初及期末库存、流转及去向编号、签收的退回单据和称重核验 |
| `cp_issue` | `factory_service` | 单独供应的辅料及清洁剂浓缩液 | 库存、到货、领用、退回及清洗日志 | 物料编号、等级、所有方或供应方、供应商批号、期初和期末质量、接收及领退料编号、库存转移、领前损失编号和数量、领后去向编号、批组、清洗事件和物料规格 | 将称重库存及流转与库存标签或规格独立核对，再按 `reconcile_supply_stock` 对账。核实批次单独用料或实际清洗。按原供货状态计量浓缩液，稀释液不计入浓缩液数量。库存损失及其废物去向采用同一事件编号对账。 | kg | 每次库存流转及清洗事件，并进行期初和期末对账 | 批组制造及放行前可归属清洗 | 申报场址 | 按物料分列的已对账可归属质量 / 1 kg 参考流 | 经核实的领料称重记录及物料规格，包括清洗品安全数据表 |
| `cp_site_utility` | `factory_service` | 场址供水及电力 | 仪表、供水交付及核验记录 | 供给来源、资源和仪表编号、设备时段覆盖、单位、读数和外部漂洗水领用体积、批组归属与共享分母 | 将有记录的仪表时段或已对账的水交付与使用记录关联批组。共享读数应识别可比较的实测实物分配依据及仪表总量。分别加总并核对各项可归属资源及供应来源。外部供水仅计一次。 | 电力 kWh，水 m3 | 每个对应期间或每次交付和使用 | 配对的放行前活动 | 申报场址及仪表边界 | 按公用资源分列的可归属数量 / 1 kg 参考流 | 已校准读数、交付记录及共享仪表对账 |
| `cp_packaging` | `factory_service` | 散装包装组件 | 库存及包装记录、组件皮重和复用台账 | 组件编号、材质及所有方或供应方、期初和期末库存、接收、领用、退回、转移、领前破损或损失编号、已领用废物去向、经核实的复用周期、干燥单件皮重及放行批号 | 按 `reconcile_supply_stock` 逐组件对账包装库存及领用。采用供应商提供或经校准的组件专属皮重。可复用包装按实际使用与结转台账及已申报的复用分摊方法核对。将随片剂离场的包装、废物或退回物分别配对至各自去向编号。 | kg | 每次流转、放行及处置，并进行期初和期末对账 | 首次放行前的接收和使用，关联后续去向 | 申报场址 | 按组件分列的已对账可归属质量 / 1 kg 参考流 | 供应商组件规格及经校准的皮重和包装记录 |
| `cp_residual` | `factory_service` | 废弃固体及清洗废水移交 | 按批废物称重、移交日志及处理接收凭证 | 废物流身份、批次或期间、净数量和单位、废物分类和污染状况、接收场址、移交编号及处理证据 | 按经核实的实物状态和路径分流。将废物称重或废水移交体积与接收确认配对，留存或回用料计入保管台账。分别汇总各流，仅关联一次接收和处理。未明处理及未称量损失列为缺口。 | 固体 kg，清洗废水 m3 | 每次移交及处理确认 | 边界内产生至有记录的接收去向 | 申报场址及核实的接收去向 | 按废物流分列的可归属数量 / 1 kg 参考流 | 皮重、读表或称重单、移交和处理证据 |
| `cp_environment` | `factory_service` | 对乙酰氨基酚直接排放 | 排气或排口监测报告 | 排口、分析物、环境介质、采样方法及时段覆盖、检测和定量限、质量或配对的实测浓度及气量或排水体积、批组份额和处理边界 | 确认路径流向所申报环境介质，样品及体积采用同一时段和计量口径。保留低于限值的数据标记。按介质及排口分别加总。收集粉尘和下水道移交分别留在废物台账。 | 按介质记录对乙酰氨基酚 kg | 每段经核实的监测期间 | 可归属的相符排放期间 | 仅限申报工厂的排放点 | 按环境介质分列的可归属对乙酰氨基酚排放量 / 1 kg 参考流 | 监测报告、方法限值、体积记录及已核实的排口归属 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_cohort` | 所有清单行 | 各交换流以原有单位记录的可归属非负数量除以同一批组正值片剂验收净质量，分母单位为千克。服务分子采用同一验收净质量。 | `cp_order_release`, `cp_custody`, `cp_issue`, `cp_site_utility`, `cp_packaging`, `cp_residual`, `cp_environment` | 每 1 kg 参考流的交换量 | `ghg-protocol-product-standard` |
| `reconcile_custody` | `factory_service` | 按颗粒批次对账期初库存加接收量与期末库存、投入生产的净领用量、未用料退回所有方及其他有记录去向。将生产投入的干质量（含单独领用辅料）与验收片剂、留存库存和样品、称重拒收物、收集粉尘以及同一边界内其他实测固体或已量化排放对账。返工和内部库存流转不计入外部交换。保留原始称重值，需要统一至干基时采用实测或经核实的含水校正。记录未知含水量、未解释差额及有记录的测量不确定性。清洗废水体积不能作为固体质量去向。有证据时采用溶解或悬浮的产品总质量。仅测定对乙酰氨基酚的结果可用于其组分平衡，不能代替产品总固体。每项计量损失仅记录一个去向。 | `cp_order_release`, `cp_custody`, `cp_issue`, `cp_residual`, `cp_environment` | 逐批库存及生产固体质量对账 | `fda-perrigo-acetaminophen-inspection-2006`, `epa-pharmaceutical-effluent-development-1998`, `ghg-protocol-product-standard` |
| `derive_granulate_consumption` | `factory_service` | 客户颗粒耗用量取该批组的净投料质量，加上有证据的可归属领前库存损失。从已完成批组的总投料扣除未用内部退库、待用或转至其他订单的未耗用量，以及归属于另一未来批组在制品的颗粒量。按各自批号记录未用料返还及未用期末库存。可归属于已完成订单的生产损失和拒收品耗用已含在净投料内。对单独留存的在制品批次，采用有记录的颗粒当量质量并结转其原供给记录。经核实的期初结转仅计入实际耗用的批组一次。逐批将计算结果与保管平衡核对，并保留未解释差额。 | `cp_custody`, `cp_order_release`, `cp_residual` | 扩展产品模型的客户颗粒可归属耗用量 | `ghg-protocol-product-standard` |
| `reconcile_supply_stock` | `factory_service` | 按每种单独物料或包装组件及其核算库存范围，期初库存加接收与转入等于期末库存、净领用、对外退回、转出及有记录的领前损失之和。净领用为领用总量扣除未用内部退库。仅按经核实的实物依据归属批组。结转、未归属及对外退回库存分别记录。放行时已领仍未用的数量从本批组份额扣除，并结转至后续耗用。可归属领前损失与调整后的批组领用量相加一次。领后损失已含在领用净量内，仅另记录其唯一废弃或其他去向。复用包装先对账实物量，再按申报方法分摊可归属用量。未解释差额单独报告。 | `cp_issue`, `cp_packaging`, `cp_residual` | 按确切身份划分的批组数量及库存结转或差额 | `ghg-protocol-product-standard` |
| `reconcile_shared_meter` | `grid_electricity_in`, `mains_water_in` | 仅在无法直接归属时，将相符计量总量乘以有证据的实物份额。核对各已分配份额与未分配余量等于同一总量。纯化水从外部购买时核对交付、库存和使用量，不将场内制水作为第二供给。 | `cp_site_utility` | 分资源的可归属数量和余量 | `ghg-protocol-product-standard` |
| `calculate_analyte_release` | `factory_service` | 若无可归属的直接实测质量而有配对数据支持计算，按分析物和介质，分别将同一期间以 kg/m3 计的浓度与以 m3 计的室外排气或排水体积相乘并加总。仅采用经核实的归属。清楚区分检出、低于限值和未测时段。 | `cp_environment` | 各环境介质中有记录的释放量 kg | `epa-pharmaceutical-effluent-development-1998`, `ghg-protocol-product-standard` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_order_match` | `factory_service` | 要求同一订单的路线、已核实来料等级和实物库存、持续所有权、独立费用、首次散装放行验收及正值净质量记录。 | `cp_order_release`, `cp_custody` |
| `quality_utility_match` | `factory_service` | 记录计量及时段覆盖、物料与包装身份、单独领用、实物归属和缺失的物料或期间。未知数量保留为缺口。 | `cp_site_utility`, `cp_issue`, `cp_packaging` |
| `quality_disposition_match` | `factory_service` | 要求区分各项移交、废物接收方、已确认处理或未核实去向、测量不确定性及直接排口监测证据。每项废水移交或残余物去向只关联一次。 | `cp_custody`, `cp_residual`, `cp_environment` |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validation_exact_order` | `factory_service` | 产品、直接压片路线、包衣状态或所有权安排与范围不符时，判定不适用。当等级与批次谱系、持续所有权、费用、首次散装放行且获验收、场址或批次证据未经核实时，保留为不完整。仅凭产品标签不能证实制造路线或合格订单。 | `fda-perrigo-acetaminophen-inspection-2006`, `fda-finished-drug-bulk-containers`, `unsd-cpc3-pharmaceutical-service`, `unsd-cpc3-division-88`, `sec-patheon-service-accounting-2011` |
| `validation_positive_mass` | `accepted_service_out` | 仅当 1 kg 服务以批组首次放行并获验收的正值片剂净质量为基准时，归一化才合格。核查全部包装皮重、独立实物与服务产出行、拒收和退回及待判定批次，以及重复事件。 | `ghg-protocol-product-standard` |
| `validation_reconciled_inventory` | `factory_service` | 要求在适用时匹配同一订单和期间，采用可追溯的原子交换和非负数量，为库存及固体平衡记录不确定性，并为各残余物确认实际路径。库存或损失无法解释、物料记录缺失、仪表覆盖未披露、去向未核实、辅料重复核算或缺少交换未发生的证据时，报告不完整。工位浓度、可收集粉尘或下水道移交不得计为直接环境排放。 | `fda-perrigo-acetaminophen-inspection-2006`, `epa-pharmaceutical-effluent-development-1998`, `epa-pharmaceutical-sector-notebook-1997`, `ghg-protocol-product-standard` |
| `validation_stock_and_supply_links` | `factory_service` | 分别核查颗粒的保管记录及耗用记录。核实独立投入的期初期末平衡、唯一的库存损失与去向编号、复用包装分摊及有记录的结转。扩展产品模型中，客户或加工方供给关联缺失或重复、将负荷归入尚未耗用的库存时，报告不完整。 | `ghg-protocol-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 符合条件的一次无包衣对乙酰氨基酚速释散装片剂直接压片付费订单的场址特定门到门清单。 |
| downstream_use | 扩展产品模型时，按对账后的耗用量关联客户颗粒的上游负荷，并通过加工服务投入关联加工方采购的投入负荷。逐项核对载入数据集已有的实际供给关联。 |
| allowed_use | 对相互匹配的订单、场址、期间、物料等级和散装成品规格进行环境核算。 |
| excluded_use | 产品制造指导、产品使用指导、独立的成品环境足迹，或在没有独立的代表性证据时移用于其他品种、场址、期间或交易模式。 |
| required_metadata | 非识别性订单及批次代号、颗粒等级与成品规格编号、路线和包装证据、场址及期间、所有权和费用记录、首次散装放行验收及净质量、库存与计量交换量、环境去向和排放介质。 |
| required_quality_disclosure | 按物料、公用资源及环境路径说明清单覆盖范围、测量不确定性和待补的原生流身份、证据及归属缺口。所引来源可佐证身份和核算边界，无法提供可移用的数量范围。 |
| update_trigger | 颗粒等级、路线、散装验收及包装、所有权、费用、场址、计量覆盖或环境去向变化时，应在再次使用前重新评估。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-pharmaceutical-service` | official_guidance | [联合国统计司 CPC 3.0 药品制造服务](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88430) | 正式子类范围及其所援引的大类说明。 |
| `unsd-cpc3-division-88` | official_guidance | [联合国统计司 CPC 3.0 第 88 大类](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88) | 实物投入归其他单位、成品不归服务方及以服务费为基础的分类条件。 |
| `unsd-isic4-pharmaceutical-manufacture` | official_guidance | [联合国统计司 ISIC Rev. 4 第 2100 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2100) | 区分制造与独立包装服务的行业分类背景。 |
| `sec-patheon-manufacture-exhibit-2005` | dataset | [Critical Therapeutics 与 Patheon 签署的制造服务协议附件（2005 年），第 3.1–3.2、4.1、5.4–5.6 节及附表 G 第 3 条和附表 A](https://www.sec.gov/Archives/edgar/data/1145404/000095013505004696/b55537ctexv10w3.txt) | 历史主要投入所有权、加工服务费、放行文件及单独约定的运输风险。 |
| `sec-cornerstone-quarterly-2009` | dataset | [Cornerstone Therapeutics 季报 10-Q（2009 年），第 16 页](https://www.sec.gov/Archives/edgar/data/1145404/000095013509003667/b75218cte10vq.htm) | 速释片剂实际商业制造与独立后段服务的历史案例，所涉活性成分不同。 |
| `sec-patheon-service-accounting-2011` | dataset | [Patheon 致美国证交会工作人员的回复（2011 年），第 9–10 页](https://www.sec.gov/Archives/edgar/data/1400431/000119312511096601/filename7.htm) | 制造方一般服务费会计处理、成品归客户所有及工厂完工模式。 |
| `sec-cadista-title-exhibit-2011` | dataset | [Cadista 与 Jubilant 签署的受托加工协议附件（2011 年），第 2.1、3.2、5.1 和 6.1(g) 节](https://www.sec.gov/Archives/edgar/data/1521762/000114420411040250/v228012_ex10-29.htm) | 独立交易案例，说明仅凭客户提供材料及收费条件无法证实客户持续拥有成品。 |
| `ghg-protocol-product-standard` | standard | [温室气体核算体系产品生命周期核算与报告标准，第 7–9 章](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 原始数据可追溯性、边界记录、优先直接归属及有依据的实物分配。 |
| `fda-perrigo-acetaminophen-inspection-2006` | official_guidance | [美国 FDA Perrigo 场址检查报告（2006 年），第 9–10、22 和 77 页](https://www.fda.gov/media/79075/download) | 商业用对乙酰氨基酚直接压片用颗粒、接收与批准、压片、散装容器、独立包衣环节、拒收物及批次关联。用于佐证包衣前工序。 |
| `epa-pharmaceutical-effluent-development-1998` | official_guidance | [美国环保署《药品制造业排放限值技术发展文件》（1998 年），第 3.4.2.4 节，第 3-37 至 3-38 页](https://www.epa.gov/sites/default/files/2015-11/documents/pharmaceutical-manufacturing_dd_1998.pdf#page=78) | 压片粉尘及碎片的不同物料路径，以及设备与地面清洗的废水来源。 |
| `epa-pharmaceutical-sector-notebook-1997` | official_guidance | [美国环保署《制药行业概况》（1997 年），第 III.B.2 节制剂配制段](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=50000GVZ.TXT) | 配制和包装的颗粒物，以及收集后回用或销毁的区分。该来源未量化任何对乙酰氨基酚排放。 |
| `fda-finished-drug-bulk-containers` | official_guidance | [美国 FDA 指南第 410.100 节，散装容器中的成品制剂](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-410100-finished-dosage-form-drug-products-bulk-containers-applications-current-good) | 可区分装入纤维纸板桶的散装成品片剂、散装投入物料与后续零售包装。 |
| `fda-container-closure-systems-1999` | official_guidance | [美国 FDA《人用药品及生物制品的包装容器密闭系统》（1999 年），第 VI.A–B 节](https://www.fda.gov/downloads/drugs/guidances/ucm070551.pdf#page=42) | 固体散装物料用低密度聚乙烯内衬等容器组件，以及散装药品成品容器的规格要求。 |
| `nlm-perrigo-acetaminophen-tablet-label` | dataset | [美国国立医学图书馆 DailyMed，Perrigo 普通止痛片标签的非活性成分与主展示面板](https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=c226205d-7c3c-49af-b3e2-fc7b09ad7857&type=display) | 标签正文或标签图示中具体片剂辅料的候选身份。该标签无法证明来料颗粒配方或压片车间单独领用。 |
| `nlm-acetaminophen-maize-starch-label` | dataset | [美国国立医学图书馆 DailyMed，普通对乙酰氨基酚片剂标签的非活性成分](https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cc0ab7a1-e535-4dc8-962f-c58949fc1737) | 另一个商业产品标签明确列出预胶化玉米淀粉。核算时须以研究批次的实际物料证据确认。 |
| `fda-equipment-cleaning-records` | official_guidance | [美国 FDA 现行药品生产质量管理规范问答，设备部分第 6–8 题](https://www.fda.gov/drugs/guidances-drugs/questions-and-answers-current-good-manufacturing-practice-requirements-equipment) | 记录设备清洗及相关残留证据，以区分清洗活动与产品清单。 |
| `epa-proklenz-one-label-2011` | dataset | [美国环保署归档 ProKlenz ONE 产品标签（2011 年），第 2 页](https://www3.epa.gov/pesticides/chem_search/ppls/001043-00122-20110122.pdf#page=2) | 一种可独立识别的制药设备清洗浓缩液商品。是否适用由实际订单的库存及清洗记录确定。 |
