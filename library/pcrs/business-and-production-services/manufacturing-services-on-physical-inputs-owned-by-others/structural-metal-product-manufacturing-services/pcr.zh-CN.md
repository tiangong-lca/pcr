---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.structural-metal-product-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客户自有钢制屋架的受托制造

## 1. 范围与适用性

本规则适用于单独收费的工厂制造服务。承制方使用客户自有的全新热轧碳钢结构型材及碳钢连接板，在厂内焊接并交付已完整组装的新制钢屋架。承制方保管主要钢材及成品屋架，客户自发料至工厂首次验收放行始终保有所有权。承制方提供的辅助耗材单独记账。本路线的约定放行状态包括厂内底漆。每个核算批次采用一个已声明的屋架系列与图纸版本，只记录已完成作业的环境清单。

用实际订单、所有权与发料条款、单列的制造服务费及结算记录、相匹配的工厂首次签署放行记录，核实商业服务关系。仅有实物供料、报价、理论材料清单重量或工程现场交货，均不足以核实上述条件。屋架在出厂前已成为可辨识的结构构件。边界止于厂外运输、现场组装、吊运或安装之前。炼钢、轧制、自营销售屋架、单独销售的坯件或板材加工、既有屋架修理、外包涂装和安装均在本路线之外。

联合国统计司将本类活动界定为使用其他单位拥有的投入进行受托生产，产出由承制方以外的单位拥有，按服务费计值。ISIC 第 4 版 2511 类明确将桁架列为结构构件，CPC 3.0 的 42190 小类说明作为货物的钢制结构构件。Metallfors 对屋架制造和底漆单列报价，接受客户供钢，并将交货与安装另列。DS Stålkonstruktion 的声明记录了后续表面处理前已焊成的屋架。Severfield 记录了为 Shepperton South Studios 在工厂组装的屋架。Hustal 在钢结构制品中列有屋架，在报告的表面处理状态中列有底漆。这些公开资料说明此类业务和制造过程确实存在。每个入模订单的所有权、结算和放行仍须以该订单的实际记录核实。上述资料未给出可转用至本路线的场址数值范围。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.structural-metal-product-manufacturing-services |
| classification_refs | CPC 3.0 88711，结构金属制品制造服务中的较窄范围 |
| covered_products | 单独收费，使用客户自有主要钢材，在工厂首次制造一个已声明系列的焊接钢屋架，并在厂内涂底漆 |
| excluded_products | 炼钢和轧制、自营销售屋架、单独销售的切割料或板材加工、首次组装在现场进行、修理、另行签约的表面处理、运输和安装 |
| representative_product | 客户拥有的一件完整可辨识的新制碳钢屋架的受托制造服务 |
| production_route | 对应钢材接收和发料、厂内备料与连接、厂内底漆、记录检验及返工、工厂首次验收和净重计量 |
| market_state | 整件屋架尚未安装，已在工厂验收，客户持有所有权，有服务收费记录，实物保管交接单独登记 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 单独收费的工厂制造服务，首次验收放行一件有记录且归客户所有的新制碳钢屋架 |
| How much | 相当于制造工厂门口每 1 千克已验收、在厂涂底漆屋架净质量的服务 |
| How well | 首次放行记录确认完整构件、声明的图纸版本、可追溯钢材、厂内底漆状态以及服务订单约定的客户验收 |
| How long or cycle | 每件实物屋架一次工厂首次验收放行，涵盖从对应的进厂保管至该次放行的归属作业和边界内返工 |
| reference_flow_link | `roof_truss_fabrication_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 客户自有钢屋架受托制造服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 工厂及地理范围, 报告期, 客户对主要钢材与产出的所有权, 制造费或独立结算条目, 屋架系列与图纸版本, 钢材产品形态及牌号, 炉批和批次溯源, 实际连接和底漆状态, 首次验收标识, 经校准的净重计量, 共用资源分配, 库存核对及残余物去向凭证 |

在数据集元数据、过程说明、参考流备注或同等字段中声明限定信息。质量属性和单位组支持此计量基准。与此兼容的原生服务流身份仍待确认。服务数量表示每验收净千克所对应的作业。屋架实物作为关联的保管交接登记，实物台账只计入一次质量。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_net_mass` | 屋架首次验收放行 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 用经校准的工厂衡器，记录对应的毛重和皮重，或留存可追溯的直接净重读数。计入留在合格构件上的连接材料和厂内底漆，扣除吊具、夹具、运输架、垫材和单列包装。名义重量或结算重量仅供交叉核查。 |
| `same_release_cohort` | 合格服务及全部交换 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 汇总经唯一标识的首次验收屋架净重。分子采用对应作业的归属数量，包括有记录且归属该批次的返工与废品。各交换归属总量均除以同一批次的正值净千克数。 |
| `electricity_unit` | 实测用电 | 能量 `f6811440-ee37-11de-8a39-0800200c9a66` | MJ | 保留原始 kWh 读数和计量边界，按 1 kWh = 3.6 MJ 换算。功率和时长仅用作另有依据的分配证据。 |
| `consumable_identity_basis` | 连接及涂底漆耗材 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 按声明的供货基准核对发出和退回的库存。气体或底漆按体积记录时，须声明实际组成或供应产品、测量条件及有据可查的换算，再与质量记录比较。区分留存底漆固体、耗材废物和实际计量的排放。 |

## 5. 系统边界

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_contract` | 范围及所有权 | 取得厂内制造的实际独立收费凭证，以及客户持有主要钢材与成品屋架所有权的记录。将合同和结算对应至发料和放行。钢材销售或未拆分的施工总包不符合本规则。 | `unsd-cpc-3-0-notes-2025`; `metallfors-steel-fabrication-fees`; `metallfors-roof-truss-offer` |
| `boundary_gate` | 单个工厂和首次放行 | 自指定制造工厂核验接收客户钢材起，计入该厂边界内可归属的转运、备料、连接、底漆、检验、搬运、返工及残余物处理。止于外运前首次验收放行并交客户保管。 | `aisc-structural-steel-fabrication-epd`; `ds-steel-roof-truss-epd`; `severfield-shepperton-steelwork`; `hustal-load-bearing-steel-epd` |
| `boundary_upstream` | 钢材、公用工程和供应品 | 即使上游钢材负荷由客户承担，也要记录客户钢材发料总量、合格退料及期初期末库存。关联构件模型中依据实际投入形态和适用的供应商或地区数据，将钢材生产和厂外来料运输各建模一次。对实测车间公用工程及采购耗材的上游负荷各计一次。 | `unsd-cpc-3-0-structural-goods`; `aisc-structural-steel-fabrication-epd` |
| `boundary_gas_combustion` | 场内燃气及直接空气排放 | 实际使用管网天然气为边界内车间供热或底漆区设备供能时，将批次归属的燃烧用气及有记录的未燃燃气损失一次性关联至仅含供气阶段的数据集。燃烧排放以及另有证据的场内泄漏或放空分别计入制造清单。核实上游开采、加工及输配止于场址供气交接点。包含供热或燃料使用的数据集仅在其上游供气可分离，且该关联排除使用阶段排放时，才可用于关联供气。钢材生产仍归入关联的上游实物模型。 | `ipcc-2006-stationary-combustion`; `ipcc-2006-fugitive-gas` |
| `boundary_scope_change` | 不同作业或放行状态 | 单独签约的表面处理、钢材生产、自营制品、仅加工零部件、修理、运输、安装、使用与报废不纳入清单。若首次有据可查的验收发生在运输、安装或厂外涂装之后，则该服务边界无法证实。直接排放须有能区分环境释放和已收集残余物的场址证据。 | `unsd-cpc-3-0-notes-2025`; `metallfors-steel-fabrication-fees`; `ds-steel-roof-truss-epd` |

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 工厂实际接收客户自有的新热轧碳钢结构型材及碳钢连接板，记录供应商、钢材形态、牌号、炉批或批次、数量和服务订单 |
| starting_condition_role | 交由工厂保管的实物投入。关联构件模型可另计来料钢材生产及进厂前运输 |
| product_classification_scope | 归属结构金属制品制造服务的受托工作，以及单独识别的完整屋架实物 |
| recursive_input_rule | 已验收屋架或先前已制造的构件，如交来修理、改造、转售或另行委托组装，不属于首次制造路线。厂内在制品转序保留工单标识，不新增服务放行。 |
| upstream_dataset_requirement | 记录消耗钢材、归属公用工程、耗材和残余物去向，附适用技术、地区、状态及支持数据。说明由谁关联客户钢材上游数据，并披露代理数据的不确定性。 |
| disclosure | 声明所有权、收费、钢材范围、构件及版本、工厂和日期、首次有据放行、实际作业、计量覆盖、分配方法、皮重、返工、退料、残余物、去向及未解决的测量问题。 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `factory_truss_fabrication` | 工厂受托制造及屋架放行 | `required` | 同一工厂记录同一订单批次的合格来料接收、完整制造和未安装屋架首次验收放行 | 前景加工服务及保管追踪 | 以 1 千克验收屋架净质量计量服务 |

### 过程：工厂受托制造及屋架放行（`factory_truss_fabrication`）

以下清单行适用于此路线。对实际存在的其他公用工程品种、耗材、废物及直接排放分别编制原子交换行。确认不存在的项目应记录范围及依据，未知数量保留为明确缺口。公开的路线案例及设施平均值仅提供定性过程证据。

#### 输入

##### 产品流

###### 热轧大型材（`hot_rolled_section_input`）

核实客户所有权、炉号、批次、牌号和钢材形态。发出材料符合大型材定义时采用该原生交换，其他已核实形态分行记录。

- 选定流：热轧大型材 `cbeefeb8-2dfc-48f5-b643-f35aed0d52a1`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：按批次计量发往作业批次的钢材，退料另记。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_stock`
- 来源：`aisc-structural-steel-fabrication-epd`; `metallfors-steel-fabrication-fees`

###### 未加工碳钢连接板材料（`connection_plate_input`）

记录加工成连接件前投入作业的客户自有板材，与型材及已加工的连接配件区分。

- 选定流：未加工碳钢连接板材料
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：按批次计量发往作业批次的板材，退料另记。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`aisc-structural-steel-fabrication-epd`; `bhel-jagdishpur-steel-work-terms`

###### 电力，交流电（低压，<1千伏终端供电）（`low_voltage_grid_electricity_input`）

实测供电符合已核实的低压终端电力流时使用本行。核查交付边界并按实际地区供电建模，其他供电配置另列。

- 选定流：电力，交流电（低压，<1千伏终端供电） `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ / `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：将同批次归属的电表千瓦时换算为兆焦，披露分表覆盖及剩余共用电量分配。须核实目标交换或其适配器在同一终端交付边界保留以 MJ 表示的电量，方可按每 1 MJ 实测交付电量对应 1 MJ，将换算后的电量填入原生参考流属性槽 0（净热值）。随数据集记录属性与单位映射。无法核实此映射时，保留该交换链接为未解析。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_utility`
- 来源：`aisc-structural-steel-fabrication-epd`

###### 管网天然气（`natural_gas_input`）

记录可归属至该批次的车间供热或底漆区设备实际计量用气。以相同体积基准核对边界内燃烧用气量和另有记录的场内未燃燃气损失量。将无法解释的差额保留为数据缺口。

- 选定流：管网天然气
- 流属性/单位：体积 `93a60a56-a3c8-22da-a746-0800200c9a66` / m3 / `93a60a57-a3c8-12da-a746-0800200c9a66`
- 数量规则：按声明的体积基准状态，将仪表体积与批次归属的燃烧用气量及有记录的未燃燃气损失量核对。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_gas`
- 来源：`aisc-structural-steel-fabrication-epd`; `ipcc-2006-stationary-combustion`; `ipcc-2006-fugitive-gas`

###### 药芯焊丝（`flux_cored_wire_input`）

工单确认使用药芯焊丝时记录。按发出焊丝扣除未用退库量核算，并区分已计量的熔敷量、残余物与总耗用量。

- 选定流：药芯焊丝 `1b74a576-06e0-4764-97ce-11a73f8a4752`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：同批次实耗的供货态焊丝净质量，扣除线轴皮重。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_consumables`
- 来源：`aisc-structural-steel-fabrication-epd`

###### 工业氩气保护气（`argon_shielding_input`）

仅在工单单独记录工业氩气供给时使用。其他气体或采购混合气须使用各自匹配的身份和基准。

- 选定流：工业氩气保护气
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：依据经校准读数或气瓶台账，取得实际耗用氩气的归属净质量，计入应报告的作业损失。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`aisc-structural-steel-fabrication-epd`

###### 厂内用结构钢底漆（`shop_steel_primer_input`）

确认实际底漆为一种供货配方。不同配方各编一个场址行，其他耗用化学品逐一标识；同一订单下单列返工耗用记录。

- 选定流：厂内用结构钢底漆
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：发料量扣除有记录的未用退料，保留供应商产品、批次、计量基准和供货态质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`hustal-load-bearing-steel-epd`; `metallfors-steel-fabrication-fees`

#### 输出

##### 产品流

###### 客户自有钢屋架受托制造服务（`roof_truss_fabrication_service`）

仅适用于有匹配收费和所有权记录的工厂首次验收，以验收屋架净质量计量服务数量。

- 选定流：客户自有钢屋架受托制造服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：1 千克
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`metallfors-steel-fabrication-fees`; `ds-steel-roof-truss-epd`; `severfield-shepperton-steelwork`

###### 已验收交客户保管的厂内涂底漆碳钢屋架（`accepted_truss_custody_output`）

此实物保管记录关联同一次首次放行。保持合格构件至客户钢材的可追溯性，实物平衡仅计入一次质量。

- 选定流：已验收交客户保管的厂内涂底漆碳钢屋架
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：留存皮重记录，采用经校准计量的合格构件交还净千克数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`hustal-load-bearing-steel-epd`; `ds-steel-roof-truss-epd`; `severfield-shepperton-steelwork`

###### 退还所有权人的可复用热轧结构型材（`reusable_section_return`）

仅在批次可辨认且有签收或入库验收凭证证明可继续作材料库存时，记录退回的可复用型材。

- 选定流：退还所有权人的可复用热轧结构型材
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：按工单和钢材批次称量退回净重。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`bhel-jagdishpur-steel-work-terms`; `aisc-structural-steel-fabrication-epd`

###### 退还所有权人的可复用碳钢板材（`reusable_plate_return`）

将合格退回板材与型材退料及弃置切割废料分开记录，保留所有权人收料凭证。

- 选定流：退还所有权人的可复用碳钢板材
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：按工单与钢材批次称量可复用退回板材净重。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`bhel-jagdishpur-steel-work-terms`; `aisc-structural-steel-fabrication-epd`

###### 退还所有权人评估的未验收碳钢屋架（`rejected_truss_custody_return`）

仅在所有权人签收用于有记录的评估且未计入合格放行或弃置废料时，作为实物退回。无凭证的最终去向保持待确认。

- 选定流：退还所有权人评估的未验收碳钢屋架
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：按唯一构件标识记录退回评估的未验收屋架净重，该质量不计入验收分母。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`bhel-jagdishpur-steel-work-terms`; `ds-steel-roof-truss-epd`

##### 废物流

###### 弃置的碳钢切割边角料（`discarded_steel_offcut_output`）

记录作为废料移交的分拣切割边角料。经所有权人转交至废物路线的也纳入。取得重量、交接时所有权、接收方及后续去向凭证。

- 选定流：弃置的碳钢切割边角料
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：将称量的弃置切割边角料净重对应至核算批次，排除可复用退料。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`bhel-jagdishpur-steel-work-terms`; `aisc-structural-steel-fabrication-epd`

###### 弃置的未验收碳钢屋架（`discarded_rejected_truss_output`）

只有处置有记录时才将未验收屋架记于此行。与在制返工、退回评估及常规切割边角料分开。

- 选定流：弃置的未验收碳钢屋架
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：按构件序号将未验收构件净重对应至处置或回收凭单。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`bhel-jagdishpur-steel-work-terms`; `aisc-structural-steel-fabrication-epd`

###### 已收集的钢材打磨粉尘（`captured_grinding_dust_output`）

制造记录确认单独收集钢材打磨粉尘时使用。将已收集残余物与环境排放区分。收集物含非金属时，单独核算实测钢材组分。

- 选定流：已收集的钢材打磨粉尘
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：记录从指定收集点移出的净质量，并保留实际批次归属及废物交接证据。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`aisc-structural-steel-fabrication-epd`

###### 弃置的结构钢底漆残余物（`primer_residue_output`）

按配方和状态区分收集的弃置底漆残余物。记录包装皮重及实际接收方，处置路线或法规分类应有各自证据。

- 选定流：弃置的结构钢底漆残余物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：依据库存和接收记录，计量归属于该作业的残余物净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`hustal-load-bearing-steel-epd`; `metallfors-steel-fabrication-fees`

##### 基本流

固定设备为该批次燃烧燃气时，按各气体的质量分别量化每项适用的温室气体。根据实际设备、燃料及排放出口证据评估有实质影响的燃烧污染物。另有证据支持的物种或粒径级别单独列为交换，避免将相互重叠的合计量重复计入。有证据表明某个排放源不存在时才可记录为不适用。活动量、排放量、因子适用性或流身份无法确认时，按相应行保留缺口。

###### 燃气燃烧排放至空气的化石源二氧化碳（`gas_combustion_fossil_co2_output`）

合格设备燃烧化石燃气时，须量化该项。对于有凭证的混合燃气，按与量化方法一致的碳含量基准或燃料量基准采用化石份额。

- 选定流：排放至空气的化石源二氧化碳
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：采用归属的出口排放质量，或以化石燃料活动量乘适用的化石源二氧化碳排放因子。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`ipcc-2006-stationary-combustion`

###### 燃气燃烧排放至空气的生物源二氧化碳（`gas_combustion_biogenic_co2_output`）

只有供气和用气记录能证实所燃燃气含有生物源组分时，才单独量化该项。明确披露碳来源的不确定性。

- 选定流：排放至空气的生物源二氧化碳
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：采用归属的生物源出口排放质量，或以生物源燃料活动量乘适用的生物源二氧化碳排放因子。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`ipcc-2006-stationary-combustion`

###### 燃气燃烧尾气排放至空气的甲烷（`gas_combustion_methane_output`）

燃气燃烧时须量化尾气中的甲烷。包括测量或匹配因子所覆盖的燃烧器甲烷逃逸量，单独有记录的泄漏或放空另行记录。

- 选定流：燃烧尾气排放至空气的甲烷
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：采用归属的出口排放质量，或以燃烧用气活动量乘与实际运行工况匹配的甲烷排放因子。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`ipcc-2006-stationary-combustion`; `epa-ap42-natural-gas-combustion`

###### 燃气燃烧排放至空气的一氧化二氮（`gas_combustion_nitrous_oxide_output`）

燃气燃烧时须量化一氧化二氮，并使测量或因子与实际设备、运行模式及控制措施相匹配。

- 选定流：排放至空气的一氧化二氮
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：采用归属的出口排放质量，或以燃烧用气活动量乘适用的一氧化二氮排放因子。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`ipcc-2006-stationary-combustion`; `epa-ap42-natural-gas-combustion`

###### 燃气燃烧排放至空气的氮氧化物（`gas_combustion_nitrogen_oxides_output`）

针对实际燃烧设备及控制措施量化有实质影响的氮氧化物，披露排放质量的表达基准，例如以二氧化氮计。

- 选定流：排放至空气的氮氧化物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：采用归属的出口排放质量，或以燃烧用气活动量乘匹配的氮氧化物排放因子，并保持相同的质量表达基准。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`epa-ap42-natural-gas-combustion`

###### 燃气燃烧排放至空气的一氧化碳（`gas_combustion_carbon_monoxide_output`）

针对实际燃烧设备量化有实质影响的一氧化碳。负荷明显变化或启停会影响完整性时，覆盖相应工况。

- 选定流：排放至空气的一氧化碳
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：采用归属的出口排放质量，或按各覆盖工况以燃烧用气活动量乘匹配的一氧化碳排放因子。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`epa-ap42-natural-gas-combustion`

###### 燃气燃烧排放至空气的二氧化硫（`gas_combustion_sulfur_dioxide_output`）

燃气含硫数据或出口证据支持适用时，量化有实质影响的二氧化硫。依赖含硫量的估算采用实际燃气的含硫基准。

- 选定流：排放至空气的二氧化硫
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：采用归属的出口排放质量，或以燃烧用气活动量乘适用的、按含硫量调整的二氧化硫排放因子。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`epa-ap42-natural-gas-combustion`

###### 燃气燃烧排放至空气的细颗粒物（`gas_combustion_pm25_output`）

出口资料或适用来源支持该粒径级别时，量化有实质影响的细颗粒物 PM2.5。明确可过滤和可凝结组分的覆盖情况，区分燃烧颗粒物、金属粉尘和底漆液滴。

- 选定流：排放至空气的细颗粒物 PM2.5
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：采用归属的出口排放质量，或以燃烧用气活动量乘匹配的 PM2.5 排放因子。在清单中只计一次相互重叠的粒径或组分合计量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`epa-ap42-natural-gas-combustion`

###### 燃气燃烧排放至空气的甲醛（`gas_combustion_formaldehyde_output`）

证据表明燃气燃烧尾气中有甲醛且具有实质影响时，量化该排放。将其与底漆排放区分，避免在覆盖该组分的有机物合计量中重复计入。

- 选定流：排放至空气的甲醛
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：采用归属的出口排放质量，或以燃烧用气活动量乘匹配的甲醛专用排放因子。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`epa-ap42-natural-gas-combustion`

###### 场内燃气损失排放至空气的甲烷（`site_gas_loss_methane_output`）

仅在场址证据表明归属批次有未燃燃气排放至空气时使用，例如有记录的泄漏或放空。与燃烧尾气以及上游供气数据已覆盖的损失分别记录。

- 选定流：场内燃气损失排放至空气的甲烷
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：采用归属的实测甲烷质量，或以有证据的燃气释放量乘相同计量基准下的场址特定甲烷含量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`ipcc-2006-fugitive-gas`

###### 排放至空气的铁（`iron_to_air_output`）

仅报告边界内排气中实测或有场址组分资料支持的铁。已收集的打磨粉尘或未分组分烟尘不能证明铁已排放至空气。

- 选定流：排放至空气的铁
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：按对应作业归属至已识别空气环境介质的实测铁排放质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`aisc-structural-steel-fabrication-epd`

###### 排放至空气的二甲苯（`xylene_to_air_output`）

仅在实际场址证据明确表明底漆作业释放二甲苯时记录。保留异构体特异性和实际空气介质。总挥发性有机物测量本身不能识别二甲苯。

- 选定流：排放至空气的二甲苯
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- 数量规则：采用出口实测的归属质量。若经验证的测量位于捕集之前，有据可查的捕集量只计一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`hustal-load-bearing-steel-epd`

## 7. 分配与副产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_assign_job` | 车间作业及共用公用工程 | 优先使用工单或设备专表、领退料记录及带时间戳的工单。共用计量中，先从总读数扣除专表实测用量，再采用实测且有因果关系的驱动因子分配剩余量，如同一运行模式下记录的设备占用时间。负荷特征不同时另行确定驱动因子。覆盖共用资源服务的全部作业，单独标明未覆盖及空转用量。报告驱动因子的覆盖范围、对合理替代方法的敏感性及未解决的份额。 | `aisc-structural-steel-fabrication-epd` |
| `allocation_rework` | 返工及未验收件 | 保留归属验收制造批次的厂内返工及最终未验收构件的实际负荷。记录每次返工及未验收件去向，每件实物屋架只在首次验收时计一次，在制品随其未来所属的批次核算。无合格质量的全失败订单单列相关负荷及对覆盖率的影响。 | `aisc-structural-steel-fabrication-epd`; `ds-steel-roof-truss-epd` |
| `allocation_title_residue` | 客户钢材、退料及弃置物 | 所有权和实物保管交接均不产生副产品，也不构成经济分配依据。可复用型材及板材作为分类退料记录。将弃置废钢、弃置未验收构件、收集粉尘及底漆残余物分开，即使由所有权人接收也要分别记录。取得实际去向凭据，区分任何收费或销售安排、质量和服务费。 | `unsd-cpc-3-0-notes-2025`; `bhel-jagdishpur-steel-work-terms`; `aisc-structural-steel-fabrication-epd` |
| `allocation_residual_fate` | 回收、处置及潜在次级产出 | 区分工厂清单和外部关联的处理环节。对每种废物记录实测质量、接收方、申报路线和最终去向凭证。仅凭所有权、废钢收据或接收方标记不可假定回收、替代、避免生产或零负荷。若有证据支持独立的次级产出，在使用本数据的研究中披露其验收、交接和核算决定。 | `aisc-structural-steel-fabrication-epd`; `bhel-jagdishpur-steel-work-terms` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

这些协议也可作为独立的场址台账。即使暂未发布正式的身份关联交换，仍须按同一订单、屋架、钢材批次和核算期间保留关联原始记录。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_contract` | `factory_truss_fabrication` | 服务适用资格 | 合同及结算台账 | 订单与费用条目标识、范围、所有权条款、客户发料和保管标识、收费及结算编号 | 用订单和客户标识对应保留的订单、实物保管凭据、实际费用结算与工厂放行 | 记录标识 | 每一订单及其修订 | 自授权发料至结算 | 一个制造工厂及明确的收费范围 | 每次首次放行服务对应一份核对后的订单记录 | 订单条款、已脱敏发票或结算记录及匹配的所有权凭证 |
| `cp_release` | `factory_truss_fabrication` | 服务分母和实物交接 | 验收与经校准的称重台账 | 构件标识、订单、图纸版本、底漆状态、验收责任人及时间地点、毛重和皮重或直接净重、衡器标识及检查、交接签名 | 用屋架唯一标识将出厂外运前签署的首次放行记录对应至经校准的原始称重单，并记录全部未验收件、替换件和重复放行的标识 | kg | 每件实物屋架及每次放行事件 | 核算批次中的所有合格首次放行 | 同一工厂门口及对应订单 | 汇总唯一的首次验收屋架净千克数，保留独立的保管交接数量 | 原始称重与皮重凭据、校准状态、签署放行记录及重复检查 |
| `cp_stock` | `factory_truss_fabrication` | 钢材投入、库存与退料 | 收料、库存及回收台账 | 产品形态、牌号、炉号及批次、所有权、发料量、期初期末在制品、可复用退料质量、计划交接标识 | 核对各工单实测领料与退料、验收构件及残余物，保留实物保管和工单溯源 | kg | 每次库存变动及每期结账 | 对应放行产品的完整作业期间 | 同一工厂及有记录的客户自有库存 | 每 1 kg 参考流 | 发料单、称重凭证、炉批溯源、期末库存及交接收据 |
| `cp_utility` | `factory_truss_fabrication` | 公用工程及计量设备负荷 | 仪表及工单活动台账 | 供给身份、计量仪表与回路范围、按时记录读数和单位、工单及工位、直计和共用负荷、驱动因子时长及模式、空转量及缺失读数 | 优先采用工单专表，保留共用仪表边界并将归属量与实测总量核对。各公用工程保留各自实测数据 | kWh、MJ 及分别有证据的原始单位 | 每个记录间隔或对应批次 | 来料搬运至首次放行的作业期间，包括有记录的返工 | 服务同一批次的工厂及计量设备 | 每 1 kg 参考流 | 仪表检查、时长日志、账单、共用计量核对及分配敏感性 |
| `cp_gas` | `factory_truss_fabrication` | 燃气使用及直接空气排放 | 燃气平衡、设备运行及空气排放记录 | 仪表、原始与换算读数及状态、燃气组成及来源、供应商热值及其基准、设备标识、用途、燃烧设备类别、额定热输入、运行时段及工况、实际控制措施、共用计量分配、有记录的未燃损失、烟气测量及必要时的流量、因子来源及其分母、物种及排放介质 | 将供气仪表读数与设备燃烧用气量及另有证据的未燃损失核对。逐台设备、逐种工况匹配出口实测量或适用因子。共用供气按分配规则采用具有因果关系的驱动因子，明确保留无法确定的份额。 在相同基准下汇总归属量，分别保留燃烧量、损失量及未查明量，避免实测与估算的时段重叠。 | 声明状态下的 m3、需要时的 MJ 及各排放物种的 kg | 各计量或有记录的运行时段、测试时段及记录的损失事件 | 合格批次对应的制造和返工作业期间 | 同一工厂、供气仪表、边界内设备及有记录的场内损失点 | 每 1 kg 参考流 | 仪表及供气记录、设备和控制日志、出口测试、因子适用性及单位换算、损失证据、共用供气核对 |
| `cp_consumables` | `factory_truss_fabrication` | 连接、底漆及包装材料 | 发料和退库记录 | 产品及批次、所有权人、发放量及未用退库量、皮重、气体计量单位及工况、供应产品属性、班次及用途 | 将实物耗材追踪至相应工单，计量净领用量，每种实际耗用材料或供货配方单独列行 | kg，适用时保留原始体积 | 每次发料、退库及生产班次 | 全部放行及相应返工期间 | 工单与实际工厂仓库或公用工程 | 每 1 kg 参考流 | 供应商标签或批次文件、衡器或气瓶日志及单位换算证据 |
| `cp_residues` | `factory_truss_fabrication` | 返工、残余物及直接排放 | 未验收、实物交接、废物及排放台账 | 工单与屋架标识、作业时段、未验收或返工状态、净质量、取样或检测基准、所有权人、收货人、废物转运单、去向证据、源及介质 | 将各项结果对应至工单，分别称量各废物流及退料。打磨、焊接和涂装的直接排放按现场实测或经现场证实的方法分项量化，区分捕集量与释放量。燃气直接排放使用 cp_gas | kg | 每一异常或物料流动以及排放测量区间 | 完整工单及报告期，后续去向凭据单独注明日期 | 同一制造场址及有记录的接收方 | 按各独立去向或排放汇总归属实测质量，明确保留去向或测量不完整的项目 | 称量及保管交接凭证、已签署返工记录、排放监测资料及后续接收凭证 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_first_accepted_mass` | `roof_truss_fabrication_service` 和 `accepted_truss_custody_output` | 放行净质量等于构件与随附称重物的毛重减对应皮重，或采用可追溯的直接净重读数。每件唯一首次验收屋架只汇总一个合格的正值读数，以该核算批次合计量为分母报告每验收净千克。 | cp_contract; cp_release | 正值批次验收净千克数及相配放行记录 | `metallfors-roof-truss-offer`; `aisc-structural-steel-fabrication-epd` |
| `calc_attributed_exchange` | 所有场址清单交换 | 每个交换汇总同一批次的直计合格实测量与共用剩余用量的归属份额，再除以合格批次净千克数。场内燃烧排放及燃气损失的甲烷排放按下列专用规则计算，各项结果只按合格质量归一化一次。将共用仪表读数与直计、共同归属、空转及未明确部分核对，确保同一用量只分配一次。 | cp_release; cp_stock; cp_utility; cp_consumables; cp_residues | 各交换每声明参考流的数量及未分配份额 | `aisc-structural-steel-fabrication-epd` |
| `calc_gas_combustion_emissions` | 固定设备燃气使用的直接空气排放 | 按设备及工况采用控制措施之后有代表性的出口实测归属质量（需要时以同一工况及时间区间的浓度和排气流量积分求得），或对实测未覆盖的时段，以归属燃烧用气活动量乘对应物种的适用排放因子。识别设备和用途类别，例如车间空间供热设备或底漆区工艺加热设备，以及额定热输入、运行工况和控制措施。优先使用有代表性的场址实测数据或适用的本地和设备特定因子。使用适用的 IPCC 固定源温室气体因子或适用的设备污染物因子前，须记录匹配依据及替代数据的不确定性。体积基准的因子须与燃气组成及体积基准状态相匹配。记录仪表温度和绝对压力、所作湿度修正及换算后体积的对应基准。采用低位热值基准的因子时，将换算后的燃烧体积乘以同种燃气在同一状态下有依据的单位体积低位热值。采用高位热值基准的因子时，须按有证据的换算匹配高位热值基准。只汇总互不重叠的实测量和估算量，再用各气体或污染物的合计量除以同一合格批次的净千克数。未经过燃烧而放出的燃气不计入燃烧用气活动量，另行报告有证据的损失甲烷排放量。 | cp_gas; cp_release | 每千克合格批次净质量对应的各温室气体或污染物排放质量（kg） | `ipcc-2006-stationary-combustion`; `epa-ap42-natural-gas-combustion`; `ipcc-2006-fugitive-gas` |
| `calc_site_gas_loss_methane` | `site_gas_loss_methane_output` | 采用实测甲烷质量，或依据实证的场址特定甲烷含量，将有记录的未燃释放燃气量换算为甲烷质量。换算采用相容的单位及基准状态。按体积表示甲烷含量时，须依据该基准状态下有据可查的换算方法，将所得甲烷体积换算成质量。归属甲烷质量除以同一合格批次的净千克数。燃气平衡的未解释差值须保持未查明，直至有证据确认损失地点及实际释放。 | cp_gas; cp_release | 每千克合格批次净质量对应的场内泄漏或放空甲烷排放质量（kg） | `ipcc-2006-fugitive-gas` |
| `calc_steel_balance` | 钢材实物保管及去向 | 期初钢材在制品、发料钢材及另行计量的钢材增量之和，须和合格构件中的钢材、可复用退料、退回未验收件、弃置未验收件、切割边角料、分别计量的捕集物和直接排放中的钢材及期末钢材在制品核对。计量并报告剩余差值以及称量和钢材组分比例传播的不确定性。底漆固体在钢材台账之外，成品净质量中若有未区分的组分应记录。 | cp_release; cp_stock; cp_consumables; cp_residues | 钢材平衡、不确定性及无法解释的千克质量差 | `aisc-structural-steel-fabrication-epd`; `bhel-jagdishpur-steel-work-terms` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_entitlement` | 合同适用资格 | 从同一订单取得实际服务收费、主要钢材和产出所有权、相关保管交接及工厂首次验收凭证。脱敏文件须保留可关联的标识及事实。 | 核对后的合同、费用结算、发料及交还或放行凭据 |
| `dq_net_mass` | 分母和实物交接 | 每次放行对应至唯一构件和经校准的称重凭据。检查皮重、重复、未验收或已替换构件、不匹配的图纸版本和零合格批次质量。 | 原始称重和皮重凭据、首次放行与未验收登记簿 |
| `dq_measured_attribution` | 交换覆盖 | 声明仪表和分配覆盖、报告期对应、代理选取、已证实不存在与未知数量的区分，以及由仪器和分配不确定性支持的有据衡算容差。记录异常，共用份额明显影响结果时复核敏感性。 | 原始单位读数、时间及场址范围、平衡及不确定性核对 |
| `dq_residue_evidence` | 退料、未验收构件及废物 | 对每次转移记录接收方和拟定去向，另行记录最终去向或其不确定性。条件允许时保留从弃置到接收的保管链。 | 退料收据或废物及处置凭单，另注日期的去向凭证 |

## 9. 验证规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validation_eligibility` | 商业服务、所有权及放行 | 要求实际制造服务收费、客户持有主要钢材和成品所有权、对应来料保管及工厂门口首次验收放行。自营销售发票、不完整构件、仅保管的数量记录或未拆分的安装收费无法证明此类服务。 | `unsd-cpc-3-0-notes-2025`; `metallfors-steel-fabrication-fees`; `unsd-isic4-2511` |
| `validation_reference` | 参考数量及匹配批次 | 每件构件须有一个稳定的首次放行标识、实测正值验收净重、批次内一致的图纸版本及可追溯的归一化数列。排除重复验收、以名称或重量替代所有权、毛重、缺失皮重及分母为零。核对服务行和实物保管行指向一次验收事件，实物产出只计一次。 | `ds-steel-roof-truss-epd`; `aisc-structural-steel-fabrication-epd` |
| `validation_materials_fate` | 钢材平衡及实际去向 | 在有依据的测量不确定性内，核对有凭证的钢材投入、库存、留存金属及实测产出。分别记录退料、未验收件、切割边角料、捕集残余物及直接排放。标示缺证去向、未量化排放或未闭合的平衡，并披露相应不完整性。 | `bhel-jagdishpur-steel-work-terms`; `aisc-structural-steel-fabrication-epd` |
| `validation_gas_reconciliation` | 燃气输入和条件适用的直接排放 | 记录到边界内燃气燃烧时，核实各相关设备和工况对适用的化石源及生物源二氧化碳、甲烷、一氧化二氮和有实质影响的空气污染物的覆盖。核查实际场址时段、燃料和测量基准、因子适用性及单位换算、共用供气量及统一的合格质量分母。将批次归属供气量与燃烧用气量加有记录的未燃损失量核对。标记无法解释的差额及各未解决的燃气或排放行，注明缺少的证据及其对完整性的影响。核查供气和供热数据集未重复计入前景排放，同时确保尾气甲烷、另有证据的场内甲烷损失及上游损失只各计一次。 | `ipcc-2006-stationary-combustion`; `epa-ap42-natural-gas-combustion`; `ipcc-2006-fugitive-gas` |
| `validation_coverage` | 原生流映射、数据及解释 | 发布交换前，按有记录的产品、废物或基本流角色、单位及实际状态审核原生身份。报告已覆盖与缺失的项目、未知原因及失败订单的活动。公开费率、环境产品声明汇总数值、成材率、气体耗用或排放数值均不能替代同批次场址凭证。 | `aisc-structural-steel-fabrication-epd`; `hustal-load-bearing-steel-epd`; `ds-steel-roof-truss-epd` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | `secondary_dataset`，用于相容钢屋架模型中可归属的厂内制造作业 |
| downstream_use | 在相容的前景或制品模型中，将归属的工厂制造交换关联至一份独立识别的客户自有屋架材料台账。 |
| allowed_use | 对具有可比构件系列、来料所有权、首次放行边界、工厂技术、地区及报告期的车间服务单独建模 |
| excluded_use | 自营销售钢材或屋架的产品总量、通用钢结构加工、现场安装、建筑全生命周期覆盖以及结构设计、安全、性能或认证结论 |
| required_metadata | 订单范围及所有权记录、批次、测量场址和报告期、起始钢材状态和发料、构件完整及首次验收状态、衡器和皮重、公用工程和耗材、实际残余物去向、身份缺口和不确定性 |
| required_quality_disclosure | 说明客户钢材上游关联、直计和共用分配、放行和失败作业覆盖、数量和去向缺口及下游比较限制 |
| update_trigger | 客户所有权或支付安排、来料或产品状态、工厂、约定底漆或放行状态、首次验收点、实测分配、原生身份或处置去向变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-3-0-notes-2025` | `official_guidance` | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，PDF 第 473、480 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 部门的所有权及服务计费要求和正式服务小类 |
| `unsd-isic4-2511` | `official_guidance` | [联合国统计司，ISIC 第 4 版 2511 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2511) | 结构桁架制造的具体活动类别 |
| `unsd-cpc-3-0-structural-goods` | `official_guidance` | [联合国统计司，CPC 3.0 第 42190 小类](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/42190) | 货物分类中单独识别的结构构件实物 |
| `metallfors-steel-fabrication-fees` | `literature` | [Metallfors，钢结构制造价格，2026 年 10 月](https://metallfors.ru/en/ceny/) | 屋架制造费用与轧制钢材分列，可用客户供钢，工厂底漆包含在制造报价内，外运和安装另行计价 |
| `metallfors-roof-truss-offer` | `literature` | [Metallfors，钢桁架及楼板体系](https://metallfors.ru/en/proizvodstvo/stroitelnye-metallokonstruktsii/metallicheskie-fermy.html) | 厂内制造的钢屋架制品，以及单独列明的按吨制造和底漆报价 |
| `bhel-jagdishpur-steel-work-terms` | `literature` | [BHEL，询价编号 BHE/FP/CVL/014，第四节第 20.00–20.01 项](https://tenders.bhel.com/sites/default/files/SCC-DRG-BOQ%20Plant-Final.pdf) | 实际采购范围包括用免费发给承包方的客户钢材制作结构屋架及废料保管交接。该采购也含安装，无法证实仅厂内作业的验收或结算。 |
| `ds-steel-roof-truss-epd` | `literature` | [DS Stålkonstruktion，镀锌屋架，EPD Hub 1827，报告第 4–5 页](https://manage.epdhub.com/declarations/file/download/epdSigned/lang/1827/en/) | 完成焊接的屋架制造实证，并区分后续表面处理、运输及安装。数值属于镀锌货物模型。 |
| `severfield-shepperton-steelwork` | `literature` | [Severfield，Shepperton South Studios 项目实录](https://www.severfield.com/projects/shepperton-south-studios) | 已完成的屋架在工厂组装并运输，后续现场作业另行描述。无所有权和工单清单证据。 |
| `hustal-load-bearing-steel-epd` | `literature` | [Hustal，承重钢结构，EPD-IES-0010926:001](https://www.environdec.com/library/epd10926) | 定性支持切割和焊接后的碳钢构件，包括屋架。厂内底漆是所报告状态之一。数据汇总多个制品及处理方式。 |
| `aisc-structural-steel-fabrication-epd` | `literature` | [美国钢结构协会，结构钢的制造加工过程](https://app.smartepd.com/epd-library/6903b6c1aaa0a4da59481c2e) | 制造清单、公用工程、辅助物料及废钢的定性证据。声明范围有别，行业结果不为本服务提供定量值。 |
| `ipcc-2006-stationary-combustion` | `official_guidance` | [IPCC《2006 年国家温室气体清单指南》第 2 卷第 2 章，第 2.3.1 节、公式 2.1、表 2.3 及第 2.3.3.1 至 2.3.3.4 节](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf) | 固定燃烧活动量与温室气体计算、制造业类别、低位热值基准及燃料组分分别核算。用于工厂清单时采用其自身的活动记录。 |
| `epa-ap42-natural-gas-combustion` | `official_guidance` | [美国环保署 AP-42 第 1.4 节《天然气燃烧》，1998 年发布、2026 年 10 月更正，第 1.4.2 至 1.4.4 节及表 1.4-1 至 1.4-3](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf) | 支持适用的天然气锅炉和炉具的设备、控制和污染物覆盖，以及体积和热值约定。任何因子均不默认适用于本制造路线。 |
| `ipcc-2006-fugitive-gas` | `official_guidance` | [IPCC《2006 年国家温室气体清单指南》第 2 卷第 4 章，第 4.2.1 节及表 4.2.1](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_4_Ch4_Fugitive_Emissions.pdf) | 用于区分设备泄漏、放空和为供有用热量而燃烧。上游天然气系统的因子不转用于制造场址。 |
