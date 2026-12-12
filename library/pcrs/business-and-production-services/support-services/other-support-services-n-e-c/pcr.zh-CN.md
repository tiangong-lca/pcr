---
pcr_id: pcr.business-and-production-services.support-services.other-support-services-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 基于实时速记的经认证电子庭外证言笔录服务

## 1. 范围与适用性

本规则适用于外部速记服务供应方根据委托，通过参与实际庭外证言录取并进行现场速记，提供一份经认证的电子证言笔录。供应方负责现场速记、编制与核查笔录、按约定办理审阅与更正、认证，并向获授权接收方安全交付电子版。速记员可在实体地点或远程参与并实时速记。记录实际参与方式及各方职责。美国佛罗里达南区联邦地区法院 D.E. 191 第 11–13 页记载了一次实际发生的证言录取，Universal Court Reporting 的发票列有速记员出席、笔录原件和一份经认证笔录，并分别列出加急、证物处理、诉讼支持以及电子处理和交付等费用。这份材料证明速记和笔录服务确有发生，并反映发票所区分的服务项目。诉讼费用建议未提供接收方的验收记录，也未提供设备、参与方式、用电或传输的计量数据。［来源：`flsd-de191`］

CPC 3.0 子类 85999 包括庭审记录等专业速记服务。本规则只覆盖其中较窄的庭外证言笔录服务。CPC 85939 包含独立提供的文件编制、编辑或转写，明确排除专业速记服务。普通复制是 CPC 85932 下的独立服务。排除对既有录音的独立转写、单独销售的复制或印刷、仅音频或仅视频的记录及交付、实时字幕、未提供所定义庭外证言笔录的公共速记、庭审记录、裁判活动、律师工作、独立口译、证人活动和会场运营。速记员基于原始速记编制笔录时必需的排版和核查纳入服务。［来源：`unsd-cpc3-stenotype`、`unsd-cpc3-office`、`flsd-de191`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.other-support-services-n-e-c |
| classification_refs | CPC 3.0 85999，较窄范围 |
| covered_products | 由外部速记供应方通过原始现场速记提供的一份独立委托、认证并以电子方式交付的庭外证言笔录 |
| excluded_products | 独立转写文件或录音、复制、录像、单独销售的证物处理、庭审记录、法律程序和独立提供的其他职责 |
| representative_product | 外部速记员参加一次庭外证言录取并实时速记，向委托方或获授权接收方提供经认证且已验收的电子证言笔录 |
| production_route | 接单并明确职责 → 参与证言录取并速记 → 编制、审阅与更正笔录 → 认证、安全交付与核实验收 |
| market_state | 已完成、认证、验收且交接有据可查的一项电子笔录服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 提供一份经认证的电子庭外证言笔录，供应方的速记员实际参加该次证言录取 |
| How much | 一份通过验收的经认证电子庭外证言笔录 |
| How well | 对照委托和实际证言录取记录核对原始速记覆盖，完成约定的审阅及更正，将认证关联至已交付并通过验收的版本，并依据声明的标准核实获授权接收方的验收 |
| How long or cycle | 从供应方接受委托及开展相关准备，到实际参与证言录取、编制、审阅、认证，直至电子交付得到有记录的验收 |
| reference_flow_link | `accepted_transcript` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的经认证电子庭外证言笔录服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 经假名化的委托及证言录取编号; 供应方、速记员、认证方和获授权接收方的职责与资质状态; 实际参与方式; 参与及服务地点或地区; 实际服务期间; 有效速记时长; 笔录覆盖范围和页数统计规则; 最终版本标识; 审阅及更正状态; 认证状态; 交付方式与验收证据; 独立提供的服务职责及排除项; 资源计量和共享资源池边界 |

原生参考单位为 Item(s)，本文记作 `item`。每项委托对应的一次证言录取只计一个已经通过验收的最终版本。草稿、更换有缺陷的版本、重发、接收方下载或复制同一版本均不增加参考产出。时长和页数表征服务特征。美国佛罗里达南区联邦地区法院 D.E. 104 第 20 页记载了另一项实际发生的经认证庭审笔录服务，其计费页数包括正文前页、认证页和索引页。应说明本项证言笔录页数的统计范围。［来源：`flsd-de104`］

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | 参考产品 | 物品数量 | item | 每一参考流为一份符合条件的经认证最终电子证言笔录。使用 cp_release 确认速记、认证、已交付版本及验收属于同一委托和同一次证言录取。 |
| operational_basis | 前景交换 | 原始计量流属性 | 每参考流的适用交换单位 | 将追溯和分配所得资源量按同一声明资源池和期间内的合格验收笔录数归一化。资源总量包括未通过验收的尝试和可归属的返工。只有在特定资源的因果关联有证据支持时，方可将时长和已传输数据量用作物理驱动因素。页数作为描述性元数据报告。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 独立速记供应方已接受实际委托，明确证言录取任务及其认证、审阅、交付和验收要求 |
| starting_condition_role | 从参与原始速记的可归属准备工作开始，至最终认证电子笔录通过验收为止，包括同一委托内的必要返工、重试与更正 |
| product_classification_scope | CPC 3.0 85999 专业速记类法庭记录服务，本文限于基于原始实时速记的经认证电子庭外证言笔录 |
| recursive_input_rule | 将外购速记或后台服务关联到同一委托，选取外购服务或其底层清单其中一个层级建模。把内部交接与相关活动关联，最终验收的委托只计一次。 |
| upstream_dataset_requirement | 每项物理或采购交换必须匹配实际技术、服务覆盖范围、单位、地区和期间。将电力、设备制造维护及报废、出行和传输逐项与供应商的覆盖范围核对。 |
| disclosure | 声明实际供应方和供应商职责、地点和服务边界、纳入的委托活动、数据缺口、交付方式及独立提供的共同服务。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_primary_capture | 原始现场速记 | 纳入供应方的准备、实际速记、由供应方操作的设备及其可归属出行和资源使用。单独识别独立提供的场地、远程会议托管、证人、口译、律师、裁判和录像活动。仅纳入供应方为交付本笔录所需的外购投入份额。 | unsd-cpc3-stenotype; unsd-cpc3-office; flsd-de191 |
| b_close | 笔录制作与交接 | 纳入原始速记笔录所必需的编制、排版与核查，约定的审阅及更正、认证，以及直至验收的可归属安全交付与重试。识别适用的委托要求和程序条件。美国联邦民事诉讼规则第 30 条举例说明该程序下分别进行的审阅、认证和交付。 | flsd-de191; us-frcp30 |
| b_split | 独立交付产出与场地投入 | 单独识别独立提供的副本、经整理的证物、验收后可选的存档访问、诉讼支持和视频。仅纳入本项服务必要的供应方准备工作或安全存储，并限于服务期间。场地或网络供应商如为本项服务提供重要投入，应纳入可归属份额，并记录责任归属及其与已计量供应方负荷的重叠。 | flsd-de191; jrc-ilcd-allocation |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| capture_deposition | 准备并参与证言录取 | required | 供应方办理委托并核实实际采用速记的证言录取场次 | 委托准备、实时速记、速记材料保管和可归属出行 | per reference flow |
| prepare_transcript | 编制与核查原始笔录 | required | 供应方将速记记录转成笔录，并完成约定的审阅与更正 | 笔录编辑、核查和更正 | per reference flow |
| release_transcript | 认证并交付笔录 | required | 认证及实际的安全电子交付与验收通过的最终版本相关联 | 认证、版本控制、交付和验收 | per reference flow |
| operate_reporting | 量化可归属的运营资源 | required | 追溯有关场址和供应方的直接及共享交换 | 资源归属、供给关联及查重 | per reference flow |

将委托、过程记录与资源池关联，同时保护笔录内容。以下流卡包含主要可识别交换。应按出行方式核查实际供应方出行，并筛查设施、可归属至交付的外购会议与托管服务、实际运输燃料、印刷耗材、电池、维修、报废及废物流。使用匹配的供应商数据或直接记录分别为每项适用的重要交换建模。人工工时、时长及页数保留为活动数据，设备生命周期与运行消耗各计一次。针对每种实际路线记录适用性和待解决缺口。

### 过程：准备并参与证言录取（`capture_deposition`）

#### 输入

##### 产品流

###### 速记设备生命周期份额（`stenotype_equipment`）

使用已核实的使用小时数及使用寿命记录，将实际速记机的生命周期份额归属至该服务。与连接的设备清单已覆盖的运行能源和维修核对。

- 选定流：速记机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：以实际使用小时数和可比寿命小时数计算可归属的速记机生命周期份额。见 cp_stenotype。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_stenotype`
- 来源：`unsd-cpc3-stenotype`、`jrc-ilcd-allocation`

###### 供应方铁路出行（`reporter_rail_travel`）

适用于供应方购买且可归属至此次参与证言录取的铁路出行。追溯实际符合范围的路段及乘员。独立提供的其他参与者出行在本服务范围之外。

- 选定流：铁路客运服务
- 流属性/单位：客运周转量 / 人千米
- 数量规则：根据实际路段及供应方乘员计算可归属的客运周转量。见 cp_travel。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_travel`
- 来源：`jrc-ilcd-allocation`

### 过程：编制与核查原始笔录（`prepare_transcript`）

#### 输入

##### 产品流

###### 独立编辑工作站生命周期份额（`editing_workstation`）

适用于独立工作站承担编辑和核查。追溯实际使用情况，避免重复计入已由速记设备清单覆盖的计算机。

- 选定流：笔录编辑工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：以实际使用小时数及可比寿命小时数计算可归属的编辑工作站生命周期份额。见 cp_workstation。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_workstation`
- 来源：`jrc-ilcd-allocation`

### 过程：认证并交付笔录（`release_transcript`）

#### 输入

##### 产品流

###### 外购安全电子文件传输（`secure_file_transfer`）

适用于外部供应商为该委托提供电子文件交付。保留验收前供应方一侧的实际适用传输数据，包括重试。核查匹配的供应商清单是否覆盖交付基础设施、经分配的存储、供应商用电或接收端操作。

- 选定流：安全电子文件传输服务
- 流属性/单位：数据量 / GB
- 数量规则：在有记录的服务接口采集实际适用传输数据量。按照所连接供应商数据集有记录的单位约定，将实际字节数换算为 GB。见 cp_transfer。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_transfer`
- 来源：`flsd-de191`、`jrc-ilcd-allocation`

#### 输出

##### 产品流

###### 已验收的经认证电子庭外证言笔录（`accepted_transcript`）

向获授权接收方交付经认证且通过验收的笔录，计一个服务产出。对照同一委托和最终版本的速记、认证、交付以及验收记录。

- 选定流：已验收的经认证电子庭外证言笔录服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_release`
- 来源：`unsd-cpc3-stenotype`、`flsd-de191`、`us-frcp30`

### 过程：量化可归属的运营资源（`operate_reporting`）

#### 输入

##### 产品流

###### 供应方电网电力（`provider_grid_electricity`）

记录供应方用于速记、编辑、核查、认证和交付的设备，以及适用设施的用电。只分配实际使用的共同负荷份额，供电一侧的充电用电只计一次。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：计量的直接用电及可归属的共享电网用电，包括可归属的运行、待机和返工负荷。见 cp_electricity。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_electricity`
- 来源：`jrc-ilcd-allocation`

## 7. 分配与共产品处理

拆分速记、笔录制作、认证和交付，追溯各项任务专用资源。实际共享的资源仅按整个计量资源池内可观察的物理因果关系分配。混合电力负荷采用各状态的实测设备功率及占用时长。同类状态下的设备使用采用已核实的资产使用小时数。只有在服务容量或传输数据能解释实测或供应商给出的负荷时，才按这些活动量分配。共用数字存储如属重要投入，应单独确认其覆盖范围与存储时长。记录并核对完整计量期间、该资源池服务的所有委托及共同服务和相应驱动因素。重要交换如缺乏可靠驱动因素或匹配的供应商边界，须标记该资源的数据尚不完整。

合格的笔录只计一次。按自身交付和直接活动记录单独识别可选的共同服务。将失败的尝试、更正及重发所耗的资源保留在发生的委托或有代表性的资源池中。页数、发票金额、加收费、其他费用和报销均不作为分配依据。［来源：`flsd-de191`、`flsd-de104`、`jrc-ilcd-allocation`］

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_capture` | `capture_deposition` | 原始参与和实际方式 | 脱敏的委托、参与和速记记录 | 假名化委托和场次标识、职责与资质状态、地点或地区、实际参与和记录方式、各状态时长、中断或重复记录的场次片段、供应商职责 | 核对委托与实时速记参与记录。区分单独提供的远程会议连接、视频、口译或场地服务。 | h | 每次参与或尝试 | 准备及实际参与 | 供应方及供应商地点或远程地点 | per reference flow | 带时间且彼此匹配的记录及覆盖核实证明 |
| `cp_release` | `release_transcript` | `accepted_transcript` | 脱敏的版本、核查、认证与验收记录 | 假名化委托和场次标识、实际页数规则、版本标识、审阅及更正结果、认证状态和职责、电子交付状态与时间、接收职责、验收标准和结果 | 将速记记录与最终交付版本的认证相核对。依据声明标准，使用脱敏的确认文件或等效验收记录核实获授权方接收并验收。 | item | 每项委托、每一版本和每次交付尝试 | 笔录编制直至最终验收 | 供应方及获授权的交接接口 | per reference flow | 匹配的版本标识和独立验收证据 |
| `cp_stenotype` | `capture_deposition` | `stenotype_equipment` | 资产台账、寿命和使用记录 | 设备类别、各状态下实测或记录的使用时间、可比寿命小时数和不确定性、地理、维护、报废及已连接的清单覆盖范围 | 将设备实际运行与委托关联，寿命总量采用等效状态。依据经核实的制造商、设备群或单台设备记录限定有证据支持的寿命。 | h | 每次设备使用，定期评估寿命 | 委托服务期及可比设备使用寿命 | 实际用于速记的速记机 | per reference flow | 资产核对记录及能源、维护不重复的证据 |
| `cp_workstation` | `prepare_transcript` | `editing_workstation` | 资产台账、寿命和使用记录 | 设备类别、各状态下实测或记录的使用时间、可比寿命小时数和不确定性、地理、维护、报废及已连接的清单覆盖范围 | 将设备实际运行与委托关联，寿命总量采用等效状态。依据经核实的制造商、设备群或单台设备记录限定有证据支持的寿命。 | h | 每次设备使用，定期评估寿命 | 委托服务期及可比设备使用寿命 | 实际用于编制笔录的独立工作站 | per reference flow | 资产核对记录及能源、维护不重复的证据 |
| `cp_travel` | `capture_deposition` | `reporter_rail_travel` | 已关联的行程和出行记录 | 实际路段、距离、方式、供应方乘员、共同目的及可归属份额 | 将实际铁路路段与服务的委托相核对，保留范围内的出行证据，包括可归属的返程。 | passenger-km | 每次符合范围的出行 | 与速记相关的供应方实际出行期间 | 对应铁路线路 | per reference flow | 匿名化出行和分配核对记录 |
| `cp_transfer` | `release_transcript` | `secure_file_transfer` | 脱敏的交付和供应商活动记录 | 版本标识、逻辑接口及地区、在定义接口实际传输的字节数、传输时间和重试状态、供应商覆盖范围以及单位约定 | 追溯支持已验收交付的实际传输，使用匹配的供应商覆盖范围及单位。核对重试并保持与服务交接的边界区分。 | GB | 每次交付尝试 | 传输直到验收 | 已纳入的交付供应商及计量接口 | per reference flow | 脱敏的传输总量及供应商边界 |
| `cp_electricity` | `operate_reporting` | `provider_grid_electricity` | 计量表及匹配的功率与状态记录 | 场址、供应商和电压、计量电量及时间、按状态测量的功率、各状态持续时间、资源池总量、合格活动及非重叠范围 | 优先使用直接计量。使用实测功率估算适用负荷时匹配实际时长及运行状态，并与电表边界核对。披露地理、共享覆盖及缺口。 | kWh | 每项委托或共享资源计量期间 | 准备起至验收及相关的共享期间 | 供给本项服务的设施及交付设备 | per reference flow | 计量表标识、校准或功率证据及覆盖核对记录 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_accepted_transcripts | `accepted_transcript` | 核对同一委托的速记、认证及接收方验收记录，识别合格最终版本。计一个已验收产出，先前尝试保留为活动记录。 | `cp_capture`、`cp_release` | 已验收笔录数量 | flsd-de191; us-frcp30 |
| attribute_shared_resources | `provider_grid_electricity`、`secure_file_transfer`、`reporter_rail_travel` | 对每个实测共享池，以每项委托或共同服务的可观察因果驱动量占该池所有委托及共同服务驱动量总和的比例，分配交换总量。互不重叠的直接量各加一次。将可归属至该可比服务路线与期间的失败或取消委托计入资源总量。仅在汇总可比委托时除以相应的验收产出量。验收产出量为零时，不给出强度。标记无效或缺失的资源池驱动因素和重要缺口。 | `cp_electricity`、`cp_transfer`、`cp_travel`、`cp_release` | 每参考流可归属交换量 | jrc-ilcd-allocation |
| attribute_asset_life | `stenotype_equipment`、`editing_workstation` | 对每台设备，用可归属使用时长除以有证据支持的可比寿命总时长。在设备和服务间各计一次相关负荷。合并委托记录时按每份已验收笔录汇总合格的设备份额。对寿命基准缺失或非正值的情况作标记。 | `cp_capture`、`cp_stenotype`、`cp_workstation`、`cp_release` | 每参考流可归属的设备生命周期份额 | jrc-ilcd-allocation |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_acceptance | 参考流 | 要求同一委托和同一次证言录取具有实际原始参与、最终版认证、安全交付与验收记录。区分法院诉讼费用决定、发票、传输发起和账单状态与实际验收的合格证据。 | 脱敏且经核对的场次、版本、认证、交付和接收方验收记录 |
| dq_route | 实物前景和供应商边界 | 记录实际方式、技术、资源地域、期间、实际时长、功率、设备使用和有关传输边界。识别独立的共同服务所使用的资源。 | 电力计量、设备、出行、传输及供应商范围证据 |
| dq_privacy | 全部证据 | 采用假名化委托与版本标识、汇总的活动数据和角色标签。姓名、笔录内容、证物、保密记录、访问令牌以及直接交付地址均应保留在数据集之外。 | 脱敏示例及访问控制证据 |
| dq_gaps | 数量、范围及交换身份 | 报告未计量或未解决的适用资源量及交换身份。任何未来的范围须以匹配的实际前景数据和有记录的代表性期间为依据。 | 范围审查、实测记录和已披露的限制 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_accepted_reference | 参考流 | 核实一次实际由速记员参加的证言录取、一项委托、匹配的最终版本、认证、电子交付及验收证据。拒绝以取消委托、草稿、重复传输或独立销售的副本计入产出。 | flsd-de191; us-frcp30 |
| validate_physical_allocation | 交换量与资源池 | 核对直接及共享用量的勾稽关系、单位、服务范围、因果驱动因素和实际使用寿命。保留失败尝试的适用资源覆盖，标记重要证据缺口。拒绝以计费页数或费用为依据的计量换算和分配。 | flsd-de191; flsd-de104; jrc-ilcd-allocation |
| validate_handoff_boundary | 职责区分、路线和证据 | 按声明路线核对供应方向客户或获授权接收方的交付、速记员实际参与方式、认证和更正。筛查出行、场地、能源、设备和传输的覆盖重叠。裁判、独立参与方及另售的额外产品排除在参考流之外。 | unsd-cpc3-stenotype; unsd-cpc3-office; flsd-de191; us-frcp30 |
| validate_disclosure | 数据集使用 | 每项已关联的交换都要求核实流身份，并披露重要缺口和不确定性。使用脱敏角色与活动证据报告完成情况。 | |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 以基于原始现场速记的一份已验收经认证电子庭外证言笔录为产出的单元过程 |
| downstream_use | 纳入更广的服务足迹研究，分别区分客户、速记供应方、场地和电子交付边界 |
| allowed_use | 对具有已核实速记、认证和交付覆盖的可比经认证电子证言笔录合同服务建模 |
| excluded_use | 估算整个 CPC 子类、诉讼或庭审的总运营、独立转写、不相关副本或视频、法律判断 |
| required_metadata | 供应方实际职责、经假名化的委托和版本标识、参与方式与地域、实际时长与页数规则、资质状态、审阅与更正状态、认证、交付、验收和资源覆盖 |
| required_quality_disclosure | 职责及证据核对完整性、缺失的重要交换、设备与供应商系统范围、期间、资源池与分配不确定性 |
| update_trigger | 速记方式、认证或交接标准、交付与保留方式、设备、共享资源归属或证据质量发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-stenotype | official_guidance | [联合国统计司 CPC 3.0 说明，2025 年 6 月 30 日，第 461 页，子类 85999](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=461) | 包含庭审记录在内的专业速记服务范围 |
| unsd-cpc3-office | official_guidance | [联合国统计司 CPC 3.0 说明，2025 年 6 月 30 日，第 458–459 页，子类 85932 和 85939](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=458) | 普通复制、文件编制，以及对专业速记服务的排除 |
| flsd-de191 | official_guidance | [美国佛罗里达南区联邦地区法院，D.E. 191，2026 年 7 月 17 日，第 11–13 页](https://www.govinfo.gov/content/pkg/USCOURTS-flsd-1_24-cv-22787/pdf/USCOURTS-flsd-1_24-cv-22787-6.pdf#page=11) | 实际第三方参与证言录取、提供经认证笔录，相关服务及电子交付单独收费，诉讼费用处理结果亦有区别。未提供经核对的验收或实物计量。 |
| flsd-de104 | official_guidance | [美国佛罗里达南区联邦地区法院，D.E. 104，2010 年 5 月 27 日，第 20 页](https://www.govinfo.gov/content/pkg/USCOURTS-flsd-1_09-cv-21538/pdf/USCOURTS-flsd-1_09-cv-21538-0.pdf#page=20) | 一份实际独立庭审笔录的页数组成，含认证页及发票。未提供第二个庭外证言服务案例。 |
| us-frcp30 | official_guidance | [美国联邦民事诉讼规则，第 30 条 (b)(3)–(5)、(e) 和 (f)](https://www.govinfo.gov/content/pkg/USCODE-2024-title28/html/USCODE-2024-title28-app-federalru-dup1-rule30.htm) | 适用联邦程序中参与和记录方式、审阅与更正、认证和交付的文件记录示例 |
| jrc-ilcd-allocation | handbook | [欧盟委员会联合研究中心，ILCD 生命周期评价通用指南，2010 年，第 7.9.2、7.9.3.2 节](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | 过程拆分和物理因果分配。实际驱动因素与用量由供应方记录提供。 |
