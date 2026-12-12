---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.payroll-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 外包电子薪资核算批次

## 1. 范围与适用性

本方法适用于独立服务商接受雇主已批准的常规发薪周期数据，完成应发至实发工资的核算及异常核对，并交付电子工资单和已核对的薪资汇总台账供验收。员工群组须对应同一雇主、同一薪资管辖区、同一发薪日历及同一申报的计薪规则与处理类型。声明人员范围及实际服务人数。不同处理类型应先拆分，再根据实际批次证据划分环境负荷。劳动关系仍由客户雇主承担。

CPC 3.0 子类 82223 包括在线薪资处理以及薪资台账和相关文件的编制，也包括存款或支票准备、款项缴交和独立档案服务等本参考批次未涵盖的功能。映射范围较窄。一般簿记、打包业务流程管理和人员供应均在边界外。独立税务申报、银行服务和工资拨付、福利管理、历史数据迁移以及临时或跨管辖区薪资批次须另定范围。来源为 `unsd-cpc3-payroll-2026` 和 `unsd-cpc3-payroll-2025`。

一份公开的托管薪资服务说明记录了固定和变动数据的导入、应发至实发工资及工资单的复核、修改和最终批准。本 PCR 以该流程为实际示例，并设置环境核算所需的验收条件。英国指引以电子工资单和适用的应发工资、扣款与实发工资字段为例。实际输出以雇主协议和适用的当地要求为准。来源为 `gcloud-every-payroll-2024` 和 `hmrc-electronic-payslips`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.payroll-services |
| classification_refs | CPC 3.0 82223，薪资服务（较窄范围） |
| covered_products | 针对同一雇主的指定员工群组和同一发薪周期交付的独立外包常规电子薪资核算批次 |
| excluded_products | 人员供应或名义雇主服务、一般簿记、打包管理、税务申报、存款或支票准备、拨付与缴交、独立归档或记录访问，以及纸质交付 |
| representative_product | 已验收的外包电子薪资核算批次 |
| production_route | 已批准的数据 → 校验 → 应发至实发核算 → 核对及更正 → 发布已验收的电子成果 |
| market_state | 合同内的常规薪资批次已关闭，雇主已验收核对后的台账，并留有相应电子工资单的交付凭证 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为同一雇主的指定员工群组编制并交付已核对的薪资台账以及相应电子工资单 |
| How much | 同一常规发薪周期和同一指定员工群组的一个已验收批次。将去重后的实际验收员工记录数量和任何排除项作为限定信息。 |
| How well | 雇主依据已批准的群组名册和范围内数据验收最终版本。逐一核对群组员工的最终工资单及相应的台账记录，检查应发至实发的计算及适用字段，关闭异常并核实安全交付。保留验收凭据和版本关联。 |
| How long or cycle | 从收到已批准的数据至最终验收发布，并声明关闭与更正截止点。多次执行作业仍只计一个产出。 |
| reference_flow_link | `accepted_run` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的外包电子薪资核算批次 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 服务商和雇主的职责；雇主员工群组及纳入标准；去重后的员工记录数；发薪周期起止日期及频率；管辖区和计薪规则类型；常规处理范围和交付渠道；交付和验收版本；更正截止点；托管与职责划分；办公场址及托管区域；观测期和排除项 |

计数单位 `item` 对应一个完整的已验收批次。员工数、作业执行数和工资单数用于描述该批次，不能替代分母。分别报告单一群组参考单位的覆盖范围及底层薪资平台或供应商的覆盖范围。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | 参考产品 | 物品数量 | item | 使用 cp_run 中唯一且已验收的雇主、群组和发薪周期组合键。两项必需成果均通过验收后才计为一个批次。各清单行均使用每参考流的基准。 |
| electricity_unit | office_electricity; hosted_site_electricity | 净热值 | MJ | 在适用电表边界采集 kWh，按 1 kWh 等于 3.6 MJ 换算。保留供电区域和电压。资源使用记录仅支持用电归属划分，不能作为独立的 kWh 读数。 |
| hardware_mass | laptop_share; server_share | 质量 | kg | 将设备实际净质量乘以有凭证的设备制造份额。记录装机配置、分摊期、资源份额及上游制造数据链接。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 雇主交付指定群组、发薪日历和管辖区内批准的变动与计薪数据，以及既有计薪规则和期初余额 |
| starting_condition_role | 前景从服务商接收和校验数据开始，此前的考勤和人事数据形成在常规批次前景之外 |
| product_classification_scope | 现有员工的独立电子薪资核算和记录交付，属于 CPC 3.0 82223 中的子范围 |
| recursive_input_rule | 若另行签约的分包商提供明确范围的薪资处理或最终交付，只记录一次已核实的上游服务，或以展开后的归属活动替代该输入。核对职责划分，避免重复加入同一完整批次。 |
| upstream_dataset_requirement | 对电力、配置的硬件、外购托管和实际废物处理，匹配技术、地区、时间及已纳入的运行环节。纳入归属的支持设施，或明确披露缺失层。 |
| disclosure | 声明期初状态、更正截止点、输出验收、运营和供应商边界、相关留存、未归属的共享负荷，以及排除的阶段或数据缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_payroll_work | 薪资核算前景 | 纳入输入校验、薪资计算、台账与工资单核对、异常处理、与服务相关的失败尝试、重跑及电子交付。纳入归属于已声明关闭窗口的作业日志记录、存储、备份和数据传输。截止点之前对原批次的更正仍归入原批次。单列之后识别的重大更正，并重新审视受影响的数据集声明。 | gcloud-every-payroll-2024; gsf-sci-1-1-0 |
| b_funds_and_services | 输出边界 | 将工资、代扣和扣款计算作为服务商活动纳入。金额作为财务记录。排除执行支付指令或缴款、税务申报、独立的总账过账、雇主侧常规人事和考勤工作、员工生产活动以及员工后续使用工资单。 | unsd-cpc3-payroll-2026; hmrc-electronic-payslips; irs-payroll-provider-roles |
| b_infrastructure | 自有及外购支持服务 | 纳入工作站、已配置的计算资源及可归属的存储、备份、网络、设施和设备负荷。依据实际供电及电表划分电力。对另购托管服务，将其内含的电力、供冷、设备和网络范围与自有总量核对。另行声明截止后归档。 | gsf-sci-1-1-0; ghg-product-standard-2011 |
| b_additional_exchanges | 场址与供应商清单 | 筛查独立计费的网络运行、场所供热、冷却用水、备用燃料、制冷剂逸散、硬件退役及废物移交等实际活动。每项适用交换以匹配单位和证据单独建立原子行，或披露未计量的层。不能直接从外购公用工程推定基本流排放，也不能仅因电子交付推定直接排放。 | gsf-sci-1-1-0; ghg-product-standard-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| intake | 接收并校验雇主输入 | required | 每一范围内批次；跟踪输入版本更正 | 薪资专属前景活动 | 每参考流 |
| calculate | 核算应发至实发工资并处理异常 | required | 记录原始计算和每次更正尝试或重跑 | 薪资专属前景活动 | 每参考流 |
| close | 核对并安全发布已验收成果 | required | 同时要求台账和相应工资单 | 薪资专属前景活动及参考产出 | 每参考流 |
| support | 运行并供给薪资处理基础设施 | required | 记录实际使用的人员与设备、设施、计算资源，涵盖共享资源和供应商层 | 分配至前景的共享或专用支持 | 每参考流 |

前三个过程记录薪资专属活动及验收轨迹。对应的支持交换在 `support` 中按作业标识仅入账一次。若某项活动有专用分表，在支持台账采用该读数并保留活动标签。活动轨迹保留输入版本、中间结果和作业状态。

### 过程：接收并校验雇主输入（`intake`）

#### 输入

##### 产品流

已批准的名册、期初余额、计薪数据和变动文件为信息起点。在 `cp_run` 记录周期、必需字段、重复记录和授权变更的核对情况。

### 过程：核算应发至实发工资并处理异常（`calculate`）

#### 输出

##### 产品流

保留带版本的核算结果和异常日志作为内部记录。即使计算失败或旧版本作废，计算资源和操作工作仍归入同一批次键。

### 过程：核对并安全发布已验收成果（`close`）

#### 输出

##### 产品流

###### 已验收的外包电子薪资核算批次（`accepted_run`）

已验收的台账和电子工资单共同证明该项服务已交付。以受控员工键比对预定群组、已验收台账和交付清单。交付缺漏、暂行台账或被拒版本均不满足条件。

- 选定流：已验收的外包电子薪资核算批次
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_run`
- 来源：`unsd-cpc3-payroll-2026`；`gcloud-every-payroll-2024`；`hmrc-electronic-payslips`

### 过程：运行并供给薪资处理基础设施（`support`）

#### 输入

##### 产品流

###### 薪资处理办公室用电（`office_electricity`）

此处已核实的流标识适用于中国终端用户侧实测电压低于 1 kV 的电网平均交流电。不同地区、电压或供电路线须采用另行核实的交换。将办公室用电归属于操作人员的工作站使用以及可证实的公用办公室负荷份额，避免在设施电表重复记账。

- 选定流：交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流归属的实测办公用电，由 kWh 换为 MJ。见 cp_office。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_office`
- 来源：`ghg-product-standard-2011`

###### 自营托管场址用电（`hosted_site_electricity`）

适用于自营服务器场址，并且实际供电为中国终端用户侧低于 1 kV 的电网平均交流电。其他接口须独立核实。核对实测信息通信设备耗电和设施附加负荷。与办公室共用同一供电接口和电表时，将总量一次划分为彼此不重叠的份额。

- 选定流：交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流归属的实测托管场址用电，由 kWh 换为 MJ。见 cp_host。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_host`
- 来源：`gsf-sci-1-1-0`

###### 外购的薪资应用托管服务（`purchased_hosting`）

适用于第三方提供薪资应用托管服务。记录供应商实际交付的服务单位，以及有凭证可分配至同一群组和周期的该单位份额。若供应商服务单元已包含用电或设备，则以该单元替代重叠交换。供应商采用不同的交易单位时，确定其确切标识及声明的换算关系，或使用能够独立拆分的活动清单。

- 选定流：薪资应用托管服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：每参考流归属的供应商服务单位。见 cp_supplier。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`gsf-sci-1-1-0`；`ghg-product-standard-2011`

###### 薪资操作人员笔记本电脑制造份额（`laptop_share`）

在服务商所有的笔记本电脑用于薪资处理时采用。仅计入实际配置笔记本电脑的制造负荷份额。不同设备和外设需要各自的标识。供应商设备若已包含在外购服务中，其数量保留在该服务内。

- 选定流：便携式笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：每参考流归属的设备净质量。见 cp_assets。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`gsf-sci-1-1-0`

###### 自有薪资机架式服务器制造份额（`server_share`）

在服务商所有的机架式服务器用于薪资处理时采用。分配实际配置的服务器负荷，排除单独入账的存储阵列、供冷设备和网络交换机。有凭证时分别建模供货和退役。

- 选定流：机架式服务器
- 流属性/单位：质量 / kg
- 数量规则：每参考流归属的设备净质量。见 cp_assets。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`gsf-sci-1-1-0`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct_then_shared | 共用资源 | 优先按作业和分表细分，或直接归属有记录的用量。对各剩余资源池选用与物理消耗相关的分配依据，例如按功率加权的人员设备占用时长分配桌面用电，按硬件和负载校正的核心小时分配计算资源，按容量乘时间分配存储。说明依据为何匹配资源池，采用相同的资源时段作为分子和分母，涵盖其他受益方，并明确核对未分配及空闲负荷。缺乏可辩护分配依据的余量仍为数据缺口。 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| a_attempts | 失败或修订工作 | 截至关闭或更正截止点，可归属的工作计入原批次。在多批次样本中，仅当证据表明被取消且无已完成批次的尝试服务于同一服务分层时，才将其负荷归入该层，产出计零。核对无法归属的工作并披露影响。 | gcloud-every-payroll-2024; ghg-product-standard-2011 |
| a_deliverables | 产出及关联服务 | 将最终台账及相应工资单合计为一个已交付服务。在归属负荷前划分另行签约的税务、支付或人事产出。金额和费用不用于物理分配和用量估算。记录无法通过证据拆分的份额。 | unsd-cpc3-payroll-2026; ghg-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_run | close | accepted_run | 验收台账和运行日志 | 假名化的雇主和群组键；周期日期和类型；预期及验收的去重员工数；输入、台账和交付版本；尝试和更正标识；时间；截止点；验收和交付状态 | 在受控访问环境下核对名册、台账和交付记录中同一员工及周期的组合键。记录漏发、重复交付和异常，核实审批人、关闭及最终发布。 | item | 每批次及每次尝试 | 从接收至声明的关闭与更正截止点 | 服务商、纳入的分包商及雇主验收界面 | 每个唯一键只计一个验收单位，按每参考流报告 | 已批准输入和交付确认、脱敏的核对凭证、更正轨迹 |
| cp_office | support | office_electricity | 电表记录及任务日志 | 场址和电压；电表时段与 kWh；直接分表 kWh；设备和工作量；占用时长及其他受益方 | 采用校准的分表或按校准且边界明确的场址电表划分归属份额。单次核对直接归属的负荷与共享余量，以实际任务日志记录负荷及分配依据。 | kWh | 每计量时段及作业段 | 涵盖归属的接收、处理、重跑和关闭的计量时段 | 实际用于薪资处理的办公室 | 每参考流 | 电表边界和校准、分配依据和总量核对 |
| cp_host | support | hosted_site_electricity | 电表读数和设施日志 | 地区及电压；场址及信息通信设备实测 kWh；作业及核心小时；处理硬件；存储字节数与时长；预留资源、日志和备份、网络范围；附加负荷状态 | 按场址总量核对相互独立的计算、存储和网络池。若仅有信息技术设备的实测 kWh，且未另获得经核对的附加负荷，方可使用已核实的同场址同时期用电效率（PUE）。纳入已配置及预留负荷。 | kWh | 每计量时段及作业 | 执行、重试及归属的资源配置与存储直至截止点 | 实际自营服务器场址及地区 | 每参考流 | 计量和附加负荷证据、时段与资源核对及不确定性 |
| cp_supplier | support | purchased_hosting | 服务和供应商活动台账 | 供应商及服务单位；实际交付单位数量；地区和时段；归属用量；包含的用电、供冷、设备、存储、备份和网络；排除项；来源数据 | 依据使用记录核实实际合同单位和消耗份额。获取匹配的供应商清单，分离排除项或重复层。费用、仅含 CO2e 的摘要或仅有 CPU 使用记录均不能建立前景清单。 | item | 每报告期及合同交付 | 相同的服务使用期，包括可归属的重跑和关闭 | 签约平台及实际声明的地区 | 每参考流 | 供应商交付和使用记录、系统边界与上游证据 |
| cp_assets | support | laptop_share; server_share | 设备质量与使用台账 | 资产及配置；去包装净质量 kg；用途及资源份额；有凭证的寿命或预测寿命；所有受益方及累计份额 | 称量实际配置的设备，或使用特定配置的可追溯质量记录。依据实际工作负荷及有论证的装机寿命，计算资源时间份额。核对该寿命期间制造份额及其不确定性。 | kg | 每次设备或配置变更及分摊时段 | 实际或有合理依据的预期装机寿命，并使用观测的批次用量 | 仅限实际自有硬件 | 每参考流 | 资产记录、设备质量和利用量、寿命证明及份额台账 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| interval_share | 共享资源池 | 按场址和时段划分。对每一资源池，将扣除直接归属后的实测总量乘以批次有证据的分配驱动量与所有受益方可比驱动总量的比值，再与该批次直接归属量相加。保留各池、地区、供给渠道与分子单位的区分。 | cp_run; cp_office; cp_host; cp_supplier; cp_assets | 各交换每参考流归属的清单量 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| office_energy | office_electricity | 对办公室电表运用 interval_share，将归属的 kWh 乘以 3.6 MJ/kWh。 | cp_run; cp_office | 每参考流的 MJ | ghg-product-standard-2011 |
| host_energy | hosted_site_electricity | 对场址用电运用 interval_share。仅有信息技术用电实测值且同场址同时期的 PUE 有凭据时，将相匹配的归属 IT 用电 kWh 乘一次无量纲场址 PUE。设施总能耗已涵盖附加负荷时，不用 PUE。将结果 kWh 乘以 3.6 MJ/kWh。 | cp_run; cp_host | 每参考流的 MJ | gsf-sci-1-1-0 |
| hosting_units | purchased_hosting | 将实际交付单位数乘以同一交付时段及资源中以凭证支持的批次份额，并核对所有受益方。不得再加已由链接的供应商清单涵盖的用量。 | cp_run; cp_supplier | 每参考流的 item | gsf-sci-1-1-0; ghg-product-standard-2011 |
| device_share | laptop_share; server_share | 将实际配置设备净质量乘以有凭证的批次在设备寿命分摊池中所占的资源时间份额。汇总所有受益方和各时段份额，其累计值不得超过一。对预估寿命量化敏感性并核对后续更新。 | cp_run; cp_assets | 每参考流归属的各设备 kg | gsf-sci-1-1-0 |
| matching_runs | 汇总数据集 | 针对重复且相匹配的批次，按发薪日是否处于声明的观测窗口选择计划发薪周期。每个纳入批次均跟踪至其截止点，即使采集期超出抽样窗口。汇总这些批次及相关取消尝试中归属的可比交换量，包括可归属的失败及返工，再除以在同一抽样集合内已验收唯一批次键的正数计数。保留各单独批次的数据以及群组规模和规则类型范围。 | cp_run; cp_office; cp_host; cp_supplier; cp_assets | 每参考流的各交换固有单位 | ghg-product-standard-2011; gsf-sci-1-1-0 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_acceptance | accepted_run | 核实一套完整的已验收成果，包括雇主签核和交付凭证。在获授权的访问环境下保留审计关联，下游清单只含汇总数量、覆盖范围、时间戳或可复核的引用，不含员工标识、工资、扣款、凭据或工资单。 | cp_run |
| dq_pool_trace | 共享资源 | 将已分配、其他受益方和未分配的用量与实际电表或供应商资源池核对，记录分配依据和余量。共享份额重要时，以合理的其他依据进行敏感性检验。分别报告实测层和估算层及其不确定性。 | cp_office; cp_host; cp_supplier; cp_assets |
| dq_scope_match | 重复批次或比较 | 确认群组规模、常规周期、管辖区、计薪及异常复杂度、服务范围和技术边界具有可比性。保留实际类型分布和排除项。没有适当的一手记录，不得按员工人数线性推算工作量。 | cp_run; cp_host; cp_supplier |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_acceptance | accepted_run | 核对一个雇主、指定群组、一个常规周期、已声明的计薪规则类型以及唯一键的一次最终验收。核查群组对账、最终台账与工资单的关联及交付完成情况。不得将重复、取消、暂行或未验收批次计作产出。 | gcloud-every-payroll-2024; hmrc-electronic-payslips |
| v_attempts | cp_run; matching_runs | 核实每次纳入的尝试或更正归属至原批次或有证据支持的匹配分层。除非另有独立且合格的已验收批次，否则不另计产出。计算平均值前，按同一抽样集合及截止记录核对分子与为正的验收计数。 | gcloud-every-payroll-2024; gsf-sci-1-1-0 |
| v_supply | support | 核对电表与供应商范围不重叠、kWh 至 MJ 换算、所用 PUE 的证据、设备份额和电网匹配。份额分子及分母须处于同一时段。适用输入标识、计量读数、余量归属或上游证据有缺口时，标记为不完整。 | gsf-sci-1-1-0; ghg-product-standard-2011 |
| v_service_scope | 适用性和报告 | 检查记录中的独立薪资核算及合同排除项。将劳动关系、资金划转和总账活动与前景产出及负荷区分。有效参考流和已核实运行清单无法证明法律合规、环境等效或全生命周期覆盖。 | unsd-cpc3-payroll-2026; irs-payroll-provider-roles; ghg-product-standard-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一个已验收常规电子薪资核算批次的前景清单，包含明确上游链接和质量披露 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 群组、周期、计薪规则类型、服务和交付边界相匹配的薪资服务投入 |
| excluded_use | 整体经济或人员供应代理数据、薪资税或工资拨付模型、员工工作清单、群组或服务范围不匹配的比较，以及存在遗漏层时作为完整生命周期使用 |
| required_metadata | 参考流限定信息、受控引用的验收凭证、验收批次和记录的尝试次数、活动及电表和供应商边界、实际办公与电网地区、分配依据、更正截止点和上游链接 |
| required_quality_disclosure | 数据期间、一手数据和估算部分、范围和代表性、余量和不确定性、省略的排放与资源、未解决标识和供应商缺口 |
| update_trigger | 群组、计薪规则或周期、服务商职责、关闭或交付范围、计算架构、选用的分配依据、场址或供电改变，以及工作量或验收数据发生实质更正 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-payroll-2026 | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2026 年 10 月，CPC3 表第 3657–3658、3676、3866 行；https://unsdsna.azure-api.net/files/pages/cpc/CPC_Ver3_Exp_Notes_2026-10-23_for_Website.xlsx | 独立薪资处理和文件服务、其他更广功能，以及与簿记、打包管理和长期人员供应的区分 |
| unsd-cpc3-payroll-2025 | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 412 页；https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=412 | 核实 82223 的纳入与排除项，为同一分类的早期发行版本 |
| gcloud-every-payroll-2024 | handbook | Every，薪资服务说明，2024 年 4 月，第 4、5 节；https://assets.applytosupply.digitalmarketplace.service.gov.uk/g-cloud-14/documents/720505/886175233948090-service-definition-document-2024-05-02-0837.pdf | 输入交接、核算、记录审核、更正、已签核成果和合同职责划分的一手服务实例，不提供行业活动量估计 |
| hmrc-electronic-payslips | official_guidance | 英国税务海关总署，薪资核算指引：工资单；https://www.gov.uk/running-payroll/payslips | 电子工资单交付，以及英国应发工资、扣款和实发工资字段示例 |
| irs-payroll-provider-roles | official_guidance | 美国国税局，第三方付款安排：薪资服务商和申报代理；https://www.irs.gov/government-entities/third-party-payer-arrangements-payroll-service-providers-and-reporting-agents | 说明美国外包关系中雇主仍承担职责，付款和税务活动可单列 |
| gsf-sci-1-1-0 | standard | Green Software Foundation，软件碳强度规范 v1.1.0，能耗、隐含排放、边界和量化；https://sci.greensoftware.foundation/ | 计量和分配计算用电与硬件，处理设施附加负荷；无默认 PUE、排放或硬件用量 |
| ghg-product-standard-2011 | standard | WRI/WBCSD，产品生命周期核算与报告标准，第 7–9 章；https://ghgprotocol.org/product-standard | 边界完整性、采集及按细分与物理依据分配。本 PCR 自行定义服务参考基准，不宣称符合该标准。 |
