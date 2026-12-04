---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-industrial-manufacturing-and-service-industry-machinery-and-equipment
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 包装食品带式输送机现场安装与调试服务

## 1. 范围与适用性

本 PCR 适用于受托在既有生产线上为客户自有的独立电驱水平端部驱动平带输送机提供现场安装与调试。设备用于输送密封食品包装，运行时无积放，放置在自带支架或已就绪的设备支撑上，并通过可拆卸电气连接接入已有兼容电源接口。适用工序始于有记录的现场备装，包括设备设定、空载试验、使用可重复使用的惰性载荷开展的负载试验，止于操作方签署交接。Dorner AquaGard LP 卫生型端部驱动平带输送机用于说明设备类型、安装作业和包装食品应用。其他型号仅在配置、接口和现场验收方案符合该路线时适用。[来源：`dorner-aquagard-lp-application`、`dorner-aquagard-lp-installation`、`dorner-conveyor-installation-service`]

联合国统计司 CPC 3.0 第 873 组涵盖非建筑类的机械设备安放、配置、设定、校准和运行测试。子类 87320 包括食品制造机械安装，本服务是该子类下范围更窄的应用。建筑物永久布线及配件安装（54611）、后续商业和工业机械维护修理（87156），以及交付其他类别安装服务的合同，应分别处理。独立检验或培训、设备销售和制造，以及建筑施工均在本服务范围之外。[来源：`unsd-cpc3-87320`]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-industrial-manufacturing-and-service-industry-machinery-and-equipment |
| classification_refs | CPC 3.0 87320（`narrower`） |
| covered_products | 在既有食品线上，借助已就绪接口完成一台输送密封包装的客户自有端部驱动平带输送机的现场安放、设定和调试 |
| excluded_products | 设备供应、场地施工、建筑物永久布线、整线集成或确认、独立测试或培训、后续维护修理及正常生产 |
| representative_product | 在既有干式包装食品线上，为一台已识别的 Dorner AquaGard LP 卫生型端部驱动平带输送机提供一次已签收的安装与调试 |
| production_route | 输送机现场备装 → 现场安放与连接已就绪支撑 → 设备设定与接通 → 空载和负载试验 → 操作方签署交接 |
| market_state | 一台输送机的已验收服务，具有明确的设备配置、验收方案和安装场址 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对已识别的客户自有输送机实施安装与调试，使其在约定验收条件下能通过既有生产线接口输送密封包装 |
| How much | 一台已识别输送机的一次已完成并验收的安装与调试服务 |
| How well | 验证空载运行及使用指定模拟载荷的负载输送。记录约定载荷、带速、持续时间或循环数、实测试验条件、跑偏及交接输送结果、规定的防护装置与停机接口检查、最终合格结果和操作方签名。采用适用的设备规格与现场试验计划。 |
| How long or cycle | 一次从现场备装到签字验收并移交运行管护责任的现场作业，包括验收前返工，及服务所致残余物直至首次有凭证移交的管理。记录开始时间、签字交接时间及其后的残余物移交日期。 |
| reference_flow_link | `accepted_installation` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的包装食品带式输送机现场安装与调试服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 场址和生产线标识；原始调试事件唯一标识和资产序列号；型号、输送带尺寸、驱动和支撑配置；已就绪的支撑、电源和输送交接接口；约定载荷和试验物件类型；试验方案版本、带速、持续时间或循环数、验收限值和结果；现场备装和操作方验收日期；操作方管护责任和残余物去向；样本期、验收与未成功结案的数量、排除项和共享资源分配 |

参考单位计量已完成的服务次数。已取得的设备质量、测试输送能力、运行时长和工时均作为描述信息。将客户实际资产及其归还操作方管护的情况记入资产台账。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `acceptance_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 每个已验收输送机序列号的原始调试事件仅计一次。将重复到场、失败试验和复测并入该事件。 |
| `meter_energy` | commissioning_electricity | 能量 `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | 使用时段电表差值或对实际测量的输入功率积分，并保留凭证。供电过程要求 MJ 时，按 1 kWh = 3.6 MJ 换算。电机铭牌反映设备能力，无法据此确定耗电量。 |
| `net_residual_mass` | cardboard_waste, fastener_scrap | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 按实际残余物流分别去皮称取净质量。若对计数部件采用经校准测定的单件净质量，必须代表报废部件的实际类型和状态。保留称重或抽样记录。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 客户自有输送机及已识别的随附部件已在既有厂区内备装。接收区域、机械支撑、密封包装交接几何位置及兼容电源插座均已就绪。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 在既有密封包装食品线上，可单独识别的一台独立水平无积放端部驱动带式输送机的现场安装与调试 |
| recursive_input_rule | 分包方实施范围内工序时，按 `subcontract_boundary` 在直接活动与供应过程核算中择一。 |
| upstream_dataset_requirement | 链接新增安装配件、实际供电方和可归属的场外残余物运输与处理。上位研究纳入设备时，在单独的设备清单中识别已安装资产及随附套件。 |
| disclosure | 声明接收状态和套件内容、已就绪接口、专用及分配的现场用电、计划试验和偏差、交接时的管护责任、残余物去向、纳入的下游处理，以及数据缺口或另列过程。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `service_gates` | conveyor_installation | 纳入到场后备装检验、场内搬运、作业范围内的拆包、安放、在已就绪支撑上固定、设备侧设定与配置、接通已准备的电源插座、空载和负载试验、调整与复测、作业清理及有记录的操作方交接。无论由哪一方付款，均归集可归属的现场资源。 | unsd-cpc3-87320; dorner-aquagard-lp-installation; dorner-conveyor-installation-service |
| `asset_custody` | conveyor_installation | 按序列号、部件来源和状态记录备装输送机、客户提供的套件及安装就位状态。所有权始终归客户，按记录共享管护责任或临时移交。跟踪原套件中已安装、未使用、退回和丢弃的部件。本服务的上游仅包括为安装额外取得的材料。客户设备及原套件的制造归入设备模型，实物交接不产生第二次销售或第二项服务产出。 | dorner-aquagard-lp-installation; ghg-product-standard |
| `site_separation` | conveyor_installation | 单列场外运输和承包方通勤、场地准备、永久布线、超出已就绪接口的生产线控制或防护改造、独立培训、后续维护、正常生产以及固定安装工具和吊装设备资本。本作业专用工具和搬运的现场用电纳入本服务。更广范围的研究可将上述另列过程各计一次。 | unsd-cpc3-87320; dorner-conveyor-installation-service; ghg-product-standard |
| `test_gate` | conveyor_installation | 空载和负载试验均计入同一服务作业。使用场址按约定载荷和输送方案选用的可重复使用惰性物件。记录领用、归还与损坏情况。只有可归属于该服务的消耗或损失进入材料核算。验收若要求实际食品生产或整线确认，应先评估其他路线的适用性。 | dorner-aquagard-lp-installation; ghg-product-standard |
| `residual_boundary` | conveyor_installation | 核对场内残余物收集，以及操作方、废物承包方或经记录的退回接收方的首次接收。按有凭证的接收路径链接后续运输和去向；设备或设施模型已纳入同一环节时，避免重复计入。区分可退存货、可归还试验物件与场内报废材料。 | ghg-product-standard |
| `subcontract_boundary` | conveyor_installation | 范围内工序分包时，优先使用有现场证据的直接活动记录。若另外链接分包服务过程，该过程的边界和交接必须匹配，并从直接清单中去除相同工序的记录。 | ghg-product-standard |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| conveyor_installation | 输送机现场安装、调试及操作方交接 | required | 已记录既有生产线和客户资产，接口就绪，且具备符合本路线的调试标准 | foreground_production | 每参考流 |

### 过程：输送机现场安装、调试及操作方交接（`conveyor_installation`）

#### 输入

##### 产品流

###### 场址供应的低压电力（`commissioning_electricity`）

计入可归属的场内搬运、工具、启动、试验、返工和最终验收用电，以及可归属本作业的现场充电。记录供电来源和计量点。

- 选定流：场址供应的低压电力
- 流属性/单位：能量 `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：将同一匹配作业样本的实际计量或可归属用电除以验收服务数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard`

###### 新增 M6 马车螺栓（`mounting_bolt`）

记录实际为该作业新增供应的 M6 马车螺栓，包括返工时消耗的更换件。核对材质和零件编号。原厂套件螺栓在管护台账中追踪，避免重复计入。

- 选定流：M6 马车螺栓
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：核对领用、未用退库、完好回收、留在设备上的安装件及不可逆消耗件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`dorner-aquagard-lp-installation`

###### 新增 M6 六角螺母（`mounting_nut`）

记录实际为固定作业新增供应的 M6 六角螺母，包括返工时消耗的更换件。核对材质和零件编号并追踪套件来源。

- 选定流：M6 六角螺母
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：核对领用、未用退库、完好回收、留在设备上的安装件及不可逆消耗件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`dorner-aquagard-lp-installation`

###### Lubriplate Synxtreme ASAP 装配润滑剂（`synxtreme_asap_assembly_lubricant`）

范围内工单实际单独领用 Lubriplate Synxtreme ASAP 时采用。核实产品、供应批次、识别出的不锈钢螺纹紧固件及获准的实际装配。原配套及出厂已涂润滑剂留在管护记录。核实扣皮后的实际净领用量，供货配方仅核算一次。

- 选定流：Lubriplate Synxtreme ASAP 装配润滑剂
- 流属性/单位：质量 / kg
- 数量规则：单独供应配方的可归属净 kg 除以验收服务数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`dorner-aquagard-lp-installation`; `lubriplate-synxtreme-asap`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已验收的输送机安装与调试（`accepted_installation`）

仅计入有合格记录且同一台输送机已交给操作方管护的完成服务。设备及可重复使用物件的实物交接保留在管护台账中。

- 选定流：已验收的包装食品带式输送机现场安装与调试服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-87320`、`dorner-conveyor-installation-service`

##### 废物流

###### 拆包废弃瓦楞纸板（`cardboard_waste`）

现场拆除并丢弃瓦楞纸板包装时记录。记录原包装来源、去向和首次接收。可退回的包装另列在管护台账。

- 选定流：废弃瓦楞纸板包装
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：实际单独移交的纸板流的实测净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard`

###### 报废紧固件的分类钢废料（`fastener_scrap`）

适用于安装作业中不合格的钢制紧固件实际进入同一股单独收集的钢废料流。未用或可再用紧固件、供应商退回件和其他材料在该流之外另行记录。

- 选定流：分类收集的废弃钢制紧固件
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：移交的实测净质量，与零件处置记录和实际钢废料接收凭证核对。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard`

###### 分流收集的废 Lubriplate Synxtreme ASAP 残余物（`discarded_synxtreme_asap_residue`）

仅在范围内作业产生的实际 Lubriplate Synxtreme ASAP 残余物可单独识别且已称量并作为废物实际移交时记录。匹配来源领用、扣皮净量及实际接收方。暂存残余物、附在紧固件上的润滑剂和混合擦拭物或受污染容器按实际实物流去向分别记录。

- 选定流：分流收集的废 Lubriplate Synxtreme ASAP 残余物
- 流属性/单位：质量 / kg
- 数量规则：经核实实际移交的该残余物可归属净 kg 除以验收服务数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ghg-product-standard`; `lubriplate-synxtreme-asap`

##### 基本流

对于范围内实际发生的其他新增硬件、耗材、损失的试验物件、按材料分类的废物或直接排放，增加单独且经核实的交换。空标题表示本路线的清单模板。记零或判定不适用前，应通过现场作业记录证明该交换未发生。所引资料用于确认路线、做法和设备识别，未提供可移用的服务用电、硬件使用、废物量或试验时长范围。

## 7. 分配与联产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `separate_jobs` | conveyor_installation | 将作业、专用电力、部件及废物直接归属于各项工作及工序。对捆绑合同，单独取得现场安装、设备供应和排除服务的工单或计量证据后，方可复用本配置。 | ghg-product-standard |
| `shared_energy` | commissioning_electricity | 先采用分表或拆分计量时段，再分配共享电量。按共同时段内各作业及其他应分摊负荷的实测负荷与时间积分，并核对已分配电量和余量之和与总表读数一致。只有在实测证据表明负荷可比时，才可单独使用人工或机器运行时间。若余额无法解释或缺少物理分配依据，分配仍属未解决。 | ghg-product-standard |
| `single_service` | accepted_installation, cardboard_waste, fastener_scrap | 该作业产出一项服务。将输送机或可再用试验物件归还操作方、分别转移废物流时，通过管护及处理进行核算。本配置不作联产品分配或回收抵扣。 | ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_work_order | conveyor_installation | 作业样本、接收与管护 | 工单、接收与交接 | 场址；生产线；原始事件；资产序列号；型号与配置；单列服务范围；既有支撑及电源接口；套件状态；签字日期；操作方；拒收或临时结案 | 核对安装工单、现场照片、接口核对表和验收记录 | Item(s) | 每个合格的原始调试事件及相关到场作业 | 从备装到有记录的最终结案，包括该作业更早开展的工作 | 同一场址且路线、配置与试验方案分层匹配 | 已验收的事件和序列号组合各计一次；分别保留放弃和未结案作业 | 工单导出、截点核对及签字验收记录 |
| cp_test_program | conveyor_installation | 配置和验收证据 | 调试试验和管护记录 | 方案版本及限值；惰性物件标识和质量；约定载荷；带速；空载及负载运行时长或循环数；实测结果和不合格项；调整；签字结果 | 按适用制造商指导和现场限值核对初试、调整和复试；核对试验物件领用、损坏和归还 实际试验物件的身份、所有权、状态、领退平衡与获准的负载检查观测分别记录。将更换、丢失或损坏物件与实际去向核对。仅计入可单独归属的实际增量耗用或损失，可复用归还物件留在管护台账。 | kg；m/min；时长或循环数 | 每次初试及复测 | 初始设定直至验收或未成功结案 | 已识别的输送机及其已就绪接口 | 按原始事件保留各轮试验，以有记录的最终试验及签字判定验收 | 现场试验方案、原始读数、适用设备规格及签字结果 |

### 现场证据台账

| 记录 | 原始字段和方法 | 覆盖与核对 |
| --- | --- | --- |
| 电力及作业支持 | 记录电表编号、单位、起止读数或时段曲线、时间戳、任务、电路、场址供电方及匹配的共享时段。对充电或共享设备，测量或记录适用的变化负荷和持续时间，并识别其他共用负荷。 | 从备装到最终结案，包括相关复试和支持活动。保留校准计量记录、基线或共享用电证据及未分配余量记录。 |
| 配件及套件管护 | 记录实际存货编号、材质、数量和来源、是否为原套件或新增库存、新领用、未用退库、可用回收、安装和丢弃数量。保留采购或库存记录及逐项的交接或退还清单。 | 对样本内每一作业按存货编号核对。保留制造商型号与序列号，若有设备实测净质量，也作为背景描述保留。 |
| 螺纹装配及支持耗材 | 记录供应制件及批次、经核实的现场实际装配、配套凭据、库存及净领用量、留存或未用量、清理捕集、物料身份及首个接收方。 | 收集截至终结时的可归属增量用量。预涂材料、未开封退料、留在螺纹上的材料及独立接收的实际残余物均单独留存可追溯记录。 |
| 残余物移交 | 记录流别、来源、作业、毛重和皮重或净重、时间、收集方或接收操作方、凭证及路径。分别记录完好实物移交、有证据的零值及去向不明情况。 | 每股可归属废物流跟踪至首次凭证移交，即使废物在验收后离场。将每份接收凭证与原作业关联，并保留后续运输和处理的依据。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_by_accepted_service` | conveyor_installation | 对每项交换，将符合条件且最终结案作业的可归属数量之和除以唯一已验收服务数。验收前返工和复测仅计一次。在同一场址、路线及试验分层中，已开始范围内工作但未验收便终止的同类作业，纳入其服务资源与残余物，服务产出计零。仍开放的事件及资源随作业结转至最终结案。报告数量并区分开工前取消和无关工作。无验收事件的样本不能生成每次服务清单。 | 在声明区间内结案的合格作业全部资源及残余物记录，含该作业较早区间发生的工作及其可归属的后续残余物转移；验收事件及序列号计数 | 每参考流的交换数量 | ghg-product-standard |
| `electricity_interval` | commissioning_electricity | 根据电表读数差计算电量，或对实测输入功率 kW 按小时积分。共用电表应按有记录的分时段实测负荷和时长分摊，或依据证据分离场址基线。核对各份额，通过适用的供电过程仅计一次供应排放。 保留实际场内搬运及工具、就位或调整、空载与惰性物件负载检查及返工的独立用能时段。将各项用电作业或充电活动与场址实际计量表匹配，并核对同时计量的总表和分表。以试验质量及循环记录识别相关实测活动，不能用输送机标称规格反推用电量。 | 时段读数或实测功率与时间；计量边界；有凭证的比例；供电方及地理范围 | 可归属 kWh | ghg-product-standard |
| `parts_reconciliation` | mounting_bolt, mounting_nut, fastener_scrap | 每个存货编号以领用减去未用退库及完好回收，按来源核对其差额与已安装件和不可逆消耗件之和。上游供应仅计新增件。处理环节采用单独实测的废钢净质量 kg，并保留将报废件关联到原作业的记录。 | 分存货编号计数、来源及处置；移交废钢的净质量 | 可归属安装件数量及废钢 kg | dorner-aquagard-lp-installation; ghg-product-standard |
| `reconcile_fitup_lubricant` | synxtreme_asap_assembly_lubricant, discarded_synxtreme_asap_residue | 在同一事件、供应及数量口径下，核对经核实单独供应的润滑剂领用量、期初期末可用库存及未用退料。分开追溯留在已装紧固件上的施用量、捕集残余量和其他有据移交量。单独列示的残余物采用实际接收净质量。混合擦拭物或容器按实际物料及状态留存。披露未解释差额。无物质特定的实测或有据的接收路径和质量时，不列独立空气或水体释放。 | 实际润滑剂接收及装配凭据；已核对的领用及库存；实测残余物及接收凭据 | 归一化前按实际投入及单独接收残余物分列的可归属 kg | dorner-aquagard-lp-installation; lubriplate-synxtreme-asap; ghg-product-standard |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `same_job_cohort` | conveyor_installation | 验收与活动样本采用同一结案期归集方法。报告跨期资源日期、未成功和仍开放的作业及所有范围筛选条件。标记遗漏并避免仅对成功作业抽样。 | 工单导出、截点核对及已签字验收记录 |
| `recorded_test_conditions` | accepted_installation | 保留设备专属限值、实际试验方案和数据、记录的偏差、合格状态以及操作方验收。明确记录缺失值，避免套用默认值。 | 适用手册或规格、现场试验方案及签字结果 |
| `measured_inputs` | commissioning_electricity, mounting_bolt, mounting_nut, cardboard_waste, fastener_scrap, synxtreme_asap_assembly_lubricant, discarded_synxtreme_asap_residue | 标识计量器具或第一手凭证，以及分配、不匹配之处、缺失流或供应过程。数据缺口须与实测零值或有证据的零值区分。 | 电表日志、供货记录、部件管护、称重或移交凭证及数据覆盖记录 |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `valid_route` | conveyor_installation | 要求提供客户资产标识、既有生产线位置、就绪的支撑、电源和输送接口及边界清晰的独立工单。标记误纳入的永久建筑工程、整线确认或后续维护。 | unsd-cpc3-87320; dorner-aquagard-lp-installation |
| `valid_acceptance` | accepted_installation | 要求有记录的空载和负载检查、实际试验载荷与速度、时长或循环数、声明的限值、相关防护及停机接口结果、最终合格及匹配序列号的签字管护移交。每个唯一原始调试事件计一次已验收服务，重复到场和失败试验仅计资源记录。 | dorner-aquagard-lp-installation; dorner-conveyor-installation-service |
| `valid_cohort` | conveyor_installation | 仅在验收数量大于零时归一化。核实分子和分母均采用同一合格场址、路线、试验分层和最终结案样本，涵盖可归属的失败与重复作业。保留未结案和零产出的披露。 | ghg-product-standard |
| `valid_incremental_support` | 增量配装、试验物件和辅助活动边界 | 核实填报润滑剂的实际现场批准、增量供应与配方，以及留存或接收的残余物和供应方覆盖范围。将实测工具耗电、空载或负载试验时段与获准方案匹配，并追溯实际试验物件的管护、复用、损坏或损失。设备规格本身不能确定增量物料或电量。 | dorner-aquagard-lp-installation; lubriplate-synxtreme-asap; ghg-product-standard |
| `valid_balance` | conveyor_installation | 核对单位与电表总量、已分配与未分配份额、额外新增与原套件部件、归还与报废物件、废物质量和接收凭证。检查已安装资产既未计入服务投入，也未作为第二个产品流。标记不匹配或重复的供应过程，以及缺失或未经核实的材料流身份。 | dorner-aquagard-lp-installation; ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 当服务、设备制造和使用分别划定边界时，作为设备或生产线研究中的安装服务子过程 |
| allowed_use | 与所声明生产线接口、型号与配置、试验方案、地域和观察期相匹配的一次现场安装服务 |
| excluded_use | 通用安装因子、施工、新线集成、设备制造、零售、正常食品生产、其他机械类别、维护，以及一般性性能或食品安全认证 |
| required_metadata | 参考基准、实测验收条件、设备与接口、现场起止边界及排除活动、场址和期间、样本数量、材料及电表、分配与残余物去向、背景供应覆盖 |
| required_quality_disclosure | 记录数据完整性、未核实流与供应过程身份、排除作业、不确定的用电份额或残余物去向、序列号与事件核对，以及有证据支持的路线扩展 |
| update_trigger | 设备配置、场址接口、验收方案、安装路线、调试供能、分配依据或残余物路径变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87320 | official_guidance | 联合国统计司，[《CPC 3.0 解释说明》，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)，第 293 页（54611）、第 469 页（87156）及第 471 页（873 和 87320） | 分类边界及建筑、后续修理的区分 |
| dorner-aquagard-lp-application | handbook | Dorner，[AquaGard LP 服务手册产品页](https://www.dornerconveyors.com/blog/aquagard-lp)，产品描述和应用范围 | 代表性的干式包装食品应用 |
| dorner-aquagard-lp-installation | handbook | Dorner，[AquaGard LP 卫生型端部驱动输送机安装、维护和部件手册 851-967 B 版](https://www.dornerconveyors.com/wp-content/uploads/2022/05/851-967b.pdf)，第 6–17、21 及 42 页 | 设备规格与受具体条件限制的载荷、支撑和驱动安装、输送带检查与紧固件识别。验收和测量采用实际现场试验方案。 |
| dorner-conveyor-installation-service | handbook | Dorner，[输送机安装服务](https://www.dornerconveyors.com/parts-services/installation)，现场安装章节 | 专业现场设定与启动可作为独立服务提供，以及可拆分的较广服务内容 |
| ghg-product-standard | standard | WRI/WBCSD，[《产品生命周期核算与报告标准》](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf)，第 7–10 章 | 服务清单边界、第一手活动数据、分配和数据质量的一般原则 |
| lubriplate-synxtreme-asap | handbook | [Lubriplate Synxtreme ASAP 防咬合装配膏产品资料，第 1 页，产品说明及应用](https://www.lubriplate.com/Lubriplate/media/Lubriplate/PDFs/PDS/Lubriplate/SynxtremeASAP.pdf?ext=.pdf#page=1) | 识别一种用于螺纹连接的装配润滑剂。实际配装兼容性、批准、收货和施用须有匹配的现场凭据。 |
