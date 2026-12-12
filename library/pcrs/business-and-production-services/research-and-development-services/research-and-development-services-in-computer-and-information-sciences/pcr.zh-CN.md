---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-computer-and-information-sciences
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 面向高性能计算工作负载的 OpenACC 到 OpenMP 编译器转换研究

## 1. 范围与适用性

本 PCR 涵盖一项向明确接收方交付的约定研究，考察 C 或 C++ 编译器原型如何针对受控高性能计算（HPC）工作负载，将声明的 OpenACC 指令子集转换为 OpenMP。研究需要明确提出问题，考察转换是否保留可观察的程序行为，以及在何种已声明的平台和工作负载条件下能够达到可比性能。研究应开发或改造原型，按预先声明的对照矩阵开展试验，并移交有关正确性、性能和未支持情形的可复现证据。若交付证据回答了约定问题，且接收方接受了记录的范围，结果为负面或存在局限的研究也适用（oecd-frascati-2015）。

橡树岭国家实验室（ORNL）的 Joel Denny、Seyong Lee 和 Jeffrey Vetter 于 2018 年 11 月在 LLVM-HPC 研讨会上报告了 Clacc 原型。论文说明研究得到美国能源部百亿亿次计算项目（ECP，17-SC-20-SC）支持，并注明 UT-Battelle 与美国能源部的合同 DE-AC05-00OR22725。ECP 能力评估报告第 4.2.11 节将该工作列入 PROTEAS（WBS 2.3.2.09），记录了首批指令子集的转换原型，以及对上游 Clang/LLVM 测试基础设施和 OpenMP 实现的贡献。ECP 软件技术计划通过 PROTEAS 接收了进展记录。2017 年 12 月 5 日，Denny 将编译器设计备选方案发送至 Clang 开发者邮件列表征求技术反馈。后续的 ECP 报告记录了提交至上游 Clang/LLVM 的具体改进。建模具体前景研究时，须根据适用的工作说明或里程碑以及接收方或其获授权代表的记录，确认实际交付的版本化成果及首次验收（clacc-2018；ecp-st-car-2019；llvm-clacc-rfc-2017）。

2018 年的研究采用 SPEC ACCEL 的 303.ostencil、304.olbm 和 314.omriq 三项基准，对比 Clacc 与 PGI Community Edition 18.4。成功运行的配置均通过输出校验，部分对照配置发生编译失败。测试平台使用 Core i7-7700HQ 主机 CPU 和 GeForce GTX 1050 加速器。多数情形重复运行三次，314.omriq 的参考工作负载在部分配置中仅运行一次。对于 303.ostencil，在一处循环中增加 worker 子句后，修改后的 Clacc 配置性能接近 PGI 多核性能。对于 304.olbm，增加并行子句未改善 Clacc 多核性能。该试验中仅 PGI 执行了 GPU 卸载。2024 年 6 月 14 日首次在线发表的后续论文报告了 Clacc 在 ORNL Frontier（AMD MI250X）和阿贡国家实验室 Polaris（NVIDIA A100）上对 SPEC ACCEL 和 Kokkos OpenACC 基准的评估。后续硬件和工作负载属于独立的一组证据。这些报告说明实际测得的基准表现和实现局限。全研究的资源用量、计量覆盖范围以及具体成果包的签收或验收均需项目记录（clacc-2018；clacc-2024）。

本 PCR 的范围窄于 CPC 3.0 子类 81113，该子类涵盖应用计算、分布式计算与系统软件以及软件工程研发等。按研究所寻求的创新归类。数值或仿真内核可用作试验工作负载。研究须寻求编译器转换或其试验评估方法的进展。排除以数值或计算数学为主的研究（81115）、常规使用现有转换工具、采用成熟方法的应用设计和实施（如 83141）、生产工作负载运行、维护，以及无协议或已知买家而自行研发并拟出售的原创成果（81400）。仅采用开源发布无法确定接收方或验收（unsd-cpc3-2025；oecd-frascati-2015）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-computer-and-information-sciences |
| classification_refs | CPC 3.0 81113; narrower |
| covered_products | 针对受控 HPC 工作负载开展的约定原创 OpenACC 到 OpenMP 编译器转换研究 |
| excluded_products | 数值方法研究；常规软件设计、迁移和部署；生产工作负载；维护；自行研发原创成果及许可 |
| representative_product | 一个经接收方验收的指令转换研究成果包 |
| production_route | 定义转换研究问题和基准设计，开发原型，校验并比较受控工作负载，再移交可复现证据 |
| market_state | 明确的接收方首次有记录的验收的完整版本化成果包 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 移交一项约定的编译器转换研究及其原型、基准和校验证据 |
| How much | 一个完整且已验收的研究成果包 |
| How well | 声明指令和平台，原型与对照配置可追溯，提供输出正确性准则及观察结果、可比的性能试验及局限 |
| How long or cycle | 从首次可归属的研究设计到首次验收交付的一个研究周期，包括范围内的失败尝试、复跑和修订 |
| reference_flow_link | accepted_study |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经接收方验收的指令转换研究成果包 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 协议与明确的接收方; 研究问题、创新性和不确定性; 源语言和标准版本; 指令子集和转换模式; 原型提交、编译器和运行时配置及对照配置; 工作负载版本和输入规模; 节点、设备和实际运行位置; 输出验收准则、失败和重复试验处理; 可比计时区间、结果和局限; 研究期间、场址和供应方覆盖范围; 接收方的验收准则和记录 |

将版本化报告、研究原型及复现材料合计为一个已验收成果包。提交记录、构建次数、作业次数、基准分数、论文、许可和资金金额均作为描述性记录。应在前景数据包中声明必需限定信息。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | accepted_study | 物品数量 | Item(s) | 依据 cp_acceptance 计一个已验收成果包。修订和中间移交均计入同一已验收交付物。 |
| reference_basis | 所有清单流 | 声明的服务成果包数量 | Item(s) | 各交换量均按已验收的参考流归一化，保留分子单位及实际物理或服务接口。 |
| electricity_conversion | development_power; experiment_power; handoff_power | 能量 | MJ | 保留可归属的 kWh 电表读数，按 1 kWh = 3.6 MJ 换算一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已同明确的接收方约定研究问题，识别已有编译器和运行时，并声明初始负载范围 |
| starting_condition_role | 首次可归属的研究设计和原型开发，并将既有工具及基准作为背景输入 |
| product_classification_scope | CPC 3.0 子类 81113 的计算机和信息科学试验性编译器研究 |
| recursive_input_rule | 在实际交付接口将外购研究或计算投入连接至经核查的供应方清单。若展开了等效的供应方活动，移除重复的外购服务清单。 |
| upstream_dataset_requirement | 匹配实际电力供应、场址、日期、主机和加速器类别，以及供应方节点配置和包含的服务。将其他重要交换追溯到实际输入或处理接口。 |
| disclosure | 记录研究与接收方边界、软件与负载来源、作业及硬件位置、计量覆盖、供应方接口、排除项、分配和不确定性。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| research_boundary | 研究设计至验收交付 | 纳入可归属的指令分析、设计、代码修改、构建、基准准备、比较、复现校验、失败作业与复跑、评审、修订及首次验收移交。包括本研究对已有软件或负载进行的准备。独立开展的既有开发作为背景。排除后续产品部署、终端用户计算及验收后支持。 | clacc-2018; ecp-st-car-2019; oecd-frascati-2015 |
| comparable_work | 测试配置和复跑 | 在负载、输入、正确性容差和计时区间一致的已定义分组内比较。声明编译器与运行时版本和参数、指令变更、主机和目标设备、预热、重复次数及离散程度。区分实际设备卸载与回退到主机，并记录编译失败、输出不匹配和未能判定的结果。披露跨平台或负载发生变更时比较的局限。 | clacc-2018; clacc-2024 |
| physical_resources | 实际服务和物理接口 | 分别采集研究各阶段有证据的电力、设备占用及外部算力服务。当本地开发设备、评审设备或外部构建属重要投入时，采用同样的设备及供应方归属规则，将观测到的各项交换加入相应过程。在已计接口之外，如属重要交换，逐项加入存储、网络、出行、材料、废水、冷却供应或废物。使分配对应实际作业、场址及计量仪表。工作负载模拟的问题领域、观测到的加速比和潜在未来节省量均为研究证据。仅有额定功率限制或基准运行时间无法代替用电量计量。 | clacc-2018; clacc-2024; eu-pef-2021 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| development | 研究设计、转换原型开发和构建 | required | 约定问题要求原创性地研究指令转换 | 前景研究 | 每参考流 |
| experiments | 受控基准试验与复现 | required | 比较并校验声明的转换和对照配置 | 前景研究 | 每参考流 |
| handoff | 证据评审和首次验收交付 | required | 整理研究证据并取得可追溯的验收记录 | 前景研究 | 每参考流 |

### 过程：研究设计、转换原型开发和构建（`development`）

#### 输入

##### 产品流

###### 开发用交流电（`development_power`）

在实际供电接口纳入可归属至研究设计、编译器开发、基准准备及原型构建的电力。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：按 cp_development_power 核对可归属的 kWh，并换算一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_development_power`
- 来源：eu-pef-2021

### 过程：受控基准试验与复现（`experiments`）

#### 输入

##### 产品流

###### 试验用交流电（`experiment_power`）

在声明的计量接口纳入直接运行的试验设备和可归属的设施负载用电。确认是否已覆盖主机、加速器、空闲负载和辅助设备。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_experiment_power 对照 cp_jobs 核对，涵盖准备、失败试验、预热和复跑。将可归属的 kWh 换算一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_experiment_power`
- 来源：eu-pef-2021

###### 试验主机固定资产使用（`host_capital_use`）

若主机设备属于重要投入且可单独归属，应单独建模。使清单与实际的主机类别及其包含范围匹配。

- 选定流：试验主机固定资产使用
- 流属性/单位：时间 / h
- 数量规则：按 cp_host 采用声明的分配依据记录可归属的占用或预留容量，并采用有证据的使用寿命分母。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_host`
- 来源：eu-pef-2021

###### 试验加速器固定资产使用（`accelerator_capital_use`）

纳入属于重要投入且需单独建模的加速器固定资产使用。记录物理设备及分区映射，检查是否已包含在主机设备或外部服务清单中。

- 选定流：试验加速器固定资产使用
- 流属性/单位：时间 / h
- 数量规则：按 cp_accelerator 核对物理设备时间和有证据的使用份额。将逻辑分区作为底层设备的份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_accelerator`
- 来源：eu-pef-2021

###### 外部运营的 HPC 算力服务（`external_compute`）

若在供应方清单接口建模，纳入单独交付的算力服务。适用时，计入根据研究设施使用协议取得且有记录的资源配额。

- 选定流：外部运营的 HPC 算力服务
- 流属性/单位：时间 / h
- 数量规则：依据 cp_external，保留节点类别与数量，或保留供应方实测的配额单位及按其记录换算为节点小时的方法。连接匹配的供应方清单。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_external`
- 来源：eu-pef-2021

### 过程：证据评审和首次验收交付（`handoff`）

#### 输入

##### 产品流

###### 评审和交付用交流电（`handoff_power`）

纳入本研究成果准备、答复接收方评审意见和首次验收的电子移交所用电力。依据实际资源记录分配重叠的试验和交付活动。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：按 cp_handoff_power 核对可归属的 kWh，并换算一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_handoff_power`
- 来源：eu-pef-2021

#### 输出

##### 产品流

###### 经接收方验收的指令转换研究成果包（`accepted_study`）

移交约定范围的研究报告、版本化原型和可追溯的复现证据。记录接收方首次验收及其所验收的版本。

- 选定流：经接收方验收的指令转换研究成果包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_acceptance`
- 来源：clacc-2018; ecp-st-car-2019; oecd-frascati-2015

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| separate_study_work | 共享开发、构建及算力 | 按研究、作业、设备、场址和时段细分。专用活动直接归属。对实际共享的计量仪表，仅当负载可比时使用工作负载份额。负载差异较大时，使用有记录的实际功率加权占用时间。将已归属份额和未分配余额与各实测总量核对。重要的未核实时段保留为数据缺口。 | eu-pef-2021 |
| align_interfaces | 主机、加速器、供应方和设施负载 | 分别记录主机小时、设备小时和节点小时。采用处于同一物理设备层级且占用定义一致的分配依据和寿命分母。核对分区份额和主机、设备计量覆盖。交付的供应方服务或其展开的供应过程只计一次，仅另计其中未涵盖的设施电力、冷却、存储和托管设备。 | eu-pef-2021 |
| no_study_credit | 研究成果和后续使用 | 一个验收成果包中的报告、原型和相关上游贡献均作为支撑材料。存在另行委托的交付物时，按记录的因果关系细分。资金、预期采用量、基准加速比及假设替代的生产均不冲减前景交换量。 | clacc-2018; ecp-st-car-2019; eu-pef-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_development_power | development | development_power | 电表及项目日志 | 场址、电表、设备、时段、kWh、项目或构建编号及份额 | 将实测时段关联至可归属活动，或采用有证据的份额。各可归属时段只汇总一次。 | kWh | 每个适用时段 | 从首次设计到可归属的构建 | 实际开发供电接口 | 每参考流 | 电表标识、覆盖范围和核对结果 |
| cp_jobs | experiments | experiment_power | 调度、构建及基准日志 | 作业和项目、源代码及二进制、参数、负载版本及输入、平台及设备、预留及占用时间、实际卸载、输出校验、计时区间、失败及重复状态 | 记录比较矩阵，将所有试验关联至调度或本地作业证据，保留独立作业和失败记录，仅将可比观测值归为同一计时组。 | h | 每次试验 | 准备、运行及要求的复跑 | 实际运行的主机及设备 | 每参考流 | 来源、调度或本地日志及校验证据 |
| cp_experiment_power | experiments | experiment_power | 电表及时间同步的作业日志 | 电表及场址、作业、起止时间、实测 kWh 或带时间戳的功率及间隔、主机与设备覆盖、并行负载 | 采用分时段电能或对观测时段内的实测功率积分，与 cp_jobs 核对。每个接口的同一时段只取一次计量。 | kWh | 每个实测时段 | 全部可归属试验 | 本地计算或未包含的设施供电 | 每参考流 | 电表覆盖范围、采样和共享负载日志 |
| cp_host | experiments | host_capital_use | 设备台账及占用记录 | 主机标识和类别、包含设备、占用小时数、项目份额及寿命容量 | 将占用记录关联至匹配的设备清单及使用分配依据。按设备类别和可兼容的边界汇总可归属的主机时间。 | h | 每个可归属时段 | 试验阶段 | 实际主机 | 每参考流 | 实际占用记录及设备寿命 |
| cp_accelerator | experiments | accelerator_capital_use | 设备清单及分配日志 | 物理设备编号、分区映射、占用小时数、份额、分配依据及寿命容量 | 将分区和设备日志对应至设备边界及相关作业。核对分区份额后汇总可归属的物理设备小时。 | h | 每个可归属时段 | 使用加速器的试验 | 实际加速器 | 每参考流 | 分配记录、设备覆盖及使用寿命 |
| cp_external | experiments | external_compute | 供应方对账单及调度账户 | 场址、服务协议、作业及配额编号、机器及节点类别、分配节点数量、耗时、包含的服务 | 将归属项目的供应方服务时间与试验日志及供应方清单核对。仅按场址和节点类别汇总可兼容的交付服务单位。 | h | 每次外部作业 | 本研究范围内的外部作业 | 实际供应方服务接口 | 每参考流 | 供应方记录、接口及覆盖范围文档 |
| cp_handoff_power | handoff | handoff_power | 电表及交付日志 | 场址、电表、时间戳、kWh、评审和移交活动、范围及份额 | 将实测时段关联至可归属的交付活动，或采用有证据的份额。可归属份额只汇总一次。 | kWh | 每个适用时段 | 从评审到首次验收移交 | 实际交付供电接口 | 每参考流 | 电表覆盖及交付日志 |
| cp_acceptance | handoff | accepted_study | 协议及验收记录 | 提供方、明确的接收方及其权限、范围、准则、验收版本、成果清单、验收日期和局限 | 将研究协议、交付记录和授权验收记录关联至各成果包。已验收成果包计一次，中间版本保留为证据。 | Item(s) | 首次验收 | 约定研究周期 | 实际交付方与接收方 | 每参考流 | 验收记录和稳定的版本引用 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| package_total | 所有清单流 | 将各可兼容分子单位下的可归属交换总量除以验收成果包数量。一个参考流的除数为 1。单独建模的场址、设备类别和供应方接口分别保留。 | cp_acceptance；可归属的交换量 | 每 Item(s) 的交换量 | eu-pef-2021 |
| energy_total | development_power; experiment_power; handoff_power | 将不重叠的测量时段归属本研究，并将 kWh 乘以 3.6 换算成 MJ。若对采样功率积分，应以实际有记录的 h 时段对实测 kW 积分求 kWh。标记未匹配或缺失的时段。 | cp_development_power; cp_experiment_power; cp_handoff_power; cp_jobs | 每 Item(s) 可归属的 MJ | eu-pef-2021 |
| equipment_total | host_capital_use; accelerator_capital_use; external_compute | 固定资产使用份额由设备占用时间乘以有证据的项目份额计算，分配上游固定资产负荷时与匹配的可用寿命时间对应。外部服务采用记录的交付节点小时，或在供应方记录支持时用分配节点数乘以耗时。 | cp_host; cp_accelerator; cp_external; cp_jobs | 每 Item(s) 分别记录主机小时、加速器小时及外部服务节点小时 | eu-pef-2021 |
| benchmark_comparison | 试验报告 | 仅在可比且通过正确性检查的分组内比较实测耗时比，声明计时区间和统计量。单独记录失败及不可比的组。报告中的比值不计入资源清单。 | cp_jobs；输出校验证据；对照配置定义 | 限定范围的比较及复现证据 | clacc-2018; clacc-2024 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| comparison_trace | 所有基准观测 | 保留代码及负载来源、平台和计时设置、成功与失败的试验，以及比较可复现性的证据。 | 成果清单、基准方案、作业及输出日志、结果汇总 |
| physical_trace | 实物资源记录及供应方服务 | 匹配计量接口、场址、时段、运行方和主机或设备覆盖范围。将重要记录的缺失量在数据集评估中列为未解决。 | 电表记录、调度及设备记录、分配及供应方覆盖证明 |
| acceptance_trace | accepted_study | 确认明确的接收方针对约定问题和条件验收了指定版本。 | 协议、交付及含版本或成果摘要值的接收方记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| confirm_study | 参考产出 | 校验原创指令转换研究范围、版本化证据、匹配的接收方记录及成果包数量为 1 Item(s)。无法确认验收或研究范围时，参考产出声明仍不完整。 | unsd-cpc3-2025; oecd-frascati-2015; ecp-st-car-2019 |
| confirm_comparison | 基准证据 | 检查声明的研究问题、所支持的指令范围、期望输出或容差、匹配的对照配置、实际设备运行位置、复跑处理及失败证据。结论限于配置证据能支持的范围。 | clacc-2018; clacc-2024 |
| reconcile_resources | 清单及计算 | 校验以成果包为基准且电能只换算一次，与时段及资源记录核对。检查分配份额和计量范围是否符合物理条件，避免对供应方、节点、加速器或计量接口重复计量。明确标记未解决的重要交换量、流标识和范围。 | eu-pef-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 每个经接收方验收的指令转换研究成果包的前景清单 |
| downstream_use | 对声明的工作负载、场址、设备及供应条件下交付的等效约定编译器研究建模 |
| allowed_use | 归属有记录的研究资源，以及在披露局限的前提下比较范围相当的研究 |
| excluded_use | 通用计算机科学研发现成替代数据、生产软件运行或分发、整个设施或终端用户清单、从基准加速比推算节能 |
| required_metadata | 协议、明确的接收方、验收版本、问题、原型和对照配置、负载、平台、输出准则及重复处理、服务期间、场址和资源归属 |
| required_quality_disclosure | 试验及计量覆盖的局限、对照与可移植性限制、失败和复跑、供应方重叠、未解决数量及分配 |
| update_trigger | 接收方验收范围、研究问题、原型或对照配置、声明的工作负载或平台、分配、计量覆盖或资源供应方变更 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | 联合国统计司，《CPC 3.0 解释说明》，2025 年 6 月 30 日，第 404–405、410 和 417 页，子类 81113、81115、81400 和 83141。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=404 | 计算机与信息科学研发范围、相邻数学研发、自行研发原创成果及应用开发 |
| clacc-2018 | literature | Joel E. Denny、Seyong Lee 和 Jeffrey S. Vetter，Clacc: Translating OpenACC to OpenMP in Clang，LLVM-HPC 2018，第 18–29 页。第 III 节和图 4–6（PDF 第 10–12 页），第 VI 节（PDF 第 12 页）。https://www.osti.gov/servlets/purl/1489555#page=10 | 原创研究原型、受控对照观察、编译失败、贡献方及 DOE/ECP 支持 |
| ecp-st-car-2019 | official_guidance | ECP，《软件技术能力评估报告》，ECP-RPT-ST-0001-2019–Public，第 4.2.11 节，WBS 2.3.2.09，印刷页 90–91（PDF 第 103–104 页），Recent Progress。https://www.exascaleproject.org/wp-content/uploads/2019/02/ECP-ST-CAR.pdf#page=103 | 接收 ECP 计划以及所报告的原型、基准研究和上游贡献 |
| llvm-clacc-rfc-2017 | literature | Joel E. Denny，Clang 开发者邮件列表，2017 年 12 月 5 日，Design Alternatives 和 Conclusions 节。https://lists.llvm.org/pipermail/cfe-dev/2017-December/056222.html | 可追溯的早期研究设计备选方案移交，供 Clang 开发者评审 |
| clacc-2024 | literature | Joel E. Denny 等，Clacc: OpenACC for C/C++ in Clang，IJHPCA 38(5)，第 427–446 页，2024 年 6 月 14 日首次在线发表，摘要。https://doi.org/10.1177/10943420241261976 | 后续 Frontier 和 Polaris 的基准覆盖范围及编译模式 |
| oecd-frascati-2015 | handbook | OECD，《弗拉斯卡蒂手册 2015》，第 2 章，第 2.5–2.8 和 2.68–2.74 节。https://doi.org/10.1787/9789264239012-en | 原创性、不确定性、系统性和可复现性，以及与常规软件工作的区分 |
| eu-pef-2021 | official_guidance | 欧盟委员会建议（EU）2021/2279，附件 I，第 3.2、4.4.2、4.5 和 4.6 节。https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=consolidation%3A2021H2279%2F20211230_0000010 | 系统边界、电力供应、分配和前景数据质量 |
