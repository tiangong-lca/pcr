---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.furniture-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 使用客户自有硬木锯材制造实木餐桌的代加工服务

## 1. 范围与适用性

本 PCR 适用于在固定工场内单独收费制造一张全新、完工、独立摆放、无软包的室内实木硬木餐桌。客户提供可识别且符合订单要求的硬木锯材，材料已经锯解并干燥到适用状态。客户持续拥有主要承重锯材和成品，直至成品首次整体验收并交还。以实际订单、条款、发票和付款凭证核实权属和制造费，与获准入场的材料、餐桌唯一编号及交还给同一客户或其授权接收方的凭证关联。对工场供应的附属胶黏剂、五金和涂料，实际使用时另行识别。由服务商提供主要承重木部件的订单不适用。占有材料、定制名义、客户图样或按售价比例收费均不足以证明适用。

联合国统计司 CPC 3.0 第 88 大类解释说明（第 473 页）要求物理投入归其他单位所有，服务商不拥有制造产出。子类 88901（第 485 页）将该规则用于家具制造。ISIC 第 4 版 3100 类佐证家具制造活动及其表面精饰。CPC 3.0 货物子类 38141 为其他木家具提供分类背景，本 PCR 的餐桌属于非办公、非厨房和非卧室用途的其他木家具。适用范围窄于 88901，货物类别本身不能确定服务关系（`unsd-cpc3-furniture-service`、`unsd-isic4-furniture`、`unsd-cpc3-wood-furniture`）。

Peach State Sawyer Services 记录了用客户家族早先锯制的红栎木板新制农舍风格餐桌的案例。该案例没有披露费用、具体法律权属条款或正式验收记录。Valhalla 独立说明可用客户已经锯解、干燥且稳定的木材制作，并收取精加工费。Heartpine 作品集展示了用家族木料首次制作家具的不同案例。其 Phil 案例从已有成品桌开始，超出本 PCR 范围。Tablemaker 的工场工时报价拆分只用于佐证工序覆盖。数据集须用各自的订单证明适用条件（`peach-red-oak-table`、`valhalla-client-lumber`、`heartpine-family-builds`、`tablemaker-workshop-pricing`）。

排除服务商自主制造并出售自有餐桌、服务商自有的再利用主材、饰面板或复合主材及无法追溯的混用主材、未完工零件、座具、软包家具、工场或办公家具、厨房或卧室家具、墙面雕刻木构件、固定式装修及独立家具安装。排除已完工家具的修理、翻新及改制，家具修理属于 CPC 87240。排除林业、原木加工、初次锯解或干燥、单独刨削等木材准备服务，木材制造服务的分类参照为 CPC 88311。即使由同一客户委托，成品活动家具的独立安装也超出制造边界（`unsd-cpc3-furniture-service`、`unsd-isic4-furniture`）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.furniture-manufacturing-services |
| classification_refs | CPC 3.0 `88901`，第 1 节规定的较窄范围（`unsd-cpc3-furniture-service`） |
| covered_products | 使用可追溯的客户自有已准备锯材，在工场内单独收费新制一张完整的室内硬木实木餐桌 |
| excluded_products | 自营货物、现有家具维修或改制、原木和锯材准备、独立部件或安装、固定木作及第 1 节其他排除项 |
| representative_product | 在工场交接点首次验收、可立即使用的无软包独立式室内硬木餐桌 |
| production_route | 接收干燥且已锯解的硬木锯材并登记保管，按订单制造及精饰，记录首次完整验收和交还 |
| market_state | 已完成、单独收费的制造服务，实物交还原权属方 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 以客户自有硬木锯材在工场内制造一张全新完工餐桌的单独收费服务 |
| How much | 一张凭唯一编号验收的完整餐桌对应的服务 |
| How well | 桌面与底座或桌腿完整，且木料、尺寸、装配、稳定性及表面状态符合订单验收条件。保留实际检验记录及签认。 |
| How long or cycle | 从接收合规的干燥锯材到工场内首次整体验收并交还的一个订单周期，包括可归属的验收前返工 |
| reference_flow_link | `accepted_table_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一张验收合格的硬木实木餐桌制造代加工服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 工场及交接边界; 订单和餐桌唯一编号; 投入和成品的法律权属及单独收费凭证; 锯材批次、核实的硬木树种或具有相容性的已识别批次; 入场含水率方法及基准; 成品尺寸和材料; 约定涂饰或认可的无涂装完工表面; 首次验收与交还接收人及日期; 报告批组和记录覆盖范围 |

仅在有书面记录的首次整体验收且于工场交接点交还后，计一件服务。餐桌实物单列为保管交接流。餐桌质量、板材质量、占地面积、发票、重复检验或部分交运均不产生额外服务计数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_accepted_table` | accepted_table_service | 物品数量 | item | 对每张符合范围的唯一编号餐桌，在首次完整验收并交还时仅计一次。把相关订单、在制品变动和返工事件与同一餐桌及计量基准关联。 |
| `weigh_table_and_wood` | 库存、餐桌实物和木质残余物 | 质量 | kg | 交还时记录不含包装的调湿状态餐桌净质量。已安装五金和涂饰、胶黏剂中的非木质固体分别计量和追踪。按观测的调湿状态计量木材，使用与批次和工序相匹配的代表性干基含水率计算等效绝干质量。记录测量方法、适用时的树种修正、秤的去皮、抽样及不确定度。禁止用标准桌重或平衡含水率补算缺失的木材质量或含水率（`usda-wood-moisture`）。 |
| `meter_workshop_energy` | grid_electricity_in | 能量 | kWh, MJ | 保留可归属的实测电量 kWh、供电地区、电压及计量时段。仅当选用的清单数据集要求时，按 1 kWh = 3.6 MJ 换算。核对总表和分表读数，防止重复记账。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已经锯解和干燥、客户拥有且可识别的硬木锯材，入场时核实并登记其是否适合该订单 |
| starting_condition_role | 为完成受托制造而接收保管的实物投入 |
| product_classification_scope | 对符合条件的客户木料有偿制造完整独立式室内餐桌，直至首次验收交还 |
| recursive_input_rule | 同一订单的在制品、来自已核验客户批次的更换用材及验收前返工均挂接原订单。按批次核对退回并重新领用的材料，且不增加服务计数。 |
| upstream_dataset_requirement | 客户材料采购、木材加工及客户物流不纳入服务商清单。开展完整餐桌研究时，客户侧仅连接一次匹配的木料供应和物流，服务商采购和有凭证的废物处理也各连接一次。 |
| disclosure | 披露权属、制造费、交接边界、排放和工场负荷范围、报告批组、锯材和餐桌规格、库存变动、去向和不确定度。单独报告上游覆盖范围及缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_job_custody` | 订单、锯材及成品桌 | 核实同一订单的主材和成品权属、单独制造收费、验收和交还凭证。保留实物移动记录，服务商并未因此发生采购或销售。 | `unsd-cpc3-furniture-service`; `valhalla-client-lumber`; `peach-red-oak-table` |
| `boundary_workshop_events` | 工场作业和排放 | 纳入入场、已备料尺寸加工、木工、装配、砂磨、适用的表面精饰和界内固化、检验、必要的验收前返工、可归属的集尘与清理、分类以及首次验收交还。若发生，记录交接点消耗的服务商包装。排除边界之外的运送、安装、使用、售后作业和餐桌寿命终止阶段。 | `tablemaker-workshop-pricing`; `epa-wood-furniture-coatings`; `unsd-isic4-furniture` |
| `boundary_release_coverage` | 残余物和直接排放 | 分别保留木质残余物、涂饰投入与产出，以及每个有证据支持的直接基本流排放的场址证据。记录实际保管、覆盖程度、组成、接收环境介质或去向，说明未量化排放和未验证去向的覆盖缺口及其潜在重要性。 | `epa-wood-furniture-coatings`; `usda-wood-moisture` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `hardwood_receipt` | 已准备硬木锯材接收 | required | 所有符合条件的订单 | 权属、规格、批次接收、库存及未用锯材退回 | 1 item 参考流 |
| `table_workshop` | 工场制造及精饰 | required | 所有符合条件的订单，实际使用时纳入涂饰材料 | 尺寸加工、组装、精饰、工场用能和收集的残余物 | 1 item 参考流 |
| `table_release` | 完整餐桌验收交还 | required | 每张计数餐桌首次整体验收和交还 | 完成服务凭证并单独识别餐桌的实物交还 | 1 item 参考流 |

流卡分别定义清单交换。对其他有凭证的投入和产出，逐项登记，如实际使用的某种五金、磨料、包装部件、单独供给的某种能源、废水流或进入指定介质的一种化学品或颗粒物排放。现场台账见第 8 节。记录不适用交换确实不存在的依据，未测明是否发生的交换须披露为不完整。已捕集木粉尘是实物流，进入空气的排放需要独立证据证明数量和接收介质。现场记录能区分的未处理残余物与沾染涂料的残余物应分开。

### 过程：已准备硬木锯材接收（`hardwood_receipt`）

#### 输入

##### 产品流

###### 已准备的干燥硬木锯材（`hardwood_lumber_in`）

对入场的每批已标识、之前已锯解且符合要求的客户木料记录去皮质量和实测含水率，包括进入订单的已识别补料批次。

- 选定流：已准备的干燥硬木锯材
- 流属性/单位：质量 / kg
- 数量规则：按每参考流计量可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`valhalla-client-lumber`

#### 输出

##### 产品流

###### 交还的未用干燥硬木锯材（`unused_lumber_return`）

未使用的整料退回时按批称重，记录实测含水率并与客户签收回执匹配。截止时仍在工场的木料继续作为库存，待交接后才记录退回。

- 选定流：交还的未用干燥硬木锯材
- 流属性/单位：质量 / kg
- 数量规则：按每参考流计量可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`valhalla-client-lumber`

### 过程：工场制造及精饰（`table_workshop`）

#### 输入

##### 产品流

###### 电网电力（`grid_electricity_in`）

对用电工序，记录与订单匹配的设备和可归属辅助用电，包括集尘、固化、清理和验收前返工，保留供电地区及电压。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按每参考流计量可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`tablemaker-workshop-pricing`

###### 聚醋酸乙烯酯木工胶（`pva_wood_glue_in`）

仅在该订单实际使用经核实的聚醋酸乙烯酯木工胶时采用本卡。记录具体供应品、领退量、保留的非木质质量及可归属的废料或排放。

- 选定流：聚醋酸乙烯酯木工胶
- 流属性/单位：质量 / kg
- 数量规则：按每参考流计量可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-wood-furniture-coatings`

###### 水性聚氨酯家具涂料（`waterborne_pu_finish_in`）

仅在实际的已识别涂饰为相匹配的水性聚氨酯家具涂料时采用本卡。保留净使用量、批次和配方依据、固化非木质份额、残余物及实际发生且有独立凭证的排放。

- 选定流：水性聚氨酯家具涂料
- 流属性/单位：质量 / kg
- 数量规则：按每参考流计量可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-wood-furniture-coatings`

###### 单独领用的纸基打磨磨料（`paper_backed_sanding_abrasive_in`）

适用于实际领用的纸基磨料，用于本餐桌未涂装硬木处理或有凭证的涂层打磨。记录实际背基、磨料矿物或供应标识、形态、批次及粒度。其他实际用料形态另列，已包含在工具套装或本体内的磨料不重复作为独立领用。

- 选定流：家具打磨用纸基磨料
- 流属性/单位：质量 / kg
- 数量规则：核对期末库存和可用退料后的可归属净领用质量，按每参考流计。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_table_sanding_and_outlets`
- 来源：`epa-wood-furniture-coatings`；`epa-wood-furniture-profile`

#### 输出

##### 产品流

###### 交还客户的未涂装硬木边角料（`hardwood_offcut_owner_return`）

未涂装边角料实际作为可用材料交还时，记录批次、净重、含水率及客户回执。与未使用锯材分列，后续用途按照有凭证的接收方另行归属。

- 选定流：交还客户的未涂装硬木边角料
- 流属性/单位：质量 / kg
- 数量规则：按每参考流计量可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usda-wood-moisture`

###### 交付材料再利用的未涂装硬木边角料（`hardwood_offcut_reuse_out`）

仅在有材料规格、接收方及有益使用凭证，并按产品类别交接时单独记录数量。若作为废物接收以实施回收，采用对应废物流和有记录的处理方式。

- 选定流：交付材料再利用的未涂装硬木边角料
- 流属性/单位：质量 / kg
- 数量规则：按每参考流计量可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usda-wood-moisture`

##### 废物流

###### 未涂装硬木边角废料（`hardwood_offcut_waste`）

用于已称重且被认定为废物的修边或边角料，记录实际接收处理。回收也可能属于废物处理。不得预设处置方式。

- 选定流：未涂装硬木边角废料
- 流属性/单位：质量 / kg
- 数量规则：按每参考流计量可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usda-wood-moisture`

###### 已收集的未涂装硬木废粉尘（`uncoated_hardwood_dust_waste`）

按订单匹配并去皮称量未涂装木料的捕集粉尘，取得代表性含水率及可追溯转移凭证。分离沾有涂料的粉尘，并单独核算有证据的未捕集排放。

- 选定流：已收集的未涂装硬木废粉尘
- 流属性/单位：质量 / kg
- 数量规则：按每参考流计量可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usda-wood-moisture`

###### 废弃的未固化水性聚氨酯涂料（`waterborne_pu_finish_waste`）

当本订单产生并废弃未固化余下涂料时，记录其称重、产品组成及实际废物转移凭证。含固化涂料的粉尘等其他独立残余物分开记录。

- 选定流：废弃的未固化水性聚氨酯涂料
- 流属性/单位：质量 / kg
- 数量规则：按每参考流计量可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-wood-furniture-coatings`

###### 单独弃置的纸基磨料（`spent_paper_backed_abrasive_waste`）

仅用于实际相关、经单独识别和称量并作为废物转出的废纸基磨料。实际滞留粉尘随实物移交量保留，已单独清除的捕集粉尘按实际物流计一次。

- 选定流：家具打磨用废纸基磨料
- 流属性/单位：质量 / kg
- 数量规则：归属于合格餐桌批组的独立转出废物净核实质量，按每参考流计。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_table_sanding_and_outlets`
- 来源：`epa-wood-furniture-coatings`；`epa-wood-furniture-profile`

###### 送处理的涂装硬木打磨捕集粉尘（`captured_coated_hardwood_sanding_dust_waste`）

用于打磨已识别涂层的硬木表面实际产生、单独捕集并称量转出的固体废物。保留涂层信息及有据可查的木质和非木质实测组分及含水率。共用捕集在缺少实测依据时不拆分。留存库存、弃置磨料和室外实测量分别记录。

- 选定流：涂装硬木打磨捕集粉尘废物
- 流属性/单位：质量 / kg
- 数量规则：归属于合格餐桌批组的独立转出废物净核实质量，按每参考流计。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_table_sanding_and_outlets`
- 来源：`epa-wood-furniture-profile`；`epa-wood-furniture-coatings`；`usda-wood-moisture`

###### 单独转出的水性聚氨酯涂饰工具清洗废液（`used_waterborne_finish_wash_liquid_waste`）

用于合格水性聚氨酯涂装工具清洗产生、实际单独收集及称量的废液，并核实清洗介质、实际组成及首个废物接收方。未用原涂料、内部回用液、混合转运液及直接排放液各按真实物料和去向记录。不得由水性涂料标签推断清洗剂配方或释放。

- 选定流：水性聚氨酯涂饰工具清洗废液
- 流属性/单位：质量 / kg
- 数量规则：归属于合格餐桌批组的独立转出废物净核实质量，按每参考流计。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_table_sanding_and_outlets`
- 来源：`epa-wood-furniture-coatings`

##### 基本流

###### 未涂装硬木作业排至室外的可过滤 PM10（`uncoated_hardwood_filterable_pm10_air`）

仅用于合格餐桌实际未涂装硬木切削、刨削或打磨中，经测量可归属于最终室外排口的部分。识别木料、工序、采样组分和控制状态。此为特定作业来源的 PM10 质量。磨料组分或其他来源不能默认视作木质。

- 选定流：未涂装硬木加工排至空气的可过滤 PM10
- 流属性/单位：质量 / kg
- 数量规则：未涂装作业实际排至室外且经核实的归属可过滤 PM10 质量，按每参考流计。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_table_sanding_and_outlets`
- 来源：`epa-wood-furniture-profile`；`epa-method-201a`

###### 涂装硬木打磨排至室外的可过滤 PM10（`coated_hardwood_sanding_filterable_pm10_air`）

仅用于对已涂装表面实际打磨或作为首次验收前配套纠正作业，经证实最终排至室外的可过滤 PM10。核对涂层阶段、木料及磨料身份、控制及监测。共用排口须量测或独立证实可归属的份额。涂层或木材组分拆分须有单独分析证据。

- 选定流：涂装硬木打磨排至空气的可过滤 PM10
- 流属性/单位：质量 / kg
- 数量规则：涂装后作业实际排至室外且经核实的归属可过滤 PM10 质量，按每参考流计。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_table_sanding_and_outlets`
- 来源：`epa-wood-furniture-profile`；`epa-wood-furniture-coatings`；`epa-method-201a`

仅在实际物料、接收或排放和接收介质均有独立凭证时，记录实际聚醋酸乙烯酯胶残余、涂装清理物料或具名挥发物排放。缺少凭证的身份及各去向列作缺口。

### 过程：完整餐桌验收交还（`table_release`）

#### 输出

##### 产品流

###### 一张验收合格的硬木实木餐桌制造代加工服务（`accepted_table_service`）

仅在新制餐桌完整、客户权属和收费符合条件，且唯一一次首次工场验收交还均有凭证时计服务数量。

- 选定流：一张验收合格的硬木实木餐桌制造代加工服务
- 流属性/单位：物品数量 / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-furniture-service`

###### 交还的完整硬木实木餐桌（`accepted_table_custody`）

客户的完整餐桌实物与服务分列。记录不含运输包装的调湿净质量，另行跟踪调湿状态木材、其他保留物料和含水率，用于木材绝干质量核对。

- 选定流：交还的完整硬木实木餐桌
- 流属性/单位：质量 / kg
- 数量规则：按每参考流计量可归属记录量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-wood-furniture`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_job_direct` | 物料、设备及返工 | 可追踪的数量直接归订单，包括不合格部件、替换、重复涂饰及验收前必要的纠正。跟踪跨期在制品，将费用和实物归实际订单。取消或未验收的订单保留在核对中，不增加验收服务计数，也不重复归给成功订单。 | `tablemaker-workshop-pricing` |
| `allocate_shared_measured` | 共用设备、集尘或工场负荷 | 优先按订单和设备分表细分。对同一时段剩余的共用负荷，使用实测订单运行时间及具代表性的设备实测负荷，或在有证据证明设备及负荷等效时使用实测作业时长，并纳入可追踪的准备和清理。核对完整计量区间，分列无关订单、空转或间接负荷和无依据的份额。售价、加工费或验收件数不能单独用作分配用能的驱动因素。 | `tablemaker-workshop-pricing` |
| `allocate_residual_fate` | 客户收回、木料回收和废物 | 餐桌实物与服务记录同一订单的不同核算角色。交还客户是保管移交。其他残余物若有经核实的有益利用渠道，保留独立实物计量、合同及接收证据。记录研究另行论证的共产品或回收处理方法。只连接一次有凭证的废物处理。不得推定物理去向、重复分摊负荷或默认给予回收及替代生产收益。 | `unsd-cpc3-furniture-service`; `epa-wood-furniture-coatings` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_table_job` | `table_release` | 验收、权属及收费台账 | 订单、发票、检验和交还凭证 | 订单号、餐桌号、木料批号、相关方、场址、投入及产出的权属条款、单独收费凭证、尺寸、连接及稳定性标准、精饰规格、验收结果、接收方、时间 | 核对发票和付款记录中的单独加工费、权属条款、签署的接收和放行凭证、检验及首次验收交还记录。保留可追溯凭证索引。 | item | 每个订单及每次放行 | 入场至首次交还并覆盖报告截止日 | 同一工场及其履行的客户合同 | 首次验收交还去重。保留复检、分批交付、取消订单和待定订单，均不增加计数。 | 有签认的保管和验收凭证、订单、发票和付款关联及异常台账 |
| `cp_hardwood_stock` | `hardwood_receipt` | 入场、库存、领用和退回木料台账 | 校准称重及批次台账 | 批次号、核实的树种、权属、订单编号、时间、质量、皮重、此前锯解和干燥状态、含水率样本和干基、仪器及校准、期初期末库存和在制品、退回凭证 | 对批料去皮称重，核对库存流转，按批次和木料状态取得具代表性的含水数据。使用适用于树种及状态的木材计量方法。 | kg，干基含水质量分数 | 每次接收、领用、退回和库存截止时 | 完整订单期间和期初期末核对 | 场内保管与可归属的工位库存 | 按批核对，分列调湿状态实测量和绝干等效量，仅归入相匹配订单。 | 秤检定、样本覆盖、权属和批次标签、库存盘点及客户回执 |
| `cp_finished_table_mass` | `table_release` | 实物餐桌称重及木材占比台账 | 校准称重与物料清单 | 订单号和餐桌号、拆除包装后的餐桌净重、状态与时间、同工序木材样本、非木质部件及固化涂层或胶黏剂固体质量、测量方法 | 用经校准的秤称量无包装的完整验收餐桌。独立实测或证明同一餐桌非木质成分质量及其对应材料、工序的代表性木材含水率。可行时保留表面处理前部件的称量记录。 | kg，干基含水质量分数 | 每张验收餐桌 | 交还时，与相应材料及精饰事件匹配 | 放行区及相应制造场地 | 保留实物餐桌净重，单独换算木材绝干等效量，记录非木质成分拆分的不确定度。 | 秤及去皮记录、部件和涂饰记录、唯一验收餐桌匹配 |
| `cp_shop_energy` | `table_workshop` | 电量和其他能耗台账 | 分表、分时读数及作业日志 | 仪表编号、能源来源和电压、起止读数、设备编号、实测负荷及运行时间、订单号、准备和清理及无关或空转时段 | 优先按实测归相应订单，否则在分配前核对共用表读数和实际物理量。另行记录有凭证的其他能源采购。 | kWh 或 MJ，保留原始单位 | 每次运行或匹配计量区间 | 覆盖所有相关作业时段，包括返工 | 有关工场回路和集尘及共用辅助设施 | 将已核对的订单量加总为验收批组每参考流用量，单独列示归属不明的负荷。 | 校准、仪表核对、负荷测量及订单时间记录 |
| `cp_finish_and_consumables` | `table_workshop` | 用料、保留和释放台账 | 有化学组成证据的领退料及残余物记录 | 订单、产品及批号、配方和组成来源、去皮领用及退回量、施用量、残余量、保留固体、控制及排放凭证 | 称量实际可归属的耗用和退回，按配方、组分质量和去向区分。在有依据时使用实测数据，或采用核实的组成与场址排放计算，严禁使用未验证的工场通用默认值。 | kg | 每种材料及每次领用、施用或释放 | 边界内全部施用和清理期间，包括返工 | 工场库存、涂饰工位及相关排放点 | 按每参考流计算独立交换，单独记录非木质保留质量，披露无证据的组成或排放。 | 去皮记录、供应商资料、与订单匹配的证据以及包含不确定度的排放凭证 |
| `cp_table_residues` | `table_workshop` | 木质固体及涂饰残余物和去向台账 | 分类称重、库存及去向凭证 | 订单号、批号、种类、污染状态、去皮数量、木质份额、代表性含水率、容器、日期、接收方、保管类别及去向 | 按批次和涂饰状态分类称量修边料、边角料和粉尘。将废物接收单、归还客户凭证或回收接收记录与实测流匹配，分别记录截止日暂存物及未知去向。 | kg，干基含水质量分数 | 每批分类物料及每次转移 | 从领料至放行并核对去向 | 工场收集、暂存及出场交接 | 各实物流按互斥保管或处理去向仅计一次，归于每参考流；把后续凭证关联到相应库存。 | 秤及去皮记录、收集覆盖、样本记录、转移联单及第三方回执 |
| `cp_table_sanding_and_outlets` | `table_workshop` | 打磨用料、捕集物、涂饰清洗及实际室外颗粒物 | 工序、领料、分流、移交及监测记录 | 工单和餐桌标识、木料与涂层、实际工序及打磨砂纸、涂饰及实际清洗配方、领用退回与库存、捕集设备与控制、排口和排放介质、采样方法、粒径、实测浓度或质量、流量或排气体积、同一状态与时段、空白及检出限、扣皮后的移交量、处理 | 按工单和时段分开实际未涂装和涂装后作业。匹配实际捕集、留存、移交及室外监测。共用来源须有不重叠的归属和覆盖凭证。 | kg、mg/m3、相容的 m3，适用时为木材干基含水率 | 每次领用、转出和覆盖实测时段 | 同一合格已结餐桌批组及相应监测工序 | 声明的加工涂饰单元、经核实的首个接收方及室外排口 | 每参考流 | 可追溯的供应及作业记录、捕集排放路径和对账、核实皮重及接收方、源项实测 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_count_service` | accepted_table_service | 对已核实单独付款、客户持续拥有并签认首次完整交还的餐桌按编号去重计数。同质批组应匹配分子、场址和时段后，将归属的数量合计除以正验收件数。不同餐桌规格或路线分组统计。 | `cp_table_job`; `cp_shop_energy`; `cp_hardwood_stock`; `cp_finished_table_mass`; `cp_finish_and_consumables`; `cp_table_residues`; `cp_table_sanding_and_outlets` | 已验收服务数及每参考流的清单 | `unsd-cpc3-furniture-service` |
| `calc_wood_dry_balance` | 木材绝干质量台账 | 对各项材料及工序计算，绝干木材质量 = 调湿状态木材净质量 / (1 + 干基含水质量分数)。若仪表读数为湿基分数，该分数除以一减该分数得到干基分数。调湿状态木材不含涂层、胶黏剂固体、五金等实测非木质质量。期初木材与接收木材之和，扣除期末木材（含未完成库存）、验收餐桌净木量、退回的未用木料和各项不重叠的绝干木质残余物或实测排放的木质组分。报告带符号差额及称量、含水率和质量拆分传递的不确定度。调查超出已记录不确定度的未解释差额。 | `cp_hardwood_stock`; `cp_finished_table_mass`; `cp_table_residues`; `cp_finish_and_consumables` | kg 为单位的木材绝干质量核对及差额 | `usda-wood-moisture` |
| `calc_actual_finish` | 分别识别的涂饰和胶黏剂交换 | 将发出数量扣除退回量或库存变动后，与保留固体、废弃材料和各项独立证据支持的排放核对。另行记录添加材料，使用实测组成保证木料、水及非木质固体基准一致。无依据的组分份额记录为缺口。 | `cp_finish_and_consumables`; `cp_finished_table_mass`; `cp_table_residues` | 匹配的用料和释放台账及未核算份额 | `epa-wood-furniture-coatings` |
| `calc_table_sanding_fates` | 磨料、不重叠的受管理废物转移及特定来源的室外颗粒物 | 磨料净领用量按归属期初及领用量减期末库存与可用退料对账。单独转出废物采用直接实测净质量，或由实测毛重一次扣除匹配皮重。对于可归属的最终排口，采用实际排放的可过滤 PM10 质量，或将相匹配的实测浓度乘以同一基准和时段的排气体积，并将 mg 换算为 kg。核对背景、捕集和旁路覆盖，控制后测量不再扣减捕集量。只有独立证据支持时才区分未涂装与涂装后作业贡献。若只能证实共用总量，按经核实的流身份只计一次，不明材料份额单列。实测木质、涂层及磨料组分分开记录，内含质量不再加到 PM10 总量。绝干木账仅计一次有证据的木质份额，并采用匹配含水率。不得用平衡差额或职业接触样品推算室外排放质量。各数量仅按已验收餐桌件数归一化一次。 | `cp_table_sanding_and_outlets`; `cp_table_residues`; `cp_finish_and_consumables`; `cp_table_job` | 按物流区分的控制后排口和废物净质量、领用与留存份额及覆盖缺口 | `epa-wood-furniture-profile`; `epa-wood-furniture-coatings`; `epa-method-201a`; `usda-wood-moisture` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_order_trace` | 合格工作 | 以同一实际订单证明主材及成品权属的延续、单独收费、全新完整餐桌和放行资格。 | 签认的订单条款、批次保管凭证、发票和付款凭证及放行验收 |
| `dq_matched_material` | 验收批组和实物交换 | 记录单位、配方、皮重、含水基准、木质份额、库存变化、分类收集和实际去向。量化不确定度并调查不能核平的差额。 | 校准计量、代表性试样、匹配的物料清单、核对记录及接收凭证 |
| `dq_coverage` | 工场用量及排放覆盖 | 将数量和正验收件数与同一场址、路线、订单批组和时段匹配。分别列示实测零值、有证据的未发生、暂定信息和缺证项，并披露有实质影响的未核对份额。 | 仪表和订单日志、计量层级、有证据的材料身份、质量及覆盖台账 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_service_gate` | 订单及参考产出 | 排除范围外投入、自营货物、已存在的餐桌、不完整工作以及权属、收费或首次交还尚未证实的订单。每次实际符合要求的验收对应一件参考服务，与单列的实物餐桌交接使用相同编号。 | `unsd-cpc3-furniture-service`; `unsd-isic4-furniture` |
| `validate_wood_reconcile` | 实物平衡 | 核查匹配的单位和含水基准、餐桌净重、实测非木质成分、存量变化和互斥去向。调查超出不确定度的绝干质量差值。不能解释的差值或未测且有实质影响的路径仍属不完整。 | `usda-wood-moisture`; `epa-wood-furniture-coatings` |
| `validate_shared_and_fates` | 共用负荷、返工及残余物 | 核查仪表完整核对、实际验收前返工的纳入、凭证和去向无重复，以及未对去向不明的回收给予收益。流身份和重要数量在数据集绑定前尚无凭证的列为缺口。 | `tablemaker-workshop-pricing`; `epa-wood-furniture-coatings` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 工场门到门制造服务，每 1 item 已验收餐桌对应的服务 |
| downstream_use | 客户餐桌生命周期清单，符合条件的客户木料供应及其他单独建模的阶段各连接一次 |
| allowed_use | 同一工场且订单配置、投入权属、木料及精饰、工序、验收和报告基准等效，并具备覆盖证据 |
| excluded_use | 家具商品数据集、餐桌全生命周期、通用工场制品、厨房或办公家具、维修、售后作业或经证实的回收声明 |
| required_metadata | 场址、日期和批组、收费和权属凭证、树种和库存状态、餐桌和精饰规格、验收及交还、关联的实物输出记录、计量和去向方法 |
| required_quality_disclosure | 来源和计量覆盖、不确定度、库存与残余物去向核对、数据生成方法、尚缺的原生流身份以及有实质影响的未量化排放。公开记录未给出与本路线相容的得率、涂饰用量、能耗、废物或排放范围。 |
| update_trigger | 库存或成品权属、工场或设备、木料或餐桌结构、精饰类型、交接边界、计量边界或残余物去向变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-furniture-service` | official_guidance | [联合国统计司《CPC 3.0 解释说明》，第 473、485 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=485) | 权属、服务费用、委外制造及家具制造服务子类 |
| `unsd-isic4-furniture` | official_guidance | [联合国统计司，ISIC 第 4 版 3100 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3100) | 家具制造及精饰，独立安装的分类背景 |
| `unsd-cpc3-wood-furniture` | official_guidance | [联合国统计司，CPC 3.0 子类 38141](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/38141) | 其他木家具的货物分类背景 |
| `peach-red-oak-table` | literature | [Peach State Sawyer Services，客户设计的红栎木餐桌](https://www.wescover.com/p/customer-designed-red-oak-farm-table-by-peach-s--PS1jsWZpxD) | 制造者记录的用客户家族锯材首次制成餐桌的案例 |
| `valhalla-client-lumber` | literature | [Valhalla Custom Creations 常见问题，客户供料](https://www.valhallacustomcreations.com/faq) | 核实客户供料状态及单独精加工收费 |
| `heartpine-family-builds` | literature | [Heartpine Customs 家具作品集](https://www.heartpinecustoms.com/custom-wood-furniture) | 不同的新制案例，以及应排除的已有成品桌改制案例 |
| `tablemaker-workshop-pricing` | literature | [Tablemaker，定制报价的工场工时](https://www.tablemaker.co.uk/pricing) | 单列工场工时及工序覆盖，未采用其供材权属或价格 |
| `usda-wood-moisture` | handbook | [美国农业部林产品实验室《木材手册》，第 13 章，2021 年](https://research.fs.usda.gov/treesearch/62261) | 干基含水率定义、代表性测量及其局限 |
| `epa-wood-furniture-profile` | official_guidance | [美国环保署，《木家具及固定装置行业概况》](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=50000D9E.TXT) | 第 III.A.3–4 和 III.B.2–4 节区分未涂装加工粉尘、涂饰后打磨粉尘与清洗残余物，仅用作过程依据。 |
| `epa-method-201a` | official_guidance | [美国环保署 Method 201A](https://www.epa.gov/sites/production/files/2019-08/documents/method_201a_0.pdf#page=1) | 第 1–3 节说明实际固定排口按粒径测量可过滤颗粒物质量的方法，不提供本工场排放率。 |
| `epa-wood-furniture-coatings` | official_guidance | [美国环境保护署《低 VOC/HAP 木家具涂料案例研究》](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1008WZ3.TXT) | 涂饰、胶合、清理及可能的排放证据，未引入法规限值或因子 |
