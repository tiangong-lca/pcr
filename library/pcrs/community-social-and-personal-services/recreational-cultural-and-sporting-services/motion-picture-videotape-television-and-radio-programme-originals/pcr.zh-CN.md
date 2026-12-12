---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-videotape-television-and-radio-programme-originals
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 以整体出售为目的的自行制作数字纪录长片原件

## 1. 范围与适用性

本规则适用于制作方自行制作并拟连同该纪录片原件的全部附属财产权整体出售的已完成数字实拍纪录长片原件。制作方主动发起、控制创作并承担制作风险，且无为他人制作该原件的合同。要求提供制作期间形成的有日期的整体出售目的凭证，例如获批投资或销售计划，或面向全权收购的原件要约，并与实际授予权利、融资及产权记录一致。潜在买家的有条件意向不能证明委托。对确定客户负有约束性制作义务、母版完成前有约束性整体收购承诺或买家依合同掌握制作控制时，均超出本限定范围。资助、捐款或股权出资在其条款保留制作方责任及有凭证的出售目的时，可用于支持自行制作。(`unsd-cpc3-film-originals`、`sundance-unrest-case`、`sec-documentary-rights-sale`)

参考产出是首次完成的表达原件，由可复现的视听母版及有记录的制作方所持权利识别。交付文件、地域或有期发行许可及“全媒体权利”用语均不能证明全部财产权转让。记录已取得的片段、音乐、参与者及底层权利及其对原件的限制。完成技术验收且可核验交存的原件无需已公开发行或出售才可计数。《Unrest》证明了制作方立项纪录片的研发、外景与远程录制及发行前融资工艺；其按窗口授予的许可不能证明该片以整体出售为目的或符合本规则。两项未完成纪录片权利被收购的记录仅说明转让条款范围，未达到本规则已完成原件的参考条件。(`sundance-unrest-case`、`pbs-unrest-interview`、`sec-documentary-rights-sale`、`oecd-film-originals`)

排除为他人受托制作的电影或电视（96121）及广播节目（96122）、录音原件产出（96113）、粗剪、拍摄素材、独立出售片段、不含新实拍的纯档案汇编、虚构影片、纯动画、分集电视及音频广播。放映、平台适配、发行复制及后续版权或权利交易均不产生另一件参考原件。(`unsd-cpc3-film-originals`、`oecd-film-originals`、`dci-digital-master-142`)

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-videotape-television-and-radio-programme-originals |
| classification_refs | CPC 3.0 96123，较窄范围 |
| covered_products | 自行制作且拟连同附属财产权整体出售的数字实拍纪录长片原件 |
| excluded_products | 受托电影或电视或广播节目、完工前已有收购承诺、未完成项目或粗剪、许可使用、单独片段、虚构、纯档案汇编、复制和放映 |
| representative_product | 一件经核验首次完成的纪录片原件，包括画面、编排声轨及所需母版组件 |
| production_route | 制作方发起开发 → 原创实拍与声音采集 → 剪辑、套底、调色、声音及完成处理 → 核验并交存首版原件母版 |
| market_state | 首次完成母版已登记入库，有制作方风险及原件连同权利出售目的证据，与实际成交日分开 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成并经核验交存一套承载符合条件自行制作纪录原件的首次视听母版 |
| How much | 一部片名的一项首次批准版本，包括完整画面、声音呈现及所需支持组件 |
| How well | 符合实际制作方和保管方关于画面、声音、同步、必要字幕、完整性及权利记录的条件 |
| How long or cycle | 从有记录的自行制作研发至原件批准与首次核验入库中较晚的事件，纳入间隔工作 |
| reference_flow_link | `completed_documentary_original` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的自行制作数字纪录长片原件 |
| 参考流属性 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 制作主体及片名标识; 版本及片长; 外景及远程采录路线和场址; 母版画面声音字幕组成; 自行制作责任及风险; 融资及完工前义务; 有日期的原件整体出售目的及权利链; 制作方批准及首次核验入库时间; 首次保管及存储范围; 来源内容及供应商归属 |

分别记录片名、母版版本、组件及权利。画面序列、最终混音、字幕文件、校验值清单、安全副本或不改变表达的导出文件都可属于同一原件。同组符合条件的完成原件每项只计一件。未完成片目、废弃拍摄及格式重制不增加完成数量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `original_count` | 参考产品 | 件数 | 件 | 完成内容批准及核验入库后，用 cp_master 计数唯一片名及首次验收母版。未采用素材、失败渲染及修订保留在同项目归属清单中。 |
| `record_energy` | 实际电力 | 能量 | MJ | 保留来源、电压、工序、表计及原始 kWh。归属 kWh 乘以 3.6 转为 MJ。内部发电和先前充电电池所用电力均须与实际供应来源核对。 |
| `shot_and_device_time` | 制作和设备使用 | 时间 | h | 采集设备状态及实际占用，分别记录拍摄、待机、编辑、渲染及归档。成片时长是描述参数，不能单独代表任一工序用能。 |
| `custody_units` | 数据或实物保管 | 数据量、容量时数或实测质量 | GB、GB·h 或 kg | 分别记录实际存储、传输字节及实物载体质量，声明十进制或二进制口径。不使用数据量或载体质量与用电的通用换算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 制作方开始已识别纪录项目的可归属自行制作开发，明确既有日记、素材、音乐、设备和场所及其来源。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 拟连同全部财产权整体出售、无为他人制作合同的数字实拍纪录长片原件，已完成首版、编辑技术批准及核验初次母版入库 |
| recursive_input_rule | 有条件时为外部画面、独立制作的乐谱或录音和合同服务连接对应上游清单。内部新采集画面保留在本前景。连接一次有据归属份额，区分作品、片段及载体。 |
| upstream_dataset_requirement | 按供应、时期、范围及单位匹配实际设备、场所、交通、数字服务、能源和材料。上游清单缺失作为不确定性，许可不提供交换量。 |
| disclosure | 声明独立制片、投资人、潜在买家与供应商职责，融资和合同时间线、素材谱系、母版组件及权利限制、保管截止点及排除的下游工序。 |

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| `establish_own_account` | 数据集连接到本参考前 | 记录制作方风险与控制、当时的原件整体出售目的、其他融资或审批义务，以及无预先制作或收购该母版的合同。区分初步意向、组件服务采购、联合制作和实际完工前产权义务。不得以晚期收购或影展文件推断此前无合同。 | unsd-cpc3-film-originals, sundance-unrest-case, sec-documentary-rights-sale |
| `make_documentary` | 实际研发、采录和完成处理 | 纳入故事研究、接触及勘景、权利许可及编辑准备、归属外景和远程画面与声音采集、人员和设备调运、导入编排和重做直至锁定画面、套底调色、声音剪辑及混音、实际无障碍组件和最终质检。纳入属于同一原件的失败开发、未采用拍摄和重复渲染。 | pbs-unrest-interview, bafta-albert-accelerate-2025, oecd-film-originals |
| `account_custody` | 首次参考原件结项 | 分别记录首套已批准完整母版及首次核验入库。入库可为制作方安全存储或指定母版保管方。两事件均发生前纳入可归属临时备份、符合性修复和必要首交。完成后二次发行交付、市场服务、许可、适配及持续留存另计。 | dci-digital-master-142, oecd-film-originals |
| `bind_suppliers` | 实际共用或外包操作 | 纳入所有制作责任方的归属电网和直接燃料、出行住宿、材料、审片公用工程、资产设备使用、所占场所及实际废物。每项外购作业或责任方执行工序采用一份经核对清单。另列下游影院播放、发行复制及包装、宣传和观众出行或观看。 | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |

## 6. 过程清单结构

每种物理载体、设备身份、材料、服务、废物路线或排放物种单独建交换。既有乐谱和录音仅作为独立识别的投入。复合设备套装记录各独立清单边界。实际替代供应、来源媒体组件、分包录音棚服务、冷却、水、燃料品种或废物跨越研究边界时增加对应流卡。筛查确认存在但缺数量时不得记零。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `develop_original` | 研发首次纪录片原件 | required | 实际独立选题开发、研究、接触和准备 | foreground_production | 每参考流 |
| `acquire_documentary` | 采集外景或远程画面和声音 | required | 新数字实拍画面、相关声音和操作 | foreground_production | 每参考流 |
| `finish_original` | 剪辑、套底、调色与混音形成首次母版 | required | 实际画面、声轨、节目组件与完成工序 | foreground_production | 每参考流 |
| `secure_original` | 核验并首次交存母版 | required | 最终批准原件并核验首次入库，含较晚事件前活动 | foreground_production | 每参考流 |

### 过程：研发首次纪录片原件（`develop_original`）

#### 输入

##### 产品流

###### 交流电（`development_power`）

归属实际研究、接触策划及场地登记的工作站负荷和可分配共用房间用电。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_energy`
- 来源：bafta-albert-accelerate-2025

###### 既有身份明确的数字视频日记片段（`source_diary_footage`）

定义影片开始前已录制的视频日记，按独立识别片段登记、注明实际时间顺序并有条件连接经核实制作份额。专为本片录制的新素材计入前景。

- 选定流：既有身份明确的数字视频日记片段
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_supplier`
- 来源：unrest-director-kit

### 过程：采集外景或远程画面和声音（`acquire_documentary`）

#### 输入

##### 产品流

###### 交流电（`capture_power`）

计量实际采录及远程协调负荷，包括在供电点计量外景电池充电。核对录音棚或网络供应覆盖；发电机产电保留为内部流。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_energy`
- 来源：bafta-albert-accelerate-2025

###### 石油柴油（`generator_diesel`）

实际用于摄制现场发电机时，核对原始燃料供应及发电机负荷。燃烧仅连接一次，固定式运行与车辆活动区分。

- 选定流：石油柴油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_site`
- 来源：bafta-albert-accelerate-2025

###### 铁路客运服务（`crew_train`）

用于实际制作相关的外购铁路出行。保留各区段、乘客标识及可归属往返，使用兼容上游服务清单。

- 选定流：铁路客运服务
- 流属性/单位：客运周转量 / 人·km
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trip`
- 来源：bafta-albert-accelerate-2025

###### 柴油轻型厢式车货运服务（`equipment_van_service`）

实际外购该方式设备运输时记录载重及载货路段。识别空驶调度或返程，仅按供应商边界有需要时拆分。

- 选定流：柴油轻型厢式车货运服务
- 流属性/单位：货运周转量 / 吨·km
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trip`
- 来源：bafta-albert-accelerate-2025

###### 酒店客房住宿服务（`field_lodging`）

拍摄引起住宿时，记录实际占用间夜及团队份额。连接兼容供应商清单，人员交通与住宿分别建交换。

- 选定流：酒店客房住宿服务
- 流属性/单位：客房间夜 / 间夜
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trip`
- 来源：bafta-albert-accelerate-2025

###### 数字电影摄影机机身（`documentary_camera`）

对每台自有、借用或租赁机身，按含试拍和未采用镜头的可追溯使用量及有据可比寿命使用量分配。核查上游套装是否已纳入镜头及支架。

- 选定流：数字电影摄影机机身
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

###### 便携式数字录音机（`field_sound_recorder`）

用于同期或独立采访收音时，保留装置序列号和寿命份额，核对套装话筒及供应商组件。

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

###### 平板计算机（`remote_interview_display`）

作为远程采访显示或提示设备使用时，归属录制端或采访端的实际使用和寿命份额。独立网络或终端运行仅按凭证计入。

- 选定流：平板计算机
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_asset`
- 来源：pbs-unrest-interview

###### LED 视频灯具（`portable_led_share`）

按适当寿命份额核算实际自有或租用灯具。本期负荷纳入采录用电或实际发电机投入。

- 选定流：LED 视频灯具
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

#### 输出

##### 基本流

###### 排入空气的化石源二氧化碳（`generator_fossil_co2`）

运行的化石燃料发电机产生本物种时，使用经核实碳平衡或直接排放凭证，避免重复计入已有的独立燃烧数据集。其他物种分别筛查。

- 选定流：排入空气的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_site`
- 来源：bafta-albert-accelerate-2025

### 过程：剪辑、套底、调色与混音形成首次母版（`finish_original`）

#### 输入

##### 产品流

###### 交流电（`finishing_power`）

纳入批准前实际剪辑、同步、调色、声音剪辑、清理噪音、渲染、审片及重做负荷。区分后期供应范围中已经计入的用电。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_energy`
- 来源：bafta-albert-accelerate-2025

###### 数字视频剪辑工作站计算机（`edit_workstation_share`）

分配物理剪辑工作站及有依据寿命期维护和退役。在研发、编辑和核验阶段均使用时合并到同一序列号台账。

- 选定流：数字视频剪辑工作站计算机
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

###### 授权档案动态影像片段（`licensed_archive_clip`）

实际使用时识别准确片段及档案版本，单列权利范围并采用一次有依据的上游制作份额。不得由许可费推算资源。

- 选定流：授权档案动态影像片段
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_supplier`
- 来源：oecd-film-originals

###### 外购视听调色服务（`contract_colour_grade`）

实际外购时连接供应商实际机房和处理工作量，包括该版本导致的重复渲染。核对基础设施及电力与制作方完成工序的重叠。

- 选定流：外购视听调色服务
- 流属性/单位：服务时数 / h
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_supplier`
- 来源：bafta-albert-accelerate-2025

###### 外置固态硬盘（`finishing_solid_state_drive`）

核算该介质上的实际本地项目存储。共用和复用盘归属寿命占用份额；母版保留专用实物硬盘时一次性计入该盘。

- 选定流：外置固态硬盘
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

#### 输出

##### 废物流

###### 废弃外置固态硬盘（`retired_solid_state_drive`）

实际退役时记录废弃硬盘质量和去向。兼容设备生命周期及单独废物清单之间去重。

- 选定流：废弃外置固态硬盘
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_finishing_ssd_retirement`
- 来源：ec-pef-allocation-2021

### 过程：核验并首次交存母版（`secure_original`）

#### 输入

##### 产品流

###### 交流电（`custody_power`）

计量直至批准及首次入库均确认的可归属播放、完整性验证、重复渲染支持和本地数据交接用电。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_energy`
- 来源：bafta-albert-accelerate-2025

###### 托管数字视频存储服务（`master_hosted_storage`）

实际使用时，只记录两个端点均完成前的真实项目文件、副本及可单独归属的保管支持。识别纳入的网络服务，排除后续归档运行。

- 选定流：托管数字视频存储服务
- 流属性/单位：容量时数 / GB·h
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_custody`
- 来源：dci-digital-master-142

###### 托管数字视频文件传输服务（`initial_master_transfer`）

用于向指定保管处转移首版原件组件时，记录实际独立一对一数据及重试。排除发行 DCP 流量并避免与托管归属重叠。

- 选定流：托管数字视频文件传输服务
- 流属性/单位：数据量 / GB
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_custody`
- 来源：dci-digital-master-142

#### 输出

##### 产品流

###### 已完成的自行制作数字纪录长片原件（`completed_documentary_original`）

一项已批准完整且核验首次入库的纪录原件，保留有日期的风险、范围及整体出售目的凭证。

- 选定流：已完成的自行制作数字纪录长片原件
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_master`
- 来源：oecd-film-originals

## 7. 分配与共产品处理

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_production` | 共用选题研究、场地、素材或供应商工单 | 尽可能按片目、镜头批次、制作日志和供应商任务细分。仅对剩余共用实物工作量分配，采用可追溯外景使用、已记录素材采集制作工作量或实测后期工作量等适用物理关系。各归集池守恒，记录失败项目、废片及未采用工作。 | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |
| `single_original` | 组件、格式或后续利用 | 该首次批准版本的画面、声轨、必要字幕、首次保管格式及备份代表一件原件。外部作品作为组件时按版本和上游份额区分。后续衍生工作或发行交易引用此原件时，复用同一创作清单。 | oecd-film-originals, dci-digital-master-142 |
| `conserve_asset` | 共用设备、场所或本地介质 | 采用同一种为正且证据充分的寿命期时数、使用次数、占用容量时数或等效场所动因分配设备制造、大修及退役。保留其他使用方、未分及未解决份额。整只硬盘进入持续专用保管时计入一次，结项后运行单列。 | ec-pef-allocation-2021 |
| `divide_actor_work` | 剧组、合拍方、场所、数字服务或交通供应重叠 | 按日期、场址、行程、设备标识、责任方及清单边界核对。供应商包括基础设备、机房公用工程、交通或渲染时，对该交换或其经计量组件只连接一次。不同交通能源载体或燃料物种分开，以物理关系分配，不用货币关系。 | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_rights` | develop_original | 原件资格及出售目的 | 制作方权限及融资时间线 | 有日期的立项、承担风险方、约束合同、委托方或潜在买家角色、批准事项、制作义务、版权范围及出售目的 | 检查正式签署条款和带日期的制作方记录，分别判定融资、潜在买家、受雇作品、有限许可及完整所有权转让。记录已核实无先前委托制作或收购义务的依据。 | 文件或凭证记录 | 立项时及每次权利或融资变更 | 制作前至首次母版入库 | 制作方及实际融资、权利主体 | 每参考流 | 有日期计划、正式签署文书、项目记录及保密凭证索引 |
| `cp_master` | secure_original | 已完成原件数量 | 母版清单及批准记录 | 片名及版本、主片时长、组件及校验和、质检、制作方批准、首次入库、权利结论及废弃状态 | 核验首版完成原件及其验收。将记录的画面、声音、可选无障碍组件及校验和匹配首套已批准合规母版及实际保管回执或核实的内部入库记录。 | 件 | 每一剪辑版、最终批准和入库 | 完整项目至两事件均完成 | 制作主体及指定初次保管方 | 每参考流 | 母版清单、制作与技术签发、实证回执或日志 |
| `cp_energy` | acquire_documentary | 电力 | 场地、时段及设备台账 | 上下级表与终端、时间戳、场地和电压、kWh、实测设备功率、运行状态、充电来源及共用房间动因 | 绘制办公室、拍摄点、远程团队、机房和初始存储传输用电。计量回路，必要时用实测状态功率乘以实际时数。核对电网、本地电池和发电机，每项一级供应归属一次。 | kWh、kW、h | 每段时间、每次拍摄及完成工序 | 全部项目及两事件前支持，包含共用表计时段 | 全部实际制作参与方和场址 | 每参考流 | 校准、账单、负荷日志、阶段时数及表计核对 |
| `cp_trip` | acquire_documentary | 外景及货品交通 | 排期、运行记录及账单 | 行程及路段标识、责任方、方式、载员、货重、距离、燃料或充电边界、住宿及空行程 | 连接行程、摄像及剧组日志、货运和客房账单。识别可归属远程团队和出行活动。记录共同行程、租赁及供应商已涵盖负荷的处理。 | km、人·km、吨·km 或间夜 | 每次出行、路段及留宿 | 制作、补拍及首次入库支持 | 全部实际拍摄团队及供应商 | 每参考流 | 调运、票据或调度、载荷及住宿记录 |
| `cp_site` | acquire_documentary | generator_diesel; generator_fossil_co2 | 发电机燃料和排放台账 | 发电机编号；期初期末库存；实收、退回及燃烧燃料；实测 kg 或 L 及换算时核实的密度；时段和片目；燃料碳含量或匹配的直接 CO₂ 实测及方法；其他使用方及库存差异 | 核对期初库存加实收燃料等于退回、期末库存、实测损失和燃烧量。就同一发电机及时段核对化石 CO₂ 实测或有据的燃料碳平衡，记录碳基准及差额，按相同的合规工单份额归属燃料及释放。分别记录上游柴油供应和自发电的边界，自发电不计为另一项购电交换。 | kg; L | 每次交付、运行时段及退回 | 归属的外景运行及相匹配的燃料碳平衡时段 | 外景发电机、燃料供给及释放点 | 每参考流 | 账单及罐计量或供给表、发电机日志、可追溯碳依据或排放实测、保管和共用负荷核对 |
| `cp_finishing_ssd_retirement` | finish_original | retired_solid_state_drive | 退役硬盘及接收台账 | 持续硬盘或总成资产编号、型号及配置；废弃件数；净质量 kg、皮重、校准及原始质量记录；单独处理的部件；接收方、去向和凭证；与设备及供应方清单处理边界的重叠 | 将硬盘和部件记录与 cp_asset 关联。称量分拣硬盘，扣除容器、无关物料及单独处理的部件，或以准确配置的可追溯净质量及有据件数计算。按互不重叠的部件和整件质量核对实际处置批次。核实保管交接，独立计入设备、部件或服务供应方清单尚未覆盖的处理。 | kg; item | 每次退役及移交 | 有记录的硬盘寿命和移交处理阶段 | 后期场所和经核实的接收方 | 每参考流 | 资产和部件台账、扣皮称重或准确配置质量证据、接收凭证和供应边界核对 |
| `cp_asset` | acquire_documentary | 设备及基础设施份额 | 序列号及场所清单 | 资产和套装标识、型号、实际使用和模式、预测及已知寿命使用总量、维修、替换、其他用户、退役或留存介质保管 | 匹配组件清单及留存实物。 按后期硬盘序列号及部件编号核对 cp_finishing_ssd_retirement，对设备或供应方已纳入的处理去重。追踪服务同一片目的远程两端及所有本地设备。跨其他片目和可用寿命核对份额，对敏感的预测假设进行检验。 | 件、h、m²·h 或 GB·h | 每次实际使用、维修及退役 | 全部资产寿命及项目实际使用 | 全部自有、借用、租用及第三方设备 | 每参考流 | 部署记录、厂商或所有者资料、维护与退役凭证 |
| `cp_supplier` | finish_original | 来源内容及购入工序 | 工单及来源台账 | 责任方、来源及片段标识、版本及区间、相关权利、调色或其他后期范围、服务时长、设备电力出行范围及重叠 | 核实实际参与的采录或后期工序。匹配兼容的服务及来源清单。采用有独立证据份额，避免重复计入所含燃料、人员流动及设备。 | h、件或经核实的供应商单位 | 每次签约、来源资产或服务修订 | 已记录的制片及来源活动窗口 | 合拍方、远程剧组及实际后期供应商 | 每参考流 | 合同、素材表、操作日志及供应商覆盖范围 |
| `cp_custody` | secure_original | 初次保管存储及传输 | 文件及供应商活动日志 | 文件及校验和、留存字节及副本、传输量、重试、经核实批准及入库时间戳、各方覆盖 | 将项目文件的哈希与实际存储时段和交接日志连接，纳入母版批准与核验首次入库中较晚事件前的纠正和支持。核对本地存储、托管方及托管网络范围。 | GB、GB·h 或 h | 每次保管时段、上传及核验 | 制作文件活动至较晚事件 | 制作方、指定母版保管方及服务商 | 每参考流 | 核验清单、利用率及供应商计量接口证据、首份回执 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_title` | 所有清单行 | N 为同一可比研究组内批准、保管及资格均核实的首次完成原件数，各原件仅计一次。N 为正，一个符合条件片目时 N 等于一。对相匹配原件周期的归属交换量求和并除以 N。纳入周期内未采用素材、补拍和重复工作。另列已取消的独立项目，披露真正共用开发工作有据分配。 | cp_rights、cp_master、可归属项目总量 | 每参考流数量 | oecd-film-originals, ec-pef-allocation-2021 |
| `stage_electricity` | development_power, capture_power, finishing_power, custody_power | 对每个场站及工序汇总互不重叠的可归属实测负荷。从总表扣除各不重叠子表后，剩余按实测设备功率乘以实际时长，或对可比支持采用经核实受调节面积时数。在乘以 3.6 MJ/kWh 及应用 normalize_title 前核对其他全部使用和损失。排除重复充电和自发电产出。 | cp_energy、cp_site、工序表计图 | 各工序每参考流 MJ | bafta-albert-accelerate-2025, ec-pef-allocation-2021, nist-si-energy |
| `physical_asset_life` | documentary_camera, field_sound_recorder, remote_interview_display, portable_led_share, edit_workstation_share, finishing_solid_state_drive, retired_solid_state_drive | 将代表实物数量或匹配清单乘以有据项目使用量与同单位、有依据且为正的全寿命使用量之比。记录已分配、剩余及未解决份额，三者总和为一。实际退役处理只匹配一次，或保留有明确依据的预测，再应用 normalize_title。留存专用物理介质对应一个明确所有者及一条清单记录。 | cp_asset、cp_finishing_ssd_retirement、cp_supplier 及实际资产清单 | 每参考流代表资产当量及退役净质量 kg | ec-pef-allocation-2021 |
| `travel_and_custody` | crew_train, equipment_van_service, field_lodging, master_hosted_storage, initial_master_transfer | 客运周转量按实际乘员数乘以区段距离，货运周转量按实际载荷乘以区段距离，住宿按实际占用间夜。数字保管对可归属容量按时间积分，另汇总实际传输字节。应用 normalize_title 前核对共用路段、重传、能源及各方覆盖重叠。 | cp_trip、cp_custody、cp_supplier | 每参考流的独立活动量 | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_eligibility` | 自行制作原件 | 保留有日期的非受托、制作风险、整体财产权出售目的及相关权利限制。事后媒体许可或完成复制品不能证明这些事实。 | 制作方记录、合同及权利时间线和母版清单 |
| `dq_completion` | 首套批准母版 | 检查实际完整性、同步、文件完整性、版本及保管。在链接中保留带权利原件与载体或组件区别。 | 质检或制作方签发、技术文件记录、校验和及首次回执 |
| `dq_physical_ledger` | 制作资源 | 核实单位、范围、时间、责任方、份额和处置的协调，将数据缺口与未用于本系统的负荷分开。报告不确定性及寿命敏感性。 | 实际表计、流转、设备、供应商及保管记录 |
| `dq_retirement_ssd` | retired_solid_state_drive | 核对设备、废物和供应方记录的持续硬盘和部件编号、质量基准及保管交接。处理边界不重叠，并使用相同的寿命份额和合格原创作品正件数。 | cp_finishing_ssd_retirement、cp_asset、cp_supplier、cp_master |
| `dq_reuse` | 既有媒体及共用制作 | 核实准确的早期录制范围、延续作品及责任方边界。跨片目版本匹配参与方记录及技术组件。 | 项目日志、仅证明范围的预算、拍摄日志、来源标识及关联上游清单 |

## 9. 校验规则

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| `valid_original_scope` | 拟适用本参考 | 拒绝受托作品、未完成片目、买家在完工前施加的义务及未经核验的自行制作或整体财产权出售目的。不因意向或完成发行许可、潜在兴趣、融资或“母版”文件名而判定适用。 | unsd-cpc3-film-originals, sundance-unrest-case, sec-documentary-rights-sale |
| `valid_title_count` | 参考输出和版本 | 拒绝符合条件原件数为零或重复、未批准或未核实版本以及以母版副本充作原件。要求实际质检批准与入库凭证，将完整项目活动与两个事件连接。 | oecd-film-originals, dci-digital-master-142 |
| `valid_inventory` | 工序、共享及寿命记录 | 拒绝无效单位、外购与计量操作重复、无法解释的余量、已排除的下游活动、无依据寿命及不守恒的资产份额。纳入为完成原件所支出的范围内修订及能源与出行。 | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |
| `valid_completeness` | 声明数据集完整 | 实际排放、未追踪消耗、无依据来源份额或上游供应商边界缺口可能重要时须报告不完整。按适用研究方法记录真实不存在或有明确论证的排除。 | ec-pef-allocation-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一件符合条件且已完成的自行制作数字纪录长片原件的创作单元过程 |
| downstream_use | 在原件、权利持有主体的制作或经记录后续利用研究中连接一份归属清单，避免重复工序 |
| allowed_use | 对齐制作路线、新实拍程度、交付版本及研究限制后比较限定清楚的首次完成纪录原件 |
| excluded_use | 判定权利转让法律效力、建模受托制作服务、估计片库价值、报告发行放映或推断作者生涯或资产寿命 |
| required_metadata | 参考限定信息、合同及权利时间线、主要母版组件、工序场址及合同覆盖、截止点及匹配计量基准 |
| required_quality_disclosure | 实际资源缺口、备选供应商、归属不确定性、复用来源份额、未完成活动及有依据资产寿命敏感性 |
| update_trigger | 所有权范围变化、经核实版本或保管纠正、重要实测更新、设备及工作路线变化或片目覆盖发生实质变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-film-originals | official_guidance | 联合国统计司《CPC 3.0 解释性说明》，2025-06-30，PDF 第 522 页，96121–96123。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 连同附属财产权整体出售的原件，区分受他人委托制作 |
| sundance-unrest-case | literature | Sundance Institute，Distribution Case Study: Unrest，Development and Financing 及电影节交易时间线。https://www.sundance.org/case-studies/creative-distribution/unrest | 实际项目开发及融资和不同发行窗口。不证明《Unrest》拟整体出售。 |
| pbs-unrest-interview | literature | PBS Independent Lens，2018-01-04，Jennifer Brea 访谈，远程与现场摄制回答。https://www.pbs.org/independentlens/blog/filmmaker-with-chronic-fatigue-investigates-her-own-medical-mystery-in-unrest/ | 实际自拍日记、远程指导与外景摄影工作流程，无能源或出行因子 |
| sec-documentary-rights-sale | literature | Midnight Movies Entertainment 与 Lux Digital Pictures，2008-04-14 资产购买协议，SEC 附件 10.1，附表 D 序言 A 及 §§1、4、6。https://www.sec.gov/Archives/edgar/data/1442376/000144237609000017/ex10_1.htm | 实际纪录项目权利转让及相关版权和源材料条款。两项目在当时均仅部分完成。 |
| oecd-film-originals | official_guidance | OECD，《Handbook on Deriving Capital Measures of Intellectual Property Products》（2010），第五章，§§32 及 33.3，PDF 第 151–153 页。https://www.oecd.org/content/dam/oecd/en/publications/reports/2009/12/handbook-on-deriving-capital-measures-of-intellectual-property-products_g1ghbe74/9789264079205-en.pdf | 完成剪辑的影片作为原件，与孤立镜头或物理复制件区分，不采用估值 |
| dci-digital-master-142 | standard | Digital Cinema Initiatives，《Digital Cinema System Specification》1.4.2，§§3.1.1–3.1.3，PDF 第 23–24 页。https://dcss.dcimovies.com/0c0cff34d231b516cb89ae3fad352d5cf37a9515/dcss.pdf | 数字源母版、画面声音字幕组件及转为发行包，不规定通用交付格式 |
| bafta-albert-accelerate-2025 | literature | BAFTA Albert《ACCELERATE 2025》，印刷第 2–3、12–13、22–23、28–29、32–33、42–43 页。https://baftaalbert.org/wp-content/uploads/2026/04/ACCELERATE-2025-BAFTA-albert-report.pdf | 影视制作能源、出行、材料与废物类别。大部分数据为未经审计自行报告，不迁移数量。 |
| ec-pef-allocation-2021 | official_guidance | 欧盟委员会建议 (EU) 2021/2279 附件 I §§3.2.1、4.4.4 及 4.5，更正 PDF 第 32、59、87 页。https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 功能参考、相关资本品和物理归属顺序 |
| nist-si-energy | standard | NIST SP 811 附录 B.9 的 Energy (includes Work)。https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9 | kWh 至 MJ 的精确换算 |
| unrest-director-kit | literature | 《Unrest》新闻资料，导演陈述，2017 年 5 月版，PDF 第 3–4 页。https://www.thefilmcollaborative.org/films/img/epk/Press_Kit_Unrest_052317.pdf | 既有个人视频日记发展为纪录片制作、实际外景和远程采集的第一手记载。仅用于采集工艺，不用于确认分类资格。 |
