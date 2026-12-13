---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.captioning-titling-and-subtitling-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 预录视频的英语可关闭无障碍字幕服务

## 1. 范围与适用性

本 PCR 覆盖为客户提供的一部已录制英语视频后期制作一条英语可关闭无障碍字幕轨的受托服务。服务方根据所供音轨转写约定范围内的对白，编辑并校准文本时间，在需要时标识说话人，为聋人和重听观众表达有意义的音效和音乐，检查字幕位置以保留关键画面，交付适配锁定节目版本的一份经人工复核且可独立选择的 WebVTT 附加文件。确实采用语音识别初稿且经过完整人工复核时，可纳入该流程。源视频变化时检查新版本，必要时重新对时。排除翻译、仅对白字幕、烧录为始终可见的开放字幕、实时字幕、独立转写或对齐、标题及演职员表和音频描述。

美国国税局与 3Play Media 的案例记录了为已录制培训视频外购可关闭字幕的实际流程。密歇根州教育部门合同将离线字幕与直播分列，描述了包括可约定 .vtt 的字幕文件交付，并要求在最终提交前审查。威斯康星大学公布协商采购的英语字幕服务，说明对白、说话人及声音信息和定时文件输出。来源证明服务及可选择的交付路线，但没有为每个完成案例提供格式或代表性资源量。DCMP 提供无障碍指南，所列 W3C WebVTT 技术规范界定此格式语法。建模订单须验证实际范围、英语来源及约定交付物。来源为 `irs-caption`、`mde-contract`、`wisconsin-caption`、`dcmp-quality`、`dcmp-text` 和 `w3c-webvtt`。

冻结版 CPC 3.0 子类 96136 包括开放和可关闭字幕，同时包含另行描述的标题和字幕服务。本方法覆盖较窄的预录英语可关闭字幕服务。录制及主体视听制作、镜头及声音编排（96131）、独立声音编辑或设计（96137）、母版转制（96132）和出版发行（96140）均在交付边界外。调整字幕时间和布局只改变文本轨道，保持源画面及声音。来源为 `unsd-96136`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.captioning-titling-and-subtitling-services |
| classification_refs | CPC 3.0 96136，较窄。由观众选择是否显示的文本轨属于可关闭字幕。 |
| covered_products | 预录英语节目的一条受托英语无障碍字幕，经人工复核，以适配单一锁定节目版本的可选择 WebVTT 附件交付。 |
| excluded_products | 实时、翻译、仅对白、永久烧录及未经人工复核自动交付；独立转写或对齐；其他无障碍产品、影音更改、标题及发行。 |
| representative_product | 为所提供的预录培训视频，在约定时长范围内表达其对白、重要声音事件和说话人变化的已验收 WebVTT 附件。 |
| production_route | 确认锁定源及播放规格 → 转写或辅助成稿并核对声音 → 无障碍字幕定时定位 → 核查完整回放并校验 WebVTT → 传输且取得匹配版本验收。 |
| market_state | 最终字幕轨已验收可用，并在约定接收端测试环境中证实对匹配节目版本可读取和切换显示。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付对应该约定预录英语视听节目的已复核英语可关闭字幕轨。 |
| How much | 一个委托节目版本及语言的一条验收轨道。单独记录准确覆盖节目秒数，与字幕条数、重叠字幕持续时间、计费分钟和交付文件数区分。 |
| How well | 对全部约定播放内容验证文本、阅读和时间同步，需要时区分说话人，纳入具有意义的声音与音乐，保持可辨认且不遮挡关键信息，校验 WebVTT 文件头、编码、时间、设置和正文。确定指定播放器可选择和关闭该轨道，验收及可用接收对应同一版本。在目标播放器按已记录客户约定检查有代表性的画面位置。 |
| How long or cycle | 接收锁定素材及要求后，至最终版本可用接收和有日期验收中较晚的时点。关联初稿驳回、源版本替换、返工及边界内存储或更正。 |
| reference_flow_link | `accepted_caption_track` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的英语 WebVTT 可关闭字幕轨服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 服务方场址及期间; 订单及源节目版本; 语言及覆盖时长; 源音质及说话人和场景复杂度; 字幕格式及指定播放器; 声明时间起点及定位规则; 转写与初稿路线; 复核及最终版本; 可用交付及验收; 失败作业及期间截止; 用电及服务边界和整寿命归属。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `released_track_count` | 已验收参考服务 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 一个节目版本和语言的受托作业在可用接收且验收后计一次。该轨道的草稿、重传、格式副本、导出及重包装只增加活动量。 |
| `time_origin_and_duration` | 视听时长、字幕时间及机器辅助时长 | 时间 | s; min | 从实际提供媒体及声明起点读取播放经过时间。按帧或时码表示时，依据实际帧率、丢帧时码约定或实际呈现时间戳映射至 WebVTT 播放时间。记录非零裁切或偏移校正并对照回放验证首尾及转场。覆盖范围为约定媒体区间并集，秒数除以 60 得分钟。字幕条长度之和及票据时长不确定参考范围。 |
| `electricity_activity` | 本地工作站、外设及拆分获得的服务方用电 | 能量 | kWh | 使用积分计量能量，或匹配实测瓦特与小时相乘并除以 1,000。区分工序、供应地域、重试及共用支撑。人工时长及机器处理分钟用作分配和活动记录。换算电量须有与表计边界相匹配的实测关系。 |
| `data_activity_basis` | 传输和临时文件储存 | 数据量和容量时长 | GB; GB·h | 字节数除以 1,000,000,000 得十进制 GB。以每条路径的一个界面计真实传输和重试流量，积分各适用副本实占容量及实际留存时长，区分本地与供应商边界。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 客户提供锁定版预录英语节目、素材处理授权、目标播放器及格式和字幕样式要求。 |
| starting_condition_role | 确定视听版本、播放时间起点、完整性目标及托管开始。原录制和原节目制作在增量字幕服务外。 |
| product_classification_scope | 对一部节目录制后制作经人工复核的同语种可关闭字幕，最终交付独立 WebVTT 附件。 |
| recursive_input_rule | 纳入订单内至结案实际发生的初稿生成、语言修正、无障碍标注、重新对时、重试、质检、留存及重交。不同新委托节目版本须能分开证明作业。 |
| upstream_dataset_requirement | 对实际本地用电及设备、可选独立机器初稿及数字传输或存储，按相符边界、真实地区和时段及相容设备退役处理对接。 |
| disclosure | 声明交入源身份和完整性、验收语言和播放器、真实转写方式、验收、传输或存储截止、供应边界及场址分配。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `caption_audio_to_text` | 接收及字幕文本制作 | 纳入导入及文件版本核验、声音听辨及转写或外购初稿、人工更正、说话人及声音识别、拼写和术语核验、同步、断行和位置检查。按重要声音的实际含义和约定编辑规则加注。外包机器初稿须有真实输入及计量边界方可对接。 | `unsd-96136`; `mde-contract`; `wisconsin-caption`; `caption-workflow`; `dcmp-quality`; `dcmp-text` |
| `validated_delivery_cut` | 回放质检及交付 | 纳入格式导出、语法检查、与实际媒体配合测试、内容及可读性审查、供应方改版及试交付、字幕文件传输及有据的可用接收和验收。原节目创作、客户发行、观众播放以及后续归档在范围外。若以外部平台交付，仅归属该订单在边界内的传输、存储和验证。 | `irs-caption`; `mde-contract`; `dcmp-quality`; `w3c-webvtt`; `itu-ict` |
| `digital_load_and_assets` | 设备、实际处理及回收 | 纳入实测本地字幕制作及审片用电、联网存储设备及相关支撑、实际工作站和耳机用量。实际购买的独立初稿、传输或存储服务按真实活动及边界列示。有关设备制造、安装、更换、退役按实际或有据寿命计一次。所选提供商清单可取代所含运营或设备。 | `caption-workflow`; `itu-ict` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `intake` | 源节目接收及版本核验 | required | 核实身份、权限、视听可用性、节目经过时长和交付环境。 | 输入托管 | 每参考流 |
| `author` | 转写、无障碍字幕条及对齐 | required | 听辨、转写或校正初稿，识别重要声音，定时定位字幕。 | 前景字幕制作 | 每参考流 |
| `release` | 回放质检、WebVTT 导出及验收交付 | required | 覆盖反复审查、指定版本播放测试、可用性及客户验收。 | 参考交付 | 每参考流 |
| `support` | 本地设备、共用公用工程及数字供应商 | required | 归属实际运营和设备，以及实测数字支撑和退役。 | 设备和服务一致性 | 每参考流 |

细分建模时按唯一订单和播放器配置关联文件版本与中间字幕作业；全流程合并时作为内部活动记录。每卡表示可识别的产品、公用工程、外购服务或废物；另有重要实际交换时独立列示。

### 过程：源节目接收及版本核验（`intake`）

#### 输入

##### 产品流

###### 客户提供的锁定预录英语节目（`source_recorded_program`）

记录交入节目身份、版本、音轨和可播范围；在托管台账追踪替换与来源，不归属原制作。

- 选定流：客户提供的锁定预录英语节目
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_order_intake`
- 来源：`unsd-96136`; `irs-caption`; `mde-contract`

###### 源节目导入及核验用电（`ingest_electricity`）

实测授权下载或访问、完整性检查以及确需提取工作音轨或生成代理文件的设备用量。核对表计，避免与本地存储重复。

- 选定流：源节目导入及核验用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_intake`
- 来源：`mde-contract`; `itu-ict`

#### 输出

### 过程：转写、无障碍字幕条及对齐（`author`）

#### 输入

##### 产品流

###### 字幕转写及字幕条制作用电（`caption_authoring_electricity`）

实测主动听辨、文字编辑、人工对时或本地语音识别、修订及可归属待机的字幕工作站和集成外设电量。不凭节目分钟推算电量。

- 选定流：字幕转写及字幕条制作用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_author`
- 来源：`dcmp-quality`; `caption-workflow`; `itu-ict`

###### 外购自动语音识别初稿服务（`external_speech_recognition_draft`）

仅用于实际单独购买机器初稿，以含重试的实际输入音频分钟计，须有据的产品边界、地点及方法。捆绑服务已含机器环节时只列入该服务清单；购买范围外的必要人工后续处理另行归属。

- 选定流：外购自动语音识别初稿服务
- 流属性/单位：时间 / min
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_draft`
- 来源：`caption-workflow`; `itu-ict`

#### 输出

### 过程：回放质检、WebVTT 导出及验收交付（`release`）

#### 输入

##### 产品流

###### 回放审查和 WebVTT 导出用电（`review_and_export_electricity`）

计量回放审查及其修订和再次导出、技术校验及本地文件交接。区分重做，防止与制作环节已归属的设备电量重叠。

- 选定流：回放审查和 WebVTT 导出用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_release`
- 来源：`mde-contract`; `w3c-webvtt`; `itu-ict`

#### 输出

##### 产品流

###### 已验收的英语 WebVTT 可关闭字幕轨服务（`accepted_caption_track`）

对受托节目可独立选择字幕轨在对应可用接收和验收时计一次。字幕条、时长、草稿和多副本仅作为活动量。

- 选定流：已验收的英语 WebVTT 可关闭字幕轨服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：`fixed_value`
- 适用范围：`generic`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_order_release`
- 来源：`unsd-96136`; `mde-contract`; `w3c-webvtt`

### 过程：本地设备、共用公用工程及数字供应商（`support`）

#### 输入

##### 产品流

###### 外购字幕作业固定网络数据传输（`external_fixed_data_transfer`）

记录实际传输路径、收发角色、供应地域和覆盖。按各路径单一界面计入源媒体、工作或审查文件及接收字幕有效载荷和真实重试；与平台覆盖核对排重。

- 选定流：外购字幕作业固定网络数据传输
- 流属性/单位：数据量 / GB
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_data`
- 来源：`irs-caption`; `mde-contract`; `itu-ict`

###### 外购字幕作业临时文件存储（`provider_temporary_storage`）

对节目工作副本、修正字幕及交付文件采用边界内实占存储，并关联可辨识合同范围。保留容量、留存时长及真实副本，不延伸至验收后库内存储或重复计入捆绑和分项。

- 选定流：外购字幕作业临时文件存储
- 流属性/单位：容量时长 / GB·h
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_data`
- 来源：`irs-caption`; `itu-ict`

###### 独立本地存储和网络设备用电（`local_storage_network_electricity`）

实测独立本地设备，按实际文件占用、传输或有因果关系的运行活动归属。工作站或外购服务已包括的设备不另计。

- 选定流：独立本地存储和网络设备用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_support`
- 来源：`itu-ict`

###### 字幕作业间照明电力（`caption_room_lighting`）

独立追踪或按占用面积时间有因果关系地分配可归属照明。对相同期间与场地总量及其他用户核对。

- 选定流：字幕作业间照明电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_support`
- 来源：`itu-ict`

###### 字幕作业间制冷电力（`caption_room_cooling`）

对确实发生的独立计量或物理归属制冷，按有因果关系的实测散热或工况归属。不能将全场用电另加到已计设备及供冷用量上。

- 选定流：字幕作业间制冷电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_support`
- 来源：`itu-ict`

###### 已安装字幕制作工作站份额（`caption_workstation_share`）

按实际计算机及全寿命实测活动计。独立组件避免重复；资产数据集已涵盖的使用能耗须核对排重。

- 选定流：已安装字幕制作工作站份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict`

###### 已配置有线监听耳机设备份额（`caption_headset_share`）

独立供给有线监听耳机用于对白及声音校核时，选择实际设备和全寿命监听活动。使用其他硬件类型时按类型另列。

- 选定流：已配置有线监听耳机设备份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict`

###### 已安装字幕审查显示设备份额（`caption_display_share`）

按独立显示器真实配置及整寿命审片活动计。工作站清单已含相同实物显示器时省略该行。

- 选定流：已安装字幕审查显示设备份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`dcmp-text`; `itu-ict`

#### 输出

##### 废物流

###### 送电子设备处理的退役字幕工作站（`retired_caption_workstation`）

工作站实际单独退役时记录扣除独立处置组件的设备净重、实际接收去向和处理。按原资产全部使用者分配，并剔除已覆盖的处置阶段。

- 选定流：送电子设备处理的退役字幕工作站
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `use_physical_activity` | 共用字幕运营及设施 | 分配前先按端点及作业分表细分。将实际听辨、更正、对齐、回放及导出活动关联节目和订单。按有据的设备时长和运行状态分配共用电力或待机，并覆盖所有用途。客户在服务门槛外的播放另行处理。按期间及组件核对能耗，含其他服务；售价、节目分钟费率及字幕条数不能替代物理原因。 | `mde-contract`; `caption-workflow`; `itu-ict` |
| `corrected_and_failed_jobs` | 字幕、改版、取消及共享素材 | 记录要求的替换、重对时、质检退回、格式驳回和传输重试，并将路线内失败或取消作业归入适当结案组。用期初和期末在制台账将累计活动只结转一次。适用的同一原字幕轨重复交付或验收变动不增加产出。供稿及共享字幕指南不形成共产品或替换抵扣。 | `irs-caption`; `mde-contract`; `itu-ict` |
| `device_lifetime_allocation` | 设备及电子废物 | 对各设备的适用制造、安装、设备变更及实际退役，以归属物理活动除以该设备所有用户的整寿命活动，乘相符清单。采用工作站、显示器或耳机的观测使用，需要时采用有据的共用待机代理。存储设施采用与负担有因果关系的实占容量时长等实用活动。含记录的以往、当前及有据的剩余活动；退役时各寿命份额加总至一。供方清单已含运营用电或退役时，同边界和份额不重复计入。 | `itu-ict` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_intake` | intake | source_recorded_program | 源节目与订单接收台账 | 订单编号、确定节目版本和校验值、语言及服务要求、核准时间范围、权利和接收例外 | 核对实际接收的节目及时间范围与工单；按同一工单和版本编号区分素材改版。该记录用于保管核对，最终验收登记在交付工序。 | item; min | 逐订单建档，并逐次记录素材接收、替换及接收检查。 | 从初次接收锁定节目及规格到核实音画可播及覆盖时段；后续替换素材的收件记录保留至结案或取消。 | 实际字幕服务方的接收与播放检查环境，以及客户发送源素材的端点。 | 每参考流 | 授权和订单要求；标明准确版本或校验和、音轨、时间起点及锁定范围的源素材清单；带日期的可播放性核验及接收异常记录。 |
| `cp_order_author` | author | 字幕提示创建、语言和时序编辑及记录的修订 | 字幕提示和返工台账 | 订单和节目版本、所编字幕提示编号、语言、时间错误和实际修订、草稿来源和重试原因 | 追踪编制、精确字幕时序和真实编辑尝试，包括修复外部草稿。由工单及提示编号关联交付版本，验收件数在交付工序记录。 | item; min | 逐次记录转写或字幕条工作版本、时序与内容检查及更正，包括每次机器草稿返工。 | 从首次转写或经审查的草稿开始，到形成最后验收版本或取消为止的制作、重新定时与修订，保留被替代草稿和拒收所引发的作业。 | 实际字幕制作场所及审查回放环境；使用采购草稿时标识实际处理供应商。 | 每参考流 | 关联锁定节目的字幕条版本清单；按约定回放对照词句、说话者及声音提示、时序、连续性及位置的审查记录；保留更正、失败尝试及核实工作版本的移交记录。 |
| `cp_order_release` | release | accepted_caption_track | 字幕交付与验收台账 | 订单、实际获准同语闭合字幕轨的语言及版本、字幕提示覆盖、质检、文件完整性、交付时间及确认、实际拒绝或替换 | 核对交付字幕和质检与约定节目及时间范围，匹配首次实际交付和确认，仅计唯一合格验收。将被拒版本关联实际返工，不增加分母。 | item; min | 逐次登记回放或语法质检、导出、送交或拒收版本、可用接收及验收或取消事件。 | 覆盖审查测试、重新导出、试交付、更正、重试和边界内留存，截止于同一文件的可用接收和带日期验收中的较晚者，或取消。 | 声明的技术审查环境及指定播放器、运营方导出和交付端点，以及客户实际接收点。 | 每参考流 | 覆盖全部约定播放内容的审查及同步和连续性检查、目标播放器中代表性位置和字幕开关测试、WebVTT 语法验证及源素材和字幕轨版本校验和；保留匹配到同一版本的客户可用副本接收确认和带日期验收。 |
| `cp_power_intake` | intake | ingest_electricity | 阶段设备表计及作业台账 | 场址、工单、供电来源和总分表编号、源文件接收、技术接收播放及文件准备的实测 kWh 或实测 W 及时长、待机及供应边界 | 对源文件接收、技术接收播放及文件准备用表计差值或在相符运行时段积分实测功率，记录实际用电。按总表和时段编号与其他活动核对以闭合，仅归属一次本支路，并排除供应方清单已计负荷。 | kWh; W; h | 逐计量时段读表，标记其涵盖的每次接收、技术回放检查或源文件准备任务。 | 覆盖字幕场址的首次接收、技术回放及准备，包括匹配作业组期间的实际待机、重复核验及替换源素材作业。 | 服务方接收工作站及用于准备的集成回放、存储或网络端设备输入，或相应计量支路。 | 每参考流 | 表计身份和校准记录；同步的接收作业、供电场址、实测状态和轨迹时间；将测量与同一边界核对，并记录估算不确定性。 |
| `cp_power_author` | author | caption_authoring_electricity | 阶段设备表计及作业台账 | 场址、工单、供电来源和总分表编号、字幕编制工作站、播放与提示编辑状态，包括实际返工的实测 kWh 或实测 W 及时长、待机及供应边界 | 对字幕编制工作站、播放与提示编辑状态，包括实际返工用表计差值或在相符运行时段积分实测功率，记录实际用电。按总表和时段编号与其他活动核对以闭合，仅归属一次本支路，并排除供应方清单已计负荷。 | kWh; W; h | 逐个记录实测时段及每段听辨、转写、本地识别、字幕条编辑或更正作业。 | 覆盖匹配作业组和场址用电时段内从首次草稿到同步及实际返工的制作，包括结案或取消前可归属的运行、空闲及待机。 | 实际制作场址的字幕工作站、显示器、本地回放设备和集成外设；标明计量设备或支路边界。 | 每参考流 | 经校准且带时间戳的负荷轨迹，与制作和更正作业及设备实际状态匹配；区分本地识别与采购草稿边界；核对待机、并发用户及估算份额，记录不确定性。 |
| `cp_power_release` | release | review_and_export_electricity | 阶段设备表计及作业台账 | 场址、工单、供电来源和总分表编号、审查回放、导出、核验及重新交付设备的实测 kWh 或实测 W 及时长，包括同一文件可用接收与带日期验收之间的可归属活动、待机及供应边界 | 以表计差值或在相符的时段积分实测功率，记录实际审查回放、导出、核验及重新交付负荷，截止于同一文件可用接收和带日期验收中的较晚者，或取消。按总表及计量时段编号与其他活动核对，同一支路只计一次，排除供应方清单已计负荷。 | kWh; W; h | 逐计量时段登记，并记录每次审查回放、WebVTT 导出、核验或重新交付。 | 覆盖同一版本实际审查、导出、测试及返工，直至可用接收和验收中的较晚者或取消；包括边界内重试及可归属空闲运行。 | 服务方实际审查或播放器环境、导出及本地交付核验设备的输入端或回路；标明表计和供电场址。 | 每参考流 | 校准表计或设备实测功率记录，与播放器测试、导出、重试及重新交付时间同步，并关联同一文件的实际接收和带日期验收；核对计量边界内的作业及其他负荷，记录估算不确定性。 |
| `cp_power_support` | support | local_storage_network_electricity; caption_room_lighting; caption_room_cooling | 共用场地计量和负荷分配台账 | 场址、工单、供电来源和总分表编号、共用本地存储和网络、室内照明及制冷支路的实测 kWh 或实测 W 及时长、待机及供应边界 | 按支路计量共用本地存储和网络、室内照明及制冷支路。总表和分表的同期读数只核对一次，将直接归属工序用电、可归属共用负荷、损失及无关用途核对至总表。排除供应清单已计用电。 | kWh; W; h | 逐支撑回路计量时段读表，标记归属时使用的每段存储与网络作业或共用房间占用及公用设备状态变化。 | 覆盖匹配作业组和场址完整计量时段，从源素材接收到可用收件及验收均完成或取消，纳入同期占用者、待机和更正作业。 | 实际服务场址内受控本地存储和网络设备输入端及房间照明和冷却回路，与共用供电表计关联。 | 每参考流 | 表计标识及校准记录；同步的存储与网络、占用和设施运行状态日志；有物理依据的支撑负荷分配与包括其他用户在内的完整总表边界核对闭合，注明残余及估算不确定性。 |
| `cp_draft` | author | 外购独立机器初稿处理活动 | 服务任务日志、订单和处理覆盖 | 音频及发送分段、各次实际输入秒数、可核实模型或处理地域、驳回及重复、计费覆盖和内部或捆绑处理 | 将各次实际识别的节目分段关联订单，分别汇总重复尝试，并保留外购机器初稿声明的单位和实际操作。本地识别计入本地电力。另计真实人工核实及更正。 | s; min; 提供方声明的活动单位 | 各准备、任务及每次重试 | 从源素材接收起追踪外购草稿及可归属重试，直至同一最终字幕文件的可用接收和带日期验收均完成，或取消。 | 实际识别提供方和本地制作场址 | 每参考流 | 机器日志或票据依据、实测活动覆盖、地域及排除。 |
| `cp_data` | support | 数字传输及临时文件存储 | 端点仪表、访问日志及提供方声明 | 收发方向、源或代理类型、传输路径、字节基准、尝试、存储容量及持续期、缓存和副本覆盖、地域、交付和留存节点、捆绑合同各提供者 | 每条路径采用一个计量边界的实际传输量。按各自时段分别累算本地及供应方临时实占字节，直至同一可用字幕文件实际接收且完成有记录的验收，或订单取消。核实合同或数据集边界、运营和地点。后续客户发行和归档单列。按工单、版本及传输编号将接收和交付关联至同一保障台账，区分不重叠的托管存储与传输范围，并将收发两端核对至同一次传输。 | GB; GB·h | 每次传输或占用及时间边界变化 | 从源素材接收到同一字幕文件实际可用接收和有记录验收中的较晚者，或取消；纳入两端点间可归属的副本及传输重试。 | 服务方工作环境、可控本地网络、约定传输或存储商 | 每参考流 | 成对端点与清单行核对、供应方资料和收发留存覆盖；以同一文件的可用接收及有记录验收或取消记录核实截止点。 |
| `cp_assets` | support | 已安装工作站、显示器与耳机和实际退役 | 资产账、各设备阶段资料及废物接收 | 编号及配置、已完成操作、全部使用组、过往和当期及剩余用量、集成状态及更新、设备身份、重量及处理、安装边界及退役凭证 | 保留相符供方阶段及可观察驱动记录。核查累计时段并按全部活动分配。记录独立处理的组件和可核实去向。核对设备制造、使用及退役覆盖。 | item; h; GB·h; kg | 安装、运行时段、更换、退役 | 完整寿命及有据剩余活动 | 实际安装资产及所证实的退役路线 | 每参考流 | 完整制造范围、实测驱动及用量核对、退役接收和不确定性。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_track_service` | 清单交换及比较基准 | 对已结且相符的服务组，将直接归属或物理分配后的活动量总和，除以唯一验收节目版本及语言轨道的正数量。跨期作业余额只带入一次，失败订单按其路线范围分配。审查导出、重试及重复文件不改变分母。 | cp_order_intake; cp_order_author; cp_order_release; 同组活动及期初期末台账 | 各自单位的每参考流交换量 | `irs-caption`; `mde-contract`; `itu-ict` |
| `time_and_activity_accounts` | 区分节目经过时长及作业计量 | 使用锁定节目区间及真实源播放起点。将覆盖的无重叠秒段累加，分钟报告时除以 60。单独记录机器初稿每次实际音频秒、编辑时长和字幕条数。验证字幕起点顺序、结束迟于开始，并在约定范围内可播放。按客户配置及回放检验多人声音重叠。 | cp_order_intake; cp_order_author; cp_order_release; cp_draft | 可比节目时长、实际机器及人工活动及帧和偏移对齐依据 | `mde-contract`; `w3c-webvtt` |
| `energy_and_digital_operations` | 各表计、平台及设备活动 | 累加相符时段的计量 kWh，或积分 W × h 除以 1,000。在同一负荷全用户集内归属，只对同一边界已单列子回路扣减。换算实际字节为 GB、按每路径计一次传输及按真实存储小时积分临时 GB。上游电力设备采用已证实提供方活动和边界。 | cp_power_intake; cp_power_author; cp_power_release; cp_power_support; cp_data; cp_draft | 独立的服务与用电数量及地域和边界核查 | `caption-workflow`; `itu-ict` |
| `nonoverlap_lifetime` | 设备份额及退役 | 将相容设备制造、维修或退役清单乘以同台设备和同阶段的归属驱动量与全用途整寿命驱动量之比。核对既往、当期及预计剩余份额，并根据实际更新。归一前消除重叠，不计未经验证的回收抵扣。 | cp_assets; cp_power_intake; cp_power_author; cp_power_release; cp_power_support; cp_data | 相符基准的设备与归属固体废物 | `itu-ict` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `caption_intelligibility_and_placement` | 目标内容和可用播放 | 在声明播放器中对照源核验字幕的文字、易理解程度、说话人或重要非对白处理、顺序和位置。保留音频含义且不遮挡关键画面。具客户特定及已记录容差时应用。 | 源和版本记录、全程复核日志、实际播放测试、字幕质检及验收。 |
| `valid_file_and_receipt` | 技术验收及节目版本身份 | 核对 UTF-8 WebVTT 正文及头、字幕条定时顺序及时长、允许设置和正文、正确文本轨绑定和开关测试。确认接收方得到匹配可用版本并记录实际验收。语法工具的结果不能单独证明无障碍质量及客户验收。 | 文件校验、元数据或版本校验值、播放及匹配的交付验收记录。 |
| `observational_coverage` | 计量及对接供方边界 | 采用边界明确且具有代表性的真实表计和工况。披露不明副本、机器初稿端点或提供方服务组成、未计量部分及实际适用设备退役。 | 系统台账、账单边界、同步设备记录、处理证据及不确定性。 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_assigned_caption_route` | 服务范围 | 拒绝非预录源、来源语言或版本不相容、翻译字幕、开放或直播字幕、仅对白而缺必要无障碍内容，以及将初稿或未人工复核的全自动产出当作完成服务。 | `unsd-96136`; `irs-caption`; `dcmp-quality` |
| `validate_program_and_gate` | 数量、格式及验收 | 拒绝零或负或重复完成轨数、缺失经过时间基准或源身份、无效 WebVTT、规定测试下不可播放，以及缺少匹配可用接收和验收。保留合同字幕条及设置要求，采用实际容差。 | `mde-contract`; `dcmp-text`; `w3c-webvtt` |
| `validate_operational_data` | 传输、能耗、共用及资产 | 拒绝无据服务量换算、以处理器或节目分钟直接作电量、缺失失败和重试或跨期负担、交叠区间不一致、重复供应商和分项边界、无效资产寿命份额及把未知退役视为零废物。 | `caption-workflow`; `itu-ict` |
| `validate_comparison` | 下游比较 | 要求节目覆盖及语言、说话人及声音画面情形、同步和位置要求、交付文件及播放器、审查深度、交付和本地或外购资源边界相容。价格方案和观看量不能使功能产出相等。 | `wisconsin-caption`; `dcmp-quality`; `w3c-webvtt`; `itu-ict` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 对一部版本固定的预录节目，建模有据的受托英语可关闭字幕制作，直至验收及可播数字交付。 |
| allowed_use | 相符审查、ICT 和设备寿命边界下，对声明节目和播放器使用等功能、经人工复核的 WebVTT 无障碍字幕轨的归属型评价。 |
| excluded_use | 翻译、直播、开放、仅初稿或未经复核的自动产出；完整视听制作及下游发布和观看；作为通用节目分钟强度。 |
| required_metadata | 节目版本、语言、长度、时序及播放器设置，字幕及作业路线，验收及托管事件，实质场址及供方边界、资产及失败。 |
| required_quality_disclosure | 原资料和场址范围核对，字节及供方重叠、不确定与估计、质检及无法获取的活动。 |
| update_trigger | 源语言及版本类型、字幕服务或自动初稿路线、同步和显示规则、播放器或文件交付、场址或提供商，或支撑清单方法改变。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-96136 | official_guidance | UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 523–524, subclasses 96131–96140. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 冻结版分类覆盖开放和可关闭字幕及标题和翻译等字幕作业，并区分母版转制、剪辑、声音设计和发行。 |
| irs-caption | dataset | 3Play Media, IRS case study, The Situation, The Approach and The Results, accessed 10 December 2026. https://www.3playmedia.com/case-studies/irs/ | 提供方记录预录培训材料字幕的真实外购和接收。案例同时含转写，且未披露每次交付格式、采购活动或资源消耗。 |
| mde-contract | official_guidance | State of Michigan, Michigan Department of Education, Contract MA 210000001559, Schedule A §1.1(a)–(c) and §2.2, printed pp. 30–31, PDF pp. 33–34. https://www.michigan.gov/-/media/Project/Websites/dtmb/Procurement/Contracts/006/210000001559.pdf | 界定独立离线字幕文件流程、.vtt 交付示例、定位、完整及最终提交前审查和批准。合同要求不说明实际订单，也不设本 PCR 的通用法规阈值。 |
| wisconsin-caption | dataset | University of Wisconsin–Madison, Media captioning, transcription, and audio description vendor pricing, Captioning and transcription pricing, accessed 10 December 2026. https://kb.wisc.edu/accessibility/15016 | 实际英语字幕协商采购，含说话人与声音信息的转写、对齐及 .VTT 等文件生成。不将费率及单独对齐业务作为排放或用能代理。 |
| dcmp-quality | handbook | Described and Captioned Media Program, Captioning Key, Elements of Quality Captioning, Definition and Quality, accessed 10 December 2026. https://dcmp.org/learn/captioningkey/599 | 支持时间同步的对白和关键非对白与说话人内容、可读性、完整性及避免遮挡关键画面。须证实节目特定要求。 |
| dcmp-text | handbook | Described and Captioned Media Program, Captioning Key, Text, line division and placement, accessed 10 December 2026. https://dcmp.org/learn/captioningkey/597 | 基于画面、说话人及其他视觉信息的字幕断行及位置。采用实际约定做播放器测试，不设通用限值。 |
| w3c-webvtt | standard | W3C, WebVTT: The Web Video Text Tracks Format, Candidate Recommendation Draft 20 May 2026, Introduction and §§3.3, 4.1, 4.2.2, 4.4 and 4.5. https://www.w3.org/TR/2026/CRD-webvtt1-20260520/ | 规定同步 UTF-8 字幕条文件及设置和正文的版本化技术定义。接收播放器的轨道使用与人工无障碍复核仍须订单证据。 |
| caption-workflow | literature | 3Play Media, What Is 99% Accuracy, Really? Why Caption Quality Matters, caption production steps and human review, accessed 10 December 2026. https://www.3playmedia.com/blog/caption-quality/ | 提供方描述了字幕制作的语音识别初稿、人工更正及复核工序。不采用准确率、设备数据或通用处理比例。 |
| itu-ict | standard | ITU-T Recommendation L.1410, November 2024, §§7.1.5, 7.2.3.5 and 7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 支持 ICT 设备寿命、运营、供方系统边界和有据的网络或设施分配，不规定服务能耗强度。 |
