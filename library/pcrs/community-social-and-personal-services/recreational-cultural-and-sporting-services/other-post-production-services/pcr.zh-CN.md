---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-post-production-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 画面母版转制 HLS 码率梯度包的受托编码服务

## 1. 范围与适用性

本规则适用于将一份客户提供的已完成数字画面母版编码和压缩为一套指定点播 HTTP Live Streaming（HLS）自适应码率包。编码方解码母版，创建至少两个不同码率且可播放的视频变体，交付多变体播放列表、被引用的媒体播放列表及全部媒体分段或初始化文件。仅在合同要求交付包所需时，对既有音轨和字幕执行技术处理。继承既有节目及约定区段。排除内容或剪辑改变、直播编码、未压缩或无损保存母版、保存用格式转制、独立复制及后续公开托管、内容分发网络（CDN）分发和观众播放。

本范围使用 CPC 3.0 96139 压缩服务的较窄分支。CoStar 报告先前采购结合转码及托管的服务，之后在自管流程中使用可独立辨识的文件式 MediaConvert 处理服务。公开路线同时包含 HLS 和其他格式。采用编码任务、对象写入、回调及失败的证据，不将整个系统或其财务结果推至单个 HLS 订单。供应商完工回调本身不能核实合规或最终客户验收。采用托管编码任务时，须可追溯订单、完工文件及单独核实的收讫和验收（unsd-cpc3-compression；aws-costar；aws-output-groups；apple-hls-authoring）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-post-production-services |
| classification_refs | CPC 3.0 96139，较窄映射 |
| covered_products | 对提供母版开展文件式 HLS 自适应视频编码和压缩的受托服务 |
| excluded_products | 节目创作或剪辑、直播编码、保存转制、独立复制、持续托管或公众分发 |
| representative_product | 一份已识别画面母版按订单规格形成的一套经验收 HLS 码率梯度包 |
| production_route | 源核查、解码与分析、编码及必要重试、编制分段和播放列表、质检及首次交付 |
| market_state | 委托的文件式处理已交付并验收 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对一份已完成画面母版的一个指定区段提供一套完整 HLS 自适应输出包的受托编码和压缩服务 |
| How much | 每个所识别订单、母版版本及 HLS 规格的一套经验收码率梯度包 |
| How well | 按约定码率梯度和图像及轨道规格组成合规的多变体包，具有匹配的时间覆盖、兼容且可获取的媒体，以及核实的首次交付和验收 |
| How long or cycle | 从最先发生的订单专用设置、数据传输或导入，至合格包首次成功交付与授权验收中的较晚时点 |
| reference_flow_link | `accepted_hls_set` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经验收的受托 HLS 视频码率梯度包编码服务 |
| 参考流属性 | 件数（01846770-4cfe-4a25-8ad9-919d8d378345） |
| 参考单位组 | 件数单位组（5beb6eed-33a9-47b8-9ede-1dfe8f679159） |
| 参考单位 | 件 |
| 必需限定信息 | 订单及母版版本与验收节目区段; 源时长及帧和画面特征; 具体所需及交付码率梯度与编码配置; 封装及分段和播放列表规格; 按需留存音轨及字幕轨; 质检和弃用尝试及终包收讫与验收; 实际执行地点及供应商和服务窗口 |

声明从源到包的实际映射及各交付变体的码率、帧率、栅格、编码、配置和色彩设定。合同允许逐片选择梯度时，保留选择约束及所得梯度。两个事件均完成后计一个完整包。媒体段、清单、音轨组、部分编码、重复任务及副本不增加服务件数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_ref | 验收订单及工作量 | 件数和时间 | 件与 min 分别记录 | 按包计参考件。分别保留源分钟、变体分钟、分析秒数、重试通次与资源小时。计费分钟和码率不确定能耗。 |
| m_energy | 匹配的设备或设施电力边界 | 能量 | kWh | 优先时段计量。实际功率有匹配运行状态证据时用实测 kW 乘 h。仅按需换算，1 kWh = 3.6 MJ（nist-si-energy）。 |
| m_asset | 共享实体设备供应或退役 | 件数或质量 | 分别为件或 kg | 对实际型号按同口径寿命使用归属分数件。仅清单或处理数据集要求时采用实测或文档证实单件质量。 |
| m_data | 采购网络及临时对象存储 | 信息量及信息时间 | 分别 GB 和 GB·h | 定义 1 GB = 10^9 字节。采用实际分方向传输量及按时段和复制口径的占用或预留字节。不得只从这些量推导能耗。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 客户拥有的完成母版及规定 HLS 包和交付要求的订单 |
| starting_condition_role | 继承母版制作和权利。纳入订单专用的接收和预检、必要入站传输及处理设置。 |
| product_classification_scope | CPC 3.0 96139 中的文件式 HLS 点播压缩服务 |
| recursive_input_rule | 各只链接一次匹配的电力、计算和存储资本品、处理与网络及暂存供给和单独有证据的设备处理。 |
| upstream_dataset_requirement | 匹配实际处理区域与时间、硬件及软件编码路线、供应商层级及资源覆盖、网络端点和存储时段。 |
| disclosure | 标明所测及所建模资源、硬件寿命、供应覆盖或缺口、产出资格、拒收及交付记录。 |

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_encode | 订单设置及编码 | 纳入源验证、解码及分析、编码配置调试、各变体实际通次、缩放至约定目标、打包、写入、任务调度及失败负载。逐片编码记录发生的全部试验或分析作业，包含舍弃的候选变体。 | aws-costar; aws-automated-abr; aws-output-groups |
| b_gate | 打包及首次验收 | 纳入媒体及播放列表合规核查、测试解码及切换、回读、端点核查和纠正，以及临时工作副本和实际传输，直至首次成功收讫和授权验收均完成。同一存储或网络账户上的后续留存、源站或 CDN 服务及观众流量均排除。 | apple-hls-authoring; aws-costar; ec-pef-allocation-2021 |
| b_supply | 供应商及设施边界 | 纳入实际电力供应及相关服务器、硬件加速器、存储和网络资产及处理负荷。采用经核实的捆绑处理清单，仅另加确认未覆盖部分，或由互不重叠的组成重建完整边界。按实际范围分离分发及无关客户活动。 | aws-costar; ec-pef-allocation-2021; doe-metering-2010 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| encode_and_package | 接收、编码并打包源文件 | required | 源核查、处理及所有适用尝试 | foreground_production | 每参考流 |
| verify_and_handoff | 核验并交付完整梯度包 | required | 核查、必要工作暂存及交付至实际验收 | foreground_production | accepted_hls_set |


### 过程：接收、编码并打包源文件（`encode_and_package`）

#### 输入

##### 产品流

###### 编码及对象写入电力（`encoding_electricity`）

纳入源核查、CPU 或硬件试验及终版编码、实际打包、读写及任务控制。使用匹配电表和时段分配实测冷却或供电剩余量，去除经核实采购处理清单已含电量。

- 选定流：HLS 编码外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_encoding_electricity`
- 来源：aws-costar; aws-automated-abr; doe-metering-2010; nist-si-energy

###### 采购文件式转码（`purchased_encoding`）

使用实际匹配的供方作业交易。收费与未计费的失败及重试均保留于底层处理记录。记录逐任务类型、各变体处理分钟、设置和失败作业。按物理分配分离 HLS 与其他格式。供应商任务数是清单活动量，不是验收产出量。供应商清单及其覆盖作业不可双计。

- 选定流：采购文件式云视频转码作业
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_purchased_encoding`
- 来源：aws-costar; aws-output-groups; ec-pef-allocation-2021

###### 编码服务器（`encoder_server`）

独立建清单时，按全部负载及寿命状态分配实际服务器型号。以实测资源用量划分并行作业，核对集成加速及存储部件。通过匹配数据集只链接一次实际维修和退役。

- 选定流：视频编码用实体计算服务器
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_encoder_server`
- 来源：aws-costar; ec-pef-allocation-2021

###### 独立编码加速器（`encoder_accelerator`）

仅在实际插卡设备单独表示且未包含在服务器或服务中时纳入。使用其自身含预留与其他用户的负载及寿命分母。软件编码无设备证据时不列加速卡输入。

- 选定流：独立视频编码加速卡
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_encoder_accelerator`
- 来源：ec-pef-allocation-2021

###### 本地编码固态硬盘（`encoding_scratch_ssd`）

仅适用主机模型未含的独立硬盘。按实际容量时长或有依据的全用途寿命实测写入磨损归属，每项负荷用一个驱动。记录必要质检读取和临时暂存作为该盘实际作业。

- 选定流：本地 HLS 处理存储用固态硬盘
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_encoding_scratch_ssd`
- 来源：aws-costar; ec-pef-allocation-2021

### 过程：核验并交付完整梯度包（`verify_and_handoff`）

#### 输入

##### 产品流

###### 质检与传输端点用电（`qc_electricity`）

计量质检工作站、接收端必要测试、校验和及本地传输或回读，直至两个截止事件均完成。另列端点前核对编码器和供应商覆盖。

- 选定流：HLS 质量及交付核查外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_qc_electricity`
- 来源：apple-hls-authoring; aws-costar; doe-metering-2010; nist-si-energy

###### 编码包临时存储（`staging_hosting`）

追踪源工作副本、中间分段、所需质检及经核实包副本直至两个截止事件。声明预留或占用口径和副本包含。即便供应商相同，公开源站存储及后续档案亦排除。

- 选定流：采购 HLS 处理和交付临时对象存储服务
- 流属性/单位：信息时间 / GB·h
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_staging_hosting`
- 来源：aws-costar; ec-pef-allocation-2021

###### 采购文件传输（`file_transfer`）

记录实际入站、首次包交付字节、必要远程质检及失败或重复传输的路线。拆分不兼容网络路线。排除 CDN 和观众流量，供应商清单已涵盖这些字节时避免重复。

- 选定流：采购 HLS 订单文件网络传输服务
- 流属性/单位：信息量 / GB
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_file_transfer`
- 来源：aws-costar; ec-pef-allocation-2021

#### 输出

##### 产品流

###### 经验收 HLS 编码包（`accepted_hls_set`）

实际成功收讫及授权验收均核实后，对一个合规包计一件。将终版清单和包摘要或等效证据与源版本及适用完成任务标识关联。

- 选定流：经验收的受托 HLS 视频码率梯度包编码服务
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_accepted_hls_set`
- 来源：unsd-cpc3-compression; aws-output-groups; apple-hls-authoring

##### 废物流

###### 报废编码固态硬盘（`waste_encoding_ssd`）

对独立建模的实物处理，按相关硬盘寿命份额分配实际废物净质量并记录处理。删除字节不会产生等量实体固废流。

- 选定流：送电子废物处理的废固态硬盘
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste_encoding_ssd`
- 来源：ec-pef-allocation-2021

## 7. 分配与共产品处理

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_work | 直接或共同处理 | 按任务及实际活动归属分析、编码通次、失败、读写及核查。先拆分 HLS、其他格式产出及 CDN 活动。按实测物理负载分配共同解码或共享服务硬件。同质资源如处理器或加速器活跃时长用计数器和全用户分母，不同工况拆分资源池。 | aws-costar; aws-automated-abr; ec-pef-allocation-2021 |
| a_facility | 服务器及设施与设备重叠 | 使用匹配的终端和父表边界及时间窗口。将可归属预留及实际使用同无关负载分开。仅分配扣除重叠终端读数后相关冷却与设施剩余。按每项寿命负荷一个因果驱动及全部用户实际受益寿命归属设备。保留剩余使用不确定性，退役时核对累计份额为一。 | doe-metering-2010; ec-pef-allocation-2021 |
| a_closed | 失败、未完成及重开订单 | 按唯一任务及活动标识追踪全部尝试，无论计费。同质总体的最终失败进组分子，不增加验收件数。追踪期初期末未结活动，各仅结转一次至最终验收或失败。重开前冲回既有归属与验收件数，最终重新入账。 | aws-costar; ec-pef-allocation-2021 |
| a_scope | 供应商交易或组成 | 采用一份经核实供应商清单，仅补计确认未覆盖活动，或由互不重叠组成重建全部边界。成本、产出时长或计费状态均非电力系数。记录实质性未知覆盖并以有证据替代方案测试合理变化。 | aws-costar; aws-output-groups; ec-pef-allocation-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_encoding_electricity | encode_and_package | encoding_electricity | 时段电表或匹配设备状态 | 节点与电路、场址、分状态 kWh 或 kW 和小时、实际资源分配及失败任务标识 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_purchased_encoding | encode_and_package | purchased_encoding | 可追溯订单或供应商记录 | 订单与供应商任务标识、处理类、地区与结果、所测负载及内含硬件、电力和存储 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_encoder_server | encode_and_package | encoder_server | 可追溯订单或供应商记录 | 资产型号及序列、部件覆盖、活动及预留使用、全用户寿命、维修与寿命末 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_encoder_accelerator | encode_and_package | encoder_accelerator | 可追溯订单或供应商记录 | 卡片标识、所服务任务及并行驱动、全用途寿命及主机覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_encoding_scratch_ssd | encode_and_package | encoding_scratch_ssd | 可追溯订单或供应商记录 | 硬盘型号及写入或占用记录、全用途驱动、供应覆盖及退役 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_qc_electricity | verify_and_handoff | qc_electricity | 时段电表或匹配设备状态 | 端点、验收和文件日志、匹配 kWh 或 kW×h、供应范围 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_staging_hosting | verify_and_handoff | staging_hosting | 可追溯订单或供应商记录 | 对象标识、层级与地区、字节时长及复制范围、验收窗口 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | GB·h | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_file_transfer | verify_and_handoff | file_transfer | 可追溯订单或供应商记录 | 收发字节计量、技术与场址、方向和重试、端点覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | GB | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_accepted_hls_set | verify_and_handoff | accepted_hls_set | 可追溯订单或供应商记录 | 订单、源及规格、交付梯度、终包及质检报告、实际收讫和授权时间戳 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_waste_encoding_ssd | verify_and_handoff | waste_encoding_ssd | 可追溯订单或供应商记录 | 退役资产、型号净质量、分配驱动量与处理、捆绑覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_normalize | 已结订单 | N 仅在收讫和签认均完成时统计各不同经验收完整包。各交换核对同总体的期初加新增活动减期末未结，最终失败和重开冲回各计一次。仅将归属总量除以正值 N。完全失败的独立订单披露实际负荷及零产出。 | 订单、版本及活动标识、未结工作、终包清单和收讫 | 验收件数及每件交换 | unsd-cpc3-compression; aws-costar; ec-pef-allocation-2021 |
| c_energy | 能耗及共用节点负载 | 各场址累计互斥计量 kWh 或实测状态 kW 乘实际 h。仅从父表扣除重叠读数。每项共用剩余按有依据驱动量及同期间全受益方分配，再将归属量除以 N。 | 电量读数、电路图、逐任务物理用量及时长 | 每验收包 kWh | doe-metering-2010; nist-si-energy; ec-pef-allocation-2021 |
| c_life | 硬件及处置 | 用实际资产一件乘以可归属用量除同单位全用户全寿命量，再除以 N。需独立处理交换时将对应寿命份额用于实际处理净质量。单列组成与已含该组成的设备清单不同时使用。 | 型号与序列、实测处理或占用或磨损、全寿命及处理记录 | 每验收包设备件数份额及独立处理质量 | ec-pef-allocation-2021 |
| c_data | 数字交换 | 累计所述传输边界的实际 GB 及重试，对暂存副本按有记录供应方口径另累计 GB 乘停留时长。分别除以 N。对采购作业活动记录实际交易及处理记录，不把它们换成验收包、GB 或 kWh。 | 文件与区域台账、字节计量、对象保持及供应商作业记录 | 每验收包分别计 GB、GB·h 及供应商活动单位 | aws-costar; aws-output-groups; ec-pef-allocation-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_input | 覆盖的完成内容 | 核查继承源校验和与预期区段。记录输入栅格、帧节奏、位深及色彩和权威轨道清单。源损坏或区段不全需有记录纠正或计失败。 | 源与任务清单、参数及探测结果 |
| dq_package | 合规 HLS 包 | 验证多变体清单引用各订购可播放变体、播放列表及初始化或媒体分段。核查编码及配置、码率、轨道元数据、连续预期媒体时段及合同目标端切换。检查解码产出和所需音画同步。保留已核实摘要及首次成功收讫与批准。仅作业 COMPLETE 代码或发布链接不足以判定。 | 质检及解码报告、清单引用、包版本、接收收讫和签认 |
| dq_resource | 可比清单 | 记录硬件和实际地区、资源时钟和历时、性能配置、供应商及本地基础设施重叠。测试实质不同的编码模式、码率梯度大小、重试、空闲资源分配及供应数据缺口。案例价格、失败比例或声明码率不作消耗。 | 供应覆盖、电表与资产台账、分配和敏感性结果 |

## 9. 校验规则

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_ref | 声称一件 | 核查一个母版区段、多码率包、授权收讫和最终验收，以及产出标识和质检一致。试验变体、重试及副本不得计为验收包。 | unsd-cpc3-compression; aws-costar; apple-hls-authoring |
| v_cut | 共用下游及历史工作 | 将技术压缩和包交付与母版生产及后续源站存储、CDN 或播放分开。通过逐版本未结和失败台账保留至两个完工事件的实测作业。 | aws-costar; ec-pef-allocation-2021 |
| v_pool | 表计、供应商及物理分配 | 匹配用电边界与时间，核实主机或设施组成无重复，采用完整同口径分母，不从计费或传输量推定用电。仅实际实体退役设备追踪寿命末处理。 | doe-metering-2010; ec-pef-allocation-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 受托 HLS 码率梯度包编码候选单元过程 |
| downstream_use | 独立托管或分发前的编码服务投入 |
| allowed_use | 源角色和目标配置可比且实际验收 |
| excluded_use | 公开流媒体交付、保存、直播或剪辑作业 |
| required_metadata | 参考限定及供应与寿命范围 |
| required_quality_disclosure | 失败与未结订单、供应覆盖和未解析流缺口 |
| update_trigger | 梯度、编码实现、供应拓扑或交付的实质变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-compression | official_guidance | [联合国统计司 CPC 3.0 解释性说明第 524 页，96139 及相邻分发条目](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 96139 含视听作品压缩。无通用 HLS 配置或环境量。 |
| aws-costar | literature | [AWS 与 CoStar《CoStar Group reduces costs by 80% using AWS Elemental MediaConvert》，2025 年 8 月 12 日，History、Output formats and resolutions、Transcoding video、Callback 及 Migration](https://aws.amazon.com/blogs/media/costar-group-reduces-costs-by-80-using-aws-elemental-mediaconvert/) | 实际采购处理路线、多个格式中的 HLS、完工回调及损坏源失败。不证实单个验收、计量能耗或默认容量。 |
| aws-output-groups | handbook | [AWS Elemental MediaConvert 用户指南，Creating outputs](https://docs.aws.amazon.com/mediaconvert/latest/ug/output-settings.html) | 区分输出组、单项输出及编码文件；同一任务可覆盖多个范围。 |
| aws-automated-abr | handbook | [AWS Elemental MediaConvert 用户指南，Automated ABR](https://docs.aws.amazon.com/mediaconvert/latest/ug/auto-abr.html) | 逐输入视频变体选择及可选约束。不推断案例采用或通用梯度数量及功率。 |
| apple-hls-authoring | standard | [Apple《HLS authoring specification for Apple devices》，Media Segmentation、Media Playlists 及 Multivariant Playlist](https://developer.apple.com/streaming/hls-authoring-specification-for-apple-devices.html) | 分段、连续性、播放列表条目、声明码率及变体范围的技术核查。设备特定细节仅用于兼容规格。 |
| ec-pef-allocation-2021 | official_guidance | [欧盟委员会建议 (EU) 2021/2279，附件 I §§3.2.1、4.4.4 和 4.5，PDF 第 32、59 及 87 页](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | 功能参考、设备相关性和物理分配仅作为原则使用。 |
| doe-metering-2010 | official_guidance | [美国能源部《运行维护最佳实践指南 3.0》第 8 章 §§8.4.5、8.5.1 和 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | 仪表层级和规划。未采用计算负载值。 |
| nist-si-energy | standard | [NIST SP 811 附录 B.9，能量中千瓦时转兆焦](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | 仅用于能量单位换算。 |
