---
pcr_id: pcr.community-social-and-personal-services.education-services.post-secondary-non-tertiary-education-services-technical-and-vocational
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 爱尔兰 Cork College of FET Horticulture 1 中学毕业后证书课程

## 1. 范围与适用性

本规则适用于爱尔兰 Cork College of FET Tramore Road 校区一年制全日制 Horticulture 1 中学毕业后证书（PLC）项目。该课程在 SUSI 注册为 CC35M2586，通向爱尔兰国家资质框架（NFQ）5 级 QQI 园艺主要资格 5M2586。爱尔兰教育与青年部将 PLC 路径列为 ISCED 4。此较窄的职业路径在中等教育或获准等效条件或成人入学后，供给园艺技能及受监督的岗位实践，适用 CPC 3.0 子类 92420。仅凭 NFQ 等级和共同资质编号无法确定教育服务类别。

校方说明园艺授课、苗圃及玻璃房活动，以及由有资质园艺师监督的岗位实习。QQI 规范将岗位实践 5N1433 列为必需组件之一。建模时核实该队列实际模块安排、授课和考核版本、实践操作、学员及实习记录。校方说明的实习时间属于供给设计，不能作为学员实际工时。学校 2025 年 5 月第 40 届植物展售公告统称园艺课程教职员和学员。课程页一位学员的两年园艺学习回顾也描述了为年度展售培育花坛植物。上述材料用于支持共享的教学与展售路径，无法确定特定课程产出归属或成交量。

排除 Tramore Road 的可持续食品生产课程（SUSI CC35M2586A，即使同获主要资质 5M2586）、NFQ 6 级 Horticulture 2、其他专业课程、独立短班及考核、普通中学后教育和高等教育。产出为职业技能教育交付。学校和实习接收方独立供给的市场植物、食品、景观服务和商业活动，与可归属教育的活动或联合实物产出区分。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.post-secondary-non-tertiary-education-services-technical-and-vocational` |
| classification_refs | CPC 3.0 92420，较窄 Cork Tramore Road Horticulture 1 职业 PLC 路径，ISCED 4 |
| covered_products | 含实际必需授课、实践、岗位实践及集成考核的 Horticulture 1 完整职业路径 |
| excluded_products | 其他项目、独立考核及短班、高等教育、单独供给市场植物及商业园艺 |
| representative_product | 向一名符合条件的学员完整交付一个项目路径 |
| production_route | 校内理论和职业实践学习、实际提供的植物繁育及培育活动、受监督岗位实践及应用考核 |
| market_state | 已交付的中学后非高等职业教育 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付 Cork Tramore Road Horticulture 1 PLC 完整教学模块、必需实践活动和受监督岗位实践及项目自身考核 |
| How much | 向一名独立符合条件学员交付一条完整项目路径 |
| How well | 采用获准模块版本及有凭证的允许等效活动，核实实际必需授课和实践参与、岗位实习及适用集成考核。考核结果和获证单独记录。 |
| How long or cycle | 一个实际全日制学年周期，从可归属准备至岗位实践和考核交付收尾。植物批次部分培育或使用跨队列时，另行追踪批次。 |
| reference_flow_link | `delivered_horticulture_pathway` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 完整交付的 Cork Tramore Road Horticulture 1 路径 |
| 参考流属性 | 物品数量（Number of items） `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品单位组（Units of items） `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 供方及实际教学场所, SUSI 课程及 ISCED 依据, 适用 QQI 及模块版本, 队列和交付日期, 实际岗位实践及考核, 关联植物批次及去向, 实际共享栽培设施及公用设施计量点, 独立交付的货物或服务, 完整分配及资产寿命, 缺失数据及不确定性 |

计数单位“件”对应所引单位组的原生标签 Item(s)。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_horticulture_delivery` | 经核实完整路径及岗位实践 | 物品数量（Number of items） | 件 | 经核实一名符合条件学员在声明周期内获得交付并实际参与适用授课和实践组件、受监督岗位实践及必需集成考核后计一条路径。获准等效交付和关联有据补做只计一次。获证数、植物产量或销量不能确定已交付路径。 |
| `measure_delivery_and_batch_time` | 学习及培育事项 | 时间 | min | 采用实际授课、实践、考核及接收方受监督时间。区分学员参与与玻璃房实际占用和批次条件。多位学员可以共用一次实物灌溉周期或繁育工作，其实物用量只计一次，各学员合格参与分别保留。 |
| `measure_batches_and_utilities` | 植物库存、基质、水及能源 | 件数、质量、体积及能量 | Item(s)、kg、m3 及 kWh | 相关时标明实际物种或品种、栽培阶段、场所和带日期批次事件。植物以相同阶段及市场形态计数，基质及废物按实测成分和实物量，灌溉体积和能源按匹配边界记录。投入、内部转移和已售或处理产出分开。任何所需换算采用实测含水率或密度。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | Tramore Road 供方具备获准的一年制职业 PLC 课程 CC35M2586 队列及已核实的教学、岗位实践和考核计划。 |
| starting_condition_role | 追溯适用课堂学习、实践准备和培育、受监督接收方活动及集成考核。确认实际校方、共享玻璃房及接收方范围，归属可追溯的跨时段或待机培育资源。 |
| product_classification_scope | 爱尔兰 ISCED 4 的 PLC 职业路径，限所列园艺课程。区分中等教育或等效入学条件、FET 专业路径及后续高等教育或职业路径。 |
| recursive_input_rule | 匹配学校、玻璃房、商业实习接收方与外包培训、培育或处理的范围。采购服务数据集已包含实测能源、水、植物库存或资本品时，排除重叠下层交换。 |
| upstream_dataset_requirement | 按物料或实物形态匹配植物库存、栽培基质和容器，按场址及时段匹配电力和外购热量，按实际接收路径匹配苗圃排水、有机及包装废物。按观察到的供给建模来源技术及条件。 |
| disclosure | 披露队列、实际课程及观察覆盖、接收方职责、玻璃房场址和季节、批次及作物状态、转移、市场贡献、公用设施和资本品覆盖及数据质量。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `bound_instruction_and_assessment` | 授课、应用考核及实际模块要求 | 采用实际队列必需模块及已交付实践，包括必需园艺教学及考核准备、出勤、实际交付和反馈。项目或实践考核活动可能与繁育或岗位实习同时发生，同一资源仅追溯一次。不能把网页所有选修模块或所有可用设施视为一名学员的路径。 | `cork-horticulture1`, `qqi-5m2586` |
| `bound_actual_batches` | 玻璃房、苗圃及室外任务 | 按批次、课程、指导人员及场所记录实际植物繁育、培育和适用考核活动。区分玻璃房作物与室外苗圃或田间活动。场所具备某种方法不足以证实物料或植物保护投入。由任务及设施记录确认实测用水、实际用能配置及排水和任何重要投入。 | `cork-horticulture1`, `qqi-5m2586` |
| `bound_work_practice` | 受监督岗位实践 5N1433 | 将指定企业、约定学习任务、实际活动、具资质监督和考核关联符合条件学员。纳入为实训提供且单独有凭证的苗圃和景观工作及实际支持资源。区分计划机会、参访、雇员工作、其他路径和企业基准产出。仅在核实路线和适用目的时纳入供方安排的重要运输，打包服务单列。 | `qqi-5m2586`, `cork-horticulture1` |
| `bound_plant_fates` | 批次产出、共享展售及残余 | 区分留作教学的植物、转移库存、有据出售或对外供给、赠予、教学耗用、植株死亡、废弃及去向未知。分配售出植物或独立产品前，以核实交易及批次交接为依据。共享活动公告提供路线证据，只能确定园艺院系背景。归属到特定课程需要批次及参与记录。 | `cork-horticulture1`, `cork-plant-sale-2025` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `plc_delivery` | 园艺授课模块及路径交付 | required |  | 确定合格教学并核对必需模块和岗位实践实际交付。 | 1 件 |
| `instructional_batches` | 教学用繁育及培育批次 | required |  | 追溯实际批次投入、露天或保护地培育及关联实践考核。 | 每参考流 |
| `enterprise_practice` | 受监督岗位实践及接收方贡献 | required |  | 关联学员及核实的任务，区分独立苗圃和景观工作。 | 每参考流 |
| `batch_fates` | 植物留用、销售、后续转移及废物 | conditional | 记录苗圃或实践项目实际批次去向。 | 对账批次件数及路线特定物料处理，区分出售及非出售去向。 | 每参考流 |
| `glasshouse_services` | 共享玻璃房及校园公用设施 | required |  | 对账保护地培育及校方活动的实际场所、表计及共享利用。 | 每参考流 |
| `horticulture_assets` | 共享园艺设施的有效寿命 | conditional | 按声明的资本边界纳入相关有凭证的资本品阶段。 | 跨场所经营者、项目及培育活动归属寿命及边界。 | 每参考流 |

### 过程：园艺授课模块及路径交付（`plc_delivery`）

#### 输入

##### 产品流

###### 园艺课堂及考核交付用非涂布复印纸（`horticulture_classroom_paper`）

按实际领用和活动采用核实的绘图纸、教学及考核打印。共享批次仅归属一次，区分回用库存或电子提交。仅对已核实未涂布复印纸按 kg 采用此标识，边界为造纸厂。记录实际纸种，供应数据未含运输时另行纳入运输。其他实质性印刷基材另计。

- 选定流：复印纸 `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_path`
- 来源：`cork-horticulture1`, `qqi-5m2586`

#### 输出

##### 产品流

###### 完整交付的 Cork Tramore Road Horticulture 1 路径（`delivered_horticulture_pathway`）

经核实符合条件学员获得完整授课、实践、岗位实践和考核交付且实际参与后，仅计一件。资质决定及植物生产单列。

- 选定流：完整交付的 Cork Tramore Road Horticulture 1 路径
- 流属性/单位：物品数量 / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`collect_path`
- 来源：`ireland-plc-isced4`, `susi-horticulture1`, `cork-horticulture1`, `qqi-5m2586`

### 过程：教学用繁育及培育批次（`instructional_batches`）

#### 输入

##### 产品流

###### 观察到的繁育批次领用园艺种子（`horticulture_propagation_seed`）

仅在实际使用种子繁育时启用。按观察的物种及等级分开，采用实测领用扣除退库，其他繁殖体、母株或种苗转移逐项记录。

- 选定流：观察到的繁育批次领用园艺种子
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_batches`
- 来源：`cork-horticulture1`, `qqi-5m2586`

###### 观察到的教学批次供入的栽培基质（`horticulture_growing_medium`）

按匹配资料及计量确定实际配方、供货形态和干湿基准。可识别供方配方分别作为单一产品，内部回用作转移。无预设成分。

- 选定流：观察到的教学批次供入的栽培基质
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_batches`
- 来源：`cork-horticulture1`, `qqi-5m2586`

###### 实际教学批次进领的活体园艺种苗（`horticulture_seedling_liner`）

按收到的尺寸及状态记录各采购或独立来源的苗圃种苗。匹配内部转移，避免把同一苗圃批次生成的种苗重复视为外供。

- 选定流：实际教学批次进领的活体园艺种苗
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_batches`
- 来源：`cork-horticulture1`

### 过程：受监督岗位实践及接收方贡献（`enterprise_practice`）

#### 输入

##### 产品流

###### 经核实苗圃岗位实践可归属的电网电力（`host_practice_electricity`）

仅当观察的实际实践设备或接收方支持负荷与指派实训匹配时纳入。专用及剩余共享负荷分列。区分业主生产及其他学员和雇员工作。

- 选定流：经核实苗圃岗位实践可归属的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_host`
- 来源：`cork-horticulture1`, `qqi-5m2586`, `eu-pef-2021`
- 数量范围：苗圃实习电表配对核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：分配给使用特定设备或分区的学员之实证企业实习用电除以剔除独立商业设备用电后同时段匹配苗圃分区的正独立计量电量。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

### 过程：植物留用、销售、后续转移及废物（`batch_fates`）

#### 输出

##### 产品流

###### 已核实销售的教学关联批次花坛植物（`verified_market_bedding_plant`）

仅在查实植物身份、批次、等级、销售量及交付后，作为单独追踪的市场联合产出。实际整株数量与负担分配及路径计数独立报告。校级活动不能识别源自本课程的植株。

- 选定流：已核实销售的教学关联批次花坛植物
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_fates`
- 来源：`cork-horticulture1`, `cork-plant-sale-2025`

##### 废物流

###### 核实教学批次产生的分流废植物生物质（`discarded_training_crop_biomass`）

对分流栽培损失及废弃生物质采用实测质量和实际接收路线。含水基准、土壤或基质污染和留存库存分别记录。仅在有凭证时表示堆肥。

- 选定流：核实教学批次产生的分流废植物生物质
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_fates`
- 来源：`cork-horticulture1`

###### 教学废弃的分流废栽培基质（`discarded_growing_media`）

按接收方追踪实际基质状态、质量基准和处理。可回用基质作为留存物料在批次间转移，不另记废物流或新增采购交换。

- 选定流：教学废弃的分流废栽培基质
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_fates`
- 来源：`cork-horticulture1`, `qqi-5m2586`
- 数量范围：基质干固体去向核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kg/kg
  - 基准：分离新增根系及杂质后同批废弃基质干质量除以同批期初加领入转入且实际可用的基质干固体质量，计入单独实测基质补充量。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 收集后送废水处理的玻璃房排水（`glasshouse_drainage_to_treatment`）

仅此路线适用时按核实排放口及实测或对账的处理进水量纳入。内部回灌用水不离开系统。向其他接收方的排放依实际证据单列。

- 选定流：收集后送废水处理的玻璃房排水
- 流属性/单位：体积 / m3
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_fates`
- 来源：`cork-horticulture1`, `eu-pef-2021`

### 过程：共享玻璃房及校园公用设施（`glasshouse_services`）

#### 输入

##### 产品流

###### 玻璃房灌溉供入的管网水（`glasshouse_mains_irrigation`）

仅在公用设施证据确认该来源时纳入。记录实际进水，现场或回用供水另列，并记录适用批次及场所时段。回用水多次流经不能累计为新取水。

- 选定流：玻璃房灌溉供入的管网水
- 流属性/单位：体积 / m3
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_utilities`
- 来源：`cork-horticulture1`, `eu-pef-2021`
- 数量范围：玻璃温室自来水灌溉取水子集核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：m3/m3
  - 基准：分配给实际教学温室灌溉区的新增自来水量除以灌溉同期供水线路的正独立自来水来水表量，不含回流或内回用体积。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 共享玻璃房供入的电网电力（`glasshouse_grid_electricity`）

记录实际表计供电及实物负荷。按末端用途及运行状态核查气候控制、循环、灌溉及实际照明。从共同总量扣除已独立归属的表计量后在用户及批次间分配。

- 选定流：共享玻璃房供入的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_utilities`
- 来源：`cork-horticulture1`, `eu-pef-2021`
- 数量范围：温室共享电量池核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：从温室共用馈线分给园艺教学的电网电量除以分离另计加热和不相关电路后同一馈线同天气和运行时段独立计量总电量。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 交付玻璃房的外购热量（`glasshouse_purchased_heat`）

仅在核实存在独立购入供热服务且有交付表计或等效合同计量时启用。场所采用自营制热时，按实际分别记录适用能源投入及排放，不另加外购热量交换。

- 选定流：交付玻璃房的外购热量
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_utilities`
- 来源：`eu-pef-2021`
- 数量范围：玻璃温室交付热量池核查
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：独立外供共用热环路分给教学分区的热量除以扣除其他分区直接归属后，同交付环路同时段独立实测的正热量 kWh。先排除计量重叠，仅在匹配资源池为正时计算。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### Tramore Road 园艺教室用电网电力（`college_classroom_electricity`）

依匹配房间及表计记录，使用可单独追溯的校园教室用电和实际教学或考核使用。商业接收方及玻璃房用电不归此表计份额。

- 选定流：Tramore Road 园艺教室用电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_utilities`
- 来源：`cork-horticulture1`, `eu-pef-2021`

### 过程：共享园艺设施的有效寿命（`horticulture_assets`）

#### 输入

##### 产品流

###### Tramore Road 园艺教学使用的玻璃房结构（`shared_glasshouse_asset`）

用相关组件或资产清单识别实际结构、权属及物理配置。按全寿命面积时间或其他合理实物驱动量向所有用途归属。维修、更换及处置仅作为未覆盖阶段单列分配。

- 选定流：Tramore Road 园艺教学使用的玻璃房结构
- 流属性/单位：物品数量 / Item(s)
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`cork-horticulture1`, `eu-pef-2021`

### 清单适用规则

仅在有实际活动及明确的实物资源证据时启用各交换。按实际用途、采购形态、计量基准和处置记录补录重要栽培投入、容器、用能、运输及排放。院系共用展售和校方设施说明不能替代数量或去向证据。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_educational_tasks` | 项目、实习接收方和其他用户 | 先按实际任务和计量直接归属可区分的授课、考核、繁育及受监督岗位实践。区分学校、玻璃房和企业角色，独立项目以及接收方日常商业作业。对混合活动，仅分配剩余可归属池，采用实测批次投入、任务设备工况、苗圃苗床时间或其他因果实物驱动量。覆盖全体用户，无据份额标记为缺口。 | `cork-horticulture1`, `qqi-5m2586`, `eu-pef-2021` |
| `allocate_market_and_training` | 售出植物、对外供给和服务活动 | 联合处理前分离有记录的纯教学及纯商业任务和数量。要求有批次身份和观察到的市场交付或其他有凭证的对外交付，含件数、等级、日期及交接。负担确实仍然共享时，采用实物因果依据，如直接归属投入、同一相容气候分区内批次专属服务面积时间、设备工况或分开观察的增量资源。对账所有份额。标签所示市场植物或慈善活动不能证明已售出或自动获得避免生产抵扣。重大划分无法证实时不出具完整结果。 | `cork-horticulture1`, `cork-plant-sale-2025`, `eu-pef-2021` |
| `allocate_stocks_by_batch` | 追踪库存、教学消耗及损失 | 区分转售及供出库存与留存或教学耗用份额。适用时将剩余活株或可回用物料随先前累计阶段结转。跨报告期或转项目植物使用同一批号，记录接收责任、状态及剩余用法。植物实物去向独立于环境负担分配。转盆、损失或内部转移不额外产生教学或市场植物产出。 | `cork-horticulture1`, `cork-plant-sale-2025`, `eu-pef-2021` |
| `allocate_shared_glasshouse` | 玻璃房供热、灌溉及用电 | 从归属实际批次或工况的表计开始。共有设备和共享气候控制的供热或照明采用时段匹配的分区计量和服务面积，泵及风机采用观察的工况，灌溉采用实测供水。覆盖非课堂时间的共享气候运行、休眠批次、预留容量和其他用户及物业。共用余量分配前扣除分表已计的末端用途。使循环、水箱及排水与相应边界匹配，并留存有依据的空闲或未分配份额。 | `cork-horticulture1`, `eu-pef-2021` |
| `allocate_full_life` | 玻璃房、校园和企业资本品 | 按所选研究方法纳入有记录且重要的资本阶段。用物理相容的面积时间、设备工况或复用次数，在完整服务寿命内分配实际使用的耐用结构、共有设备或核实包装资产。覆盖历史及有依据未来使用、其他用户、备用容量、停机及更换。租赁期限、年度费用或单作物窗口不能确定资产寿命。维护、公用设施、复用组件及最终处理在产权方、接收方及实训清单中只计一次。 | `cork-horticulture1`, `eu-pef-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `collect_path` | `plc_delivery` | 完整路径、授课及考核使用 | 获准课程、课表及队列阶段记录 | 课程编号及模块版本、合格学员标识、开始及实际课堂实践时段、实训及参加考核、出勤、延期、转学和退出、方式、印刷领用及库存 | 按去标识身份、课程、场址、实际日期、核实企业事项和集成考核对账各阶段参与。对账去重的授课及实践，跟踪未通过及部分交付，保留有依据的实际库存与用纸量。 | 件、min 及 kg | 按学员活动、库存事项及项目收尾 | 整段实际学年及关联准备与收尾 | Tramore Road 校区及核实交付和实习场所 | 每参考流 | 经核实实际模块、岗位实践、考核记录及库存匹配 |
| `collect_batches` | `instructional_batches` | 繁育、培育及实际植物库存 | 植物批次记录、采购和任务、领用和退回、采收和阶段计数 | 批次编号、场所、作物身份和接收形态、期初库存及繁育状态转换、时间和面积、实际基质和耗材、含水或基质等级、灌溉及其他实际资源使用、流转、损失及期末库存 | 将实际任务和表计关联培育批次及项目。区分培育空间及共享作业或学员活动、实测或计数库存、出苗及经核实转移和回用。分别核实供货形态及场所。 | 适用时采用 min、kg、Item(s)、m2 及 m3 | 按繁育及批次状态转换和库存结算 | 实际作物周期及与队列相关的重叠和结转 | 核实的玻璃房、苗圃或室外教学地点 | 每参考流 | 实际任务、库存及供方基准凭据和计量公用设施 |
| `collect_host` | `enterprise_practice` | 核实岗位实践及接收方的资源贡献 | 实训协议、受监督任务记录、参与证据及企业资源日志 | 学员和队列、具资质指导人员、实际任务、场所及时间、考核及中断、常规商业任务及有凭证交付、共享及实际资源活动、核实出行、设备及场所边界 | 将接收方和校方工作表或日志追溯到各实际交付学员及活动。确定可归属监督及专属实训，排除独立教学之外的活动，仅分配有据联合负担。重要时以核实的交通方式和乘客距离或约定原生单位记录外购运输。 | 适用时采用 min、kg、kWh、m3 及 person-km | 按受监督班次、任务及分配时段 | 实际安排的实习及关联记录，单靠计划日历不够 | 各实际企业、其他获准场所及相应运输 | 每参考流 | 匹配出勤、实训记录及实际任务或采购计量 |
| `collect_fates` | `batch_fates` | 植物留用、外供产出及实际废弃路线 | 带日期库存、转移及销售记录，以及出库或排水凭据 | 批次及接收方、市场单位等级及实际转移、已售或已供状态、数量、植物生物质及基质含水、土壤污染、留存物料、水分类及路线、期初期末平衡、核实处理 | 从准备、转移至市场交付或废物追踪库存。核实实际数量和时间，区分实际售出、挂牌或教学留用，区分现场循环与外部处理交换。 | Item(s)、kg 及 m3 | 按批次、盘点日期、销售活动或废物交接 | 生产及培育时段、结算或结转与有凭证接收方 | 实际校园、玻璃房和企业场所及接收设施 | 每参考流 | 清单一致性、证实的实际销售或转移及处理凭据 |
| `collect_utilities` | `glasshouse_services` | 玻璃房及学校公用设施和气候 | 表计及合同、实际场所日志和用水平衡 | 场所、表计链、供给和技术、校准、日期和天气、用电工况观察及供热交付、水源及循环、分区和面积、时间、所有用户及生长阶段、排口及排水或储水 | 在场所和相关末端用途对账用量并记录观察到的共有设备及预留。区分供方和使用方控制的设备，按实际库存、处理及基荷匹配水路线。优先采用有凭证直接实测。 | m3、kWh 及服务面积时间 | 按表计时间窗、运行状态及结算期 | 建模时段内实际批次、空闲及教学活动日历 | 独立教室、玻璃房分区及共享供方或业主边界 | 每参考流 | 账单和末端对账、分区及设备状态、实际供热配置及供排水路径 |
| `collect_assets` | `horticulture_assets` | 可归属场地、结构和设备阶段 | 资产或租赁清单、实物描述、运行及退役 | 资产编号、实际构造及材料、控制面积和客户、硬件状态及完整寿命、维护及更换、全体用户及实测预计使用和空闲、权属及实际处置 | 采用技术清单及有凭证的全寿命运行记录或可信预测。对账完整寿命及共享实物驱动量，剔除采购培育、供热或场所服务已建模的阶段。 | 按匹配基准使用 Item(s)、kg、m2 或使用小时 | 按资产或合同变化及清单结算 | 已过及有据预计剩余完整使用寿命 | 实际使用的校园、租用玻璃房及核实接收方设备 | 每参考流 | 实际结构和技术身份、服务记录及用途覆盖和去向 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `derive_pathway_count` | 经核实课程覆盖及完整交付计数 D | 将获准登记、实际开始、已交付模块及必需实践参与、岗位实践出席和考核、退出、中断、转入活动及延期或独立重评对账。必需教育及适用考核已交付且学员实际出席或完成时，一名独立学员仅计一次。转入或获准替代仅在有匹配交付范围及实物边界证据时计入。D 与成绩、获证和植物活动总量无关。 | 经校验的个人课程阶段、岗位实践及考核观察 | 以件计去重后的经核实完整已交付路径 D | `susi-horticulture1`, `cork-horticulture1`, `qqi-5m2586` |
| `close_batch_counts` | 分阶段及交接的活株库存 | 对计量一致的各植物阶段，将期初活株加上有凭证的转入和新进入该阶段的数量，与期末库存、实际售出和其他转出、教学耗用及经核实损失对账。用关联批号编码阶段转换，在转出与转入间仅对账一次。区分种子或种苗单位与达到市场等级的成株。无观察转换时，不跨发芽、分株或更换强制直接件数平衡。实物植物产出独立于负担份额报告。 | 期初、繁育及阶段记录、交接台账及实际下一用途 | 按阶段实测库存、损失及交接量 | `cork-horticulture1`, `cork-plant-sale-2025` |
| `close_physical_supplies` | 栽培基质、用水及残余 | 在相同质量及含水基准下，将入库和期初库存与实际净领用、有据转移、损失及期末库存匹配。区分已安装、留存、回用及废弃量。用水方面，将观察的独立供水和期初储量与期末储量、排水、耗用或蒸发及其他实测或有据去向核对。植株所含水分与回用水一致处理，补充水不乘循环次数。区分无实物耗用和未解决记录。 | 采购、表计、实测库存和基质含水、实际路线及数量凭据 | 对账的物料、用水和物料特定废物量 | `cork-horticulture1`, `qqi-5m2586`, `eu-pef-2021` |
| `allocate_common_pools` | 共享活动及寿命阶段 | 从各实物匹配池扣除独立计量的归属量。将余量乘以合格可归属驱动量在涵盖全体用户的总驱动量中的份额，包括经佐证空闲或余量角色。以完整有效寿命设备时间、覆盖面积时间或验证使用次数中的合格份额分配相关实物资本阶段。质量、件数、供热、电力和用水以原生相容单位保留。时段及全寿命总量分别对账，不将商业数量加入 D。 | 对账的实测量、实物驱动量、库存流及资产阶段凭据 | 实物归属资源量及匹配余量份额 | `cork-horticulture1`, `eu-pef-2021` |
| `normalize_horticultural_plc` | 适用队列交换量及 D | 在完整队列准备、实际教学、岗位实践及终期考核期间，对分别识别的物理相容交换求和。发生且可归属时纳入相关取消、重复工作、退出及空闲或关闭时段资源。采用正常培育与队列时段，记录实际跨期库存转移。以同一经核验的正整数 D 除可归属合格总量。不得用作物批次、获证完成或名额替代。比较前披露部分供给及场所或市场范围不明情况。 | 可归属队列及关联批次量、对账边界及 D | 每条完整 Horticulture 1 路径的实物量 | `cork-horticulture1`, `qqi-5m2586`, `eu-pef-2021` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `verify_route_and_classes` | 课程、入学和交付证据 | 采用实际完整课程及范围明确的岗位实践，并关联特定 PLC 及队列。发布汇总去标识交付参与计数，队列结果分别保留。出现在园艺项目或活动中的学员不得据此假定属于 Horticulture 1。 | 获准供方记录及考核、登记、实际交付和场所日志 |
| `verify_physical_plant_record` | 库存、公用设施及经营者决定 | 披露来源计量、重要组成是否存在及其实际形态或边界。说明实物分配、季节性及未解释批次或公用设施划分。植物展售公告不能证明品种、收据、数量、生产或处置。 | 批次事项、库存流转、表计和实际接收方或用途记录 |
| `confirm_estate_and_commercial` | 共用场所、商业运行及资本品 | 仅核查实际供给设施、独立作物和景观服务及市场数据。记录权属、用户组、阶段覆盖、地域、时段、寿命终止或更换，以及共享归属驱动量敏感性。重大缺失计量作为边界缺口，不能作零值。 | 供方及使用日志、合同和供方表计资料、分配及寿命记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `check_named_plc` | 课程和层级适用性 | 要求核实 Horticulture 1 学校、课程身份和职业 PLC、ISCED 4，以及实际学年交付和适用实习及考核证据。拒绝以 CC35M2586A 可持续食品生产、Horticulture 2、短班、普通中学后非高等教育和高等教育、独立检测考试替代。不从 NFQ 层级推断 ISCED。 | `unsd-cpc-92420`, `ireland-plc-isced4`, `susi-horticulture1`, `cork-horticulture1`, `qqi-5m2586` |
| `reject_invalid_pathway_count` | 队列及功能分母 | 拒绝缺失、零、负数、非整数或非有限的 D，以及无据参与或阶段缺口。拒绝仅按学员登记、已安排实习、获证、接收方长期生产或公开植物展售计数。认定完整交付前应有转移、获准替代凭证和队列对账。 | `cork-horticulture1`, `qqi-5m2586`, `cork-plant-sale-2025` |
| `reject_physical_or_allocation_error` | 植物去向、市场、用水及公用设施负担 | 拒绝未解决库存差异、未区分出售及留存植物、重复交换、未经核实废物去向、无依据联产品抵扣和重大表计或商业边界不明。拒绝超出零至一的份额及不相容、非正或非有限的完整驱动量总和。部分经核实子清单须标识为部分结果。 | `cork-horticulture1`, `cork-plant-sale-2025`, `eu-pef-2021` |
| `check_equivalent_education_and_estate` | 产品使用及可比性 | 仅比较经核实完整职业交付等效、教育计数和实际角色及考核一致，且批次、接收方实践、资源、处置和场所季节归属实质一致的项目。分别披露范围或覆盖差异。每路径清单不能解读为园艺产出或学员成绩。 | `unsd-cpc-92420`, `cork-horticulture1`, `qqi-5m2586` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Cork Tramore Road Horticulture 1 职业教育已交付路径的环境清单 |
| allowed_use | 指定项目中有凭证的队列，模块、实训、考核和校企资源使用等效并识别植物去向 |
| excluded_use | 独立销售植物、无关校企活动、下一层级教育、普通预科或学业成果 |
| required_metadata | SUSI 项目及课程版本、场址及季节、必需作业及考核证据、队列 D、校内及商业去向、资源和废物边界及寿命来源 |
| required_quality_disclosure | 实测及估算数据、来源和实物量覆盖、未知项及实际零值、相关寿命和共享分配敏感性 |
| update_trigger | 项目、植物与季节周期、场所及表计安排、交付模式、接收方参与、处理或市场安排变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-92420` | official_guidance | [联合国统计司，CPC 3.0 解释性说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), 2025 年 6 月，第 502–503 页 | 中学后非高等职业教育及相邻子类 |
| `ireland-plc-isced4` | official_guidance | [爱尔兰教育与青年部，2025 年《教育概览》简报](https://assets.gov.ie/static/documents/f49f8c57/Education_at_a_Glance_OECD_Indicators_2025__Briefing_Note.pdf), PDF 第 18 页，第 11 节，ISCED 编码 | 爱尔兰 PLC 为 ISCED 4，区别于高等教育 Higher Certificate |
| `susi-horticulture1` | official_guidance | [SUSI，Cork College of FET Tramore Road 获准 PLC 课程](https://www.susi.ie/eligibility-criteria/approved-courses/-plc-students-approved-centres-and-courses/cork/cork-college-fet-tramore-road-campus-/), Horticulture 1、Horticulture 2 及可持续食品生产记录 | 准确 CC35M2586 编号及独立 CC35M2586A 路径和 6 级项目 |
| `cork-horticulture1` | official_guidance | [Cork College of FET Tramore Road 校区，Horticulture 1](https://tramoreroadcampus.ie/our-courses/environment-horticulture/horticulture-1-horticulture/), 课程介绍、入学要求、时长、资质、课程内容及特色 | 实际具名项目、供给和受监督岗位实践及实践设施，队列使用须凭记录 |
| `qqi-5m2586` | official_guidance | [爱尔兰质量与资质局，园艺 5M2586 证书规范](https://qsdocs.qqi.ie/sites/docs/AwardsLibraryPdf/5M2586_AwardSpecifications_English.pdf), PDF 第 1–3 页 | NFQ 5 职业资质及适用组件，含必需岗位实践 5N1433 |
| `cork-plant-sale-2025` | official_guidance | [Cork College of FET Tramore Road 校区，第 40 届年度植物展售](https://tramoreroadcampus.ie/tramore-road-campus-40th-annual-plant-sale/), 2025 年 5 月活动公告 | 园艺院系共享展售背景，不提供队列或交易证据 |
| `eu-pef-2021` | official_guidance | [欧盟委员会建议 (EU) 2021/2279，PEF 附件 I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), 第 4.4.3、4.4.4 和 4.5 节，PDF 第 54、59 及 87 页 | 通用运输、附条件资本品相关性及实物分配，无爱尔兰课程系数。 |
