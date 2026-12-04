---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.repair-services-of-garments-and-household-textiles
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 机织棉服装单处开缝车间修补服务

## 1. 范围与适用性

本 PCR 适用于使用车间电动缝纫机闭合顾客所有的旧服装上一条原有双层直线单排缝中的一处连续开口。接缝处两层面料均为 100% 棉机织物。开口由缝线断裂造成，开口处及两端用于搭接固定的面料和缝份均须完好。车间沿原缝线用 301 直线锁式线迹复缝，面线和底线使用相同规格的涤纶短纤缝纫线。对齐两层面料，在两端与完好的原线迹搭接，固定新线迹并剪除松线。将拆下的旧线计为涤纶废线前，应根据服装或部件规格或等效证据确认成分。已证实为其他纤维成分的旧线须单列废物。成分不明的旧线须在废物台账中单独记录。［来源：`patagonia-open-seam`、`coats-thread-measurement`］

按原缝线自然放松状态测量，收件时开口长度须在 10–100 毫米之间，包含两端值。该区间用于限定可合并核算的工单，是模型规定的分组条件，不代表供应商限值、耐用性阈值或实测总体范围。分别记录实际开口长度和复缝长度。排除面料破洞或撕裂、两端搭接处不牢或磨散、多处开口、弹性面料、多排线迹、手工缝合、打补丁、更换部件、家用纺织品以及改动版型或装饰的作业。排除防护服装作业。［直线接缝修补方法来源：`patagonia-open-seam`］

联合国统计司 CPC 3.0 子类 87230 的解释性说明包括旧纺织服装的修理。旧机织棉服装的开缝复缝属于其中一种修理。由于车间、破损和线迹条件更具体，拟采用 `narrower` 关系。CPC 分类结构将投币式洗衣、干洗和其他纺织品清洗分别列入 97110、97120 和 97130，单独熨烫列入 97140。本 PCR 排除这些作业，以及新服装制造、转售和更换服装。组合工单须单列适用的修补作业。［来源：`unsd-cpc3-87230`、`unsd-cpc3-structure`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.repair-services-of-garments-and-household-textiles |
| classification_refs | CPC 3.0 87230（narrower） |
| covered_products | 在车间使用 301 直线锁式线迹，闭合旧机织棉服装两层完好面料之间因缝线断裂形成的单处 10–100 毫米直线接缝开口 |
| excluded_products | 面料损伤、其他接缝类型或材料、多处开口、防护服装、家用纺织品、手工缝合、打补丁、更换部件、装饰或版型改动、清洗、熨烫、制造、转售和更换服装 |
| representative_product | 对顾客所有的旧机织棉衬衫进行一次验收合格的单处直线侧缝车间修补 |
| production_route | 收件和筛查 → 测量和对齐 → 机缝修补和剪线 → 验收并交还原服装 |
| market_state | 向顾客或其授权人交还服装时完成的车间修补服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 通过车间机缝，恢复一件旧机织棉服装上一条原有直线接缝的连续性和对齐状态。 |
| How much | 一次验收合格的修补，对应收件时测得 10–100 毫米的一处原接缝开口。 |
| How well | 检查确认两层面料沿原缝线连续缝合，两端与完好线迹搭接并固定，无缺口、跳针、可见新增面料损伤或变形。 |
| How long or cycle | 从收件到有记录的交还为一个服务周期，包括同一周期内的返工。根据场址记录报告实际历时。交还检查仅确认交还时的状态。 |
| reference_flow_link | accepted_repair |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 机织棉服装单处开缝车间验收合格修补服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 场址和队列观测日期；去标识工单和服装编号；服装符合条件及纤维成分的证据；接缝位置和构造；缝线断裂和收件面料完好检查；开口和复缝长度（毫米）；机缝线迹类型及面线和底线规格；验收检查和交还；返工和失败工单的纳入方式；组合任务拆分及共用电表分配情况；废物去向和覆盖缺口 |

前景数据包须通过可追溯的过程元数据或支持记录报告上述信息。计数对象为一次服务。按平台原生单位 `Item(s)` 导出时保留同一计数。服装始终归顾客所有，保管台账关联收件和归还时的同一件服装。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每张符合条件的原始工单仅计一次有记录的验收和交还。直到工单结案，重复工单和针对原缺陷的返工均关联到原工单。以匹配队列中大于零的验收数归一化。 |
| `seam_lengths` | 收件及缝纫证据 | 长度 | mm | 收件时，沿自然放松的原缝线，测量开口两端最后一个完好线迹之间的距离。记录两端最外侧修补线迹之间的完成长度，包含两端搭接。根据实测样件估算线耗时，另记包括倒缝和重复缝纫在内的累计缝纫长度。 |
| `net_thread_mass` | new_polyester_thread, discarded_polyester_thread | 质量 | kg | 使用去皮质量，或实测线长和批次匹配的线密度（tex）。分别记录留在服装上的新线、废弃或损失的新线、从原接缝拆下的旧线。将无法称量的部分或未确认的纤维成分记录为证据缺口。 |
| `metered_energy` | workshop_electricity | 能量 | kWh | 使用实测电量或通过独立核对的电量总值中可归属的份额。设备运行时间和工位占用时间是活动量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 顾客的旧服装到达车间，存在符合条件的接缝开口，开口处和两端搭接处的机织棉面料完好。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 对符合条件的旧机织棉服装使用电动缝纫机修补单处开缝。 |
| recursive_input_rule | 在组合工单中识别适用的修补任务。规定路线由纳入观测的车间自行实施。外包修补须单独界定供应商的服务范围，每项作业仅可计入一次。 |
| upstream_dataset_requirement | 链接实际电力和新线供应，以及适用的材料投入和进厂物流。记录供应商数据集已纳入的包装。研究扩展至收集边界以外时，按各条核实的接收路线链接废物运输和处理。 |
| disclosure | 说明场址、队列日期及结案跟踪、面料和线材证据、共用电表和库存边界、辅助用电、排除的基础设施及不完整的背景链接。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `intake_to_handoff` | seam_repair | 纳入符合条件的工单收件、检查、标记开口、清除松线、对齐、开机准备、机缝、原工项返工、剪线、最终检查以及交还原服装。纳入车间内可归属的清理。 | patagonia-open-seam |
| `garment_custody` | seam_repair | 按工单和服装编号核对收件与交还。所有权始终归顾客。通过保管记录体现服装的接收和归还。原服装制造、到店前使用、顾客出行或寄送，以及交还后的保养、穿着和报废，均在车间服务边界之外。 | unsd-cpc3-87230 |
| `incremental_inputs` | seam_repair | 纳入实际的新线和可归属的用电、耗材及供货包装。用电包括准备、待机、照明及清理。此运营清单排除固定车间和设备资本品。单独建模时应记录资本品范围。 | ghgp-product-allocation |
| `residual_handover` | seam_repair | 纳入废物现场分类、贮存及移交首个接收方。研究覆盖下游环节时，通过特定供应方链接建立收运和处理模型。逐项跟踪废物。实际作业若有其他投入、其他重要废物流或直接排放，应按已证实的具体流分别列项，披露数量或身份缺口。 | ghgp-product-allocation |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| seam_repair | 车间接缝修补及服装交还 | required | 纳入观测的车间自行处理一处符合条件的开口，并跟踪至工单最终结案 | foreground_production | 每参考流 |

### 过程：车间接缝修补及服装交还（`seam_repair`）

#### 输入

##### 产品流

###### 涤纶短纤缝纫线（`new_polyester_thread`）

面线和底线使用有记录的同一规格。计量正常缝纫、准备、失败尝试和返工用线。新线可由车间或顾客提供。

- 选定流：涤纶短纤缝纫线
- 流属性/单位：质量 / kg
- 数量规则：净耗用线质量，包括留在服装中的新线，以及可归属的剪线、试缝线、断线和拆下的新线。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`coats-thread-measurement`

###### 车间用电（`workshop_electricity`）

计量缝纫专用负荷及有证据支持的剩余辅助负荷份额。根据地区和电压确定实际供电。

- 选定流：车间低压电力
- 流属性/单位：能量 / kWh
- 数量规则：直接计量的可归属电量加上合理分配的剩余共用电量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 钢制缝纫机针（`steel_needle`）

按记录的使用周期分配实际耗用的机针，含可追溯的折损。观测期末仍在使用且可复用的机针保留在库存中。

- 选定流：钢制缝纫机针
- 流属性/单位：质量 / kg
- 数量规则：根据领用、使用周期和核实的针重记录，确定可归属的机针净耗用量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 缝纫线纸板线筒（`paperboard_tube`）

用线供货带有纸板线筒时，按各线筒所取用的缝纫线分配。单独纳入线筒供应前，核查供应商数据集覆盖范围。

- 选定流：缝纫线纸板线筒
- 流属性/单位：质量 / kg
- 数量规则：在领用线材确实带有纸板线筒、且线材供应商清单未包含线筒时，计入可归属的线筒净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### JUKI New Defrix Oil No. 1 缝纫机润滑油（`new_defrix_no1_lubricant`）

用于有记录的设备确实为范围内电动锁式线迹作业领用这一具名润滑油作日常运行的情形。匹配产品收货凭据、标签、设备支持记录及相关使用时段。可用留存库存、退料及已随设备资本计入的初装油另记。

- 选定流：JUKI New Defrix Oil No. 1 缝纫机润滑油
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属具名运行润滑油 kg 除以验收修补数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`juki-lockstitch-lubricant`

#### 输出

##### 产品流

###### 验收合格的接缝修补（`accepted_repair`）

同一件服装通过最终检查并交还顾客或其授权人后，工单方可按完成的服务结案。

- 选定流：机织棉服装单处开缝车间验收合格修补服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`patagonia-open-seam`

##### 废物流

###### 废弃涤纶缝纫线（`discarded_polyester_thread`）

收集剪下的新线、断线、试缝线和拆下的不合格线迹。旧线仅在证实为涤纶且进入同一接收流时计入。场址台账区分来源。已证实为其他纤维成分的旧线应分别列为原子交换。成分不明的旧线按实际流向单独收集和记录，并披露成分缺口。

- 选定流：废弃涤纶缝纫线
- 流属性/单位：质量 / kg
- 数量规则：根据工单收集记录或队列分流平衡确定可归属的废弃涤纶缝纫线净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`coats-thread-measurement`

###### 废弃钢制缝纫机针（`discarded_steel_needle`）

使用单独的利器收集容器。每次弃针记录整针或回收的断片，缺失断片列为差异。

- 选定流：废弃钢制缝纫机针
- 流属性/单位：质量 / kg
- 数量规则：移交相应接收方的报废机针和收回的断片中可归属的净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 废弃缝纫线纸板线筒（`discarded_paperboard_tube`）

实际有废弃线筒时须计入，包括上游缝纫线数据集已覆盖其供应的情况。退回的线筒进入复用台账。

- 选定流：废弃缝纫线纸板线筒
- 流属性/单位：质量 / kg
- 数量规则：依据库存净量和收集记录核对可归属的废弃线筒质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 单独收集的废 JUKI New Defrix Oil No. 1 润滑油（`discarded_defrix_no1_lubricant`）

仅记录有凭据设备运行后独立识别且已实际作为废物移交的废油。保留使用时段、扣皮质量、品级或产品追溯、污染状态及接收去向。混合或无法识别的油按其独立真实身份留存。可再用或暂存油按实际保管状态另记。

- 选定流：单独收集的废 JUKI New Defrix Oil No. 1 润滑油
- 流属性/单位：质量 / kg
- 数量规则：作为废物实际被接收的分流废油可归属净质量除以验收修补数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`juki-lockstitch-lubricant`; `ghgp-product-allocation`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `direct_subdivision` | seam_repair | 直接归属各工单领用、用电及废物。按工单明细和实测活动拆分组合工单中无关的改衣、其他修理和清洗。将准备、重复缝纫、更换、放弃的适用尝试以及相关废物计入同一队列。服装属于顾客交付保管的物品，验收合格的开缝修补是唯一产品输出。 | ghgp-product-allocation |
| `shared_physical_drivers` | workshop_electricity, steel_needle, paperboard_tube | 优先拆分实测电量。对剩余共用设备电量，按各运行模式的记录时长和实测负荷分配。照明单位面积负荷相近且稳定时，按受照面积与占用时间的乘积分配。按机针寿命区间的可比用量分配耗针，按各线筒的用线量分配线筒。各分配因子的分母纳入所有相关使用方，核对实测总量并标记缺乏证据的份额。 | ghgp-product-allocation |
| `residual_treatment` | discarded_polyester_thread, discarded_steel_needle, discarded_paperboard_tube | 核算实际废物收集和处理。此废物输出模型将车间负荷归属修补服务。回收材料或废料销售在本模型中不产生避免生产收益。从服务清单中排除避免新服装制造、服装替换及延长寿命的抵扣。 | ghgp-product-allocation |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

将下列资料留存为场址证据台账。关联正式交换行采集协议前须核实准确的流身份。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| job_ledger | seam_repair | 验收合格服务输出及工单队列归属 | 收件、修补和交还台账 | 去标识工单和服装编号、收件时间、纤维证据、接缝类型、适用的开口及状况、试缝和重复缝纫、实际复缝长度、结案状态、检查人和交还日期 | 在自然放松的接缝上用毫米尺或软尺测量。重新打开的工单归入原服务周期。 | item, mm | 收件时、试缝及重复缝纫时、结案时 | 按收件时间窗口纳入可比工单，跟踪至结案，包含较晚完结的工单。 | 已声明车间和符合条件的收件队列 | 按原服务周期去重。对符合条件但收件后拒接或尝试后放弃的工单保留可归属工作量。范围外工单单列。 | 关联的收件及纤维证据、检查及交还记录 |
| thread_ledger | seam_repair | 新线消耗及废线来源 | 面线和底线库存与试缝台账 | 规格编号、批次、tex、线筒与底线梭芯皮重、期初期末净库存、领用、退回、补线及库存调拨、工单耗线、废线来源，分开记录累计缝纫长度和线头、试缝用线、断线等额外用线 | 秤的分辨率不足时，从设备设置、缝线、针距和面料层匹配的代表性缝制样件中分别拆出并测量面线和底线。 | kg, m, tex | 库存变动及检查时，必要时开展匹配样件测量 | 覆盖所有纳入的修补尝试及相关准备。 | 已声明车间及匹配的设备设置、缝线、针距和面料层 | 边界内梭芯绕线作为库存转移。 | 将样件估算线耗与后续库存检查核对。 |
| power_ledger | seam_repair | 设备及车间辅助用电 | 电表及作业台账 | 电表、线路边界、分时段读数、设备各模式负荷与运行时间，在适用时记录受照工位面积和占用时间，以及所有共用电的使用方和实际电源 | 记录直接计量和共用负荷的分时段读数及相应的作业观测。 | kWh | 按队列相关作业所在的计量时段 | 覆盖队列实际作业时段，包括后续返工。 | 已声明的车间线路及各共用负荷的全部使用方 | 从总表覆盖的共用电量中扣除已直接计量电量。 | 核实计量，并核对各计量时段已分配和排除的活动。 |
| supply_ledger | seam_repair | 耗材及供货包装 | 缝纫针和线筒库存台账 | 针材、领用、报废、使用周期、实测质量、相关工项用量份额、线筒材质和质量、各筒用线量及供应商清单覆盖情况 | 跟踪缝纫针领用及报废，测量缝纫针和线筒质量，按筒记录用线量。 如范围内作业实际领用具名缝纫机润滑油，记录实际产品、称领量或匹配密度、设备标识、支持时段、油槽及库房可用库存、退料、共用方和关联供应覆盖情况。核实可归属于本队列的份额。 | kg | 缝纫针领用及报废时，以及按筒记录用线量时 | 队列涉及的缝纫针记录使用周期和实际线筒使用，包括库存结转 | 已声明的车间库存及其使用方 | 分配耗用时纳入共用库存的所有使用方。 | 核实皮重、结转库存和线筒供应覆盖情况。 |
| waste_ledger | seam_repair | 废物产生及移交 | 分流、库存及接收台账 | 分别记录新线和旧线、纤维证据，分流记录利器和纸板，留存皮重、净重、期初期末库存、接收凭证、移交、退回和处理去向 | 按物流分开收集，记录净重和交接变动。 对独立识别的润滑油残余物记录扣皮净量、暂存、退回或废物实际接收，以及污染状态、分类依据与首个接收方。范围内清理记录将擦拭材料或绒屑等截留物与具有独立证据及有据接收环境介质的直接释放区分开。 | kg | 库存检查及记录接收、移交和退回时 | 考虑延伸至交还服装之后的收集时段。 | 已声明的车间废物流及其接收方 | 通过直接分流或实测份额确定队列贡献。 | 以接收凭证核对库存和移交。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_completed_repairs` | 所有清单行 | 将各匹配且可归属的交换总量除以大于零的最终验收合格且已交还服装的去重修补数。纳入始终未形成验收合格输出的适用工单的收件和尝试负荷。未结工单或未匹配记录妨碍结案时，报告覆盖不完整。仅归一化一次。 | job_ledger, 匹配的交换记录 | 每参考流的交换量 | ghgp-product-allocation |
| `thread_method` | new_polyester_thread, discarded_polyester_thread | 优先使用队列实测净重。采用匹配样件时，拆出的面线和底线长度分别除以样件线迹长度，得到各自比值。将两项比值分别应用于相应的累计缝纫长度，再加计样件未涵盖的实测非缝纫用线。线长由米换算为千克时乘以对应批次的 tex 值后除以 1,000,000。以留在所有服装上的新线、废弃新线和有记录的损失核对新线消耗，拆出的原缝线单独记录。公开资料的示例线耗比和损耗百分比不能替代场址实测。 | thread_ledger, job_ledger, waste_ledger | 归一化前匹配的新线及废线总质量（kg） | coats-thread-measurement |
| `power_reconciliation` | workshop_electricity | 对各共用计量时段，将剩余共用电量乘以队列在此共用负荷服务的所有使用方（包括范围外工单）中基于物理关系的驱动值份额，再加上直接归属该队列的电量。汇总适用时段的电量并仅归一化一次。记录无法解释的差额。如果分配份额显著，使用有证据支持的其他物理驱动因子进行敏感性检验。 | power_ledger, job_ledger | 归一化前的匹配队列电量（kWh） | ghgp-product-allocation |
| `reconcile_operating_lubricant` | new_defrix_no1_lubricant, discarded_defrix_no1_lubricant | 对同一核算时段内各设备或已核实的共用池，以期初可用油量加有据投入，与期末可用油量、未用退料、转往其他共用池的量及实际运行耗用核对。核实有据的运行平衡，未解释差异单独保留。区分已在其他情形计入的设备初装量、在同一库存内周转的回收油和仅计一次的供应方覆盖量。专用耗用直接归属。共用设备按覆盖时段内所有使用方的实测致因指标归属匹配供应，运行条件相容时可用实测机缝活动量。单独保留实测首次废弃转出量及实际接收方，以及暂存或退回量。库存差额、表面残留或绒屑不能单独证明排放量。披露平衡或去向证据缺口。 | supply_ledger；waste_ledger；job_ledger；匹配的润滑油库存、实际设备使用驱动量及接收凭据 | 归一化前的可归属润滑油投入及实测废弃质量，单位 kg | juki-lockstitch-lubricant; ghgp-product-allocation |
| `waste_stock_balance` | discarded_polyester_thread, discarded_steel_needle, discarded_paperboard_tube, discarded_defrix_no1_lubricant | 对每个实际物流，以转出量加期末库存减期初库存核对队列产生量，并按有记录的退回、流程内部转移和非队列流入作调整。同一材料仅计一次。按实测贡献分配共用废物，分别披露去向未知和质量未知。 | waste_ledger, supply_ledger, job_ledger | 归一化前按物流列示的匹配队列废物质量（kg） | ghgp-product-allocation |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligible | accepted_repair | 保持从收件材料及缺陷、对齐、目视和轻柔操作检查到有记录交还的场址记录。报告队列开口长度分布，并在可知时报告服装类别及织物克重分布。对存在实质差异的组别分别核算。 | job_ledger、收件照片或等效记录、材料标签或规格及签字或电子确认验收 |
| dq_measurement | seam_repair | 记录抽样方式、仪器分辨率和校准、测量不确定性及各分配驱动因子的实际代表性。披露材料、用电、返工和废物中无法给出定量范围的项目。低于检测限或缺少记录时，须明确评价覆盖情况。仅在有证据表明该交换确实未发生时填零。 | 队列记录、仪表检查、供应商规格、校准记录和废物接收凭证 |
| dq_providers | seam_repair | 声称数据集覆盖完整前，须核实各原子流身份、供应方范围和去向链接。标明缺失的身份、供应方、计量数据以及成分未知的旧线。 | 供应方数据、废物交接和身份记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_scope_and_output` | accepted_repair | 核查一处符合条件的原有直线接缝开口、收件时 10–100 毫米实测长度、两层棉质面料完好、规定机缝路线、两端完好搭接、线迹连续固定且无可见变形，以及交还同一件服装。每参考流的服务输出须恰为 1 item。 | unsd-cpc3-87230; patagonia-open-seam |
| `validate_cohort_and_energy` | seam_repair | 将修补尝试、符合条件但仅收件的工单及返工归入收件队列，对验收数去重，要求已结案队列的分母大于零，并核对所有相关电量及库存时段的覆盖范围。发现重复计电或遗漏同一共用资源的其他使用方即判定该项不通过。 | ghgp-product-allocation |
| `validate_thread_and_residuals` | seam_repair | 核对留存和废弃线量，单列成分未知的旧线，检查 tex 换算和实际包装覆盖范围，按流向核对废物接收凭证或披露缺口。检查新线质量未重复计入，也未扣除拆下的旧线。 | coats-thread-measurement; ghgp-product-allocation |
| `validate_actual_machine_support` | 缝纫机运行支持耗材及有据去向 | 在填写用量前核实实际设备、润滑油身份、使用时段及涵盖所有使用方的核对分摊。任何单独废弃量应核实实际接收，区分供应方已涵盖的运行、维护库存和任何有独立依据的直接释放。保留量值或接收路径缺口。 | juki-lockstitch-lubricant; ghgp-product-allocation |
| `validate_claims` | seam_repair | 存在数量、身份、供应方或处理去向缺口时，应报告覆盖不完整及其对数据复用的影响。验收检查仅证明交还时的状态。耐用性或避免生产量须另行开展有证据支持的研究。 | patagonia-open-seam; ghgp-product-allocation |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 代表已声明车间及匹配修补队列的前景单元过程 |
| downstream_use | 缺陷、修补路线及验收要求均匹配时，可作为服装维护情景的服务投入，修补频率在相应研究中另行举证。 |
| allowed_use | 对场址和时段特定的单处开缝验收合格修补清单，使用匹配的供应方并说明局限 |
| excluded_use | CPC 87230 全部服务的平均值、耐用性或寿命保证、服装足迹、可修复性评分、新服装替代值或避免环境影响声明 |
| required_metadata | 参考流限定信息、验收和尝试工单数、观测及结案日期、缝线成分和计量方法、电力供应和分配、供应及接收边界、局限及缺口 |
| required_quality_disclosure | 收件开口长度区间及实测分布、队列覆盖及失败情况、抽样及仪器精度、物理分配敏感性、缺失身份、无依据给出定量范围的项目及未知去向 |
| update_trigger | 适用区间、服装或接缝类型、缝线或线迹配置、作业量或工单组合、共用电量驱动因子、供应或处理变化，或新增影响数量或覆盖情况的证据 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87230 | official_guidance | 联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日，第 470 页，子类 87230。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 旧纺织服装修理的纳入依据和采用较窄分类关系的依据 |
| unsd-cpc3-structure | dataset | 联合国统计司《CPC 3.0 分类结构》，2025 年 6 月 30 日。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Structure_30Jun2025.csv | 官方叶级条目及单列的洗衣、清洗和熨烫子类 |
| patagonia-open-seam | handbook | Patagonia 和 iFixit，Brittany McCrigler，《How to Repair a Torn Seam in your Patagonia Clothing》，指南 19464，步骤 1–9。https://documents.cdn.ifixit.com/pdf/ifixit/guide_19464_en.pdf | 沿原直线缝机缝、搭接、固定和检查线迹的原始操作指南 |
| coats-thread-measurement | method_factor | Coats 集团《Thread Consumption Guide》，2026 年 11 月 29 日查阅。https://www.coats.com/en/info-hub/thread-consumption-guide/ | 301 锁式线迹、线耗实测方法和线耗与面料厚度、针迹密度及面料层数的关系 |
| ghgp-product-allocation | standard | 世界资源研究所及世界可持续发展工商理事会《Product Life Cycle Accounting and Reporting Standard》，第 9 章，2026 年 11 月 29 日查阅。https://ghgprotocol.org/product-standard | 过程细分及依据因果物理关系进行分配。本前景模型的方法依据。 |
| juki-lockstitch-lubricant | handbook | [JUKI DDL-8700-7 使用说明书，技术参数，PDF 第 43 页](https://juki.com/pub/media/wysiwyg/products/DDL-8700-7_SC920C_M92_manual.pdf#page=43) | 识别 JUKI New Defrix Oil No. 1 为相容设备的一种指定润滑油。采用时依据车间的实际使用凭证。 |
