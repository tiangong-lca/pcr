---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.repair-services-of-footwear-and-leather-goods
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 成对皮靴车间外底更换服务

## 1. 范围与适用性

本方法适用于在车间有偿更换顾客所有的一双已识别、左右匹配的非防护旧皮靴的两个磨损外底。收件时，确认左右靴原属同一双，鞋款和构造支持更换外底，并确认原皮革鞋帮及外底支撑结构完好到足以保留。取得顾客授权，按商定的兼容规格更换两个外底。纳入拆除旧外底、准备保留的接合面、试配和固定、必要的修边、检查以及首次验收合格并有记录地交还两只原靴。Danner 和 Red Wing 的资料说明了车间受理、服务选项、维修资格和退还流程。其组合服务可包含本方法范围以外的项目。［来源：`danner-resole-service`、`danner-work-order`、`red-wing-repair-form`］

采用工单所记载、与靴体构造及替换件相匹配的固定方式。对照同一靴体构造、原外底与新外底材质及结构、外底尺码区间和固定路线的工单，例如胶粘、缝合或两者结合。以实际规格、工单或等效记录确认外底类型、左右适配及供货身份。实质不同的工单应分层。对未经授权的改动和另有工单明细且可单独计量的选做项目分别记录。若更换外底必须与较大范围的翻修同时实施，且无法拆分，则将该工单排除在可比范围之外。本方法不设通用胶粘配方、设备设置或验收公差。［来源：`danner-resole-service`、`danner-work-order`、`red-wing-repair-form`］

CPC 3.0 的 87210 说明将专业鞋类修理与行李箱、手提包修理列入同一子类。更换原有旧靴的磨损部件属于鞋类修理。限定为符合条件的成对皮靴车间有偿换底，支持 `narrower` 关系。排除行李箱等其他皮具、单靴维修、单独换跟或局部补底、独立养护、全面翻修以及以取得防护鞋资格为目的的作业。新鞋制造属于其他路线，其中包括 88233 所涵盖的有偿代工组装。排除翻新商品转售、用全新或其他一双鞋靴替换，以及交还后的使用、养护及最终处置。［来源：`unsd-cpc3-87210`、`danner-resole-service`、`red-wing-repair-form`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.repair-services-of-footwear-and-leather-goods |
| classification_refs | CPC 3.0 87210（narrower） |
| covered_products | 在车间有偿更换顾客所有且符合条件的一双已识别、左右匹配的原有非防护皮靴的两个磨损外底，并完成验收交还 |
| excluded_products | 独立检查或养护、单独换跟、外底局部维修、单靴维修、较大范围的翻修、防护鞋认证、新鞋制造、换成其他一双鞋靴、二手销售及交还后使用 |
| representative_product | 为一双原有非防护旧皮靴安装兼容的模压橡胶外底并验收合格的车间服务 |
| production_route | 确认一双原靴并筛查 → 授权更换两个外底 → 拆除及准备 → 试配及固定 → 修整及检查 → 交还同一双靴 |
| market_state | 首次验收合格并交还给顾客或其授权接收方时完成的有偿车间服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 更换左右两只靴的磨损外底，同时保留顾客原有的一双靴及其完好的皮革鞋帮和外底支撑结构。 |
| How much | 验收合格并交还一双原有匹配皮靴的一次维修服务。 |
| How well | 核实左右靴均装有商定的兼容外底，方向、对位和贴合正确。依据有记录的车间方法检查固定和边缘修整情况。要求固定完好且无非预期脱离，采用缝合时不得有松线或跳针，保留部件不得有新增可见损伤。 |
| How long or cycle | 从车间收件至首次验收合格并有记录地交还为一个服务周期，包含交还前对同一工单的纠正。记录实际历时。检查结果代表交还时的状态。 |
| reference_flow_link | accepted_resole |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一双皮靴车间外底更换验收合格服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 车间及队列日期; 去标识工单及左右靴编号; 顾客所有权和付费授权; 构造及资格; 保留结构; 尺码及新旧外底规格; 固定路线; 服务验收清单及交还凭证; 返工和未成功工单; 车间共用资源; 残余物保管去向和证据缺口 |

一个原生 `Item(s)` 对应一双靴的一次服务。两只靴始终归顾客所有。使用同一工单在保管台账中记录接收及交还的实物移交。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_pair_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 在每双符合条件的原靴于一次服务周期中首次验收合格并有记录地交还时计一次服务。左右单靴、台面检查和纠正工单均不得单独计数。匹配队列中的合格交还数量须为正。 |
| `parts_and_residual_mass` | 外底投入和残余物 | 质量 | kg | 按左右靴记录件号及件数。采用经校准的净重，或经核实且与批次匹配的单件净重乘以准确领用件数。独立称量旧外底及分流后的废弃物，并在台账中区分原有拆除件与新件废料。 |
| `as_supplied_mass` | 化学品及修整投入 | 质量 | kg | 按供应配方和批次记录实际净耗用量。采用去皮称重，或使用与实际配方及测量条件匹配的供应商密度换算体积。取得成分及归趋的独立证据后方可确定该成分的排放。 |
| `metered_electricity` | workshop_electricity | 能量 | kWh | 采用可归属的实测电量。以 MJ 报告时，将匹配的 kWh 乘以 3.6。共用负荷使用实测设备功率及运行时间或其他有依据的因果动因。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一双已识别且左右匹配的顾客所有旧皮靴到达车间，外底磨损，原有鞋帮及外底支撑结构可保留。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 在车间有偿更换符合条件的非防护皮靴两个磨损外底，直至首次验收合格交还。 |
| recursive_input_rule | 将收件皮靴作为顾客现有资产跟踪。独立外包服务须单独明确供应者与边界。每项操作仅计一次。 |
| upstream_dataset_requirement | 链接实际新增外底和辅料生产、适用的供货入厂运输以及车间公用工程，核实供应方覆盖范围。包装供应仅计一次。研究扩展至首个接收方之后的处理时，按已证实的废物流链接下游处理供应者。 |
| disclosure | 声明场址、收件及后续跟踪日期、实际靴体及外底规格、固定路线、公用工程分配、已拆分的附加服务、失败工单及缺失的供应或去向链接。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `workshop_gate` | workshop_resole | 纳入规定服务的收件筛查、授权、拆除与准备、试配与固定、修整、现场检查、清理、可归属的开工准备及待机、周期内返工和首次有记录的交还。纳入已入队列但未验收交还即结案的工单耗用。 | danner-resole-service; danner-work-order; red-wing-repair-form |
| `same_pair_custody` | workshop_resole | 至交还为止，保持两只原靴的身份和顾客所有权可追溯。以有记录的领取为交还节点，或以经检验合格的同一双原靴移交给顾客指定接收方或承运人为车间出厂节点。顾客出行及往返寄送分别建模。操作清单排除原靴生产、收件前磨损、后续使用及固定车间资本品。 | unsd-cpc3-87210; danner-work-order; red-wing-repair-form |
| `incremental_consumption` | workshop_resole | 纳入实际增加的外底部件、适用的胶粘、缝合与修整辅料、可归属公用工程和进厂供货包装。核查各投入数据供应方已纳入的项目。为车间实际使用的其他各项已确认实物投入分别列项。 | danner-resole-service; ghgp-product-allocation |
| `separate_residuals` | workshop_resole | 按实际分流和保管路径记录拆下的原外底、新外底废件、打磨捕集料及化学残余物。追踪接收或保留库存，未经证实不得认定处置或回收。按物质和环境介质，以充分场址证据计量实际直接排放，并单独记录捕集物。 | ghgp-product-allocation |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| workshop_resole | 车间更换外底及交还原靴 | required | 声明的车间完成符合条件的外底更换，并跟踪每个入队列服务周期至结案。 | foreground_production | 每参考流 |

### 过程：车间更换外底及交还原靴（`workshop_resole`）

按声明的构造和供货路线采用下列适用的原子交换，其中列有具体的橡胶和皮革实例。使用其他已确认材质的外底、供货品、辅料、包装部件或产生其他残余物时，应按实际物质流分别列项。将混材或成分未经核实的残余物在现场分流计量，待证据支持后再确认其交换身份和去向。

#### 输入

##### 产品流

###### 模压橡胶替换外底（`new_rubber_outsole`）

使用模压橡胶外底时，按左右件、批次、完好退回及所有合格和失败作业核对净耗用质量。

- 选定流：模压橡胶替换外底
- 流属性/单位：质量 / kg
- 数量规则：耗用的模压橡胶替换外底净质量（kg），含失败安装及返工。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`danner-resole-service`

###### 皮革替换外底（`new_leather_outsole`）

使用皮革外底时，核实构造及批次并计量净耗用质量，含失败作业耗用。

- 选定流：皮革替换外底
- 流属性/单位：质量 / kg
- 数量规则：耗用的皮革替换外底净质量（kg），含失败安装及返工。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`danner-resole-service`

###### 氯丁橡胶接触胶粘剂（`polychloroprene_cement`）

经供应商证实使用此类胶粘剂时，记录实际配方和批次，实测供应态净耗用质量，含试作及纠正。其他胶粘剂分别列项。

- 选定流：氯丁橡胶接触胶粘剂
- 流属性/单位：质量 / kg
- 数量规则：供应态接触胶粘剂净耗用质量（kg）。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### Vibram 07170 LISK 外底维修橡胶片材（`vibram_lisk_rubber_sheet`）

用于合格车间工单确实领用经核实的 Vibram 07170 LISK 片材且已获准更换两片完整外底的情形。匹配供货制件及批次、获准外底规格和扣皮后的领用量。保留库存、可用退料、实际装用数量及另有依据的边角料记录。两片外底须装在同一原鞋对上方可确认服务数量，失败作业的可归属耗用仍留在队列内。片材投入只计一次。

- 选定流：Vibram 07170 LISK 外底维修橡胶片材
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属 kg 除以原鞋对验收数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`vibram-repair-rubber-sheet`

###### Barge All Purpose TF DA071/DA081 接触型胶黏剂（`barge_tf_contact_adhesive`）

仅用于范围内鞋对实际净领用且经核实的该供货胶黏剂产品，关联相符的批次安全数据表和工单。同一实物配方只计一项投入，避免重复添加所含组分采购量或同笔领用的另一通用胶黏剂行。

- 选定流：Barge All Purpose TF DA071/DA081 接触型胶黏剂
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属 kg 除以原鞋对验收数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`barge-tf-formulation`

###### 购入用于表面预处理的乙酸乙酯（`ethyl_acetate_cleaner`）

乙酸乙酯单独供应于预处理时，实测净耗用量。购入配方所含的乙酸乙酯留在该配方的采购质量中。

- 选定流：购入用于表面预处理的乙酸乙酯
- 流属性/单位：质量 / kg
- 数量规则：单独购入的乙酸乙酯净耗用质量（kg）。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 涤纶外底缝纫线（`polyester_outsole_thread`）

采用经核实的涤纶缝纫线固定时，计量可归属净耗用量，含试缝、剪线和纠正。其他线材分别列项。

- 选定流：涤纶外底缝纫线
- 流属性/单位：质量 / kg
- 数量规则：队列可归属的涤纶缝纫线净质量（kg）。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`danner-resole-service`

###### 碳化硅砂带（`silicon_carbide_belt`）

使用时，实测耗用或报废的净质量，按有记录的使用期间归属。另列可继续使用的库存。

- 选定流：碳化硅砂带
- 流属性/单位：质量 / kg
- 数量规则：可归属的砂带耗用及报废净质量（kg）。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 车间低压电力（`workshop_electricity`）

记录实际供电及电压。直接计量电量，以及抽排、辅助与待机剩余共用电量的有依据份额，均仅计一次。

- 选定流：车间低压电力
- 流属性/单位：能量 / kWh
- 数量规则：各匹配计量时段可归属的直接及共用电量（kWh）。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 外底供货瓦楞纸板箱（`outsole_carton`）

使用时，称量净纸箱并按实际供货的队列份额分配。另加纸箱供应前核对上游包装覆盖。

- 选定流：外底供货瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：随外底进厂的可归属瓦楞纸箱净质量（kg）。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 一双皮靴车间外底更换验收合格服务（`accepted_resole`）

两只原靴均通过检查并一同交还后计一次服务。在保管台账中追踪双靴实物。

- 选定流：一双皮靴车间外底更换验收合格服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`red-wing-repair-form`

##### 废物流

###### 废弃的原橡胶外底（`removed_rubber_outsole`）

在已拆原件经核实为橡胶时计量废弃净质量，另行跟踪交还所有人的原件。

- 选定流：废弃的原橡胶外底
- 流属性/单位：质量 / kg
- 数量规则：进入核实废物流的原橡胶外底净质量（kg）。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 废弃的原皮革外底（`removed_leather_outsole`）

在已拆原件经核实为皮革时计量废弃净质量，另行跟踪交还所有人的原件。

- 选定流：废弃的原皮革外底
- 流属性/单位：质量 / kg
- 数量规则：进入核实废物流的原皮革外底净质量（kg）。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 废弃的新橡胶外底材料（`rejected_rubber_outsole`）

计量废弃新橡胶净质量，含同流接收的裁除件。可复用库存和另收集的粉尘分别记录。

- 选定流：废弃的新橡胶外底材料
- 流属性/单位：质量 / kg
- 数量规则：废弃新橡胶外底材料净质量（kg），排除单独计量的捕集物。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 废弃的新皮革外底材料（`rejected_leather_outsole`）

计量废弃新皮革净质量，含同流接收的裁除件。可复用库存和另收集的粉尘分别记录。

- 选定流：废弃的新皮革外底材料
- 流属性/单位：质量 / kg
- 数量规则：废弃新皮革外底材料净质量（kg），排除单独计量的捕集物。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 捕集的橡胶外底打磨粉尘（`captured_rubber_dust`）

捕集的橡胶粉尘成分及分流经核实后单独称量。混合打磨粉尘按实际计量流记录。

- 选定流：捕集的橡胶外底打磨粉尘
- 流属性/单位：质量 / kg
- 数量规则：有记录的残余物路径中捕集的橡胶粉尘净质量（kg）。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 废弃氯丁橡胶接触胶粘剂残余物（`discarded_cement`）

称量单独收集并实际作为废物移交的残余物，保留有记录的残余物状态、暂存量及接收方。

- 选定流：废弃氯丁橡胶接触胶粘剂残余物
- 流属性/单位：质量 / kg
- 数量规则：有记录的废物路径中单独收集的胶粘剂残余物净质量（kg）。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 单独捕集并送交废物处理的皮革外底粉尘（`captured_leather_outsole_dust`）

仅用于范围内工序捕集、已独立识别且送至经核实接收方的皮革外底粉尘。实测扣皮后的净质量，并区分暂存量、混合捕集物和有凭据的接收。

- 选定流：单独捕集并送交废物处理的皮革外底粉尘
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属 kg 除以原鞋对验收数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ghgp-product-allocation`

###### 废弃的可识别 Barge All Purpose TF 胶黏剂残余物（`discarded_barge_tf_residue`）

仅在同一实际产品可从称量的残余物中单独核实且已实际交付有据废物接收方时采用。记录残余状态，任何留在混合擦拭材料上或暂存的物料按实际去向记录。

- 选定流：废弃的可识别 Barge All Purpose TF 胶黏剂残余物
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属 kg 除以原鞋对验收数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`barge-tf-formulation`

###### 废弃的外底供货瓦楞纸板箱（`discarded_outsole_carton`）

即使上游供货数据已包含纸箱，仍计量可归属的废弃纸箱。分别记录退回复用。

- 选定流：废弃的外底供货瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：进入已核实废物流的瓦楞纸箱净质量（kg）。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

##### 基本流

###### 排入空气的乙酸乙酯（`ethyl_acetate_air`）

按物质及排放时段记录实际实测质量。按有记录的归趋追踪捕集或处理量，缺少排放证据时记录缺口。

- 选定流：排入空气的乙酸乙酯
- 流属性/单位：质量 / kg
- 数量规则：各匹配作业时段内实测的乙酸乙酯向空气排放质量（kg）。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 乙酸正丙酯排入空气（`n_propyl_acetate_air`）

仅用于范围内实际工单中乙酸正丙酯（CAS 109-60-4）向匹配接收环境释放且有独立证据支持的质量。披露成分仅提供适用性依据，不能得出释放量。

- 选定流：乙酸正丙酯排入空气
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属 kg 除以原鞋对验收数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`barge-tf-formulation`

###### 正庚烷排入空气（`n_heptane_air`）

仅用于实际核实释放的正庚烷（CAS 142-82-5），且有独立质量及接收环境证据。已捕集或送交处理的物料按实际去向记账。

- 选定流：正庚烷排入空气
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属 kg 除以原鞋对验收数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`barge-tf-formulation`

###### 乙酸甲酯排入空气（`methyl_acetate_air`）

仅用于实际核实的乙酸甲酯（CAS 79-20-9）释放。核实所匹配的物质量及接收环境，排除捕集与处理已涵盖的重复数量。

- 选定流：乙酸甲酯排入空气
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属 kg 除以原鞋对验收数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`barge-tf-formulation`

###### 橡胶外底粉尘中排入空气的可过滤 PM10（`rubber_outsole_pm10_air`）

记录有独立证据的橡胶外底修整实际残余释放质量，采用相容的名义空气动力学直径不超过 10 µm 的可过滤粒径口径，并有据标明实际排口。捕集粉尘与尺寸更宽或重叠粒级分别核对。

- 选定流：橡胶外底粉尘中排入空气的可过滤 PM10
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属 kg 除以原鞋对验收数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-pm-size-201a`

###### 皮革外底粉尘中排入空气的可过滤 PM10（`leather_outsole_pm10_air`）

采用相容的名义空气动力学直径不超过 10 µm 的可过滤粒径口径，记录可识别皮革外底粉尘的实际残余释放质量。仅在实际接收空气及排放源覆盖有据时，使用独立实测或有独立分配依据的皮革粉尘量。

- 选定流：皮革外底粉尘中排入空气的可过滤 PM10
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属 kg 除以原鞋对验收数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-pm-size-201a`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `direct_job_assignment` | workshop_resole | 优先将可追溯的部件领用、配方耗用、工位时间和直接计量负荷归入原工单及具体任务。把符合条件的失败作业及反复尝试纳入同一服务队列。拆分同一双靴上单独出售的工作的收费和实际工序。缺少可计量证据而无法拆分重要负荷时，该组合工单不纳入比较。 | red-wing-repair-form; ghgp-product-allocation |
| `shared_load_allocation` | workshop_resole | 从上级电表总量扣除全部已直接归属的负荷，再分摊剩余电量。共用动力工具或抽排设备采用实测功率加权的设备运行分钟数。若经核实照明负荷随占用变化，使用所服务面积乘以占用小时数。纳入每项负荷的全部使用方，包括队列外工作，并记录空闲或准备负荷的归属依据。披露未分配余量及其他合理且有证据支持的动因对结果的实质影响。 | ghgp-product-allocation |
| `asset_and_waste_status` | workshop_resole | 将原靴交还作为顾客资产保管移交。按记载的所有权和实际归趋处理拆除件和废料。分别跟踪交还顾客的旧外底以及处置、回收或再使用的旧外底。若确有可出售的次级产出，须明确其功能并单独报告分配方法。替代购买新靴及回收抵扣在本服务清单边界之外。 | ghgp-product-allocation |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `job_ledger` | workshop_resole | 双靴保管、工作范围和合格交付 | 收件、作业尝试、检查和交还台账 | 去标识工单和左右原靴标签、顾客授权及收费、鞋款、尺码、构造、状态、批准规格、实际路线、作业尝试及附加任务编号、检查结果及时间、接收方、结案状态及交还时间 | 将车间标签或同等成对身份凭证关联至收件照片及工单。在各次尝试、最终检查和交还时核对两只靴。查验失败工单如何结案，并区分未结案工单。 | Item(s) 和历时 | 收件、各次尝试、检查及最终结案时 | 声明的连续收件队列及跟踪至结案 | 声明车间和有记录的授权交还节点 | 对同一队列内唯一且验收交还的服务周期计数。分别跟踪全部尝试以及失败、拒收和未结案工单。 | 匹配的收件、作业记录、带日期的检查记录及领取或发运凭证 |
| `parts_ledger` | workshop_resole | 外底供应、安装和废弃材料 | 成对部件及库存台账 | 新旧材质证据、构造、左右、尺码、批次、件号、领用和退回量、新件安装与裁边质量、净库存及原拆除件质量 | 核实供应商规格和工单匹配。去皮称量，或以经核实的批次单件质量及件数计算领用质量。把旧件拆除质量与新件残余物分别记录，不按新件材质推断旧件材质。 对已核实领用的橡胶片材，按同一基准记录制件、批次、扣皮后的领用或耗用量、实际装配鞋对、边角料及可用退料或暂存量。已购入的成品外底及用于该外底的原片材在实物供应上只计一次。 | 件及 kg | 领用、退回、试配、拆除、丢弃和期末盘点时 | 匹配队列所有作业尝试，含后续返工 | 车间工位、分流残余物库存及声明的外底供货库存 | 按部件和批次核对领用、完好退回、安装、废弃和库存，记载失败工单。 | 供应商规格、校准称量记录、照片或等效工单证据及对账后的领用记录 |
| `chemical_ledger` | workshop_resole | 胶粘及预处理制剂、附着留存和实测排放 | 化学品领用、耗用和归趋台账 | 配方及批次、供应资料、领用及退回、皮重和体积或质量、换算采用的密度、期初及期末库存、残余物质量、捕集或处理记录及厂内逐物质实测排放 | 按配方去皮称量领用并盘点，或采用有依据的密度换算。取得靴上留存、捕集、转移和排放各去向的独立证据。 保留实际产品安全数据表版本及批次、成分身份及质量基准、按物质和时段的实测或经验证归趋平衡、捕集或移交量及实际空气接收介质。身份和量值未确定时保留为缺口。 | 配方 kg 及有证据支持的成分 kg | 领用、盘点、残余物移交及每次监测的作业时 | 与实际路线和测量期间匹配，含清理及后续尝试 | 声明的准备、施用和修整区域及其捕集系统 | 核对各配方库存。按分别有证据支持的路径分配已知成分归趋，并披露未核实部分。 | 供应商技术或安全资料、仪器检查记录、库存、废物凭证和适用排放测量 |
| `power_ledger` | workshop_resole | 车间专用及共用用电 | 电表和设备活动台账 | 电表边界、时段读数、电压与供电、工位及设备使用、实测功率、时间、占用或服务面积及全部使用方 | 获取直接及共用电表数据和匹配的运行或占用记录。记录可归属的准备、抽排、待机及清理。 | kWh | 各计量时段及适用的任务或设备负荷变化时 | 覆盖队列活动的所有适用时段，包括交还前返工 | 场址电路及各共用负荷的全部使用方 | 直接读数仅使用一次，以实测的因果动因分摊剩余共用负荷。 | 电表记录及核查、动因观察和用电对账 |
| `residual_ledger` | workshop_resole | 耗材使用、残余物存放和转移 | 领用、称量与接收台账 | 耗材身份及皮重、保留的可复用库存、废物身份及来源、净质量、期初及期末库存、单独捕集物、收运方、第一接收方及去向、向顾客退回情况 | 将实际物质流分流称量。核对领用和库存，并保留每条路径的接收凭证或保管移交证据。 实际发生磨削时，保留源物料及工序、捕集或收集库存、所用磨具身份和状态、实际接收方，以及任何独立观测的释放质量和粒径口径。退役磨带按其实际供货制件及处置凭证登记，与捕集粉尘分开。 | kg | 领用或报废、盘点、移交或交还时 | 队列全部作业及为完成平衡所需的后续保管移交 | 车间供货及残余物库存、交还节点和首个接收方 | 对每条物质流按直接归属或实测份额分配，并闭合平衡，避免重复计入移交。 | 产品规格、校准记录、库存核查、废物联单及签收或数字凭证 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `divide_by_accepted_pairs` | 所有清单行 | 将匹配队列的每项可归属交换量除以队列内唯一、首次验收合格并交还的原靴双数，该数量须为正。分子保留符合条件但失败或取消的工单以及每次返工耗用。排除仅经收件筛查即判定不合格的工单耗用并单独披露。仍开放或记录不匹配的，按覆盖不完整报告直至结案。仅归一化一次。 | job_ledger; 匹配的可归属交换总量 | 每参考流的交换量 | danner-work-order; red-wing-repair-form; ghgp-product-allocation |
| `reconcile_outsoles` | new_rubber_outsole, new_leather_outsole, removed_rubber_outsole, removed_leather_outsole, rejected_rubber_outsole, rejected_leather_outsole, vibram_lisk_rubber_sheet | 新材料净耗用量为已记录领用减去完好退回，并按工位尚存库存净变化调整。核对该量与合格和未成功工单中已安装新材料、新件废料及其他有记录损失的数量。独立统计拆下旧件，包括随原靴交还的旧件。披露未经解释的差异，旧件质量不冲减新购质量。 | parts_ledger; job_ledger; residual_ledger | 归一化前按实物流区分的匹配队列质量（kg） | danner-resole-service; ghgp-product-allocation; vibram-repair-rubber-sheet |
| `reconcile_chemical_fate` | polychloroprene_cement, ethyl_acetate_cleaner, discarded_cement, ethyl_acetate_air, barge_tf_contact_adhesive, discarded_barge_tf_residue, n_propyl_acetate_air, n_heptane_air, methyl_acetate_air | 采用扣除完好退料及未用库存的实测净领用量，实际供货制剂按实物只计一次。采用经核实的批次质量分数或有界的组分证据，并保留量值不确定性及无法核实的组成。对适用污染物采用实测释放质量，或使用独立涵盖暂存、鞋面或鞋底留存、捕集、回收、转移或处理量的同一组分平衡。核实实际接收环境介质并保留声明截止时点的影响。供应方配方、无法核对的库存差额及制剂总体损失都不能单独给出排放量。各实测释放、留存及处理路径仅计一次。 | chemical_ledger; residual_ledger | 归一化前匹配的投入及实测废物或排放量（kg），附覆盖缺口 | ghgp-product-allocation; barge-tf-formulation |
| `calculate_outsole_dust` | captured_rubber_dust, captured_leather_outsole_dust, rubber_outsole_pm10_air, leather_outsole_pm10_air | 合格作业实际磨削已识别物料时，按源物料及可归属作业归集观测记录。单独捕集的物料扣除皮重称量，核实实际接收方或暂存。向空气释放要求实际排放源及接收环境介质，并有实测或其他有据的分粒径释放质量，捕集仅计一次。采用与排放源尺寸、干湿基准及采样覆盖相容的适用排口方法。混合样品保留为混合结果，各物料贡献仅在有独立证据时可拆分。拆下外底质量、磨具损耗、作业区浓度或捕集量均不能单独给出释放的颗粒物质量。未经量化的排放保留为缺口。 | parts_ledger；residual_ledger；排放源身份及作业、捕集及接收凭据、实际释放质量证据 | 按声明单位划分的归一化前各物料捕集量及释放量 | epa-pm-size-201a; ghgp-product-allocation |
| `reconcile_shop_power` | workshop_electricity | 各时段以队列直接计量电量加上剩余共用电量乘以队列占全部使用方相应动因总量的比例。对各时段的分配量及未覆盖份额与时段总值对账，再汇总队列各时段归属电量。 | power_ledger; job_ledger | 归一化前匹配队列用电量（kWh） | ghgp-product-allocation |
| `close_residual_stock` | workshop_resole | 分流核对残余物产生量与向接收人或所有人移交量加期末库存减期初库存，另列其他批次或内部转移的调整。核实材料确实在场址内部复用或交给独立接收方，避免同时计为丢弃。保持未确认去向的数量可见。 | residual_ledger; parts_ledger; chemical_ledger; job_ledger | 归一化前各实际物质流的匹配残余物净质量（kg） | ghgp-product-allocation |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_same_original_pair | accepted_resole | 将两只原靴的编号关联至授权、作业、完工外底检查及实际交还。报告实际靴体构造、外底材料、固定路线及尺码区间的分布。 | job_ledger、匹配的收件与放行记录、规格及签字或数字化交还凭证 |
| dq_measurement_coverage | workshop_resole | 记录称量皮重和分辨率、电表边界、监测覆盖范围、有依据的估计及不确定性。覆盖同一队列及适用的全部尝试。披露缺失量、无法识别的残余物及低于检出限的测量结果，只有证据表明无交换发生时才可报告为零。 | parts_ledger、chemical_ledger、power_ledger、residual_ledger、校准与取样依据 |
| dq_supply_and_fate | workshop_resole | 完整覆盖要求供应方匹配，各原子流身份及去向经验证。披露缺失记录、未知归趋或未识别流。公开工单和服务说明未提供适用的材料、用电、返工、排放或废物数量范围。 | 供应与接收记录、成分排放测量及实际流身份证据 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_pair_release` | accepted_resole | 要求有偿授权工单、两只匹配且符合条件并可保留原结构的顾客原靴、已装两个商定的外底、与实际工艺相符的检查记录及首次合格交还。每个合格双靴服务周期要求 1 Item(s) 服务输出。标记未交还、靴子调换、单靴作业和较大范围的翻修。 | unsd-cpc3-87210; danner-resole-service; danner-work-order; red-wing-repair-form |
| `validate_matched_cohort` | workshop_resole | 核对收件、符合条件工单、结案失败工单、未结案工单、各次返工和唯一合格交还。分子和分母使用同一队列，分母大于零方可发布数据。标记无法解释的遗漏及重复服务周期。 | danner-work-order; ghgp-product-allocation |
| `validate_balances_and_links` | workshop_resole | 检查新旧外底各自的平衡、实测化学品投入和有证据的归趋，确保用电无重复。核实各物料身份及供应方、各有证据的接收方，以及旧件是否已交还顾客。评估覆盖情况并在输出中明确列出缺口。 | ghgp-product-allocation |
| `validate_formulation_and_abrasion` | 实际配方、领用外底及磨削去向 | 核实实际供货制件，以及装用、留存及移交的质量平衡。安全数据表成分与独立支持的释放量应分列。核实粒径、材质及空气接收口径，排除重复的捕集、转移、处理或重叠的颗粒物覆盖。披露未核清的量值、身份及实际去向。 | vibram-repair-rubber-sheet; barge-tf-formulation; epa-pm-size-201a; ghgp-product-allocation |
| `validate_use_limit` | workshop_resole | 确认披露可比分层，并将质量验收限定在交还节点。延长使用寿命、避免新鞋生产或安全性能等声称在本数据集之外。 | unsd-cpc3-87210; danner-resole-service; ghgp-product-allocation |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 针对特定车间的前景单元过程，描述符合条件的一双原靴换底及首次交还 |
| downstream_use | 用于另有证据支持的维护情景，要求适用资格、部件范围、固定方式和交还条件相同。独立获取情景频次及交还后负荷。 |
| allowed_use | 已披露可比分层中，按一双原靴一次合格服务计的场址及队列特定操作清单 |
| excluded_use | 所有鞋类皮具修理的平均值、靴子制造或产品足迹、防护合规、耐久性、避免购买或可回收性声称 |
| required_metadata | 参考流限定信息、符合条件及未成功的尝试、队列及结案日期、实测工单与共用资源、实际部件和化学品记录、交还凭证、供应及残余物接收方范围 |
| required_quality_disclosure | 定量覆盖和缺口、未确定流身份、未知去向、电表及秤的精度、物理分配敏感性和可比性限制 |
| update_trigger | 适用构造、固定路线、供应外底或化学品、验收节点、场址、队列构成、公用工程归属、接收路线或可用测量证据发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87210 | official_guidance | 联合国统计司，《中央产品分类》第 3.0 版解释说明，2025 年 6 月 30 日，PDF 第 470、473 和 477 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 87210 纳入专业鞋类修理，区分第 88 分部和 88233 的有偿新鞋制造 |
| danner-resole-service | handbook | Danner，Boot Recrafting，服务介绍、服务对比及维修资格问答。https://www.danner.com/recrafting | 现有皮靴磨损外底的更换、可保留皮革及支持的构造、维修套餐的区分 |
| danner-work-order | handbook | Danner 翻修部门，翻修工单，第 1 页。https://global.danner.com/media/forms/recrafting_form.pdf | 靴款和尺码、分别授权换底或翻修、有偿服务和顾客自取或寄回 |
| red-wing-repair-form | handbook | Red Wing Shoe Company 维修车间，维修表，2024 年，第 1 页。https://www.redwingshoes.com/on/demandware.static/-/Library-Sites-UnifiedRedWingSharedLibrary/default/RWRH_RepairForm_0924.pdf | 有偿收件和退还、换底与单换鞋跟选项的区分、附加服务和构造适用性 |
| ghgp-product-allocation | standard | 世界资源研究所和世界可持续发展工商理事会，《产品生命周期核算与报告标准》，2011 年，第 8 和 9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 数据质量、过程拆分及基于物理因果关系的分配原则 |
| vibram-repair-rubber-sheet | handbook | [Vibram 维修目录，07170 LISK 制件，印刷第 118 页（PDF 第 120 页）](https://eu.vibram.com/on/demandware.static/-/Sites-VibramEU-Library/default/dw8760b92c/pdfs/RepairCatalogue_EN.pdf#page=120) | 识别用于维修鞋底的橡胶片材。场址仍须具备实际获准的整片外底规格及匹配批次凭据。 |
| barge-tf-formulation | handbook | [Barge Cements，All Purpose TF DA071/DA081 安全数据表，第 1 及 3 节，PDF 第 1–2 页](https://www.bargeadhesive.com/uploads/6/4/8/2/6482595/da071_da081.pdf#page=2) | 用于在批次匹配时核实胶黏剂产品和所披露的乙酸正丙酯、正庚烷及乙酸甲酯。安全数据表不提供车间释放量。 |
| epa-pm-size-201a | method_factor | [美国 EPA，方法 201A，第 1–3 节（2020 年），固定源分粒径颗粒物计量](https://www.epa.gov/sites/default/files/2019-08/documents/method_201a_0.pdf#page=1) | 支持核实适用排口可过滤颗粒物的粒径口径，不确定本维修场址是否存在该排放、粒径分布或排放速率。 |
