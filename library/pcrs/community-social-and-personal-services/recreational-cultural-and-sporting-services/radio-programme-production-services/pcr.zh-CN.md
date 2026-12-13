---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.radio-programme-production-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 受委托的预录事实类广播节目制作

## 1. 范围与适用性

本规则适用于由广播机构事先委托并以预录完整节目交付的事实类广播单集。制作方研究并构建故事，采集或委托录制人声及相关现场素材，编写主持人串词，将素材编辑为节目整体，并交付技术验收版本。独立制作方 Falling Tree 列出了其在 BBC Radio 4 播出的事实类节目。Radio 4 的事实类节目委托简报面向独立制作方并规定节目形式。Baume 在 BBC 开展的实地研究记载研究员、制作人、主持人、编辑及录音室主管如何完成一档时事纪录节目。(`falling-tree-radio`、`bbc-radio4-factual-2024`、`baume-radio-workflow-2018`)

冻结的 CPC 说明将录播节目纳入 96122，也在 96111 录音服务中提及预录广播节目。本规则根据合同交付物与责任主体划定范围：委托方购买并由制作方承担编辑责任的完整单集进入本范围。单独外购的录音场次可作为组件并保留独立活动记录。重叠的物理活动只保留一份清单。排除独立的声音转换或音乐录制、现场活动或直播广播的录音、无合同制作且拟整体出售的版权资产、独立音乐或原始录音、单独的组件编辑、发射台运行、平台分发和听众收听。成片中使用的授权录音仍是可单独辨识的投入。(`unsd-cpc3-factual-radio`、`bbc-radio-energy-2020`)

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.radio-programme-production-services |
| classification_refs | CPC 3.0 96122，较窄范围 |
| covered_products | 面向广播机构的受委托预录完整事实类广播单集的编辑制作 |
| excluded_products | 独立录音、仅后期制作、无合同制作供整体出售的广播节目原作、直播制作、仅播客制作、传输、分发及收听 |
| representative_product | 一集融合采访录音、旁白及选用现场素材的受委托广播纪录节目 |
| production_route | 编辑策划 → 采访和旁白录音 → 内容编排、混音及检查 → 首次成功交付并验收 |
| market_state | 首次向广播机构交接并完成合同验收的事实类节目制作服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 制作并首次交付受委托的预录完整事实类广播单集 |
| How much | 一集已交付且验收的完整编辑节目，包含所需文件及文档 |
| How well | 满足实际委托对内容、可懂度、技术格式、时长、语言及节目元数据的要求 |
| How long or cycle | 从委托节目专属策划至首次成功交付及验收均完成，包括相关补录和修订 |
| reference_flow_link | `accepted_radio_episode` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的受委托事实类广播单集制作服务 |
| 参考流属性 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 委托与单集标识; 广播机构及节目形式; 主节目时长及编辑版本; 语言及交付文件表; 采访和现场素材及棚内或远程路线; 音频编码、声道、采样率及技术验收条件; 署名、权利或来源登记范围; 分派场址及活动时间窗; 委托供应商边界; 首次成功交付及实际验收日期 |

计数独立设定规格且已交付、验收的编辑单集。区分系列、单集及版本。预览混音、随同验收的缩短版本、修正文件、重播、制作工时、素材分钟数及听众小时均不增加产出件数。委托包含多集时，先用单集台账归属共享试制、采访和制作工作，再以可比研究组数量归一化。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `episode_count` | 参考产品 | 件数 | 件 | 用 cp_episode 计数符合范围的唯一单集标识。要求验收版本及首次成功交付证明。已验收单集的补录、被拒剪辑及纠正传输仍纳入该集分子。 |
| `actual_power` | 办公、录音室、外景及后期表计 | 能量 | MJ | 保留供应地域、电压、分时读数及回路。可归属 kWh 乘以 3.6 转为 MJ。充电器的输入电力只计一次，区分电网、其他供电及直接燃料。 |
| `duration_roles` | 共用房间、录音及编辑设备 | 时间 | h | 使用同步时间戳记录占用时间、设备运行及待机时数，保留声明场址及实际活动。约定节目时长为技术限定，默认不作实测负荷或分配动因。 |
| `digital_workload` | 外购转录、存储及传输 | 工作量专用属性 | h、GB·h 或 GB | 分别保留服务时数、留存容量时数及传输数据量。工作量单位本身不提供供应商能耗强度。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已识别的事实类单集及其合同范围内的研究或策划工作，并披露较早素材和可复用设施 |
| starting_condition_role | foreground_start |
| product_classification_scope | 受委托预录节目编排及向广播机构交付，含截至验收与首次成功交付均完成的可归属项目支持 |
| recursive_input_rule | 外购录音、授权音频和其他输入在有依据时连接有版本的供应商或来源清单。内部采访、串词及现场素材录音作为前景操作计入一次，并将贡献者及版本关联至单集。 |
| upstream_dataset_requirement | 按路线、时期、单位、供应方及场地匹配电力、出行、场所运行、耗材、可复用设备、外购制作、外部数字处理及实际处理去向。 |
| disclosure | 区分委托方、制作方、外景人员、棚内或远程供应商及交付主体的边界；声明委托事项、单集组、许可或权利范围、编辑技术要求、缺失数据和端点日期。 |

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| `build_episode` | 符合范围的委托单集 | 纳入事实研究、预采访、素材搜集及许可、归属采访的出行、设置、采访、现场素材、旁白及补录。纳入实际转录、素材选择、串词撰写、编排与混音、权利及编辑检查、技术检查、纠正及交付活动。 | bbc-radio4-factual-2024, baume-radio-workflow-2018, bbc-radio-technical-2019 |
| `include_support` | 实际活动及资源 | 纳入归属办公、录音室和远程端支持、占用及待机用电、必要采暖通风、设备准备及资产份额、制作所需的人员和受访者出行，以及实际使用的材料、电子废物及其他交换。按物种和路线筛查实际释放和燃料。识别客户或广播机构直接提供的资源及有账单的工作。 | baume-radio-workflow-2018, doe-metering-2010, ec-pef-allocation-2021 |
| `avoid_stage_overlap` | 源片段、供应商或机构与本节目工序部分重叠 | 追踪各组件的责任方及版本。内部采录承接自身实际负荷。单独交付的片段或棚内场次可按有依据份额引入上游清单，与本地实测公用工程、设备、出行和编辑核对，防止重复。许可价格不作为物理负荷动因。 | unsd-cpc3-factual-radio, ec-pef-allocation-2021 |
| `close_episode` | 交付和验收 | 分别记录首次成功交接与实际验收日期。不论先后，均纳入日期之间的存储、重传、审查和支持。两端点完成后长期归档、播出排程、电台播控、网络传输、节目分发和听众设备另列。 | bbc-radio-technical-2019, bbc-radio-energy-2020 |

## 6. 过程清单结构

每种物理产品、废物、排放或可区分的外购服务单独作为一个原子交换。实际存在的场外参与方工序、委托行程、替代燃料和公用工程、存储介质、人员支持、具体耗材、废物去向及设施或制冷剂释放均应单独量化。记录缺失或混合证据。上游工序的碳负荷保留在其上游清单中。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `develop_episode` | 研究故事及安排委托录音 | required | 单集专属编辑要求、研究和策划 | foreground_production | 每参考流 |
| `record_contributions` | 录制采访、现场素材及主持人人声 | required | 实际外景、受控录音室或远程录音及补录 | foreground_production | 每参考流 |
| `assemble_episode` | 剪辑、编排、混音并核验节目 | required | 实际转录、编辑编排及技术交付准备 | foreground_production | 每参考流 |
| `handoff_episode` | 完成首交和验收 | required | 两事件均完成前的实际支持和纠正 | foreground_production | 每参考流 |

### 过程：研究故事及安排委托录音（`develop_episode`）

#### 输入

##### 产品流

###### 交流电（`research_electricity`）

将实测研究办公用电和设备负荷归于单集专属策划时段和共用受调节工作区，并与其他工序的回路核对。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_power`
- 来源：doe-metering-2010

###### 未涂布办公复印纸（`research_print_paper`）

实际打印研究记录、脚本或审阅转录稿时，以可追溯库存重量或该等级单张质量记录纸张领用。

- 选定流：未涂布办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_material`
- 来源：baume-radio-workflow-2018

### 过程：录制采访、现场素材及主持人人声（`record_contributions`）

#### 输入

##### 产品流

###### 交流电（`capture_electricity`）

计量包含补录的可归属棚内或外景录音机、通风、监听及便携充电器负荷。以供应商或设备凭证一次性归集远程参与端的可归属用电。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_power`
- 来源：doe-metering-2010

###### 铁路客运服务（`interview_train`）

外景采访或安排参与人出行实际搭乘铁路时，将实际乘客与区段及客票匹配，并为各归属行程选择适用铁路清单。

- 选定流：铁路客运服务
- 流属性/单位：客运周转量 / 人·km
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trip`
- 来源：ec-pef-allocation-2021

###### 汽油乘用车客运服务（`interview_car`）

采用该车种外购客运时记录实际乘客、共享路段、距离及返程条件。制作方自营路段改为记录直接燃料、充电及车辆份额。

- 选定流：汽油乘用车客运服务
- 流属性/单位：客运周转量 / 人·km
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trip`
- 来源：ec-pef-allocation-2021

###### 电容式话筒（`field_microphone`）

对每台实际部署话筒，按其有依据寿命期内可比布置及录制时长分配设备清单。核对该话筒是否已纳入录音套装清单。

- 选定流：电容式话筒
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

###### 便携式数字录音机（`portable_recorder`）

识别采访或现场素材所用实际设备。按包含相关补录的使用日志分配，并在寿命期分母纳入其他项目。

- 选定流：便携式数字录音机
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

###### USB 数字音频接口（`studio_interface`）

棚内人声或远程素材录制实际使用时，连接其有依据寿命份额，核对全部分摊该物理资产的单集。

- 选定流：USB 数字音频接口
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

###### 外购棚内人声录音场次服务（`outsourced_radio_capture`）

单独外购录音室提供录音时，核实实际时数及人员、电力和设备覆盖范围。重叠工序只连接一份供应商清单。

- 选定流：外购棚内人声录音场次服务
- 流属性/单位：服务时数 / h
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_supplier`
- 来源：baume-radio-workflow-2018

### 过程：剪辑、编排、混音并核验节目（`assemble_episode`）

#### 输入

##### 产品流

###### 交流电（`edit_electricity`）

本地导入、审听、转录计算、波形剪辑、混音及重新渲染用电只计一次。发生外部处理时核验其可归属工作覆盖范围。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_power`
- 来源：doe-metering-2010

###### 数字音频工作站计算机（`audio_edit_workstation`）

按序列号核对策划、录音、混音及交付的使用。匹配设备制造、维护及退役，避免重复计入内置组件或处置。

- 选定流：数字音频工作站计算机
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

###### 授权广播档案采访片段（`archive_audio_excerpt`）

实际使用时识别节目、准确片段界限及来源版本。匹配可归属生产证据，另列后续复用。

- 选定流：授权广播档案采访片段
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_supplier`
- 来源：baume-radio-workflow-2018

###### 外购音频转录服务（`commissioned_transcription`）

外部转录源录音时记录实际服务工作量和供应商边界。自动转录采用托管时，匹配的电力及设施份额只计一次。

- 选定流：外购音频转录服务
- 流属性/单位：服务时数 / h
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_supplier`
- 来源：baume-radio-workflow-2018

#### 输出

##### 废物流

###### 办公复印纸废物（`discarded_scripts`）

产生时按批次称量丢弃的脚本及对照转录稿，识别再用、回收或实际处理，并核对领用库存。

- 选定流：办公复印纸废物
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_material`
- 来源：ec-pef-allocation-2021

### 过程：完成首交和验收（`handoff_episode`）

#### 输入

##### 产品流

###### 交流电（`handoff_electricity`）

归属直至首次成功交付及验收均完成的本地核验、缓存、上传及重传用电。核对与编辑或办公回路的重叠。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_power`
- 来源：doe-metering-2010

###### 托管音频文件存储服务（`programme_storage`）

使用外部托管时记录实际服务地区、所需副本、留存容量及截至首交和验收均完成的时长，只计实际存在的物理服务。

- 选定流：托管音频文件存储服务
- 流属性/单位：容量时数 / GB·h
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_delivery`
- 来源：bbc-radio-technical-2019

###### 托管数字音频文件传输服务（`programme_transfer`）

记录独立托管的实际首交及重传数据。声明单位口径，并核对托管存储是否已含该流量。

- 选定流：托管数字音频文件传输服务
- 流属性/单位：数据量 / GB
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_delivery`
- 来源：bbc-radio-technical-2019

#### 输出

##### 产品流

###### 已完成的受委托事实类广播单集制作服务（`accepted_radio_episode`）

按已记录的交付及验收二者核实合同文件包和节目唯一单集标识。

- 选定流：已完成的受委托事实类广播单集制作服务
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_episode`
- 来源：bbc-radio4-factual-2024

## 7. 分配与共产品处理

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| `subdivide_episode` | 研究、外景行程或录音供多集使用 | 先将采用和未采用的工作归属原单集、报道或场次。采访复用或系列研究按已记录采访或编排工作量，或经核实的其他物理关系在受益单集及独立产出间分摊同一份总量。核查所选动因依据，报告取消及未归属负荷。 | baume-radio-workflow-2018, ec-pef-allocation-2021 |
| `partition_digital_and_room` | 录音室、工作站、存储空间或外购组合由多个工序或责任方共享 | 优先细分独立计量或可追溯的责任主体和工序。混合负荷使用实测设备模式功率乘以实际时长；仅当房间负荷经证实可比时使用受调节面积时数。以完整时段核对待机及其他用户。托管服务按容量时数或实测分配的计算活动划分，并消除与网络或本地设备的重叠。 | doe-metering-2010, ec-pef-allocation-2021 |
| `asset_conservation` | 共用采录、编辑或设施硬件 | 对相匹配的实体制造、维护及实际退役清单，以相同且有依据的寿命期活动动因作为分子分母。纳入非单集用途及已分配和剩余份额，明确不确定性。无论自有、租赁或外购服务提供，设备重叠部分只连接一次。 | ec-pef-allocation-2021 |
| `output_and_ongoing_use` | 不同约定格式或后续利用 | 同一委托的主版本、声音版本及首交文件共同代表一集。独立委托的重剪或独立销售的原作适用独立边界。音频权利、价格及后续曝光不决定分配。按身份只传递一次既有单集工序负荷。 | unsd-cpc3-factual-radio, bbc-radio-technical-2019 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_episode` | handoff_episode | 参考服务件数 | 委托单集、节目文件清单及验收日志 | 唯一系列、单集及版本、批准标准、主节目时长、参与人员、待完成或取消标记、首交及验收时间戳 | 连接委托要求、出具的制作日志及带日期的接收和编辑技术验收正向凭证。按标识核对变更，以较晚端点为截止时间。 | 件 | 每次委托、版本和验收 | 直至两事件均完成的全部单集活动 | 广播机构及实际制作方和供应商边界 | 每参考流 | 签署或系统记录的验收、文件校验和或经核实清单 |
| `cp_power` | record_contributions | 电力及受控空间负荷 | 分时电量及设备状态台账 | 表计与上级表、时段及时间基准、kWh、回路、电压及供电、设备功率、运行及待机时间、占用面积、电池充电来源 | 计量录音室、办公、信息设备回路及支持负荷。现场充电在电力输入端记录。无法分表时使用已验证的模式功率及时间，核对总表中的各项去重归属和待机。 | kWh、kW、h、m²·h | 每个时段与活动 | 所有工序及完整共有表计时段，包含截止前等待及补录 | 本地场所、外景充电和实际远程端 | 每参考流 | 表计图、账单、校准测量及工序与房间时间表 |
| `cp_trip` | record_contributions | 外景采访及人员出行 | 票据、出行及资产台账 | 主体、路段标识、目的、客运方式及人数、距离、实测乘载、供应商或燃料覆盖、分配及返程 | 从制作日志与预约凭证识别实际行程。将委托引起的客户付款出行纳入，区分购买运输、自营车辆及为其他项目共同服务的路段。 | km、人·km 或经核验车辆单位 | 每个已安排或观察到的路段 | 策划、采录和纠正活动 | 采访、勘景和人员路线 | 每参考流 | 票据、出行陈述、路线及载员证明 |
| `cp_asset` | record_contributions | 可复用设备和装修 | 序列号级活动及退役记录 | 型号及序列号、场址、工序使用或受调节面积时数、有依据寿命活动总量、预测与实际使用、其他使用方、维护及退役边界 | 连接实际资产清单，记录各项目间分配，自有、租用及供应商提供的设备使用同一资产台账。核对退役所对应的资产或废物清单。 | 件、h、m²·h | 每次使用、维护及退役 | 实际寿命或按实际核对的有依据预测 | 办公、外景、录音室、编辑室和远程端 | 每参考流 | 资产台账、操作或场次日志、寿命及处理凭证 |
| `cp_supplier` | assemble_episode | 外购场次、转录及既有音频 | 合同、来源清单及归属记录 | 供应商或责任主体、工单和组件标识、来源与权利、范围、工序及文件版本、所含设备电力及出行、实际工作量及重叠 | 核实供应及原内容来源。连接兼容的供应商清单或其有凭证的活动投入。以时段和边界匹配制作方工作并记录未解决组件份额。 | h、件或经核验工作量单位 | 每次采购和来源更新 | 对单集有贡献的全部合同工作 | 录音棚、媒体供应方及远程工作量 | 每参考流 | 发票及范围、来源清单、组件证明及服务清单 |
| `cp_material` | develop_episode | 纸张及其他具体物理流 | 库存和处理记录 | 批次及等级，领用、退回、再用和废弃量，质量基准，处理方及去向 | 将实际订购或领用纸张及其他材料匹配到单集或物理动因。称量或使用确认的等级质量，并核对场址实际库存、供应商及废物处理。 | kg 或交换专用物理单位 | 每次领用、退回及弃置 | 编辑制作及归属处理时段 | 占用场地和实际处理去向 | 每参考流 | 库存变动、秤或供应商凭证、处理凭证 |
| `cp_delivery` | handoff_episode | 可归属数字保管及首交传输 | 服务量及交付文件记录 | 实际约定文件标识和字节数、上传和重传、存储时段及副本、交付与验收时间、供应商边界 | 使用实测文件、工作量和留存日志。核对网络、存储供应商与本地信息设备的分工。两事件均完成前纳入重试和修订，此后持续归档另列。 | GB 或 GB·h | 每次交接、重试及保管时段 | 创建文件作业至较晚端点 | 本地工作站、供应商存储及传输网络 | 每参考流 | 文件或校验和值清单、服务日志及数字交付验收记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_episode` | 全部清单行 | 对相匹配的完整制作周期，将可归属交换量求和后除以 N，N 为同一可比研究组中已交付和验收的不同单集数。N 必须为正；符合条件的单集 N = 1。所有失败录制和修改归于其委托标识。独立未完成制作另行披露，仅可按有记录物理依据分配共享失败工作负荷池。 | cp_episode、匹配资源及归属台账 | 每参考流交换量 | ec-pef-allocation-2021 |
| `attribute_power` | research_electricity, capture_electricity, edit_electricity, handoff_electricity | 按时间和工序切分，从各总表时段扣除互不重叠的实测下级用量。以经验证的实测负荷、按实测状态功率加权的运行时间或可比受调节空间动因分配余量。归一化前核对全部使用和待机。将归属 kWh 求和后乘以 3.6 MJ/kWh，再应用 normalize_episode。 | cp_power、工序及表计核对 | 各工序每参考流 MJ | doe-metering-2010, ec-pef-allocation-2021, nist-si-energy |
| `allocate_device_life` | field_microphone, portable_recorder, studio_interface, audio_edit_workstation | 用单集归属活动量除以同单位的实测或估计全寿命生产性活动量，再乘以代表的实体设备件数、质量或匹配清单。涵盖全部服务与用途。记录已分配、剩余及未解决份额，总和为一。应用 normalize_episode 前，核对更换或提前退役并做敏感性评估。 | cp_asset、匹配资产清单及供应商范围 | 每参考流实体资产当量 | ec-pef-allocation-2021 |
| `resolve_travel` | interview_train, interview_car | 外购旅客运输时，各归属路段距离乘以符合条件的实际乘客数后求和。区分供应商运输清单与制作方自营路段的燃料或充电和车辆制造，并对共同用途实施物理分配。应用 normalize_episode 前核对实际行程标识。 | cp_trip、匹配车辆或运输清单 | 每参考流可归属客运周转量或车辆资源 | ec-pef-allocation-2021 |
| `measure_delivery_workload` | programme_storage, programme_transfer | 对可归属留存容量按实际保管小时积分，另汇总含重试的经核实传输字节。声明十进制或二进制口径。匹配托管及网络传输清单边界各采用一次，再对各负荷分别应用 normalize_episode。 | cp_delivery、cp_episode、供应商范围 | 每参考流 GB·h 或 GB | bbc-radio-technical-2019, ec-pef-allocation-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_episodes` | 参考及工序边界 | 核对租赁和场次活动、来源版本、单集标识、实际交付及验收。制作方台账保留修订、放弃的选题线索及各工序分配。 | 已验收节目清单、委托要求、阶段及版本日志 |
| `dq_meter_routes` | 公用工程和行程 | 核实回路、时段、使用状态功率、系列内份额及出行路段。区分实际不存在和记录不可获得。声明适用地区与技术。 | 表计与供应商细节、出行预约、负荷状态及余量核对 |
| `dq_assets` | 资产和供应商 | 匹配资产配置、服务范围、代表数量、更换、剩余份额和退役。重要预测寿命值进行敏感性分析。 | 清单来源、实际设备台账、用户及退役证据 |
| `dq_handoff` | 节目文件及外部供应方 | 使用实际委托技术和编辑条件。按照实际交付要求检查元数据和语音可懂度，记录全部重试并论证供应商覆盖。 | 技术审查、节目及组件清单、接收凭证 |

## 9. 校验规则

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_eligible` | 委托产品范围 | 要求事先委托及事实节目层级的编排。拒绝以录音单项服务、自行制作供整体出售的资产、仅播客工作或下游广播记录作为本参考产出。 | unsd-cpc3-factual-radio, bbc-radio4-factual-2024 |
| `validate_completion` | 定量参考 | 拒绝验收单集数为零或重复、文件与日期不匹配、遗漏补录及使用片长或听众指标作分母。核实首交和验收实际均已完成。 | bbc-radio-technical-2019 |
| `validate_attribution` | 清单一致性 | 拒绝表计余量不平衡、行程和供应商组件重复、无依据寿命比值及不兼容单位。每条已部署流需单一物理身份及兼容单位。 | doe-metering-2010, ec-pef-allocation-2021 |
| `validate_unknown` | 声明结果完整 | 重要记录、供应商范围、可比性证据或分配未解决时标记不完整。实际发生的直接排放、燃料及废物需具备凭证。负值需要可验证的修正或有效建模依据。 | ec-pef-allocation-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项受委托预录事实类广播单集制作服务的单元过程清单 |
| downstream_use | 按记录的重叠边界，一次性连接到广播机构、节目或听众研究 |
| allowed_use | 比较创意、采录、独立于受众数量的交付规格及验收范围相当的事实类广播节目 |
| excluded_use | 建模广播分发或收听、原作产权交易、单独录音、直播或仅播客工作 |
| required_metadata | 参考限定信息、责任主体及工序、单集身份和完成窗口、路线及前景数据来源 |
| required_quality_disclosure | 实测和估计份额、缺失数据、补录及停单处理、资产寿命期敏感性及供应商范围 |
| update_trigger | 委托要求或单集形式、远程或录音方式、供应商、设备、制作地点或交付接口变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-factual-radio | official_guidance | 联合国统计司《CPC 3.0 解释性说明》，2025-06-30，PDF 第 521–522 页，96111–96113 和 96122–96123。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 录播节目范围、重叠的录音活动及委托与原作区分 |
| falling-tree-radio | literature | Falling Tree Productions，Listen、Recent 及 Series。https://www.fallingtree.co.uk/ | 实际事实类广播制作，包括 BBC Radio 4 播出的 Into the Ether |
| bbc-radio4-factual-2024 | official_guidance | BBC Radio 4 Factual Commissioning Brief，2024 年春季，B、D 节、PDF 第 5–6 和 26 页。https://downloads.bbc.co.uk/radio/commissioning/R4_Factual_Commissioning_Brief_-_spring_2024_updatedv1.pdf | 事实类广播委托及独立制作方参与，实际单集须明确委托要求 |
| baume-radio-workflow-2018 | literature | Chris Baume，《Semantic Audio Tools for Radio Production》（2018），§§3.2.3.1–3.2.3.3，The Report。https://chrisbaume.github.io/thesis/ | 实际观察的研究、采访、主持、编辑、编排及录音室职责。不设定资源数量。 |
| bbc-radio-technical-2019 | official_guidance | BBC Radio Technical Specification v1.5 草案，2019-07-28，PDF 第 2 和 5–6 页，Summary of Requirements 及 §3.1 File Format。https://downloads.bbc.co.uk/radio/commissioning/TechnicalSpecificationRadio.pdf | 广播机构历史验收字段及合同文件交接实例，非通用设置 |
| bbc-radio-energy-2020 | literature | Fletcher 与 Chandaria，《The Energy Footprint of BBC Radio Services》，BBC R&D WHP393（2020），§1.3 Scope，印刷第 3 页（PDF 第 10 页）。https://downloads.bbc.co.uk/rd/pubs/whp/whp-pdf-files/WHP393.pdf | 区分下游播出准备、分发和收听，该研究排除内容制作。不得复用数值。 |
| doe-metering-2010 | official_guidance | 美国能源部 FEMP《Operations & Maintenance Best Practices Guide》3.0 版（2010），第 8 章 §§8.4.5、8.5.1 及 8.8。https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf | 总表及回路层级、终端及资源计量、计量策划 |
| ec-pef-allocation-2021 | official_guidance | 欧盟委员会建议 (EU) 2021/2279 附件 I §§3.2.1、4.4.4 和 4.5，更正 PDF 第 32、59 和 87 页。https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 服务功能单位、资本品相关性及细分和物理分配顺序，不提供广播专用默认值 |
| nist-si-energy | standard | NIST SP 811 附录 B.9 的 Energy (includes Work)。https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9 | kWh 至 MJ 的精确换算 |
