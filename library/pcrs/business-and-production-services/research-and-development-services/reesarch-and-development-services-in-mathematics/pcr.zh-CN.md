---
pcr_id: pcr.business-and-production-services.research-and-development-services.reesarch-and-development-services-in-mathematics
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 马尔可夫链平稳分布的数值投影方法研究

## 1. 范围与适用性

本 PCR 适用于依据委托或协议、面向具名接收方开展的有限状态稀疏马尔可夫链平稳概率分布研究，研究问题限于数值投影方法的近似与收敛。符合范围的研究提出原创数学问题，在明确假设和不确定性的条件下系统研究，并移交版本化报告与可复现证据。如果不收敛或无法得出确定的比较结论，且相关证据及局限获接收方验收，研究仍可满足约定要求（oecd-frascati-2015）。

Youcef Saad 于 1989 年 10 月撰写的 RIACS 技术报告 89.40（NASA-CR-188905）研究平稳向量问题的低维投影，包括 Krylov 子空间方法与预条件处理。封面标明位于 NASA 艾姆斯研究中心的先进计算机科学研究所（RIACS），致谢列明美国国家航空航天局（NASA）和大学空间研究协会（USRA）之间的合作协议 NCC2-387。NASA 技术报告目录以 92N13743 收录该承包方报告，证明 NASA 档案已收录该成果。要计入一项研究，须依据相应协议核实该项目的交付及验收证据（nasa-saad-projection-1989；nasa-saad-accession）。

该报告第 5 节和表 1 在一个具有 1,771 个状态、11,011 个非零元素的测试矩阵上比较求解方法。报告列出 Ardent Titan 计算机、双精度，以及各方法的运行时间、迭代次数、残差范数和额外内存。Saad 报告称，在此算例中直接消元法速度更快，但所需存储更多；提高不完全分解精度也不总能减少迭代次数。该算例来自同期 RIACS 技术报告 89.39。后者说明基准算例的构建方法，并指出病态问题即使残差很小，解的误差仍可能很大。两份报告为数学研究和特定的基准试验提供了证据；应使用项目记录确定与研究整体边界相匹配的计算、设备及能源用量，并判定先前开展或共享的基准试验是否纳入清单（nasa-saad-projection-1989；nasa-philippe-numerics-1989）。

本 PCR 的范围窄于涵盖多个数学研发领域的 CPC 3.0 子类 81115。按研究问题及交付成果判定适用性。可执行示例可用于复现数学结果。排除以软件系统、计算机体系结构或实现吞吐量为目标的研究（如 CPC 81113）、按常规程序运行现有求解器、交钥匙软件设计或部署（如 CPC 83141），以及未有已知购买方或协议而自行生产并拟出售的研发原创成果（CPC 81400）。排队或计算机系统模型作为数值算例时，仅为数学研究提供基准证据（unsd-cpc3-2025；oecd-frascati-2015）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.reesarch-and-development-services-in-mathematics |
| classification_refs | CPC 3.0 81115；本 PCR 范围较窄 |
| covered_products | 按约定对有限状态稀疏马尔可夫链平稳分布的数值投影方法开展数学研发 |
| excluded_products | 软件或计算机系统研发；常规求解器应用；交钥匙软件实施和运营；自行生产的原创成果及许可 |
| representative_product | 一份已验收且可复现的数学研究成果包 |
| production_route | 确定数学问题和方法，使用可追溯算例进行试验和比较，核验结果并交付版本化证据 |
| market_state | 具名接收方首次留下验收记录的完整研究成果包 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 移交一项约定的马尔可夫链平稳分布数值投影研究的结果与可复现证据 |
| How much | 一份完整并已验收的研究成果包 |
| How well | 说明假设和数学方法，提供版本化算例与比较程序、可追溯结果和停止准则、条件性及误差局限，并提供接收方验收证据 |
| How long or cycle | 一项研究，自首次可归属的数学问题表述至首次验收交付，包含失败试验与验收前的修订 |
| reference_flow_link | accepted_study |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的数值投影方法研究成果包 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 协议与具名接收方；研究问题与新颖性；链类、矩阵约定及平稳性与唯一性假设；基准来源和版本；方法、基线和数值环境；容差、结果、失败情形和局限；研究期间及实际场址或供应商；清单归属、缺口和验收准则及记录 |

在前景数据包中声明这些限定信息。将报告、复现材料及所附验收记录共同计为一次交付。单独的文件、算法运行、矩阵、迭代、发表成果及研究经费均不形成额外的参考产出。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | accepted_study | 物品数量 | Item(s) | 依据 cp_acceptance，将一份已验收成果包计为一项。服务于同次验收的版本和重复工作共用一个参考流。 |
| reference_basis | 所有清单行 | 声明的服务成果包数量 | Item(s) | 按每参考流报告交换量。保留各物理或服务交换的分子单位。 |
| electricity_conversion | formulation_power; trials_power; handoff_power | 能量 | MJ | 保留 kWh 电表记录，在同一供电接口按 1 kWh = 3.6 MJ 换算一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已约定原创数学问题和具名接收方，已识别既有理论以及可用的既有模型或基准数据 |
| starting_condition_role | 以现有知识和背景输入为基础，首次开展可归属于所约定数学研究的问题表述 |
| product_classification_scope | CPC 3.0 子类 81115 中的数值与计算数学 |
| recursive_input_rule | 在声明的服务接口为外购研究或托管服务关联经核验的供应商清单。若将供应商活动展开为等效清单行，删除重叠的外购服务清单。 |
| upstream_dataset_requirement | 匹配实际供电地点、期间和供电接口、设备使用情况，以及供应商工作负荷、冷却、存储或传输的覆盖范围。用支持记录匹配其他物质性交换及处理途径。 |
| disclosure | 记录协议及验收范围、研究期间和场址、基准来源、独立观测的资源边界、分配、排除项和未测时段。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| research_stages | 自首次问题表述至验收交付 | 纳入可归属的数学问题表述、基准选择或准备、研究所用代码、试验及约定要求的独立核查，以及复核、修改和首次验收交付。纳入用于调查局限性的失败试验和重复运行。先前独立研究及既有基准的原始生成在起始边界之前。纳入为本项目实际开展的检索、准备或重新计算。排除后续应用、部署、运营和验收后维护。 | nasa-saad-projection-1989; nasa-philippe-numerics-1989; eu-pef-2021 |
| separate_model_and_inventory | 数值试验与物理交换 | 将转移概率、状态、模拟排队时延、虚拟设备及结果保留在数学证据中。表中运行时间、运算量、迭代数及内存反映所报告的运行条件。以实测运行时间分配对应的设备或计量能耗前，将实际研究作业与项目资源记录关联。模拟设备数量、假设的历史功率以及单独的基准运行时间，均不足以确定实物使用、电力、硬件产出或排放。 | nasa-saad-projection-1989; nasa-philippe-numerics-1989; eu-pef-2021 |
| follow_real_interfaces | 本地及外部运营的研究资源 | 按实际生产接口采集可归属的办公和计算用电、重要设备使用、供应商作业，以及有实质影响的工作存储、传输和冷却。适用时，逐项记录各有证据的公用设施、水、差旅、材料和废物交换。供应商运行使用匹配的供应商清单或一次等效的展开清单。核实项目、时段及作用后，才认定以往的基准工作属于先前活动或共享工作。 | nasa-philippe-numerics-1989; eu-pef-2021 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| formulation | 数学问题表述与试验设计 | required | 约定任务要求对指定的平稳分布问题开展原创研究 | 前景研究 | 每参考流 |
| trials | 数值试验与核验 | required | 按声明的方法和试验条件生成并核查数值证据 | 前景研究 | 每参考流 |
| handoff | 复核与首次验收交付 | required | 汇集可复现证据，处理复核意见并交付具名接收方 | 前景研究 | 每参考流 |

### 过程：数学问题表述与试验设计（`formulation`）

#### 输入

##### 产品流

###### 研究办公用交流电（`formulation_power`）

在实际供电接口纳入数学问题、试验设计及准备工作可归属的用电，采用计量用电中归属问题表述阶段的份额。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：采用 cp_formulation_power 并对可归属的 kWh 换算一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_formulation_power`
- 来源：eu-pef-2021

### 过程：数值试验与核验（`trials`）

#### 输入

##### 产品流

###### 试验场址用交流电（`trials_power`）

纳入可归属的本地作业用电，包括准备、失败运行、复测及约定范围内的独立复跑。在同一接口记录辅助负荷覆盖。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：通过 cp_trials_power 按 cp_jobs 核对计量或分配的电量 kWh，并换算一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_trials_power`
- 来源：eu-pef-2021

###### 研究工作站资本使用（`workstation_use`）

特定工作站作为具有实质影响的独立资本投入时，记录其使用。将运行小时及设备清单匹配至实际设备，剔除与单列用电或供应商清单重叠的范围。

- 选定流：研究工作站资本使用
- 流属性/单位：时间 / h
- 数量规则：从 cp_workstation 中记录的实际设备占用及作业记录推算可归属的使用小时，含复测。采用有记录支撑的设备使用寿命覆盖范围。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_workstation`
- 来源：eu-pef-2021

###### 托管数值计算服务（`hosted_compute`）

当基准作业由外部供应商运行，且以其交付的计算服务作为清单接口时，纳入该交换。

- 选定流：托管数值计算服务
- 流属性/单位：时间 / h
- 数量规则：按 cp_hosted 使用供应商记录的节点小时。保留节点类别和计数基准。采用与同一工作负荷及接口匹配的可核实供应商清单。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_hosted`
- 来源：eu-pef-2021

### 过程：复核与首次验收交付（`handoff`）

#### 输入

##### 产品流

###### 复核和交付用交流电（`handoff_power`）

纳入验收前可归属的核查、成果包整理和首次交付。研究与交付同时开展时，每个计量时段只分配一次。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：采用 cp_handoff_power 并对可归属的 kWh 换算一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_handoff_power`
- 来源：eu-pef-2021

#### 输出

##### 产品流

###### 已验收的数值投影方法研究成果包（`accepted_study`）

针对约定数学问题交付一份报告及复现材料，并取得来自具名接收方或其授权代表的独立收讫和验收证据。

- 选定流：已验收的数值投影方法研究成果包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_acceptance`
- 来源：oecd-frascati-2015; nasa-saad-projection-1989; nasa-saad-accession

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| direct_work | 本地、共享和先前研究活动 | 使用电表及工作日志按项目、场址、设备和时段细分。直接归属专用工作。共享计量时段采用有证据的可比节点工作负荷份额，不同负荷采用按观测功率加权的时长。有实质差异且可按因果关系归属时，单独核算设施负荷。按各计量总额核对已归属与未归属量。 | eu-pef-2021 |
| avoid_overlap | 外部计算、硬件与支持设施 | 区分供应商节点小时、本地运行小时与设施用电。核查运营方清单是否含电力、冷却、存储和设备制造。仅为未覆盖的可归属活动增设清单行。按匹配接口的工作负荷归属，并在有证据支持的使用寿命内依据实际设备使用分配重要资本投入。 | eu-pef-2021 |
| distinct_deliverables | 受委托的成果包和公开研究产出 | 将服务于同一次验收的报告、基准材料、配套副本及修订作为一个成果包。分开独立委托的范围，并依据实际项目和工作负荷记录核实共享试验。经费、发文数量和数学求解指标本身不能作为分配间接投入的依据。不同项目之间仍有未解决的实质性归属时，披露清单不完整。 | oecd-frascati-2015; nasa-saad-projection-1989; nasa-philippe-numerics-1989; eu-pef-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_formulation_power | formulation | 研究办公用电计量 | meter_record | 项目及场址；电表、供电、时段及 kWh；关联活动与设备使用；共享分配驱动量及覆盖 | 将实际读数或供应商计量与可归属的问题表述工作核对。标明排除或未测的负荷，记录电表分配情况。 | kWh | 每个时段 | 首次可归属的问题表述至研究完成 | 实际研究办公场址 | 每参考流 | 电表读数、项目记录与负荷核对 |
| cp_jobs | trials | 数学试验与作业证据 | job_record | 研究问题及链类；算例或生成器版本、假设、矩阵规模及稀疏性；方法与基线；参数、初始向量、使用时的随机种子、停止准则、精度及软件环境；作业、设备及场址标识、时间戳和实际时长；残差范数、解的核查和失败情况 | 依据实际执行的作业和版本化结果核对试验日志。使用有记录的输入复现代表性算例，并与独立参考结果或考虑条件性的误差核查交叉验证。将实测作业量和模拟量分开记录。 | h | 每个实际作业，含失败及复测 | 准备至约定范围内最后一次核验 | 实际设备及供应商场址 | 每参考流 | 问题说明、环境与运行日志、基准索引及交叉验证记录 |
| cp_trials_power | trials | 试验用电计量 | meter_record | 场址及供电；电表、时段及 kWh；作业与设备标识；基础与辅助负荷覆盖；覆盖缺口及因果驱动量 | 在匹配的活动时间内读取场址或设备电表，或使用同期记录分配实测公共供电。核对专用和共享资源，含另行供给的覆盖范围。 | kWh | 各计量或分配时段 | 所有范围内的准备、试验及核查 | 实际本地试验场址 | 每参考流 | 计量范围、校准、作业对应关系及平衡核对 |
| cp_workstation | trials | 工作站寿命使用份额 | equipment_use_record | 资产和配置；占用时段及分配；小时数；有记录的可用寿命与所提供资本清单的边界 | 根据设备日志核对可归属的使用小时。评估制造及寿命终止阶段的覆盖，剔除已在其他位置计入的运行能耗或硬件。 | h | 各使用时段 | 研究范围内使用工作站的期间 | 实际本地设备场址 | 每参考流 | 资产记录、设备日志及兼容的生命周期清单 |
| cp_hosted | trials | 托管工作负荷 | provider_usage_record | 供应商及场址；服务规格及节点类别；实际作业时长及活跃节点数；单位与计费边界；计量、冷却、存储及硬件覆盖 | 按实际纳入范围的作业核对供应商作业计量和发票。区分物理工作负荷和费用，要求兼容的供应商清单或展开的供应商记录。 | h | 各托管作业 | 所有范围内的托管试验及核查 | 实际供应商计算场址 | 每参考流 | 供应商作业日志、服务定义及有证据的清单边界 |
| cp_handoff_power | handoff | 复核和交付用电计量 | meter_record | 复核与交付活动标识；场址、电表及供电；时段及 kWh；存储或传输覆盖；共享驱动量及供应商范围 | 按复核、准备及交付核对计量记录。披露未覆盖的重要存储、传输或其他公用设施使用，并取得相关供应商记录。 | kWh | 每个时段 | 范围内复核至首次验收交付 | 实际复核、传输与交付场址 | 每参考流 | 电表及工作记录、交付日志和供应商覆盖 |
| cp_acceptance | handoff | 已验收研究产出 | acceptance_record | 协议及具名接收方；验收范围、准则及版本；可执行或能以其他方式复现的方法、基准及结果索引；复核意见；独立的接收方确认及日期 | 将交付材料与约定的问题和证据准则核对。根据接收方验收记录或可追溯的等效记录核实首次验收，确认版本且符合协议约定。 | Item(s) | 首次验收时 | 截至首次验收交付 | 实际项目和获授权的接收方 | 每参考流 | 匹配的协议、版本化交付及接收方验收记录 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| check_stationarity | 数学试验证据 | 对于行随机转移矩阵 P 和行向量近似，在指定容差下核查分量和为 1 且各分量非负，并报告等式 pi P = pi 的残差范数。记录算子约定、关于存在性和唯一性的假设，以及研究声称的收敛条件。使用合适的参考解或有理据且考虑条件性的误差评估检验解的精度。保留达到迭代上限以及负面结果的记录。 | cp_jobs; cp_acceptance | 可复现的平稳向量与收敛证据 | nasa-saad-projection-1989; nasa-philippe-numerics-1989 |
| attribute_electricity | formulation_power; trials_power; handoff_power | 汇总可直接归属的 kWh 和各不重叠共享计量时段的因果分配份额。按每 kWh 对应 3.6 MJ 换算合计值。依据供电总量及供应商已覆盖的范围，核对已分配及未分配的电量。 | cp_formulation_power; cp_trials_power; cp_handoff_power; cp_jobs; cp_hosted | 每参考流的 MJ | eu-pef-2021 |
| reconcile_activity | workstation_use; hosted_compute | 分别汇总符合范围的设备使用小时和匹配的供应商节点小时。以每种同类配置中实测时长乘以活跃节点数计算节点小时，并与供应商记录核对。单列设备时，按可归属使用量占有证据支撑的寿命总使用量的份额计算设备负荷。 | cp_jobs; cp_workstation; cp_hosted | 每参考流的资源使用量 | eu-pef-2021 |
| normalize_inventory | 所有清单行 | 核对项目、电表及供应商范围。以一份已验收成果包为分母，保留各交换单位。将无匹配证据的物质性数量、流身份和份额记为缺口。 | cp_acceptance; cp_formulation_power; cp_trials_power; cp_handoff_power; cp_jobs; cp_workstation; cp_hosted | 每参考流 | eu-pef-2021 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| reproducible_scope | 数学研究证据 | 保留新颖性说明、链与算子假设、基准来源、方法与环境版本、精度、初始向量、基线、停止准则及排除原因。报告收敛局限，并提供独立于残差大小的概率解精度佐证。 | cp_jobs; cp_acceptance |
| traceable_resources | 物理及外购交换 | 标明电表、硬件、时间戳、场址及供应商边界、归属驱动量和未能解释的差额。区分直接测量、分配后测量值、有证据估算、已核实未发生及数量缺失。 | cp_formulation_power; cp_trials_power; cp_handoff_power; cp_jobs; cp_workstation; cp_hosted |
| authorized_delivery | 参考产出 | 将具体交付版本及证据范围关联到原创研究及获授权接收方提供的独立记录。仅凭公开收录、报告日期及资助通知不足以证明验收。 | cp_acceptance |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| verify_study | accepted_study | 核实约定范围及验收材料针对原创数学问题且包含可复现的验证记录。核对确切范围、版本及接收方首次验收证据，每项约定研究仅计一份成果包。 | nasa-saad-projection-1989; nasa-saad-accession; oecd-frascati-2015 |
| verify_numerical_evidence | 数值试验 | 核查基准来源、声明的算子、基线及配置、收敛和停止准则、归一化、非负性及精度证据。保留失败试验并核实交叉验证的适用局限。 | nasa-saad-projection-1989; nasa-philippe-numerics-1989 |
| verify_inventory | 所有清单行 | 按每参考流核对实际作业、供电计量、设备资本及供应商范围、单位换算和分配。核查已知但遗漏的物质性公用设施、设备、存储、运输和废物。将尚未解决的适用交换或归属保留为未完成项。拒绝依据模拟系统、通用额定功率或不匹配的历史基准时间推断的数量。 | nasa-saad-projection-1989; nasa-philippe-numerics-1989; eu-pef-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset |
| allowed_use | 范围、基准设计、研究边界与资源可比时，用于具有证据的数学研究服务清单 |
| excluded_use | 通用数学研发替代数据、生产软件或基础设施清单、模拟系统清单，或按基准运行时间反推历史项目总体能耗 |
| required_metadata | 协议与验收版本、接收方、研究问题、问题表述及基准版本、准确性及失败证据、期间、场址、设备、供应商接口和归属方式 |
| required_quality_disclosure | 资源覆盖、未解决的流身份或数量、缺失的接收方证据、共享工作负荷分配、供应商边界及数学局限 |
| update_trigger | 研究问题、基准集合、核查方法、资源或供应商范围、分配或验收交付边界变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | 联合国统计司，CPC 3.0 解释说明，2025 年 6 月 30 日，印刷页第 404–405 页（81113、81115）、第 410 页（81400）及第 417 页（83141）。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=405 | 数值与计算数学属于数学研发以及相邻软件研发、信息技术服务和自行生产的原创成果边界 |
| nasa-saad-projection-1989 | literature | Youcef Saad，RIACS 技术报告 89.40／NASA-CR-188905，1989 年 10 月。封面及摘要处致谢（PDF 第 5 页）；关于平稳向量和投影的第 1–4 节；第 5 节及表 1，印刷页第 12–14 页（PDF 第 16–18 页）。https://ntrs.nasa.gov/api/citations/19920004525/downloads/19920004525.pdf#page=5 | NCC2-387 下的实际研究、具名协议双方、数学范围以及部分基准试验的已报告运行时间、硬件和收敛证据 |
| nasa-saad-accession | official_guidance | NASA 技术报告库（NTRS），文档 19920004525，收录号 92N13743，承包方报告 NASA-CR-188905。https://ntrs.nasa.gov/citations/19920004525 | 资助研究报告的机构档案收录和标识 |
| nasa-philippe-numerics-1989 | literature | Bernard Philippe、Youcef Saad 及 William J. Stewart，RIACS 技术报告 89.39／NASA-CR-188908，1989 年 10 月。致谢（PDF 第 3 页）；第 6 节和第 6.1 节（PDF 第 22–24 页）；表格符号说明及表 1（PDF 第 33–34 页）。https://ntrs.nasa.gov/api/citations/19920002526/downloads/19920002526.pdf#page=22 | 1,771 个状态基准算例的来源及可追溯性、残差以外的解精度验证，以及已记录试验的范围 |
| oecd-frascati-2015 | handbook | OECD，《弗拉斯卡蒂手册 2015》，第 2 章，第 2.5–2.8 节。https://doi.org/10.1787/9789264239012-en | 原创、存在不确定性、系统性及可移交的研发标准 |
| eu-pef-2021 | official_guidance | 欧盟委员会建议 (EU) 2021/2279，附件 I，第 3.2、4.4.2、4.5 及 4.6 节。https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=consolidation%3A2021H2279%2F20211230_0000010 | 系统边界、电力供应、分配与过程专用初级数据原则 |
