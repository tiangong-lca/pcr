---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-other-goods-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 常规自行车内胎更换式扎胎车间修理服务

## 1. 范围与适用性

本规则适用于一辆客户所有且已投入使用的非机动自行车。其已安装的内胎有一处经确认的扎孔，车间按单独可识别的收费工项更换相容的内胎，保留原外胎和车轮，在整车上检查修复的车轮后，将原自行车交还客户。车间临时保管自行车，所有权仍归客户。分析单位为经客户验收的修理服务。

CPC 3.0 解释性说明第 471 页明确将自行车修理纳入 87290。本方法覆盖该子类中的一部分。REI 提供收费扎胎修理，并说明在购买服务时安装内胎。Rugeley Bicycle Repairs 将更换内胎的扎胎修理单列为车间工项。这些报价说明车间单列销售实物修理服务，也可在作业中供应内胎。车间验收、资源用量和残余物去向须由研究场址的记录支持。

本规则排除单独销售零件、无法关联已验收整车修理的拆下车轮或外胎上的作业、单纯补气、仅补内胎、无内胎作业或改装、例行保养、无关维修、性能升级、机动自行车及电气故障排查。受托从车架起组装全新自行车的收费服务属于 CPC 3.0 88827 的制造服务。正常骑行、租赁、客户往返和车辆后续报废均在本服务边界之外。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-other-goods-n-e-c |
| classification_refs | CPC 3.0 87290（较窄范围） |
| covered_products | 一辆常规自行车发生一处经确认的内胎扎孔后，在车间通过更换相容内胎恢复功能、经客户验收并交还原车的服务 |
| excluded_products | 单独销售零件、无法匹配整车的车轮或外胎作业、仅补胎、正常骑行、电动自行车、无关修理与升级、全新制造或组装 |
| representative_product | 为一辆身份可识别且归客户所有的非机动通勤自行车更换被扎破的后轮内胎，并完成验收的车间修理 |
| production_route | 识别自行车并办理进场，确认内胎扎孔 → 更换内胎并复原车轮组件 → 记录台架检查通过 → 客户验收并接收原车 |
| market_state | 已收费并完成实物修理，具有检查和交车凭证 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 做什么 | 在确认一处内胎扎孔后，通过安装相容的替换内胎恢复一辆既有常规自行车的功能 |
| 做多少 | 一辆身份可识别的自行车的一项已验收修理 |
| 做到什么程度 | 核实替换内胎的尺寸和气门嘴与原外胎及轮辋相容，保压及胎唇就位符合要求，车轮装配牢固且可自由转动。若受影响车轮的制动器在作业中受扰动，检查其功能。记录通过准则、结果和客户验收。 |
| 持续时间或周期 | 由车间进场至首次有记录的常规台架检查通过、客户验收并接收原车为一个修理事件。另行跟踪各项归属残余物的首次有据交接或未确认的保管状态。 |
| reference_flow_link | `accepted_repair` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的自行车内胎更换式扎胎车间修理服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 原始修理事件与匿名自行车标识; 车间与观测期; 受影响车轮、外胎及轮辋尺寸; 扎孔确认; 替换内胎货号或等效标识; 有据的替换内胎尺寸、气门嘴及材质; 零件供给方和所有权; 检查准则; 最终胎压和检查结果; 客户验收及原车交还; 手动或动力充气; 归属返工及其结果; 拆下内胎的保管和共有资源的计量或分摊基准 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_accepted` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 根据车间和交车关联记录，每辆自行车的原始修理事件验收一次。对同一未解决故障的重复工单、检查或到店作业归入原事件。若同一故障复修证明此前验收无效，则重开原事件，并在首次有效检查通过后仅计一次已验收交车。后续新发生的独立扎孔另列事件。 |
| `tube_basis` | replacement_tube, discarded_tube | 质量 | kg | 保留零件件数用于核对。相容的供应数据集以质量为基准时，使用同零件、同配置的实测净质量换算，包含气门嘴并排除包装。按废弃内胎的实际状态和材质记录其质量。不得以替换内胎的规格推算旧内胎质量。 |
| `electricity_basis` | workshop_electricity | 能量 | kWh | 使用直接计量用电或已核对的共用表计中可归属的用电份额。若相连的供应数据使用 MJ，按 1 kWh = 3.6 MJ 换算。手动泵活动记录用于证明充气路线。活动时长或泵压次数本身不能计量能量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 车间收到一辆身份可识别、归客户所有的既有常规自行车，相关车轮及有内胎外胎齐全，已装内胎存在经确认的扎孔 |
| starting_condition_role | foreground_start |
| product_classification_scope | 通过更换相容内胎修复一处内胎扎孔、经客户验收后交还同一辆常规自行车的收费车间修理 |
| recursive_input_rule | 将收到的自行车及其既有零件记入保管与状态台账。若有独立供应的维修工序，按照已声明的作业和交接节点单独记录，排除该工序在本车间清单中的重复计量。替换用品关联对应的实际零件生产数据集。 |
| upstream_dataset_requirement | 按适用的地域和时期匹配替换内胎及单独供应的材料生产、电网电力及实际外供压缩空气。残余物的后续运输和处理与场内分类、暂存分别关联。 |
| disclosure | 记录工单组、进场和交付证据、保留的自行车及车轮、实际供应和耗用的零件、电表或手动充气证据、残余物首次交接及去向或待确认的保管状态，以及重要覆盖缺口。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `repair_gate` | puncture_repair | 纳入受控进场、工项确认、内胎更换及归属调整、常规台架检查、交车和归属清理。记录适用的外胎及轮辋气压限值、车间用于判断保压是否合格的准则和客户验收前的检查结果。工项中暂时拆下的车轮须持续关联原车。 | rei-bike-shop; rugeley-workshop; schwalbe-tire-fitting |
| `separate_services` | puncture_repair | 将收费实物修理与零售、组合保养、无法匹配整车的车轮作业、升级、电动自行车与电气作业、受托组装新自行车区分。既有自行车过去的制造与使用、客户往返和交车后的正常骑行均在车间边界之外。 | unsd-cpc3-bicycle-services; rei-bike-shop; rugeley-workshop |
| `parts_ownership` | replacement_tube | 将工项实际耗用的每条替换内胎计入，包括客户提供或未单独收费的内胎。记录其来源和供应关联。未使用而退回的内胎仍属于库存或由客户保管，须从耗用分子中扣除。保留的自行车和拆下的原内胎的历史生产在本维修边界之外。 | rei-bike-shop; rugeley-workshop; ghgp-product-standard |
| `workshop_resources` | workshop_electricity, supplied_air | 纳入可归属的车间运行，包括场内压缩空气用电和能建立因果分配依据的共用工位负荷。记录手动充气活动作为证据。固定建筑和工具制造作为资本品排除在运行清单之外，并披露这一排除项。对场址观测到的其他重要交换分别列项，并提供其数量及证据。 | ghgp-product-standard |
| `residual_boundary` | discarded_tube, discarded_carton | 按有据去向追踪残余物自拆下或拆包至首次核实的交接，含现场分类及暂存。旧内胎交还车主时记录保管交接，后续去向须有单独证据方可确认。车间留存的废物须记录废物流和接收方，并单独关联已获证实的运输和处理。核对仍在暂存的残余物，并披露未核实的后续去向。 | ghgp-product-standard |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| puncture_repair | 车间更换内胎及交车 | required | 一辆身份可核实的自行车存在一处经确认的内胎扎孔，且有修理验收证据 | foreground_production | 每参考流 |

### 过程：车间更换内胎及交车（`puncture_repair`）

#### 输入

##### 产品流

###### 替换用自行车内胎（`replacement_tube`）

记录车间库存或客户提供的实际相容零件。零件规格、来源或材料等级会改变供应关联时，分别记录。

- 选定流：替换用自行车内胎
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：按零件类别记录实际净耗用件数，包括归属返工或失败尝试耗用的内胎。需关联以质量为基准的供给数据时，另记录零件实测净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`rei-bike-shop`; `rugeley-workshop`; `schwalbe-tube`

###### 车间电网电力（`workshop_electricity`）

记录用于本工项动力充气及归属辅助负荷的电网电力，注明适用的供电电压和电网区域。单凭采用手动泵不足以证明工位没有用电。

- 选定流：低压电网电力
- 流属性/单位：能量 / kWh
- 数量规则：直接计量可归属的用电，并对剩余共用表计总量中有依据的份额只分摊一次。若无可归属的电网电力，须有证据说明。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard`

###### 外部供应的压缩空气（`supplied_air`）

仅在外部供应方的压缩空气跨入车间边界时记录此交换。将手动充气或场内制备压缩空气记入设备和活动台账。场内压缩空气制备的运行投入须纳入。

- 选定流：压缩空气
- 流属性/单位：体积 / m3
- 数量规则：使用有记录的供给或计量体积中的归属量，并采用与供应记录相同的参照温度和压力。保留供给连接和归属依据。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 已验收的自行车内胎更换式扎胎车间修理服务（`accepted_repair`）

在常规台架检查通过后，由客户验收并有据接收原车，以此结清原收费修理事件。

- 选定流：已验收的自行车内胎更换式扎胎车间修理服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`rei-bike-shop`; `rugeley-workshop`

##### 废物流

###### 废弃自行车内胎（`discarded_tube`）

记录由车间留存并废弃的内胎。有证据支持归入同一废物流时可包括失败的替换内胎。保管台账须区分拆下的原内胎和失败的替换内胎。材质或后续处理路线不相容时，分流后再关联接收方。

- 选定流：废弃自行车内胎
- 流属性/单位：质量 / kg
- 数量规则：对废弃内胎直接净称重，或使用同类型和状态的具代表性实测净质量乘以观测到的废弃件数。退还客户和未使用退库须分别追踪。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard`

###### 废弃内胎纸板盒（`discarded_carton`）

车间丢弃归属工项所用内胎的纸板盒时，单独记录该包装废物流。核对上游内胎数据集是否已计入来料包装生产。

- 选定流：废弃内胎纸板盒
- 流属性/单位：质量 / kg
- 数量规则：计入匹配工单的已废弃纸板盒净质量。批次称重时，保留实际数量和代表性实测质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `direct_job_assignment` | puncture_repair, accepted_repair | 将直接耗用的内胎、工位活动及残余物归入原始修理事件。先依据工单分项、日志或电表拆分组合工项，再分摊共用负荷。归属工单组的合格范围内失败尝试及返工计入负荷，不新增服务件数。披露因超出声明路线而排除的尝试。 | ghgp-product-standard |
| `shared_electrical_loads` | workshop_electricity | 优先使用专用电表读数。对共用余量，采用由同一表计期间覆盖全部使用者的记录支持的因果驱动量。例如采用实测空压机负荷与运行时间，或对已确认为稳定负荷的工位照明按工位占用时间分摊。记录纳入的服务、比例、与总表读数的闭合和不确定性。将无法确认的份额标记为不完整。 | ghgp-product-standard |
| `waste_without_credit` | discarded_tube, discarded_carton | 将服务运行负荷归入修理。保留的自行车和退还车主的旧内胎作为保管记录。本画像将废弃内胎及纸板盒作为实体废物流。仅有回收方收货或废料收入不足以认定存在共产品，也不足以支持避免生产抵扣。另行定义的回收系统须按其自身边界评估。 | ghgp-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

本表的独立采集协议规定场址清单所需证据。交换层面的正式关联须有经过核实的天工流标识。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_episode | puncture_repair | accepted_repair | repair_order | 原始事件及匿名自行车标识；所有权及进场时间；受影响车轮和扎孔证据；相关到店作业、工单分项和收费状态；检查条件及结果；客户验收与原车交还 | 关联进场、技师台架检查与交车记录。记录含单位的目标压力和实测胎压、保压检查间隔或有据的车间方法、胎唇就位、车轮装配与转动，以及必要时受影响制动器的检查。关联相关尝试，并将工单归为已验收、失败、排除或未结。 | item | 每个事件及相关到店作业 | 声明的车间工单组及结案截止日，含相关前期尝试日期 | 同一组车间场址、修理路线和研究分层 | 每参考流 | 去重工单台账、检查单、范围凭证及签字或电子验收记录 |
| cp_tube | puncture_repair | replacement_tube | part_issue | 事件；货号或等效标识、可获批次、材质、尺寸和气门嘴；来源及所有权；领用、安装、返工耗用或未使用退回件数；必要时的不含包装净质量 | 将库存领用或客户交付与安装及返工关联。对未安装领用件，核对其未使用退回、废弃或有据的其他差异。按质量关联供应时，使用经检查的秤称量实际规格有代表性的不含包装零件。 | item；按质量关联供应时用 kg | 每次领用及其去向记录；质量按实测规格记录 | 与 cp_episode 相同的事件及相关尝试 | 实际内胎供给及已记录的领用点 | 每参考流 | 工单、库存或客户交付记录、适配证据及适用称重记录 |
| cp_inflation | puncture_repair | workshop_electricity; supplied_air | meter_and_activity_record | 事件和充气设备标识；手动或动力路线、观测活动及运行时间；电路及计量区间；直接用量、共用量、各使用者的驱动量合计和电网区域；适用时的外供空气、计量体积及参照条件 | 逐事件记录充气方式。按计量期间核对直接或共用用电，含归属工位负荷。外供空气量使用与归属体积匹配的供应记录或流量计记录。使用手动泵时，记录观测活动，不将次数或时间换算为能量。 | 用电为 kWh；外供压缩空气为 m3；手动活动为分钟或泵压次数 | 每项工单或返工和每段计量期间 | 同一工单组及覆盖全部相关活动日期的匹配表计读数 | 声明的车间、设备及表计边界 | 每参考流 | 表计记录、仪器检查、活动日志、外供记录及分摊闭合记录 |
| cp_residual | puncture_repair | discarded_tube; discarded_carton | residual_custody | 事件或匹配的废物批次；零件及材质；原内胎或失败的替换件；净称重质量和件数；客户退还、暂存、接收方、交接日期和已知的接收处理方式；期初期末库存 | 追踪原内胎及每条耗用后失败的替换内胎的有据去向。归属废物流扣除容器自重称量，或按实际废物流的观测件数与代表性实测净质量记录。接收凭证关联到批次，区分已核实的车主收回、车间废物和待确认的去向。 | kg；内胎件数核对用 item | 每次拆下或废弃以及首次交接；每段库存核对期间 | 同一组修理事件及声明的残余物跟踪截止日 | 车间与已识别的首次接收方 | 每参考流 | 工单去向记录、客户确认、衡器检查、库存凭证及接收记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_cohort` | 所有清单行 | 以声明的工单组内去重后已验收的原始自行车修理件数 J 为正数分母。将同组各项归属交换总量除以 J 一次。纳入相关重复尝试及其他符合范围的失败尝试的负荷。未结工单的件数和负荷应单列至结案，或披露工单组不完整。 | cp_episode; 匹配的各交换台账 | 每项已验收修理的各交换数量 | ghgp-product-standard |
| `reconcile_tube_issue` | replacement_tube | 按零件规格从实际领用件数中扣除有据的未使用退回，将所得件数与最终安装及尝试中耗用的件数核对。按质量关联供应时，以已核对件数乘以同规格内胎的实测单条净质量（kg）。同时计入车间和客户供给的实际领用。 | cp_tube; cp_episode | 同一参考基准上按零件和来源列示的替换内胎净耗用 | rei-bike-shop; rugeley-workshop; schwalbe-tube |
| `metered_resource_total` | workshop_electricity, supplied_air | 将直接计量的工项用电与各共用余量乘以实测工单组驱动量份额的结果相加。计算共用余量前扣除表计内已直接归属的所有负荷，并对全部使用者的份额进行闭合核对。按实测场址参照条件合计外供压缩空气，避免与场内压缩重复计量。进行一次工单组归一化。 | cp_inflation; cp_episode | 每项已验收修理的 kWh 及单列的适用压缩空气 m3 | ghgp-product-standard |
| `reconcile_residuals` | discarded_tube, discarded_carton | 对每一车间废物流，以有据的净转出量加期末库存、减期初库存及外部场址转入量，核对该期间的废物产生量。对于共用废物流，按实测单件或批次贡献确定本工单组占已核对产生量的份额。在保管台账中单列退还客户的残余物，并标识未核实的暂存或后续去向。进行一次工单组归一化。 | cp_residual; cp_tube; cp_episode | 每项已验收修理按有据废物流及去向列示的净质量 kg | ghgp-product-standard |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | cp_episode | 每项计数的修理均关联同一辆自行车、原始扎孔事件、相容的替换件、有据的台架检查通过和客户交车验收。单独保留失败和范围外工单。 | 匿名工单关联、台架检查单、验收记录及纳入清单 |
| dq_parts | cp_tube | 按来源及规格匹配领用、消耗及退回零件。如需质量换算，记录实测净质量样本及其对同一零件的代表性。 | 零件票据或保管台账、制造商适配信息及适用的净称重记录 |
| dq_energy | cp_inflation | 分别追踪手动和动力路线。记录表计覆盖范围、共用负荷因果驱动量和平衡闭合。未知负荷作为数据缺口。 | 设备日志、表计期间、驱动量观测、计算和闭合证据 |
| dq_residual | cp_residual | 区别原内胎与失败的替换内胎，并区分返还和废弃。保留净称重、首次交接或库存状态及路线证据。资料缺失不能证明回收或处置。 | 工单关联的去向、核实的转移或客户接收记录及库存核对 |
| dq_quantitative_limits | 所有清单行 | 采集实际车间的零件质量、用电、压缩空气和残余物数据。公开工项及技术适配信息仅用于确定范围或相容性。场址用量与代表性数量范围需要相匹配的实测证据。 | 来源适用性说明、实测分子与分母记录、不确定性及缺口台账 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_reference_case` | accepted_repair | 检查原始事件、受影响车轮、确认的内胎扎孔、安装零件、台架检查通过及验收均关联同一辆自行车。标记重复事件、仅修理拆下车轮的工项、全新组装、升级或其他排除的修理路线。 | unsd-cpc3-bicycle-services; rei-bike-shop; rugeley-workshop; schwalbe-tire-fitting |
| `validate_matching_cohort` | puncture_repair | 核对 J 为正数，并与各分子含相关尝试的场址、期间及范围匹配。确认每项已验收工项最终安装一条相容内胎，并使用原始事件和零件台账调查净领用或废弃件数的差异。 | ghgp-product-standard |
| `validate_resources` | workshop_electricity, supplied_air | 核实实际充气方式与共用负荷。检查相容的电力供给、共用余量闭合、外供压缩空气的边界及参照条件。区分有据的无用量状态和证据缺失。 | ghgp-product-standard |
| `validate_custody` | discarded_tube, discarded_carton | 核实原内胎有一个有据去向或明确标示保管状态待确认。检查归属的车间废物、客户退还物和已关联接收方的物流，防止遗漏或重复计量。核对下游供应数据是否与实际材质及路线匹配。 | ghgp-product-standard |
| `validate_profile_limits` | puncture_repair | 报告已执行检查、数据覆盖范围、尚未确认的流标识及缺失的场址证据。服务计数、重要流归属或重要残余物去向不完整时须披露，并限制下游使用。 | ghgp-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 作为限定范围内的自行车维护清单的服务模块，单独关联实际零件、能源供应及任何纳入的下游处理 |
| allowed_use | 参考基准和服务交接节点相同的声明常规自行车工单组内可比的车间更换内胎工项 |
| excluded_use | 整车生产或使用、单独销售零件、车辆寿命延长或避免生产抵扣、其他修理方式及未经核实的回收声明 |
| required_metadata | 车间地域和期间、纳入的自行车和车轮配置、检查准则及交接节点、J 和相关尝试、实际零件所有权和规格、能源及外供空气的计量依据、残余物去向和背景关联 |
| required_quality_disclosure | 说明观测覆盖和不确定性、尚未核实的流标识和供应方、未闭合的表计或保管份额、排除工项及资本品边界。商业服务实例不能提供可转用的代表性内胎质量、用电或废物范围。 |
| update_trigger | 自行车范围、内胎供给和材质、动力充气的使用、台架验收准则、分配依据或残余物去向发生重要变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-bicycle-services | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 471 和 484 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 87290 明确包括自行车修理，以及 88827 单列自行车制造服务 |
| rei-bike-shop | handbook | [REI Co-op 自行车车间服务](https://www.rei.com/stores/bike-shop)及 [Salsa Stormchaser 页面所载服务条款](https://www.rei.com/product/199800/salsa-stormchaser-single-speed-bike) | 区分收费扎胎修理及随该服务安装的内胎 |
| rugeley-workshop | handbook | [Rugeley Bicycle Repairs 维修服务的单项工种](https://rugeleybicyclerepairs.co.uk/service-options) | 单列收费的更换内胎式扎胎修理，与其他工项及单独零件安装区分 |
| schwalbe-tire-fitting | handbook | [Schwalbe 自行车轮胎安装技术资料](https://www.schwalbe.com/en/technology-faq/mounting/) | 相容车轮配置的胎唇就位和制造商气压限制的技术依据 |
| schwalbe-tube | handbook | [Schwalbe 自行车内胎技术资料](https://www.schwalbe.com/en/technology-faq/tube/) | 零件台账须区分内胎结构、气门嘴和适配性 |
| ghgp-product-standard | standard | [温室气体核算体系，产品生命周期核算与报告标准，第 8–9 章](https://ghgprotocol.org/product-standard) | 适用于车间边界的原始活动记录、数据质量、过程细分和分配原则 |
