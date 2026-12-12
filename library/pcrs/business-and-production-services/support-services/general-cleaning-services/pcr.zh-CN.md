---
pcr_id: pcr.business-and-production-services.support-services.general-cleaning-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 室内硬质地面常规人工湿拖服务

## 1. 范围与适用性

本 PCR 适用于普通办公场所及其室内公共通行区域现有硬质地面的计划保洁任务。该任务采用可重复使用的平板超细纤维拖布和有记录的稀释地面清洁剂，人工湿拖以去除日常污物。工作、清洁面积、验收和清单须可在合同或工单中单独识别，综合保洁合同也须满足这一条件。计入同一工单所要求的人工清除松散污物、可归属的返工、工具清洁和拖布养护。湿拖工序依据 `ny-ogs-floor-care-2021`，清洁结果与采购方验收参考 `wa-des-janitorial-24723` 和 `polk-janitorial-24-610`。

排除窗户清洁、外部清洁、卫生间、临床消毒或灭菌、地毯和软装清洁、单独作业的干式清扫或吸尘、机动洗地、除蜡、打蜡、表面翻新和专业修复。现有地面及办公楼日常运行归客户系统。涉及其他作业的合同，仅其可单独举证的合格湿拖任务适用。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.general-cleaning-services |
| classification_refs | CPC 3.0 85330 的较窄服务子集 |
| covered_products | 使用可重复使用的超细纤维拖布及稀释地面清洁剂，对办公场所及室内公共区域现有硬质地面开展可单独识别的计划人工湿拖 |
| excluded_products | 第 1 节的排除项，以及无法拆分的整栋楼或综合保洁服务 |
| representative_product | 在一次计划清洁中，对可达的现有室内硬质地面完成并获验收的 1 平方米常规湿拖 |
| production_route | 记录合格面积及初始条件、按实配制清洁液、人工湿拖、关闭返工事项并计入工具清洁及拖布养护 |
| market_state | 已完工并获验收的合同服务事件 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 已验收的现有室内硬质地面常规人工湿拖服务 |
| How much | 1 m2 去重验收地面面积 |
| How well | 地面干燥后，申报区域应全面达到合同对可见污物、杂物、条痕、清洁剂膜和积水的检查标准，并记录验收及缺陷结案。 |
| How long or cycle | 一次计划清洁至验收，连同可归属的工具清洁和拖布养护。另行记录单次事件和实际间隔或排程。 |
| reference_flow_link | `accepted_floor_clean` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的室内硬质地面人工湿拖服务 |
| 参考流属性 | 面积 `93a60a56-a3c8-19da-a746-0800200c9a66` |
| 参考单位组 | 面积单位组 `93a60a57-a3c8-18da-a746-0800200c9a66` |
| 参考单位 | m2 |
| 必需限定信息 | 场址与合同或任务编号；唯一分区、计划清洁事件编号和日期；合格地面材料或饰面及初始污物状态；可达净面积及测量方法；申报范围和频次；实际拖布、清洁剂及投配方法；干式预清理及返工范围；采购方验收标准和证据；拖布养护及废水去向；重要共用负荷分配依据 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `net_accepted_area` | 参考产品 | 面积 | m2 | 使用与作业验收对应的分区图或现场测量确定可达硬质水平地面净面积。扣除不可达、漏做、非硬质地面和未验收面积。同一计划事件合并重复覆盖和返工作业面积。不同计划事件须各自验收后方可再次计入该分区。同一采集期和范围内的归属量除以验收分区事件面积之和 A，A 须大于零。 |
| `formulated_mass` | mop_product; care_detergent | 质量 | kg | 区分供应状态配方产品、稀释水和配好后的清洁液。用称量净投加量，或将实测投加体积乘以符合该配方和温度的供应商或实测密度。区分按水量与按终配液量定义的投配比例。 |
| `route_water` | mop_water; care_water; mop_effluent; care_effluent | 体积 | L | 每笔外部进水或实测排水只记录一次，并保留实际接收路径。水量核查中单列残留液体和有记录的蒸发量。需独立计量废水，不能以取水量替代。 |
| `pad_dry_mass` | microfiber_pad; retired_microfiber_pad | 质量 | kg | 拖布投入和报废按有记录的干基计量。留存型号和服务使用历史，以识别材料或寿命差异。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 工单记录的办公场所或室内公共区域中，已安装、完好、可达且适合常规湿拖去除日常污物的硬质地面 |
| starting_condition_role | 客户所有的地面及现有污物是初始条件，地面本体不作为服务消耗或交付 |
| product_classification_scope | CPC 3.0 85330 范围内的较窄服务 |
| recursive_input_rule | 分包商承担同类工作时，仅计入已核实的购入服务包或其前景分解，核对交接范围内的事件和配套投入。 |
| upstream_dataset_requirement | 连接相容的供应状态配方、自来水、拖布和工具制造、可归属的能源与运输、包装及废物处理数据集，记录供应商覆盖及缺口。 |
| disclosure | 声明面积、验收边界、材质和污物、交付排程、客户供应投入、拖布养护、废物去向、共用资产与调度处理方式。 |

### 边界规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `eligible_route` | 服务 | 限定合格地面及可单独举证的计划人工湿拖。计入作业附属的人工松散污物清理、配制、拖洗、干燥、返工、设备冲洗和拖布养护。单独作业的干式清扫及第 1 节其他排除项另列。 | `unsd-cpc-3-notes-2025`, `ny-ogs-floor-care-2021`, `polk-janitorial-24-610` |
| `contract_service` | 服务 | 保留采购方工单及验收。按本任务消耗归属资源，客户提供的资源也应计入。普通办公公用工程、地面建造及办公楼其他运行与可归属的清洁资源分开。 | `wa-des-janitorial-24723`, `polk-janitorial-24-610` |
| `close_treatment` | mop; pad_care | 追踪废弃清洁液、桶具冲洗水与拖布洗涤排水至有记录的接收排水口，或收集和处理路径。计入适用的下游处理，与实际观察到的直接环境排放区分。移交处理属于废物流。不得仅依据进水推断接入污水管网、完全去除或基本流排放。 | `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018` |
| `include_support` | mop; pad_care | 在实际发生时计入任务可归属的供应运输、承包商调度、耐用资产、包装及其他前景支持。按实际公用工程、物料、废物流及有证据的排放分别记录。外部洗涤可以使用明确覆盖范围且相容的供应商过程，或经核实的前景清单。 | `wa-des-janitorial-24723`, `polk-janitorial-24-610`, `eu-indoor-cleaning-2018` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `mop` | 计划人工湿拖与验收 | required | 所有覆盖的服务事件 | 记录实有预清理、配液批次、拖洗、干燥、返工、桶具清洁和验收 | accepted_floor_clean |
| `pad_care` | 可重复使用超细纤维拖布的洗涤、漂洗和干燥 | required | 关联纳入服务使用的拖布，含共享洗涤负载的归属份额 | 记录手工养护或洗涤资源及排水，或连接有实证的购入服务 | accepted_floor_clean |

实际发生其他前景交换时须各自新增清单行，例如具体拖把架、桶具、干式清理工具、防护用品、包装、车辆燃料、能源载体或有证据的直接排放。按实际品种命名、计量，采用有记录的归属，声明上游覆盖并关联排程或负载。委外洗涤时，实测的供应商服务与其分解过程只计入一次。留存供应商数据缺口，缺少记录时不得将可选路径视为零。

### 过程：计划人工湿拖与验收（`mop`）

#### 输入

##### 产品流

###### 自来水（`mop_water`）

计量地面清洁液配制、返工冲洗及桶具清洗实际新增用水，在批次记录中区分用途。

- 选定流：自来水
- 流属性/单位：体积 / L
- 数量规则：按采集和计算规则计算的每参考流归属量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_mop`
- 来源：`ny-ogs-floor-care-2021`

###### 可稀释液体硬质地面清洁剂（`mop_product`）

汇总已识别的地面清洁剂实际原液投加，留存标签和投配装置设置。若桶具清洗使用不同配方，另建交换行。

- 选定流：可稀释液体硬质地面清洁剂
- 流属性/单位：质量 / kg
- 数量规则：按采集和计算规则计算的每参考流归属量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_mop`
- 来源：`ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018`

###### 可重复使用的平板超细纤维拖布（`microfiber_pad`）

按实际使用和按型号核实的寿命归属拖布干质量对应的制造或更换负荷。脏拖布交洗及洁净拖布返库是内部库存移动。

- 选定流：可重复使用的平板超细纤维拖布
- 流属性/单位：质量 / kg
- 数量规则：按采集和计算规则计算的每参考流归属量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_pads`
- 来源：`ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018`

#### 输出

##### 产品流

###### 已验收的室内硬质地面人工湿拖服务（`accepted_floor_clean`）

交付一次计划清洁内获验收的 1 平方米去重净地面面积。

- 选定流：已验收的室内硬质地面人工湿拖服务
- 流属性/单位：面积 / m2
- 数量规则：1 m2
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_area`
- 来源：`wa-des-janitorial-24723`, `polk-janitorial-24-610`

##### 废物流

###### 收集的地面清扫废物（`floor_sweepings`）

如有纳入本服务的人工干式预清理，记录收集固废的净重和去向。排除无关垃圾容器的废物及已纳入废水的污物。

- 选定流：收集的地面清扫废物
- 流属性/单位：质量 / kg
- 数量规则：按采集和计算规则计算的每参考流归属量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_mop`
- 来源：`ny-ogs-floor-care-2021`

###### 废地面湿拖清洁液（`mop_effluent`）

计量弃置的湿拖液，若返工地面冲洗水或桶具冲洗水进入同一已记录液流也计入。接收路径不同的液流须分别建交换行。

- 选定流：废地面湿拖清洁液
- 流属性/单位：体积 / L
- 数量规则：按采集和计算规则计算的每参考流归属量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_mop`
- 来源：`ny-ogs-floor-care-2021`

###### 废弃超细纤维拖布（`retired_microfiber_pad`）

采用干物料基准，记录报废拖布状态和去向。按型号及使用份额归属实测报废。残余水分或污染物改变处置质量或路线时另行记录证据。

- 选定流：废弃超细纤维拖布
- 流属性/单位：质量 / kg
- 数量规则：按采集和计算规则计算的每参考流归属量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_pads`
- 来源：`ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018`

### 过程：可重复使用超细纤维拖布养护（`pad_care`）

#### 输入

##### 产品流

###### 拖布洗涤用自来水（`care_water`）

按实际手工或机洗负载计量洗涤和漂洗进水。使用后拖布携带的原有水分作为内部转移记录。

- 选定流：拖布洗涤用自来水
- 流属性/单位：体积 / L
- 数量规则：按采集和计算规则计算的每参考流归属量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_wash`
- 来源：`ny-ogs-floor-care-2021`

###### 超细纤维拖布洗涤用液体洗涤剂（`care_detergent`）

使用时按洗涤负载计量原液质量。实际洗涤剂与本流形态不同时，按实际配方增设独立流。

- 选定流：超细纤维拖布洗涤用液体洗涤剂
- 流属性/单位：质量 / kg
- 数量规则：按采集和计算规则计算的每参考流归属量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_wash`
- 来源：`ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018`

###### 电网电力（`care_electricity`）

按适用洗衣或烘干设备和程序计量电耗，电表已计入的内置电加热包含在内。使用外供热载体时另列。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按采集和计算规则计算的每参考流归属量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_wash`
- 来源：`eu-indoor-cleaning-2018`

###### 可重复使用超细纤维拖布委外洗涤与干燥服务（`laundry_service`）

在购买委外洗涤与干燥服务时，记录交付并验收的干基拖布负载。取得供应商过程覆盖范围，按有证据的负载基准分配。

- 选定流：可重复使用超细纤维拖布委外洗涤与干燥服务
- 流属性/单位：质量 / kg
- 数量规则：按采集和计算规则计算的每参考流归属量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_wash`
- 来源：`eu-indoor-cleaning-2018`

#### 输出

##### 废物流

###### 废超细纤维拖布洗涤水（`care_effluent`）

属于前景转移时计量洗涤和漂洗排水，识别实际路径与接收处理。供应商模型已包含的转移由该供应商模型计入。

- 选定流：废超细纤维拖布洗涤水
- 流属性/单位：体积 / L
- 数量规则：按采集和计算规则计算的每参考流归属量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_wash`
- 来源：`ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018`


## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `separate_jobs` | 所有过程 | 优先按工单、批次和计量表细分。专用作业和实有返工量直接归属对应任务。最终通过验收时，前序失败作业随该事件计入一次。覆盖范围内始终未通过的作业，在同一服务分层的申报期保留其资源消耗，验收面积记为零。披露这些作业并排除无关任务。综合账单不足以证明资源份额。 | `wa-des-janitorial-24723`, `polk-janitorial-24-610` |
| `shared_batches` | mop; pad_care | 湿拖共用配液批次以实际向各任务分出的液量归属，洗涤设定一致且相近的混装织物按有记录的干基负载份额归属。程序或养护强度不同时按分过程计量。任务运输及耐用设备采用实际可归属的行程、专用消耗或有记录的任务使用份额，并声明整趟行程或完整使用寿命。记录全部共用方和分配分母。缺乏有理据的分配依据时保留缺口。 | `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018` |
| `one_output` | accepted_floor_clean | 合同任务仅交付一项通过验收的清洁服务。废水、清扫废物及报废拖布为废物交换，不设默认的替代产品或回收抵扣。 | `wa-des-janitorial-24723`, `ny-ogs-floor-care-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_area | mop | accepted_floor_clean | 测量、排程、任务和验收记录 | 场址；地面材质及饰面；初始污物；分区范围；面积扣除；计划事件编号及日期；检查标准和状态；返工及验收放行时间 | 以核实的分区图或实地测量核对任务日志及采购方签收或合同认可的验收记录 | m2 | 每次计划清洁 | 与清单一致的明确报告期，关联超出报告期但属于该事件的养护 | 合格合同分区 | 每参考流 | 有版本的分区图、可追溯事件和检查、关联缺陷结案记录 |
| cp_mop | mop | 湿拖用水、配方产品、清扫废物和湿拖排水 | 计量、批次日志及处理记录 | 事件和批次编号；各用途新增用水；产品实际质量或体积及密度；投配比例口径；各任务分取量；废物量；残留量；接收路径和处理服务编号 | 观察进水及投加或核对投配计量表和产品库存；称量清扫固废，以仪表或核实容量的容器独立计量各液体转移 | L; kg | 每次配制、收集或排放 | 与 cp_area 一致的服务事件，含归属返工及清洁 | 承包服务场所，含客户提供的公用工程 | 每参考流 | 单位及计量审核、产品标签、投配日志、处理凭证或经核实的排水口 |
| cp_pads | mop | microfiber_pad; retired_microfiber_pad | 拖布使用及库存记录 | 拖布型号、干重、任务和使用次数；采购和报废日期；报废干重；转移去向；适用工具使用日志 | 审核干重实测记录及同规格、可比拖布批组从采购至报废的追踪记录；另行记录其他耐用工具的资产使用 | kg; 使用次数 | 每次拖布使用和报废，关联库存 | 当前服务事件以及可核实的拖布批组使用历史 | 合格任务及有记录的拖布共用范围 | 每参考流 | 库存核对、实际使用寿命、报废和处理凭证 |
| cp_wash | pad_care | 拖布养护投入和排水 | 洗涤负载、公用工程、投加及排水记录或供应商清单 | 负载编号；任务与拖布编号；范围内和总干重负载；手工或机洗方式；设定；新增用水；实际投加量；电力；排水及处理路径；夹带水分；供应商覆盖缺口 | 称量干基负载并追踪每次洗涤程序或浸泡；计量水及适用电力，测量剂量和排水，或核对同一边界的供应商清单 | kg; L; kWh | 每个实际负载 | 按同一服务事件归属，包括有明确关联而在报告期外完成的养护 | 实际洗涤场所或供应商及接收处理 | 每参考流 | 负载凭证、程序和计量记录、供应商覆盖或排水证据 |
| cp_support | mop | 其他实际支持交换 | 送货、行程、设备与处理记录 | 任务及共享事件编号；实有投入品、供方边界、包装材质、去向；整趟与归属里程或承运活动；资产型号、归属使用和经核实寿命；天然计量单位 | 查核交付、调度和设备日志，核实供应商既有覆盖并按对应过程关联每项实际交换 | 各交换原始单位 | 每次支持事件或一次经核实的共享分配 | 同一服务事件和关联支持作业 | 实际供方、服务场所或接收方 | 每参考流 | 调度凭证、共用方清单、购置退役记录和供应商边界 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `unique_event_area` | accepted_floor_clean | A 为每个事件已验收去重净面积在全部合格事件中的总和。事件内合并重叠区域，把各次返工关联原事件。 | cp_area | 申报事件验收面积 m2 | `wa-des-janitorial-24723`, `polk-janitorial-24-610` |
| `dose_conversion` | mop_product; care_detergent | 优先使用称得的供应状态净投加量；否则质量 kg 等于投加体积 L 乘以密度 kg/L。用投配日志核实声明比例的分母是水还是配成液，使用对应口径的已记录批次关系并保留投加量校验。新增用水单独记录。 | cp_mop; cp_wash | 每批或每洗涤负载的供应状态产品质量 kg | `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018` |
| `load_attribution` | care_water; care_detergent; care_electricity; laundry_service; care_effluent | 对有记录的同类共洗负载，交换总量乘以归属拖布干重，再除以总负载干重。以每 kg 干重计价的购入服务直接采用归属干重，不重复乘份额。程序或养护负荷有差别时采用过程细分或实测的差异用量。 | cp_wash | 对应洗涤交换的归属量 | `eu-indoor-cleaning-2018`, `ny-ogs-floor-care-2021` |
| `pad_attribution` | microfiber_pad; retired_microfiber_pad | 各可比拖布批组以研究范围内合格作业使用次数除以该组经核实的全寿命使用次数，并分别乘以实测的整组干基投入和干基报废量。需代表性寿命时，取已核实的同型号、同工作强度已完成寿命批组。早期遗失与破损纳入实有分母和库存平衡。披露不完整或无法匹配批组的代表性与不确定性。 | cp_pads | 分别归属供应与报废拖布的干重 | `eu-indoor-cleaning-2018`, `ny-ogs-floor-care-2021` |
| `shared_mop_solution` | mop_water; mop_product; mop_effluent | 对同一配方和浓度的共享批次，以各任务实取液量除以全部任务实取液量，分配共同的投入和尾液。另行直接归属可区分的冲洗和废水。若预配批次未实际领用，按已记录的预定任务归属；无可靠记录时保留缺口。使用实际任务的清洁剂投入，禁止在配方产品之外另购模型中的同一内含成分。 | cp_mop | 批次投入与共同残液的归属量 | `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018` |
| `service_normalization` | 所有清单行 | 分别汇总每项交换在覆盖事件及关联支持作业中的实测归属量，除以 A 得每参考流数量。保留各交换单位。A 为零时，该期间无法得到参考流清单。 | cp_area; cp_mop; cp_pads; cp_wash; cp_support | 各交换的每参考流数量 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_service` | 服务 | 覆盖一致的申报运行期及地面、污物和服务分层。记录计划和验收面积、漏做、失败或返工及其资源消耗，将各纳入分区事件与验收制度关联。 | 工单、地面分区图、清洁日志及签收或合同认可的记录 |
| `quality_water` | mop; pad_care | 按相同水量基准核对记录的进水、转移、排水、滞留液及有证据的蒸发。需要时记录产品含水对核查的影响，并记录污物带入及不确定性，不强行做等式平衡。分开保留剂量浓度和液体去向证据，说明重要差异。 | 桶具或公用工程计量、标签或安全数据表、进排水记录和接收路径证据 |
| `quality_attribution` | mop; pad_care | 展示直接归属和基于场址、任务或供应商实测记录的可复核物理份额。记录实有期间与路径、排除的服务类别、数据缺口及代理。公开采购文件与培训手册用于建立工艺和记录逻辑，不能提供该参考单位的通用强度。 | 批次和拖布日志、洗涤记录、调度记录、供应商清单及背景元数据 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `check_eligibility` | 服务 | 校验单独识别的人工湿拖作业、声明的适用地面和运行范围、正的合格验收面积及完整限定信息。仅凭名义合同面积、到访次数或综合保洁账单不足。 | `unsd-cpc-3-notes-2025`, `wa-des-janitorial-24723`, `polk-janitorial-24-610` |
| `check_denominator` | accepted_floor_clean | 每次计划清洁每个验收分区事件的面积只计一次，独立于拖洗道次、尝试或缺陷。校核采集和分配采用一致场址、事件、验收及期间基准。 | `wa-des-janitorial-24723`, `polk-janitorial-24-610` |
| `check_dose_and_water` | mop; pad_care | 要求可追溯的投入及产品量、独立排水量和接收路径，核对水量滞留和夹带转移，标记未解决的投配、物料平衡或处理缺口。禁止假定批次进水量等于废水量。 | `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018` |
| `check_reuse` | mop; pad_care | 核对拖布使用及养护关联、记录的使用寿命和实有归属，避免将拖布内部周转视为新增投入，或重复计入委外洗涤及其内含负荷。缺失养护或共用资源归属应在研究使用前标记。 | `ny-ogs-floor-care-2021`, `eu-indoor-cleaning-2018` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 对办公场所运行研究中可单独举证的常规保洁湿拖进行建模 |
| allowed_use | 匹配人工湿拖方式、按单次计划清洁计的验收净面积、初始条件、实有范围以及时间和地理代表性 |
| excluded_use | 整体保洁合同、楼宇运行汇总、其他地面养护工艺、临床功效、抗菌、认证或环境优越性的声明 |
| required_metadata | 必需参考限定信息、事件和场址覆盖、背景数据连接、养护处置路径及归属依据 |
| required_quality_disclosure | 去重后的验收覆盖、实际产品投加和数量、洗涤程序、拖布寿命、废物路径、来源及所有数据缺口或代理 |
| update_trigger | 地面、污物或业务组合、产品投配、拖布或洗涤路径、验收边界、归属办法或接收处理变更 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-notes-2025 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 449 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=449) | 一般清洁及邻近服务范围，包括单列的窗户清洁 |
| wa-des-janitorial-24723 | standard | [华盛顿州企业服务部，已授标保洁服务合同 24723，2024 年，第 8 节及附录 A 第 1 类第 1.5 项](https://apps.des.wa.gov/contracting/24723ContractAeonConstruction.pdf) | 采购湿拖任务、质量、检查验收和整改证据 |
| polk-janitorial-24-610 | standard | [波尔克县，保洁服务招标 24-610，2024 年，第 55–56、71–73 页](https://www.polkfl.gov/wp-content/uploads/2024/08/Bid-24-610-Bid-Package.pdf) | 湿拖可选用超细纤维，任务质量、计划作业和缺陷检查 |
| ny-ogs-floor-care-2021 | handbook | [纽约州综合服务办公室，《地面清洁与养护培训手册》，2021 年，第 2-13 至 2-15、2-18 至 2-21 节](https://ogs.ny.gov/green-cleaning/floor-care-and-maintenance-training-manual) | 稀释、超细纤维湿拖、地面返工冲洗、拖布洗涤漂洗及桶具清洁 |
| eu-indoor-cleaning-2018 | standard | [欧盟委员会决定 (EU) 2018/680，附录准则 M2–M4 和 O10](https://eur-lex.europa.eu/eli/dec/2018/680/oj) | 投配记录、可重复使用配件和洗涤范围示例 |
| jrc-ilcd-area | dataset | [欧盟联合研究中心，ILCD 面积流属性](https://eplca.jrc.ec.europa.eu/EF-SDP/datasetdetail/flowproperty.xhtml?uuid=93a60a56-a3c8-19da-a746-0800200c9a66)；[面积单位组](https://eplca.jrc.ec.europa.eu/EF-node/datasetdetail/unitgroup.xhtml?uuid=93a60a57-a3c8-18da-a746-0800200c9a66) | 参考流面积属性和 m2 单位 |
